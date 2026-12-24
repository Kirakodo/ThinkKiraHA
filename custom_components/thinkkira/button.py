"""Knöpfe: Gerät suchen, neu starten."""

from __future__ import annotations

from homeassistant.components.button import ButtonDeviceClass, ButtonEntity, ButtonEntityDescription
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import SX
from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .entity import ThinkKiraEntity

PARALLEL_UPDATES = 1


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    c = entry.runtime_data
    # Das SX hat keinen Tongeber, es blinkt nur
    async_add_entities([
        ThinkKiraKnopf(c, ButtonEntityDescription(key="suchen_blinken" if c.modell == SX else "suchen")),
        ThinkKiraKnopf(
            c, ButtonEntityDescription(key="neustart", device_class=ButtonDeviceClass.RESTART, entity_category=EntityCategory.CONFIG)
        ),
    ])


class ThinkKiraKnopf(ThinkKiraEntity, ButtonEntity):
    def __init__(self, coordinator: ThinkKiraCoordinator, beschreibung: ButtonEntityDescription) -> None:
        super().__init__(coordinator, beschreibung.key)
        self.entity_description = beschreibung

    async def async_press(self) -> None:
        if self.entity_description.key == "neustart":
            await self.coordinator.geraet.neustart()
            self.coordinator.bald_neu(45)
        else:
            await self.coordinator.geraet.befehl("find|30", "F|")
