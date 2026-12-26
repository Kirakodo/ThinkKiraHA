"""Brücke: GAT im Programm und in der App, Kopplungen und Übergabe zwischen Jarvis und ThinkKira."""

from __future__ import annotations

import asyncio
import base64
import hashlib
import json
import os
from unittest.mock import patch

import aiohttp
import pytest

from custom_components.thinkkira import proto
from custom_components.thinkkira.bruecke import bruecke
from custom_components.thinkkira.leitung import BRUECKE, JarvisLeitung, UsbLeitung
from custom_components.thinkkira.proto import Nachricht

from .test_usb import Jarvis, hinzu, ota, stand, warten
from .test_wlan import hinzu as hinzufuegen

URL = f"http://127.0.0.1:{18000 + os.getpid() % 2000}/tk/"


async def ruf(pfad: str, daten: dict | None = None, token: str = "") -> tuple[int, dict]:
    async with (
        aiohttp.ClientSession(headers={"Authorization": f"Bearer {token}"}) as s,
        s.request("GET" if daten is None else "POST", URL + pfad, json=daten) as r,
    ):
        return r.status, await r.json()


async def bereit(hass, geraete: int = 1):
    b = bruecke(hass)
    if b.aktiv and not b.kunden():
        b.neuer_code()
    await warten(lambda: b._runner and len(b._usb) == geraete, 12)
    return b


async def koppeln(b) -> str:
    status, d = await ruf("koppeln", {"code": b.neuer_code(), "name": "PC"})
    assert (status, d["id"]) == (200, b.id)
    return d["token"]


async def lesen(chip: str, token: str, sitzung: str, bis: int) -> list[Nachricht]:
    out: list[Nachricht] = []
    while not any(bis in f for f in out):
        status, d = await ruf(f"g/{chip}/lesen", {"sitzung": sitzung}, token)
        assert status == 200, d
        assert d["rahmen"], "keine Antwort"
        out += [Nachricht(base64.b64decode(r)) for r in d["rahmen"]]
    return out


def b64(b: bytes) -> str:
    return base64.b64encode(b).decode()


async def test_programm_spricht_mit_gat(hass, gat) -> None:
    e = await hinzu(hass, gat)
    b = await bereit(hass)
    assert isinstance(e.runtime_data.geraet.leitung, UsbLeitung)
    status, i = await ruf("info")
    assert (status, i["art"], i["ort"], i["modelle"]) == (200, "thinkkira-bruecke", "ha", ["gat"])
    assert (await ruf("geraete"))[0] == 401
    b.neuer_code()
    assert (await ruf("koppeln", {"code": "x"}))[0] == 403
    token = await koppeln(b)
    _s, d = await ruf("geraete", token=token)
    assert [(g["id"], g["modell"], g["name"], g["version"]) for g in d["geraete"]] == [(e.unique_id, "gat", "GAT Küche", "0.9.18")]
    for sitzung in ("pc", "handy"):  # zwei Programme gleichzeitig, Home Assistant hört weiter mit
        assert (await ruf(f"g/{e.unique_id}/senden", {"sitzung": sitzung, "rahmen": [b64(proto.abfragen(77))]}, token))[0] == 200
        await lesen(e.unique_id, token, sitzung, 7)
    assert (await ruf(f"g/{e.unique_id}/senden", {"sitzung": "pc", "rahmen": [b64(proto.trennen())]}, token))[0] == 200
    assert not e.runtime_data.geraet.leitung.tot
    assert (await ruf(f"g/{e.unique_id}/zu", {"sitzung": "pc"}, token))[0] == 200
    await b.loesen([k["id"] for k in b.kunden()])
    assert (await ruf("geraete", token=token))[0] == 401


async def test_nicht_hinzugefuegtes_gat(hass, gat, m5) -> None:
    """Nur ein M5 ist hinzugefügt: Das GAT am USB geht im Programm trotzdem, und lässt sich danach hinzufügen."""
    await hinzufuegen(hass, m5)
    b = await bereit(hass)
    chip = gat.chip.hex()
    token = await koppeln(b)
    assert (await ruf(f"g/{chip}/senden", {"sitzung": "pc", "rahmen": [b64(proto.abfragen(77))]}, token))[0] == 200
    await lesen(chip, token, "pc", 7)
    e = await hinzu(hass, gat)
    assert e.unique_id == chip
    assert stand(hass, e, "sensor", "akku") == "82"
    assert (await ruf(f"g/{chip}/senden", {"sitzung": "pc", "rahmen": []}, token))[0] == 410
    assert (await ruf(f"g/{chip}/senden", {"sitzung": "pc", "rahmen": [b64(proto.abfragen(78))]}, token))[0] == 200
    await lesen(chip, token, "pc", 7)


@pytest.mark.parametrize("hinzugefuegt", [True, False])
async def test_update_ueber_programm(hass, gat, m5, aioclient_mock, hinzugefuegt) -> None:
    prog = bytes(range(256)) * 12
    aioclient_mock.get("https://github.com/Kirakodo/ThinkKiraGAT/releases/latest/download/thinkkira-gat-ota.zip", content=ota(prog))
    if hinzugefuegt:
        await hinzu(hass, gat)
    else:
        aioclient_mock.get(f"http://{m5.ip}/json/report", json=json.loads((await m5._report(None)).text))
        await hinzufuegen(hass, m5)
    b = await bereit(hass)
    r = await b.auftrag({"aktion": "update", "port": gat.port, "chip_id": gat.chip.hex()})
    assert b.update(gat.chip.hex()) == r["job"]
    await warten(lambda: b.jobs[r["job"]]["fertig"], 40)
    j = await b.auftrag({"aktion": "job", "job": r["job"]})
    assert (j["ok"], j["prozent"], j["meldung"]) == (True, 100, "")
    assert gat.empfangen == prog
    await warten(lambda: b._usb[gat.chip.hex()]["version"] == "0.9.19", 12)


class NeuesJarvis(Jarvis):
    """Jarvis-Integration, die ThinkKira-Geräte abgeben kann."""

    id = "homeassistant-1a2b3c4d"

    def __init__(self, hass, gat) -> None:
        super().__init__(hass, gat)
        self.schritte: list[str] = []

    async def thinkkira_abgeben(self, b) -> None:
        assert self.hass.data[BRUECKE] is b
        assert b.schnittstelle == 1
        self.schritte.append("abgegeben")
        if self.ln:
            self.ln.dead = True
            await self.ln.roh.schliessen()

    async def thinkkira_uebernehmen(self) -> None:
        assert BRUECKE not in self.hass.data
        self.schritte.append("übernommen")


@pytest.fixture
def kopplung(hass_storage):
    """Ein Programm, das mit der Jarvis-Integration gekoppelt ist."""
    k = {"id": "k1", "name": "Handy", "hash": hashlib.sha256(b"alt").hexdigest(), "t": 5, "zuletzt": 5}
    nr = "jarvis_thinkkira_homeassistant-1a2b3c4d"
    hass_storage[nr] = {"version": 1, "minor_version": 1, "key": nr, "data": {"kunden": [k], "usb": {}}}


async def test_uebernahme_von_jarvis(hass, gat, kopplung) -> None:
    j = NeuesJarvis(hass, gat)
    hass.data["jarvis"] = {"x": j}
    e = await hinzu(hass, gat)
    b = await bereit(hass)
    assert j.schritte == ["abgegeben"]
    assert isinstance(e.runtime_data.geraet.leitung, UsbLeitung)
    assert b.id == "homeassistant-1a2b3c4d"
    assert len((await ruf("geraete", token="alt"))[1]["geraete"]) == 1  # ohne neues Koppeln
    s = await b.auftrag({})
    assert (s["geraete"][0]["id"], s["geraete"][0]["port"], s["kunden"][0]["name"]) == (e.unique_id, gat.port, "Handy")
    await b.beenden()
    assert j.schritte == ["abgegeben", "übernommen"]


async def test_mehrere_geraete_starten_nur_eine(hass) -> None:
    b = bruecke(hass)
    with patch.object(b, "_lauf", side_effect=asyncio.Event().wait) as lauf:
        await asyncio.gather(*(b.starten() for _ in range(4)))
    assert lauf.call_count == 1


async def test_altes_jarvis_behaelt_alles(hass, gat) -> None:
    j = Jarvis(hass, gat)
    hass.data["jarvis"] = {"x": j}
    e = await hinzu(hass, gat)
    b = bruecke(hass)
    assert not b.aktiv
    assert BRUECKE not in hass.data
    assert isinstance(e.runtime_data.geraet.leitung, JarvisLeitung)
    # Jarvis wird entfernt: nach kurzer Wartezeit übernimmt ThinkKira
    hass.data["jarvis"] = {}
    j.ln.dead = True
    await j.ln.roh.schliessen()
    await warten(lambda: b.aktiv and isinstance(e.runtime_data.geraet.leitung, UsbLeitung), 20)
    # und wieder da (Jarvis 1.5.0)
    hass.data["jarvis"] = {"x": Jarvis(hass, gat)}
    await warten(lambda: isinstance(e.runtime_data.geraet.leitung, JarvisLeitung), 12)
    assert not b.aktiv
    await hass.config_entries.async_unload(e.entry_id)
    await hass.data["jarvis"]["x"].ln.roh.schliessen()


async def test_jarvis_gibt_nicht_ab(hass, gat) -> None:
    class Stur(NeuesJarvis):
        async def thinkkira_abgeben(self, b) -> None:
            raise RuntimeError("Update läuft")

    hass.data["jarvis"] = {"x": (j := Stur(hass, gat))}
    e = await hinzu(hass, gat)
    assert not bruecke(hass).aktiv
    assert isinstance(e.runtime_data.geraet.leitung, JarvisLeitung)
    await hass.config_entries.async_unload(e.entry_id)
    await j.ln.roh.schliessen()


async def test_jarvis_bekommt_alle_geraete(hass, gat, sx) -> None:
    hass.data["jarvis"] = {"abgeschaltet": None}
    await hinzufuegen(hass, sx)
    e = await hinzu(hass, gat)
    b = await bereit(hass)
    g = {x["modell"]: x for x in b.geraete()}
    assert (g["sx"]["name"], g["sx"]["adresse"], g["sx"]["werte"]["akku"], g["gat"]["port"]) == ("SX Dach", sx.ip, 82, gat.port)
    assert not any("geheim" in str(x) for x in b.geraete())
    for a in ({"adresse": sx.ip}, {"adresse": f"http://{sx.ip}/api/v1"}, {"port": gat.port}, {"id": e.unique_id}):
        assert b.kennt(a)
        r = await b.tk_raw({**a, "senden_b64": [b64(proto.abfragen(77))], "drain_s": 5, "stop_leer": True, "kunde": "x"})
        assert any(7 in Nachricht(base64.b64decode(f)) for f in r["frames_b64"])
        await b.tk_raw({**a, "kunde": "x", "zu": True})
    assert not b._sitz
    assert not b.kennt({"adresse": "192.168.1.9"})


async def test_code_in_home_assistant(hass, gat) -> None:
    e = await hinzu(hass, gat)
    b = await bereit(hass)
    r = await hass.config_entries.options.async_init(e.entry_id)
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "koppeln"})
    assert r["description_placeholders"]["code"] == b.code()
    assert (await ruf("koppeln", {"code": b.code(), "name": "PC"}))[0] == 200
    r = await hass.config_entries.options.async_configure(r["flow_id"], {})
    r = await hass.config_entries.options.async_init(e.entry_id)
    r = await hass.config_entries.options.async_configure(r["flow_id"], {"next_step_id": "koppeln"})
    await hass.config_entries.options.async_configure(r["flow_id"], {"entfernen": [b.kunden()[0]["id"]]})
    assert not b.kunden()


async def test_letztes_geraet_weg(hass, gat) -> None:
    j = NeuesJarvis(hass, gat)
    hass.data["jarvis"] = {"x": j}
    e = await hinzu(hass, gat)
    b = await bereit(hass)
    b._ohne_geraete = 7
    await hass.config_entries.async_remove(e.entry_id)
    await warten(lambda: j.schritte[-1] == "übernommen", 12)
    assert not b.aktiv


async def test_port_nur_zum_koppeln(hass, m5, hass_storage) -> None:
    """Niemand gekoppelt: Port 8287 ist zu. Mit einem Code geht er auf und bleibt es, solange ein Programm gekoppelt ist."""
    e = await hinzufuegen(hass, m5)
    b = bruecke(hass)
    await warten(lambda: b._takte, 12)
    assert b.aktiv
    assert not b._runner
    b.neuer_code()
    await warten(lambda: b._runner)
    token = await koppeln(b)
    b._wecker.set()
    await asyncio.sleep(0.3)
    assert (await ruf("geraete", token=token))[0] == 200
    await b.loesen([k["id"] for k in b.kunden()])
    b._wecker.set()
    await warten(lambda: not b._runner)
    assert "thinkkira_bruecke" in hass_storage
    await hass.config_entries.async_remove(e.entry_id)  # letztes Gerät: nichts bleibt zurück
    assert "thinkkira_bruecke" not in hass_storage
    assert "thinkkira" not in hass.data["frontend_panels"]
