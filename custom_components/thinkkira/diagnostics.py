"""Diagnose zum Herunterladen, ohne private Angaben."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .coordinator import ThinkKiraEntry

GEHEIM = {
    "host", "ip", "name", "kurz", "url", "lat", "lon", "hoehe", "chip", "nummer", "seriennr", "port", "namen", "kanaele", "sostext", "replies",
    "unique_id", "title",
}


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: ThinkKiraEntry) -> dict[str, Any]:
    c = entry.runtime_data
    return {
        "eintrag": async_redact_data(dict(entry.data), GEHEIM),
        "optionen": dict(entry.options),
        "verbunden": c.last_update_success,
        # Rohdaten (_mqtt, _position) enthalten Passwort und Adresse des MQTT-Servers: nie mitgeben
        "werte": async_redact_data({k: v for k, v in c.geraet.d.items() if not k.startswith("_")}, GEHEIM),
    }
