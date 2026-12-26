"""Die ThinkKira-Oberfläche in Home Assistant: Geräteliste, offene Geräte, Updates."""

from __future__ import annotations

import base64
from unittest.mock import patch

import pytest

from custom_components.thinkkira import app, proto
from custom_components.thinkkira.bruecke import bruecke
from custom_components.thinkkira.const import DOMAIN

from .test_wlan import hinzu

A = "/api/thinkkira/app/"


def b64(b: bytes) -> str:
    return base64.b64encode(b).decode()


@pytest.fixture
async def ruf(hass, m5, hass_client):
    await hinzu(hass, m5)
    c = await hass_client()

    async def ruf(pfad: str, daten: dict | None = None) -> tuple[int, dict]:
        r = await (c.get(A + pfad) if daten is None else c.post(A + pfad, json=daten))
        return r.status, await r.json()

    return ruf


async def test_menue_und_liste(hass, m5, ruf) -> None:
    assert hass.data["frontend_panels"][DOMAIN].require_admin
    _st, d = await ruf("geraete")
    (g,) = d["geraete"]
    assert (g["modell"], g["name"], g["version"], g["weg"], g["online"]) == ("m5", "M5 Rucksack", "0.9.15", "wlan", True)
    e = hass.config_entries.async_entries(DOMAIN)[0]
    await hass.config_entries.async_remove(e.entry_id)
    assert DOMAIN not in hass.data["frontend_panels"]


async def test_nur_fuer_admins(hass, ruf, hass_client, hass_read_only_access_token) -> None:
    c = await hass_client(hass_read_only_access_token)
    assert (await c.get(A + "geraete")).status == 403


async def test_gespraech(hass, m5, ruf) -> None:
    chip = (await ruf("geraete"))[1]["geraete"][0]["id"]
    g = f"g/{chip}/"
    assert (await ruf(g + "senden", {"sitzung": "a1", "rahmen": []}))[0] == 410  # noch nicht offen
    assert (await ruf(g + "auf", {"sitzung": "a1"}))[0] == 200
    assert (await ruf(g + "senden", {"sitzung": "a1", "rahmen": [b64(proto.trennen())]}))[0] == 200  # wird nicht weitergegeben
    assert (await ruf(g + "senden", {"sitzung": "a1", "rahmen": [b64(proto.abfragen(proto.NUR_EINSTELLUNGEN))]}))[0] == 200
    _st, d = await ruf("lesen", {"sitzungen": ["a1", "fremd"]})
    assert d["zu"] == ["fremd"]
    while "a1" not in d["rahmen"]:
        _st, d = await ruf("lesen", {"sitzungen": ["a1"]})
    assert d["rahmen"]["a1"]
    # Home Assistant liest über dieselbe Leitung weiter
    c = hass.config_entries.async_entries(DOMAIN)[0].runtime_data
    assert c.geraet.fenster_offen()
    c.neu_lesen()
    await c.async_refresh()
    assert c.last_update_success
    assert c.geraet.fenster_offen()
    await ruf(g + "zu", {"sitzung": "a1"})
    assert not c.geraet.fenster_offen()
    assert c.geraet.leitung is None


async def test_vergessenes_fenster(hass, m5, ruf) -> None:
    chip = (await ruf("geraete"))[1]["geraete"][0]["id"]
    await bruecke(hass).beenden()  # die läuft sonst dauernd mit
    with patch.object(app, "_STILL", -1), patch.object(app.asyncio, "sleep"):
        await ruf(f"g/{chip}/auf", {"sitzung": "a1"})
        await hass.async_block_till_done(wait_background_tasks=True)
    assert not hass.config_entries.async_entries(DOMAIN)[0].runtime_data.geraet.fenster_offen()


async def test_adresse(hass, m5, sx, ruf) -> None:
    st, d = await ruf("adresse", {"adresse": sx.ip})
    assert st == 200
    assert [g["name"] for g in d["geraete"] if g["id"] == d["id"]] == ["SX Dach"]
    assert (await ruf("adresse", {"adresse": sx.ip}))[1]["id"] == d["id"]  # schon da
    hass.config.language = "de"
    st, d = await ruf("adresse", {"adresse": "8.8.8.8"})
    assert (st, d["fehler"]) == (503, "Das ist keine Adresse aus dem Heimnetz.")
    assert not hass.config_entries.flow.async_progress_by_handler(DOMAIN)
    await hass.async_block_till_done()


async def test_suchen(hass, m5, sx, ruf) -> None:
    await bruecke(hass).beenden()  # die läuft sonst dauernd mit
    berichte = {m5.ip: {"modell": "m5", "name": "M5 Rucksack"}, sx.ip: {"modell": "sx", "name": "SX Dach"}}
    with patch("custom_components.thinkkira.wlan_suchen", return_value=berichte):
        _st, d = await ruf("suchen", {})
    assert "SX Dach" in d["hinweis"]
    assert "Rucksack" not in d["hinweis"]
    await hass.async_block_till_done(wait_background_tasks=True)
    assert [f["context"]["title_placeholders"]["adresse"] for f in hass.config_entries.flow.async_progress_by_handler(DOMAIN)] == [sx.ip]


async def test_update_auftrag(hass, m5, ruf) -> None:
    chip = (await ruf("geraete"))[1]["geraete"][0]["id"]
    m5.neueste = "0.9.19"
    with patch("custom_components.thinkkira.update.asyncio.sleep"):
        nr = (await ruf(f"g/{chip}/update", {}))[1]["job"]
        while not (d := (await ruf(f"job/{nr}"))[1])["fertig"]:
            pass
    assert d["ok"], d
    assert (await ruf("geraete"))[1]["geraete"][0]["version"] == "0.9.19"
    hass.data[DOMAIN]["firmware"]["m5"].loescht = True
    nr = (await ruf(f"g/{chip}/update", {}))[1]["job"]
    while not (d := (await ruf(f"job/{nr}"))[1])["fertig"]:
        pass
    assert "ThinkKira" in d["meldung"]


async def test_firmware_dateien(hass, ruf) -> None:
    c = "https://github.com/Kirakodo/ThinkKiraM5/"
    da = {
        c + "releases/latest/download/manifest.json": b'{"version": "1"}',
        c + "releases.atom": b'<entry><updated>2026-12-24T00:00</updated><link href="https://github.com/x/releases/tag/v1.2.3"/></entry>',
    }

    async def laden(_view, url: str) -> bytes:
        return da[url]

    with patch.object(app.AppView, "_laden", laden):
        assert (await ruf("fw/m5?asset=manifest.json"))[1] == {"version": "1"}
        assert (await ruf("fw/m5?releases"))[1] == [{"tag": "v1.2.3", "date": "2026-12-24"}]


@pytest.mark.parametrize("url", ["http://example.org/x", "https://127.0.0.1/x", "https://192.168.1.4/x"])
async def test_live_nur_ins_internet(hass, ruf, url) -> None:
    assert (await ruf("live", {"url": url, "daten": {}}))[0] in (400, 503)


async def test_werkzeuge_liegen_bei(hass) -> None:
    """Programmcode kommt nie aus dem Internet."""
    view = app.AppView(hass)
    with patch.object(app.AppView, "_laden", side_effect=AssertionError):
        for modell, vorn in (("m5", "thinkkira-"), ("sx", "thinkkira-"), ("gat", "thinkkira-gat-")):
            for name in ("config.js", "config.css", "designer.js", "loader.js"):
                r = await view._firmware(modell, {"asset": vorn + name})
                assert (r.status, r.content_type) == (200, "text/css" if name.endswith("css") else "text/javascript")
        for name in ("thinkkira-gibtsnicht.js", "../../app.js", "..%2Fpanel.js", "panel.js"):
            assert (await view._firmware("m5", {"asset": name})).status == 404
            assert (await view._firmware("m5", {"tag": "v0.9.19", "asset": name})).status == 404
