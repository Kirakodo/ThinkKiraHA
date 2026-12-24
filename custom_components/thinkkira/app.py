"""Die ThinkKira-Oberfläche in Home Assistant: dieselbe wie im PC-Programm und in der Android-App.

Die Oberfläche liegt fertig gebaut in ui/ (Release „oberflaeche“ des Repos ThinkKira, holen mit scripts/oberflaeche.py) und
fragt nur Home Assistant. Hier steht, was sie dafür braucht: Geräteliste, offene Geräte, Updates und Firmware-Dateien.
"""

from __future__ import annotations

import asyncio
import base64
import binascii
from collections.abc import Awaitable
import ipaddress
import json
import logging
from pathlib import Path
import re
import secrets
import socket
import time
from typing import Any
from urllib.parse import urlsplit

import aiohttp
from aiohttp import web
from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import KEY_HASS_USER, HomeAssistantView, StaticPathConfig
from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.const import CONF_HOST
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.translation import async_get_translations
from homeassistant.loader import async_get_integration

from .const import CONF_MODELL, CONF_WEG, DOMAIN, REPO
from .coordinator import ThinkKiraCoordinator
from .geraet import fehler
from .leitung import Leitung, LeitungFehler, Mithoerer
from .proto import Nachricht

_LOGGER = logging.getLogger(__name__)
PFAD = "/thinkkira_app"
_STILL = 45  # Sekunden ohne Abruf, dann gilt das Fenster als geschlossen


async def einrichten(hass: HomeAssistant) -> None:
    """Menüpunkt „ThinkKira“ anlegen (nur für Administratoren)."""
    daten = hass.data[DOMAIN]
    if daten.get("menue"):
        return
    daten["menue"] = True
    ordner = Path(__file__).parent
    if not daten.get("pfade"):
        daten["pfade"] = True
        version = str((await async_get_integration(hass, DOMAIN)).version)
        daten["version"] = version
        await hass.http.async_register_static_paths([
            StaticPathConfig(f"{PFAD}/panel.js", str(ordner / "panel.js"), False),
            StaticPathConfig(f"{PFAD}/{version}", str(ordner / "ui"), False),
        ])
        hass.http.register_view(AppView(hass))
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=DOMAIN,
        webcomponent_name="thinkkira-panel",
        sidebar_title="ThinkKira",
        sidebar_icon="mdi:hexagon-outline",
        module_url=f"{PFAD}/panel.js?v={daten['version']}",
        config={"seite": f"{PFAD}/{daten['version']}/index.html"},
        require_admin=True,
    )


@callback
def entfernen(hass: HomeAssistant) -> None:
    if hass.data[DOMAIN].pop("menue", None):
        frontend.async_remove_panel(hass, DOMAIN)


class AppFehler(Exception):
    def __init__(self, text: str, status: int = 503) -> None:
        super().__init__(text)
        self.status = status


class AppView(HomeAssistantView):
    url = "/api/thinkkira/app/{pfad:.*}"
    name = "api:thinkkira:app"

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.fenster: dict[str, tuple[ThinkKiraCoordinator, Leitung, Mithoerer]] = {}
        self.auftraege: dict[str, dict[str, Any]] = {}
        self.dateien: dict[str, tuple[float, bytes]] = {}
        self._putzt: asyncio.Task[None] | None = None

    async def get(self, request: web.Request, pfad: str) -> web.Response:
        return await self._antwort(request, pfad, {})

    async def post(self, request: web.Request, pfad: str) -> web.Response:
        try:
            d = await request.json()
        except ValueError:
            d = None
        if not isinstance(d, dict):
            return self.json({"fehler": "JSON"}, 400)
        return await self._antwort(request, pfad, d)

    async def _antwort(self, request: web.Request, pfad: str, d: dict[str, Any]) -> web.Response:
        if not request[KEY_HASS_USER].is_admin:
            return self.json({"fehler": await self._text("app_admin")}, 403)
        t = pfad.split("/")
        post = request.method == "POST"
        try:
            match (t[0], post, len(t)):
                case ("fw", _, 2) if t[1] in REPO:
                    return await (self._wetter(d) if post and "weather" in request.query else self._firmware(t[1], request.query))
                case ("geraete", False, 1):
                    return self.json({"geraete": self._geraete()})
                case ("suchen", True, 1):
                    return self.json({"hinweis": await self._suchen(), "geraete": self._geraete()})
                case ("adresse", True, 1):
                    return self.json({"id": await self._adresse(str(d.get("adresse") or "").strip()[:120]), "geraete": self._geraete()})
                case ("lesen", True, 1):
                    return self.json(await self._lesen([str(s)[:40] for s in (d.get("sitzungen") or [])][:40]))
                case ("live", True, 1):
                    return self.json({"status": await self._live(str(d.get("url") or ""), d.get("daten"))})
                case ("job", False, 2) if t[1] in self.auftraege:
                    return self.json(self.auftraege[t[1]])
                case ("g", True, 3):
                    return self.json(await self._geraet(t[1], t[2], d))
            return self.json({"fehler": "404"}, 404)
        except AppFehler as err:
            return self.json({"fehler": str(err)}, err.status)
        except LeitungFehler as err:
            return self.json({"fehler": await self._text(err.schluessel)}, 503)
        except HomeAssistantError as err:
            return self.json({"fehler": await self._meldung(err)}, 503)

    # ----- Texte in der Sprache von Home Assistant
    async def _text(self, schluessel: str, werte: dict[str, str] | None = None, art: str = "exceptions") -> str:
        alle = await async_get_translations(self.hass, self.hass.config.language, art, [DOMAIN])
        name = f"component.{DOMAIN}.{art}.{schluessel}" + (".message" if art == "exceptions" else "")
        text = alle.get(name, schluessel)
        for k, v in (werte or {}).items():
            text = text.replace("{" + k + "}", str(v))
        return text

    async def _meldung(self, err: Exception) -> str:
        if isinstance(err, HomeAssistantError) and err.translation_key:
            return await self._text(err.translation_key, err.translation_placeholders)
        return str(err) or type(err).__name__

    # ----- Geräte
    def _alle(self) -> dict[str, ThinkKiraCoordinator]:
        return {
            e.unique_id: e.runtime_data
            for e in self.hass.config_entries.async_entries(DOMAIN)
            if e.unique_id and e.state is ConfigEntryState.LOADED
        }

    def _geraete(self) -> list[dict[str, Any]]:
        geladen = self._alle()
        out = []
        for e in self.hass.config_entries.async_entries(DOMAIN):
            c = geladen.get(e.unique_id or "")
            d = c.geraet.d if c else {}
            out.append({
                "id": e.unique_id,
                "modell": e.data[CONF_MODELL],
                "name": d.get("name") or e.title,
                "kurz": d.get("kurz") or "",
                "version": d.get("version") or "",
                "weg": e.data[CONF_WEG],
                "online": bool(c and (c.last_update_success or c.geraet.gesperrt)),
            })
        return out

    async def _suchen(self) -> str:
        from . import geraete_anbieten  # noqa: PLC0415

        neu = await geraete_anbieten(self.hass)
        return await self._text("app_gefunden", {"namen": ", ".join(r["name"] or ip for ip, r in neu.items())}) if neu else ""

    async def _adresse(self, host: str) -> str:
        """Von Hand eingetippte Adresse: genauso hinzufügen wie unter Geräte & Dienste."""
        flows = self.hass.config_entries.flow
        r = await flows.async_init(DOMAIN, context={"source": SOURCE_USER})
        r = await flows.async_configure(r["flow_id"], {"next_step_id": "adresse"})
        r = await flows.async_configure(r["flow_id"], {CONF_HOST: host})
        if r["type"] == "create_entry":
            return r["result"].unique_id
        if r["type"] == "form":
            flows.async_abort(r["flow_id"])
            raise AppFehler(await self._text("error." + next(iter(r["errors"].values())), art="config"))
        host = host.removeprefix("http://").rstrip("/")
        if da := next((e for e in self.hass.config_entries.async_entries(DOMAIN) if e.data.get(CONF_HOST) == host), None):
            return da.unique_id
        raise AppFehler(await self._text("abort." + r["reason"], art="config"))

    async def _geraet(self, chip: str, was: str, d: dict[str, Any]) -> dict[str, Any]:
        c = self._alle().get(chip)
        if not c:
            raise AppFehler(await self._text("nicht_erreichbar"), 404)
        if was == "update":
            return {"job": self._update(c)}
        name = "fenster-" + re.sub(r"[^A-Za-z0-9]", "", str(d.get("sitzung") or ""))[:40]
        if name == "fenster-" or was not in ("auf", "senden", "zu"):
            raise AppFehler("404", 404)
        if was == "auf":
            ln, ich = await c.geraet.leitung_holen(name)
            ich.zuletzt = time.monotonic()
            self.fenster[name] = (c, ln, ich)
            if not self._putzt or self._putzt.done():
                self._putzt = self.hass.async_create_background_task(self._putzen(), "thinkkira fenster")
        elif was == "zu":
            await self._zu(name)
        else:
            offen = self.fenster.get(name)
            if not offen or offen[1].tot:
                raise AppFehler(await self._text("verbindung_verloren"), 410)
            offen[2].zuletzt = time.monotonic()
            for r in [str(b) for b in (d.get("rahmen") or [])][:50]:
                try:
                    roh = base64.b64decode(r, validate=True)
                except binascii.Error:
                    raise AppFehler("base64", 400) from None
                if len(roh) > 512:
                    raise AppFehler("512", 400)
                # „Trennen“ der Oberfläche nicht weitergeben: Die Leitung gehört auch Home Assistant und anderen Fenstern
                if 4 not in Nachricht(roh):
                    await offen[1].senden(roh)
        return {"ok": True}

    async def _zu(self, name: str) -> None:
        if offen := self.fenster.pop(name, None):
            await offen[0].geraet.leitung_lassen(offen[1], name)

    async def _putzen(self) -> None:
        """Fenster, die einfach geschlossen wurden, fragen nicht mehr nach: Leitung freigeben."""
        while self.fenster:
            await asyncio.sleep(5)
            for n in [n for n, (_c, _ln, ich) in self.fenster.items() if time.monotonic() - ich.zuletzt > _STILL]:
                await self._zu(n)

    async def _lesen(self, sitzungen: list[str]) -> dict[str, Any]:
        """Ein Abruf für alle Geräte eines Fensters: Der Browser hat je Server nur wenige Verbindungen gleichzeitig."""
        ende = time.monotonic() + 2.5
        while True:
            rahmen: dict[str, list[str]] = {}
            zu: list[str] = []
            for s in sitzungen:
                offen = self.fenster.get("fenster-" + s)
                if offen:
                    offen[2].zuletzt = time.monotonic()
                    if q := offen[2].pakete:
                        rahmen[s] = [base64.b64encode(q.popleft()).decode() for _ in range(min(400, len(q)))]
                        continue
                if not offen or offen[1].tot:
                    zu.append(s)
                    await self._zu("fenster-" + s)
            if rahmen or zu or time.monotonic() >= ende:
                return {"rahmen": rahmen, "zu": zu}
            await asyncio.sleep(0.04)

    # ----- Firmware
    def _update(self, c: ThinkKiraCoordinator) -> str:
        from .update import aufspielen  # noqa: PLC0415

        for nr, j in self.auftraege.items():
            if j["chip"] == c.chip and not j["fertig"]:
                return nr  # zwei Fenster sehen denselben Auftrag
        for nr in [n for n, j in self.auftraege.items() if j["fertig"]][:-10]:
            del self.auftraege[nr]
        nr = secrets.token_hex(6)
        j = self.auftraege[nr] = {"chip": c.chip, "fertig": False, "ok": False, "prozent": 0, "meldung": "", "schritt": ""}

        async def lauf() -> None:
            try:
                await aufspielen(self.hass, c, lambda p: j.update(prozent=p or 0))
                j["ok"] = True
            except Exception as err:  # noqa: BLE001 - die Meldung steht im Fenster
                _LOGGER.debug("Update: %r", err)
                j["meldung"] = await self._meldung(err)
            finally:
                j["fertig"] = True

        c.config_entry.async_create_background_task(self.hass, lauf(), "thinkkira update")
        return nr

    async def _firmware(self, modell: str, q: Any) -> web.Response:
        """Wie firmware.php der ThinkKira-Repos: ?asset= ?tag=&asset= ?releases ?maps ?map= ?mt="""
        asset, wo = q.get("asset", ""), "latest/download"
        if "releases" in q:
            wo, asset = "", "releases.atom"
        elif mt := q.get("mt"):
            wo, asset = "download/meshtastic", "meshtastic.json" if mt == "info" else f"meshtastic-{mt}.factory.bin"
        elif "maps" in q:
            wo, asset = "download/karten", "karten.json"
        elif karte := q.get("map"):
            wo, asset = "download/karten-voll" if karte.startswith("voll-") else "download/karten", karte + ".tkm"
        elif tag := q.get("tag"):
            wo = "download/" + tag
        name = r"(manifest|karten)\.json|(thinkkira|meshtastic)[a-z0-9._-]{0,60}" + (r"|[a-z0-9-]{1,40}\.tkm" if q.get("map") else "")
        if wo and not (re.fullmatch(name, asset) and re.fullmatch(r"latest/download|download/(v\d+\.\d+\.\d+|meshtastic|karten|karten-voll)", wo)):
            return web.Response(status=404)
        roh = await self._laden(f"https://github.com/{REPO[modell]}/" + (f"releases/{wo}/{asset}" if wo else asset))
        if not wo:
            roh = _ausgaben(roh)
            asset = "releases.json"
        art = {"json": "application/json", "js": "text/javascript", "css": "text/css", "zip": "application/zip"}
        return web.Response(
            body=roh,
            content_type=art.get(asset.rsplit(".", 1)[-1], "application/octet-stream"),
            headers={"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"},
        )

    async def _laden(self, url: str) -> bytes:
        alt = self.dateien.get(url)
        if alt and time.monotonic() - alt[0] < 600:
            return alt[1]
        try:
            async with async_get_clientsession(self.hass).get(url, timeout=aiohttp.ClientTimeout(total=180, connect=20)) as r:
                if r.status == 404:
                    raise AppFehler("404", 404)
                r.raise_for_status()
                roh = await r.read()
        except (aiohttp.ClientError, TimeoutError) as err:
            if alt:
                return alt[1]  # GitHub gerade weg: letzte Fassung
            raise fehler("github") from err
        if len(roh) < 3_000_000:
            self.dateien.pop(url, None)
            while len(self.dateien) >= 24:
                del self.dateien[next(iter(self.dateien))]
            self.dateien[url] = (time.monotonic(), roh)
        return roh

    # ----- Anfragen ins Internet, die der Browser nicht selbst stellen darf
    async def _ohne_absturz(self, anfrage: Awaitable[aiohttp.ClientResponse], schluessel: str) -> tuple[int, str]:
        try:
            async with await anfrage as r:
                return r.status, (await r.content.read(20000)).decode("utf-8", "replace")
        except (aiohttp.ClientError, TimeoutError, OSError) as err:
            raise AppFehler(await self._text(schluessel), 502) from err

    async def _wetter(self, d: dict[str, Any]) -> web.Response:
        """Wetter-Seite des Konfigurators: eigener WeatherNow-Server, nur die Kurzzeile W1|…"""
        server, token, ort = str(d.get("server") or "").rstrip("/"), str(d.get("token") or ""), str(d.get("ort") or "").strip()[:80]
        try:
            lat, lon = float(d.get("lat") or 0), float(d.get("lon") or 0)
        except (TypeError, ValueError):
            lat = lon = 999
        gut = re.fullmatch(r"https?://[A-Za-z0-9.\-]+(:\d{1,5})?", server) and re.fullmatch(r"[A-Za-z0-9_\-]{8,100}", token)
        if not gut or abs(lat) > 90 or abs(lon) > 180 or not (lat or lon or ort):
            return web.Response(text=await self._text("wetter_eingabe"), status=400)
        status, text = await self._ohne_absturz(
            async_get_clientsession(self.hass).get(
                f"{server}/api/v1/weather",
                params={"format": "kira", **({"ort": ort} if ort else {"lat": str(round(lat, 4)), "lon": str(round(lon, 4))})},
                headers={"Authorization": f"Bearer {token}"},
                timeout=aiohttp.ClientTimeout(total=30),
                allow_redirects=False,
            ),
            "wetter_server",
        )
        if status in (401, 429):
            return web.Response(text=await self._text("wetter_token"), status=403)
        if status == 404 and ort:
            return web.Response(text=await self._text("wetter_ort"), status=404)
        return web.Response(text=text, status=status, headers={"Cache-Control": "no-store"})

    async def _live(self, url: str, daten: Any) -> int:
        """Live-Standort des GAT an die eingetragene Adresse schicken. Nur ins Internet, nie ins eigene Netz."""
        u = urlsplit(url)
        if u.scheme != "https" or not u.hostname or not isinstance(daten, dict) or len(json.dumps(daten)) > 4000:
            raise AppFehler(await self._text("live_https"), 400)
        try:
            ips = {i[4][0] for i in await self.hass.loop.getaddrinfo(u.hostname, u.port or 443, type=socket.SOCK_STREAM)}
        except OSError:
            ips = set()
        if not ips or not all(ipaddress.ip_address(str(i).split("%")[0]).is_global for i in ips):
            raise AppFehler(await self._text("live_weg"))
        return (
            await self._ohne_absturz(
                async_get_clientsession(self.hass).post(url, json=daten, timeout=aiohttp.ClientTimeout(total=15), allow_redirects=False), "live_weg"
            )
        )[0]


def _ausgaben(roh: bytes) -> bytes:
    """releases.atom → [{tag, date}], ohne das Abfragelimit der GitHub-API."""
    out = []
    for e in re.findall(r"<entry>.*?</entry>", roh.decode("utf-8", "replace"), re.DOTALL):
        if h := re.search(r'href="[^"]*/releases/tag/(v\d+\.\d+\.\d+)"', e):
            u = re.search(r"<updated>([^<]{10})", e)
            out.append({"tag": h[1], "date": u[1] if u else ""})
    return json.dumps(out).encode()

