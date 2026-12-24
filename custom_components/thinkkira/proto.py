"""Meshtastic-Pakete lesen und bauen, ohne Protobuf-Bibliothek.

Die Bibliothek „protobuf“ kennt jede Nachricht nur einmal je Programm. Eine zweite Integration mit denselben Nachrichten
(z. B. die offizielle Meshtastic-Integration) würde sonst mit dieser hier zusammenstoßen. Gebraucht werden nur wenige Felder.
"""

from __future__ import annotations

import secrets
import struct

TEXT, POSITION, NODEINFO, ADMIN, TELEMETRIE, THINKKIRA = 1, 3, 4, 6, 67, 287
AN_ALLE = 0xFFFFFFFF
NUR_EINSTELLUNGEN, NUR_KNOTEN = 69420, 69421  # feste Nummern in der Firmware (SPECIAL_NONCE_…)
MAX_RAHMEN = 512
MAX_NUTZLAST = 233


def varint(n: int) -> bytes:
    n &= 0xFFFFFFFFFFFFFFFF
    out = bytearray()
    while n > 127:
        out.append(n & 127 | 128)
        n >>= 7
    out.append(n)
    return bytes(out)


def feld(nr: int, wert: int | bytes) -> bytes:
    """Ein Feld: Zahlen als Varint, bytes mit Länge."""
    if isinstance(wert, int):
        return varint(nr << 3) + varint(wert)
    return varint(nr << 3 | 2) + varint(len(wert)) + wert


def feld32(nr: int, wert: int) -> bytes:
    return varint(nr << 3 | 5) + (wert & 0xFFFFFFFF).to_bytes(4, "little")


class Nachricht:
    """Zerlegte Nachricht: {Feldnummer: [Werte]}. Kommt ein Feld mehrfach vor, gilt wie bei Protobuf das letzte."""

    def __init__(self, roh: bytes) -> None:
        self.roh = roh
        self.felder: dict[int, list[int | bytes]] = {}
        i = 0

        def zahl() -> int:
            nonlocal i
            w = s = 0
            while True:
                c = roh[i]
                i += 1
                w |= (c & 127) << s
                if c < 128 or s > 63:
                    return w
                s += 7

        try:
            while i < len(roh):
                kopf = zahl()
                art = kopf & 7
                if art == 0:
                    w: int | bytes = zahl()
                elif art in (1, 5):
                    n = 8 if art == 1 else 4
                    if i + n > len(roh):
                        break
                    w, i = int.from_bytes(roh[i : i + n], "little"), i + n
                elif art == 2:
                    n = zahl()
                    if i + n > len(roh):
                        break
                    w, i = roh[i : i + n], i + n
                else:
                    break
                self.felder.setdefault(kopf >> 3, []).append(w)
        except IndexError:
            pass

    def __contains__(self, nr: int) -> bool:
        return nr in self.felder

    def zahl(self, nr: int, vorgabe: int = 0) -> int:
        w = self.felder.get(nr, [vorgabe])[-1]
        return w if isinstance(w, int) else vorgabe

    def i32(self, nr: int) -> int:
        """Zahl mit Vorzeichen (int32, sfixed32)."""
        w = self.zahl(nr) & 0xFFFFFFFF
        return w - 0x100000000 if w & 0x80000000 else w

    def komma(self, nr: int) -> float:
        return struct.unpack("<f", (self.zahl(nr) & 0xFFFFFFFF).to_bytes(4, "little"))[0]

    def daten(self, nr: int) -> bytes:
        w = self.felder.get(nr, [b""])[-1]
        return w if isinstance(w, bytes) else b""

    def text(self, nr: int, laenge: int = 60) -> str:
        return self.daten(nr).decode("utf-8", "replace").strip()[:laenge]

    def in_(self, nr: int) -> Nachricht:
        return Nachricht(self.daten(nr))


def paket(an: int, port: int, nutzlast: bytes, kanal: int = 0, bestaetigen: bool = False) -> bytes:
    """ToRadio mit einem Paket."""
    daten = feld(1, port) + feld(2, nutzlast)
    p = feld32(2, an) + (feld(3, kanal) if kanal else b"") + feld(4, daten) + feld32(6, secrets.randbits(31) or 1)
    return feld(1, p + (feld(10, 1) if bestaetigen else b""))


def befehl(ich: int, text: str) -> bytes:
    """ThinkKira-Befehl ans Gerät selbst."""
    return paket(ich, THINKKIRA, text.encode())


def verwalten(ich: int, admin: bytes) -> bytes:
    """AdminMessage ans Gerät selbst."""
    return paket(ich, ADMIN, admin)


def abfragen(nummer: int) -> bytes:
    return feld(3, nummer)


def trennen() -> bytes:
    return feld(4, 1)


def rahmen(b: bytes) -> bytes:
    return bytes([0x94, 0xC3, len(b) >> 8, len(b) & 0xFF]) + b


def rahmen_lesen(buf: bytearray) -> list[bytes]:
    """Vollständige Rahmen (0x94 0xC3 Länge Daten) aus dem Datenstrom schneiden, der Rest bleibt im Puffer."""
    out: list[bytes] = []
    while buf:
        i = buf.find(b"\x94\xc3")
        if i < 0:
            del buf[: len(buf) - (1 if buf[-1:] == b"\x94" else 0)]
            break
        if i:
            del buf[:i]
        if len(buf) < 4:
            break
        n = (buf[2] << 8) | buf[3]
        if n > MAX_RAHMEN:
            del buf[:2]
            continue
        if len(buf) < 4 + n:
            break
        out.append(bytes(buf[4 : 4 + n]))
        del buf[: 4 + n]
    return out


def chip_nummer(b: bytes) -> str:
    """Feste Kennung des Geräts. Name, Adresse und Knotennummer können sich ändern oder doppelt vorkommen."""
    return b.hex() if len(b) == 16 and len(set(b)) > 1 else ""


def knoten_id(nummer: int) -> str:
    return f"!{nummer & 0xFFFFFFFF:08x}"
