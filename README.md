<p align="center"><img src="docs/bilder/banner.png" alt="ThinkKira für Home Assistant" width="100%"></p>

<p align="center"><b>Deutsch</b> · <a href="#english">English</a></p>

<p align="center"><b>Deine ThinkKira-Geräte (M5, SX, GAT) in Home Assistant ansehen und steuern.</b></p>

<p align="center">
<a href="#installation">Installation</a> ·
<a href="#geräte-hinzufügen">Geräte hinzufügen</a> ·
<a href="#oberfläche">Oberfläche</a> ·
<a href="#was-geht">Was geht</a> ·
<a href="#gat-in-der-app">GAT in der App</a> ·
<a href="#jarvis">Jarvis</a> ·
<a href="#nachrichten">Nachrichten</a> ·
<a href="#gut-zu-wissen">Gut zu wissen</a> ·
<a href="#entfernen">Entfernen</a> ·
<a href="#changelog">Changelog</a>
</p>

<p align="center">
<img src="docs/bilder/geraete.png" alt="Alle ThinkKira-Geräte in Home Assistant" width="49%">
<img src="docs/bilder/geraet.png" alt="Ein M5 mit Werten und Schaltern" width="49%">
</p>

## Installation

Du brauchst Home Assistant ab 2026.11. Der Marketplace (früher HACS) ist dort schon eingebaut.

1. Im Marketplace nach **ThinkKira** suchen. Nicht zu finden? Dann **Über einen GitHub-Link hinzufügen**, `https://github.com/Kirakodo/ThinkKiraHA` eintragen, Typ **Integration**, **Hinzufügen**.
2. **ThinkKira** öffnen und **Herunterladen**.
3. Home Assistant neu starten. Erst danach zeigt es auch das Logo.

## Geräte hinzufügen

M5 und SX im WLAN erscheinen unter **Einstellungen → Geräte & Dienste → Entdeckt** mit ihrem eigenen Namen.
Dort auf **Hinzufügen** klicken. Ein GAT am USB-Anschluss von Home Assistant wird genauso angeboten.

Fehlt ein Gerät: **Integration hinzufügen → ThinkKira**, dann im WLAN suchen, den USB-Anschluss wählen oder die Adresse eintippen.

## Oberfläche

Nach dem Hinzufügen steht **ThinkKira** links im Menü von Home Assistant. Dort ist das ganze [ThinkKira-Programm](https://github.com/Kirakodo/ThinkKira) für alle eingerichteten Geräte: Karte, Einstellungen, Konsole, Designer und Firmware. Unter **Gerät** → **Alle Geräte** änderst du eine Einstellung für alle Geräte zusammen.

<p align="center"><img src="docs/bilder/oberflaeche.png" alt="ThinkKira-Oberfläche in Home Assistant" width="80%"></p>

- Nur Administratoren sehen den Menüpunkt. Koppeln ist nicht nötig.
- Von einer Geräteseite kommst du über **Besuchen** direkt dorthin.
- Nicht dabei sind MQTT für das GAT, „Ohne Internet“ und neue Geräte ohne ThinkKira aufspielen.

## Was geht

Angezeigt wird nur, was die Firmware des Geräts kann.

| | M5 (WLAN) | SX (WLAN) | GAT (USB) |
| --- | :---: | :---: | :---: |
| Akku, Mesh-Geräte, Kanalauslastung, Standort | ✓ | ✓ | ✓ |
| Lädt | ✓ | ✓ | ✓ |
| WLAN-Signal, Paketzähler | ✓ | ✓ | – |
| Gerät suchen, neu starten | ✓ | ✓ | ✓ |
| Live-Standort, GPS | ✓ | ✓ | ✓ |
| MQTT ein und aus | ✓ | ✓ | – |
| Energieprofil | ✓ | – | ✓ |
| Nachricht senden | ✓ | ✓ | ✓ |
| Nachrichten empfangen | – | – | ✓ |
| Firmware aktualisieren | ✓ | ✓ | ✓ |

## GAT in der App

Ein GAT am USB-Anschluss von Home Assistant erscheint auch im [ThinkKira-Programm](https://github.com/Kirakodo/ThinkKira) am PC und in der Android-App, wenn sie im selben WLAN sind. Einmal koppeln:

1. **Einstellungen → Geräte & Dienste → ThinkKira**, beim GAT auf das Zahnrad → **ThinkKira-Programm oder App koppeln**. Dort steht der Code.
2. Im Programm oder in der App: **Start → Nochmal suchen**, dann **Home Assistant** antippen.
3. Code eintippen → **Koppeln**.

Programm, App und Home Assistant benutzen das GAT gleichzeitig. Das Firmware-Update geht von überall über das Kabel. Home Assistant benutzt dafür Port 8287, nur im Heimnetz und nur, solange ein Code gilt oder ein Programm gekoppelt ist.

## Jarvis

ThinkKira ist für M5, SX und GAT zuständig und gibt sie an [Jarvis](https://github.com/Kirakodo/Jarvis_AMP) weiter, wenn beide installiert sind. Jarvis braucht dafür die Integration ab Version 1.6.0. Programme und Apps, die schon mit Jarvis gekoppelt sind, laufen ohne neuen Code weiter.

Mit Jarvis 1.5.0 bleibt alles wie bisher: Jarvis hält den USB-Anschluss, ThinkKira benutzt ihn mit. Ältere Versionen können ihn nicht teilen.

## Nachrichten

An alle: die Entität **Nachricht an alle** benutzen. An ein bestimmtes Gerät oder einen anderen Kanal:

```yaml
action: thinkkira.send_message
data:
  device_id: DEIN_GERÄT
  message: Bin gleich da
  to: "!1a2b3c4d"
```

## Gut zu wissen

- M5 und SX erlauben nur eine Verbindung gleichzeitig. Die Integration verbindet sich deshalb nur kurz. Empfangene Nachrichten zeigt sie dort nicht, sie würden sonst in der App fehlen.
- Energieprofile, die das WLAN abschalten, bietet sie nicht an. Das Gerät wäre danach nicht mehr erreichbar.
- Bei einem Update, das den Speicher löscht, wird nicht automatisch installiert. Dafür das [ThinkKira-Programm](https://github.com/Kirakodo/ThinkKira) benutzen.

- Home Assistant lädt keinen Programmcode nach. Aus dem Internet kommen nur Firmware und Karten aus den GitHub-Releases von ThinkKira und die Kartenbilder von OpenStreetMap, dazu Wetter und Live-Standort, wenn du sie am Gerät einrichtest.
- Beim Löschen des letzten Geräts entfernt ThinkKira den Menüpunkt und alle eigenen Daten, auch die Kopplungen.
- Das Firmware-Update des GAT über das Kabel ist mit nachgebauten Geräten getestet, noch nicht mit einem echten. Fehler bitte als [Issue](https://github.com/Kirakodo/ThinkKiraHA/issues) melden.

## Entfernen

1. **Einstellungen → Geräte & Dienste → ThinkKira**, bei jedem Gerät ⋮ → **Löschen**.
2. Im Marketplace **ThinkKira** öffnen, ⋮ → **Entfernen**, dann Home Assistant neu starten.

## English

**View and control your ThinkKira devices (M5, SX, GAT) in Home Assistant.** ThinkKira is firmware for Meshtastic radios: Elecrow ThinkNode M5, LoRa V4 Kit (SX) and GAT. M5 and SX connect over Wi-Fi, the GAT over USB. Everything stays local, no cloud account is needed.

### Installation

You need Home Assistant 2026.11 or newer.

1. Open the Marketplace (formerly HACS) and search for **ThinkKira**. Not listed? Add `https://github.com/Kirakodo/ThinkKiraHA` by GitHub link, type **Integration**.
2. Open **ThinkKira**, select **Download** and restart Home Assistant.
3. Your devices show up under **Settings → Devices & services → Discovered**. Select **Add**. If one is missing: **Add integration → ThinkKira**, then search the Wi-Fi, choose the USB port or enter the address.

### What it does

- **Sensors:** battery, mesh nodes, channel utilization, airtime, Wi-Fi signal, packet counters, uptime, location
- **Controls:** find device, restart, GPS, live location, MQTT, power profile, sounds and LEDs. Only what the firmware of the device supports is shown.
- **Messages:** send to everyone or to one node (`thinkkira.send_message`). The GAT also shows received messages.
- **Firmware updates** over Wi-Fi (M5, SX) or USB (GAT)
- **ThinkKira in the sidebar** (administrators only): map, settings, console, designer and firmware for every device
- **GAT in the ThinkKira app:** pair the app or PC program once with a code from the gear icon of the GAT. Port 8287 is only open in the home network, and only while a code is valid or a program is paired.

### Good to know

- M5 and SX accept only one connection at a time, so the integration connects briefly. It does not show messages received by them, because they would then be missing in the app.
- No program code is loaded from the internet. Firmware and maps come from the ThinkKira GitHub releases, map tiles from OpenStreetMap.
- The bundled interface (`ui`, `werkzeuge`) is built from [ThinkKira](https://github.com/Kirakodo/ThinkKira), [ThinkKiraM5](https://github.com/Kirakodo/ThinkKiraM5), [ThinkKiraSX](https://github.com/Kirakodo/ThinkKiraSX) and [ThinkKiraGAT](https://github.com/Kirakodo/ThinkKiraGAT), all GPL-3.0.
- The GAT firmware update over USB has been tested with simulated devices only so far.
- To remove it, delete all ThinkKira devices under **Devices & services**, then remove ThinkKira in the Marketplace and restart. Its own data is deleted with the last device.

## Changelog

### 1.0.1

- GAT: **Lädt** zeigt, ob es am Strom hängt / GAT: **Charging** shows whether it is on power

### 1.0.0

- Kein Zugriff mehr auf interne Dateien von Home Assistant / No more access to internal files of Home Assistant
- Konfigurator, Designer und Karte liegen der Integration bei und kommen nicht mehr aus dem Internet / Configurator, designer and map are bundled instead of loaded from the internet
- Port 8287 ist nur offen, solange ein Code gilt oder ein Programm gekoppelt ist / Port 8287 is only open while a code is valid or a program is paired
- Beim Löschen des letzten Geräts bleiben keine Daten zurück / No data is left behind when the last device is deleted
- README auch auf Englisch / English README

### 0.3.2

- Oberfläche: neuer Knopf **Alle Geräte** unter Gerät. Eine Einstellung (z. B. die Live-Adresse) einmal ändern und an alle Geräte senden, die sie haben

### 0.3.1

- Oberfläche: Auf der Karte erschien beim SX „unbekannter Befehl“, das ist behoben

### 0.3.0

- GAT am USB auch im ThinkKira-Programm und in der App, ohne Jarvis: koppeln mit Code, Firmware-Update über das Kabel
- ThinkKira ist für M5, SX und GAT zuständig und gibt sie an Jarvis weiter, bestehende Kopplungen bleiben

### 0.2.0

- ThinkKira-Oberfläche im Menü von Home Assistant: Karte, Einstellungen, Konsole, Designer und Firmware für jedes Gerät
- Link von jeder Geräteseite zur Oberfläche

### 0.1.0

- Geräte finden und hinzufügen: M5 und SX im WLAN, GAT am USB-Anschluss
- Werte, Schalter, Standort, Nachrichten und Firmware-Updates

### 0.0.1

- Grundversion mit Logo und Banner

## Lizenz

[GPL-3.0](LICENSE). Die Oberfläche (`ui`, `werkzeuge`) ist aus [ThinkKira](https://github.com/Kirakodo/ThinkKira) und den Firmware-Repos gebaut, der Quellcode steht dort. Firmware: [M5](https://github.com/Kirakodo/ThinkKiraM5) · [SX](https://github.com/Kirakodo/ThinkKiraSX) · [GAT](https://github.com/Kirakodo/ThinkKiraGAT)
