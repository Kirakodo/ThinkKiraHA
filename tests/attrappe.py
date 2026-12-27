"""Nachgebaute Geräte: M5/SX als Webseite + Port 4403 auf einer eigenen Adresse, GAT an einem Pseudo-Terminal."""

from __future__ import annotations

import asyncio
import contextlib
import hashlib
import os
import pty
import select
import struct
import termios
import threading
import time
import tty

from aiohttp import web

from custom_components.thinkkira import nrf_dfu, proto
from custom_components.thinkkira.proto import Nachricht, feld, feld32, rahmen, rahmen_lesen


def _f32(nr: int, w: float) -> bytes:
    return proto.varint(nr << 3 | 5) + struct.pack("<f", w)


class Mesh:
    """Was alle Geräte gemeinsam haben: Einstellungen, Befehle, Antworten."""

    def __init__(self, modell: str, name: str, nummer: int, version: str) -> None:
        self.modell, self.name, self.nummer, self.version = modell, name, nummer, version
        self.chip = hashlib.md5(name.encode()).digest()
        self.befehle: list[str] = []
        self.admin: list[Nachricht] = []
        self.texte: list[tuple[int, int, str]] = []  # Empfänger, Kanal, Text
        self.modus, self.sprache, self.profil = "meshtastic", "de", 1
        self.live = ["0", "60", "Test", "https://example.org/live?k=geheim"]
        self.led, self.ortung, self.gps, self.mqtt, self.kanal_mqtt = "1", "0", True, False, True
        self.lat, self.lon = 525200000, 134050000
        self.kira = {"radio": "meshtastic", "lang": "de", "lightoff": "1", "beep": "1", "soskey": "1", "leds": "1", "profile": "1"}
        self.neueste = version
        self.stumm: set[str] = set()  # diese Befehle einmal nicht beantworten
        self.abfragen = 0
        self.akku = 82  # 101: am Strom

    def config(self, nummer: int) -> list[bytes]:
        self.abfragen += 1
        out = [feld(3, feld(1, self.nummer) + feld(12, self.chip) + feld(15, 14))]
        ich = feld(1, self.nummer) + feld(2, feld(2, self.name.encode()) + feld(3, self.name[:4].encode()))
        ort = feld(3, feld32_s(1, self.lat) + feld32_s(2, self.lon) + feld(3, 34))
        ich += ort + feld(6, feld(1, self.akku) + _f32(2, 4.02) + _f32(3, 6.4) + _f32(4, 0.8) + feld(5, 7200))
        out.append(feld(4, ich))
        if nummer != proto.NUR_EINSTELLUNGEN:
            out.append(feld(4, feld(1, 0x1A2B3C4D) + feld(2, feld(2, b"Zelt am See") + feld(3, b"ZELT"))))
        if nummer != proto.NUR_KNOTEN:
            out.append(feld(10, feld(1, 0) + feld(2, feld(3, b"") + (feld(5, 1) if self.kanal_mqtt else b"")) + feld(3, 1)))
            out.append(feld(5, feld(2, feld(1, 900) + feld(5, 120) + feld(13, int(self.gps)))))
            out.append(feld(9, feld(1, feld(1, int(self.mqtt)) + feld(2, b"mqtt.example.org") + feld(4, b"geheim"))))
        return [*out, feld(7, nummer)]

    def rein(self, roh: bytes) -> list[bytes]:
        x = Nachricht(roh)
        if 3 in x:
            return self.config(x.zahl(3))
        if 1 not in x:
            return []
        p = x.in_(1)
        d = p.in_(4)
        if d.zahl(1) == proto.TEXT:
            self.texte.append((p.zahl(2), p.zahl(3), d.daten(2).decode()))
        elif d.zahl(1) == proto.ADMIN:
            a = d.in_(2)
            self.admin.append(a)
            if 34 in a:
                self.gps = a.in_(34).in_(2).zahl(13) == 1
            if 35 in a:
                self.mqtt = a.in_(35).in_(1).zahl(1) == 1
        elif d.zahl(1) == proto.THINKKIRA:
            t = d.daten(2).decode()
            self.befehle.append(t)
            if t in self.stumm:
                self.stumm.discard(t)
                return []
            return [self.zeile(z) for z in self.antwort(t)]
        return []

    def zeile(self, text: str) -> bytes:
        return feld(2, feld32(1, self.nummer) + feld32(2, self.nummer) + feld(4, feld(1, proto.THINKKIRA) + feld(2, text.encode())))

    def text_von(self, von: int, text: str) -> bytes:
        return feld(2, feld32(1, von) + feld32(2, proto.AN_ALLE) + feld(4, feld(1, proto.TEXT) + feld(2, text.encode())))

    def antwort(self, t: str) -> list[str]:
        was, _, rest = t.partition("|")
        gat = self.modell == "gat"
        if was == "get":
            m = [f"m|{self.kira['radio'] if gat else self.modus}|{self.version}"]
            return m if gat else [*m, "W|1|1|192.168.1.50", f"E|{self.profil}|82|0|0|12", "B|Einschalten|7200|124|0|0"]
        if was == "find":
            return [f"F|{rest}"]
        if was == "live":
            if rest == "pos":
                return ["lv|" + "|".join([*self.live[:2], "", *self.live[2:]]), f"LP|{self.lat}|{self.lon}|1|9|1735000000|82"]
            if rest:
                self.live = rest.split("|", 3)
            return ["lv|" + "|".join([*self.live[:2], "ok", *self.live[2:]])]
        if gat:
            if was == "pos":
                return [f"P|{self.lat}|{self.lon}|1|7|1735000000"]
            if was == "kget":
                return [f"k|{k}={v}" for k, v in self.kira.items()] + [f"k|end|{self.version}"]
            if was == "kset":
                k, _, v = rest.partition("=")
                self.kira[k] = v
                return [f"k|ok|{k}"]
            return ["err|unbekannter Befehl"]
        if was == "pos" and self.modell == "m5":
            return [f"P|{self.lat}|{self.lon}|1|9|1735000000"]
        if was == "stats":
            return ["s|812|9|120|44|0|0", "h|1a2b3c4d|-90|7.5|130", "h|1a2b3c4e|-99|2.5|900", "s|end"]
        if was == "mqtt":
            return [f"mq|511|{int(self.mqtt)}"]
        if was == "led":
            self.led = rest.split("|")[0] if rest else self.led
            return [f"LD|{self.led}|7|1"]
        if was == "lang":
            self.sprache = rest or self.sprache
            return [f"lg|{self.sprache}"]
        if was == "wifiloc":
            self.ortung = rest or self.ortung
            return [f"WL|{self.ortung}|aus"]
        if was == "mode":
            self.modus = rest
            return [f"m|{self.modus}|{self.version}"]
        if was == "prof" and self.modell == "m5":
            self.profil = int(rest)
            return [f"m|{self.modus}|{self.version}", f"E|{self.profil}|82|0|0|12"]
        if was == "upd":
            if rest == "go" and self.neueste != self.version:
                alt, self.version = self.version, self.neueste
                return [f"u|start|{alt}|{self.neueste}|"]
            return [f"u|none|{self.version}|{self.neueste}|"]
        return ["err|unbekannter Befehl"]


def feld32_s(nr: int, w: int) -> bytes:
    return feld32(nr, w)


class WlanGeraet(Mesh):
    """M5 oder SX. Wie das echte Gerät nimmt es nur eine Verbindung an: Eine neue wirft die alte raus."""

    def __init__(self, modell: str, name: str, nummer: int, version: str, ip: str) -> None:
        super().__init__(modell, name, nummer, version)
        self.ip, self.verbindungen, self._w = ip, 0, None
        self.start = time.monotonic() - 7200

    async def __aenter__(self) -> WlanGeraet:
        app = web.Application()
        app.router.add_get("/json/report", self._report)
        self._runner = web.AppRunner(app, access_log=None, shutdown_timeout=0.1)
        await self._runner.setup()
        await web.TCPSite(self._runner, self.ip, 80).start()
        self._server = await asyncio.start_server(self._verbunden, self.ip, 4403)
        return self

    async def __aexit__(self, *_a: object) -> None:
        self._server.close()
        if self._w:
            self._w.close()
        await self._runner.cleanup()

    async def _report(self, _r: web.Request) -> web.Response:
        return web.json_response({
            "data": {
                "airtime": {"channel_utilization": 6.4, "utilization_tx": 0.8, "seconds_since_boot": int(time.monotonic() - self.start)},
                "device": {"reboot_counter": 21},
                "memory": {"heap_free": 126976, "heap_total": 300000},
                "power": {"battery_percent": 82, "battery_voltage_mv": 4020, "has_battery": "true", "has_usb": "false", "is_charging": "false"},
                "radio": {"frequency": 869.525, "lora_channel": 1},
                "thinkkira": {"kurz": self.name[:4], "modell": self.modell, "name": self.name, "version": self.version},
                "wifi": {"ip": self.ip, "rssi": -58},
            },
            "status": "ok",
        })

    async def _verbunden(self, r: asyncio.StreamReader, w: asyncio.StreamWriter) -> None:
        self.verbindungen += 1
        if self._w:
            self._w.close()
        self._w, buf = w, bytearray()
        with contextlib.suppress(OSError):
            while data := await r.read(4096):
                buf += data
                for f in rahmen_lesen(buf):
                    for a in self.rein(f):
                        w.write(rahmen(a))
        w.close()


class UsbGat(Mesh):
    """GAT an einem Pseudo-Terminal. Mit 1200 Baud geht es in den Update-Modus und prüft dort jedes Paket."""

    def __init__(self, name: str = "GAT Küche", version: str = "0.9.18") -> None:
        super().__init__("gat", name, 0x3344AABB, version)
        self.boot, self.da, self.empfangen, self.seriennr = False, True, b"", "ABC123"
        self.aus, self.faeden = False, []
        self.neu()

    def _los(self, was, *args) -> None:
        f = threading.Thread(target=was, args=args, daemon=True)
        self.faeden.append(f)
        f.start()

    def _lies(self, m: int) -> bytes:
        while not self.aus and m == self.m:
            if select.select([m], [], [], 0.05)[0]:
                return os.read(m, 4096)
        raise OSError("weg")

    def schluss(self) -> None:
        self.aus = True
        for f in self.faeden:
            f.join(3)

    def neu(self) -> None:
        self.m, self.s = pty.openpty()
        tty.setraw(self.m)
        tty.setraw(self.s)
        self.port = os.ttyname(self.s)
        a = termios.tcgetattr(self.s)
        a[4] = a[5] = termios.B9600
        termios.tcsetattr(self.s, termios.TCSANOW, a)
        self._los(self._boot if self.boot else self._mesh, self.m, self.s)

    def neustart(self, boot: bool) -> None:
        self.da = False
        alt = self.m, self.s
        time.sleep(0.3)
        self.boot = boot
        self.neu()
        self.da = True
        for f in alt:
            os.close(f)

    def ports(self) -> list[dict]:
        return [{"port": self.port, "seriennr": self.seriennr, "update": self.boot}] if self.da else []

    def senden(self, b: bytes) -> None:
        os.write(self.m, rahmen(b))

    def _mesh(self, m: int, s: int) -> None:
        self._los(self._tippen, s)
        buf = bytearray()
        with contextlib.suppress(OSError):
            while True:
                buf += self._lies(m)
                for f in rahmen_lesen(buf):
                    for a in self.rein(f):
                        os.write(m, rahmen(a))

    def _tippen(self, s: int) -> None:
        with contextlib.suppress(OSError, termios.error):
            while termios.tcgetattr(s)[4] != termios.B1200:
                if self.aus or s != self.s:
                    return
                time.sleep(0.02)
            time.sleep(0.25)
            self.neustart(True)

    def _boot(self, m: int, _s: int) -> None:
        buf, erwartet, bild = bytearray(), 1, b""
        with contextlib.suppress(OSError):
            while True:
                buf += self._lies(m)
                while (a := buf.find(b"\xc0")) >= 0 and (e := buf.find(b"\xc0", a + 1)) >= 0:
                    if e == a + 1:
                        del buf[:e]
                        continue
                    p = bytes(buf[a + 1 : e]).replace(b"\xdb\xdc", b"\xc0").replace(b"\xdb\xdd", b"\xdb")
                    del buf[: e + 1]
                    if nrf_dfu.crc16(p[:-2]) != int.from_bytes(p[-2:], "little"):
                        continue
                    nr, daten = p[0] & 7, p[4:-2]
                    if nr == erwartet:
                        erwartet = (erwartet + 1) % 8
                        art = int.from_bytes(daten[:4], "little")
                        if art == 4:
                            bild += daten[4:]
                        elif art == 5:
                            self.empfangen, self.version = bild, "0.9.19"
                    k = erwartet << 3
                    os.write(m, b"\xc0" + bytes([k, 0, 0, (-k) & 255]) + b"\xc0")
                    if self.empfangen:
                        time.sleep(0.2)
                        return self.neustart(False)
