"""Gemeinsame Grundlage aller Entitäten."""

from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Any

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity, EntityDescription
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN, GERAET, KURZ
from .coordinator import ThinkKiraCoordinator


class ThinkKiraEntity(CoordinatorEntity[ThinkKiraCoordinator]):
    _attr_has_entity_name = True

    def __init__(self, coordinator: ThinkKiraCoordinator, key: str) -> None:
        super().__init__(coordinator)
        self._attr_translation_key = key
        self._attr_unique_id = f"{coordinator.chip}_{key}"
        d = coordinator.data or coordinator.geraet.d
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, coordinator.chip)},
            name=d.get("name") or coordinator.config_entry.title,
            manufacturer="ThinkKira",
            model=f"ThinkKira {KURZ[coordinator.modell]}",
            model_id=GERAET[coordinator.modell],
            sw_version=d.get("version"),
            configuration_url=f"homeassistant://{DOMAIN}",
        )

    @property
    def d(self) -> dict[str, Any]:
        return self.coordinator.data or {}


@callback
def anlegen[T: EntityDescription](
    coordinator: ThinkKiraCoordinator,
    async_add_entities: AddConfigEntryEntitiesCallback,
    beschreibungen: Iterable[T],
    gibt_es: Callable[[T, dict[str, Any]], bool],
    bauen: Callable[[ThinkKiraCoordinator, T], Entity],
) -> None:
    """Nur anlegen, was das Gerät wirklich meldet. Kommt später etwas dazu (neue Firmware), dann nachreichen."""
    offen = list(beschreibungen)

    @callback
    def pruefen() -> None:
        neu = [b for b in offen if gibt_es(b, coordinator.data or {})]
        if neu:
            for b in neu:
                offen.remove(b)
            async_add_entities(bauen(coordinator, b) for b in neu)

    pruefen()
    coordinator.config_entry.async_on_unload(coordinator.async_add_listener(pruefen))
