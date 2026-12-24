"""Firmware: M5 und SX laden sich das Update selbst über WLAN, das GAT bekommt es über das USB-Kabel."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
import contextlib
import logging
import re
import time
from typing import Any

import aiohttp
from homeassistant.components.update import UpdateDeviceClass, UpdateEntity, UpdateEntityFeature
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import nrf_dfu
from .const import REPO, USB
from .coordinator import FirmwareCoordinator, ThinkKiraCoordinator, ThinkKiraEntry, firmware_stand
from .entity import ThinkKiraEntity
from .geraet import ThinkKiraGeraet, fehler
from .leitung import LeitungFehler, jarvis_bruecke
from .suche import usb_suchen

_LOGGER = logging.getLogger(__name__)
PARALLEL_UPDATES = 1


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    c = entry.runtime_data
    async_add_entities([ThinkKiraUpdate(c, await firmware_stand(hass, c.modell))])


class ThinkKiraUpdate(ThinkKiraEntity, UpdateEntity):
    _attr_device_class = UpdateDeviceClass.FIRMWARE

    def __init__(self, coordinator: ThinkKiraCoordinator, neueste: FirmwareCoordinator) -> None:
        super().__init__(coordinator, "firmware")
        self._neueste = neueste
        self._attr_supported_features = UpdateEntityFeature.INSTALL
        if coordinator.weg == USB:
            self._attr_supported_features |= UpdateEntityFeature.PROGRESS
        self._attr_in_progress = False

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self._neueste.async_add_listener(self._handle_coordinator_update))

    @property
    def available(self) -> bool:
        # Hängt das GAT nach einem abgebrochenen Update im Update-Modus, muss man es hier nochmal starten können
        return super().available or bool(self._attr_in_progress) or bool(self.coordinator.geraet.d.get("update_modus"))

    @property
    def installed_version(self) -> str | None:
        return str(self.coordinator.geraet.d.get("version") or "").removeprefix("v") or None

    @property
    def latest_version(self) -> str | None:
        return self._neueste.data or self.installed_version

    @property
    def release_url(self) -> str:
        repo = REPO[self.coordinator.modell]
        return f"https://github.com/{repo}/releases/tag/v{self._neueste.data}" if self._neueste.data else f"https://github.com/{repo}/releases"

    async def async_install(self, version: str | None, backup: bool, **kwargs: Any) -> None:
        self._stand(None)
        try:
            await aufspielen(self.hass, self.coordinator, self._stand)
        finally:
            self._attr_in_progress = False
            self._attr_update_percentage = None
            self.async_write_ha_state()

    @callback
    def _stand(self, prozent: int | None) -> None:
        self._attr_in_progress, self._attr_update_percentage = True, prozent
        self.async_write_ha_state()


async def aufspielen(hass: HomeAssistant, c: ThinkKiraCoordinator, stand: Callable[[int | None], None], tag: str = "") -> None:
    """Neueste Firmware aufspielen, aus der Update-Anzeige, der ThinkKira-Oberfläche, der App und Jarvis. tag: andere Version (GAT)."""
    neueste = await firmware_stand(hass, c.modell)
    await neueste.async_refresh()  # aufgespielt wird immer das neueste Release
    if neueste.loescht:
        raise fehler("update_loescht")
    await (usb_update(hass, c, stand, tag) if c.weg == USB else funk_update(hass, c))


async def funk_update(hass: HomeAssistant, c: ThinkKiraCoordinator) -> None:
    """M5 und SX: Update auslösen, dann warten, bis das Gerät mit der neuen Version antwortet."""
    g = c.geraet
    vorher = g.d.get("version")
    try:
        async with g.sitzung() as s:
            antwort = ""
            ende = time.monotonic() + 75
            zeile = await s.fragen("upd|go", "u|", 15)
            while zeile and time.monotonic() < ende:
                antwort = zeile
                if zeile.split("|")[1] not in ("checking", "available", "idle"):
                    break
                zeile = await s.fragen("upd", "u|", 10)
                if zeile.split("|")[1:2] == ["checking"]:
                    await asyncio.sleep(2)
    except LeitungFehler as err:
        if err.schluessel != "verbindung_verloren":  # verloren: Es startet gerade neu und lädt
            raise fehler(err.schluessel) from err
        antwort = "u|start"
    t = (antwort.split("|") + [""] * 5)[1:5]
    if t[0] == "none":
        await c.async_request_refresh()
        raise fehler("update_keins")
    if t[0] in ("err", "error"):
        raise fehler("geraet_meldet", meldung=t[3] or "Update")
    ende = time.monotonic() + 420
    while time.monotonic() < ende:
        await asyncio.sleep(6)
        with contextlib.suppress(LeitungFehler):
            if (r := await g.bericht()).get("version") not in (None, vorher):
                g.d.update(r)
                c.bald_neu(5)
                return
    raise fehler("update_wartet")


async def usb_update(hass: HomeAssistant, c: ThinkKiraCoordinator, stand: Any, tag: str = "") -> None:
    """GAT aktualisieren und auf die neue Version warten."""
    g = c.geraet
    try:
        await kabel_update(hass, g, c.seriennr, stand, tag)
    finally:
        c.neu_lesen()
    ende = time.monotonic() + 90
    while time.monotonic() < ende:
        await asyncio.sleep(3)
        await c.async_refresh()
        if c.last_update_success and g.d.get("version"):
            return
    raise fehler("dfu_nicht_uebernommen" if g.d.get("update_modus") else "update_wartet")


async def kabel_update(hass: HomeAssistant, g: ThinkKiraGeraet, seriennr: str, stand: Any, tag: str = "") -> None:
    """Paket von GitHub laden, in den Update-Modus schicken, über das Kabel aufspielen."""
    if g.gesperrt:
        raise fehler("update_laeuft")
    weg = f"download/{tag}" if re.fullmatch(r"v\d+\.\d+\.\d+", tag) else "latest/download"
    url = f"https://github.com/{REPO[g.modell]}/releases/{weg}/thinkkira-gat-ota.zip"
    try:
        async with async_get_clientsession(hass).get(url, timeout=aiohttp.ClientTimeout(total=120)) as r:
            r.raise_for_status()
            roh = await r.read()
    except (aiohttp.ClientError, TimeoutError) as err:
        raise fehler("github") from err
    g.gesperrt = True
    jarvis, schluessel = jarvis_bruecke(hass), ""
    try:
        prog, dat = await hass.async_add_executor_job(nrf_dfu.paket_lesen, roh)
        await g.schliessen()
        if jarvis:
            schluessel = await jarvis.usb_sperren(g.port)
        stand(5)
        port = await _update_modus(hass, g, seriennr)
        if jarvis:
            jarvis.belegt.add(zweiter := jarvis.usb_key(port))
        try:
            await hass.async_add_executor_job(nrf_dfu.senden, port, prog, dat, lambda p: hass.loop.call_soon_threadsafe(stand, 10 + round(p * 0.8)))
        finally:
            if jarvis and zweiter != schluessel:
                jarvis.belegt.discard(zweiter)
        stand(92)
    except nrf_dfu.DfuFehler as err:
        raise fehler("dfu_" + err.args[0]) from err
    except HomeAssistantError:
        raise
    except Exception as err:
        _LOGGER.exception("Update über USB fehlgeschlagen")
        raise fehler("dfu_abgebrochen") from err
    finally:
        if schluessel:
            jarvis.belegt.discard(schluessel)
        g.gesperrt = False
        g.d.pop("version", None)


async def _update_modus(hass: HomeAssistant, g: ThinkKiraGeraet, nr: str) -> str:
    vorher = {p["port"] for p in await usb_suchen(hass) if p["update"]}
    da = next((p for p in await usb_suchen(hass) if (p["seriennr"] == nr if nr else p["port"] == g.port)), None)
    if not da:
        raise fehler("nicht_angesteckt")
    if da["update"]:
        return da["port"]
    await hass.async_add_executor_job(nrf_dfu.antippen, da["port"])
    ende = time.monotonic() + 20
    while time.monotonic() < ende:
        await asyncio.sleep(0.5)
        neu = [p for p in await usb_suchen(hass) if p["update"]]
        # gleiche Seriennummer; sonst nur ein Anschluss, der gerade erst dazugekommen ist
        treffer = [p for p in neu if nr and p["seriennr"] == nr] or [p for p in neu if p["port"] not in vorher]
        if len(treffer) == 1:
            await asyncio.sleep(1)  # Rechte und Namen des neuen Anschlusses sind erst kurz danach da
            return treffer[0]["port"]
    raise fehler("dfu_kein_modus")
