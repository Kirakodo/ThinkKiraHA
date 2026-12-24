"""Leitungen zu den Geräten: WLAN (Port 4403) und USB, dazu USB über die Jarvis-Integration.

Eine Leitung je Gerät, mehrere Mithörer: Home Assistant selbst und jedes offene Fenster der ThinkKira-Oberfläche bekommen
alle Pakete. M5 und SX nehmen im WLAN nur eine Verbindung an, deshalb bleibt die Leitung nur offen, solange sie jemand braucht.
"""

from __future__ import annotations

import asyncio
from collections import deque
import contextlib
import logging
import re
import time
from typing import Any

from homeassistant.core import HomeAssistant

from .const import API_PORT
from .proto import rahmen, rahmen_lesen, trennen

_LOGGER = logging.getLogger(__name__)
BRUECKE = "thinkkira_bruecke"  # hass.data: die ThinkKira-Brücke, solange ThinkKira zuständig ist (bruecke.py)
_WECKEN = b"\xc3" * 32


class LeitungFehler(Exception):
    """Verbindung nicht möglich. schluessel: Text in translations (exceptions)."""

    def __init__(self, schluessel: str, technisch: str = "") -> None:
        super().__init__(technisch or schluessel)
        self.schluessel = schluessel


class Mithoerer:
    """Schlange für einen, der mithört."""

    def __init__(self) -> None:
        self.pakete: deque[bytes] = deque(maxlen=5000)
        self.neu = asyncio.Event()
        self.zuletzt = time.monotonic()

    def rein(self, b: bytes) -> None:
        self.pakete.append(b)
        self.neu.set()

    async def warten(self, sek: float) -> bytes | None:
        """Nächstes Paket, None nach Ablauf der Zeit."""
        if not self.pakete:
            self.neu.clear()
            with contextlib.suppress(TimeoutError):
                await asyncio.wait_for(self.neu.wait(), max(0, sek))
        return self.pakete.popleft() if self.pakete else None


class Leitung:
    """Gemeinsamer Teil. Unterklassen: _auf, _schreiben, _zu; empfangene Pakete an _empfangen geben."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.mithoerer: dict[str, Mithoerer] = {}
        self.tot = False
        self.bereit = False  # Einstellungen einmal abgeholt, Antworten kommen an
        self._task: asyncio.Task[None] | None = None

    async def oeffnen(self) -> None:
        raise NotImplementedError

    async def senden(self, b: bytes) -> None:
        raise NotImplementedError

    def dazu(self, name: str) -> Mithoerer:
        return self.mithoerer.setdefault(name, Mithoerer())

    def _empfangen(self, b: bytes) -> None:
        for m in list(self.mithoerer.values()):
            m.rein(b)

    def _verloren(self) -> None:
        self.tot = True
        for m in list(self.mithoerer.values()):
            m.neu.set()

    async def schliessen(self) -> None:
        self._verloren()
        if self._task and self._task is not asyncio.current_task():
            self._task.cancel()
            with contextlib.suppress(asyncio.CancelledError, Exception):
                await self._task


class WlanLeitung(Leitung):
    def __init__(self, hass: HomeAssistant, host: str, port: int = API_PORT) -> None:
        super().__init__(hass)
        self.host, self.port = host, port
        self._w: asyncio.StreamWriter | None = None

    async def oeffnen(self) -> None:
        try:
            r, self._w = await asyncio.wait_for(asyncio.open_connection(self.host, self.port), 8)
            self._w.write(_WECKEN)
            await self._w.drain()
        except (OSError, TimeoutError) as err:
            raise LeitungFehler("nicht_erreichbar", str(err)) from err
        self._task = self.hass.async_create_background_task(self._lesen(r), "thinkkira wlan")

    async def _lesen(self, r: asyncio.StreamReader) -> None:
        buf = bytearray()
        try:
            while data := await r.read(4096):
                buf += data
                for b in rahmen_lesen(buf):
                    self._empfangen(b)
        except OSError as err:
            _LOGGER.debug("WLAN-Leitung %s: %s", self.host, err)
        finally:
            self._verloren()

    async def senden(self, b: bytes) -> None:
        if self.tot or not self._w:
            raise LeitungFehler("verbindung_verloren")
        try:
            self._w.write(rahmen(b))
            await asyncio.wait_for(self._w.drain(), 8)
        except (OSError, TimeoutError) as err:
            self._verloren()
            raise LeitungFehler("verbindung_verloren", str(err)) from err

    async def schliessen(self) -> None:
        if self._w:
            with contextlib.suppress(Exception):
                if not self.tot:
                    self._w.write(rahmen(trennen()))
                    await asyncio.wait_for(self._w.drain(), 2)
                self._w.close()
        await super().schliessen()


class UsbLeitung(Leitung):
    def __init__(self, hass: HomeAssistant, port: str) -> None:
        super().__init__(hass)
        self.port = port
        self._ser: Any = None
        self._schreibt = asyncio.Lock()

    async def oeffnen(self) -> None:
        import serial  # noqa: PLC0415

        def auf() -> Any:
            s = serial.Serial(self.port, 115200, timeout=0.2, write_timeout=5, exclusive=True)
            s.write(_WECKEN)
            return s

        try:
            self._ser = await self.hass.async_add_executor_job(auf)
        except (OSError, serial.SerialException) as err:
            belegt = re.search(r"busy|lock|temporarily", str(err), re.IGNORECASE)
            raise LeitungFehler("usb_belegt" if belegt else "nicht_erreichbar", str(err)) from err
        await asyncio.sleep(0.1)
        self._task = self.hass.async_create_background_task(self._lesen(), "thinkkira usb")

    async def _lesen(self) -> None:
        import serial  # noqa: PLC0415

        buf = bytearray()
        try:
            while not self.tot:
                if data := await self.hass.async_add_executor_job(lambda: self._ser.read(self._ser.in_waiting or 1)):
                    buf += data
                    for b in rahmen_lesen(buf):
                        self._empfangen(b)
        except (OSError, TypeError, serial.SerialException) as err:
            _LOGGER.debug("USB-Leitung %s: %s", self.port, err)
        finally:
            self._verloren()

    async def senden(self, b: bytes) -> None:
        import serial  # noqa: PLC0415

        if self.tot:
            raise LeitungFehler("verbindung_verloren")
        try:
            async with self._schreibt:
                await self.hass.async_add_executor_job(self._ser.write, rahmen(b))
        except (OSError, serial.SerialException) as err:
            self._verloren()
            raise LeitungFehler("verbindung_verloren", str(err)) from err

    async def schliessen(self) -> None:
        self._verloren()
        if self._task:  # das laufende read() endet von selbst (0,2 s), erst dann schließen
            with contextlib.suppress(Exception):
                await asyncio.wait_for(asyncio.shield(self._task), 2)
        await super().schliessen()
        if self._ser:
            with contextlib.suppress(Exception):
                await self.hass.async_add_executor_job(self._ser.close)


class JarvisLeitung(Leitung):
    """USB über die Jarvis-Integration (bis 1.5.0): Sie hält den Anschluss für ihre eigene Brücke offen, wir hören dort mit."""

    NAME = "ha-thinkkira"

    def __init__(self, hass: HomeAssistant, bruecke: Any, port: str) -> None:
        super().__init__(hass)
        self.bruecke, self.port = bruecke, port
        self._ln: Any = None

    async def oeffnen(self) -> None:
        try:
            _key, self._ln = await self.bruecke._link({"verbindung": "usb", "port": self.port})  # noqa: SLF001
            self._ln.kunde(self.NAME)
        except Exception as err:  # Jarvis hat eigene Fehlerklassen
            raise LeitungFehler("nicht_erreichbar", str(err)) from err
        self._task = self.hass.async_create_background_task(self._lesen(), "thinkkira jarvis")

    async def _lesen(self) -> None:
        try:
            while not self.tot and not self._ln.dead:
                ich = self._ln.kunde(self.NAME)  # meldet uns zugleich als aktiv, sonst schließt Jarvis nach 45 s
                while ich["q"]:
                    self._empfangen(ich["q"].popleft())
                ich["ev"].clear()
                with contextlib.suppress(TimeoutError):
                    await asyncio.wait_for(ich["ev"].wait(), 15)
        finally:
            self._verloren()

    async def senden(self, b: bytes) -> None:
        if self.tot or self._ln.dead:
            raise LeitungFehler("verbindung_verloren")
        try:
            await self._ln.send(b)
        except Exception as err:  # Jarvis hat eigene Fehlerklassen
            self._verloren()
            raise LeitungFehler("verbindung_verloren", str(err)) from err

    async def schliessen(self) -> None:
        await super().schliessen()
        if self._ln:
            self._ln.kunden.pop(self.NAME, None)


def jarvis_alle(hass: HomeAssistant) -> list[Any]:
    """Brücken der geladenen Jarvis-Integration. Leer: kein Jarvis, oder dort ist die Brücke abgeschaltet."""
    d = hass.data.get("jarvis")
    return [b for b in d.values() if b is not None] if isinstance(d, dict) else []


def jarvis_bruecke(hass: HomeAssistant) -> Any | None:
    """Jarvis, wenn es den USB-Anschluss gerade hält und teilen kann (ab 1.5.0). None: ThinkKira öffnet ihn selbst."""
    if getattr(hass.data.get(BRUECKE), "aktiv", False):
        return None
    for b in jarvis_alle(hass):
        if all(hasattr(b, n) for n in ("_link", "usb_sperren", "usb_key", "belegt")) and getattr(b, "thinkkira", None):
            return b
    return None
