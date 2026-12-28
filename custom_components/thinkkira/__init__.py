"""ThinkKira für Home Assistant: M5 und SX über WLAN, GAT über USB."""

from __future__ import annotations

from datetime import datetime
import re

from homeassistant.config_entries import SOURCE_INTEGRATION_DISCOVERY, ConfigEntryState
from homeassistant.const import CONF_HOST, CONF_PORT, EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import CoreState, Event, HomeAssistant, ServiceCall, callback
from homeassistant.helpers import config_validation as cv, device_registry as dr, discovery_flow
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.typing import ConfigType
import voluptuous as vol

from . import app, proto
from .bruecke import bruecke
from .const import DOMAIN, PLATFORMS, STATION_PLATFORMS
from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .geraet import fehler
from .ladestation import Ladestation, ist_station
from .suche import wlan_suchen

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

SENDEN = vol.Schema({
    vol.Required("device_id"): cv.string,
    vol.Required("message"): cv.string,
    vol.Optional("channel", default=0): vol.All(vol.Coerce(int), vol.Range(min=0, max=7)),
    vol.Optional("to"): cv.string,
})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    hass.data.setdefault(DOMAIN, {})

    async def senden(call: ServiceCall) -> None:
        geraet = dr.async_get(hass).async_get(call.data["device_id"])
        entry = next(
            (
                e
                for i in (geraet.config_entries if geraet else ())
                if (e := hass.config_entries.async_get_entry(i)) and e.domain == DOMAIN and not ist_station(e)
            ),
            None,
        )
        if not entry or entry.state is not ConfigEntryState.LOADED:
            raise fehler("geraet_unbekannt")
        an = proto.AN_ALLE
        if ziel := call.data.get("to", "").strip():
            if re.fullmatch(r"!?[0-9a-fA-F]{8}", ziel):
                an = int(ziel.removeprefix("!"), 16)
            else:
                namen = entry.runtime_data.geraet.d.get("namen", {})
                treffer = [n for n, name in namen.items() if name.lower() == ziel.lower()]
                if len(treffer) != 1:
                    raise fehler("empfaenger_unbekannt", empfaenger=ziel)
                an = treffer[0]
        await entry.runtime_data.geraet.nachricht(call.data["message"], an, call.data["channel"])

    hass.services.async_register(DOMAIN, "send_message", senden, schema=SENDEN)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry) -> bool:
    if ist_station(entry):
        entry.runtime_data = s = Ladestation(hass, entry)
        entry.async_on_unload(entry.add_update_listener(_neu_laden))
        await s.starten()
        await hass.config_entries.async_forward_entry_setups(entry, STATION_PLATFORMS)
        return True
    await bruecke(hass).starten()
    if entry.data.get(CONF_PORT):
        await bruecke(hass).loses_schliessen(entry.data[CONF_PORT])
    c = ThinkKiraCoordinator(hass, entry)
    try:
        await c.async_config_entry_first_refresh()
    except BaseException:
        await c.beenden()
        raise
    entry.runtime_data = c
    entry.async_on_unload(entry.add_update_listener(_neu_laden))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await app.einrichten(hass)
    _weitere_suchen(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ThinkKiraEntry) -> bool:
    if ist_station(entry):
        if ok := await hass.config_entries.async_unload_platforms(entry, STATION_PLATFORMS):
            entry.runtime_data.beenden()
        return ok
    if ok := await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        await entry.runtime_data.beenden()
    return ok


async def async_remove_entry(hass: HomeAssistant, entry: ThinkKiraEntry) -> None:
    if all(ist_station(e) for e in hass.config_entries.async_entries(DOMAIN)):  # letztes Gerät gelöscht: Menüpunkt und eigene Daten weg
        app.entfernen(hass)
        await bruecke(hass).entfernen()


async def _neu_laden(hass: HomeAssistant, entry: ThinkKiraEntry) -> None:
    c = entry.runtime_data
    if ist_station(entry):
        if dict(entry.options) != c.optionen:
            await hass.config_entries.async_reload(entry.entry_id)
        return
    if entry.data.get(CONF_HOST, "") == c.geraet.host and dict(entry.options) == c.optionen:
        return  # nur der Name oder die selbst gefundene Adresse
    await hass.config_entries.async_reload(entry.entry_id)


@callback
def _weitere_suchen(hass: HomeAssistant) -> None:
    """Einmal je Start: Geräte im Netz, die sich in der normalen Netzsuche verdecken, unter „Entdeckt“ anbieten."""
    if hass.data[DOMAIN].get("gesucht"):
        return
    hass.data[DOMAIN]["gesucht"] = True

    async def suchen(_jetzt: datetime | None = None) -> None:
        await geraete_anbieten(hass)

    @callback
    def bald(_event: Event | None = None) -> None:
        async_call_later(hass, 30, suchen)

    if hass.state is CoreState.running:
        bald()
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, bald)


async def geraete_anbieten(hass: HomeAssistant) -> dict[str, dict]:
    """Im Netz suchen und alles Neue unter „Entdeckt“ anbieten. Liefert die neuen Geräte {Adresse: Bericht}."""
    bekannt = {e.data.get(CONF_HOST) for e in hass.config_entries.async_entries(DOMAIN)}
    neu = {ip: r for ip, r in (await wlan_suchen(hass)).items() if ip not in bekannt}
    for ip in neu:
        discovery_flow.async_create_flow(hass, DOMAIN, {"source": SOURCE_INTEGRATION_DISCOVERY}, {CONF_HOST: ip})
    return neu
