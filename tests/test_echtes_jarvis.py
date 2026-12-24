"""Nur hier: ThinkKira zusammen mit dem echten Code der Jarvis-Integration. JARVIS=<Ordner mit custom_components/jarvis>, sonst übersprungen."""

from __future__ import annotations

import asyncio
import hashlib
import importlib
import json
import os
from pathlib import Path
import sys
import types
from unittest.mock import patch

import aiohttp
from homeassistant.helpers.storage import Store
import pytest

from custom_components.thinkkira import proto
from custom_components.thinkkira.bruecke import bruecke
from custom_components.thinkkira.leitung import JarvisLeitung, UsbLeitung

from .test_bruecke import b64
from .test_usb import hinzu, stand, warten
from .test_wlan import hinzu as hinzu_wlan

pytestmark = pytest.mark.skipif("JARVIS" not in os.environ, reason="ohne Jarvis-Code")
LINK = "/dev/ttyGAT7"


@pytest.fixture
def platte(hass, hass_storage):
    """Das Testpaket speichert nur im Speicher. ThinkKira liest die Kopplungen aber aus der Datei."""
    ordner = Path(hass.config.path(".storage"))
    ordner.mkdir(exist_ok=True)
    schreiben = Store._async_write_data

    async def auch_datei(store, d):
        await schreiben(store, d)
        if store.key.startswith("jarvis_thinkkira_"):
            (ordner / store.key).write_text(json.dumps(hass_storage[store.key]))

    with patch.object(Store, "_async_write_data", auch_datei):
        yield
    for p in ordner.glob("jarvis_thinkkira_*"):
        p.unlink()


@pytest.fixture
def echt(gat):
    alt = gat.neu

    def neu():
        alt()
        if os.path.islink(LINK):
            os.unlink(LINK)
        os.symlink(gat.port, LINK)
        gat.port = LINK

    gat.neu = neu
    if os.path.islink(LINK):
        os.unlink(LINK)
    os.symlink(gat.port, LINK)
    gat.port = LINK
    p = types.ModuleType("jv")
    p.__path__ = [os.environ["JARVIS"] + "/custom_components/jarvis"]
    sys.modules["jv"] = p
    br, tk = importlib.import_module("jv.bruecke"), importlib.import_module("jv.thinkkira")
    with patch("custom_components.thinkkira.bruecke.PORT", 8287):
        yield br, tk
    os.unlink(LINK)


async def ruf(pfad, daten=None):
    async with (
        aiohttp.ClientSession(headers={"Authorization": "Bearer alt"}) as s,
        s.request("GET" if daten is None else "POST", "http://127.0.0.1:8287/tk/" + pfad, json=daten) as r,
    ):
        return r.status, await r.json()


async def test_zusammen(hass, gat, platte, echt) -> None:
    br, tk = echt
    nr = "homeassistant-1a2b3c4d"
    k = {"id": "k1", "name": "Handy", "hash": hashlib.sha256(b"alt").hexdigest(), "t": 5, "zuletzt": 5}
    await Store(hass, 1, f"jarvis_thinkkira_{nr}", private=True).async_save({"kunden": [k], "usb": {}})
    j = br.JarvisBridge(hass, None, nr)

    async def liste(_a):
        if not gat.da:
            return {"ports": []}
        return {"ports": [{"port": gat.port, "vid": "239a", "pid": "0029" if gat.boot else "8029", "seriennr": gat.seriennr, "beschreibung": ""}]}

    j._a_usb_list = liste
    neu = hasattr(j, "thinkkira_abgeben")
    print("JARVIS NEU:", neu)
    with patch.object(tk.ThinkKiraBruecke, "_mdns"):
        j.thinkkira = tk.ThinkKiraBruecke(hass, j)
        j.thinkkira.start()
        j.thinkkira_neu = lambda: tk.ThinkKiraBruecke(hass, j)
        hass.data["jarvis"] = {"x": j}
        chip = gat.chip.hex()
        await warten(lambda: chip in getattr(j.thinkkira, "geraete", {}), 15)
        assert (await ruf("geraete"))[1]["geraete"][0]["name"] == "GAT Küche"
        e = await hinzu(hass, gat)
        assert stand(hass, e, "sensor", "akku") == "82"
        b = bruecke(hass)
        await warten(lambda: b.aktiv == neu and (not neu or (b._runner and b._usb)), 15)
        assert isinstance(e.runtime_data.geraet.leitung, UsbLeitung if neu else JarvisLeitung)
        st, d = await ruf("geraete")
        assert (st, d["geraete"][0]["id"]) == (200, chip)
        assert (await ruf("info"))[1]["id"] == nr
        await ruf(f"g/{chip}/senden", {"sitzung": "a", "rahmen": [b64(proto.abfragen(77))]})
        assert (await ruf(f"g/{chip}/lesen", {"sitzung": "a"}))[1]["rahmen"]
        # Jarvis-Server fragt das GAT über Home Assistant
        r = await j._a_tk_raw({"verbindung": "usb", "port": gat.port, "senden_b64": [b64(proto.abfragen(78))], "warten_ms": 3000})
        assert r["frames_b64"]
        assert (await j._a_tk_bruecke({"aktion": "stand"}))["geraete"][0]["id"] == chip
        await j._a_tk_raw({"verbindung": "usb", "port": gat.port, "zu": True})
        if neu:  # ThinkKira geht, Jarvis macht wieder selbst
            await hass.config_entries.async_unload(e.entry_id)
            await b.beenden()
            await warten(lambda: chip in getattr(j.thinkkira, "geraete", {}), 25)
            assert (await ruf("geraete"))[1]["geraete"][0]["id"] == chip
        else:
            await hass.config_entries.async_unload(e.entry_id)
        await j.stop()
        for ln in list(getattr(j, "_links", {}).values()):
            await ln.close()
        await asyncio.sleep(0.3)


async def test_wlan_und_jarvis_neu_geladen(hass, m5, gat, platte, echt) -> None:
    br, tk = echt
    if not hasattr(br.JarvisBridge, "thinkkira_abgeben"):
        pytest.skip("nur neues Jarvis")

    def neues():
        j = br.JarvisBridge(hass, None, "homeassistant-1a2b3c4d")

        async def liste(_a):
            return {"ports": []}

        j._a_usb_list = liste
        j.thinkkira_neu = lambda: tk.ThinkKiraBruecke(hass, j)
        return j

    e = await hinzu_wlan(hass, m5)
    b = bruecke(hass)
    await warten(lambda: b._runner, 12)
    j = neues()  # Jarvis lädt neu, ThinkKira ist schon da
    j.thinkkira = hass.data["thinkkira_bruecke"]
    hass.data["jarvis"] = {"x": j}
    assert j.thinkkira_fremd
    await asyncio.sleep(5)
    assert b.aktiv
    br.check_url = lambda _u: None  # Testgeräte liegen auf 127.0.0.x
    host = e.data["host"]
    for r in (
        (await j._a_lan_radio({"base": f"http://{host}", "put_b64": [b64(proto.abfragen(77))], "drain_s": 5, "stop_leer": True}))["frames"],
        (await j._a_tk_raw({"verbindung": "wlan", "adresse": host, "senden_b64": [b64(proto.abfragen(78))], "warten_ms": 3000}))["frames_b64"],
    ):
        assert r
    assert [g["id"] for g in b.geraete() if g["adresse"] == host] == [e.unique_id]
    # Neu gekoppelt, solange ThinkKira zuständig ist: gilt danach auch bei Jarvis
    token = await b._koppeln(b.neuer_code(), "PC")
    await hass.config_entries.async_unload(e.entry_id)
    await b.beenden()
    await warten(lambda: not j.thinkkira_fremd and j.thinkkira._runner, 20)
    assert j.thinkkira._kunde(token)
    await j.stop()
