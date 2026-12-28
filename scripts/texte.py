"""Übersetzungen erzeugen: ein Eintrag = (Deutsch, Englisch). Aufruf: python scripts/texte.py"""

import json
from pathlib import Path

ZIEL = Path(__file__).resolve().parent.parent / "custom_components" / "thinkkira" / "translations"

VERBINDUNG = {
    "nicht_erreichbar": ("Das Gerät ist nicht erreichbar. Ist es an und im selben Netz?", "The device cannot be reached. Is it on and in the same network?"),
    "keine_antwort": ("Das Gerät hat nicht geantwortet. Bitte noch einmal versuchen.", "The device did not answer. Please try again."),
    "verbindung_verloren": ("Die Verbindung zum Gerät ist abgebrochen. Bitte noch einmal versuchen.", "The connection to the device was lost. Please try again."),
    "usb_belegt": ("Der USB-Anschluss wird gerade von einer anderen Integration oder einem Add-on benutzt.", "The USB port is in use by another integration or add-on."),
    "nicht_angesteckt": ("Das Gerät steckt gerade nicht am USB.", "The device is not plugged in."),
    "update_laeuft": ("Auf dieses Gerät wird gerade eine Firmware aufgespielt.", "Firmware is being installed on this device."),
    "anderes_geraet": ("Unter dieser Adresse antwortet ein anderes ThinkKira-Gerät.", "A different ThinkKira device answers at this address."),
    "nicht_unterstuetzt": ("Dort antwortet kein ThinkKira-Gerät.", "No ThinkKira device answers there."),
}
MENUE = {
    "suchen": ("Im WLAN suchen (M5, SX)", "Search the Wi-Fi network (M5, SX)"),
    "usb_anschluss": ("Am USB-Anschluss (GAT)", "On a USB port (GAT)"),
    "adresse": ("Adresse eintippen", "Enter an address"),
}
STATION = {
    "steckdose": ("Schaltbare Steckdose", "Smart plug"),
    "geraete": ("Geräte an dieser Ladestation", "Devices on this charging station"),
    "modus": ("Betriebsart", "Mode"),
}
STATION_HILFE = {
    "steckdose": (
        "Sie wird aus- und eingeschaltet. Es dürfen nur die Geräte daran hängen, nicht Home Assistant oder der Router.",
        "It is switched off and on. Only the devices may be connected to it, not Home Assistant or the router.",
    ),
    "geraete": (
        "Alle M5 und SX, die hier laden. Ein GAT darf mitladen, die Station richtet sich aber nicht nach ihm.",
        "Every M5 and SX that charges here. A GAT may charge along, but the station does not follow it.",
    ),
}
STATION_FEHLER = {
    "station_leer": ("Wähle mindestens ein Gerät.", "Select at least one device."),
    "steckdose_vergeben": ("Diese Steckdose gehört schon zu einer anderen Ladestation.", "This plug already belongs to another charging station."),
    "geraet_vergeben": ("Ein Gerät gehört schon zu einer anderen Ladestation.", "A device already belongs to another charging station."),
}
MODUS = {
    "halten": ("Bei 90 % halten (85 bis 90 %)", "Hold at 90% (85 to 90%)"),
    "schonen": ("Schonen (40 bis 80 %)", "Gentle (40 to 80%)"),
}
ADRESSE = ("Adresse", "Address")

TEXTE = {
    "config": {
        "flow_title": ("{name}", "{name}"),
        "step": {
            "user": {
                "title": ("ThinkKira-Gerät hinzufügen", "Add a ThinkKira device"),
                "description": ("Wo ist das Gerät?", "Where is the device?"),
                "menu_options": {**MENUE, "ladestation": ("Ladestation mit Akkuschutz", "Charging station with battery protection")},
            },
            "ladestation": {
                "title": ("Ladestation", "Charging station"),
                "description": (
                    "Eine schaltbare Steckdose hält die Akkus unter voll. So können die Geräte dauerhaft am Strom bleiben.",
                    "A smart plug keeps the batteries below full, so the devices can stay on power permanently.",
                ),
                "data": {"name": ("Name", "Name"), **STATION},
                "data_description": STATION_HILFE,
            },
            "nichts": {
                "title": ("Nichts Neues gefunden", "Nothing new found"),
                "description": (
                    "Im WLAN ist kein weiteres ThinkKira-Gerät. Prüfe, ob WLAN am Gerät an ist und ob es im selben Netz wie Home Assistant ist.",
                    "There is no other ThinkKira device on the network. Check that Wi-Fi is on and the device is in the same network as Home Assistant.",
                ),
                "menu_options": MENUE,
            },
            "auswahl": {"title": ("Gefundene Geräte", "Devices found"), "data": {"host": ("Gerät", "Device")}},
            "adresse": {
                "title": ("Adresse eintippen", "Enter an address"),
                "description": (
                    "Die WLAN-Adresse steht am Gerät und im ThinkKira-Programm, zum Beispiel 192.168.1.50.",
                    "The Wi-Fi address is shown on the device and in the ThinkKira program, for example 192.168.1.50.",
                ),
                "data": {"host": ADRESSE},
            },
            "usb_anschluss": {"title": ("GAT am USB", "GAT on USB"), "data": {"port": ("Anschluss", "Port")}},
            "bestaetigen": {
                "title": ("{name}", "{name}"),
                "description": (
                    "**{modell}** ({weg}) zu Home Assistant hinzufügen?",
                    "Add **{modell}** ({weg}) to Home Assistant?",
                ),
            },
            "reconfigure": {"title": ("Neue Adresse", "New address"), "data": {"host": ADRESSE}},
        },
        "progress": {"suchen": ("Ich suche ThinkKira-Geräte im WLAN. Das dauert bis zu 20 Sekunden.", "Searching for ThinkKira devices. This takes up to 20 seconds.")},
        "error": {**VERBINDUNG, **STATION_FEHLER, "adresse_ungueltig": ("Das ist keine Adresse aus dem Heimnetz.", "This is not an address in the home network.")},
        "abort": {
            **VERBINDUNG,
            "already_configured": ("Das Gerät ist schon hinzugefügt.", "The device is already added."),
            "already_in_progress": ("Das Gerät wird gerade eingerichtet.", "The device is already being set up."),
            "reconfigure_successful": ("Die Adresse ist gespeichert.", "The address has been saved."),
            "usb_nichts": ("Am USB steckt kein neues GAT. Stecke es an diesen Rechner und versuche es noch einmal.", "No new GAT is plugged in. Plug it into this computer and try again."),
            "usb_nichts_zu_tun": ("Ein GAT am USB findet Home Assistant von selbst, hier ist nichts einzustellen.", "Home Assistant finds a GAT on USB by itself, there is nothing to change."),
            "station_kein_geraet": ("Füge zuerst ein M5 oder SX hinzu, danach die Ladestation.", "Add an M5 or SX first, then the charging station."),
            "station_zahnrad": ("Die Ladestation änderst du über das Zahnrad.", "Change the charging station with the gear icon."),
            "jarvis_alt": (
                "Die Jarvis-Integration benutzt den USB-Anschluss. Aktualisiere sie zuerst auf Version 1.5.0 oder neuer, dann teilen sich beide den Anschluss.",
                "The Jarvis integration uses the USB port. Update it to version 1.5.0 or newer first, then both can share the port.",
            ),
        },
    },
    "selector": {"akkuschutz_modus": {"options": MODUS}},
    "options": {
        "error": STATION_FEHLER,
        "step": {
            "station": {"title": ("Ladestation", "Charging station"), "data": STATION, "data_description": STATION_HILFE},
            "init": {
                "title": ("ThinkKira-Gerät", "ThinkKira device"),
                "menu_options": {
                    "koppeln": ("ThinkKira-Programm oder App koppeln", "Pair the ThinkKira program or app"),
                    "werte": ("Einstellungen", "Settings"),
                },
            },
            "koppeln": {
                "title": ("ThinkKira koppeln", "Pair ThinkKira"),
                "description": (
                    "**Code: {code}**\n\n1. ThinkKira-Programm oder App im selben WLAN öffnen → **Start** → **Nochmal suchen**.\n2. **Home Assistant** antippen.\n3. Code eintippen → **Koppeln**.\n\nDer Code gilt 10 Minuten und für ein Programm.",
                    "**Code: {code}**\n\n1. Open the ThinkKira program or app on the same Wi-Fi → **Start** → **Search again**.\n2. Tap **Home Assistant**.\n3. Enter the code → **Pair**.\n\nThe code is valid for 10 minutes and for one program.",
                ),
                "data": {"entfernen": ("Gekoppelte Programme entfernen", "Remove paired programs")},
            },
            "werte": {
                "title": ("ThinkKira-Gerät", "ThinkKira device"),
                "data": {
                    "details_minuten": ("Einzelheiten holen alle", "Fetch details every"),
                    "nachrichten_mitlesen": ("Nachrichten empfangen", "Receive messages"),
                },
                "data_description": {
                    "details_minuten": (
                        "Standort und Schalter. Dabei wird kurz eine Verbindung geöffnet, eine WLAN-Verbindung der Meshtastic-App bricht dann kurz ab. Akku und Funkwerte kommen jede Minute.",
                        "Location and switches. This briefly opens a connection, which interrupts a Wi-Fi connection of the Meshtastic app. Battery and radio values are read every minute.",
                    ),
                    "nachrichten_mitlesen": (
                        "Home Assistant bleibt am Gerät verbunden und meldet neue Nachrichten.",
                        "Home Assistant stays connected to the device and reports new messages.",
                    ),
                },
            }
        }
    },
    "entity": {
        "binary_sensor": {
            "verbunden": {"name": ("Verbunden", "Connected")},
            "laedt": {"name": ("Lädt", "Charging")},
            "gps_fix": {
                "name": ("GPS-Empfang", "GPS fix"),
                "state": {"on": ("Ja", "Yes"), "off": ("Nein", "No")},
            },
        },
        "button": {
            "suchen": {"name": ("Gerät suchen", "Find device")},
            "suchen_blinken": {"name": ("Gerät suchen", "Find device")},
            "neustart": {"name": ("Neu starten", "Restart")},
        },
        "device_tracker": {"standort": {"name": ("Standort", "Location")}},
        "event": {
            "nachricht": {
                "name": ("Empfangene Nachricht", "Received message"),
                "state_attributes": {"event_type": {"state": {"empfangen": ("Empfangen", "Received")}}},
            }
        },
        "notify": {"nachricht_an_alle": {"name": ("Nachricht an alle", "Message to everyone")}},
        "select": {
            "akkuschutz_modus": {"name": ("Betriebsart", "Mode"), "state": MODUS},
            "profil": {
                "name": ("Energieprofil", "Power profile"),
                "state": {
                    "wandern": ("Wandern", "Hiking"),
                    "basis": ("Basis", "Basic"),
                    "automatik": ("Automatik", "Automatic"),
                    "nachrichten": ("Nur Nachrichten", "Messages only"),
                    "sparen": ("Maximal sparen", "Maximum saving"),
                },
            },
            "modus": {"name": ("Funkmodus", "Radio mode"), "state": {"meshtastic": ("Meshtastic", "Meshtastic"), "kira": ("Kira", "Kira")}},
            "sprache": {"name": ("Sprache", "Language"), "state": {"de": ("Deutsch", "German"), "en": ("Englisch", "English")}},
            "anzeige_aus": {
                "name": ("Anzeige aus nach", "Screen off after"),
                "state": {
                    "s15": ("15 Sekunden", "15 seconds"),
                    "s30": ("30 Sekunden", "30 seconds"),
                    "m1": ("1 Minute", "1 minute"),
                    "m5": ("5 Minuten", "5 minutes"),
                    "nie": ("Nie", "Never"),
                },
            },
            "sos_taste": {
                "name": ("SOS-Taste (lang drücken)", "SOS key (long press)"),
                "state": {"aus": ("Aus", "Off"), "raute": ("Taste #", "Key #"), "stern": ("Taste *", "Key *"), "null": ("Taste 0", "Key 0")},
            },
        },
        "sensor": {
            "ladestation": {
                "name": ("Zustand", "Status"),
                "state": {
                    "laedt": ("Strom an", "Power on"),
                    "haelt": ("Strom aus, Akkus geschont", "Power off, batteries protected"),
                    "ohne_schutz": ("Akkuschutz aus", "Protection off"),
                    "steckdose_fehlt": ("Steckdose nicht erreichbar", "Plug unavailable"),
                },
            },
            "akku": {"name": ("Akku", "Battery")},
            "spannung": {"name": ("Akkuspannung", "Battery voltage")},
            "satelliten": {"name": ("Satelliten", "Satellites"), "unit_of_measurement": ("Satelliten", "satellites")},
            "knoten": {"name": ("Geräte im Mesh", "Devices in the mesh"), "unit_of_measurement": ("Geräte", "devices")},
            "gehoert": {"name": ("Zuletzt gehört", "Last heard")},
            "auslastung": {"name": ("Kanalauslastung", "Channel utilization")},
            "sendezeit": {"name": ("Sendezeit", "Airtime")},
            "wlan_signal": {"name": ("WLAN-Signal", "Wi-Fi signal")},
            "seit": {"name": ("Läuft seit", "Running since")},
            "pakete_gut": {"name": ("Pakete empfangen", "Packets received"), "unit_of_measurement": ("Pakete", "packets")},
            "pakete_fehler": {"name": ("Pakete fehlerhaft", "Packets with errors"), "unit_of_measurement": ("Pakete", "packets")},
            "pakete_gesendet": {"name": ("Pakete gesendet", "Packets sent"), "unit_of_measurement": ("Pakete", "packets")},
            "pakete_weiter": {"name": ("Pakete weitergeleitet", "Packets relayed"), "unit_of_measurement": ("Pakete", "packets")},
            "speicher": {"name": ("Freier Speicher", "Free memory")},
            "frequenz": {"name": ("Funkfrequenz", "Radio frequency")},
            "neustarts": {"name": ("Neustarts", "Restarts"), "unit_of_measurement": ("Neustarts", "restarts")},
            "startgrund": {"name": ("Grund des letzten Starts", "Reason for last start")},
        },
        "switch": {
            "akkuschutz": {"name": ("Akkuschutz für alle", "Battery protection for all")},
            "akkuschutz_geraet": {"name": ("Akkuschutz {name}", "Battery protection {name}")},
            "live": {"name": ("Live-Standort senden", "Send live location")},
            "gps": {"name": ("GPS", "GPS")},
            "led": {"name": ("LED", "LED")},
            "wlan_ortung": {"name": ("Ortung über WLAN", "Location via Wi-Fi")},
            "mqtt": {"name": ("MQTT", "MQTT")},
            "toene": {"name": ("Töne", "Sounds")},
            "led_hinweise": {"name": ("LED-Hinweise", "LED notifications")},
        },
        "update": {"firmware": {"name": ("Firmware", "Firmware")}},
    },
    "services": {
        "send_message": {
            "name": ("Nachricht senden", "Send message"),
            "description": ("Schickt eine Nachricht über ein ThinkKira-Gerät ins Mesh.", "Sends a message to the mesh through a ThinkKira device."),
            "fields": {
                "device_id": {"name": ("Gerät", "Device"), "description": ("Dieses ThinkKira-Gerät sendet.", "The ThinkKira device that sends.")},
                "message": {"name": ("Nachricht", "Message"), "description": ("Höchstens 200 Zeichen.", "At most 200 characters.")},
                "to": {
                    "name": ("Empfänger", "Recipient"),
                    "description": (
                        "Kennung wie !1a2b3c4d, beim GAT am USB auch der Name. Leer: an alle.",
                        "ID such as !1a2b3c4d, or the name for a GAT on USB. Empty: to everyone.",
                    ),
                },
                "channel": {"name": ("Kanal", "Channel"), "description": ("0 ist der erste Kanal.", "0 is the first channel.")},
            },
        }
    },
    "exceptions": {
        k: {"message": v}
        for k, v in {
            **VERBINDUNG,
            "update_modus": (
                "Das Gerät steht im Update-Modus. Starte das Firmware-Update noch einmal.",
                "The device is in update mode. Start the firmware update again.",
            ),
            "geraet_meldet": ("Das Gerät meldet: {meldung}", "The device reports: {meldung}"),
            "geraet_unbekannt": ("Das ist kein verbundenes ThinkKira-Gerät.", "This is not a connected ThinkKira device."),
            "empfaenger_unbekannt": (
                "Der Empfänger „{empfaenger}“ ist nicht eindeutig bekannt. Nimm die Kennung, zum Beispiel !1a2b3c4d.",
                "The recipient “{empfaenger}” is not known or not unique. Use the ID, for example !1a2b3c4d.",
            ),
            "nachricht_laenge": ("Die Nachricht muss 1 bis 200 Zeichen lang sein (Umlaute zählen doppelt).", "The message must be 1 to 200 characters long."),
            "live_keine_adresse": (
                "Im Gerät ist noch keine Adresse für den Live-Standort eingetragen. Das geht im ThinkKira-Programm unter Gerät → GPS.",
                "No address for the live location is set on the device. You can set it in the ThinkKira program under Device → GPS.",
            ),
            "mqtt_kein_kanal": (
                "MQTT ist noch nicht eingerichtet: Kein Kanal sendet oder holt etwas. Das geht im ThinkKira-Programm unter Gerät → MQTT.",
                "MQTT is not set up yet: no channel sends or receives anything. You can set it up in the ThinkKira program under Device → MQTT.",
            ),
            "github": ("Die Firmware ließ sich nicht von GitHub laden. Hat Home Assistant Internet?", "The firmware could not be loaded from GitHub. Is Home Assistant online?"),
            "app_admin": ("Die ThinkKira-Oberfläche ist nur für Administratoren.", "The ThinkKira panel is for administrators only."),
            "app_gefunden": (
                "Neu gefunden: {namen}. Hinzufügen unter Einstellungen → Geräte & Dienste → Entdeckt.",
                "Newly found: {namen}. Add them under Settings → Devices & services → Discovered.",
            ),
            "live_https": ("Die Live-Adresse muss mit https:// beginnen.", "The live address must start with https://."),
            "live_weg": ("Die Live-Adresse ist im Internet nicht erreichbar.", "The live address cannot be reached on the internet."),
            "wetter_eingabe": ("Server-Adresse, Token oder Ort fehlt", "Server address, token or place is missing"),
            "wetter_server": ("WeatherNow-Server nicht erreichbar", "WeatherNow server cannot be reached"),
            "wetter_token": ("API-Token falsch", "Wrong API token"),
            "nur_heimnetz": ("Nur im Heimnetz", "Home network only"),
            "nicht_gekoppelt": ("Nicht gekoppelt", "Not paired"),
            "auftrag_weg": ("Gibt es nicht", "Does not exist"),
            "code_abgelaufen": (
                "Der Code ist abgelaufen. In Home Assistant beim ThinkKira-Gerät einen neuen zeigen lassen.",
                "The code has expired. Show a new one in Home Assistant on the ThinkKira device.",
            ),
            "code_falsch": ("Der Code stimmt nicht.", "The code is wrong."),
            "code_zu_oft": (
                "Zu oft falsch. In Home Assistant beim ThinkKira-Gerät einen neuen Code zeigen lassen.",
                "Wrong too often. Show a new code in Home Assistant on the ThinkKira device.",
            ),
            "wetter_ort": ("Ort nicht gefunden", "Place not found"),
            "update_loescht": (
                "Dieses Update löscht den Speicher des Geräts. Bitte mit dem ThinkKira-Programm am USB-Kabel aufspielen.",
                "This update erases the device. Please install it with the ThinkKira app over USB.",
            ),
            "update_keins": ("Das Gerät hat schon die neueste Firmware.", "The device already has the latest firmware."),
            "update_wartet": (
                "Das Gerät hat sich nach dem Update noch nicht mit einer neuen Version gemeldet. Sieh am Gerät nach und versuche es noch einmal.",
                "The device has not reported a new version after the update yet. Check the device and try again.",
            ),
            "dfu_datei": ("Die Firmware-Datei ist beschädigt. Bitte noch einmal versuchen.", "The firmware file is damaged. Please try again."),
            "dfu_belegt": ("Der USB-Anschluss wird gerade von etwas anderem in Home Assistant benutzt.", "The USB port is in use by something else in Home Assistant."),
            "dfu_paket": ("Das Gerät hat Daten nicht bestätigt. Bitte das Update noch einmal starten.", "The device did not confirm data. Please start the update again."),
            "dfu_abgebrochen": (
                "Das Update ist abgebrochen. Prüfe das Kabel und starte es noch einmal.",
                "The update was interrupted. Check the cable and start it again.",
            ),
            "dfu_kein_modus": (
                "Das Gerät ist nicht in den Update-Modus gegangen. Zieh es ab, steck es wieder an und versuche es noch einmal.",
                "The device did not enter update mode. Unplug it, plug it in again and retry.",
            ),
            "dfu_nicht_uebernommen": (
                "Das Gerät hat die neue Firmware nicht übernommen und steht noch im Update-Modus. Starte das Update noch einmal.",
                "The device did not accept the new firmware and is still in update mode. Start the update again.",
            ),
        }.items()
    },
}


def sprache(x, n):
    return x[n] if isinstance(x, tuple) else {k: sprache(v, n) for k, v in x.items()}


ZIEL.mkdir(exist_ok=True)
for n, name in enumerate(("de", "en")):
    (ZIEL / f"{name}.json").write_text(json.dumps(sprache(TEXTE, n), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
