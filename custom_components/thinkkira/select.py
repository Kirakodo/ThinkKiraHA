"""Auswahllisten: Energieprofil, Funkmodus, Sprache, beim GAT auch Anzeige und SOS-Taste."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.select import SelectEntity, SelectEntityDescription
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import CONF_MODUS, GAT, GRENZEN, M5, SX
from .coordinator import ThinkKiraCoordinator, ThinkKiraEntry
from .entity import ThinkKiraEntity, anlegen
from .ladestation import StationEntity, ist_station

PARALLEL_UPDATES = 1


@dataclass(frozen=True, kw_only=True)
class Beschreibung(SelectEntityDescription):
    modelle: tuple[str, ...]
    werte: dict[str, str]  # Wert im Gerät -> Name der Auswahl (Text in translations)
    lesen: Callable[[dict[str, Any]], Any]
    befehl: str
    antwort: str
    startet_neu: bool = False


def _kira(name: str) -> Callable[[dict[str, Any]], Any]:
    return lambda d: d.get("kira", {}).get(name)


_FUNK = {"meshtastic": "meshtastic", "kira": "kira"}
_SPRACHE = {"de": "de", "en": "en"}
AUSWAHL = (
    # „Maximal sparen“ und „Tour“ schalten beim M5 das WLAN aus. Sie stehen nicht zur Wahl, sonst käme Home Assistant nicht mehr hin.
    Beschreibung(
        key="profil",
        modelle=(M5,),
        werte={"0": "wandern", "1": "basis", "3": "automatik", "4": "nachrichten"},
        lesen=lambda d: d.get("profil"),
        befehl="prof|{}",
        antwort="E|",
        startet_neu=True,
    ),
    Beschreibung(
        key="profil",
        modelle=(GAT,),
        werte={"0": "wandern", "1": "basis", "2": "nachrichten", "3": "sparen", "4": "automatik"},
        lesen=lambda d: d.get("profil"),
        befehl="kset|profile={}",
        antwort="k|ok|profile",
        startet_neu=True,
    ),
    Beschreibung(key="modus", modelle=(M5, SX), werte=_FUNK, lesen=lambda d: d.get("modus"), befehl="mode|{}", antwort="m|", startet_neu=True),
    Beschreibung(
        key="modus", modelle=(GAT,), werte=_FUNK, lesen=lambda d: d.get("modus"), befehl="kset|radio={}", antwort="k|ok|radio", startet_neu=True
    ),
    Beschreibung(key="sprache", modelle=(M5, SX), werte=_SPRACHE, lesen=lambda d: d.get("sprache"), befehl="lang|{}", antwort="lg|"),
    Beschreibung(key="sprache", modelle=(GAT,), werte=_SPRACHE, lesen=_kira("lang"), befehl="kset|lang={}", antwort="k|ok|lang"),
    Beschreibung(
        key="anzeige_aus",
        modelle=(GAT,),
        werte={"0": "s15", "1": "s30", "2": "m1", "3": "m5", "4": "nie"},
        lesen=_kira("lightoff"),
        befehl="kset|lightoff={}",
        antwort="k|ok|lightoff",
    ),
    Beschreibung(
        key="sos_taste",
        modelle=(GAT,),
        werte={"0": "aus", "1": "raute", "2": "stern", "3": "null"},
        lesen=_kira("soskey"),
        befehl="kset|soskey={}",
        antwort="k|ok|soskey",
    ),
)


async def async_setup_entry(hass: HomeAssistant, entry: ThinkKiraEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    c = entry.runtime_data
    if ist_station(entry):
        async_add_entities([StationModus(c, "akkuschutz_modus")])
        return
    anlegen(c, async_add_entities, [b for b in AUSWAHL if c.modell in b.modelle], lambda b, d: b.lesen(d) is not None, ThinkKiraAuswahl)


class ThinkKiraAuswahl(ThinkKiraEntity, SelectEntity):
    entity_description: Beschreibung
    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, coordinator: ThinkKiraCoordinator, beschreibung: Beschreibung) -> None:
        super().__init__(coordinator, beschreibung.key)
        self.entity_description = beschreibung
        self._attr_options = list(beschreibung.werte.values())

    @property
    def current_option(self) -> str | None:
        """None: eigene Einstellungen im Gerät, zu denen keine Auswahl passt."""
        return self.entity_description.werte.get(str(self.entity_description.lesen(self.d)))

    async def async_select_option(self, option: str) -> None:
        b, g = self.entity_description, self.coordinator.geraet
        wert = next(k for k, v in b.werte.items() if v == option)
        await g.befehl(b.befehl.format(wert), b.antwort)
        if b.befehl.startswith("kset|"):
            g.d["kira"][b.antwort.rsplit("|", 1)[-1]] = wert
        if b.key in ("profil", "modus", "sprache"):
            g.d[b.key] = int(wert) if b.key == "profil" else wert
        self.coordinator.zeigen()
        if b.startet_neu:
            self.coordinator.bald_neu(45)


class StationModus(StationEntity, SelectEntity):
    """Bei 90 % halten oder zwischen 40 und 80 % schonen."""

    _attr_options = list(GRENZEN)

    @property
    def current_option(self) -> str:
        return self.station.modus

    async def async_select_option(self, option: str) -> None:
        await self.station.einstellen(**{CONF_MODUS: option})
