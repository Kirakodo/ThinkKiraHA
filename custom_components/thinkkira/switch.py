"""Schalter."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.switch import SwitchEntity, SwitchEntityDescription
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import CONF_AKKUSCHUTZ, CONF_OHNE, GAT
from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .entity import ThinkKiraEntity, anlegen
from .geraet import ThinkKiraGeraet, fehler
from .ladestation import Ladestation, StationEntity, ist_station

PARALLEL_UPDATES = 1


async def _live(g: ThinkKiraGeraet, an: bool) -> None:
    e = g.d["live"]
    if an and not e["url"]:
        raise fehler("live_keine_adresse")
    await g.befehl(f"live|{int(an)}|{e['sek']}|{e['name']}|{e['url']}", "lv|")


async def _led(g: ThinkKiraGeraet, an: bool) -> None:
    await g.befehl(f"led|{int(an)}|{g.d['led']['rest']}", "LD|")


def _kira(name: str) -> Callable[[ThinkKiraGeraet, bool], Awaitable[None]]:
    async def setzen(g: ThinkKiraGeraet, an: bool) -> None:
        await g.befehl(f"kset|{name}={int(an)}", f"k|ok|{name}")
        g.d["kira"][name] = str(int(an))

    return setzen


@dataclass(frozen=True, kw_only=True)
class Beschreibung(SwitchEntityDescription):
    wert: Callable[[dict[str, Any]], bool | None]
    setzen: Callable[[ThinkKiraGeraet, bool], Awaitable[Any]]
    startet_neu: bool = False


def _teil(name: str) -> Callable[[dict[str, Any]], bool | None]:
    return lambda d: (d.get(name) or {}).get("an")


def _kira_wert(name: str) -> Callable[[dict[str, Any]], bool | None]:
    return lambda d: d["kira"][name] != "0" if name in d.get("kira", {}) else None


_CONFIG = EntityCategory.CONFIG
SCHALTER = (
    Beschreibung(key="live", wert=_teil("live"), setzen=_live),
    Beschreibung(key="gps", wert=lambda d: d.get("gps"), setzen=lambda g, an: g.gps(an), startet_neu=True, entity_category=_CONFIG),
    Beschreibung(key="led", wert=_teil("led"), setzen=_led, entity_category=_CONFIG),
    Beschreibung(
        key="wlan_ortung",
        wert=lambda d: d.get("wlan_ortung"),
        setzen=lambda g, an: g.befehl(f"wifiloc|{int(an)}", "WL|"),
        entity_category=_CONFIG,
    ),
    Beschreibung(key="mqtt", wert=lambda d: d.get("mqtt"), setzen=lambda g, an: g.mqtt(an), startet_neu=True, entity_category=_CONFIG),
    Beschreibung(key="toene", wert=_kira_wert("beep"), setzen=_kira("beep"), entity_category=_CONFIG),
    Beschreibung(key="led_hinweise", wert=_kira_wert("leds"), setzen=_kira("leds"), entity_category=_CONFIG),
)


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    c = entry.runtime_data
    if ist_station(entry):
        async_add_entities([StationSchalter(c), *(StationGeraet(c, chip) for chip in c.plaetze)])
        return
    # Das GAT hat kein WLAN: MQTT läuft dort nur über das ThinkKira-Programm oder die App
    passend = [b for b in SCHALTER if not (c.modell == GAT and b.key == "mqtt")]
    anlegen(c, async_add_entities, passend, lambda b, d: b.wert(d) is not None, ThinkKiraSchalter)


class ThinkKiraSchalter(ThinkKiraEntity, SwitchEntity):
    entity_description: Beschreibung

    def __init__(self, coordinator: ThinkKiraCoordinator, beschreibung: Beschreibung) -> None:
        super().__init__(coordinator, beschreibung.key)
        self.entity_description = beschreibung

    @property
    def is_on(self) -> bool | None:
        return self.entity_description.wert(self.d)

    async def _setzen(self, an: bool) -> None:
        await self.entity_description.setzen(self.coordinator.geraet, an)
        self.coordinator.zeigen()
        if self.entity_description.startet_neu:
            self.coordinator.bald_neu(45)

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self._setzen(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self._setzen(False)


class StationSchalter(StationEntity, SwitchEntity):
    """Akkuschutz für alle Geräte der Ladestation."""

    def __init__(self, station: Ladestation) -> None:
        super().__init__(station, "akkuschutz")

    @property
    def is_on(self) -> bool:
        return self.station.aktiv

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self.station.einstellen(**{CONF_AKKUSCHUTZ: True})

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self.station.einstellen(**{CONF_AKKUSCHUTZ: False})


class StationGeraet(StationEntity, SwitchEntity):
    """Richtet sich die Station nach diesem Gerät?"""

    def __init__(self, station: Ladestation, chip: str) -> None:
        super().__init__(station, "akkuschutz_geraet")
        self._attr_unique_id = f"{station.entry.entry_id}_akkuschutz_{chip}"
        self._attr_translation_placeholders = {"name": station.name(chip)}
        self._chip = chip

    @property
    def is_on(self) -> bool:
        return self.station.geschuetzt(self._chip)

    async def _setzen(self, an: bool) -> None:
        ohne = set(self.station.optionen.get(CONF_OHNE, []))
        ohne = ohne - {self._chip} if an else ohne | {self._chip}
        await self.station.einstellen(**{CONF_OHNE: sorted(ohne)})

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self._setzen(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self._setzen(False)
