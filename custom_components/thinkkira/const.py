"""Feste Werte der ThinkKira-Integration."""

from __future__ import annotations

from homeassistant.const import Platform

DOMAIN = "thinkkira"

CONF_MODELL = "modell"
CONF_WEG = "weg"  # wlan oder usb
CONF_SERIENNR = "seriennr"
CONF_DETAILS = "details_minuten"
CONF_MITLESEN = "nachrichten_mitlesen"
CONF_OBERFLAECHE = "oberflaeche"

# Ladestation (eigener Eintrag ohne Gerät)
CONF_STATION = "ladestation"
CONF_STECKDOSE = "steckdose"
CONF_GERAETE = "geraete"
CONF_MODUS = "modus"
CONF_AKKUSCHUTZ = "akkuschutz"
CONF_OHNE = "ohne_schutz"
HALTEN, SCHONEN = "halten", "schonen"
GRENZEN = {HALTEN: (85, 90), SCHONEN: (40, 80)}  # Strom an bei, Strom aus bei (%)

WLAN, USB = "wlan", "usb"
DETAILS_VORGABE = 10

M5, SX, GAT = "m5", "sx", "gat"
GERAET = {M5: "ThinkNode M5", SX: "LoRa V4 Kit (SX1262)", GAT: "GAT562 30S"}
KURZ = {M5: "M5", SX: "SX", GAT: "GAT"}
REPO = {M5: "Kirakodo/ThinkKiraM5", SX: "Kirakodo/ThinkKiraSX", GAT: "Kirakodo/ThinkKiraGAT"}

# USB-Kennung des GAT (Adafruit nRF52840): mit 0x8000 läuft die Firmware, ohne steht es im Update-Modus
USB_VID = 0x239A
USB_FIRMWARE, USB_UPDATE = {0x8029, 0x802A}, {0x0029, 0x002A}

API_PORT = 4403

PLATFORMS = [
    Platform.BINARY_SENSOR,
    Platform.BUTTON,
    Platform.DEVICE_TRACKER,
    Platform.EVENT,
    Platform.NOTIFY,
    Platform.SELECT,
    Platform.SENSOR,
    Platform.SWITCH,
    Platform.UPDATE,
]
STATION_PLATFORMS = [Platform.SELECT, Platform.SENSOR, Platform.SWITCH]
