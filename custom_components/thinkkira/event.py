"""Empfangene Nachrichten (nur am USB: M5 und SX würden sie im WLAN sonst der App wegnehmen)."""

from __future__ import annotations

from typing import Any

from homeassistant.components.event import EventEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .coordinator import ThinkKiraEntry
from .entity import ThinkKiraEntity

PARALLEL_UPDATES = 0


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    if entry.runtime_data.geraet.dauerhaft:
        async_add_entities([ThinkKiraEmpfang(entry.runtime_data, "nachricht")])


class ThinkKiraEmpfang(ThinkKiraEntity, EventEntity):
    _attr_event_types = ["empfangen"]

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.coordinator.nachricht_hoerer.add(self._da)
        self.async_on_remove(lambda: self.coordinator.nachricht_hoerer.discard(self._da))

    @callback
    def _da(self, m: dict[str, Any]) -> None:
        self._trigger_event("empfangen", m)
        self.async_write_ha_state()
