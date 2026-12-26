"""Werkzeuge der Firmware (Konfigurator, Designer, Karte …) aus den neuesten Releases nach custom_components/thinkkira/werkzeuge holen.

Die Integration liefert sie mit aus, damit sie in Home Assistant keinen Programmcode aus dem Internet lädt.
"""

from io import BytesIO
import json
from pathlib import Path
import re
import shutil
from urllib.request import urlopen
from zipfile import ZipFile

ORDNER = Path(__file__).parent.parent / "custom_components/thinkkira/werkzeuge"
ZIP = {"m5": ("ThinkKiraM5", "thinkkira-web.zip"), "sx": ("ThinkKiraSX", "thinkkira-sx-web.zip"), "gat": ("ThinkKiraGAT", "thinkkira-gat-web.zip")}


def laden(url: str) -> bytes:
    with urlopen(url, timeout=60) as r:
        return r.read()


dateien = {}
for modell, (repo, name) in ZIP.items():
    basis = f"https://github.com/Kirakodo/{repo}/releases/latest/download/"
    for f in (z := ZipFile(BytesIO(laden(basis + name)))).namelist():
        if Path(f).parent.name == "dist" and re.search(r"-(config|designer|map|loader)\.(js|css)$", f):
            dateien[f"{modell}/{Path(f).name}"] = z.read(f)
    print(modell, json.loads(laden(basis + "manifest.json"))["version"])  # noqa: T201
shutil.rmtree(ORDNER, ignore_errors=True)
for pfad, inhalt in dateien.items():
    (ORDNER / pfad).parent.mkdir(parents=True, exist_ok=True)
    (ORDNER / pfad).write_bytes(inhalt)
