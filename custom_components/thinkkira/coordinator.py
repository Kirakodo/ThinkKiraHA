"""Werte regelmäßig holen: jede Minute die Webseite (M5, SX), alle paar Minuten die Einzelheiten."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from datetime import datetime, timedelta
import logging
import re
import time
from typing import Any

import aiohttp
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_NAME, CONF_PORT
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from . import proto
from .const import (
    CONF_DETAILS,
    CONF_MITLESEN,
    CONF_MODELL,
    CONF_SERIENNR,
    CONF_WEG,
    DETAILS_VORGABE,
    DOMAIN,
    GAT,
    REPO,
    USB,
    WLAN,
)
from .geraet import ThinkKiraGeraet
from .leitung import LeitungFehler
from .proto import Nachricht
from .suche import usb_suchen, wlan_suchen

_LOGGER = logging.getLogger(__name__)

type ThinkKiraEntry = ConfigEntry[ThinkKiraCoordinator]


class ThinkKiraCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    config_entry: ThinkKiraEntry

    def __init__(self, hass: HomeAssistant, entry: ThinkKiraEntry) -> None:
        super().__init__(hass, _LOGGER, config_entry=entry, name=f"ThinkKira {entry.title}", update_interval=timedelta(seconds=60))
        d = entry.data
        self.modell: str = d[CONF_MODELL]
        self.weg: str = d[CONF_WEG]
        self.chip: str = entry.unique_id or ""
        self.geraet = ThinkKiraGeraet(hass, self.modell, self.weg, host=d.get(CONF_HOST, ""), port=d.get(CONF_PORT, ""), chip=self.chip)
        self.geraet.d["name"] = d.get(CONF_NAME, "")
        self.geraet.dauerhaft = self.weg == USB and entry.options.get(CONF_MITLESEN, True)
        self.geraet.beim_empfang = self._empfangen
        self.nachricht_hoerer: set[Callable[[dict[str, Any]], None]] = set()
        self._details_alle = entry.options.get(CONF_DETAILS, DETAILS_VORGABE) * 60
        self._details_ab = 0.0
        self._details_fehler = 0
        self._fehler = 0
        self.optionen = dict(entry.options)
        self.seriennr: str = d.get(CONF_SERIENNR, "")
        self._gesucht = 0.0
        self._melden: Callable[[], None] | None = None
        self._live: asyncio.Task[None] | None = None

    # ----- Lesen
    async def _async_update_data(self) -> dict[str, Any]:
        g = self.geraet
        if g.gesperrt:  # Update läuft: letzten Stand behalten
            return dict(g.d)
        try:
            if self.weg == WLAN:
                await self._wlan()
            else:
                await self._usb()
        except LeitungFehler as err:
            self._fehler += 1
            if self.weg == WLAN and self._fehler >= 3 and time.monotonic() - self._gesucht > 1800:
                self._gesucht = time.monotonic()
                self.config_entry.async_create_background_task(self.hass, self._neue_adresse(), "thinkkira adresse suchen")
            raise UpdateFailed(translation_domain=DOMAIN, translation_key=err.schluessel) from err
        self._fehler = 0
        return dict(g.d)

    async def _wlan(self) -> None:
        g = self.geraet
        alt = dict(g.d)
        g.d.update(await g.bericht())
        neu_gestartet = (alt.get("seit") or 0) > (g.d.get("seit") or 0) + 30
        if alt.get("name") != g.d.get("name") or neu_gestartet or alt.get("version") != g.d.get("version"):
            self._details_ab = 0
        if time.monotonic() < self._details_ab:
            return
        try:
            await g.einzelheiten()
            self._details_ab, self._details_fehler = time.monotonic() + self._details_alle, 0
        except LeitungFehler as err:
            if err.schluessel == "anderes_geraet":  # Router hat die Adresse einem anderen ThinkKira gegeben
                self._gesucht = 0
                self._fehler = max(self._fehler, 3)
                raise
            self._details_fehler += 1
            self._details_ab = time.monotonic() + min(600, 60 * self._details_fehler)
            _LOGGER.debug("%s: Einzelheiten nicht lesbar (%s)", self.name, err)

    async def _usb(self) -> None:
        g = self.geraet
        nr = self.seriennr
        da = next((p for p in await usb_suchen(self.hass) if (p["seriennr"] == nr if nr else p["port"] == g.port)), None)
        if not da:
            self._details_ab = 0
            raise LeitungFehler("nicht_angesteckt")
        if da["update"]:
            self._details_ab = 0
            g.d["update_modus"] = True
            raise LeitungFehler("update_modus")
        g.d.pop("update_modus", None)
        g.port = da["port"]
        if time.monotonic() >= self._details_ab or (self.data is None or not self.last_update_success):
            await g.einzelheiten()
            self._details_ab = time.monotonic() + self._details_alle
        if g.dauerhaft:
            await g.mithoeren()
        if self.modell == GAT:
            self._live_pruefen()

    async def _neue_adresse(self) -> None:
        """Gerät unter der alten Adresse weg: im Netz nach demselben Namen suchen und an der Chip-Nummer erkennen."""
        for ip, r in (await wlan_suchen(self.hass)).items():
            if ip == self.geraet.host or r["modell"] != self.modell:
                continue
            try:
                d = await ThinkKiraGeraet(self.hass, self.modell, WLAN, host=ip).kennung()
            except LeitungFehler:
                continue
            if d.get("chip") == self.chip:
                _LOGGER.info("%s hat eine neue Adresse: %s", self.config_entry.title, ip)
                self.geraet.host = ip  # zuerst hier, dann lädt sich der Eintrag nicht neu
                self.hass.config_entries.async_update_entry(self.config_entry, data={**self.config_entry.data, CONF_HOST: ip})
                self._details_ab = 0
                await self.async_request_refresh()
                return

    # ----- Mithören
    @callback
    def _empfangen(self, f: Nachricht) -> None:
        if 2 in f:
            p = f.in_(2)
            x = p.in_(4)
            von = p.zahl(1)
            if x.zahl(1) == proto.TEXT and von not in (0, self.geraet.nummer):
                an = p.zahl(2)
                m = {
                    "text": x.daten(2).decode("utf-8", "replace")[:400],
                    "absender": self.geraet.d.get("namen", {}).get(von) or proto.knoten_id(von),
                    "absender_id": proto.knoten_id(von),
                    "kanal": p.zahl(3),
                    "direkt": an == self.geraet.nummer,
                }
                for fn in list(self.nachricht_hoerer):
                    fn(m)
        if not self._melden:  # viele Pakete zusammenfassen
            self._melden = async_call_later(self.hass, 2, self._neu_melden)

    @callback
    def _neu_melden(self, _jetzt: datetime | None = None) -> None:
        self._melden = None
        if self.last_update_success:
            self.zeigen()

    @callback
    def zeigen(self) -> None:
        """Geänderten Stand sofort anzeigen, ohne neu zu fragen."""
        self.data = dict(self.geraet.d)
        self.async_update_listeners()

    @callback
    def neu_lesen(self) -> None:
        """Beim nächsten Mal auch die Einzelheiten holen."""
        self._details_ab = 0

    @callback
    def bald_neu(self, sek: float) -> None:
        """Nach einer Änderung, die das Gerät neu starten lässt, frisch lesen."""

        async def lesen(_jetzt: datetime) -> None:
            self._details_ab = 0
            await self.async_request_refresh()

        self.config_entry.async_on_unload(async_call_later(self.hass, sek, lesen))

    # ----- Live-Standort des GAT: Es hat kein Internet, Home Assistant schickt seine Position an die Adresse, die im Gerät steht
    @callback
    def _live_pruefen(self) -> None:
        if (self.geraet.d.get("live") or {}).get("an") and (not self._live or self._live.done()):
            self._live = self.config_entry.async_create_background_task(self.hass, self._live_lauf(), "thinkkira live")

    async def _live_lauf(self) -> None:
        g = self.geraet
        while (e := g.d.get("live") or {}).get("an") and re.match(r"^https?://[^\s|]+$", e.get("url", "")):
            if not g.fenster_offen() and not g.gesperrt:  # ein offenes ThinkKira-Fenster sendet selbst
                try:
                    async with g.sitzung() as s:
                        zeile = await s.fragen("live|pos", "LP|", 3)
                    if zeile:
                        await self._live_senden(e, zeile)
                except Exception as err:  # noqa: BLE001 - nächster Versuch beim nächsten Takt
                    _LOGGER.debug("Live-Standort: %s", type(err).__name__)
            await asyncio.sleep(max(15, e.get("sek") or 60))

    async def _live_senden(self, e: dict[str, Any], zeile: str) -> None:
        t = [int(x) if re.fullmatch(r"-?\d+", x) else 0 for x in zeile.split("|")[1:]] + [0] * 7
        ort = t[0] or t[1]
        if not ort and zeile.split("|")[7:8] != ["1"]:
            return
        g = self.geraet
        daten = {
            "id": proto.knoten_id(g.nummer),
            "name": e["name"] or g.d.get("name", ""),
            **({"lat": t[0] / 1e7, "lon": t[1] / 1e7} if ort else {}),
            "sats": t[3],
            "fix": bool(t[2]),
            "bat": t[5],
            "time": t[4],
            "every": e["sek"],
            "fw": g.d.get("version", ""),
        }
        async with async_get_clientsession(self.hass).post(e["url"], json=daten, timeout=aiohttp.ClientTimeout(total=15)) as r:
            _LOGGER.debug("Live-Standort gesendet: HTTP %s", r.status)

    async def beenden(self) -> None:
        if self._melden:
            self._melden()
        if self._live:
            self._live.cancel()
        await self.geraet.schliessen()


class FirmwareCoordinator(DataUpdateCoordinator[str]):
    """Neueste veröffentlichte Version eines Modells (GitHub-Release)."""

    def __init__(self, hass: HomeAssistant, modell: str) -> None:
        super().__init__(hass, _LOGGER, config_entry=None, name=f"ThinkKira Firmware {modell}", update_interval=timedelta(hours=6))
        self.modell = modell
        self.loescht = False  # Update nur mit gelöschtem Speicher möglich

    async def _async_update_data(self) -> str:
        url = f"https://github.com/{REPO[self.modell]}/releases/latest/download/manifest.json"
        try:
            async with async_get_clientsession(self.hass).get(url, timeout=aiohttp.ClientTimeout(total=30)) as r:
                r.raise_for_status()
                m = await r.json(content_type=None)
            v = str(m.get("version") or "").removeprefix("v")
            self.loescht = bool(m.get("erase_required"))
        except (aiohttp.ClientError, TimeoutError, ValueError, AttributeError) as err:
            raise UpdateFailed(translation_domain=DOMAIN, translation_key="github") from err
        if not re.fullmatch(r"\d+\.\d+\.\d+", v):
            raise UpdateFailed(translation_domain=DOMAIN, translation_key="github")
        return v


async def firmware_stand(hass: HomeAssistant, modell: str) -> FirmwareCoordinator:
    """Je Modell einmal, auch bei mehreren Geräten."""
    alle: dict[str, FirmwareCoordinator] = hass.data.setdefault(DOMAIN, {}).setdefault("firmware", {})
    if modell not in alle:
        alle[modell] = FirmwareCoordinator(hass, modell)
        await alle[modell].async_refresh()
    return alle[modell]
