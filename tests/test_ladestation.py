"""Ladestation: eine Steckdose, mehrere Geräte, Akku halten."""

from __future__ import annotations

from unittest.mock import patch

from homeassistant.config_entries import SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
import pytest

from custom_components.thinkkira.const import DOMAIN
from custom_components.thinkkira.diagnostics import async_get_config_entry_diagnostics

from .test_wlan import hinzu

DOSE = "switch.dose"


class Uhr:
    t = 100_000.0

    def __call__(self) -> float:
        return self.t


@pytest.fixture
def uhr():
    u = Uhr()
    with patch("custom_components.thinkkira.ladestation.monotonic", u):
        yield u


@pytest.fixture
async def dose(hass):
    """Steckdose, die wirklich umschaltet."""
    assert await async_setup_component(hass, "switch", {})  # sonst ersetzt Home Assistant die Dienste beim ersten Gerät
    hass.states.async_set(DOSE, "off")
    schaltungen = []

    async def schalten(call) -> None:
        if DOSE in call.data["entity_id"]:
            schaltungen.append(call.service)
            hass.states.async_set(DOSE, call.service.removeprefix("turn_"))

    hass.services.async_register("switch", "turn_on", schalten)
    hass.services.async_register("switch", "turn_off", schalten)
    return schaltungen


async def anlegen(hass, geraete, modus="halten"):
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "ladestation"})
    assert r["type"] is FlowResultType.FORM, r
    r = await hass.config_entries.flow.async_configure(
        r["flow_id"], {"name": "Flur", "steckdose": DOSE, "geraete": [e.unique_id for e in geraete], "modus": modus}
    )
    await hass.async_block_till_done()
    return r


def werte(e, akku, laedt=False, da=True, volt=None) -> None:
    c = e.runtime_data
    c.data = {**(c.data or {}), "akku": akku, "laedt": laedt, "spannung": volt}
    c.last_update_success = da


async def weiter(uhr, station, minuten: float) -> str:
    uhr.t += minuten * 60
    await station.runtime_data.pruefen()
    return station.runtime_data.zustand


async def test_ohne_geraet(hass) -> None:
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "ladestation"})
    assert r["reason"] == "station_kein_geraet"


async def test_haelt_zwischen_85_und_90(hass, m5, m5b, uhr, dose) -> None:
    a, b = await hinzu(hass, m5), await hinzu(hass, m5b)
    werte(a, 88)
    werte(b, 84)
    s = (await anlegen(hass, [a, b]))["result"]
    assert dose == ["turn_on"]  # eines unter 85
    werte(a, 90, True)
    werte(b, 89, True)
    assert await weiter(uhr, s, 6) == "laedt"
    werte(b, 90, True)
    assert await weiter(uhr, s, 1) == "haelt"
    werte(a, 84)  # Anzeige sackt nach dem Laden ab: nicht sofort wieder an
    assert await weiter(uhr, s, 1) == "haelt"
    assert await weiter(uhr, s, 60) == "laedt"
    assert dose == ["turn_on", "turn_off", "turn_on"]


async def test_schonen_und_mitgenommen(hass, m5, m5b, uhr, dose) -> None:
    a, b = await hinzu(hass, m5), await hinzu(hass, m5b)
    werte(a, 80)
    werte(b, 40)
    s = (await anlegen(hass, [a, b], "schonen"))["result"]
    werte(a, 81, True)
    werte(b, 39, False)  # unterwegs, lädt nicht
    assert await weiter(uhr, s, 2) == "laedt"
    assert await weiter(uhr, s, 4) == "haelt"
    assert await weiter(uhr, s, 60) == "haelt"
    assert await weiter(uhr, s, 125) == "laedt"  # nach 3 Stunden neu prüfen
    werte(b, 41, True)
    assert await weiter(uhr, s, 6) == "laedt"


async def test_sx_ohne_kabelmeldung(hass, sx, uhr, dose) -> None:
    a = await hinzu(hass, sx)
    werte(a, 60)
    s = (await anlegen(hass, [a]))["result"]
    werte(a, 63)
    assert await weiter(uhr, s, 25) == "laedt"
    assert s.runtime_data.plaetze[a.unique_id].weg_seit is None
    werte(a, 59)  # weggenommen
    assert await weiter(uhr, s, 1) == "laedt"  # Station leer: Strom bleibt für die Rückkehr an
    assert s.runtime_data.plaetze[a.unique_id].weg_seit is not None
    werte(a, 62)
    await weiter(uhr, s, 5)
    assert s.runtime_data.plaetze[a.unique_id].weg_seit is None
    werte(a, 90)
    assert await weiter(uhr, s, 5) == "haelt"


async def test_sx_spannung_und_neue_firmware(hass, sx, uhr, dose) -> None:
    a = await hinzu(hass, sx)
    werte(a, 88, volt=3.95)
    s = (await anlegen(hass, [a]))["result"]
    assert s.runtime_data.zustand == "haelt"
    werte(a, 85, volt=3.90)
    assert await weiter(uhr, s, 61) == "laedt"
    werte(a, 85, volt=3.97)  # Anzeige bleibt stehen, die Spannung verrät das Kabel
    await weiter(uhr, s, 25)
    assert s.runtime_data.plaetze[a.unique_id].weg_seit is None
    werte(a, 85, volt=3.90)  # weggenommen
    await weiter(uhr, s, 1)
    assert s.runtime_data.plaetze[a.unique_id].weg_seit is not None
    werte(a, 85, True, volt=3.90)  # ab Firmware 0.8.19 meldet es das Kabel selbst
    await weiter(uhr, s, 1)
    assert s.runtime_data.plaetze[a.unique_id].weg_seit is None


async def test_leeres_geraet_wird_gerettet(hass, m5, m5b, uhr, dose) -> None:
    a, b = await hinzu(hass, m5), await hinzu(hass, m5b)
    werte(a, 88)
    werte(b, 88)
    s = (await anlegen(hass, [a, b]))["result"]
    assert s.runtime_data.zustand == "haelt" and dose == []
    werte(b, 88, da=False)
    assert await weiter(uhr, s, 1) == "haelt"
    assert await weiter(uhr, s, 31) == "laedt"
    werte(a, 100, True)
    assert await weiter(uhr, s, 30) == "laedt"
    assert await weiter(uhr, s, 31) == "haelt"  # nur einmal eine Stunde
    assert await weiter(uhr, s, 300) == "haelt"
    werte(a, 88, da=False)
    await weiter(uhr, s, 1)
    assert await weiter(uhr, s, 31) == "laedt"  # niemand erreichbar: lieber laden


async def test_schalter_und_betriebsart(hass, m5, m5b, uhr, dose) -> None:
    a, b = await hinzu(hass, m5), await hinzu(hass, m5b)
    werte(a, 88)
    werte(b, 50)
    s = (await anlegen(hass, [a, b]))["result"]
    reg = er.async_get(hass)

    def eid(art, key):
        return reg.async_get_entity_id(art, DOMAIN, f"{s.entry_id}_{key}")

    st = s.runtime_data
    assert "M5 Auto" in hass.states.get(eid("switch", f"akkuschutz_{b.unique_id}")).name
    werte(a, 90, True)
    werte(b, 60, True)
    schalter = {e.unique_id.removeprefix(f"{s.entry_id}_"): e for e in hass.data["entity_components"]["switch"].entities if e.platform.config_entry is s}
    await schalter[f"akkuschutz_{b.unique_id}"].async_turn_off()
    assert st.zustand == "haelt"  # b zählt nicht mehr, a ist voll genug
    await schalter[f"akkuschutz_{b.unique_id}"].async_turn_on()
    assert st.zustand == "laedt"
    await schalter["akkuschutz"].async_turn_off()
    werte(b, 100, True)
    assert await weiter(uhr, s, 60) == "ohne_schutz"
    assert hass.states.get(DOSE).state == "on"
    await schalter["akkuschutz"].async_turn_on()
    assert st.zustand == "haelt"
    await st.einstellen(modus="schonen")
    assert hass.states.get(eid("select", "akkuschutz_modus")).state == "schonen"
    assert s.runtime_data is st  # nicht neu geladen
    assert hass.states.get(eid("sensor", "ladestation")).state == "haelt"
    hass.states.async_set(DOSE, "unavailable")
    assert await weiter(uhr, s, 1) == "steckdose_fehlt"
    d = await async_get_config_entry_diagnostics(hass, s)
    assert DOSE not in str(d) and a.unique_id not in str(d)


async def test_doppelt_aendern_loeschen(hass, m5, m5b, uhr, dose) -> None:
    a, b = await hinzu(hass, m5), await hinzu(hass, m5b)
    s = (await anlegen(hass, [a]))["result"]
    assert (await anlegen(hass, [b]))["errors"] == {"steckdose": "steckdose_vergeben"}
    r = await hass.config_entries.options.async_init(s.entry_id)
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"steckdose": DOSE, "geraete": [], "modus": "halten"})
    assert r["errors"] == {"geraete": "station_leer"}
    r = await hass.config_entries.options.async_configure(
        r["flow_id"], {"steckdose": DOSE, "geraete": [a.unique_id, b.unique_id], "modus": "schonen"}
    )
    assert r["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert len(s.runtime_data.plaetze) == 2 and s.runtime_data.modus == "schonen"
    await hass.config_entries.async_remove(s.entry_id)
    await hass.async_block_till_done()
    assert len(hass.config_entries.async_entries(DOMAIN)) == 2
