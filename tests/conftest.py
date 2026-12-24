"""Gemeinsames für die Tests."""

from __future__ import annotations

import os
from unittest.mock import patch

from homeassistant.config_entries import ConfigEntryState
import pytest
import pytest_socket

from custom_components.thinkkira import config_flow
from custom_components.thinkkira.bruecke import bruecke
from custom_components.thinkkira.const import DOMAIN

from .attrappe import UsbGat, WlanGeraet


@pytest.fixture(autouse=True)
def eigene_integration(enable_custom_integrations):
    """Home Assistant lädt custom_components."""


@pytest.fixture(autouse=True)
def umgebung(hass):
    """Nachgebaute Geräte liegen auf 127.0.0.x, die Suche im echten Netz bleibt aus."""
    pytest_socket.enable_socket()
    pytest_socket.socket_allow_hosts([f"127.0.0.{n}" for n in range(1, 255)])
    echt = config_flow.adresse_ok
    hass.config.components.add("network")
    with (
        patch.object(config_flow, "adresse_ok", lambda h: h.startswith("127.0.0.") or echt(h)),
        patch("custom_components.thinkkira._weitere_suchen"),
        patch("custom_components.thinkkira.coordinator.FirmwareCoordinator._async_update_data", return_value="0.9.19"),
        patch("custom_components.thinkkira.config_flow.wlan_suchen", return_value={}),
        patch("custom_components.thinkkira.coordinator.wlan_suchen", return_value={}),
        patch("custom_components.thinkkira.bruecke.usb_suchen", return_value=[]),
        patch("custom_components.thinkkira.bruecke.Bruecke._mdns"),
        patch("custom_components.thinkkira.bruecke.PORT", 18000 + os.getpid() % 2000),
    ):
        yield


@pytest.fixture(autouse=True)
async def bruecke_aus(hass, umgebung):
    yield
    for e in hass.config_entries.async_entries(DOMAIN):
        if e.state is ConfigEntryState.LOADED:
            await hass.config_entries.async_unload(e.entry_id)
    await bruecke(hass).beenden()


@pytest.fixture
async def m5(umgebung):
    async with WlanGeraet("m5", "M5 Rucksack", 0x3989E81A, "0.9.15", "127.0.0.21") as g:
        yield g


@pytest.fixture
async def m5b(umgebung):
    """Zweites M5 mit derselben Knotennummer (kommt bei echten Geräten vor)."""
    async with WlanGeraet("m5", "M5 Auto", 0x3989E81A, "0.9.15", "127.0.0.22") as g:
        yield g


@pytest.fixture
async def sx(umgebung):
    async with WlanGeraet("sx", "SX Dach", 0x55667788, "0.8.14", "127.0.0.23") as g:
        yield g


@pytest.fixture
def gat(umgebung):
    g = UsbGat()
    with (
        patch("custom_components.thinkkira.coordinator.usb_suchen", side_effect=lambda _h: g.ports()),
        patch("custom_components.thinkkira.config_flow.usb_suchen", side_effect=lambda _h: g.ports()),
        patch("custom_components.thinkkira.update.usb_suchen", side_effect=lambda _h: g.ports()),
        patch("custom_components.thinkkira.bruecke.usb_suchen", side_effect=lambda _h: g.ports()),
    ):
        yield g
    g.schluss()
