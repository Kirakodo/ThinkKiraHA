"""Nachricht an alle über den ersten Kanal."""

from __future__ import annotations

from homeassistant.components.notify import NotifyEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .coordinator import ThinkKiraEntry
from .entity import ThinkKiraEntity

PARALLEL_UPDATES = 1


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    async_add_entities([ThinkKiraNachricht(entry.runtime_data, "nachricht_an_alle")])


class ThinkKiraNachricht(ThinkKiraEntity, NotifyEntity):
    async def async_send_message(self, message: str, title: str | None = None) -> None:
        await self.coordinator.geraet.nachricht(message)
