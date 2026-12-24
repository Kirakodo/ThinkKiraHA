"""ThinkKira-Geräte im Heimnetz und am USB finden.

Alle M5 und SX heißen im Netz „Meshtastic“. Bei mehreren Geräten verdecken sie sich in der normalen Netzsuche (mDNS)
gegenseitig, deshalb zusätzlich jede Adresse im eigenen Netz kurz nach /json/report fragen.
"""

from __future__ import annotations

import asyncio
import contextlib
import ipaddress
import os
from typing import Any

from homeassistant.components import network
from homeassistant.core import HomeAssistant

from .const import USB_FIRMWARE, USB_UPDATE, USB_VID
from .geraet import bericht_holen
from .leitung import LeitungFehler


async def _adressen(hass: HomeAssistant) -> list[str]:
    out: dict[str, None] = {}
    for a in await network.async_get_adapters(hass):
        if not a["enabled"] or a["name"].startswith(("hassio", "docker", "veth", "br-", "lo")):
            continue
        for ip in a["ipv4"]:
            netz = ipaddress.ip_network(f"{ip['address']}/{max(24, ip['network_prefix'])}", strict=False)
            if netz.is_private and not netz.is_loopback:
                out.update(dict.fromkeys(str(h) for h in netz.hosts() if str(h) != ip["address"]))
    return list(out)[:1024]


async def wlan_suchen(hass: HomeAssistant) -> dict[str, dict[str, Any]]:
    """{Adresse: Bericht} aller M5 und SX im eigenen Netz."""
    gleichzeitig = asyncio.Semaphore(80)

    async def eine(ip: str) -> tuple[str, dict[str, Any]]:
        async with gleichzeitig:
            try:
                _r, w = await asyncio.wait_for(asyncio.open_connection(ip, 80), 1.2)
                w.close()
            except (OSError, TimeoutError):
                return ip, {}
        with contextlib.suppress(LeitungFehler):
            return ip, await bericht_holen(hass, ip)
        return ip, {}

    return {ip: r for ip, r in await asyncio.gather(*(eine(ip) for ip in await _adressen(hass))) if r}


async def usb_suchen(hass: HomeAssistant) -> list[dict[str, Any]]:
    """Angesteckte Geräte mit der USB-Kennung des GAT: {port, seriennr, update}."""

    def ports() -> list[dict[str, Any]]:
        from serial.tools import list_ports  # noqa: PLC0415

        out = []
        for p in list_ports.comports():
            if p.vid != USB_VID or p.pid not in USB_FIRMWARE | USB_UPDATE:
                continue
            port = p.device
            with contextlib.suppress(OSError):
                for n in os.listdir("/dev/serial/by-id"):
                    if os.path.realpath(f"/dev/serial/by-id/{n}") == os.path.realpath(p.device):
                        port = f"/dev/serial/by-id/{n}"
            out.append({"port": port, "seriennr": p.serial_number or "", "update": p.pid in USB_UPDATE})
        return out

    return await hass.async_add_executor_job(ports)
