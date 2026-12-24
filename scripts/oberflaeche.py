"""Fertige ThinkKira-Oberfläche aus dem Release „oberflaeche“ des Repos ThinkKira nach custom_components/thinkkira/ui holen.

Mit einem Ordner als Angabe wird stattdessen dieser übernommen (eigener Bau, „npm run build“ → dist).
"""

from io import BytesIO
from pathlib import Path
import shutil
import sys
from urllib.request import urlopen
from zipfile import ZipFile

UI = Path(__file__).parent.parent / "custom_components/thinkkira/ui"
URL = "https://github.com/Kirakodo/ThinkKira/releases/download/oberflaeche/thinkkira-oberflaeche.zip"

shutil.rmtree(UI, ignore_errors=True)
if len(sys.argv) > 1:
    shutil.copytree(sys.argv[1], UI)
else:
    with urlopen(URL, timeout=60) as r:
        ZipFile(BytesIO(r.read())).extractall(UI)
if not (UI / "index.html").exists():
    sys.exit("index.html fehlt")
