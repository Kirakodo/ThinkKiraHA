"""Messwerte."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorEntityDescription, SensorStateClass
from homeassistant.const import (
    PERCENTAGE,
    SIGNAL_STRENGTH_DECIBELS_MILLIWATT,
    EntityCategory,
    UnitOfElectricPotential,
    UnitOfFrequency,
    UnitOfInformation,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .entity import ThinkKiraEntity, anlegen
from .ladestation import StationEntity, ist_station

PARALLEL_UPDATES = 0
_DIAG = EntityCategory.DIAGNOSTIC
_MESSUNG = SensorStateClass.MEASUREMENT


@dataclass(frozen=True, kw_only=True)
class Beschreibung(SensorEntityDescription):
    wert: Callable[[dict[str, Any]], Any] | None = None


SENSOREN = (
    Beschreibung(key="akku", device_class=SensorDeviceClass.BATTERY, native_unit_of_measurement=PERCENTAGE, state_class=_MESSUNG),
    Beschreibung(
        key="spannung",
        device_class=SensorDeviceClass.VOLTAGE,
        native_unit_of_measurement=UnitOfElectricPotential.VOLT,
        state_class=_MESSUNG,
        suggested_display_precision=2,
        entity_category=_DIAG,
    ),
    Beschreibung(key="satelliten", state_class=_MESSUNG),
    Beschreibung(key="knoten", state_class=_MESSUNG),
    Beschreibung(key="gehoert", device_class=SensorDeviceClass.TIMESTAMP),
    Beschreibung(key="auslastung", native_unit_of_measurement=PERCENTAGE, state_class=_MESSUNG, suggested_display_precision=1),
    Beschreibung(
        key="sendezeit", native_unit_of_measurement=PERCENTAGE, state_class=_MESSUNG, suggested_display_precision=2, entity_category=_DIAG
    ),
    Beschreibung(
        key="wlan_signal",
        device_class=SensorDeviceClass.SIGNAL_STRENGTH,
        native_unit_of_measurement=SIGNAL_STRENGTH_DECIBELS_MILLIWATT,
        state_class=_MESSUNG,
        entity_category=_DIAG,
    ),
    Beschreibung(key="seit", device_class=SensorDeviceClass.TIMESTAMP, entity_category=_DIAG),
    Beschreibung(key="pakete_gut", state_class=SensorStateClass.TOTAL_INCREASING, entity_category=_DIAG),
    Beschreibung(key="pakete_fehler", state_class=SensorStateClass.TOTAL_INCREASING, entity_category=_DIAG),
    Beschreibung(
        key="pakete_gesendet", state_class=SensorStateClass.TOTAL_INCREASING, entity_category=_DIAG, entity_registry_enabled_default=False
    ),
    Beschreibung(
        key="pakete_weiter", state_class=SensorStateClass.TOTAL_INCREASING, entity_category=_DIAG, entity_registry_enabled_default=False
    ),
    Beschreibung(
        key="speicher",
        device_class=SensorDeviceClass.DATA_SIZE,
        native_unit_of_measurement=UnitOfInformation.BYTES,
        suggested_unit_of_measurement=UnitOfInformation.KIBIBYTES,
        suggested_display_precision=0,
        state_class=_MESSUNG,
        entity_category=_DIAG,
        entity_registry_enabled_default=False,
    ),
    Beschreibung(
        key="frequenz",
        device_class=SensorDeviceClass.FREQUENCY,
        native_unit_of_measurement=UnitOfFrequency.MEGAHERTZ,
        suggested_display_precision=3,
        entity_category=_DIAG,
    ),
    Beschreibung(key="neustarts", state_class=SensorStateClass.TOTAL_INCREASING, entity_category=_DIAG, entity_registry_enabled_default=False),
    Beschreibung(key="startgrund", entity_category=_DIAG, entity_registry_enabled_default=False),
)


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    if ist_station(entry):
        async_add_entities([StationZustand(entry.runtime_data, "ladestation")])
        return
    anlegen(entry.runtime_data, async_add_entities, SENSOREN, lambda b, d: d.get(b.key) is not None, ThinkKiraSensor)


class ThinkKiraSensor(ThinkKiraEntity, SensorEntity):
    entity_description: Beschreibung

    def __init__(self, coordinator: ThinkKiraCoordinator, beschreibung: Beschreibung) -> None:
        super().__init__(coordinator, beschreibung.key)
        self.entity_description = beschreibung
        self._start: datetime | None = None

    @property
    def native_value(self) -> Any:
        w = self.d.get(self.entity_description.key)
        if self.entity_description.key != "seit" or w is None:
            return w
        neu = dt_util.utcnow().replace(microsecond=0) - timedelta(seconds=int(w))
        # Kleine Schwankungen nicht als Änderung melden
        if not self._start or abs((neu - self._start).total_seconds()) > 120:
            self._start = neu
        return self._start


class StationZustand(StationEntity, SensorEntity):
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = ["laedt", "haelt", "ohne_schutz", "steckdose_fehlt"]

    @property
    def native_value(self) -> str | None:
        return self.station.zustand
