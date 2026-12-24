"""Standort des Geräts auf der Karte."""

from __future__ import annotations

from typing import Any

from homeassistant.components.device_tracker import SourceType
from homeassistant.components.device_tracker.config_entry import TrackerEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity import EntityDescription
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .entity import ThinkKiraEntity, anlegen

PARALLEL_UPDATES = 0


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    anlegen(
        entry.runtime_data, async_add_entities, (EntityDescription(key="standort"),), lambda _b, d: d.get("lat") is not None, ThinkKiraStandort
    )


class ThinkKiraStandort(ThinkKiraEntity, TrackerEntity):
    _attr_source_type = SourceType.GPS

    def __init__(self, coordinator: ThinkKiraCoordinator, beschreibung: EntityDescription) -> None:
        super().__init__(coordinator, beschreibung.key)

    @property
    def latitude(self) -> float | None:
        return self.d.get("lat")

    @property
    def longitude(self) -> float | None:
        return self.d.get("lon")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"altitude": self.d["hoehe"]} if self.d.get("hoehe") is not None else {}
