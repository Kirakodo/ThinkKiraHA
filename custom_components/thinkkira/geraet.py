"""Ein ThinkKira-Gerät: Werte lesen, Befehle senden. Kennt M5 und SX (WLAN) und GAT (USB)."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator, Callable
import contextlib
import logging
import secrets
import time
from typing import Any

import aiohttp
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from . import proto
from .const import DOMAIN, GAT, M5, SX, USB, WLAN
from .leitung import JarvisLeitung, Leitung, LeitungFehler, Mithoerer, UsbLeitung, WlanLeitung, jarvis_bruecke
from .proto import Nachricht

_LOGGER = logging.getLogger(__name__)

# Abfragen je Modell: (Befehl, Anfang der letzten Antwortzeile)
_ABFRAGEN: dict[str, tuple[tuple[str, str], ...]] = {
    M5: (("get", "m|"), ("pos", "P|"), ("stats", "s|end"), ("live", "lv|"), ("mqtt", "mq|"), ("led", "LD|"), ("lang", "lg|"), ("wifiloc", "WL|")),
    SX: (("get", "m|"), ("stats", "s|end"), ("live", "lv|"), ("mqtt", "mq|"), ("led", "LD|"), ("lang", "lg|"), ("wifiloc", "WL|")),
    GAT: (("get", "m|"), ("pos", "P|"), ("kget", "k|end"), ("live", "lv|")),
}


async def text(hass: HomeAssistant, schluessel: str, werte: dict[str, str] | None = None, art: str = "exceptions") -> str:
    """Text in der Sprache von Home Assistant, für Fenster, die ihn nicht selbst übersetzen."""
    alle = await async_get_translations(hass, hass.config.language, art, [DOMAIN])
    t = alle.get(f"component.{DOMAIN}.{art}.{schluessel}" + (".message" if art == "exceptions" else ""), schluessel)
    for k, v in (werte or {}).items():
        t = t.replace("{" + k + "}", str(v))
    return t


async def meldung(hass: HomeAssistant, err: Exception) -> str:
    if isinstance(err, LeitungFehler):
        return await text(hass, err.schluessel)
    if isinstance(err, HomeAssistantError) and err.translation_key:
        return await text(hass, err.translation_key, err.translation_placeholders)
    return str(err)[:200] or type(err).__name__


def fehler(schluessel: str, **platzhalter: str) -> HomeAssistantError:
    """Meldung für den Benutzer, Text steht in translations unter exceptions."""
    return HomeAssistantError(translation_domain=DOMAIN, translation_key=schluessel, translation_placeholders=platzhalter or None)


def _zahl(s: str, vorgabe: int | None = None) -> int | None:
    try:
        return int(s)
    except ValueError:
        return vorgabe


def _ort(d: dict[str, Any], lat: int, lon: int) -> None:
    if lat or lon:
        d["lat"], d["lon"] = lat / 1e7, lon / 1e7


def zeile_lesen(d: dict[str, Any], text: str) -> None:
    """Antwortzeile der ThinkKira-Firmware („m|…“, „E|…“, „lv|…“) in die Werte übernehmen."""
    was, *t = text.split("|")
    t += [""] * 8
    if was == "m" and t[1]:
        d["modus"], d["version"] = t[0], t[1]
    elif was == "P":
        lat, lon = _zahl(t[0], 0) or 0, _zahl(t[1], 0) or 0
        _ort(d, lat, lon)
        d["gps_fix"], d["satelliten"] = t[2] == "1", _zahl(t[3])
    elif was == "E":
        d["profil"] = _zahl(t[0])
        if (a := _zahl(t[1], -1)) is not None and a >= 0:
            d["akku"] = min(a, 100)
        d["laedt"] = t[2] == "1"
    elif was == "B":
        d["startgrund"] = t[0]
        if s := _zahl(t[1]):
            d["seit"] = s
    elif was == "s" and t[0] != "end":
        for k, w in zip(("pakete_gut", "pakete_fehler", "pakete_gesendet", "pakete_weiter"), t, strict=False):
            d[k] = _zahl(w)
        d["_gehoert"] = None
    elif was == "h" and (s := _zahl(t[3])) is not None and (d.get("_gehoert") is None or s < d["_gehoert"]):
        d["_gehoert"] = s
        d["gehoert"] = dt_util.utcnow().replace(microsecond=0) - dt_util.dt.timedelta(seconds=s)
    elif was == "lv":
        # Adresse und Name dürfen „|“ nicht enthalten, trotzdem alles dahinter mitnehmen
        d["live"] = {"an": t[0] == "1", "sek": _zahl(t[1], 60), "status": t[2], "name": t[3], "url": "|".join(text.split("|")[5:])}
    elif was == "mq":
        d["mqtt_stand"] = _zahl(t[1], 0)
    elif was == "LD":
        d["led"] = {"an": t[0] == "1", "rest": "|".join(t[1:3])}
    elif was == "lg":
        d["sprache"] = t[0]
    elif was == "WL":
        d["wlan_ortung"] = t[0] == "1"
    elif was == "k" and "=" in text:
        k, _, w = text[2:].partition("=")
        d.setdefault("kira", {})[k] = w
        if k == "profile":
            d["profil"] = _zahl(w)
        elif k == "lang":
            d["sprache"] = w


def paket_lesen(d: dict[str, Any], f: Nachricht) -> str:
    """Ein FromRadio-Paket übernehmen. Liefert den Text, wenn es eine ThinkKira-Antwort ist."""
    if 3 in f:
        i = f.in_(3)
        d["nummer"] = i.zahl(1)
        if chip := proto.chip_nummer(i.daten(12)):
            d["chip"] = chip
        if 15 in i:
            d["knoten"] = i.zahl(15)
    elif 4 in f:
        n = f.in_(4)
        nummer, u = n.zahl(1), n.in_(2)
        if nummer != d.get("nummer"):
            d.setdefault("namen", {})[nummer] = u.text(2) or u.text(3) or proto.knoten_id(nummer)
            return ""
        d["name"], d["kurz"] = u.text(2) or d.get("name", ""), u.text(3)
        if 3 in n:
            p = n.in_(3)
            _ort(d, p.i32(1), p.i32(2))
            if 3 in p:
                d["hoehe"] = p.i32(3)
        if 6 in n:
            _messwerte(d, n.in_(6))
    elif 5 in f and 2 in f.in_(5):
        d["_position"] = f.in_(5).daten(2)
        d["gps"] = Nachricht(d["_position"]).zahl(13) == 1
    elif 9 in f and 1 in f.in_(9):
        d["_mqtt"] = f.in_(9).daten(1)
        d["mqtt"] = bool(Nachricht(d["_mqtt"]).zahl(1))
    elif 10 in f:
        k = f.in_(10)
        s = k.in_(2)
        if k.zahl(3):
            d.setdefault("kanaele", {})[k.zahl(1)] = {"name": s.text(3), "mqtt": bool(s.zahl(5) or s.zahl(6))}
        else:
            d.setdefault("kanaele", {}).pop(k.zahl(1), None)
    elif 2 in f:
        p = f.in_(2)
        x = p.in_(4)
        port, eigen = x.zahl(1), p.zahl(1) in (0, d.get("nummer"))
        if port == proto.THINKKIRA and eigen:
            return x.daten(2).decode("utf-8", "replace")
        if port == proto.TELEMETRIE and eigen and 2 in x.in_(2):
            _messwerte(d, x.in_(2).in_(2))
        elif port == proto.POSITION and eigen:
            pos = x.in_(2)
            _ort(d, pos.i32(1), pos.i32(2))
            if 19 in pos:
                d["satelliten"] = pos.zahl(19)
    return ""


def _messwerte(d: dict[str, Any], m: Nachricht) -> None:
    if 1 in m:
        d["akku"] = min(m.zahl(1), 100)  # 101 heißt „am Strom“
        if "usb" not in d:  # M5 und SX sagen das genauer im Bericht, das GAT nur hier
            d["laedt"] = m.zahl(1) > 100
    if m.komma(2):
        d["spannung"] = round(m.komma(2), 2)
    if 3 in m:
        d["auslastung"] = round(m.komma(3), 1)
    if 4 in m:
        d["sendezeit"] = round(m.komma(4), 2)
    if 5 in m:
        d["seit"] = m.zahl(5)


def bericht_lesen(r: dict[str, Any]) -> dict[str, Any]:
    """/json/report von M5 und SX. Leer, wenn es kein ThinkKira-Gerät ist."""
    data = r.get("data") if isinstance(r, dict) else None
    tk = data.get("thinkkira") if isinstance(data, dict) else None
    if not isinstance(tk, dict) or str(tk.get("modell")).lower() not in (M5, SX):
        return {}

    def teil(name: str) -> dict[str, Any]:
        t = data.get(name)
        return t if isinstance(t, dict) else {}

    p, a, m, f, w = teil("power"), teil("airtime"), teil("memory"), teil("radio"), teil("wifi")
    wahr = {"true": True, "false": False}
    out = {
        "modell": str(tk["modell"]).lower(),
        "name": str(tk.get("name") or "").strip()[:60],
        "kurz": str(tk.get("kurz") or "").strip()[:10],
        "version": str(tk.get("version") or ""),
        "laedt": wahr.get(str(p.get("is_charging")).lower()),
        "usb": wahr.get(str(p.get("has_usb")).lower()),
        "auslastung": a.get("channel_utilization"),
        "sendezeit": a.get("utilization_tx"),
        "seit": a.get("seconds_since_boot"),
        "neustarts": teil("device").get("reboot_counter"),
        "speicher": m.get("heap_free"),
        "frequenz": f.get("frequency"),
        "wlan_signal": w.get("rssi"),
        "ip": w.get("ip"),
    }
    if wahr.get(str(p.get("has_battery")).lower()):
        if isinstance(b := p.get("battery_percent"), (int, float)) and b >= 0:
            out["akku"] = min(b, 100)
        if isinstance(v := p.get("battery_voltage_mv"), (int, float)) and v > 0:
            out["spannung"] = round(v / 1000, 2)
    return {k: v for k, v in out.items() if v is not None}


async def bericht_holen(hass: HomeAssistant, host: str, sek: float = 8) -> dict[str, Any]:
    """Werte über die Webseite des Geräts. Stört keine andere Verbindung."""
    try:
        async with async_get_clientsession(hass).get(f"http://{host}/json/report", timeout=aiohttp.ClientTimeout(total=sek), allow_redirects=False) as r:
            if r.status != 200:
                return {}
            return bericht_lesen(await r.json(content_type=None))
    except (aiohttp.ClientError, TimeoutError, ValueError) as err:
        raise LeitungFehler("nicht_erreichbar", str(err)) from err


class Sitzung:
    """Gespräch über eine offene Leitung."""

    def __init__(self, geraet: ThinkKiraGeraet, leitung: Leitung, ich: Mithoerer) -> None:
        self.g, self.leitung, self.ich = geraet, leitung, ich

    async def _naechstes(self, ende: float) -> tuple[Nachricht, str] | None:
        rest = ende - time.monotonic()
        roh = await self.ich.warten(rest) if rest > 0 or self.ich.pakete else None
        if roh is None:
            if self.leitung.tot:
                raise LeitungFehler("verbindung_verloren")
            return None
        f = Nachricht(roh)
        text = paket_lesen(self.g.d, f)
        if text:
            zeile_lesen(self.g.d, text)
        return f, text

    async def anmelden(self, nur_kennung: bool = False) -> None:
        """Einstellungen abholen. Erst danach schickt das Gerät Antworten auf dieser Leitung."""
        for sek in (8, 12):
            await self.leitung.senden(proto.abfragen(proto.NUR_EINSTELLUNGEN))
            ende = time.monotonic() + sek
            while x := await self._naechstes(ende):
                if (nur_kennung and self.g.d.get("chip")) or x[0].zahl(7) == proto.NUR_EINSTELLUNGEN:
                    self.leitung.bereit = True
                    return
                if 3 not in x[0] and 2 not in x[0]:
                    ende = max(ende, time.monotonic() + 4)  # kommt noch etwas, weiter warten
        raise LeitungFehler("keine_antwort")

    async def fragen(self, befehl: str, antwort: str, sek: float = 4) -> str:
        """Befehl senden und auf die passende Antwortzeile warten. Leer: keine Antwort. „err|…“ wird zur Meldung."""
        await self.leitung.senden(proto.befehl(self.g.nummer, befehl))
        ende = time.monotonic() + sek
        while x := await self._naechstes(ende):
            if x[1].startswith(antwort):
                return x[1]
            if x[1].startswith("err|"):
                raise fehler("geraet_meldet", meldung=x[1][4:200])
        return ""

    async def senden(self, b: bytes) -> None:
        await self.leitung.senden(b)

    async def knoten(self) -> None:
        """Namen der anderen Geräte im Mesh."""
        await self.leitung.senden(proto.abfragen(proto.NUR_KNOTEN))
        ende = time.monotonic() + 8
        while x := await self._naechstes(ende):
            if x[0].zahl(7) == proto.NUR_KNOTEN:
                return
            ende = time.monotonic() + 4


class ThinkKiraGeraet:
    """Verbindung und letzter Stand eines Geräts."""

    def __init__(self, hass: HomeAssistant, modell: str, weg: str, host: str = "", port: str = "", chip: str = "") -> None:
        self.hass, self.modell, self.weg, self.host, self.port, self.chip = hass, modell, weg, host, port, chip
        self.d: dict[str, Any] = {}
        self.dauerhaft = False  # USB: Leitung offen lassen und mithören
        self.gesperrt = False  # es läuft gerade ein Update über das Kabel
        self.beim_empfang: Callable[[Nachricht], None] | None = None
        self.leitung: Leitung | None = None
        self._auf = asyncio.Lock()
        self._gespraech = asyncio.Lock()
        self._hoert: asyncio.Task[None] | None = None

    @property
    def nummer(self) -> int:
        return self.d.get("nummer", 0)

    # ----- Leitung
    async def leitung_holen(self, name: str) -> tuple[Leitung, Mithoerer]:
        """Leitung öffnen (oder die offene mitbenutzen) und unter diesem Namen mithören."""
        async with self._auf:
            if self.gesperrt:
                raise LeitungFehler("update_laeuft")
            jarvis = jarvis_bruecke(self.hass) if self.weg == USB else None
            ln = self.leitung
            if ln and not ln.tot and self.weg == USB and (isinstance(ln, JarvisLeitung) != bool(jarvis) or ln.port != self.port):
                await ln.schliessen()  # Jarvis kam dazu oder ist weg (den Anschluss hält immer nur einer), oder neu eingesteckt
            if not ln or ln.tot:
                if ln:
                    await ln.schliessen()
                if self.weg == WLAN:
                    ln = WlanLeitung(self.hass, self.host)
                elif jarvis:
                    ln = JarvisLeitung(self.hass, jarvis, self.port)
                else:
                    ln = UsbLeitung(self.hass, self.port)
                try:
                    await ln.oeffnen()
                except BaseException:
                    await ln.schliessen()
                    raise
                self.leitung = ln
            return ln, ln.dazu(name)

    async def leitung_lassen(self, ln: Leitung, name: str) -> None:
        async with self._auf:
            ln.mithoerer.pop(name, None)
            if ln.tot or not ln.mithoerer:
                await ln.schliessen()
                if self.leitung is ln:
                    self.leitung = None

    def fenster_offen(self) -> bool:
        """Ein Fenster der ThinkKira-Oberfläche spricht gerade mit dem Gerät."""
        return bool(self.leitung and not self.leitung.tot and any(n.startswith("fenster-") for n in self.leitung.mithoerer))

    @contextlib.asynccontextmanager
    async def sitzung(self, nur_kennung: bool = False, frisch: bool = False) -> AsyncIterator[Sitzung]:
        """Gespräch mit dem Gerät. frisch: Einstellungen neu abholen, auch wenn die Leitung schon offen ist."""
        async with self._gespraech:
            name = "ha-" + secrets.token_hex(3)
            ln, ich = await self.leitung_holen(name)
            try:
                s = Sitzung(self, ln, ich)
                # Ein offenes Fenster holt gerade selbst die Einstellungen ab: nicht dazwischenfunken
                if (not ln.bereit or frisch) and not (self.fenster_offen() and self.nummer):
                    await s.anmelden(nur_kennung)
                if self.chip and self.d.get("chip") and self.d["chip"] != self.chip:
                    raise LeitungFehler("anderes_geraet")
                yield s
            finally:
                await self.leitung_lassen(ln, name)

    async def schliessen(self) -> None:
        if self._hoert:
            self._hoert.cancel()
            with contextlib.suppress(asyncio.CancelledError, Exception):
                await self._hoert
            self._hoert = None
        async with self._auf:
            if self.leitung:
                await self.leitung.schliessen()
                self.leitung = None

    # ----- Mithören (USB)
    async def mithoeren(self) -> None:
        """Leitung dauerhaft offen halten und Nachrichten melden."""
        if self._hoert and not self._hoert.done():
            return
        ln, ich = await self.leitung_holen("mithoeren")
        self._hoert = self.hass.async_create_background_task(self._hoeren(ln, ich), "thinkkira mithören")

    async def _hoeren(self, ln: Leitung, ich: Mithoerer) -> None:
        try:
            while not ln.tot:
                if roh := await ich.warten(60):
                    f = Nachricht(roh)
                    if text := paket_lesen(self.d, f):
                        zeile_lesen(self.d, text)
                    if self.beim_empfang:
                        self.beim_empfang(f)
        finally:
            await self.leitung_lassen(ln, "mithoeren")

    # ----- Lesen
    async def kennung(self) -> dict[str, Any]:
        """Chip-Nummer und Name, für die Einrichtung."""
        async with self.sitzung(nur_kennung=self.weg == WLAN) as s:
            if self.weg == USB:
                await s.fragen("get", "m|", 6)
        return self.d

    async def einzelheiten(self) -> None:
        """Alles lesen, was nur das Gerät selbst sagt."""
        async with self.sitzung(frisch=True) as s:
            fehlt = []
            for befehl, antwort in _ABFRAGEN[self.modell]:
                try:
                    if not await s.fragen(befehl, antwort):
                        fehlt.append((befehl, antwort))
                except HomeAssistantError:  # ältere Firmware kennt den Befehl nicht
                    continue
            if len(fehlt) == len(_ABFRAGEN[self.modell]):
                raise LeitungFehler("keine_antwort")
            for befehl, antwort in fehlt:  # M5/SX: ein anderes Programm kann die Antwort weggelesen haben
                with contextlib.suppress(HomeAssistantError):
                    await s.fragen(befehl, antwort, 2)
            if self.dauerhaft and "namen" not in self.d and not self.fenster_offen():
                await s.knoten()

    async def bericht(self) -> dict[str, Any]:
        r = await bericht_holen(self.hass, self.host)
        if not r:
            raise LeitungFehler("keine_antwort")
        return r

    # ----- Steuern
    async def befehl(self, text: str, antwort: str, sek: float = 6) -> str:
        """Befehl mit Antwort. Bleibt sie aus, Meldung an den Benutzer."""
        try:
            async with self.sitzung() as s:
                r = await s.fragen(text, antwort, sek) or await s.fragen(text, antwort, sek)
        except LeitungFehler as err:
            raise fehler(err.schluessel) from err
        if not r:
            raise fehler("keine_antwort")
        return r

    async def senden(self, *pakete: bytes) -> None:
        """Pakete ohne Antwort (Einstellungen, Neustart, Nachricht)."""
        try:
            async with self.sitzung() as s:
                for p in pakete:
                    await s.senden(p)
                await asyncio.sleep(0.5)  # nicht sofort auflegen, sonst geht das letzte Paket verloren
        except LeitungFehler as err:
            raise fehler(err.schluessel) from err

    async def neustart(self) -> None:
        await self._mit_nummer(lambda n: proto.verwalten(n, proto.feld(97, 2)))

    async def gps(self, an: bool) -> None:
        await self._einstellung("_position", 13, an, lambda roh: proto.feld(34, proto.feld(2, roh)))
        self.d["gps"] = an

    async def mqtt(self, an: bool) -> None:
        if an and not any(k["mqtt"] for k in self.d.get("kanaele", {}).values()):
            raise fehler("mqtt_kein_kanal")
        await self._einstellung("_mqtt", 1, an, lambda roh: proto.feld(35, proto.feld(1, roh)))
        self.d["mqtt"] = an

    async def _einstellung(self, name: str, nr: int, an: bool, admin: Callable[[bytes], bytes]) -> None:
        """Einen Schalter in einer Meshtastic-Einstellung umlegen. Alles andere darin bleibt Byte für Byte gleich:
        Das neue Feld kommt hinten dran, bei Protobuf gilt das letzte."""
        try:
            async with self.sitzung(frisch=True) as s:  # frisch lesen, sonst überschreiben wir Änderungen aus der App
                roh = self.d.get(name)
                if roh is None:
                    raise fehler("keine_antwort")
                await s.senden(proto.verwalten(self.nummer, admin(roh + proto.feld(nr, int(an)))))
                await asyncio.sleep(0.5)
        except LeitungFehler as err:
            raise fehler(err.schluessel) from err

    async def _mit_nummer(self, bauen: Callable[[int], bytes]) -> None:
        try:
            async with self.sitzung() as s:
                await s.senden(bauen(self.nummer))
                await asyncio.sleep(0.5)
        except LeitungFehler as err:
            raise fehler(err.schluessel) from err

    async def nachricht(self, text: str, an: int = proto.AN_ALLE, kanal: int = 0) -> None:
        roh = text.strip().encode()
        if not roh or len(roh) > 200:
            raise fehler("nachricht_laenge")
        await self.senden(proto.paket(an, proto.TEXT, roh, kanal, bestaetigen=an != proto.AN_ALLE))
