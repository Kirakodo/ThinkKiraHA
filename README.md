<p align="center"><img src="docs/bilder/banner.png" alt="ThinkKira für Home Assistant" width="100%"></p>

<p align="center"><b>Deine ThinkKira-Geräte (M5, SX, GAT) in Home Assistant ansehen und steuern.</b></p>

<p align="center">
<a href="#testversion">Testversion</a> ·
<a href="#installation">Installation</a> ·
<a href="#geräte-hinzufügen">Geräte hinzufügen</a> ·
<a href="#oberfläche">Oberfläche</a> ·
<a href="#was-geht">Was geht</a> ·
<a href="#gat-in-der-app">GAT in der App</a> ·
<a href="#jarvis">Jarvis</a> ·
<a href="#nachrichten">Nachrichten</a> ·
<a href="#gut-zu-wissen">Gut zu wissen</a> ·
<a href="#changelog">Changelog</a>
</p>

<p align="center">
<img src="docs/bilder/geraete.png" alt="Alle ThinkKira-Geräte in Home Assistant" width="49%">
<img src="docs/bilder/geraet.png" alt="Ein M5 mit Werten und Schaltern" width="49%">
</p>

## Testversion

Diese Integration ist neu. Mit echten Geräten bestätigt: M5, SX und GAT hinzufügen, Werte des GAT, GAT gleichzeitig mit Jarvis.
Alles andere, auch die Übergabe an Jarvis und Updates über das Kabel, ist bisher nur mit nachgebauten Geräten getestet (Home Assistant 2026.12). Fehler bitte als
[Issue](https://github.com/Kirakodo/ThinkKiraHA/issues) melden.

## Installation

Du brauchst Home Assistant ab 2026.11. Der Marketplace (früher HACS) ist dort schon eingebaut.

1. Im Marketplace **Über einen GitHub-Link hinzufügen** öffnen.
2. `https://github.com/Kirakodo/ThinkKiraHA` eintragen, Typ **Integration**, **Hinzufügen**.
3. **ThinkKira** öffnen und **Herunterladen**.
4. Home Assistant neu starten. Erst danach zeigt es auch das Logo.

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

Programm, App und Home Assistant benutzen das GAT gleichzeitig. Das Firmware-Update geht von überall über das Kabel. Home Assistant benutzt dafür Port 8287, nur im Heimnetz.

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

## Changelog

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

[GPL-3.0](LICENSE). Firmware: [M5](https://github.com/Kirakodo/ThinkKiraM5) · [SX](https://github.com/Kirakodo/ThinkKiraSX) · [GAT](https://github.com/Kirakodo/ThinkKiraGAT)
