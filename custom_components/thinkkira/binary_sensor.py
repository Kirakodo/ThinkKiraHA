"""Zustände: verbunden, lädt, GPS-Empfang."""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity, BinarySensorEntityDescription
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .entity import ThinkKiraEntity, anlegen

PARALLEL_UPDATES = 0
SENSOREN = (
    BinarySensorEntityDescription(
        key="verbunden", device_class=BinarySensorDeviceClass.CONNECTIVITY, entity_category=EntityCategory.DIAGNOSTIC
    ),
    BinarySensorEntityDescription(key="laedt", device_class=BinarySensorDeviceClass.BATTERY_CHARGING),
    BinarySensorEntityDescription(key="gps_fix", entity_category=EntityCategory.DIAGNOSTIC),
)


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    anlegen(
        entry.runtime_data, async_add_entities, SENSOREN, lambda b, d: b.key == "verbunden" or d.get(b.key) is not None, ThinkKiraZustand
    )


class ThinkKiraZustand(ThinkKiraEntity, BinarySensorEntity):
    def __init__(self, coordinator: ThinkKiraCoordinator, beschreibung: BinarySensorEntityDescription) -> None:
        super().__init__(coordinator, beschreibung.key)
        self.entity_description = beschreibung

    @property
    def available(self) -> bool:
        return self.entity_description.key == "verbunden" or super().available

    @property
    def is_on(self) -> bool | None:
        if self.entity_description.key == "verbunden":
            return self.coordinator.last_update_success
        return self.d.get(self.entity_description.key)
