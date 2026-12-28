"""ThinkKira-Brücke: hält das USB-Kabel zum GAT und zeigt es im ThinkKira-Programm und in der App im selben WLAN.

Kleiner HTTP-Server im Heimnetz (Port 8287), Programm und App finden ihn per mDNS („_thinkkira._tcp“) und koppeln sich einmal
mit einem Code. Bis zur Jarvis-Integration 1.5.0 macht das Jarvis, danach übernimmt ThinkKira auch die Kopplungen von dort.

Schnittstelle für die Jarvis-Integration (schnittstelle = 1): ThinkKira ist für M5, SX und GAT zuständig, Jarvis fragt hier.

- hass.data["thinkkira_bruecke"] ist dieses Objekt, solange ThinkKira zuständig ist. SIGNAL kommt per Dispatcher (ohne Angaben),
  wenn sich das oder die Geräteliste ändert.
- Jarvis hat dafür an seiner Brücke zwei Methoden. thinkkira_abgeben(b): Port 8287 und die USB-Kabel der GAT freigeben, die
  Kopplungen vorher speichern. thinkkira_uebernehmen(): ThinkKira ist weg, wieder selbst machen. Fehlen sie (Jarvis bis 1.5.0),
  bleibt Jarvis zuständig, und ThinkKira hört dort mit.
- kennt(a), tk_raw(a): Pakete für ein Gerät. a nennt es mit id (Chip-Nummer), port (USB) oder adresse (WLAN).
- geraete(): alle Geräte mit Werten. auftrag(a): stand, code, loesen, update, job.
- am_anschluss(port), ble_adressen(), neuer_code(), code(), kunden(), loesen(ids)
"""

from __future__ import annotations

import asyncio
import base64
import binascii
from collections.abc import Callable
import contextlib
import hashlib
import ipaddress
import json
import logging
import os
import re
import secrets
import time
from typing import Any

from aiohttp import web
from homeassistant.components import network
from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.const import CONF_HOST, CONF_PORT
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from .const import CONF_MODELL, CONF_SERIENNR, CONF_WEG, DOMAIN, GAT, KURZ, USB
from .geraet import ThinkKiraGeraet, meldung, text
from .ladestation import ist_station
from .leitung import BRUECKE as SCHLUESSEL, Leitung, LeitungFehler, Mithoerer, jarvis_alle
from .proto import Nachricht
from .suche import eigene_adressen, usb_suchen

_LOGGER = logging.getLogger(__name__)

PORT = 8287
SIGNAL = "thinkkira_bruecke"
_STILL_USB, _STILL_WLAN = 45, 10  # Sekunden ohne Abruf, dann Leitung freigeben (M5 und SX nehmen nur eine an)
_KOPF = {
    # Zugriff schützt der Schlüssel, keine Cookies: die Oberfläche läuft unter file:// (PC) bzw. https://localhost (App)
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Private-Network": "true",
    "Access-Control-Max-Age": "600",
    "Cache-Control": "no-store",
}


class _Antwort(Exception):
    """Fehler mit HTTP-Status für das Programm."""

    def __init__(self, status: int, schluessel: str) -> None:
        super().__init__(schluessel)
        self.status, self.schluessel = status, schluessel


class _Sitzung:
    """Ein Programm oder Jarvis an der gemeinsamen Leitung eines Geräts."""

    def __init__(self, g: ThinkKiraGeraet, ln: Leitung, ich: Mithoerer) -> None:
        self.g, self.ln, self.ich, self.t = g, ln, ich, time.monotonic()


def _ble_adresse(chip: str) -> str:
    """Bluetooth-Adresse des nRF52: Sie steckt in der hinteren Hälfte der Chip-Nummer."""
    b = bytes.fromhex(chip)[8:14] if re.fullmatch(r"[0-9a-f]{32}", chip) else b""
    return ":".join(f"{x:02X}" for x in (b[5] | 0xC0, *b[4::-1])) if b else ""


class Bruecke:
    schnittstelle = 1

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.id = ""
        self.aktiv = False
        self.jobs: dict[str, dict[str, Any]] = {}
        self._store: Store[dict[str, Any]] = Store(hass, 1, "thinkkira_bruecke", private=True)
        self._daten: dict[str, Any] = {}  # id, kunden, usb: Seriennummer -> Gerät (auch im Update-Modus erkennbar), stand
        self._code: dict[str, Any] = {"code": "", "bis": 0.0, "falsch": 0}
        self._usb: dict[str, dict[str, Any]] = {}  # Chip-Nummer -> angestecktes Gerät
        self._lose: dict[str, ThinkKiraGeraet] = {}  # Anschluss -> Gerät, das in Home Assistant noch nicht hinzugefügt ist
        self._ports: dict[tuple[str, str, bool], dict[str, Any]] = {}
        self._sitz: dict[str, _Sitzung] = {}
        self._oeffnet = asyncio.Lock()
        self._wechsel = asyncio.Lock()
        self._start = asyncio.Lock()
        self._wecker = asyncio.Event()
        self._runner: web.AppRunner | None = None
        self._info: Any = None
        self._task: asyncio.Task[None] | None = None
        self._takte = self._ohne_jarvis = self._ohne_geraete = 0

    # ----- Zuständigkeit
    async def starten(self) -> None:
        """Beim Laden des ersten Geräts. Jarvis ist dann schon da (after_dependencies)."""
        async with self._start:  # Home Assistant lädt alle Geräte gleichzeitig
            if self._task and not self._task.done():
                return
            if not self._daten:
                self._daten = {"id": "", "kunden": [], "usb": {}, "stand": 0.0, **(await self._store.async_load() or {})}
                self.id = self._daten["id"]
            if not any(not hasattr(j, "thinkkira_abgeben") for j in jarvis_alle(self.hass)):
                await self._uebernehmen()
            self._task = self.hass.async_create_background_task(self._lauf(), "thinkkira brücke")

    async def beenden(self) -> None:
        task, self._task = self._task, None
        if task and task is not asyncio.current_task():
            task.cancel()
            with contextlib.suppress(asyncio.CancelledError, Exception):
                await task
        await self._ruhen()

    async def entfernen(self) -> None:
        """Letztes Gerät gelöscht: nichts zurücklassen."""
        await self.beenden()
        await self._store.async_remove()
        self._daten, self.id = {}, ""

    async def _uebernehmen(self) -> None:
        async with self._wechsel:
            if self.aktiv:
                return
            jarvis = jarvis_alle(self.hass)
            self.hass.data[SCHLUESSEL] = self
            try:
                for j in jarvis:
                    await asyncio.wait_for(j.thinkkira_abgeben(self), 20)
            except Exception as err:  # noqa: BLE001 - zum Beispiel läuft dort gerade ein Update: beim nächsten Takt nochmal
                _LOGGER.warning("Jarvis gibt die ThinkKira-Geräte noch nicht ab: %s", err or type(err).__name__)
                self.hass.data.pop(SCHLUESSEL, None)
                return
            await self._kopplungen_holen()
            self.aktiv = True
        self._gewechselt()

    @callback
    def _gewechselt(self) -> None:
        async_dispatcher_send(self.hass, SIGNAL)
        for c in self._koordinatoren().values():
            if c.weg == USB:  # gleich über die neue Leitung weiter mithören
                c.config_entry.async_create_background_task(self.hass, c.async_refresh(), "thinkkira leitung")

    async def _ruhen(self) -> None:
        """Alles freigeben, damit Jarvis übernehmen kann."""
        async with self._wechsel:
            for name in list(self._sitz):
                await self._weg(name)
            for g in self._lose.values():
                await g.schliessen()
            self._lose.clear()
            self._ports.clear()
            self._usb.clear()
            await self._server_zu()
            if not self.aktiv:
                return
            self.aktiv = False
            for c in self._koordinatoren().values():
                if c.weg == USB:
                    await c.geraet.schliessen()
            self._daten["stand"] = time.time()
            await self._store.async_save(self._daten)
            for nr in self._jarvis_nummern():  # dort weiter ohne neues Koppeln
                await self._jarvis_store(nr).async_save({"kunden": self._daten["kunden"], "usb": self._daten["usb"]})
            self.hass.data.pop(SCHLUESSEL, None)
            for j in jarvis_alle(self.hass):
                if hasattr(j, "thinkkira_uebernehmen"):
                    with contextlib.suppress(Exception):
                        await j.thinkkira_uebernehmen()
        self._gewechselt()

    def _jarvis_nummern(self) -> list[str]:
        return [j.id for j in jarvis_alle(self.hass) if getattr(j, "id", "")]

    def _jarvis_store(self, nr: str) -> Store[dict[str, Any]]:
        """Kopplungen der Jarvis-Integration, mit ihr so abgesprochen."""
        return Store(self.hass, 1, f"jarvis_thinkkira_{nr}", private=True)

    async def _kopplungen_holen(self) -> None:
        """Programme, die mit Jarvis gekoppelt sind, laufen ohne neuen Code weiter: gleiche Nummer, gleiche Schlüssel."""

        d = self._daten
        nummern = self._jarvis_nummern()
        d["id"] = self.id = d["id"] or next(iter(nummern), f"homeassistant-{secrets.token_hex(4)}")
        for nr in nummern:
            x = await self._jarvis_store(nr).async_load() or {}
            da = {k["id"] for k in d["kunden"]}
            # stand: Was danach dazukam, hat Jarvis gekoppelt, während ThinkKira weg war. Älteres kann hier entfernt worden sein.
            d["kunden"] += [k for k in x.get("kunden") or [] if k.get("id") not in da and (k.get("t") or 0) > d["stand"]]
            d["usb"] = {**(x.get("usb") or {}), **d["usb"]}
        d["stand"] = time.time()
        await self._store.async_save(d)

    async def _lauf(self) -> None:
        while True:
            try:
                await self._takt()
            except asyncio.CancelledError:
                raise
            except Exception:
                _LOGGER.debug("ThinkKira-Brücke", exc_info=True)
            with contextlib.suppress(TimeoutError):
                await asyncio.wait_for(self._wecker.wait(), 4)
            self._wecker.clear()

    async def _takt(self) -> None:
        # Alle Geräte gelöscht oder abgeschaltet: aufhören. Beim Neuladen eines Eintrags fehlt es nur kurz.
        self._ohne_geraete = 0 if any(e.state is not ConfigEntryState.NOT_LOADED for e in self._eintraege()) else self._ohne_geraete + 1
        if self._ohne_geraete > 7:
            self._ohne_geraete = 0
            self.hass.async_create_task(self.beenden())
            return
        if any(not hasattr(j, "thinkkira_abgeben") for j in jarvis_alle(self.hass)):
            self._ohne_jarvis = 0
            if self.aktiv:
                await self._ruhen()
            return
        self._ohne_jarvis += 1
        if not self.aktiv and self._ohne_jarvis > 2:  # Jarvis lädt sich vielleicht nur neu
            await self._uebernehmen()
        if not self.aktiv:
            return
        if not self._daten["kunden"] and not self.code():  # niemand gekoppelt: im Netz nichts anbieten
            await self._server_zu()
        else:
            if not self._runner:
                await self._server()
            if self._takte % 15 == 0 or not self._info:
                await self._mdns()
        self._takte += 1
        jetzt = time.monotonic()
        for name in [n for n, s in self._sitz.items() if jetzt - s.t > (_STILL_USB if s.g.weg == USB else _STILL_WLAN)]:
            await self._weg(name)
        await self._suchen()

    # ----- Geräte
    def _eintraege(self) -> list[ConfigEntry[Any]]:
        return [e for e in self.hass.config_entries.async_entries(DOMAIN) if e.unique_id and not e.disabled_by and not ist_station(e)]

    def _koordinatoren(self) -> dict[str, Any]:
        return {e.unique_id: e.runtime_data for e in self._eintraege() if e.unique_id and e.state is ConfigEntryState.LOADED}

    def loses_geraet(self, port: str) -> ThinkKiraGeraet:
        """Gerät am USB, das noch nicht hinzugefügt ist. Einrichtung und Brücke benutzen dieselbe Leitung."""
        if port not in self._lose:
            self._lose[port] = ThinkKiraGeraet(self.hass, GAT, USB, port=port)
        return self._lose[port]

    async def loses_schliessen(self, port: str) -> None:
        if g := self._lose.pop(port, None):
            await g.schliessen()

    def _eintrag_am(self, p: dict[str, Any]) -> ConfigEntry[Any] | None:
        for e in self._eintraege():
            nr = e.data.get(CONF_SERIENNR)
            if e.data[CONF_WEG] == USB and (nr == p["seriennr"] if nr else e.data.get(CONF_PORT) == p["port"]):
                return e
        return None

    async def _suchen(self) -> None:
        """Angesteckte GAT. Hinzugefügte liest schon Home Assistant, alle anderen einmal fragen, bis sie neu angesteckt werden."""
        if any(c.geraet.gesperrt for c in self._koordinatoren().values()) or any(g.gesperrt for g in self._lose.values()):
            return  # gerade läuft ein Update: Anschlüsse wechseln
        vorher = self._stand_kurz()
        da = await usb_suchen(self.hass)
        neu: dict[str, dict[str, Any]] = {}
        frei = set()
        for p in da:
            fest = {"port": p["port"], "seriennr": p["seriennr"], "update_modus": p["update"]}
            if e := self._eintrag_am(p):
                c = self._koordinatoren().get(e.unique_id or "")
                d = c.geraet.d if c else {}
                neu[e.unique_id or ""] = {
                    "id": e.unique_id,
                    "modell": e.data[CONF_MODELL],
                    "name": d.get("name") or e.title,
                    "kurz": d.get("kurz") or "",
                    "version": "" if p["update"] else d.get("version") or "",
                    **fest,
                }
                continue
            k = (p["port"], p["seriennr"], p["update"])
            frei.add(k)
            if g := await self._fremdes(k):
                neu[g["id"]] = {**g, **fest}
        for k in [k for k in self._ports if k not in frei]:
            del self._ports[k]
        for port in [x for x in self._lose if x not in {k[0] for k in frei}]:
            await self.loses_schliessen(port)
        self._usb = neu
        if self._stand_kurz() != vorher:
            async_dispatcher_send(self.hass, SIGNAL)

    def _stand_kurz(self) -> list[tuple[Any, ...]]:
        return [(g["id"], g["name"], g["version"], g["port"], g["update_modus"]) for g in self._usb.values()]

    async def _fremdes(self, k: tuple[str, str, bool]) -> dict[str, Any] | None:
        port, nr, update = k
        st = self._ports.setdefault(k, {"g": None, "ab": 0.0, "mal": 0})
        if st["g"] or time.monotonic() < st["ab"]:
            return st["g"]
        st["mal"] += 1
        st["ab"] = time.monotonic() + min(300, 10 * st["mal"])
        if update:  # nur zeigen, wenn wir das Gerät von vorher kennen
            if g := self._daten["usb"].get(nr) if nr else None:
                st["g"] = {**g, "version": ""}
            return st["g"]
        try:
            d = await self.loses_geraet(port).kennung()
        except LeitungFehler as err:  # startet gerade, belegt oder ein anderes nRF52-Gerät
            _LOGGER.debug("%s antwortet nicht: %s", port, err)
            return None
        if not d.get("chip") or not d.get("version"):
            return None
        fest = {"id": d["chip"], "modell": GAT, "name": d.get("name") or f"ThinkKira {KURZ[GAT]}", "kurz": d.get("kurz") or ""}
        st["g"] = {**fest, "version": d["version"]}
        if nr and self._daten["usb"].get(nr) != fest:
            self._daten["usb"][nr] = fest
            await self._store.async_save(self._daten)
        return st["g"]

    def geraete(self) -> list[dict[str, Any]]:
        """Alle Geräte mit ihren Werten: hinzugefügte (WLAN und USB) und angesteckte."""
        c = self._koordinatoren()
        out = []
        for e in self._eintraege():
            d = c[e.unique_id].geraet.d if e.unique_id in c else {}
            out.append({
                "id": e.unique_id,
                "modell": e.data[CONF_MODELL],
                "name": d.get("name") or e.title,
                "kurz": d.get("kurz") or "",
                "version": d.get("version") or "",
                "weg": e.data[CONF_WEG],
                "adresse": e.data.get(CONF_HOST, ""),
                "port": (self._usb.get(e.unique_id or "") or {}).get("port", ""),
                "online": e.unique_id in c and bool(c[e.unique_id].last_update_success),
                "werte": {k: v for k, v in d.items() if isinstance(v, str | int | float) and not k.startswith("_")},
            })
        bekannt = {g["id"] for g in out}
        out += [{**self._zeigen(g), "weg": USB, "adresse": "", "port": g["port"], "online": not g["update_modus"], "werte": {}}
                for g in self._usb.values() if g["id"] not in bekannt]
        return out

    def _finden(self, a: dict[str, Any]) -> tuple[str, ThinkKiraGeraet] | None:
        chip, port, adresse = str(a.get("id") or ""), str(a.get("port") or ""), str(a.get("adresse") or "")
        adresse = adresse.removeprefix("http://").split("/")[0].removesuffix(":80")
        if port and (g := self.am_anschluss(port)):
            chip = g["id"]
        for i, c in self._koordinatoren().items():
            if i == chip or (adresse and c.geraet.host == adresse):
                return i, c.geraet
        if (u := self._usb.get(chip)) and u["port"] in self._lose:
            return chip, self._lose[u["port"]]
        return None

    def kennt(self, a: dict[str, Any]) -> bool:
        return self.aktiv and self._finden(a) is not None

    def am_anschluss(self, port: str) -> dict[str, Any] | None:
        echt = _echt(port)
        return next((g for g in self._usb.values() if _echt(g["port"]) == echt), None)

    def ble_adressen(self) -> set[str]:
        chips = {e.unique_id or "" for e in self._eintraege() if e.data[CONF_MODELL] == GAT} | set(self._usb)
        return {_ble_adresse(i) for i in chips} - {""}

    # ----- Koppeln
    def neuer_code(self) -> str:
        self._code = {"code": f"{secrets.randbelow(10**6):06d}", "bis": time.time() + 600, "falsch": 0}
        self._wecker.set()  # Port gleich öffnen
        return self._code["code"]

    def code(self) -> str:
        return self._code["code"] if time.time() < self._code["bis"] else ""

    async def _koppeln(self, code: str, name: str) -> str:
        """Code prüfen, eigenen Schlüssel für dieses Programm ausgeben. Fünf falsche Versuche machen den Code ungültig."""
        c = self._code
        if not self.code():
            raise _Antwort(403, "code_abgelaufen")
        if not secrets.compare_digest(c["code"].encode(), code.encode()):
            c["falsch"] += 1
            if c["falsch"] >= 5:
                c["code"] = ""
                raise _Antwort(403, "code_zu_oft")
            raise _Antwort(403, "code_falsch")
        c["code"] = ""  # gilt nur für ein Programm
        token, jetzt = secrets.token_urlsafe(32), time.time()
        neu = {"id": secrets.token_hex(5), "name": (name.strip() or "ThinkKira")[:40], "hash": _hash(token), "t": jetzt, "zuletzt": jetzt}
        self._daten["kunden"] = [*self._daten["kunden"], neu][-30:]
        await self._store.async_save(self._daten)
        return token

    def _kunde(self, token: str) -> dict[str, Any] | None:
        h = _hash(token)
        k = next((k for k in self._daten["kunden"] if secrets.compare_digest(str(k.get("hash") or ""), h)), None) if token else None
        if k and time.time() - float(k.get("zuletzt") or 0) > 600:
            k["zuletzt"] = time.time()
            self._store.async_delay_save(lambda: self._daten, 30)
        return k

    def kunden(self) -> list[dict[str, Any]]:
        return [{x: k.get(x) for x in ("id", "name", "zuletzt")} for k in self._daten.get("kunden", [])]

    async def loesen(self, ids: list[str]) -> None:
        self._daten["kunden"] = [k for k in self._daten["kunden"] if k.get("id") not in ids]
        await self._store.async_save(self._daten)

    # ----- Firmware
    def update(self, chip: str, tag: str = "") -> str:
        """Auftrag starten oder den laufenden liefern (PC und Handy gleichzeitig getippt)."""
        from .update import aufspielen, kabel_update  # noqa: PLC0415

        for nr, j in self.jobs.items():
            if j["geraet"] == chip and not j["fertig"]:
                return nr
        for nr in [n for n, j in self.jobs.items() if j["fertig"]][:-10]:
            del self.jobs[nr]
        c, lose = self._koordinatoren().get(chip), self._usb.get(chip)
        if not c and not lose:
            raise LeitungFehler("nicht_angesteckt")
        nr = secrets.token_hex(6)
        j = self.jobs[nr] = {"id": nr, "geraet": chip, "fertig": False, "ok": False, "prozent": 0, "meldung": "", "schritt": ""}
        stand: Callable[[int | None], None] = lambda p: j.update(prozent=p or 0)  # noqa: E731

        async def lauf() -> None:
            try:
                if c:
                    await aufspielen(self.hass, c, stand, tag)
                else:
                    g = self.loses_geraet(lose["port"])
                    await kabel_update(self.hass, g, lose["seriennr"], stand, tag)
                    await self._lose_wieder_da(chip)
                j.update(ok=True, prozent=100)
            except Exception as err:  # noqa: BLE001 - die Meldung steht im Programm
                _LOGGER.debug("Update: %r", err)
                j["meldung"] = await meldung(self.hass, err)
            finally:
                j["fertig"] = True

        self.hass.async_create_background_task(lauf(), "thinkkira update")
        return nr

    async def _lose_wieder_da(self, chip: str) -> None:
        self._ports.clear()
        self._usb.pop(chip, None)
        ende = time.monotonic() + 90
        while time.monotonic() < ende:
            if (self._usb.get(chip) or {}).get("version"):
                return
            await asyncio.sleep(1)
        raise LeitungFehler("dfu_nicht_uebernommen" if (self._usb.get(chip) or {}).get("update_modus") else "update_wartet")

    # ----- Aufträge von Jarvis
    async def auftrag(self, a: dict[str, Any]) -> dict[str, Any]:
        was = str(a.get("aktion") or "stand")
        if was == "code":
            self.neuer_code()
        elif was == "loesen":
            await self.loesen([str(a.get("kunde") or "")])
        elif was == "update":
            chip = str(a.get("id") or a.get("chip_id") or "")
            if a.get("port"):
                g = self.am_anschluss(str(a["port"]))
                if not g or (chip and g["id"] != chip):
                    raise LeitungFehler("anderes_geraet" if g else "nicht_angesteckt")
                chip = g["id"]
            return {"job": self.update(chip, str(a.get("tag") or ""))}
        elif was == "job":
            if not (j := self.jobs.get(str(a.get("job") or ""))):
                raise LeitungFehler("auftrag_weg")
            return {**{k: j[k] for k in ("id", "fertig", "ok", "prozent", "meldung")}, "log": j["schritt"]}
        return {
            "geraete": [{**self._zeigen(g), "port": g["port"], "dev": _echt(g["port"])} for g in self._usb.values()],
            "code": self.code(),
            "kunden": self.kunden(),
        }

    async def tk_raw(self, a: dict[str, Any]) -> dict[str, Any]:
        """Pakete schicken und abholen. kunde: wer fragt. senden_b64; warten_ms oder drain_s mit stop_leer; zu = fertig."""
        x = self._finden(a)
        name = "jarvis-" + str(a.get("kunde") or "jarvis")[:80] + "-" + (x[0] if x else "")
        if a.get("zu"):
            await self._weg(name)
            return {"frames_b64": []}
        if not x:
            raise LeitungFehler("nicht_erreichbar")
        s = await self._sitzung(name, x[1], neu=True)
        await self._schicken(s, a.get("senden_b64") or a.get("put_b64") or [], 300)
        drain = a.get("drain_s")
        sek = max(1.0, min(30.0, float(drain))) if drain is not None else max(0.0, min(5.0, float(a.get("warten_ms") or 1000) / 1000))
        ende, still = time.monotonic() + sek, 0.75 if drain is not None else 0.25
        stop = bool(a.get("stop_leer")) if drain is not None else True
        out: list[bytes] = []
        while len(out) < 600:
            rest = ende - time.monotonic()
            roh = await s.ich.warten(min(rest, still) if stop and out else rest)
            if roh is None:
                if s.ln.tot and not out:
                    await self._weg(name)
                    raise LeitungFehler("verbindung_verloren")
                if s.ln.tot or stop or time.monotonic() >= ende:
                    break
                continue
            out.append(roh)
        s.t = time.monotonic()
        return {"frames_b64": [base64.b64encode(b).decode() for b in out]}

    # ----- Sitzungen
    async def _sitzung(self, name: str, g: ThinkKiraGeraet, neu: bool = False) -> _Sitzung:
        """Wurde die Leitung inzwischen neu aufgebaut (Update, Kabel), kennt das Gerät diese Sitzung nicht mehr."""
        async with self._oeffnet:
            s = self._sitz.get(name)
            if s and (s.ln.tot or s.g is not g):
                await self._weg(name)
                if not neu:
                    raise _Antwort(410, "verbindung_verloren")
                s = None
            if not s:
                s = self._sitz[name] = _Sitzung(g, *await g.leitung_holen(name))
        s.t = time.monotonic()
        return s

    async def _weg(self, name: str) -> None:
        if s := self._sitz.pop(name, None):
            await s.g.leitung_lassen(s.ln, name)

    @staticmethod
    async def _schicken(s: _Sitzung, pakete: list[Any], hoechstens: int) -> None:
        for x in pakete[:hoechstens]:
            try:
                roh = base64.b64decode(str(x), validate=True)
            except binascii.Error:
                continue
            # „Trennen“ nicht weitergeben: Die Leitung gehört auch Home Assistant und anderen Programmen
            if len(roh) <= 512 and 4 not in Nachricht(roh):
                await s.ln.senden(roh)

    # ----- HTTP fürs Programm und die App
    def _zeigen(self, g: dict[str, Any]) -> dict[str, Any]:
        c = self._koordinatoren().get(g["id"])
        jetzt = {k: c.geraet.d[k] for k in ("name", "kurz", "version") if c.geraet.d.get(k)} if c and not g["update_modus"] else {}
        return {k: g.get(k, "") for k in ("id", "modell", "name", "kurz", "version")} | jetzt

    async def _server(self) -> None:
        srv = web.Application(client_max_size=200_000)
        srv.router.add_route("*", "/{pfad:.*}", self._anfrage)
        runner = web.AppRunner(srv, access_log=None, shutdown_timeout=2)
        try:
            await runner.setup()
            await web.TCPSite(runner, "0.0.0.0", PORT, reuse_address=True).start()  # noqa: S104 - soll im Heimnetz erreichbar sein
        except OSError as err:
            _LOGGER.debug("Port %s ist belegt: %s", PORT, err)
            await runner.cleanup()
            return
        self._runner = runner

    async def _server_zu(self) -> None:
        if self._info:
            with contextlib.suppress(Exception):
                await (await self._zeroconf()).async_unregister_service(self._info)
            self._info = None
        if self._runner:
            await self._runner.cleanup()
            self._runner = None

    async def _zeroconf(self) -> Any:
        from homeassistant.components import zeroconf  # noqa: PLC0415

        return await zeroconf.async_get_async_instance(self.hass)

    async def _mdns(self) -> None:
        """Im WLAN bekannt machen, über das Zeroconf von Home Assistant. Ändert sich die Adresse, neu melden."""
        ips = [ip for ip, _n in eigene_adressen(await network.async_get_adapters(self.hass))]
        if not ips or (self._info and self._info.parsed_addresses() == ips):
            return
        from zeroconf.asyncio import AsyncServiceInfo  # noqa: PLC0415

        az = await self._zeroconf()
        if self._info:
            await az.async_unregister_service(self._info)
            self._info = None
        kurz = self.id.rsplit("-", 1)[-1]
        info = AsyncServiceInfo(
            "_thinkkira._tcp.local.",
            f"ThinkKira-Bruecke Home Assistant {kurz}._thinkkira._tcp.local.",
            port=PORT,
            properties={"bruecke": "1"},
            server=f"thinkkira-bruecke-{kurz}.local.",
            parsed_addresses=ips,
        )
        await az.async_register_service(info, allow_name_change=True)
        self._info = info

    async def _anfrage(self, req: web.Request) -> web.Response:
        try:
            ip = ipaddress.ip_address((req.remote or "").split("%")[0])
        except ValueError:
            ip = None
        if not ip or not (ip.is_private or ip.is_link_local or ip.is_loopback):
            return web.json_response({"fehler": await text(self.hass, "nur_heimnetz")}, status=403, headers=_KOPF)
        if req.method == "OPTIONS":
            return web.Response(status=204, headers=_KOPF)
        try:
            body = json.loads(await req.read() or b"{}")
        except ValueError:
            body = {}
        token = (req.headers.get("Authorization") or "").removeprefix("Bearer ")
        try:
            status, d = 200, await self._antwort(req.method, [t for t in req.path.split("/") if t], token, body if isinstance(body, dict) else {})
        except _Antwort as err:
            status, d = err.status, {"fehler": await text(self.hass, err.schluessel)}
        except Exception as err:  # noqa: BLE001
            status, d = 503, {"fehler": await meldung(self.hass, err)}
        return web.json_response(d, status=status, headers=_KOPF)

    async def _antwort(self, methode: str, t: list[str], token: str, d: dict[str, Any]) -> dict[str, Any]:
        t = t[1:] if t[:1] == ["tk"] else [""]
        if (methode, t) == ("GET", ["info"]):
            modelle = sorted({g["modell"] for g in self._usb.values()})
            return {"art": "thinkkira-bruecke", "version": 1, "id": self.id, "name": "Home Assistant", "ort": "ha", "von": "thinkkira", "modelle": modelle}
        if (methode, t) == ("POST", ["koppeln"]):
            return {"token": await self._koppeln(str(d.get("code") or ""), str(d.get("name") or "")), "id": self.id}
        k = self._kunde(token)
        if not k:
            raise _Antwort(401, "nicht_gekoppelt")
        if (methode, t) == ("GET", ["geraete"]):
            return {"geraete": [self._zeigen(g) for g in self._usb.values()]}
        if methode == "GET" and t[0] == "job" and len(t) == 2:
            if not (j := self.jobs.get(t[1])):
                raise _Antwort(404, "auftrag_weg")
            return {x: j[x] for x in ("fertig", "ok", "prozent", "meldung", "schritt")}
        if methode != "POST" or t[0] != "g" or len(t) != 3:
            raise _Antwort(404, "auftrag_weg")
        g = self._usb.get(t[1])
        if not g:
            raise _Antwort(404, "nicht_angesteckt")
        if t[2] == "update":
            return {"job": self.update(g["id"])}
        sitzung = re.sub(r"[^A-Za-z0-9]", "", str(d.get("sitzung") or ""))[:40]
        if t[2] not in ("senden", "lesen", "zu") or not sitzung:
            raise _Antwort(404, "auftrag_weg")
        name = f"fenster-{k['id']}-{sitzung}"
        if t[2] == "zu":
            await self._weg(name)
            return {}
        if g["update_modus"]:
            raise _Antwort(503, "update_modus")
        x = self._finden({"id": g["id"]})
        if not x:
            raise _Antwort(503, "nicht_erreichbar")
        s = await self._sitzung(name, x[1])
        if t[2] == "senden":
            await self._schicken(s, d.get("rahmen") or [], 50)
            return {}
        out = []
        while len(out) < 400 and (roh := await s.ich.warten(0.12 if out else 2.5)):  # kurz sammeln: viele Pakete in einer Antwort
            out.append(base64.b64encode(roh).decode())
        if s.ln.tot and not out:
            await self._weg(name)
            raise _Antwort(410, "verbindung_verloren")
        s.t = time.monotonic()
        return {"rahmen": out}


def _echt(port: str) -> str:
    """/dev/serial/by-id/… und /dev/ttyACM0 sind derselbe Anschluss."""
    return os.path.realpath(port)


def _hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


@callback
def bruecke(hass: HomeAssistant) -> Bruecke:
    """Die eine Brücke, auch solange sie nicht zuständig ist."""
    daten = hass.data.setdefault(DOMAIN, {})
    if "bruecke" not in daten:
        daten["bruecke"] = Bruecke(hass)
    return daten["bruecke"]
