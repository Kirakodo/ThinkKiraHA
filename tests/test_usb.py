"""GAT am USB: einrichten, mithören, steuern, Update über das Kabel, Anschluss mit Jarvis teilen."""

from __future__ import annotations

import asyncio
import io
import json
import time
from types import SimpleNamespace
from unittest.mock import patch
import zipfile

from homeassistant.config_entries import SOURCE_USB, SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.service_info.usb import UsbServiceInfo
import pytest

from custom_components.thinkkira import nrf_dfu
from custom_components.thinkkira.const import DOMAIN
from custom_components.thinkkira.leitung import JarvisLeitung, UsbLeitung

from .test_wlan import druecken, eid, stand


def usb(g) -> UsbServiceInfo:
    return UsbServiceInfo(device=g.port, vid="239A", pid="8029", serial_number=g.seriennr, manufacturer="", description="")


async def hinzu(hass, g):
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USB}, data=usb(g))
    assert r["type"] is FlowResultType.FORM, r
    assert r["description_placeholders"]["name"] == "GAT Küche"
    r = await hass.config_entries.flow.async_configure(r["flow_id"], {})
    await hass.async_block_till_done()
    return r["result"]


async def warten(bedingung, sek: float = 8) -> None:
    ende = time.monotonic() + sek
    while not bedingung():
        assert time.monotonic() < ende, "Zeit abgelaufen"
        await asyncio.sleep(0.05)


async def test_laedt(hass, gat) -> None:
    gat.akku = 101
    e = await hinzu(hass, gat)
    assert stand(hass, e, "sensor", "akku") == "100"
    assert stand(hass, e, "binary_sensor", "laedt") == "on"
    assert await hass.config_entries.async_unload(e.entry_id)


async def test_werte_und_steuern(hass, gat) -> None:
    e = await hinzu(hass, gat)
    assert stand(hass, e, "sensor", "akku") == "82"
    assert stand(hass, e, "binary_sensor", "laedt") == "off"
    assert stand(hass, e, "sensor", "satelliten") == "7"
    assert stand(hass, e, "select", "sos_taste") == "raute"
    assert stand(hass, e, "switch", "toene") == "on"
    reg = er.async_get(hass)
    for art, key in (("switch", "mqtt"), ("switch", "led"), ("sensor", "wlan_signal")):
        assert not reg.async_get_entity_id(art, DOMAIN, f"{e.unique_id}_{key}")
    await druecken(hass, e, "switch", "toene", "turn_off")
    assert gat.kira["beep"] == "0"
    assert stand(hass, e, "switch", "toene") == "off"
    await druecken(hass, e, "select", "anzeige_aus", "select_option", option="nie")
    assert gat.kira["lightoff"] == "4"
    assert await hass.config_entries.async_unload(e.entry_id)


async def test_nachricht_empfangen(hass, gat) -> None:
    e = await hinzu(hass, gat)
    assert isinstance(e.runtime_data.geraet.leitung, UsbLeitung)
    gat.senden(gat.text_von(0x1A2B3C4D, "Bin gleich da"))
    i = eid(hass, e, "event", "nachricht")
    await warten(lambda: hass.states.get(i).state != "unknown")
    a = hass.states.get(i).attributes
    assert (a["text"], a["absender"], a["direkt"]) == ("Bin gleich da", "Zelt am See", False)
    assert await hass.config_entries.async_unload(e.entry_id)


async def test_live_weiterleiten(hass, gat, aioclient_mock) -> None:
    aioclient_mock.post("https://example.org/live?k=geheim", status=200)
    gat.live[0] = "1"
    e = await hinzu(hass, gat)
    await warten(lambda: aioclient_mock.call_count > 0)
    d = aioclient_mock.mock_calls[0][2]
    assert (d["id"], d["lat"], d["bat"], d["fw"]) == ("!3344aabb", 52.52, 82, "0.9.18")
    assert await hass.config_entries.async_unload(e.entry_id)


def ota(prog: bytes) -> bytes:
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w") as z:
        app = {"bin_file": "f.bin", "dat_file": "f.dat", "init_packet_data": {"firmware_crc16": nrf_dfu.crc16(prog)}}
        z.writestr("manifest.json", json.dumps({"manifest": {"application": app}}))
        z.writestr("f.bin", prog)
        z.writestr("f.dat", b"start")
    return b.getvalue()


async def test_update_ueber_kabel(hass, gat, aioclient_mock) -> None:
    prog = bytes(range(256)) * 12 + b"\xc0\xdb"
    aioclient_mock.get("https://github.com/Kirakodo/ThinkKiraGAT/releases/latest/download/thinkkira-gat-ota.zip", content=ota(prog))
    e = await hinzu(hass, gat)
    await druecken(hass, e, "update", "firmware", "install")
    assert gat.empfangen == prog
    assert stand(hass, e, "update", "firmware") == "off"
    assert stand(hass, e, "sensor", "akku") == "82"
    assert await hass.config_entries.async_unload(e.entry_id)


async def test_abgezogen_und_wieder_da(hass, gat) -> None:
    e = await hinzu(hass, gat)
    gat.da = False
    await e.runtime_data.async_refresh()
    assert stand(hass, e, "sensor", "akku") == "unavailable"
    await hass.async_add_executor_job(gat.neustart, False)  # steckt danach an einem anderen Anschluss
    await e.runtime_data.async_refresh()
    assert stand(hass, e, "sensor", "akku") == "82"
    assert await hass.config_entries.async_unload(e.entry_id)


class Jarvis:
    """Nachbau der geteilten Leitung aus der Jarvis-Integration ab 1.5.0."""

    def __init__(self, hass, gat) -> None:
        self.hass, self.gat, self.ln, self.belegt, self.thinkkira = hass, gat, None, set(), object()

    async def _link(self, a: dict):
        if not self.ln or self.ln.dead:
            roh = UsbLeitung(self.hass, a["port"])
            await roh.oeffnen()
            kunden: dict = {}

            def kunde(name: str) -> dict:
                m = roh.dazu(name)
                return kunden.setdefault(name, {"q": m.pakete, "ev": m.neu})

            self.ln = SimpleNamespace(dead=False, kunde=kunde, kunden=kunden, send=roh.senden, roh=roh)
        return "usb", self.ln

    def usb_key(self, port: str) -> str:
        return "usb:" + port

    async def usb_sperren(self, port: str) -> str:
        self.belegt.add(self.usb_key(port))
        self.ln.dead = True
        await self.ln.roh.schliessen()
        return self.usb_key(port)


async def test_mit_jarvis_geteilt(hass, gat) -> None:
    j = Jarvis(hass, gat)
    hass.data["jarvis"] = {"x": j}
    e = await hinzu(hass, gat)
    assert isinstance(e.runtime_data.geraet.leitung, JarvisLeitung)
    assert stand(hass, e, "sensor", "akku") == "82"
    assert await hass.config_entries.async_unload(e.entry_id)
    assert not j.ln.kunden
    await j.ln.roh.schliessen()


@pytest.mark.parametrize("quelle", [SOURCE_USB, SOURCE_USER])
async def test_alte_jarvis_version_nicht_stoeren(hass, gat, quelle) -> None:
    hass.data["jarvis"] = {"x": SimpleNamespace(_link=None)}
    r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": quelle}, data=usb(gat) if quelle == SOURCE_USB else None)
    if quelle == SOURCE_USER:
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "usb_anschluss"})
    assert r["reason"] == "jarvis_alt"
    assert not gat.befehle


async def test_nichts_angesteckt(hass, umgebung) -> None:
    with patch("custom_components.thinkkira.config_flow.usb_suchen", return_value=[]):
        r = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
        r = await hass.config_entries.flow.async_configure(r["flow_id"], {"next_step_id": "usb_anschluss"})
    assert r["reason"] == "usb_nichts"
