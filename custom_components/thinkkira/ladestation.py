"""Ladestation: eine schaltbare Steckdose für ein oder mehrere Geräte. Hält die Akkus unter voll.

Die Geräte können das Laden nicht selbst stoppen (Ladechip fest verdrahtet), deshalb wird der Strom geschaltet.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
import logging
from time import monotonic
from typing import Any

from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.const import STATE_OFF, STATE_ON
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.event import async_track_time_interval

from .const import (
    CONF_AKKUSCHUTZ,
    CONF_GERAETE,
    CONF_MODUS,
    CONF_OHNE,
    CONF_STATION,
    CONF_STECKDOSE,
    DOMAIN,
    GRENZEN,
    HALTEN,
    M5,
)

_LOGGER = logging.getLogger(__name__)

MIN = 60.0
PAUSE = 60 * MIN  # so lange bleibt der Strom mindestens aus: Nach dem Laden sinkt die Spannung und damit die Anzeige noch etwas
NOTFALL = 20  # darunter gilt die Pause nicht
LAEDT_NACH = {True: 5 * MIN, False: 20 * MIN}  # M5 meldet das Kabel sofort, das SX erkennt es an der Spannung
SPRUNG = 0.03  # so viel Volt steigt die Akkuspannung beim Anstecken mindestens
WEG_ENDE = 180 * MIN  # so lange zählt ein mitgenommenes Gerät nicht, danach wird neu geprüft
STUMM = 30 * MIN  # nicht erreichbar: vielleicht leer
RETTEN = 60 * MIN  # so lange dann laden

type LadestationEntry = ConfigEntry[Ladestation]


def ist_station(entry: ConfigEntry[Any]) -> bool:
    return bool(entry.data.get(CONF_STATION))


@dataclass
class Platz:
    """Was die Station über ein Gerät weiß."""

    akku: int | None = None
    start: int | None = None  # niedrigster Akkustand, seit der Strom an ist
    volt: float | None = None  # Spannung ohne Strom
    weg_seit: float | None = None
    stumm_seit: float | None = None
    gerettet: bool = False


class Ladestation:
    def __init__(self, hass: HomeAssistant, entry: LadestationEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.optionen: dict[str, Any] = dict(entry.options)
        self.plaetze: dict[str, Platz] = {
            chip: Platz()
            for chip in self.optionen[CONF_GERAETE]
            if hass.config_entries.async_entry_for_domain_unique_id(DOMAIN, chip)  # gelöschte Geräte zählen nicht
        }
        self.zustand: str | None = None
        self.hoerer: set[Callable[[], None]] = set()
        self._an_seit: float | None = None
        self._aus_seit: float | None = None
        self._retten_bis = 0.0
        self._stop: Callable[[], None] | None = None

    # ----- Einstellungen
    @property
    def aktiv(self) -> bool:
        return self.optionen.get(CONF_AKKUSCHUTZ, True)

    @property
    def modus(self) -> str:
        return self.optionen.get(CONF_MODUS, HALTEN)

    def geschuetzt(self, chip: str) -> bool:
        return chip not in self.optionen.get(CONF_OHNE, [])

    async def einstellen(self, **neu: Any) -> None:
        self.optionen = {**self.optionen, **neu}  # zuerst hier, dann lädt sich der Eintrag nicht neu
        self.hass.config_entries.async_update_entry(self.entry, options=self.optionen)
        if neu.get(CONF_AKKUSCHUTZ) is False:
            await self._schalten(True)  # ohne Akkuschutz wieder ganz normal laden
        else:
            self._aus_seit = None  # sofort nach den neuen Grenzen richten
        await self.pruefen()

    # ----- Ablauf
    async def starten(self) -> None:
        self._stop = async_track_time_interval(self.hass, self.pruefen, timedelta(seconds=60), cancel_on_shutdown=True)
        await self.pruefen()

    def beenden(self) -> None:
        if self._stop:
            self._stop()
            self._stop = None

    async def pruefen(self, _jetzt: datetime | None = None) -> None:
        self.zustand = await self._regeln(monotonic())
        self._zeigen()

    @callback
    def _zeigen(self) -> None:
        for fn in list(self.hoerer):
            fn()

    async def _regeln(self, jetzt: float) -> str:
        s = self.hass.states.get(self.optionen[CONF_STECKDOSE])
        if s is None or s.state not in (STATE_ON, STATE_OFF):
            self._an_seit = self._aus_seit = None
            return "steckdose_fehlt"
        an = s.state == STATE_ON
        self._merken(an, jetzt)
        stumm = self._lesen(an, jetzt)
        if not self.aktiv:
            return "ohne_schutz"
        soll = self._soll(an, jetzt, stumm)
        if soll != an and not await self._schalten(soll):
            return "steckdose_fehlt"
        self._merken(soll, jetzt)
        return "laedt" if soll else "haelt"

    def _merken(self, an: bool, jetzt: float) -> None:
        if an:
            self._aus_seit = None
            if self._an_seit is None:
                self._an_seit = jetzt
                for p in self.plaetze.values():
                    p.start = p.akku
        else:
            self._an_seit = None
            if self._aus_seit is None:
                self._aus_seit = jetzt

    def _lesen(self, an: bool, jetzt: float) -> list[Platz]:
        """Akkustände holen und erkennen, welche Geräte auf der Station sind. Liefert die nicht erreichbaren."""
        stumm = []
        for chip, p in self.plaetze.items():
            c = self._koordinator(chip)
            d = c.data if c and c.last_update_success and c.data else {}
            if (akku := d.get("akku")) is None:
                p.akku = None
                p.stumm_seit = p.stumm_seit or jetzt
                if jetzt - p.stumm_seit >= STUMM:
                    stumm.append(p)
                continue
            p.akku, p.stumm_seit, p.gerettet = akku, None, False
            volt = d.get("spannung")
            if volt and (not an or p.volt is None or volt < p.volt):
                p.volt = volt
            if not an:
                p.start = None
            else:
                p.start = akku if p.start is None else min(p.start, akku)
                m5 = c.modell == M5
                laedt = d.get("laedt") or (not m5 and (akku >= p.start + 2 or bool(volt and p.volt and volt >= p.volt + SPRUNG)))
                if laedt:
                    p.weg_seit = None
                elif p.weg_seit is None and jetzt - (self._an_seit or jetzt) >= LAEDT_NACH[m5] and akku < GRENZEN[self.modus][1]:
                    p.weg_seit = jetzt  # Strom ist an, das Gerät lädt aber nicht: nicht auf der Station
            if p.weg_seit is not None and jetzt - p.weg_seit >= WEG_ENDE:
                p.weg_seit = None
                self._an_seit = jetzt if an else None  # Prüfzeit neu beginnen
                p.start = akku if an else None
        return stumm

    def _soll(self, an: bool, jetzt: float, stumm: list[Platz]) -> bool:
        unten, oben = GRENZEN[self.modus]
        geschuetzt = [p for chip, p in self.plaetze.items() if self.geschuetzt(chip)]
        if not geschuetzt or all(p in stumm for p in geschuetzt):
            return True  # nichts zu messen: lieber laden als leer
        if neu := [p for p in stumm if p in geschuetzt and not p.gerettet and p.weg_seit is None]:
            for p in neu:  # vielleicht leer: einmal eine Stunde laden
                p.gerettet = True
            self._retten_bis = jetzt + RETTEN
        if jetzt < self._retten_bis and any(p in stumm for p in geschuetzt):
            return True
        da = [p.akku for p in geschuetzt if p.akku is not None and p.weg_seit is None]
        if not da:
            # Station leer: Strom an lassen, damit ein zurückgestelltes Gerät erkannt wird. Nur kurz stumm: nichts ändern.
            return True if all(p.weg_seit is not None or p in stumm for p in geschuetzt) else an
        if an:
            return any(a < oben for a in da)
        ruhe = self._aus_seit is not None and 0 < jetzt - self._aus_seit < PAUSE
        return min(da) <= (NOTFALL if ruhe else unten)

    async def _schalten(self, an: bool) -> bool:
        try:
            await self.hass.services.async_call(
                "switch", "turn_on" if an else "turn_off", {"entity_id": self.optionen[CONF_STECKDOSE]}, blocking=True
            )
        except HomeAssistantError as err:
            _LOGGER.warning("%s: Steckdose lässt sich nicht schalten (%s)", self.entry.title, err)
            return False
        return True

    def _koordinator(self, chip: str) -> Any | None:
        e = self.hass.config_entries.async_entry_for_domain_unique_id(DOMAIN, chip)
        return e.runtime_data if e and e.state is ConfigEntryState.LOADED else None

    def name(self, chip: str) -> str:
        e = self.hass.config_entries.async_entry_for_domain_unique_id(DOMAIN, chip)
        return e.title if e else chip


class StationEntity(Entity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, station: Ladestation, key: str) -> None:
        self.station = station
        self._attr_translation_key = key
        self._attr_unique_id = f"{station.entry.entry_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, station.entry.entry_id)},
            name=station.entry.title,
            manufacturer="ThinkKira",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        self.station.hoerer.add(self.async_write_ha_state)
        self.async_on_remove(lambda: self.station.hoerer.discard(self.async_write_ha_state))
