"""M5 und SX: einrichten, Werte, steuern, Adresse wechseln."""

from __future__ import annotations

import json
from unittest.mock import patch

from homeassistant.config_entries import SOURCE_INTEGRATION_DISCOVERY, SOURCE_USER, SOURCE_ZEROCONF
from homeassistant.const import CONF_HOST
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo
import pytest

from custom_components.thinkkira import proto
from custom_components.thinkkira.const import DOMAIN
from custom_components.thinkkira.diagnostics import async_get_config_entry_diagnostics

from .attrappe import WlanGeraet


def mdns(g: WlanGeraet) -> ZeroconfServiceInfo:
    return ZeroconfServiceInfo(
        ip_address=g.ip, ip_addresses=[g.ip], port=4403, hostname="Meshtastic.local.", type="_meshtastic._tcp.local.",
        name="Meshtastic._meshtastic._tcp.local.", properties={"tk_model": g.modell, "shortname": g.name[:4]},
    )


async def hinzu(hass, g: WlanGeraet):
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_ZEROCONF}, data=mdns(g))
    assert r["type"] is FlowResultType.FORM, r
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {})
    assert r["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    return r["result"]


def eid(hass, entry, art: str, key: str) -> str:
    i = er.async_get(hass).async_get_entity_id(art, DOMAIN, f"{entry.unique_id}_{key}")
    assert i, f"{art} {key} fehlt"
    return i


def stand(hass, entry, art: str, key: str) -> str:
    return hass.states.get(eid(hass, entry, art, key)).state


async def druecken(hass, entry, art: str, key: str, dienst: str, **daten) -> None:
    await hass.services.async_call(art, dienst, {"entity_id": eid(hass, entry, art, key), **daten}, blocking=True)
    await hass.async_block_till_done()


async def test_entdeckt_mit_vollem_namen_und_nur_einmal(hass, m5, m5b, sx) -> None:
    """Alle Geräte heißen im Netz „Meshtastic“, zwei haben dieselbe Knotennummer: trotzdem jedes genau einmal, mit eigenem Namen."""
    for g in (m5, m5b, sx, m5):
        await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_ZEROCONF}, data=mdns(g))
    await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_INTEGRATION_DISCOVERY}, data={CONF_HOST: sx.ip})
    namen = [f["context"]["title_placeholders"]["name"] for f in hass.config_entries.flow.async_progress()]
    assert namen == ["M5 Rucksack · ThinkKira M5 · 127.0.0.21", "M5 Auto · ThinkKira M5 · 127.0.0.22", "SX Dach · ThinkKira SX · 127.0.0.23"]
    for f in hass.config_entries.flow.async_progress():
        await hass.config_entries.flow.async_configure(f["flow_id"], {})
    await hass.async_block_till_done()
    assert {e.title for e in hass.config_entries.async_entries(DOMAIN)} == {"M5 Rucksack", "M5 Auto", "SX Dach"}
    assert len(list(dr.async_get(hass).devices)) == 3


async def test_werte(hass, m5) -> None:
    e = await hinzu(hass, m5)
    assert stand(hass, e, "sensor", "akku") == "82"
    assert float(stand(hass, e, "sensor", "spannung")) == 4.02
    assert stand(hass, e, "sensor", "knoten") == "14"
    assert stand(hass, e, "sensor", "satelliten") == "9"
    assert stand(hass, e, "sensor", "wlan_signal") == "-58"
    assert stand(hass, e, "sensor", "pakete_gut") == "812"
    assert stand(hass, e, "sensor", "gehoert").startswith("20")
    assert stand(hass, e, "binary_sensor", "verbunden") == "on"
    ort = hass.states.get(eid(hass, e, "device_tracker", "standort"))
    assert (ort.attributes["latitude"], ort.attributes["longitude"]) == (52.52, 13.405)
    assert stand(hass, e, "select", "profil") == "basis"
    assert hass.states.get(eid(hass, e, "update", "firmware")).attributes["installed_version"] == "0.9.15"
    assert stand(hass, e, "update", "firmware") == "on"
    # Danach ist die Leitung wieder frei für die App
    assert e.runtime_data.geraet.leitung is None


async def test_antwort_weggelesen(hass, m5) -> None:
    """Ein anderes Programm hat eine Antwort weggelesen: nochmal fragen."""
    m5.stumm = {"live", "led"}
    e = await hinzu(hass, m5)
    assert stand(hass, e, "switch", "live") == "off"
    assert stand(hass, e, "switch", "led") == "on"


async def test_sx_zeigt_nur_was_es_kann(hass, sx) -> None:
    e = await hinzu(hass, sx)
    reg = er.async_get(hass)
    assert not reg.async_get_entity_id("select", DOMAIN, f"{e.unique_id}_profil")
    assert reg.async_get_entity_id("button", DOMAIN, f"{e.unique_id}_suchen_blinken")
    assert not reg.async_get_entity_id("event", DOMAIN, f"{e.unique_id}_nachricht")
    assert "pos" not in sx.befehle
    assert hass.states.get(eid(hass, e, "device_tracker", "standort")).attributes["latitude"] == 52.52


async def test_steuern(hass, m5) -> None:
    e = await hinzu(hass, m5)
    await druecken(hass, e, "button", "suchen", "press")
    assert "find|30" in m5.befehle
    await druecken(hass, e, "switch", "live", "turn_on")
    assert m5.live == ["1", "60", "Test", "https://example.org/live?k=geheim"]
    assert stand(hass, e, "switch", "live") == "on"
    await druecken(hass, e, "switch", "led", "turn_off")
    assert "led|0|7|1" in m5.befehle
    await druecken(hass, e, "select", "profil", "select_option", option="automatik")
    assert m5.profil == 3
    assert stand(hass, e, "select", "profil") == "automatik"
    await druecken(hass, e, "select", "sprache", "select_option", option="en")
    assert m5.sprache == "en"
    await druecken(hass, e, "button", "neustart", "press")
    assert m5.admin[-1].zahl(97) == 2


async def test_gps_und_mqtt_lassen_den_rest_in_ruhe(hass, m5) -> None:
    e = await hinzu(hass, m5)
    await druecken(hass, e, "switch", "gps", "turn_off")
    pos = m5.admin[-1].in_(34).in_(2)
    assert (pos.zahl(1), pos.zahl(5), pos.zahl(13)) == (900, 120, 0)
    assert stand(hass, e, "switch", "gps") == "off"
    await druecken(hass, e, "switch", "mqtt", "turn_on")
    q = m5.admin[-1].in_(35).in_(1)
    assert (q.zahl(1), q.text(2), q.text(4)) == (1, "mqtt.example.org", "geheim")


async def test_mqtt_ohne_kanal(hass, m5) -> None:
    m5.kanal_mqtt = False
    e = await hinzu(hass, m5)
    with pytest.raises(HomeAssistantError) as err:
        await druecken(hass, e, "switch", "mqtt", "turn_on")
    assert err.value.translation_key == "mqtt_kein_kanal"
    assert not m5.admin


async def test_nachrichten(hass, m5) -> None:
    e = await hinzu(hass, m5)
    await druecken(hass, e, "notify", "nachricht_an_alle", "send_message", message="Hallo Mesh")
    geraet = dr.async_entries_for_config_entry(dr.async_get(hass), e.entry_id)[0]
    await hass.services.async_call(DOMAIN, "send_message", {"device_id": geraet.id, "message": "Nur du", "to": "!1a2b3c4d", "channel": 2}, blocking=True)
    assert m5.texte == [(proto.AN_ALLE, 0, "Hallo Mesh"), (0x1A2B3C4D, 2, "Nur du")]
    for d in ({"message": "x" * 201}, {"message": "ok", "to": "Niemand"}):
        with pytest.raises(HomeAssistantError):
            await hass.services.async_call(DOMAIN, "send_message", {"device_id": geraet.id, **d}, blocking=True)
    assert len(m5.texte) == 2


async def test_update(hass, m5) -> None:
    e = await hinzu(hass, m5)
    m5.neueste = "0.9.19"
    with patch("custom_components.thinkkira.update.asyncio.sleep"):
        await druecken(hass, e, "update", "firmware", "install")
    assert stand(hass, e, "update", "firmware") == "off"
    with pytest.raises(HomeAssistantError) as err:
        await e.runtime_data.geraet.befehl("quatsch", "x|", 1)
    assert err.value.translation_key == "geraet_meldet"


async def test_update_das_loescht(hass, m5) -> None:
    e = await hinzu(hass, m5)
    hass.data[DOMAIN]["firmware"]["m5"].loescht = True
    with pytest.raises(HomeAssistantError) as err:
        await druecken(hass, e, "update", "firmware", "install")
    assert err.value.translation_key == "update_loescht"
    assert not any("upd|go" in b for b in m5.befehle)


async def test_weg_und_neue_adresse(hass, m5) -> None:
    e = await hinzu(hass, m5)
    c = e.runtime_data
    await m5.__aexit__()
    await c.async_refresh()
    await hass.async_block_till_done()
    assert stand(hass, e, "binary_sensor", "verbunden") == "off"
    assert stand(hass, e, "sensor", "akku") == "unavailable"
    m5.ip = "127.0.0.31"
    async with m5:
        await c._neue_adresse()  # noqa: SLF001 - Suche ist hier leer
        assert e.data[CONF_HOST] == "127.0.0.21"
        with patch("custom_components.thinkkira.coordinator.wlan_suchen", return_value={m5.ip: {"modell": "m5"}}):
            await c._neue_adresse()  # noqa: SLF001
        await hass.async_block_till_done()
        assert e.data[CONF_HOST] == "127.0.0.31"
        await c.async_refresh()
        assert stand(hass, e, "sensor", "akku") == "82"
        # Meldet sich ein hinzugefügtes Gerät unter neuer Adresse, entsteht kein zweites
        hass.config_entries.async_update_entry(e, data={**e.data, CONF_HOST: "127.0.0.99"})
        await hass.async_block_till_done()
        r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_ZEROCONF}, data=mdns(m5))
        assert r["reason"] == "already_configured"
        assert e.data[CONF_HOST] == "127.0.0.31"
        await hass.async_block_till_done()


async def test_adressen_vertauscht(hass, m5, m5b) -> None:
    """Der Router gibt die Adresse einem anderen M5: nicht dessen Werte anzeigen."""
    e = await hinzu(hass, m5)
    hass.config_entries.async_update_entry(e, data={**e.data, CONF_HOST: m5b.ip})
    await hass.async_block_till_done()
    assert e.state.name == "SETUP_RETRY"


async def test_von_hand(hass, m5, sx) -> None:
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert r["type"] is FlowResultType.MENU
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "adresse"})
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {CONF_HOST: "8.8.8.8"})
    assert r["errors"] == {CONF_HOST: "adresse_ungueltig"}
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {CONF_HOST: m5.ip})
    assert r["type"] is FlowResultType.CREATE_ENTRY
    berichte = {sx.ip: {"modell": "sx", "name": "SX Dach", "kurz": "SX"}}
    with patch("custom_components.thinkkira.config_flow.wlan_suchen", return_value=berichte):
        r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "suchen"})
        await hass.async_block_till_done()
        r = await hass.config_entries.flow.async_configure(r["flow_id"])
    assert r["step_id"] == "auswahl"
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {CONF_HOST: sx.ip})
    assert r["type"] is FlowResultType.CREATE_ENTRY
    assert r["title"] == "SX Dach"
    await hass.async_block_till_done()


async def test_diagnose_ohne_geheimes(hass, m5) -> None:
    e = await hinzu(hass, m5)
    text = json.dumps(await async_get_config_entry_diagnostics(hass, e), default=str)
    for geheim in ("geheim", "127.0.0.21", "Rucksack", "52.52", e.unique_id):
        assert geheim not in text


async def test_entladen(hass, m5) -> None:
    e = await hinzu(hass, m5)
    assert await hass.config_entries.async_unload(e.entry_id)
