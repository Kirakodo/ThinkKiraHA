globalThis.process === void 0 && (globalThis.process = {
	env: {},
	versions: {},
	platform: "browser",
	cwd: () => "/"
}), globalThis.Buffer === void 0 && (globalThis.Buffer = { isBuffer: () => !1 });
// m5/i18n-en.js
var e = {
	"MQTT einschalten": "Turn on MQTT",
	"MQTT geht erst, wenn du WLAN einschaltest.": "MQTT only works once you turn on Wi-Fi.",
	"Das Gerät verbindet sich selbst über sein WLAN.": "The device connects by itself over its Wi-Fi.",
	"öffentlicher Server. Dort können Fremde mitlesen.": "public server. Strangers can read along there.",
	"leer = ohne Anmeldung": "empty = no login",
	"Verschlüsselte Verbindung (TLS)": "Encrypted connection (TLS)",
	"Meist Port 8883, ohne TLS Port 1883": "Usually port 8883, without TLS port 1883",
	"Position des Geräts und Wegpunkte": "Device position and waypoints",
	"Akku-Hinweis: braucht ThinkKira 0.8.19 oder neuer.": "Battery hint: needs ThinkKira 0.8.19 or newer.",
	"bei 80 %": "at 80 %",
	"bei 90 %": "at 90 %",
	"wenn der Akku voll ist": "when the battery is full",
	"Beim Laden „bitte abstecken“ zeigen": "Show “please unplug” while charging",
	"Das Gerät kann das Laden nicht selbst stoppen, es sagt nur Bescheid. Automatisch geht es mit einer schaltbaren Steckdose und der „Ladestation“ in Home Assistant.": "The device cannot stop charging by itself, it only tells you. It works automatically with a switchable plug and the “charging station” in Home Assistant.",
	"Akku und Gerätewerte": "Battery and device values",
	"Akku, Spannung, Laufzeit": "Battery, voltage, uptime",
	"Name und Gerätetyp": "Name and device type",
	"Kanal-Nachrichten und alles Übrige": "Channel messages and everything else",
	"Daten anderer Geräte im Funknetz": "Data from other devices in the mesh",
	"Bei öffentlichen Servern nur, wenn diese Geräte es erlauben": "On public servers only if those devices allow it",
	"Aus dem Internet per WLAN": "From the internet over Wi-Fi",
	"Standorte anderer Geräte": "Locations of other devices",
	"Geholtes ins Funknetz weitergeben": "Pass fetched data on to the mesh",
	"Braucht Sendezeit": "Uses airtime",
	"Inhalt verschlüsselt lassen": "Keep content encrypted",
	"Lesen kann nur, wer den Kanal-Schlüssel hat": "Only those with the channel key can read it",
	"senden + holen": "send + fetch",
	"Bitte unten bei „Kanäle“ mindestens einen Kanal auf senden oder holen stellen.": "Please set at least one channel below under “Channels” to send or fetch.",
	"Bitte die Adresse ohne mqtt:// oder https:// eintragen, z. B. mqtt.example.com:8883.": "Please enter the address without mqtt:// or https://, e.g. mqtt.example.com:8883.",
	"Abgebrochen. Nichts wurde verändert.": "Cancelled. Nothing was changed.",
	"Gib diesem Gerät danach im Konfigurator unter „Sicherheit“ eine neue Mesh-Nummer, sonst gelten beide im Mesh als ein Gerät.": "Afterwards give this device a new mesh number in the configurator under “Security”, otherwise both count as one device in the mesh.",
	"Stammt es von einem anderen Gerät?": "Does it come from another device?",
	"Dieses Backup stammt von einem anderen Gerät. Trotzdem zurückspielen?": "This backup comes from another device. Restore it anyway?",
	"Sicherung eingespielt. Die Mesh-Nummer dieses Geräts bleibt, damit nicht zwei Geräte dieselbe haben.": "Backup restored. This device keeps its mesh number so that two devices never share one.",
	"Das Gerät hat noch keinen Schlüssel. Bitte zuerst unter „Funk“ die Region wählen.": "The device has no key yet. Please choose the region under “Radio” first.",
	"Neue Mesh-Nummer wird übernommen. Das Gerät startet neu.": "The new mesh number is being applied. The device restarts.",
	"Diesem Gerät eine neue Mesh-Nummer geben? Das Gerät startet neu. Andere sehen es dann als neues Gerät, die alte Nummer kommt nicht zurück. Name, Kanäle und Einstellungen bleiben.": "Give this device a new mesh number? The device restarts. Others will see it as a new device and the old number does not come back. Name, channels and settings stay.",
	"Jedes Gerät braucht eine eigene Nummer. Haben zwei Geräte dieselbe, gib einem davon hier eine neue.": "Every device needs its own number. If two devices share one, give one of them a new number here.",
	"Jetzige Nummer:": "Current number:",
	"Neue Mesh-Nummer": "New mesh number",
	"Mesh-Nummer": "Mesh number",
	"Bitte zuerst die rot markierten Felder prüfen.": "Please check the fields marked in red first.",
	"Bitte beide Namen eingeben.": "Please enter both names.",
	"Zu lang. Bitte kürzen und noch einmal speichern.": "Too long. Please shorten it and save again.",
	"Nicht gespeichert: Das Gerät nimmt keine Daten an.": "Not saved: the device does not accept data.",
	"Das Gerät hat die Einstellung abgelehnt.": "The device rejected the setting.",
	"Countdown 0–30 s, Wiederholen 30–3600 s, Kanal 0–7.": "Countdown 0–30 s, repeat 30–3600 s, channel 0–7.",
	"Bitte mindestens eine Antwort eingeben.": "Please enter at least one reply.",
	"Anleitung und Hinweise": "Instructions and notes",
	Töne: "Sounds",
	"LEDs und Töne": "LEDs and sounds",
	"LEDs: braucht ThinkKira 0.8.26 oder neuer.": "LEDs: needs ThinkKira 0.8.26 or newer.",
	"Die ThinkKira-Oberfläche nutzt hier Einheiten (Entfernung, Tempo, Höhe), 12-Stunden-Uhr und Anzeigemodus: nur „Invertiert“ wirkt (E-Ink hat keine Farben). Bildschirmschoner, Seiten und Licht stellst du am Gerät, im Designer oder unter „System“ ein.": "The ThinkKira interface uses units (distance, speed, altitude), 12-hour clock and display mode here: only “Inverted” has an effect (E-Ink has no colours). Screensaver, pages and light are set on the device, in the Designer or under “System”.",
	"Die Akku-Messung ist für das Gerät fest eingestellt. Tiefschlaf-Dauer wird nicht genutzt.": "Battery measurement is fixed for this device. Deep-sleep duration is not used.",
	"Summer-Anschluss fest, keinen Vibrationsmotor. Die LED stellst du unter Gerät → „LEDs“ ein.": "Buzzer pin is fixed, no vibration motor. You set the LED under Device → “LEDs”.",
	"Strom-, Gesundheits- und Luftqualitätssensoren nutzt ThinkKira nicht. Der Umweltsensor wird immer in °C auf der Startseite gezeigt.": "ThinkKira does not use power, health or air-quality sensors. The environment sensor is always shown in °C on the start page.",
	"Nachricht empfangen (1× kurz)": "Message received (1× short)",
	"Ziel erreicht (3×)": "Destination reached (3×)",
	"SOS läuft (alle 2 s doppelt)": "SOS active (double every 2 s)",
	"GPS hat Position gefunden (2×)": "GPS found a position (2×)",
	"Track läuft (alle 30 s kurz)": "Track running (short every 30 s)",
	"Akku unter 15 % (alle 10 s kurz)": "Battery below 15 % (short every 10 s)",
	"Braucht ThinkKira 0.8.26 oder neuer.": "Needs ThinkKira 0.8.26 or newer.",
	"Blaue LED: wann sie blinkt. Der Hauptschalter ist auch am Gerät im Menü („LED-Hinweise“). Rote LED: kurzes Blinken als Lebenszeichen (Herzschlag); beim Laden leuchtet sie unabhängig davon.": "Blue LED: when it blinks. The main switch is also in the device menu (“LED notices”). Red LED: short blink as a sign of life (heartbeat); while charging it lights up regardless.",
	"Blaue LED an (Hauptschalter)": "Blue LED on (main switch)",
	"Rote LED: Herzschlag": "Red LED: heartbeat",
	"LEDs stellst du oben im Bereich „LEDs“ ein.": "You set the LEDs above in the “LEDs” box.",
	"Akku-Laufzeit (ungefähr, ab 0.8.25)": "Battery runtime (approx., from 0.8.25)",
	"Verbrauch in %/h (ab 0.8.25)": "Usage in %/h (from 0.8.25)",
	"Letzte Position (unten mittig, ab 0.8.25)": "Last position (bottom centre, from 0.8.25)",
	"Datum (ab 0.8.25)": "Date (from 0.8.25)",
	"Höhe (ab 0.8.25)": "Altitude (from 0.8.25)",
	"Verbindung WLAN/Bluetooth (ab 0.8.25)": "Connection Wi-Fi/Bluetooth (from 0.8.25)",
	"Energieprofil (ab 0.8.25)": "Power profile (from 0.8.25)",
	"Update verfügbar (nur wenn es eins gibt, ab 0.8.25)": "Update available (only if there is one, from 0.8.25)",
	"Akku und Laufzeit": "Battery and runtime",
	"Hinweis „Lang drücken öffnet das Menü“": "Hint “Long press opens the menu”",
	"Einstellungsseite (ab 0.8.25)": "Settings page (from 0.8.25)",
	"Was auf der Seite „Einstellungen“ steht, von oben nach unten. Das Menü (lang drücken) bleibt gleich.": "What the “Settings” page shows, top to bottom. The menu (long press) stays the same.",
	"Was auf der Startseite steht, von oben nach unten. „Letzte Position“ steht immer unten mittig. Was nicht mehr auf den Bildschirm passt, wird weggelassen.": "What the start page shows, top to bottom. “Last position” is always at the bottom centre. Whatever does not fit on the screen is left out.",
	"Die Bausteine der Einstellungsseite in der Datei sind ungültig.": "The settings page items in the file are invalid.",
	"Reicht noch ~31 h": "Lasts ~31 h",
	"Verbrauch 2,8 %/h": "Usage 2.8 %/h",
	"Letzte Position: vor 3m": "Last position: 3m ago",
	"Energie: Tour": "Power: Tour",
	"Update 0.8.26 verfügbar": "Update 0.8.26 available",
	"Akku 87 %, ~31 h": "Battery 87 %, ~31 h",
	"Kein Update": "No update",
	"Lang drücken öffnet das Menü.": "Long press opens the menu.",
	"Höhe: 42 m": "Altitude: 42 m",
	"WLAN: Zuhause": "Wi-Fi: Home",
	"Sa 05.12.2026": "Sa 05.12.2026",
	"Bluetooth ausschalten": "Turn Bluetooth off",
	"Bluetooth einschalten": "Turn Bluetooth on",
	"WLAN einschalten": "Turn Wi-Fi on",
	"WLAN ausschalten": "Turn Wi-Fi off",
	" – Das Schreiben wurde unterbrochen. Kein Problem: USB wieder anstecken und einfach nochmal installieren.": " – Writing was interrupted. No problem: plug USB back in and simply install again.",
	"Jedes WLAN, mit dem sich das Gerät verbunden hat, wird gemerkt (bis zu 8). Findet es das eingestellte WLAN nicht, verbindet es sich automatisch mit einem gemerkten in der Nähe. Hier kannst du Namen und Passwörter ändern oder Netze vorab anlegen.": "Every Wi-Fi network the device has connected to is saved (up to 8). If the configured network is not found, it automatically connects to a saved one nearby. Here you can change names and passwords or add networks in advance.",
	"Name (SSID)": "Name (SSID)",
	"Passwort (leer = offenes WLAN)": "Password (empty = open network)",
	"Passwort (leer = unverändert)": "Password (empty = unchanged)",
	"Bitte einen WLAN-Namen eingeben (höchstens 32 Zeichen, ohne |).": "Please enter a Wi-Fi name (max. 32 characters, no |).",
	"Das Passwort muss 8 bis 63 Zeichen haben.": "The password must have 8 to 63 characters.",
	"WLAN gespeichert.": "Wi-Fi saved.",
	"WLAN hinzufügen": "Add Wi-Fi",
	Bearbeiten: "Edit",
	"Gemerkte WLANs": "Saved Wi-Fi networks",
	"Jedes WLAN, mit dem sich das Gerät verbunden hat, wird gemerkt (bis zu 8). Findet es das eingestellte WLAN nicht, verbindet es sich automatisch mit einem gemerkten in der Nähe.": "Every Wi-Fi network the device has connected to is saved (up to 8). If the configured network is not found, it automatically connects to a saved one nearby.",
	Vergessen: "Forget",
	"Passt den GPS-Takt selbst an: Navigation, Kompass, Karte oder Track alle 2 s, beim Bedienen alle 2 min, in Ruhe nach Einstellung unten, beim Laden alle 30 s, bei fast leerem Akku alle 30 min. Bluetooth bleibt an, kein Neustart.": "Adjusts the GPS rate itself: navigation, compass, map or track every 2 s, while in use every 2 min, at rest as set below, while charging every 30 s, with an almost empty battery every 30 min. Bluetooth stays on, no restart.",
	"GPS in Ruhe": "GPS at rest",
	"alle 2 min": "every 2 min",
	"alle 5 min (Standard)": "every 5 min (default)",
	"alle 15 min (spart am meisten)": "every 15 min (saves the most)",
	"immer an (schnellster Fix, braucht mehr Akku)": "always on (fastest fix, uses more battery)",
	"Wie oft das GPS sucht, wenn du das Gerät nicht bedienst und nicht navigierst. Dazwischen schläft der Empfänger. „Immer an“: kein Schlaf, Position sofort da, Akku hält kürzer. Bei fast leerem Akku gilt immer 30 min.": "How often the GPS searches when you are not using the device and not navigating. The receiver sleeps in between. “Always on”: no sleep, position right away, battery lasts less. With an almost empty battery it is always 30 min.",
	"Noch keine gemerkt.": "None saved yet.",
	"Wird geladen …": "Loading …",
	"Ausgeblendet, weil bei ThinkKira fest eingestellt oder nicht genutzt: ": "Hidden because ThinkKira has it fixed or does not use it: ",
	"Ausgeblendet, weil bei ThinkKira fest eingestellt oder nicht genutzt:": "Hidden because ThinkKira has it fixed or does not use it:",
	"Die Tasten stellst du im Designer ein. Der Buzzer-Modus unten ist die Ton-Einstellung (am Gerät: Seite Einstellungen → Töne). LED-Herzschlag = kurzes Blinken der roten LED.": "Set the buttons in the designer. Buzzer mode below is the sound setting (on the device: Settings page → Sounds). LED heartbeat = short blink of the red LED.",
	"Die Anschlüsse sind beim LoRa V4 Kit fest.": "The pins are fixed on the LoRa V4 Kit.",
	"Die Akku-Messung ist für das Gerät fest eingestellt.": "Battery measurement is fixed for this device.",
	"Das LoRa V4 Kit hat keinen LAN-Anschluss.": "The LoRa V4 Kit has no Ethernet port.",
	"Die ThinkKira-Oberfläche nutzt hier nur Einheiten, 12-Stunden-Uhr und Anzeigemodus (Farbumkehr). Bildschirmschoner, Seiten und Licht stellst du am Gerät, im Designer oder unter „System“ ein.": "The ThinkKira interface only uses units, 12-hour clock and display mode (inverted colours) here. Set screen saver, pages and light on the device, in the designer or under “System”.",
	"Diese Funk-Bauteile hat das LoRa V4 Kit nicht.": "The LoRa V4 Kit does not have these radio parts.",
	"Diese Module sind in ThinkKira nicht eingebaut. Schnellantworten haben einen eigenen Reiter. RGB-Licht hat das Gerät nicht.": "These modules are not built into ThinkKira. Quick replies have their own tab. The device has no RGB light.",
	"JSON-Nachrichten kann die Firmware auf diesem Gerät nicht senden.": "The firmware cannot send JSON messages on this device.",
	"Die Anschlüsse für Summer und LED sind fest.": "The buzzer and LED pins are fixed.",
	"Strom- und Gesundheitssensoren sind in ThinkKira nicht eingebaut.": "Power and health sensors are not built into ThinkKira.",
	"Für Deutschland: Region EU_868. Zwischen Meshtastic-Netz und Kira-Funk wechselst du im Reiter „Kira-Funk“.": "For Germany: region EU_868. Switch between the Meshtastic network and Kira radio in the “Kira radio” tab.",
	"Für Deutschland: Region EU_868.": "For Germany: region EU_868.",
	"Lange Knotennamen": "Long node names",
	"Nachrichten-Blasen": "Message bubbles",
	"FEM/LNA-Modus": "FEM/LNA mode",
	"Nur serielle HAL": "Serial HAL only",
	"SOS geht in das Funknetz, in dem das Gerät gerade ist (Meshtastic oder Kira-Funk). Es wird nicht gewechselt. Ist ein Live-Link eingetragen, geht der Live-Standort bei SOS an (alle 10 s, per WLAN) und danach zurück.": "SOS goes into the radio network the device is currently in (Meshtastic or Kira radio). It does not switch. If a live link is set, live location turns on during SOS (every 10 s, via Wi-Fi) and returns afterwards.",
	"SOS geht an": "SOS goes to",
	"Meshtastic-Netz (wie bisher)": "Meshtastic network (as before)",
	"ThinkKira-Netz (Kira-Funk)": "ThinkKira network (Kira radio)",
	"Eigene Einstellungen (Webhooks, Live-Standort)": "Custom settings (webhooks, live location)",
	"Bei SOS geht der Live-Standort automatisch an (alle 10 s) und nach „SOS beenden“ zurück in den alten Zustand. Die Webhooks bekommen alle 15 s die Position mit \"sos\": true (per WLAN).": "On SOS, live location turns on automatically (every 10 s) and returns to its previous state after “End SOS”. The webhooks get the position with \"sos\": true every 15 s (via Wi-Fi).",
	"Zusätzlich ins Funknetz (Kanal oben)": "Also send over radio (channel above)",
	Webhook: "Webhook",
	"Bitte gültige Webhook-Adressen eingeben (beginnen mit https://).": "Please enter valid webhook addresses (start with https://).",
	"Solange es an ist, zeigt das Gerät oben einen Punkt im Ring.": "While it is on, the device shows a dot in a ring at the top.",
	"Live-Standort (Punkt im Ring, nur wenn an, ab 0.8.7)": "Live location (dot in a ring, only when on, from 0.8.7)",
	"Es bleibt auch nach einem Neustart an, bis du es ausschaltest.": "It stays on after a restart until you switch it off.",
	"Einstellungen bleiben immer ganz hinten.": "Settings always stay last.",
	"Name auf der Karte (leer = Gerätename)": "Name on the map (empty = device name)",
	Gerätename: "Device name",
	"Live-Standort: an": "Live location: on",
	"Live-Standort: aus": "Live location: off",
	"Live-Standort an": "Live location on",
	"Webhook-Adresse fehlt: im Konfigurator unter GPS → Live-Standort eintragen.": "Webhook address missing: enter it in the configurator under GPS → Live location.",
	"WLAN ist aus: im Konfigurator einschalten. Unterwegs z. B. Handy-Hotspot.": "Wi-Fi is off: turn it on in the configurator. On the road e.g. a phone hotspot.",
	"Sendet alle": "Sends every",
	"s per WLAN.": "s via Wi-Fi.",
	"Live-Standort senden an/aus (ab 0.8.6)": "Send live location on/off (from 0.8.6)",
	"Live-Standort": "Live location",
	"Live-Standort senden": "Send live location",
	"WLAN-Ortung": "Wi-Fi positioning",
	"Braucht ThinkKira 0.8.14 oder neuer.": "Needs ThinkKira 0.8.14 or newer.",
	"Position über WLAN, wenn GPS fehlt": "Position via Wi-Fi when GPS is missing",
	"Hat das GPS 5 Minuten keine Position und ist das Gerät mit WLAN verbunden, bestimmt es die Position aus den WLANs in der Nähe (höchstens alle 10 Minuten, Genauigkeit etwa 20–200 m). Dafür gehen die Kennungen (MAC-Adressen) der WLANs in der Nähe an beacondb.net. Standard: aus.": "If GPS has had no position for 5 minutes and the device is connected to Wi-Fi, it determines its position from nearby Wi-Fi networks (at most every 10 minutes, accuracy about 20–200 m). For this, the IDs (MAC addresses) of nearby Wi-Fi networks are sent to beacondb.net. Default: off.",
	"Live-Standort speichern": "Save live location",
	"Live-Standort gespeichert.": "Live location saved.",
	"Braucht ThinkKira 0.8.6 oder neuer.": "Needs ThinkKira 0.8.6 or newer.",
	"Das Gerät schickt seine Position regelmäßig per WLAN an diese Adresse. Unterwegs z. B. über einen Handy-Hotspot. Es bleibt auch nach einem Neustart an, bis du es ausschaltest. Ist WLAN an, ist Bluetooth aus.": "The device regularly sends its position via Wi-Fi to this address. On the road e.g. via a phone hotspot. It stays on after a restart until you turn it off. When Wi-Fi is on, Bluetooth is off.",
	"Das Gerät schickt seine Position regelmäßig per WLAN an diese Adresse. Unterwegs z. B. über einen Handy-Hotspot. Am Gerät an- und ausschalten: Einstellungen → Live-Standort. Ist WLAN an, ist Bluetooth aus.": "The device regularly sends its position via Wi-Fi to this address. On the road e.g. via a phone hotspot. Turn on and off on the device: Settings → Live location. When Wi-Fi is on, Bluetooth is off.",
	"Webhook-Adresse": "Webhook address",
	"Senden alle": "Send every",
	"Letzter Versuch:": "Last attempt:",
	"Bitte eine gültige Adresse eingeben (beginnt mit https://).": "Please enter a valid address (starts with https://).",
	"Bitte zuerst die Webhook-Adresse eingeben.": "Please enter the webhook address first.",
	"noch nicht gesendet": "not sent yet",
	gesendet: "sent",
	"Fehler HTTP": "Error HTTP",
	"WLAN ist aus": "Wi-Fi is off",
	"WLAN nicht verbunden": "Wi-Fi not connected",
	"noch keine GPS-Position": "no GPS position yet",
	"Server nicht erreichbar": "Server not reachable",
	"Adresse ungültig": "Address invalid",
	"zu wenig Speicher": "not enough memory",
	"Ausgewählten im Gerät löschen": "Delete selected on device",
	"Alle im Gerät löschen": "Delete all on device",
	"Alle Tracks im Gerät gelöscht.": "All tracks deleted on the device.",
	"Alle Tracks im Gerät löschen (": "Delete all tracks on the device (",
	")? Das lässt sich nicht rückgängig machen. Hier im Browser bleiben sie erhalten.": ")? This cannot be undone. They stay here in the browser.",
	"Alle Tracks herunterladen": "Download all tracks",
	"Diesen holen und anzeigen": "Fetch and show this one",
	"Tracks hier im Browser (": "Tracks here in the browser (",
	"Track wählen": "Choose track",
	Einblenden: "Show",
	Ausblenden: "Hide",
	"“ hier im Browser löschen? Im Gerät bleibt er erhalten.": "” here in the browser? It stays on the device.",
	"Tracks vom Gerät geholt.": "tracks fetched from the device.",
	Tracks: "Tracks",
	"Noch kein Track. Vom Gerät holen: unten „Alle Tracks herunterladen“ oder oben „Alles herunterladen (vom Gerät)“. Oder eine GPX-Datei mit Track über „Wegpunkte importieren“ öffnen.": "No track yet. Fetch from the device: below “Download all tracks” or above “Download everything (from device)”. Or open a GPX file with a track via “Import waypoints”.",
	"Uhrzeit (sobald gestellt)": "Time (once set)",
	"Akku-Symbol (Strich = USB angeschlossen)": "Battery icon (stroke = USB connected)",
	"GPS-Symbol (voll = Position, hohl = sucht, GPS aus = kein Symbol)": "GPS icon (filled = position, hollow = searching, GPS off = no icon)",
	"Ungelesene Nachrichten (Brief, nur wenn ungelesen)": "Unread messages (envelope, only when unread)",
	"Knoten online (Anzahl mit K)": "Nodes online (count with K)",
	"Funkmodus (M = Meshtastic, K = Kira-Funk)": "Radio mode (M = Meshtastic, K = Kira radio)",
	WLAN: "Wi-Fi",
	primär: "primary",
	an: "on",
	aus: "off",
	"Gilt für alle ThinkKira-Seiten und wird beim Installieren aufs Gerät übernommen.": "Applies to all ThinkKira pages and is applied to the device when installing.",
	"„Gerät auslesen“ zeigt Chip, Speicher, installierte Firmware und Einstellungen, ohne etwas zu ändern. Das Backup ist ein komplettes Abbild des Geräts (Firmware, Einstellungen, Knoten, Schlüssel) als .bin-Datei. Zurückspielen stellt genau diesen Stand wieder her. „Log mitlesen“ zeigt, was das Gerät über USB meldet (z. B. während eines Updates am Gerät).": "“Read device” shows chip, memory, installed firmware and settings without changing anything. The backup is a complete image of the device (firmware, settings, nodes, keys) as a .bin file. Restoring brings back exactly that state. “Follow log” shows what the device reports over USB (e.g. during an update on the device).",
	"Übertragung per USB dauert einige Minuten. Karten unter „Alle Wege“ enthalten alle Straßen und Wege (auch Feld-, Wander- und Radwege) und sind dafür kleiner. Die anderen decken mehr Fläche ab, mit weniger Wegen. Die passende Karte für deinen Standort ist mit 📍 markiert. Kartendaten © OpenStreetMap-Mitwirkende (ODbL).": "Transfer via USB takes a few minutes. Maps under “All paths” contain all roads and paths (also field, hiking and cycle paths) and cover a smaller area. The others cover more area with fewer paths. The matching map for your location is marked with 📍. Map data © OpenStreetMap contributors (ODbL).",
	"Chip und Speicher ausgelesen, nichts wurde verändert. Die laufende Firmware hat nach dem Neustart nicht rechtzeitig geantwortet. Das heißt nicht, dass keine Firmware drauf ist: Zeigt das Display die ThinkKira-Oberfläche, ist alles in Ordnung. Die genaue Version steht im Konfigurator unter ThinkKira.": "Chip and memory read, nothing was changed. The running firmware did not answer in time after the restart. That does not mean there is no firmware: if the display shows the ThinkKira interface, everything is fine. The exact version is shown in the configurator under ThinkKira.",
	"Ein BME280, BME680, SHT31 o. ä. am I2C-Anschluss wird von Meshtastic erkannt. Einschalten am Gerät unter System → Umweltsensor oder hier unter Module → Telemetrie (Umweltmessung). Die Werte zeigt der Baustein „Umweltsensor“ auf der Startseite (Designer) und sie gehen als Telemetrie ins Mesh.": "A BME280, BME680, SHT31 or similar on the I2C port is detected by Meshtastic. Turn it on at the device under System → Environment sensor or here under Modules → Telemetry (environment measurement). The values are shown by the “Environment sensor” block on the start page (designer) and go into the mesh as telemetry.",
	"„Navigieren zu …“ ist eine feste Liste vom Gerät und lässt sich nicht bearbeiten. Für eine eigene Auswahl ein Untermenü anlegen und dort z. B. „Navigieren zu Wegpunkt …“, „… Knoten …“ und „Route …“ eintragen (ab 0.7.9), oder „Standard für diese Seite“ drücken.": "“Navigate to …” is a fixed list from the device and cannot be edited. For your own selection, create a submenu and add e.g. “Navigate to waypoint …”, “… node …” and “Route …” (from 0.7.9), or press “Default for this page”.",
	"Auf den Seiten und in den Menüs gleich: Weiter = nächste Seite bzw. nächster Eintrag, Zurück = vorige Seite bzw. eine Ebene zurück. Ist ein Doppelklick belegt, wartet das Gerät nach einem kurzen Druck einen Moment auf den zweiten (ab ThinkKira 0.7.4).": "The same on the pages and in the menus: Next = next page or next entry, Back = previous page or one level up. If a double click is assigned, the device waits a moment after a short press for the second one (from ThinkKira 0.7.4).",
	"Gerät und Computer im selben WLAN, WLAN am Gerät an? Fragt der Browser nach „Geräten im lokalen Netzwerk“: Zulassen. Wurde das abgelehnt: Schloss-Symbol links neben der Adresszeile → Lokales Netzwerk → Zulassen, dann nochmal verbinden.": "Device and computer on the same Wi-Fi, Wi-Fi on the device turned on? If the browser asks about “devices on your local network”: allow. If that was denied: lock icon left of the address bar → Local network → Allow, then connect again.",
	"Passt den GPS-Takt selbst an: Navigation, Kompass, Karte oder Track alle 2 s, beim Bedienen alle 2 min, in Ruhe alle 15 min, beim Laden alle 30 s, bei fast leerem Akku alle 30 min. Bluetooth bleibt an, kein Neustart.": "Adapts the GPS rate itself: navigation, compass, map or track every 2 s, while in use every 2 min, at rest every 15 min, while charging every 30 s, with an almost empty battery every 30 min. Bluetooth stays on, no restart.",
	"GPS aus, Bluetooth und WLAN aus. Das Gerät schläft und wacht bei Nachrichten und Tastendruck auf. Danach geht keine Verbindung per Bluetooth oder WLAN mehr – zurück über USB oder am Gerät (System → Energiesparen).": "GPS off, Bluetooth and Wi-Fi off. The device sleeps and wakes on messages and button presses. Afterwards no connection via Bluetooth or Wi-Fi works – go back via USB or on the device (System → Power saving).",
	"Kira-Funk nutzt ein eigenes Sync-Word: Die Geräte hören nur noch andere ThinkKira-Geräte im Kira-Funk, nicht mehr das Meshtastic-Netz. Kanäle und Verschlüsselung bleiben gleich. Beim Wechsel startet das Gerät neu.": "Kira radio uses its own sync word: the devices only hear other ThinkKira devices in Kira radio, no longer the Meshtastic network. Channels and encryption stay the same. The device restarts when switching.",
	"Noch kein Track. Vom Gerät holen: oben „Alles herunterladen (vom Gerät)“. Oder eine GPX-Datei mit Track über „Wegpunkte importieren“ öffnen. Ein im Konfigurator geladener Track erscheint hier automatisch.": "No track yet. Fetch from the device: above “Download everything (from device)”. Or open a GPX file with a track via “Import waypoints”. A track loaded in the configurator appears here automatically.",
	"Gerät per USB-Kabel, Bluetooth oder WLAN verbinden. Danach lassen sich alle Einstellungen ändern. Für WLAN muss das Gerät im selben Netz sein; seine Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "Connect the device via USB cable, Bluetooth or Wi-Fi. Afterwards all settings can be changed. For Wi-Fi the device must be on the same network; its address is shown on the device under Menu → Wi-Fi & Web.",
	"E-Paper leuchtet nicht selbst und lässt sich nicht dimmen; „dunkel“ zeigt den Schoner mit schwarzem Hintergrund. Das Bild bleibt auch ohne Strom stehen, der Schoner braucht also keinen Akku.": "E-paper does not glow by itself and cannot be dimmed; “dark” shows the screensaver with a black background. The image stays even without power, so the screensaver needs no battery.",
	"Erlaubt sind komplette Abbilder (*.factory.bin, an Adresse 0) und reine App-Dateien (*.bin, an Adresse 0x10000). Nur Dateien für den ESP32-S3 im ThinkNode M5 verwenden!": "Allowed are full images (*.factory.bin, at address 0) and plain app files (*.bin, at address 0x10000). Only use files for the ESP32-S3 in the ThinkNode M5!",
	"Gilt für die Seite in der Vorschau (Auge-Symbol links wählt die Seite). Leerer Text = Standardtext; Schalter zeigen dann automatisch ihren Zustand. Höchstens 2 Ebenen.": "Applies to the page in the preview (the eye icon on the left selects the page). Empty text = default text; switches then show their state automatically. At most 2 levels.",
	"Achtung: Mit der originalen Meshtastic-Firmware fehlen Kira-Funk, eigene Oberfläche, Navigation und Offline-Karte. Zurück zu ThinkKira geht jederzeit hier im Loader.": "Note: with the original Meshtastic firmware, Kira radio, the own interface, navigation and offline map are missing. You can go back to ThinkKira any time here in the loader.",
	"Das Gerät führt Punkt für Punkt in Luftlinie hin, nicht entlang von Wegen, und schaltet am Punkt automatisch zum nächsten. Punkte deshalb an Abzweigungen setzen.": "The device guides you point by point in a straight line, not along paths, and switches to the next point automatically. So set points at junctions.",
	"Alle Daten sind übertragen, aber das Gerät hat den Abschluss nicht bestätigt. Gerät trennen, neu verbinden und unter Karte nachsehen.": "All data has been transferred, but the device did not confirm the finish. Disconnect the device, reconnect and check under Map.",
	"Das Gerät hat die Karte nicht gespeichert. Bitte nochmal übertragen – hilft das nicht, auf dem Gerät Tracks löschen (Platz) und neu starten.": "The device did not save the map. Please transfer again – if that does not help, delete tracks on the device (space) and restart.",
	"Die Karte im Gerät ist unvollständig (": "The map on the device is incomplete (",
	". Bitte nochmal übertragen.": ". Please transfer again.",
	"Mit „Weiter“ blätterst du in dieser Reihenfolge, mit „Zurück“ rückwärts (Tasten siehe unten). Mit dem Schalter vor jeder Seite schaltest du sie an oder aus.": "“Next” pages through in this order, “Back” goes backwards (buttons see below). The switch in front of each page turns it on or off.",
	"Nötig: Chrome oder Edge am Computer (für USB und Bluetooth). Lizenz GPL-3.0, Grundlage ist die Meshtastic-Firmware. Kartendaten © OpenStreetMap-Mitwirkende.": "Required: Chrome or Edge on a computer (for USB and Bluetooth). Licence GPL-3.0, based on the Meshtastic firmware. Map data © OpenStreetMap contributors.",
	"Gut lesbare E-Ink-Seiten: Start, Nachrichten, Navigation, Kompass, Karte, Knoten, Einstellungen. Auf Deutsch oder Englisch, frei gestaltbar im Designer.": "Easy-to-read e-ink pages: start, messages, navigation, compass, map, nodes, settings. In German or English, freely designable in the designer.",
	"Zweittaste 3 s halten startet den Countdown (jede Taste bricht ab). Dann geht der Text mit deiner Position an alle im Kanal, wiederholt bis zum Abbruch.": "Holding the second button for 3 s starts the countdown (any button cancels). Then the text with your position goes to everyone in the channel, repeated until cancelled.",
	"Das Gerät zeigt diese Tipps nach jedem Start nacheinander an, weiter mit einer Taste. Ohne Tipps startet es direkt. Die Meshtastic-Tipps sind entfernt.": "The device shows these tips one after another after every start, continue with a button. Without tips it starts directly. The Meshtastic tips are removed.",
	"Optional: Gerät verbinden, um sein Design zu laden und Änderungen live zu sehen. Für WLAN steht die Adresse auf dem Gerät unter Menü → WLAN & Web.": "Optional: connect a device to load its design and see changes live. For Wi-Fi, the address is shown on the device under Menu → Wi-Fi & Web.",
	"Automatik passt GPS an Navigation, Kompass und Ruhe an. Dazu Wandern, Tour, Basis, Nur Nachrichten und Maximal sparen. Verbrauch in %/h am Gerät. Akku-Anzeige in der Statuszeile.": "Automatic adapts GPS to navigation, compass and rest. Plus Hiking, Tour, Basic, Messages only and Max saving. Usage in %/h on the device. Battery indicator in the status bar.",
	"GPS alle 30 s, Bluetooth, WLAN und Licht aus. Für lange Touren mit Track: hält am längsten mit laufendem GPS. Verbinden danach nur noch per USB. Danach startet das Gerät neu.": "GPS every 30 s, Bluetooth, Wi-Fi and light off. For long tours with track: lasts longest with GPS running. Afterwards connect via USB only. The device then restarts.",
	"ThinkKira im Gerät antwortet nicht. Bitte Gerät neu starten (Taste lang drücken oder USB kurz trennen), neu verbinden und 10 Sekunden warten.": "ThinkKira on the device does not answer. Please restart the device (long press or unplug USB briefly), reconnect and wait 10 seconds.",
	"„Per WLAN verbinden“ drücken. Fragt der Browser nach Zugriff auf „Geräte im lokalen Netzwerk“: Zulassen. Das gilt dauerhaft für diese Seite.": "Press “Connect via Wi-Fi”. If the browser asks for access to “devices on your local network”: allow. This applies permanently for this page.",
	"Sendet einen Ping an alle direkt erreichbaren ThinkKira-Geräte (ohne Weiterleitung). Jede Antwort zeigt, wie gut beide Seiten sich hören.": "Sends a ping to all directly reachable ThinkKira devices (no relaying). Each answer shows how well both sides hear each other.",
	"Gerät und Computer sind im selben WLAN. WLAN ist am Gerät eingeschaltet (Konfigurator → Einstellungen → WLAN). Bluetooth ist dann aus.": "Device and computer are on the same Wi-Fi. Wi-Fi is turned on at the device (Configurator → Settings → Wi-Fi). Bluetooth is then off.",
	"Optional: Gerät verbinden, um Wegpunkte, Routen und Track auszutauschen. Die WLAN-Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "Optional: connect a device to exchange waypoints, routes and track. The Wi-Fi address is shown on the device under Menu → Wi-Fi & Web.",
	"Alle Wegpunkte, Routen und den Track IM GERÄT löschen? Das lässt sich nicht rückgängig machen. Hier im Browser bleibt alles erhalten.": "Delete all waypoints, routes and the track ON THE DEVICE? This cannot be undone. Everything stays here in the browser.",
	"ThinkKira ist eine eigene Firmware für das Elecrow ThinkNode M5: ein LoRa-Funkgerät mit E-Ink-Anzeige, GPS und langer Akkulaufzeit.": "ThinkKira is a custom firmware for the Elecrow ThinkNode M5: a LoRa radio with e-ink display, GPS and long battery life.",
	"Steht auf jeder Seite ganz oben. WLAN- und Bluetooth-Symbol erscheinen nur, solange eine Verbindung besteht.": "Shown at the top of every page. The Wi-Fi and Bluetooth icons only appear while connected.",
	"Diese Wegpunkte sind in diesem Browser gespeichert, getrennt vom Gerät. Löschen oder Zurücksetzen des Geräts ändert sie nicht.": "These waypoints are stored in this browser, separate from the device. Erasing or resetting the device does not change them.",
	"„Netze suchen“ lässt das Gerät die WLAN-Netze in der Nähe suchen (dauert ein paar Sekunden). Ist WLAN an, ist Bluetooth aus.": "“Scan networks” lets the device search for Wi-Fi networks nearby (takes a few seconds). When Wi-Fi is on, Bluetooth is off.",
	"Seiten, Startseite, Menüs, Tasten und Bildschirmschoner gestalten. Mit Live-Modus siehst du jede Änderung sofort am Gerät.": "Design pages, start page, menus, buttons and screensaver. With live mode you see every change on the device right away.",
	"Hier stellst du die Oberfläche des ThinkKira ein, mit oder ohne Gerät. Der Entwurf bleibt in diesem Browser gespeichert.": "Here you set up the ThinkKira interface, with or without a device. The draft stays saved in this browser.",
	"Neueste zuerst. „Ablauf“ zeigt, was im Gerät gerade lief, als es neu startete. Bei Problemen bitte diese Liste schicken.": "Newest first. “Sequence” shows what was running on the device when it restarted. If there are problems, please send this list.",
	"Meshtastic-kompatibel. Dazu „Kira-Funk“: ein eigenes Netz nur für ThinkKira-Geräte. Funk-Statistik und Reichweitentest.": "Meshtastic compatible. Plus “Kira radio”: a separate network only for ThinkKira devices. Radio statistics and range test.",
	"Das Gerät antwortet nicht auf die WLAN-Suche. Bitte zuerst die neueste ThinkKira-Firmware über den Loader aufspielen.": "The device does not answer the Wi-Fi scan. Please first install the latest ThinkKira firmware via the loader.",
	"Hier erscheinen Nachrichten, die ankommen, solange die Seite verbunden ist. Ältere stehen am Gerät unter Nachrichten.": "Messages that arrive while the page is connected appear here. Older ones are on the device under Messages.",
	"Bis zu 4 Wecker. Ohne gewählten Tag klingelt er einmal und schaltet sich dann aus. Eine Taste beendet das Klingeln.": "Up to 4 alarms. Without a chosen day it rings once and then turns itself off. A button stops the ringing.",
	"Mit allen Wegen passen etwa 15 × 15 km auf das Gerät, in Städten weniger. Weniger Haken = größeres Gebiet möglich.": "With all paths about 15 × 15 km fit on the device, less in cities. Fewer checkmarks = larger area possible.",
	"Wurde es abgelehnt: Schloss-Symbol links neben der Adresszeile → „Lokales Netzwerk“ → Zulassen, Seite neu laden.": "If it was denied: lock icon left of the address bar → “Local network” → Allow, reload the page.",
	"ist installiert. Das Gerät startet neu, die Verbindung ist getrennt. Für aktuelle Geräte-Infos „Gerät auslesen“.": "is installed. The device restarts, the connection is closed. For current device info use “Read device”.",
	"Der Ausschnitt war zu groß und wurde auf die Höchstgröße verkleinert. Ecken und Seiten lassen sich verschieben.": "The selection was too large and was reduced to the maximum size. Corners and sides can be moved.",
	"Klick auf die Karte (Fadenkreuz-Zeiger) setzt einen Wegpunkt. Wegpunkte bleiben in diesem Browser gespeichert.": "Click on the map (crosshair pointer) to set a waypoint. Waypoints stay saved in this browser.",
	"Firmware aufspielen: Gerät per USB-C anschließen, „USB“ klicken, „Installieren“. Vorher am besten ein Backup.": "Install firmware: connect the device via USB-C, click “USB”, “Install”. Best make a backup first.",
	"Noch keine Wegpunkte. Auf die Karte klicken, um einen zu setzen. Punkte lassen sich mit der Maus verschieben.": "No waypoints yet. Click on the map to set one. Points can be dragged with the mouse.",
	"Was auf der Startseite steht, von oben nach unten. Was nicht mehr auf den Bildschirm passt, wird weggelassen.": "What is on the start page, from top to bottom. Whatever no longer fits on the screen is left out.",
	"Gebiet wählen, Karte bauen lassen (höchstens 700 KB), dann direkt aufs Gerät laden oder als Datei speichern.": "Choose an area, have the map built (at most 700 KB), then load it straight onto the device or save it as a file.",
	"Karten für ganz Deutschland, ohne Internet auf dem Gerät. Eigene Gebiete baust du dir auf der Seite „Karte“.": "Maps for all of Germany, without internet on the device. You build your own areas on the “Map” page.",
	"Der USB-Anschluss ist belegt. Andere Programme oder Browser-Tabs mit dem Gerät schließen und neu verbinden.": "The USB port is busy. Close other programs or browser tabs using the device and reconnect.",
	"Keine Verbindung zum Bootloader. Kabel neu stecken; falls nötig die Taste beim Einstecken gedrückt halten.": "No connection to the bootloader. Replug the cable; if needed, hold the button while plugging in.",
	"Firmware wählen (normalerweise die neueste ThinkKira), dann oben „Installieren / Aktualisieren“ klicken.": "Choose a firmware (usually the latest ThinkKira), then click “Install / Update” above.",
	"Name, Funk-Region (EU_868), Kanäle und WLAN einstellen. Nachrichten lesen und schreiben, Knoten ansehen.": "Set name, radio region (EU_868), channels and Wi-Fi. Read and write messages, view nodes.",
	"Auf die Karte klicken – oder Karte verschieben und „Punkt hier setzen“ (Fadenkreuz in der Kartenmitte).": "Click on the map – or move the map and use “Set point here” (crosshair in the middle of the map).",
	"Dein Browser kann nicht auf USB oder Bluetooth zugreifen. Bitte Chrome oder Edge am Computer verwenden.": "Your browser cannot access USB or Bluetooth. Please use Chrome or Edge on a computer.",
	"Abstand nur, wenn beide ihre Position senden. Auf der Seite „Karte“ siehst du die Knoten mit Position.": "Distance only if both send their position. On the “Map” page you see the nodes with position.",
	"Ältere Version: nur nötig, wenn die neueste Probleme macht. Einstellungen können dabei verloren gehen.": "Older version: only needed if the latest one causes problems. Settings may be lost.",
	"KB). Gerät neu starten, neu verbinden und nochmal übertragen – es geht dann an dieser Stelle weiter.": "KB). Restart the device, reconnect and transfer again – it will continue from this point.",
	"Keine Antwort vom ThinkKira-Modul. Bitte die neueste ThinkKira-Firmware über den Loader aufspielen.": "No answer from the ThinkKira module. Please install the latest ThinkKira firmware via the loader.",
	"Tempo geschätzt aus Strecke und Zeit zwischen den Punkten (Luftlinie, Punkt alle ≥ 10 s und ≥ 10 m)": "Speed estimated from distance and time between points (straight line, a point every ≥ 10 s and ≥ 10 m)",
	"Innerhalb dieses Abstands meldet das Gerät „Ziel erreicht“ (Ton + LED) und beendet die Navigation.": "Within this distance the device reports “Target reached” (sound + LED) and ends the navigation.",
	"Live-Modus an: jede Änderung geht sofort aufs Gerät. Aus: erst mit „Design hochladen (ins Gerät)“.": "Live mode on: every change goes to the device right away. Off: only with “Upload design (to device)”.",
	"So sehen die Seiten im Standard-Design aus (Beispielwerte). Im Designer kannst du alles anpassen.": "This is how the pages look in the default design (sample values). You can adjust everything in the designer.",
	"Zu Wegpunkten und Knoten navigieren, Routen mit mehreren Punkten, Kompass, aufgezeichneter Track.": "Navigate to waypoints and nodes, routes with several points, compass, recorded tracks.",
	"KB) aufs Gerät laden? Eine vorhandene Offline-Karte wird ersetzt. Dauert per USB einige Minuten.": "KB) onto the device? An existing offline map will be replaced. Takes a few minutes via USB.",
	"Route navigieren/beenden: bei mehreren Routen Auswahl nach Name (Routen aus der Karte, ab 0.7.7)": "Navigate/end route: with several routes choose by name (routes from the map, from 0.7.7)",
	"Das Gerät antwortet, schickt aber keinen Track. Bitte Gerät neu starten und nochmal versuchen.": "The device answers but sends no track. Please restart the device and try again.",
	"Der gespeicherte Entwurf ließ sich nicht öffnen. Der Designer startet mit dem Standard-Design.": "The saved draft could not be opened. The designer starts with the default design.",
	"Der Track ist zu groß, um ihn im Browser zu behalten. Er wird nur bis zum Neuladen angezeigt.": "The track is too large to keep in the browser. It is only shown until the page is reloaded.",
	"GPS aus, Bluetooth an, Position nur stündlich. Für drinnen oder wenn kein Standort nötig ist.": "GPS off, Bluetooth on, position only hourly. For indoors or when no location is needed.",
	"Vom Gerät kommt gerade gar keine Antwort. Bitte trennen, neu verbinden und nochmal versuchen.": "No answer at all from the device right now. Please disconnect, reconnect and try again.",
	"Das Gerät antwortet nicht auf den Kartenstart. Bitte Gerät neu starten und erneut verbinden.": "The device does not answer the map start. Please restart the device and connect again.",
	"Wegpunkte und Routen planen, Track ansehen, eigene Offline-Karte bauen und aufs Gerät laden.": "Plan waypoints and routes, view tracks, build your own offline map and load it onto the device.",
	"Erscheinen auf dem Gerät unter Nachrichten → Antworten. Zeichen ; und | sind nicht erlaubt.": "Appear on the device under Messages → Replies. The characters ; and | are not allowed.",
	"USB, Bluetooth und WLAN. Konfigurator, Designer und Karte verbinden sich direkt im Browser.": "USB, Bluetooth and Wi-Fi. Configurator, designer and map connect directly in the browser.",
	"Für Deutschland: Region EU_868. Der eigene ThinkKira-Funkmodus kommt mit Firmware-Phase 2.": "For Germany: region EU_868. The own ThinkKira radio mode comes with firmware phase 2.",
	"GPS alle 30 s, Position alle 15 min, Bluetooth an. Für unterwegs mit Navigation und Track.": "GPS every 30 s, position every 15 min, Bluetooth on. For outings with navigation and track.",
	"Schalter „Punkte auf der Karte setzen“ einschalten und nacheinander auf die Karte klicken.": "Turn on the switch “Set points on the map” and click on the map one after another.",
	"Passt GPS an: Navigation/Kompass/Karte 2 s, Bedienen 2 min, Ruhe 15 min, Akku leer 30 min": "Adapts GPS: navigation/compass/map 2 s, in use 2 min, idle 15 min, battery low 30 min",
	"). Die Datei enthält Firmware, Einstellungen, Knoten und Schlüssel – sicher aufbewahren!": "). The file contains firmware, settings, nodes and keys – keep it safe!",
	"Gespeichert und ans Gerät übertragen. Es übernimmt die Einstellungen (startet ggf. neu).": "Saved and transferred to the device. It applies the settings (restarts if needed).",
	"Im Schlafmodus („Maximal sparen“) kann ein Wecker bis zu einige Minuten später klingeln.": "In sleep mode (“Max saving”) an alarm may ring up to a few minutes late.",
	"Regler bewegen oder auf die Linie bzw. einen Punkt zeigen, um Zeit und Strecke zu sehen.": "Move the slider or point at the line or a point to see time and distance.",
	"Der Browser hat den Zugriff verweigert. Seite über https öffnen und erneut versuchen.": "The browser denied access. Open the page via https and try again.",
	"Dieser Browser kann keine USB-Geräte ansprechen. Bitte Chrome oder Edge am PC nutzen.": "This browser cannot access USB devices. Please use Chrome or Edge on a computer.",
	"ThinkNode M5 per USB-C anschließen und „USB“ klicken. Danach erscheinen die Aktionen.": "Connect the ThinkNode M5 via USB-C and click “USB”. The actions appear afterwards.",
	". Ecken (1, 2) und Seiten lassen sich verschieben, bis die Höchstgröße erreicht ist.": ". Corners (1, 2) and sides can be moved until the maximum size is reached.",
	"Bitte die Adresse des Geräts eingeben (steht auf dem Gerät unter Menü → WLAN & Web).": "Please enter the device address (shown on the device under Menu → Wi-Fi & Web).",
	"Diese Version verlangt ein komplettes Löschen. Vorher „Backup erstellen“ empfohlen.": "This version requires a full erase. Making a backup first is recommended.",
	"Dieses Gerät speichert nur eine Route. Mehrere Routen mit Namen ab ThinkKira 0.7.9.": "This device stores only one route. Several named routes from ThinkKira 0.7.9.",
	"Jede Taste beendet den Bildschirmschoner. Am Gerät: Einstellungen → Anzeige & Töne.": "Any button ends the screensaver. On the device: Settings → Display & sounds.",
	"Bildschirmschoner: was er zeigt (Uhr, Logo mit Uhr/Datum/Name, Bild, Infos, Text)": "Screensaver: what it shows (clock, logo with clock/date/name, image, info, text)",
	"Erscheinen auf dem Gerät unter Nachrichten → Antworten. Eine Nachricht pro Zeile.": "Appear on the device under Messages → Replies. One message per line.",
	"Mit Wohnstraßen, Feld- oder Wanderwegen passt höchstens etwa 15 × 15 km (gewählt:": "With residential streets, field or hiking paths at most about 15 × 15 km fit (chosen:",
	"Das Gerät hat das Speichern der Route nicht bestätigt. Bitte nochmal versuchen.": "The device did not confirm saving the route. Please try again.",
	"Alle Einstellungen, Kanäle und den Namen als Datei sichern oder zurückspielen.": "Back up or restore all settings, channels and the name as a file.",
	"Bluetooth-Verbindung fehlgeschlagen. Gerät in der Nähe? Bluetooth am Gerät an?": "Bluetooth connection failed. Device nearby? Bluetooth on the device turned on?",
	"Zeitüberschreitung: Das Gerät antwortet nicht. Kabel prüfen und neu verbinden.": "Timeout: the device does not answer. Check the cable and reconnect.",
	"Die Sprache am Gerät stellst du jederzeit unter Menü → System → Sprache um.": "You can change the device language any time under Menu → System → Language.",
	"ThinkNode M5 per USB-C anschließen, oben „USB“ klicken und den Port wählen.": "Connect the ThinkNode M5 via USB-C, click “USB” above and choose the port.",
	"“ wurde zurückgespielt. Das Gerät startet neu, die Verbindung ist getrennt.": "” was restored. The device restarts, the connection is closed.",
	"Gespeichert. Falls nötig startet das Gerät neu – dann bitte neu verbinden.": "Saved. If needed the device restarts – then please reconnect.",
	"Navigation pausieren/fortsetzen (nur sichtbar, wenn eine läuft, ab 0.7.9)": "Pause/resume navigation (only visible while one is running, from 0.7.9)",
	"OK;Ja;Nein;Bin unterwegs;Komme gleich;Alles gut;Wo bist du?;Brauche Hilfe": "OK;Yes;No;On my way;Coming soon;All good;Where are you?;Need help",
	"– zu groß, höchstens etwa 80 × 90 km. Ecken oder Seiten zusammenschieben.": "– too large, at most about 80 × 90 km. Push corners or sides together.",
	"Das Gerät verbindet sich noch. Bitte warten, bis oben „verbunden“ steht.": "The device is still connecting. Please wait until “connected” is shown above.",
	"GPS, Bluetooth und Schlafmodus wurden von Hand oder per App eingestellt.": "GPS, Bluetooth and sleep mode were set by hand or via the app.",
	"SOS mit Position an alle (Taste lange drücken), Wecker und Erinnerungen.": "SOS with position to everyone (long press), alarm clock and reminders.",
	"geht nur in Chrome oder Edge am Computer. Alternativ per WLAN verbinden.": "only works in Chrome or Edge on a computer. Alternatively connect via Wi-Fi.",
	"nicht gefunden – auf dem Gerät läuft keine (aktuelle) ThinkKira-Firmware": "not found – the device is not running a (current) ThinkKira firmware",
	"Alle Wegpunkte hier im Browser entfernen? Das Gerät bleibt unverändert.": "Remove all waypoints here in the browser? The device stays unchanged.",
	"Neue Versionen lädt das Gerät selbst über WLAN: Menü → System → Update.": "The device downloads new versions itself via Wi-Fi: Menu → System → Update.",
	"Bildschirmschoner hell oder dunkel (weißer oder schwarzer Hintergrund)": "Screensaver light or dark (white or black background)",
	"Das Gerät hat den Kartenempfang abgebrochen. Bitte nochmal übertragen.": "The device aborted the map transfer. Please transfer again.",
	"Das Gerät hat seine Wegpunkte noch nicht geschickt. Bitte kurz warten.": "The device has not sent its waypoints yet. Please wait a moment.",
	"Das neueste Release konnte nicht geladen werden. Backup geht trotzdem.": "The latest release could not be loaded. Backup still works.",
	"GPS aus, Bluetooth an, Position nur stündlich. Nachrichten wie gewohnt": "GPS off, Bluetooth on, position only hourly. Messages as usual",
	". Für Karten bitte zuerst im Loader die neueste Version installieren.": ". For maps, please first install the latest version in the loader.",
	"Für Karten bitte zuerst im Loader die neueste ThinkKira installieren.": "For maps, please first install the latest ThinkKira in the loader.",
	"KB, höchstens 700 KB passen. Gebiet verkleinern oder Haken entfernen.": "KB, at most 700 KB fit. Make the area smaller or remove checkmarks.",
	"Routen kann das Gerät ab ThinkKira 0.7.7. Bitte zuerst aktualisieren.": "Routes need ThinkKira 0.7.7 or later on the device. Please update first.",
	"GPS aus, Bluetooth und WLAN aus, Schlafmodus (Funk und Tasten wecken": "GPS off, Bluetooth and Wi-Fi off, sleep mode (radio and buttons wake",
	"Das Gerät hat nicht auf alles geantwortet. Bitte nochmal versuchen.": "The device did not answer everything. Please try again.",
	"Gerät startet neu. Verbindung getrennt. Bitte danach neu verbinden.": "Device is restarting. Connection closed. Please reconnect afterwards.",
	"Das Gerät hat sein Design noch nicht geschickt. Bitte kurz warten.": "The device has not sent its design yet. Please wait a moment.",
	"Ein Untermenü ist leer. Bitte Einträge hinzufügen oder es löschen.": "A submenu is empty. Please add entries or delete it.",
	"Es gibt ungespeicherte Änderungen. Trotzdem trennen und verwerfen?": "There are unsaved changes. Disconnect and discard anyway?",
	"Wegpunkt: Aktion nicht möglich (voll, ungültig oder nicht gefunden": "Waypoint: action not possible (full, invalid or not found",
	"Die Verbindung ist schon offen. Erst trennen, dann neu verbinden.": "The connection is already open. Disconnect first, then reconnect.",
	"Ecke 1 ist gesetzt. Jetzt die gegenüberliegende Ecke 2 anklicken.": "Corner 1 is set. Now click the opposite corner 2.",
	"GPS alle 5 min, Position alle 30 min, Bluetooth an. Guter Alltag.": "GPS every 5 min, position every 30 min, Bluetooth on. Good for everyday use.",
	"und die Zertifikats-Warnung bestätigen (Erweitert → Weiter zu …).": "and confirm the certificate warning (Advanced → Proceed to …).",
	"Gespeichert. Das Gerät startet neu – danach bitte neu verbinden.": "Saved. The device restarts – please reconnect afterwards.",
	"Volles Auffrischen (kurzes Schwarz-Weiß-Blinken gegen Schlieren)": "Full refresh (short black-white flash against ghosting)",
	"Das Gebiet ist zu groß. Bitte höchstens etwa 80 × 90 km wählen.": "The area is too large. Please choose at most about 80 × 90 km.",
	"Design übertragen. Das Gerät zeigt die neue Oberfläche sofort.": "Design transferred. The device shows the new interface right away.",
	"Meshtastic (Standard, kompatibel mit allen Meshtastic-Geräten)": "Meshtastic (default, compatible with all Meshtastic devices)",
	"Wegpunkte, Routen und Track bearbeitest du im Bereich „Karte“.": "You edit waypoints, routes and track in the “Map” section.",
	"). Bitte auf dem Gerät welche löschen oder weniger auswählen.": "). Please delete some on the device or select fewer.",
	"--- Verbindung weg (Neustart?), Log wartet auf das Gerät ---": "--- Connection lost (restart?), log is waiting for the device ---",
	"Am Gerät: Navigation → Menü → „Navigation zu …“ → „Route …“.": "On the device: Navigation → Menu → “Navigate to …” → “Route …”.",
	"erst am Rand (Ausschnitt springt, wenn du fast am Rand bist)": "only at the edge (view jumps when you are near the edge)",
	"Die Schnellantworten in der Datei fehlen oder sind zu lang.": "The quick replies in the file are missing or too long.",
	"Ecke 2 ist gesetzt. Die Ecken lassen sich noch verschieben.": "Corner 2 is set. The corners can still be moved.",
	"Das Bild des Bildschirmschoners in der Datei ist ungültig.": "The screensaver image in the file is invalid.",
	"Hochladen über den Konfigurator: ThinkKira → Offline-Karte": "Upload via the configurator: ThinkKira → Offline map",
	"Die Schnellantworten sind zusammen zu lang. Bitte kürzen.": "The quick replies are too long together. Please shorten them.",
	"Gerät vorher komplett löschen (löscht alle Einstellungen)": "Fully erase the device first (deletes all settings)",
	"Schon vorhandene Wegpunkte werden nicht doppelt angelegt.": "Waypoints that already exist are not added twice.",
	"Die Adresse steht auf dem Gerät unter Menü → WLAN & Web.": "The address is shown on the device under Menu → Wi-Fi & Web.",
	"„Weiter / nächster Eintrag“ muss auf einer Taste liegen.": "“Next / next entry” must be on a button.",
	"Alle Einstellungen auf Werkseinstellungen zurücksetzen?": "Reset all settings to factory defaults?",
	"Gerät: Seiten, Startseite, Tasten und Menüs übernommen.": "Device: pages, start page, buttons and menus applied.",
	"Vor dem ersten Aufspielen am besten „Backup erstellen“.": "Before the first install, best use “Create backup”.",
	"Einschalten im Konfigurator unter Einstellungen → WLAN": "Turn on in the configurator under Settings → Wi-Fi",
	"Nur falls es so nicht klappt (älterer Browser): einmal": "Only if it does not work this way (older browser): once",
	"„Menü öffnen / auswählen“ muss auf einer Taste liegen.": "“Open menu / select” must be on a button.",
	"Die Datei ist keine gültige Design-Datei (kein JSON).": "The file is not a valid design file (no JSON).",
	"Die Startseiten-Bausteine in der Datei sind ungültig.": "The start page blocks in the file are invalid.",
	"Ecke 1 ist gesetzt (grüne 1). Jetzt Ecke 2 anklicken.": "Corner 1 is set (green 1). Now click corner 2.",
	"Das Gerät quittiert seit 90 Sekunden nicht mehr (bei": "The device has not acknowledged for 90 seconds (at",
	"Navigieren zu … (feste Liste: Wegpunkt/Knoten/Route)": "Navigate to … (fixed list: waypoint/node/route)",
	"Hochladen: Konfigurator → ThinkKira → Offline-Karte": "Upload: configurator → ThinkKira → Offline map",
	"Kein Menü – langes Drücken zeigt dann einen Hinweis": "No menu – a long press then shows a hint",
	"Volles Auffrischen (Blinken): aus/selten/normal/oft": "Full refresh (flash): off/rarely/normal/often",
	"km). Gebiet verkleinern oder diese Haken entfernen.": "km). Make the area smaller or remove these checkmarks.",
	"GPS alle 5 min, Position alle 30 min, Bluetooth an": "GPS every 5 min, position every 30 min, Bluetooth on",
	"Karte folgt: immer / erst am Rand / nie (ab 0.7.8)": "Map follows: always / only at the edge / never (from 0.7.8)",
	"Navigation stoppen (nur sichtbar, wenn eine läuft)": "Stop navigation (only visible while one is running)",
	"Protokoll kopiert – bitte an Sven/Claude schicken.": "Log copied – please send it to Sven/Claude.",
	"Updater fehlt: einmal über den Loader installieren": "Updater missing: install once via the loader",
	"Das Gebiet wurde auf die erlaubte Größe begrenzt.": "The area was limited to the allowed size.",
	"Den Entwurf auf das Standard-Design zurücksetzen?": "Reset the draft to the default design?",
	"Die Menüs sind zu groß. Bitte Einträge entfernen.": "The menus are too large. Please remove entries.",
	"Die Seiten-Reihenfolge in der Datei ist ungültig.": "The page order in the file is invalid.",
	"Eigener Text (für „Eigener Text“, ; = neue Zeile)": "Own text (for “Own text”, ; = new line)",
	"GPS alle 30 s, Position alle 15 min, Bluetooth an": "GPS every 30 s, position every 15 min, Bluetooth on",
	"In der Datei sind keine Wegpunkte und kein Track.": "The file contains no waypoints and no track.",
	"OpenStreetMap-Server ausgelastet, neuer Versuch (": "OpenStreetMap server busy, retrying (",
	"Das Menü der Einstellungen darf nicht leer sein.": "The settings menu must not be empty.",
	"getrennt – das Gerät kann jetzt abgezogen werden": "disconnected – the device can be unplugged now",
	"Das Menü der Einstellungen darf nicht leer sein": "The settings menu must not be empty",
	"Erste Ecke des Gebiets auf der Karte anklicken.": "Click the first corner of the area on the map.",
	"Kartendaten © OpenStreetMap-Mitwirkende (ODbL).": "Map data © OpenStreetMap contributors (ODbL).",
	"Lese Chip, Speicher und installierte Firmware …": "Reading chip, memory and installed firmware …",
	"Menü dieser Seite auf den Standard zurücksetzen": "Reset this page's menu to the default",
	"Original Meshtastic (ohne ThinkKira-Funktionen)": "Original Meshtastic (without ThinkKira features)",
	"Wegpunkt: nicht gespeichert (voll oder ungültig": "Waypoint: not saved (full or invalid",
	"Die Tipps sind zusammen zu lang. Bitte kürzen.": "The tips are too long together. Please shorten them.",
	"Die geladene Datei ist keine gültige Firmware.": "The loaded file is not a valid firmware.",
	"Im Live-Modus geht das auch sofort aufs Gerät.": "In live mode this goes to the device right away.",
	"Inhalt geändert – bitte „Karte bauen“ drücken.": "Contents changed – please press “Build map”.",
	"Kira-Funk (eigenes Netz, nur ThinkKira-Geräte)": "Kira radio (own network, ThinkKira devices only)",
	"Mindestens eine Schnellantwort wird gebraucht.": "At least one quick reply is needed.",
	"Wegpunkte übernommen: eine Route hat höchstens": "Waypoints taken over: a route has at most",
	"Zum Aufs-Gerät-Laden oben das Gerät verbinden.": "To load onto the device, connect the device above.",
	"Karte: Daten konnten nicht geschrieben werden": "Map: data could not be written",
	"nicht gefunden – Gerät ist leer oder gelöscht": "not found – device is empty or erased",
	"Wegpunkte, Routen und Track im Gerät löschen": "Delete waypoints, routes and track on the device",
	"Das ist keine ThinkKira-Kartendatei (.tkm).": "This is not a ThinkKira map file (.tkm).",
	"Infos (Uhr, Akku, Nachrichten, GPS, Wecker)": "Info (clock, battery, messages, GPS, alarm)",
	"Kein WLAN: in den Einstellungen einschalten": "No Wi-Fi: turn it on in the settings",
	"WLAN-Netze gefunden. Bitte unten auswählen.": "Wi-Fi networks found. Please choose below.",
	"Wegpunkte, Routen und Track vom Gerät holen": "Fetch waypoints, routes and track from the device",
	"📍 = passt zur aktuellen Position des Geräts": "📍 = matches the current position of the device",
	"Das Gerät kennt noch keine anderen Knoten.": "The device does not know any other nodes yet.",
	"Designer: ungültiger Wert, Rest übernommen": "Designer: invalid value, rest applied",
	"Die Datei ist keine ESP32-Firmware (.bin).": "The file is not an ESP32 firmware (.bin).",
	"Die Ortssuche ist gerade nicht erreichbar.": "The place search is not reachable right now.",
	"Noch keine Nachrichten in diesem Gespräch.": "No messages in this conversation yet.",
	"Tipps brauchen ThinkKira 0.4.4 oder neuer.": "Tips need ThinkKira 0.4.4 or newer.",
	"Verbindung verloren (Gerät neu gestartet?)": "Connection lost (device restarted?)",
	"nie (nur über Menü „Zur eigenen Position“)": "never (only via menu “To own position”)",
	"Das neueste Release ist nicht erreichbar.": "The latest release is not reachable.",
	"Gerät ausgelesen. Nichts wurde verändert.": "Device read. Nothing was changed.",
	"Gerät wird komplett gelöscht (ca. 20 s) …": "Device is being fully erased (approx. 20 s) …",
	"Ping gesendet. Antworten erscheinen hier.": "Ping sent. Answers appear here.",
	"Umweltsensor (Temperatur, Feuchte, Druck)": "Environment sensor (temperature, humidity, pressure)",
	"Wird von GPS und App automatisch gestellt": "Set automatically by GPS and app",
	"Alle Wegpunkte sind schon auf dem Gerät.": "All waypoints are already on the device.",
	"Bitte mindestens einen Inhalt auswählen.": "Please select at least one content type.",
	"Bitte zuerst eine Firmware-Datei wählen.": "Please choose a firmware file first.",
	"Die Datei ist kein vollständiges Backup.": "The file is not a complete backup.",
	"Neustart-Protokoll (für die Fehlersuche)": "Restart log (for troubleshooting)",
	"Adresse für „Per WLAN verbinden“ merken": "Remember address for “Connect via Wi-Fi”",
	"Das Gerät hat das Ende nicht bestätigt.": "The device did not confirm the end.",
	"Datei ist keine gültige ThinkKira-Karte": "File is not a valid ThinkKira map",
	"Im Gerät sind keine Tracks gespeichert.": "No tracks are stored on the device.",
	"ThinkKira antwortet nicht (get). Status": "ThinkKira does not answer (get). Status",
	"WLAN am Gerät: an, aber nicht verbunden": "Wi-Fi on the device: on, but not connected",
	"Die Datei ist keine gültige GPX-Datei.": "The file is not a valid GPX file.",
	"Eigenes Bild (200 × 200, schwarz/weiß)": "Own image (200 × 200, black/white)",
	"Navigation/Kompass/Karte: GPS alle 2 s": "Navigation/compass/map: GPS every 2 s",
	"OpenStreetMap-Daten nicht erreichbar (": "OpenStreetMap data not reachable (",
	"Punkte kann das Gerät nicht speichern.": "points cannot be stored by the device.",
	"Teilnehmer stumm (leitet nicht weiter)": "Client mute (does not relay)",
	"Tipps konnten nicht gespeichert werden": "Tips could not be saved",
	"Das Gerät hat noch keine GPS-Position": "The device has no GPS position yet",
	"Das ist keine ThinkKira-Design-Datei.": "This is not a ThinkKira design file.",
	"Diese Firmware kann keine WLAN-Suche.": "This firmware cannot scan for Wi-Fi.",
	"Eigene Firmware-Datei (.bin) vom PC …": "Own firmware file (.bin) from PC …",
	"Es gibt noch keine Route mit Punkten.": "There is no route with points yet.",
	"Es sind noch keine Wegpunkte gesetzt.": "No waypoints have been set yet.",
	"In der Datei ist keine Route (GPX mit": "The file contains no route (GPX with",
	"Wegpunkte und Routen aufs Gerät laden": "Load waypoints and routes onto the device",
	"Amateurfunk-Lizenz (unverschlüsselt)": "Amateur radio licence (unencrypted)",
	"Bild konnte nicht gespeichert werden": "Image could not be saved",
	"Bildschirmschoner: aus/1/5/15/30 min": "Screensaver: off/1/5/15/30 min",
	"Bluetooth-Symbol (nur wenn verbunden)": "Bluetooth icon (only when connected)",
	"Karte am Gerät folgt deiner Position": "Map on the device follows your position",
	"Keine neuen Wegpunkte auf dem Gerät.": "No new waypoints on the device.",
	"Menü konnte nicht gespeichert werden": "Menu could not be saved",
	"Abschluss ohne Bestätigung, Versuch": "Finish without confirmation, attempt",
	"Braucht ThinkKira 0.6.0 oder neuer.": "Needs ThinkKira 0.6.0 or newer.",
	"Braucht ThinkKira 0.7.0 oder neuer.": "Needs ThinkKira 0.7.0 or newer.",
	"Die Offline-Karte im Gerät löschen?": "Delete the offline map on the device?",
	"Die bisherige Firmware läuft weiter": "The previous firmware keeps running",
	"Erste Ecke auf der Karte anklicken.": "Click the first corner on the map.",
	"Im Konfigurator: Per WLAN verbinden": "In the configurator: connect via Wi-Fi",
	"Navigieren zu Wegpunkt … (ab 0.7.9)": "Navigate to waypoint … (from 0.7.9)",
	"Sprache Deutsch/Englisch (ab 0.8.3)": "Language German/English (from 0.8.3)",
	"Sprache am Gerät wird eingestellt …": "Setting the language on the device …",
	"hat beim Auslesen nicht geantwortet": "did not answer while reading",
	"). Bitte später nochmal versuchen.": "). Please try again later.",
	"Bildschirmschoner: ungültige Werte": "Screensaver: invalid values",
	"Datei konnte nicht angelegt werden": "File could not be created",
	"Design hochladen (in den Designer)": "Upload design (into the designer)",
	"Lese Geräte-Infos vor dem Update …": "Reading device info before the update …",
	"Losgehen, dann dreht sich die Rose": "Start walking and the rose turns",
	"Route auf dem Gerät gelöscht. Noch": "Route deleted on the device. Remaining",
	"So klappt die Verbindung per WLAN:": "How the Wi-Fi connection works:",
	"Umweltsensor an/aus (BME280 o. ä.)": "Environment sensor on/off (BME280 or similar)",
	"Warte auf den Start der Firmware …": "Waiting for the firmware to start …",
	"Anderes Netz (manuell eingeben) …": "Other network (enter manually) …",
	"Bitte zuerst das Gerät verbinden.": "Please connect the device first.",
	"Chrome oder Edge am PC verwenden.": "Use Chrome or Edge on a computer.",
	"Das Gerät hat schon diesen Stand.": "The device already has this state.",
	"Das Profil ist schon eingestellt.": "The profile is already set.",
	"Kartenstart ohne Antwort, Versuch": "Map start without answer, attempt",
	"Navigieren zu Knoten … (ab 0.7.9)": "Navigate to node … (from 0.7.9)",
	"Ping konnte nicht gesendet werden": "Ping could not be sent",
	"Von Hand oder per App eingestellt": "Set by hand or via app",
	"WLAN am Gerät: verbunden, Adresse": "Wi-Fi on the device: connected, address",
	"Wegpunkte: Löschen fehlgeschlagen": "Waypoints: delete failed",
	"Der Modus ist schon eingestellt.": "The mode is already set.",
	"Der Track kam nur teilweise an (": "The track arrived only partly (",
	"Design herunterladen (vom Gerät)": "Download design (from device)",
	"Frage die laufende Firmware ab …": "Querying the running firmware …",
	"Karte verschieben (Tasten-Modus)": "Move map (button mode)",
	"Updater lässt sich nicht starten": "Updater cannot be started",
	"für „Per WLAN verbinden“ gemerkt": "remembered for “Connect via Wi-Fi”",
	"Akku fast leer: GPS alle 30 min": "Battery low: GPS every 30 min",
	"Alles herunterladen (vom Gerät)": "Download everything (from device)",
	"Auf dem Gerät ist nur Platz für": "The device only has room for",
	"Ausrichtung Norden/Laufrichtung": "Orientation north/heading",
	"Das Gerät nimmt keine Daten an.": "The device does not accept data.",
	"Ecke 1 – ziehen zum Verschieben": "Corner 1 – drag to move",
	"Ecke 2 – ziehen zum Verschieben": "Corner 2 – drag to move",
	"Eine Nachricht pro Zeile, z. B.": "One message per line, e.g.",
	"Intelligent: min. Intervall (s)": "Smart: min. interval (s)",
	"Keine Antwort von der Firmware.": "No answer from the firmware.",
	"Zur Seite Navigation (ab 0.7.9)": "To the Navigation page (from 0.7.9)",
	"– erst „Netze suchen“ klicken –": "– first click “Scan networks” –",
	"Auf letzte Nachricht antworten": "Reply to last message",
	"Bildschirm & Bildschirmschoner": "Screen & screensaver",
	"Bildschirmschoner jetzt zeigen": "Show screensaver now",
	"Die Route braucht einen Namen.": "The route needs a name.",
	"Eigene Offline-Karte erstellen": "Create your own offline map",
	"Keine Wegpunkte zum Hochladen.": "No waypoints to upload.",
	"Licht: aus / bei Taste / immer": "Light: off / on button / always",
	"Routen auf dem Gerät gelöscht.": "routes deleted on the device.",
	"SOS beendet - alles in Ordnung": "SOS ended - all OK",
	"SOS-Einstellungen gespeichert.": "SOS settings saved.",
	"ThinkKira (neueste, empfohlen)": "ThinkKira (latest, recommended)",
	"Track-Punkte vom Gerät geholt.": "track points fetched from the device.",
	"Ungelesene Nachrichten (Brief)": "Unread messages (envelope)",
	"Update suchen und installieren": "Search for and install update",
	"WLAN-Symbol (nur wenn verbunden)": "Wi-Fi icon (only when connected)",
	"Zeichen). Bitte nochmal holen.": "characters). Please fetch it again.",
	"z. B. Gehört Sven; Tel. 0170 …": "e.g. Belongs to Sven; phone 0170 …",
	"4,2 km/h  ·  Richtung aus GPS": "4.2 km/h  ·  direction from GPS",
	"Auf Akku ausschalten nach (s)": "On battery shut down after (s)",
	"Auf dem Gerät läuft ThinkKira": "The device is running ThinkKira",
	"Bahnhöfe, Apotheken, Kliniken": "Stations, pharmacies, clinics",
	"Daten empfangen, baue Karte …": "Data received, building map …",
	"Die Statuszeile ist ungültig.": "The status bar is invalid.",
	"Intelligent: min. Abstand (m)": "Smart: min. distance (m)",
	"KB). Am Gerät: Seite „Karte“.": "KB). On the device: page “Map”.",
	"Keine Nachricht zum Antworten": "No message to reply to",
	"Knotenliste (mit Knoten-Menü)": "Node list (with node menu)",
	"Noch nicht vom Gerät geladen.": "Not loaded from the device yet.",
	"Seitenwechsel automatisch (s)": "Auto page change (s)",
	"Text (Zeilenumbrüche erlaubt)": "Text (line breaks allowed)",
	"ThinkKira-Antworten (zuletzt:": "ThinkKira answers (last:",
	"Uhrzeit, Zeitzone, Sommerzeit": "Time, time zone, daylight saving",
	"Version gerade nicht abrufbar": "Version not available right now",
	"WLAN & Web (Adresse anzeigen)": "Wi-Fi & Web (show address)",
	"Zufalls-PIN (auf dem Display)": "Random PIN (on the display)",
	"leer / keine gültige Firmware": "empty / no valid firmware",
	". Bitte draußen kurz warten.": ". Please wait outside for a moment.",
	"Bildschirm jetzt auffrischen": "Refresh screen now",
	"Danach startet ThinkKira neu": "ThinkKira restarts afterwards",
	"Design hochladen (ins Gerät)": "Upload design (to device)",
	"Frequenz überschreiben (MHz)": "Override frequency (MHz)",
	"GPS-Symbol (voll = Position)": "GPS icon (filled = position)",
	"Im Track ist erst ein Punkt.": "The track has only one point so far.",
	"Installieren / Aktualisieren": "Install / Update",
	"Keine Offline-Karte im Gerät": "No offline map on the device",
	"Lang drücken öffnet das Menü": "Long press opens the menu",
	"Position unbekannt (kein GPS": "Position unknown (no GPS",
	"Sichtbaren Ausschnitt nehmen": "Use visible area",
	"Uhr lässt sich nicht stellen": "Clock cannot be set",
	"Unter freiem Himmel warten …": "Wait under open sky …",
	"Zur Seite Kompass (ab 0.7.9)": "To the Compass page (from 0.7.9)",
	"immer (Ausschnitt läuft mit)": "always (view moves along)",
	"selten (alle 30 Bildwechsel)": "rarely (every 30 screen changes)",
	"weitere Wegpunkte (höchstens": "more waypoints (at most",
	"“ hier im Browser entfernen?": "” here in the browser?",
	"Alles hochladen (ins Gerät)": "Upload everything (to device)",
	"Bild des Bildschirmschoners": "Screensaver image",
	"Gebiet auf der Karte wählen": "Choose area on the map",
	"Gerät: Änderung übertragen.": "Device: change transferred.",
	"Jetzt: eigene Einstellungen": "Now: custom settings",
	"Knoten-Info senden alle (s)": "Send node info every (s)",
	"Licht: immer an ↔ bei Taste": "Light: always on ↔ on button",
	"Punkte auf der Karte setzen": "Set points on the map",
	"Track (aufgezeichneter Weg)": "Track (recorded path)",
	"Tracks verwalten (ab 0.8.3)": "Manage tracks (from 0.8.3)",
	"© OpenStreetMap-Mitwirkende": "© OpenStreetMap contributors",
	"(Inhalt wie auf dem Gerät)": "(contents as on the device)",
	"Adresse des Geräts im WLAN": "Device address on Wi-Fi",
	"Alle Einstellungen sichern": "Back up all settings",
	"Als Datei speichern (.tkm)": "Save as file (.tkm)",
	"Beide Flanken (aktiv HIGH)": "Both edges (active HIGH)",
	"Bitte einen Text eingeben.": "Please enter a text.",
	"Die Navigation ist beendet": "Navigation has ended",
	"Dieses Gerät hat kein WLAN": "This device has no Wi-Fi",
	"Doppeltippen = Tastendruck": "Double tap = button press",
	"Erlaube MQTT-Weiterleitung": "Allow MQTT forwarding",
	"Es gibt schon eine Route „": "There already is a route “",
	"Geräte-Telemetrie alle (s)": "Device telemetry every (s)",
	"Karte aufs Gerät geladen (": "Map loaded onto the device (",
	"Kein Menü auf dieser Seite": "No menu on this page",
	"Keine Route auf dem Gerät.": "No route on the device.",
	"Keine Route zum Hochladen.": "No route to upload.",
	"Keine Tipps mehr im Gerät.": "No more tips on the device.",
	"Keine WLAN-Netze gefunden.": "No Wi-Fi networks found.",
	"Lade OpenStreetMap-Daten …": "Loading OpenStreetMap data …",
	"Navigation nicht verfügbar": "Navigation not available",
	"Navigation zur Kartenmitte": "Navigate to map center",
	"Nicht genug Platz im Gerät": "Not enough space on the device",
	"Schnellnachrichten (Modul)": "Canned messages (module)",
	"Sicherung wiederherstellen": "Restore backup",
	"Signal: noch nichts gehört": "Signal: nothing heard yet",
	"ThinkKira antwortet nicht.": "ThinkKira does not answer.",
	"ThinkKira – Geräte-Infos (": "ThinkKira – device info (",
	"Umwelt-Telemetrie alle (s)": "Environment telemetry every (s)",
	"Umweltsensor an (Neustart)": "Environment sensor on (restart)",
	"Umweltsensor aus (Neustart": "Environment sensor off (restart",
	"Undefinierte Pins erlauben": "Allow undefined pins",
	"Verbindung fehlgeschlagen:": "Connection failed:",
	"Verlauf: Zeitfenster (min)": "History: time window (min)",
	"Wegpunkte werden gelesen …": "Reading waypoints …",
	"Zur Kartenmitte navigieren": "Navigate to map center",
	"Zur Seite Karte (ab 0.7.9)": "To the Map page (from 0.7.9)",
	"Zurück / eine Ebene zurück": "Back / one level up",
	"Ältere ThinkKira-Versionen": "Older ThinkKira versions",
	"“ hier im Browser löschen?": "” here in the browser?",
	"Ausrichtung: Laufrichtung": "Orientation: heading",
	"Baue Karte (Vereinfachung": "Building map (simplification",
	"Beide Flanken (aktiv LOW)": "Both edges (active LOW)",
	"Bildschirmschoner starten": "Start screensaver",
	"Chinesisch (traditionell)": "Chinese (traditional)",
	"Design vom Gerät geladen.": "Design loaded from device.",
	"Design-Datei gespeichert.": "Design file saved.",
	"Download fehlgeschlagen (": "Download failed (",
	"Gesundheitswerte alle (s)": "Health values every (s)",
	"Gesundheitswerte anzeigen": "Show health values",
	"Infos als Datei speichern": "Save info as file",
	"Knoten hat keine Position": "Node has no position",
	"Noch keine Werte geladen.": "No values loaded yet.",
	"Ort suchen, z. B. Potsdam": "Search place, e.g. Potsdam",
	"Punkten vom Gerät geholt.": "points fetched from the device.",
	"Routen geladen (höchstens": "routes loaded (at most",
	"Standard wiederherstellen": "Restore default",
	"Umbenennen fehlgeschlagen": "Rename failed",
	"Umweltsensor an (Neustart": "Environment sensor on (restart",
	"Wander-, Fuß- und Radwege": "Hiking, foot and cycle paths",
	"Weit / schnell (Standard)": "Long / fast (default)",
	"Weiter / nächster Eintrag": "Next / next entry",
	"braucht eine Überschrift.": "needs a heading.",
	"dunkel (weiß auf schwarz)": "dark (white on black)",
	"km/h  ·  Richtung aus GPS": "km/h  ·  direction from GPS",
	"· Bildwechsel seit Start:": "· screen changes since start:",
	"--- wieder verbunden ---": "--- reconnected ---",
	"Alle, ohne Entschlüsseln": "All, without decrypting",
	"Alles löschen (im Gerät)": "Delete everything (on device)",
	"Ausrichtung: Norden oben": "Orientation: north up",
	"Bedienen: GPS alle 2 min": "In use: GPS every 2 min",
	"Bei Nachricht: Vibration": "On message: vibration",
	"Bildschirmschoner zeigen": "Show screensaver",
	"Bluetooth aus (Neustart)": "Bluetooth off (restart)",
	"Chinesisch (vereinfacht)": "Chinese (simplified)",
	"Die Tipps sind ungültig.": "The tips are invalid.",
	"Die Überschrift von Tipp": "The heading of tip",
	"Ein: BME280 & Co. am I2C": "On: BME280 & co. on I2C",
	"Energiesparprofil wählen": "Choose power saving profile",
	"Fehlerprotokoll kopieren": "Copy error log",
	"Gerät: Tipps übernommen.": "Device: tips applied.",
	"Karte nicht erreichbar (": "Map not reachable (",
	"Konsolen-Port übernehmen": "Take over console port",
	"Position senden alle (s)": "Send position every (s)",
	"Routen vom Gerät geholt.": "routes fetched from the device.",
	"Schoner hell oder dunkel": "Saver light or dark",
	"Signal: -92 dBm (vor 2m)": "Signal: -92 dBm (2m ago)",
	"Speichern & Weiterleiten": "Store & forward",
	"Standard für diese Seite": "Default for this page",
	"Tastenbelegung ungültig.": "Invalid button assignment.",
	"Track im Gerät gelöscht.": "Track deleted on the device.",
	"Tracks im Gerät anzeigen": "Show tracks on the device",
	"Verbinde mit dem Gerät …": "Connecting to the device …",
	"Vorschau des Bildschirms": "Screen preview",
	"– ziehen zum Verschieben": "– drag to move",
	"Alle Punkte der Route „": "Remove all points of the route “",
	"Bluetooth aus (Neustart": "Bluetooth off (restart",
	"Firmware wird geladen …": "Loading firmware …",
	"Gesundheitswerte messen": "Measure health values",
	"Haupttaste lang (0,5 s)": "Main button long (0.5 s)",
	"KB von höchstens 700 KB": "KB of at most 700 KB",
	"Keine gültige Sicherung": "No valid backup",
	"Keine neuen Nachrichten": "No new messages",
	"Log als Datei speichern": "Save log as file",
	"Menü öffnen / auswählen": "Open menu / select",
	"Navigation läuft weiter": "Navigation continues",
	"RX-Verstärkung (SX126x)": "RX boost (SX126x)",
	"Route nicht gespeichert": "Route not saved",
	"Routenpunkt hier setzen": "Set route point here",
	"Schlüssel (PSK, Base64)": "Key (PSK, Base64)",
	"Speichern nicht möglich": "Cannot save",
	"Statuszeile: hinzufügen": "Status bar: add",
	"Strommessung (Bitmaske)": "Power measurement (bitmask)",
	"Uhr noch nicht gestellt": "Clock not set yet",
	"Wegpunkt hier speichern": "Save waypoint here",
	"Wegpunkt in Kartenmitte": "Waypoint at map center",
	"Wohn- und Seitenstraßen": "Residential and side streets",
	"Zweittaste lang (0,5 s)": "Second button long (0.5 s)",
	"hell (schwarz auf weiß)": "light (black on white)",
	"höchstens 2 Menü-Ebenen": "at most 2 menu levels",
	"Ankunftsradius (Meter)": "Arrival radius (meters)",
	"Aufwecken bei Bewegung": "Wake on motion",
	"Bildschirm auffrischen": "Refresh screen",
	"Bildschirmschoner: aus": "Screensaver: off",
	"Blaue LED blinkt dabei": "Blue LED blinks meanwhile",
	"Bluetooth an (Neustart": "Bluetooth on (restart",
	"Fehler beim Speichern:": "Error while saving:",
	"Flüsse, Bäche und Seen": "Rivers, streams and lakes",
	"Freier Arbeitsspeicher": "Free RAM",
	"Haupt- und Landstraßen": "Main and country roads",
	"Karte: in Laufrichtung": "Map: heading up",
	"Karten © OpenStreetMap": "Maps © OpenStreetMap",
	"Kein Gerät ausgewählt.": "No device selected.",
	"MQTT-Pakete ignorieren": "Ignore MQTT packets",
	"Neue Nachricht an alle": "New message to everyone",
	"Nur Benachrichtigungen": "Notifications only",
	"Position (Koordinaten)": "Position (coordinates)",
	"Reichweitentest (Ping)": "Range test (ping)",
	"Schriftzug „ThinkKira“": "“ThinkKira” lettering",
	"Sensor: nicht gefunden": "Sensor: not found",
	"Serielle Schnittstelle": "Serial port",
	"Spring zu Wegpunkten (": "Jump to waypoints (",
	"Status senden alle (s)": "Send status every (s)",
	"Uebernehme Aenderungen": "Applying changes",
	"Ungelesene Nachrichten": "Unread messages",
	"Verlauf: max. Einträge": "History: max. entries",
	"Version wird geladen …": "Loading version …",
	"Weg abfahren (Regler):": "Replay path (slider):",
	"Zu Meshtastic wechseln": "Switch to Meshtastic",
	"aus der Datei geladen.": "loaded from the file.",
	"ist zu lang (höchstens": "is too long (at most",
	"Öffentlicher Schlüssel": "Public key",
	"Automatik (empfohlen)": "Automatic (recommended)",
	"Backup wird gelesen (": "Reading backup (",
	"Baustein hinzufügen …": "Add block …",
	"Bei Glocke: Vibration": "On bell: vibration",
	"Bei Nachricht: Buzzer": "On message: buzzer",
	"Download & Änderungen": "Download & changes",
	"Duty-Cycle ignorieren": "Ignore duty cycle",
	"Einstellungen sperren": "Lock settings",
	"Flash (laut Firmware)": "Flash (per firmware)",
	"Gehe los für Richtung": "Start walking for direction",
	"Grad/Minuten/Sekunden": "Degrees/minutes/seconds",
	"Haupttaste 4 s halten": "Hold main button 4 s",
	"Hinzufügen (rechts) …": "Add (right) …",
	"Installierte Firmware": "Installed firmware",
	"Intelligente Position": "Smart position",
	"Keine Karte im Gerät.": "No map on the device.",
	"Keine Tipps angelegt.": "No tips created.",
	"Kompass (aus GPS-Kurs": "Compass (from GPS course",
	"Luftqualität alle (s)": "Air quality every (s)",
	"Max. Sprünge entfernt": "Max. hops away",
	"Min. Sendeabstand (s)": "Min. send interval (s)",
	"Navigation fortsetzen": "Resume navigation",
	"Protokolle (Bitmaske)": "Protocols (bitmask)",
	"Punkt im Track wählen": "Choose a point in the track",
	"Reichweitentest (Ping": "Range test (ping",
	"Ruhe: GPS alle 15 min": "Idle: GPS every 15 min",
	"Senden fehlgeschlagen": "Sending failed",
	"Speicher nicht bereit": "Storage not ready",
	"Stand nach Abschluss:": "State after finish:",
	"Taste = Bildschirm an": "Button = screen on",
	"Teilnehmer (Standard)": "Client (default)",
	"Telemetrie & Sensoren": "Telemetry & sensors",
	"Text vor der Position": "Text before the position",
	"Track starten/stoppen": "Start/stop track",
	"Uhr (groß, mit Datum)": "Clock (large, with date)",
	"Umweltsensoren messen": "Measure environment sensors",
	"Unbekannte ausblenden": "Hide unknown",
	"Unerwarteter Fehler (": "Unexpected error (",
	"Update fehlgeschlagen": "Update failed",
	"Verstärker (Repeater)": "Repeater",
	"Verwaltet (nur Admin)": "Managed (admin only)",
	"Voreinstellung nutzen": "Use preset",
	"Was der Schoner zeigt": "What the screensaver shows",
	"Wecker & Erinnerungen": "Alarms & reminders",
	"Wegpunkte exportieren": "Export waypoints",
	"Wegpunkte importieren": "Import waypoints",
	"Ziel, Route und Track": "Target, route and track",
	"Zu Kira-Funk wechseln": "Switch to Kira radio",
	"Zweittaste 3 s halten": "Hold second button 3 s",
	"alle Daten übertragen": "all data transferred",
	"ist nicht erreichbar.": "is not reachable.",
	"unbekannter Zeilentyp": "unknown line type",
	"vom Gerät übernommen.": "taken from the device.",
	"Über App weiterleiten": "Forward via app",
	"(Firmware gebaut für": "(firmware built for",
	"(neueste, empfohlen)": "(latest, recommended)",
	", ca. 1–2 Minuten) …": ", approx. 1–2 minutes) …",
	"Auf der Karte zeigen": "Show on map",
	"Backup gespeichert (": "Backup saved (",
	"Backup zurückspielen": "Restore backup",
	"Bildschirm-Zeitlimit": "Screen timeout",
	"Bitte neu verbinden.": "Please reconnect.",
	"Bluetooth warten (s)": "Bluetooth wait (s)",
	"Drehgeber Taster-Pin": "Rotary encoder button pin",
	"Eigene Einstellungen": "Own settings",
	"Ergebnisse speichern": "Save results",
	"GPS-Abfrage alle (s)": "GPS query every (s)",
	"Geräte-Einstellungen": "Device settings",
	"Karte folgt: am Rand": "Map follows: at edge",
	"Kartendatei wählen …": "Choose map file …",
	"Kein Track im Gerät.": "No track on the device.",
	"Keine Karte im Gerät": "No map on the device",
	"Kompass: Norden oben": "Compass: north up",
	"Kurzname (4 Zeichen)": "Short name (4 characters)",
	"Mindest-Wachzeit (s)": "Min. wake time (s)",
	"Nachrichten gelöscht": "Messages deleted",
	"Navigation pausieren": "Pause navigation",
	"Neue Nachricht (alle": "New message (all",
	"Noch keine Einträge.": "No entries yet.",
	"Noch keine Wegpunkte": "No waypoints yet",
	Positionsgenauigkeit: "Position precision",
	"Route nicht gefunden": "Route not found",
	"Seiten & Reihenfolge": "Pages & order",
	"Senden nicht möglich": "Cannot send",
	"Siehe Hinweis unten.": "See note below.",
	"Spring zu Wegpunkten": "Jump to waypoints",
	"Straßen und Feldwege": "roads and field tracks",
	"Teilnehmer versteckt": "Client hidden",
	"Tipps nach dem Start": "Tips after start",
	"Umweltwerte anzeigen": "Show environment values",
	"Von der Karte nehmen": "Remove from map",
	"Wegpunkte übernehmen": "Take over waypoints",
	"Zur eigenen Position": "To own position",
	"lese Einstellungen …": "reading settings …",
	"(erwartet ESP32-S3)": "(expected ESP32-S3)",
	"Abgesicherter Start": "Safe start",
	"Alle Chats anzeigen": "Show all chats",
	"Als Datei speichern": "Save as file",
	"Auffrischen: normal": "Refresh: normal",
	"Auffrischen: selten": "Refresh: rarely",
	"Baustein hinzufügen": "Add block",
	"Erneut installieren": "Reinstall",
	"Kanal-Einstellungen": "Channel settings",
	"Keine Route geplant": "No route planned",
	"Kompass-Ausrichtung": "Compass orientation",
	"LED-Hinweise an/aus": "LED hints on/off",
	"Lese Geräte-Infos …": "Reading device info …",
	"Luftqualität messen": "Measure air quality",
	"Lädt: GPS alle 30 s": "Charging: GPS every 30 s",
	"Max. Sprünge (Hops)": "Max. hops",
	"Modul-Einstellungen": "Module settings",
	"Nachricht schreiben": "Write message",
	"Nachrichten löschen": "Delete messages",
	"Name des Untermenüs": "Name of the submenu",
	"Navigation pausiert": "Navigation paused",
	"Nur bekannte Knoten": "Known nodes only",
	"Ort nicht gefunden.": "Place not found.",
	"Position: unbekannt": "Position: unknown",
	"Router + Teilnehmer": "Router + client",
	"SOS (5 s Countdown)": "SOS (5 s countdown)",
	"Sehr weit / langsam": "Very long / slow",
	"Sendeleistung (dBm)": "TX power (dBm)",
	"Spring zum Standort": "Jump to location",
	"Stromwerte anzeigen": "Show power values",
	"Taste drücken = aus": "Press button = off",
	"Tiefschlaf nach (s)": "Deep sleep after (s)",
	"Verbindung verloren": "Connection lost",
	"Verloren & Gefunden": "Lost & found",
	"WLAN-Schwelle (dBm)": "Wi-Fi threshold (dBm)",
	"Watchdog (Interrupt": "Watchdog (interrupt",
	"Wecker gespeichert.": "Alarms saved.",
	"Wegpunkte verwalten": "Manage waypoints",
	"Wiederholen für (s)": "Repeat for (s)",
	"Ziel und Entfernung": "Target and distance",
	"aufs Gerät geladen.": "loaded onto the device.",
	"· letzter Neustart:": "· last restart:",
	"“ im Gerät löschen?": "” on the device?",
	"Aktuell: ThinkKira": "Current: ThinkKira",
	"Antwort hinzufügen": "Add reply",
	"BLE-Schwelle (dBm)": "BLE threshold (dBm)",
	"Bei Glocke: Buzzer": "On bell: buzzer",
	"Bild unvollständig": "Image incomplete",
	"DHCP (automatisch)": "DHCP (automatic)",
	"Dauert 2–4 Minuten": "Takes 2–4 minutes",
	"Dazu ein Track mit": "Plus a track with",
	"Debug-Log über API": "Debug log via API",
	"Du bist angekommen": "You have arrived",
	"Ecke 1 hier setzen": "Set corner 1 here",
	"Ecke 2 hier setzen": "Set corner 2 here",
	"Eigenes Bild + Uhr": "Own image + clock",
	"Eintrag ohne Seite": "entry without page",
	"Empfangen von MQTT": "Receive from MQTT",
	"Feld- und Waldwege": "Field and forest tracks",
	"Funkmodus wechseln": "Switch radio mode",
	"Grenze verschieben": "Move border",
	"Haupttaste doppelt": "Main button double",
	"Hierhin navigieren": "Navigate here",
	"Holen und anzeigen": "Fetch and show",
	"Jetzt installieren": "Install now",
	"Karte folgt: immer": "Map follows: always",
	"Karte: Norden oben": "Map: north up",
	"Keine GPS-Position": "No GPS position",
	"Knoten hervorheben": "Highlight node",
	"Koordinaten-Format": "Coordinate format",
	"LED-Herzschlag aus": "LED heartbeat off",
	"Logo + Name + Akku": "Logo + name + battery",
	"Logo + Uhr + Datum": "Logo + clock + date",
	"Name des Wegpunkts": "Name of the waypoint",
	"Navigation beendet": "Navigation ended",
	"Navigation stoppen": "Stop navigation",
	"Nicht anschreibbar": "Unmessageable",
	"Nicht ausschalten!": "Do not switch off!",
	"Offline ausblenden": "Hide offline",
	"Ping nicht möglich": "Ping not possible",
	"Privater Schlüssel": "Private key",
	"Route hier löschen": "Delete route here",
	"Routen exportieren": "Export routes",
	"Routen importieren": "Import routes",
	"Router (verzögert)": "Router (late)",
	"Schlüssel (Base64)": "Key (Base64)",
	"Sendeintervall (s)": "Send interval (s)",
	"Tipps gespeichert.": "Tips saved.",
	"Uhrzeit & Zeitzone": "Time & time zone",
	"WLAN am Gerät: aus": "Wi-Fi on the device: off",
	"WLAN-Name eingeben": "Enter Wi-Fi name",
	"Watchdog-Neustart:": "Watchdog restart:",
	Werkseinstellungen: "Factory reset",
	"Wird geschrieben …": "Writing …",
	"Zweittaste doppelt": "Second button double",
	"ein Wert pro Zeile": "one value per line",
	"keine Quittung bei": "no acknowledgement at",
	"mit InkHUD-Anzeige": "with InkHUD display",
	"unbekannter Befehl": "unknown command",
	"vom vorigen Punkt:": "from previous point:",
	"· schnellstens ca.": "· fastest approx.",
	"Überschriften fett": "Bold headings",
	"– Netz auswählen –": "– choose network –",
	"Admin-Kanal (alt)": "Admin channel (legacy)",
	"Als GPX speichern": "Save as GPX",
	"Ausgabedauer (ms)": "Output duration (ms)",
	"Bildschirm an (s)": "Screen on (s)",
	Bildschirmschoner: "Screensaver",
	"Der Text von Tipp": "The text of tip",
	"Dreifachklick aus": "Triple click off",
	"Eigene Oberfläche": "Own interface",
	"Frage das Gerät …": "Asking the device …",
	"Ignorierte Knoten": "Ignored nodes",
	"Karte verschieben": "Move map",
	"Kein Favorit mehr": "No longer favorite",
	"Kein Upload aktiv": "No upload active",
	"Keine Kartenmitte": "No map center",
	"Keine Nachrichten": "No messages",
	"LED-Hinweise: aus": "LED hints: off",
	"Laufende Firmware": "Running firmware",
	"Nicht übertragen:": "Not transferred:",
	"Noch kein Wecker.": "No alarm yet.",
	"Noch keine Knoten": "No nodes yet",
	"Noch keine Tracks": "No tracks yet",
	"Nur lokale Kanäle": "Local channels only",
	"Nur mit Schlüssel": "Only with key",
	Partitionstabelle: "Partition table",
	"Position gesendet": "Position sent",
	"Profil übernehmen": "Apply profile",
	"Text des Eintrags": "Entry text",
	"Tracks im Gerät (": "Tracks on the device (",
	"Unbekannte Aktion": "Unknown action",
	Verkehrssteuerung: "Traffic management",
	"Wecker bearbeiten": "Edit alarm",
	"Wecker hinzufügen": "Add alarm",
	"Wegpunkt gelöscht": "Waypoint deleted",
	"Wegpunkt gesendet": "Waypoint sent",
	"Wegpunkt/Knoten …": "Waypoint/node …",
	"Zurück = Richtung": "Back = direction",
	"aus (nie blinken)": "off (never flash)",
	"kein Upload aktiv": "no upload active",
	"unbekannte Aktion": "unknown action",
	"Aktuell (neueste": "Up to date (latest",
	"An alle im Kanal": "To everyone in the channel",
	"Auf/Ab-Tasten an": "Up/down buttons on",
	"Auffrischen: aus": "Refresh: off",
	"Auffrischen: oft": "Refresh: often",
	"Aufs Gerät laden": "Load onto device",
	"Backup erstellen": "Create backup",
	"Bandbreite (kHz)": "Bandwidth (kHz)",
	Bildschirmsperre: "Screen lock",
	"Bluetooth an/aus": "Bluetooth on/off",
	"Eintrag ungültig": "Entry invalid",
	Erkennungssensor: "Detection sensor",
	"Favorit entfernt": "Favorite removed",
	"Frequenz-Versatz": "Frequency offset",
	"Funk: Meshtastic": "Radio: Meshtastic",
	"Gebiet entfernen": "Remove area",
	"Gerät verbinden.": "Connect the device.",
	"Im Gerät löschen": "Delete on device",
	"Immer Sommerzeit": "Always summer time",
	"Immer Winterzeit": "Always winter time",
	"Inhalt der Karte": "Map contents",
	"Karte folgt: nie": "Map follows: never",
	"Knoten online: 4": "Nodes online: 4",
	"LED-Hinweise: an": "LED hints: on",
	"Leichtschlaf (s)": "Light sleep (s)",
	"Licht: bei Taste": "Light: on button",
	"Menü der Seite „": "Menu of page “",
	"Mittel / langsam": "Medium / slow",
	"Mittel / schnell": "Medium / fast",
	"Nachricht senden": "Send message",
	"Neue Nachrichten": "New messages",
	"Noch kein Wecker": "No alarm yet",
	"Nur mit Position": "Only with position",
	"Positions-Felder": "Position fields",
	"Punkten geladen.": "points loaded.",
	Schnellantworten: "Quick replies",
	"Serielle Konsole": "Serial console",
	"Server antwortet": "Server responds",
	"Sprache am Gerät": "Language on the device",
	"Sprache: Deutsch": "Language: English",
	"Statuszeile oben": "Status bar at top",
	"Steigende Flanke": "Rising edge",
	"Tracks verwalten": "Manage tracks",
	"Uhrzeit ungültig": "Time invalid",
	"Updates am Gerät": "Updates on the device",
	"WLAN-Name (SSID)": "Wi-Fi name (SSID)",
	"Wecker speichern": "Save alarms",
	"Wiederholen alle": "Repeat every",
	"Zeitzone (POSIX)": "Time zone (POSIX)",
	"aktuelle Version": "current version",
	"kein Dateisystem": "no file system",
	"nicht erreichbar": "not reachable",
	"normal (alle 10)": "normal (every 10)",
	"nur Hauptstraßen": "main roads only",
	"Über LoRa senden": "Send via LoRa",
	", Warteschlange": ", queue",
	"180° gespiegelt": "180° mirrored",
	"270° gespiegelt": "270° mirrored",
	"Admin-Schlüssel": "Admin key",
	"Adresse im WLAN": "Address on Wi-Fi",
	"Alle verstecken": "Hide all",
	"Bekannte Knoten": "Known nodes",
	"Das Gerät unter": "The device at",
	"Die Bildschirme": "The screens",
	"Drehgeber Pin A": "Rotary encoder pin A",
	"Drehgeber Pin B": "Rotary encoder pin B",
	"Ereignis rechts": "Event right",
	"Fallende Flanke": "Falling edge",
	"Favorit gesetzt": "Favorite set",
	"Funk: Kira-Funk": "Radio: Kira radio",
	"Funkmodus (M/K)": "Radio mode (M/K)",
	"Gespeichert als": "Saved as",
	"Haupttaste kurz": "Main button short",
	"Ins Mesh senden": "Send to mesh",
	"KB, Detailstufe": "KB, detail level",
	"Keine Bausteine": "No blocks",
	"Knoten wählen …": "Choose node …",
	"Kommt mit Phase": "Comes with phase",
	"Licht: immer an": "Light: always on",
	"Beleuchtung ein/aus (ab 0.8.17)": "Lighting on/off (from 0.8.17)",
	"WLAN an/aus (Neustart, ab 0.8.17)": "Wi-Fi on/off (restart, from 0.8.17)",
	"WLAN an (Neustart)": "Wi-Fi on (restart)",
	"Licht aus nach: Automatik / 1 / 2 / 5 / 10 min / nie (ab 0.8.17)": "Light off after: auto / 1 / 2 / 5 / 10 min / never (from 0.8.17)",
	"Licht aus nach: Automatik": "Light off after: auto",
	"Beleuchtung: an": "Lighting: on",
	"Beleuchtung: aus": "Lighting: off",
	"Licht: an (aus im Schoner)": "Light: on (off in saver)",
	"Modus speichern": "Save mode",
	"Navigation zu …": "Navigate to …",
	"Navigieren zu …": "Navigate to …",
	"Neues Untermenü": "New submenu",
	"Neustart in 2 s": "Restart in 2 s",
	"Nicht gesendet:": "Not sent:",
	"Nicht vorhanden": "Not present",
	"Nur Nachrichten": "Messages only",
	"PSRAM (im Chip)": "PSRAM (in chip)",
	"Position melden": "Report position",
	"Position senden": "Send position",
	Reichweitentest: "Range test",
	"So fängst du an": "Getting started",
	Spannungsabfall: "Brownout",
	"Stand im Gerät:": "State on device:",
	Statusnachricht: "Status message",
	"Taste = Abbruch": "Button = cancel",
	"Taste = Beenden": "Button = end",
	Textnachrichten: "Text messages",
	"ThinkKira-Modul": "ThinkKira module",
	"Tipp hinzufügen": "Add tip",
	"Update-Pruefung": "Update check",
	"Verfügbare Pins": "Available pins",
	"Vibrations-GPIO": "Vibration GPIO",
	"WLAN & Netzwerk": "Wi-Fi & network",
	"Zuletzt gehoert": "Last heard",
	"Zweittaste kurz": "Second button short",
	"nicht verbunden": "not connected",
	"ungültige Seite": "invalid page",
	"verbunden (USB)": "connected (USB)",
	"voll (Blinken),": "full (flash),",
	"wurden gelöscht": "were deleted",
	"Überwachter Pin": "Monitored pin",
	"– Beispielwerte": "– sample values",
	"12-Stunden-Uhr": "12-hour clock",
	"90° gespiegelt": "90° mirrored",
	"Anzeige & Töne": "Display & sounds",
	"Auf dem Gerät:": "On the device:",
	"Bereich wählen": "Choose area",
	"Bild entfernen": "Remove image",
	"Bildschirm aus": "Screen off",
	"Bluetooth: aus": "Bluetooth: off",
	Empfangsfehler: "Receive errors",
	"Ereignis Druck": "Event press",
	"Ereignis links": "Event left",
	"Fahre herunter": "Shutting down",
	"Falscher Chip:": "Wrong chip:",
	"Feste Position": "Fixed position",
	"Firmware-Datei": "Firmware file",
	"Firmware-Größe": "Firmware size",
	"Funk-Statistik": "Radio statistics",
	"Gerät auslesen": "Read device",
	"I2S als Buzzer": "I2S as buzzer",
	Kalibrierdaten: "Calibration data",
	"Keine Position": "No position",
	"Knoten bekannt": "nodes known",
	"Kurz / langsam": "Short / slow",
	"Kurz / schnell": "Short / fast",
	"Letztes Signal": "Last signal",
	"Maximal sparen": "Max saving",
	"Name der Route": "Name of the route",
	"Name speichern": "Save name",
	"Name von Punkt": "Name of point",
	Niederländisch: "Dutch",
	"Nochmal suchen": "Search again",
	"Nur Kernpakete": "Core packets only",
	"Nur Systemtöne": "System sounds only",
	"Offline-Karten": "Offline maps",
	Personenzähler: "People counter",
	Schnellantwort: "Quick reply",
	"Schoner dunkel": "Saver dark",
	"Seiten ein/aus": "Pages on/off",
	"Senden zu MQTT": "Send to MQTT",
	"Setze fort bei": "Resuming at",
	"Strom alle (s)": "Power every (s)",
	Stromsparmodus: "Power saving mode",
	"Stumm (Client)": "Mute (client)",
	"Taste = zurück": "Button = back",
	"Text darf kein": "Text must not contain",
	"ThinkKira wird": "ThinkKira will be",
	"Track gelöscht": "Track deleted",
	"Track gestoppt": "Track stopped",
	"Track im Gerät": "Track on the device",
	Umgebungslicht: "Ambient lighting",
	Voreinstellung: "Preset",
	"Watchdog (Task": "Watchdog (task",
	"Weit / langsam": "Long / slow",
	Weitergeleitet: "Relayed",
	"Wird gelesen …": "Reading …",
	"Ziel: Wegpunkt": "Target: waypoint",
	"Zuletzt gehört": "Last heard",
	"Zur Navigation": "To navigation",
	"Zur Startseite": "To start page",
	"keine Diagnose": "no diagnostics",
	"keine Quittung": "no acknowledgement",
	"m vereinfacht)": "m)",
	"neue Nachricht": "new message",
	"nutze Standard": "using default",
	"wird geladen …": "is loading …",
	"“ übertragen (": "” transferred (",
	"0° gespiegelt": "0° mirrored",
	": Überschrift": ": Heading",
	Aktualisieren: "Refresh",
	"Bei Nachricht": "On message",
	"Bin unterwegs": "On my way",
	"Bluetooth: an": "Bluetooth: on",
	"Brauche Hilfe": "Need help",
	Eingabequelle: "Input source",
	Einstellungen: "Settings",
	Energiesparen: "Power saving",
	"Fern-Hardware": "Remote hardware",
	"Frequenz-Slot": "Frequency slot",
	"GPS: kein Fix": "GPS: no fix",
	"Gerät meldet:": "Device reports:",
	"Glocke senden": "Send bell",
	"Intervall (s)": "Interval (s)",
	"Karte löschen": "Delete map",
	Kartenmeldung: "Map reporting",
	"Kein Speicher": "No memory",
	"Knoten online": "Nodes online",
	"Knoten wählen": "Choose node",
	"MB eingebaut,": "MB built in,",
	"Menü → Update": "Menu → Update",
	"Mit dem Gerät": "With the device",
	"Name und Akku": "Name and battery",
	"Nicht gesetzt": "Not set",
	"Nicht möglich": "Not possible",
	"Offline-Karte": "Offline map",
	"PA-Lüfter aus": "PA fan off",
	"Ping gesendet": "Ping sent",
	Portugiesisch: "Portuguese",
	"Punkte leeren": "Clear points",
	"Route beenden": "End route",
	"Route beendet": "Route ended",
	"SOS speichern": "Save SOS",
	"Tipps zu lang": "Tips too long",
	"Track löschen": "Delete track",
	"Track starten": "Start track",
	"Track stoppen": "Stop track",
	"Uhr und Datum": "Clock and date",
	"Update laeuft": "Updating",
	"Update suchen": "Check for update",
	"Verbunden mit": "Connected to",
	Verschlüsselt: "Encrypted",
	"WLAN-Passwort": "Wi-Fi password",
	"Weit / mittel": "Long / moderate",
	"Wird gebaut …": "Building …",
	"Ziel Richtung": "Target direction",
	"Ziel erreicht": "Target reached",
	"keine Antwort": "no answer",
	"keine Version": "no version",
	unvollständig: "incomplete",
	"Abgebrochen.": "Cancelled.",
	"Alle löschen": "Delete all",
	"Anderes Bild": "Other image",
	Anzeigemodus: "Display mode",
	"Ausgang-GPIO": "Output GPIO",
	Bahnstrecken: "Railways",
	"Bild mit Uhr": "Image with clock",
	"Buzzer-Modus": "Buzzer mode",
	"Datenblöcke,": "data blocks,",
	"Drehgeber an": "Rotary encoder on",
	"Eigener Text": "Own text",
	"Eigenes Bild": "Own image",
	"Gerät (live)": "Device (live)",
	"Gerät bereit": "Device ready",
	"Geräte-Infos": "Device info",
	"Gespeichert.": "Saved.",
	Herauszoomen: "Zoom out",
	Hineinzoomen: "Zoom in",
	Knotenfilter: "Node filter",
	"Komme gleich": "Coming soon",
	Konfigurator: "Configurator",
	"Kurz / Turbo": "Short / turbo",
	"Lade Karte „": "Loading map “",
	"Licht an/aus": "Light on/off",
	"Licht: immer": "Light: always",
	"Log mitlesen": "Follow log",
	Luftqualität: "Air quality",
	"Menü zu groß": "Menu too large",
	"Nachbar-Info": "Neighbor info",
	"Netze suchen": "Scan networks",
	"Neue Antwort": "New reply",
	"Neuer Wecker": "New alarm",
	"Route planen": "Plan route",
	"Route wählen": "Choose route",
	"SOS & Wecker": "SOS & alarm",
	"SOS auslösen": "Trigger SOS",
	"SOS! Notfall": "SOS! Emergency",
	"Schoner hell": "Saver light",
	"Schoner: Uhr": "Saver: clock",
	"Sensor lesen": "Read sensor",
	"Stadt/Gebiet": "City/area",
	"Strom messen": "Measure power",
	"Strom sparen": "Power saving",
	Subnetzmaske: "Subnet mask",
	"Topic-Wurzel": "Topic root",
	Umweltsensor: "Environment sensor",
	"Ungelesen: 2": "Unread: 2",
	"Update läuft": "Updating",
	Verbindungen: "Connections",
	Weiterleiten: "Rebroadcast",
	"Zuletzt: vor": "Last: ago",
	"oft (alle 5)": "often (every 5)",
	"(kein Menü)": "(no menu)",
	", verzögert": ", delayed",
	Adressmodus: "Address mode",
	"Akku-Symbol": "Battery icon",
	"Alle zeigen": "Show all",
	"Als Favorit": "As favorite",
	"Antwort von": "Answer from",
	Ausschalten: "Power off",
	Automatisch: "Automatic",
	"Bild drehen": "Flip screen",
	"Bild wählen": "Choose image",
	Breitengrad: "Latitude",
	Dateisystem: "File system",
	Detailstufe: "detail level",
	Deutschland: "Germany",
	Dezimalgrad: "Decimal degrees",
	Einschalten: "Turn on",
	"Ethernet an": "Ethernet on",
	"Flash-Größe": "Flash size",
	Fortschritt: "Progress",
	Französisch: "French",
	"Funk (LoRa)": "Radio (LoRa)",
	"Funk-Profil": "Radio preset",
	"Geräte-Log:": "Device log:",
	Gespeichert: "Saved",
	"Hinweise an": "Notifications on",
	"INA-Adresse": "INA address",
	"In Bewegung": "Moving",
	Installiert: "Installed",
	Italienisch: "Italian",
	"Karte bauen": "Build map",
	"Karte laden": "Load map",
	"Karten-Info": "Map info",
	Kartendaten: "Map data",
	Kartenpunkt: "Map point",
	"Langer Name": "Long name",
	"Log beenden": "Stop log",
	"MAC-Adresse": "MAC address",
	"MQTT-Brücke": "MQTT bridge",
	"Menü, Zeile": "Menu, line",
	"Nach hinten": "Move back",
	"Nach rechts": "Move right",
	"Nachricht …": "Message …",
	Nachrichten: "Messages",
	"Norden oben": "North up",
	"Partition „": "Partition “",
	Partitionen: "Partitions",
	"Ping senden": "Send ping",
	"Satelliten)": "satellites)",
	"Sensor: aus": "Sensor: off",
	"Signal-Info": "Signal info",
	"Speichere …": "Saving …",
	Stromstärke: "Current",
	"Tasten-GPIO": "Button GPIO",
	"Track läuft": "Track running",
	"Töne an/aus": "Sounds on/off",
	"Was es kann": "What it can do",
	"Wegpunkten.": "waypoints.",
	"Wo bist du?": "Where are you?",
	"Ziel (Raute": "Target (diamond",
	"Zum Kompass": "To compass",
	"dort gehört": "heard there",
	"gerade eben": "just now",
	"hier gehört": "heard here",
	"nach 15 min": "after 15 min",
	"nach 30 min": "after 30 min",
	"unbekannt (": "unknown (",
	"· min. frei": "· min. free",
	Überschrift: "Heading",
	"Übertrage „": "Transferring “",
	"Übertrage …": "Transferring …",
	"(Linien um": "(lines simplified by",
	", gesperrt": ", locked",
	", verloren": ", lost",
	"ADC-Faktor": "ADC factor",
	"Aktiv high": "Active high",
	"Alle Chats": "All chats",
	"Antwort an": "Reply to",
	"Bei Glocke": "On bell",
	"Bild + Uhr": "Image + clock",
	Bildschirm: "Screen",
	Bulgarisch: "Bulgarian",
	Donnerstag: "Thursday",
	"Empfangen:": "Received:",
	Entfernung: "Distance",
	Farbschema: "Color scheme",
	"Fester PIN": "Fixed PIN",
	Funktionen: "Features",
	"GPS folgen": "Follow GPS",
	"Geräte-Log": "Device log",
	Griechisch: "Greek",
	Helligkeit: "Brightness",
	Hersteller: "Manufacturer",
	Herzschlag: "Heartbeat",
	"IP-Adresse": "IP address",
	Invertiert: "Inverted",
	"Ist Server": "Is server",
	Klingelton: "Ringtone",
	"Knoten-Nr.": "Node no.",
	Knotenname: "Node name",
	"Licht: aus": "Light: off",
	"Live-Modus": "Live mode",
	"Logo + Uhr": "Logo + clock",
	Längengrad: "Longitude",
	"Läuft seit": "Running since",
	"Nach links": "Move left",
	"Nach unten": "Move down",
	"Nach vorne": "Move forward",
	"Neu wählen": "Choose again",
	"Neue Route": "New route",
	"Neuer Tipp": "New tip",
	"Neustart …": "Restarting …",
	Norwegisch: "Norwegian",
	"Ort suchen": "Search place",
	"Pegel HIGH": "Level HIGH",
	"Pull-up an": "Pull-up on",
	Reichweite: "Range",
	"Route leer": "Route empty",
	Satelliten: "Satellites",
	Schwedisch: "Swedish",
	Seitenname: "Page name",
	Sicherheit: "Security",
	Slowenisch: "Slovenian",
	Sommerzeit: "Summer time",
	"Speichern:": "Saving:",
	"Starte neu": "Restarting",
	Startpunkt: "Start point",
	Startseite: "Start page",
	Telemetrie: "Telemetry",
	Tiefschlaf: "Deep sleep",
	"Uhr (groß)": "Clock (large)",
	Ukrainisch: "Ukrainian",
	"Verbinde …": "Connecting …",
	"WLAN & Web": "Wi-Fi & web",
	"Wegpunkt …": "Waypoint …",
	Zweifarbig: "Two-color",
	"nach 1 min": "after 1 min",
	"nach 5 min": "after 5 min",
	"verbinde …": "connecting …",
	"“ geladen.": "” loaded.",
	", Befehle": ", commands",
	": Uhrzeit": ": Time",
	Abbrechen: "Cancel",
	"Akku in %": "Battery in %",
	"Alle Wege": "All paths",
	"Alles gut": "All good",
	Antworten: "Replies",
	Automatik: "Automatic",
	"Banner an": "Banner on",
	"Codec2 an": "Codec2 on",
	"Direkt an": "Direct to",
	Einheiten: "Units",
	Empfangen: "Received",
	Empfänger: "Recipient",
	Entfernen: "Remove",
	Funkmodus: "Radio mode",
	Höchstens: "At most",
	"Im Gerät:": "On the device:",
	"Kein WLAN": "No Wi-Fi",
	"Kira-Funk": "Kira radio",
	"Mesh-Bake": "Mesh beacon",
	"Nach oben": "Move up",
	Nachricht: "Message",
	"Neu lesen": "Read again",
	Ortsnamen: "Place names",
	"Pegel LOW": "Level LOW",
	Schließen: "Close",
	"Senden an": "Send to",
	Sicherung: "Backup",
	Speichern: "Save",
	Statistik: "Statistics",
	"Stunde +1": "Hour +1",
	"Stunde -1": "Hour -1",
	"Track mit": "Track with",
	"Töne: aus": "Sounds: off",
	Ungelesen: "Unread",
	Untermenü: "Submenu",
	Wegpunkte: "Waypoints",
	"Zeichen).": "characters).",
	Zeitlimit: "Timeout",
	"Zur Karte": "To the map",
	"alle Wege": "all paths",
	"bei Taste": "on button",
	bestätigt: "confirmed",
	höchstens: "at most",
	"ohne Zeit": "without time",
	Übersicht: "Overview",
	"über WLAN": "via Wi-Fi",
	", gebaut": ", built",
	"Akku 87%": "Battery 87%",
	"Alles an": "All on",
	"Als Ziel": "As target",
	Auslöser: "Trigger",
	"Backup „": "Backup “",
	Benutzer: "User",
	"Design „": "Design “",
	Dienstag: "Tuesday",
	Einträge: "Entries",
	Englisch: "English",
	Finnisch: "Finnish",
	"Gehe los": "Start walking",
	Gesendet: "Sent",
	"Im Stand": "Standing",
	"Kein GPS": "No GPS",
	"Knoten …": "Node …",
	Kontrast: "Contrast",
	"Mehr als": "More than",
	Metrisch: "Metric",
	Mittwoch: "Wednesday",
	Netzteil: "Power supply",
	Neustart: "Restart",
	Nordwest: "Northwest",
	"OLED-Typ": "OLED type",
	"Ohne PIN": "No PIN",
	Passwort: "Password",
	Polnisch: "Polish",
	"Punkte ·": "points ·",
	"Punkten.": "points.",
	Russisch: "Russian",
	Schieben: "Move",
	Sekundär: "Secondary",
	"Sende in": "Sending in",
	Serbisch: "Serbian",
	Spanisch: "Spanish",
	Speicher: "Memory",
	Standard: "Default",
	Statisch: "Static",
	"Töne: an": "Sounds: on",
	Türkisch: "Turkish",
	Umkehren: "Invert",
	Vorschau: "Preview",
	Wegpunkt: "Waypoint",
	Zeitzone: "Time zone",
	"Zu groß:": "Too large:",
	"ab Punkt": "from point",
	"ab Start": "from start",
	einmalig: "once",
	"immer an": "always on",
	"nur Logo": "logo only",
	"sehr gut": "very good",
	"trenne …": "disconnecting …",
	ungültig: "invalid",
	", offen": ", open",
	"1 Route": "1 route",
	"Ablauf:": "Sequence:",
	Abstand: "Distance",
	Absturz: "Crash",
	Adresse: "Address",
	"An alle": "To all",
	Anzeige: "Display",
	Auswahl: "Select",
	Deutsch: "German",
	Einfach: "Simple",
	Eintrag: "Entry",
	Energie: "Power",
	"Fehler:": "Error:",
	"Fertig!": "Done!",
	"Fertig:": "Done:",
	Freitag: "Friday",
	"Gebiet:": "Area:",
	"IPv6 an": "IPv6 on",
	"Karte „": "Load map “",
	Kompass: "Compass",
	Löschen: "Delete",
	Nordost: "Northeast",
	"Pakete,": "packets,",
	"Punkte.": "points.",
	"Route „": "Route “",
	Samstag: "Saturday",
	Schoner: "Saver",
	Sonntag: "Sunday",
	Sprache: "Language",
	Sprünge: "Hops",
	"Suche …": "Searching …",
	Südwest: "Southwest",
	"Track „": "Track “",
	Trennen: "Disconnect",
	Uhrzeit: "Time",
	Versuch: "attempt",
	"WLAN an": "Wi-Fi on",
	Wandern: "Hiking",
	Weitere: "More",
	Zeichen: "characters",
	Zuletzt: "Last",
	löschen: "delete",
	täglich: "daily",
	"· läuft": "· running",
	", über": ", via",
	Aktion: "Action",
	Dunkel: "Dark",
	Farbig: "Color",
	Fehler: "Error",
	Fertig: "Done",
	"GPS an": "GPS on",
	"Gerät:": "Device:",
	Kanäle: "Channels",
	"Karte:": "Map:",
	Knoten: "Nodes",
	"LED an": "LED on",
	"Lädt …": "Loading …",
	Montag: "Monday",
	Norden: "North",
	Primär: "Primary",
	Profil: "Profile",
	Punkte: "points",
	Rechts: "Right",
	Routen: "routes",
	Runter: "Down",
	Senden: "Send",
	Suchen: "Search",
	Südost: "Southeast",
	Tasten: "Buttons",
	"Tipps.": "tips.",
	Wecker: "Alarm",
	Weiter: "Next",
	Westen: "West",
	Zeigen: "Show",
	Zurück: "Back",
	"läuft=": "running=",
	"von 5)": "of 5)",
	"· frei": "· free",
	öffnen: "open",
	"– Menü": "– Menu",
	Aktiv: "Active",
	Basis: "Basic",
	Daten: "Data",
	Gerät: "Device",
	Infos: "Info",
	Kanal: "Channel",
	Karte: "Map",
	Keine: "None",
	Laufr: "Head.",
	Licht: "Light",
	Links: "Left",
	Modus: "Mode",
	"Mo–Fr": "Mon–Fri",
	Netze: "Networks",
	Osten: "East",
	Punkt: "point",
	Quarz: "Crystal",
	Rolle: "Role",
	"Sa+So": "Sat+Sun",
	Seite: "Page",
	Stand: "Status",
	Stumm: "Mute",
	Süden: "South",
	Tagen: "days",
	Tipps: "Tips",
	Zeile: "Line",
	mäßig: "fair",
	"“ mit": "” with",
	Akku: "Battery",
	Alle: "All",
	Bild: "Image",
	Blau: "Blue",
	Ende: "End",
	Funk: "Radio",
	Grün: "Green",
	Hell: "Light",
	Hoch: "Up",
	Kann: "Supports",
	Lädt: "Charging",
	Menü: "Menu",
	Nein: "No",
	Netz: "Network",
	Nord: "North",
	Stil: "Style",
	Tage: "Days",
	Tipp: "Tip",
	Ziel: "Target",
	lädt: "charging",
	"· ab": "· from",
	Aus: "Off",
	Ich: "Me",
	Neu: "New",
	Nur: "Only",
	Ost: "East",
	Rot: "Red",
	Spr: "Jmp",
	Süd: "South",
	Typ: "Type",
	Uhr: "Clock",
	Weg: "Path",
	An: "On",
	Di: "Tu",
	Do: "Th",
	Ja: "Yes",
	Mi: "We",
	"P.": "pts",
	So: "Su",
	"Einstellungen suchen": "Search settings",
	"Nichts gefunden. Versuche ein anderes Wort.": "Nothing found. Try another word.",
	"Zurück zur Übersicht": "Back to overview",
	"Mesh und Alltag": "Mesh and everyday",
	"Direkt schalten": "Quick switches",
	"Sichern und Wiederherstellen": "Backup and restore",
	Fortgeschritten: "Advanced",
	"Gerät und Name": "Device and name",
	"Einstellungen sichern": "Back up settings",
	"Sicherung einspielen": "Restore backup",
	"Aus einer Datei": "From a file",
	"Geräte-Info und Protokoll": "Device info and log",
	"Gerät startet neu": "Device restarts",
	"Setzt alle Einstellungen zurück": "Resets all settings",
	"Gerät jetzt neu starten?": "Restart the device now?",
	"Blaue LED": "Blue LED",
	"SOS und Wecker": "SOS and alarms",
	"Kein Wecker an": "No alarm on",
	"Eigene Texte für Nachrichten": "Your own message texts",
	"Keine neuen": "No new ones",
	bekannt: "known",
	aktiv: "active",
	neu: "new",
	"Keins aktiv": "None active",
	"Schlüssel vorhanden": "Key present",
	"Kein Schlüssel": "No key",
	"Aus, weil WLAN an ist": "Off because Wi-Fi is on",
	"An, nicht verbunden": "On, not connected",
	"wird gelesen …": "reading …",
	"Meshtastic-Netz": "Meshtastic network",
	"Keine Antwort": "No reply",
	"Eigene Werte": "Custom values",
	"feste Position": "fixed position",
	"24-Stunden-Uhr": "24-hour clock",
	"lädt (USB)": "charging (USB)",
	Feineinstellung: "Fine tuning",
	Verbunden: "Connected",
	"einspielen? Die jetzigen Einstellungen werden überschrieben.": "restore? The current settings will be overwritten.",
	Tour: "Tour",
	Standort: "Location",
	Normal: "Normal",
	Teilnehmer: "Client",
	"Teilnehmer stumm": "Client mute",
	Verstärker: "Repeater",
	"Weit / schnell": "Long / fast",
	Module: "Modules",
	"Noch keine anderen": "No others yet",
	anderer: "other",
	andere: "others",
	"Andere Knoten": "Other nodes",
	"Kein Akku erkannt": "No battery detected",
	"Geräte-Telemetrie ins Netz senden": "Send device telemetry to the mesh",
	"LED-Hinweise an (Hauptschalter)": "LED hints on (main switch)",
	"Wann die weiße LED blinkt. Herzschlag: kurzes Blinken als Lebenszeichen.": "When the white LED blinks. Heartbeat: short blink as a sign of life.",
	"Position über WLAN bestimmen": "Position via Wi-Fi",
	"Ist das Gerät mit WLAN verbunden, bestimmt es nach 5 Minuten ohne andere Position den Standort aus den WLANs in der Nähe (höchstens alle 10 Minuten, Genauigkeit etwa 20–200 m). Dafür gehen die Kennungen (MAC-Adressen) der WLANs in der Nähe an beacondb.net. Standard: aus.": "When connected to Wi-Fi, the device determines its location from nearby Wi-Fi networks after 5 minutes without another position (at most every 10 minutes, accuracy about 20–200 m). For this, the identifiers (MAC addresses) of nearby Wi-Fi networks are sent to beacondb.net. Default: off.",
	"Über WLAN": "Via Wi-Fi",
	"Vom Handy": "From the phone",
	"LED-Hinweise": "LED hints",
	"LED-Herzschlag": "LED heartbeat",
	"Fester Standort": "Fixed location",
	"Für ein Gerät ohne GPS oder ohne Empfang: Es nutzt dann immer diese Position, auch für andere im Mesh sichtbar. Die Zahlen bekommst du in Google Maps mit einem Rechtsklick auf den Ort.": "For a device without GPS or without reception: it then always uses this position, which others in the mesh can see too. Right-click the place in Google Maps to get the numbers.",
	"Breite, Länge": "Latitude, longitude",
	"Fester Standort ist an.": "Fixed location is on.",
	"Fester Standort ist an, aber ohne Position.": "Fixed location is on, but has no position.",
	"Fester Standort ist aus.": "Fixed location is off.",
	"Fester Standort gespeichert.": "Fixed location saved.",
	"Standort speichern": "Save location",
	"Meinen Standort einsetzen": "Use my location",
	"Bitte Breite und Länge eintragen, zum Beispiel 52.3906, 13.0645.": "Please enter latitude and longitude, for example 52.3906, 13.0645.",
	"Kein Standort. Bitte den Standort im Handy oder Browser erlauben oder von Hand eintragen.": "No location. Please allow location access on your phone or in the browser, or enter it by hand."
}, t = "tk-lang", n = /* @__PURE__ */ new Set([
	"SCRIPT",
	"STYLE",
	"TEXTAREA",
	"PRE",
	"CODE",
	"NOSCRIPT"
]), r = [
	"title",
	"placeholder",
	"aria-label"
], i = c(), a = null, o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap();
function c() {
	try {
		let e = new URLSearchParams(location.search).get("lang");
		return e === "en" || e === "de" ? e : localStorage.getItem(t) === "en" ? "en" : "de";
	} catch {
		return "de";
	}
}
function l() {
	if (a) return a;
	let t = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), n = Object.keys(e).sort((e, t) => t.length - e.length);
	return a = new RegExp(n.map(t).join("|"), "gu"), a;
}
var u = (e) => !!e && /[\p{L}\p{N}]/u.test(e);
function d(t) {
	return i !== "en" || typeof t != "string" || !t ? t : t.replace(l(), (t, n, r) => u(t[0]) && u(r[n - 1]) || u(t[t.length - 1]) && u(r[n + t.length]) ? t : e[t]);
}
function f(e) {
	for (let t = e.nodeType === 1 ? e : e.parentElement; t; t = t.parentElement) if (n.has(t.tagName) || t.isContentEditable || t.hasAttribute?.("data-no-tr")) return !0;
	return !1;
}
function ee(e) {
	let t = e.nodeValue;
	if (!t || !/\S/.test(t)) return;
	let n = o.get(e);
	n && t === n.out ? i === "de" && n.orig !== t ? e.nodeValue = n.orig : i === "en" && n.orig === t && (n.out = d(n.orig), n.out !== t && (e.nodeValue = n.out)) : f(e) || (n = {
		orig: t,
		out: i === "en" ? d(t) : t
	}, o.set(e, n), n.out !== t && (e.nodeValue = n.out));
}
function te(e) {
	let t = s.get(e);
	for (let n of r) {
		let r = e.getAttribute(n);
		if (r == null || !r) continue;
		t ??= {};
		let a = t[n];
		a && r === a.out || (a = t[n] = { orig: r }), a.out = i === "en" ? d(a.orig) : a.orig, a.out !== r && e.setAttribute(n, a.out);
	}
	t && s.set(e, t);
}
function ne(e) {
	if (!e) return;
	if (e.nodeType === 3) return ee(e);
	if (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 || e.nodeType === 1 && (e.hasAttribute("data-no-tr") || (te(e), n.has(e.tagName)))) return;
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => e.nodeType === 1 && e.hasAttribute("data-no-tr") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
	for (let e = t.nextNode(); e; e = t.nextNode()) e.nodeType === 3 ? !f(e) && ee(e) : te(e);
}
var re = null;
function ie() {
	!re && typeof document < "u" && document.body && (ne(document.body), re = new MutationObserver((e) => {
		for (let t of e) t.type === "characterData" ? ee(t.target) : t.type === "attributes" ? te(t.target) : t.addedNodes.forEach(ne);
	}), re.observe(document.body, {
		childList: !0,
		subtree: !0,
		characterData: !0,
		attributes: !0,
		attributeFilter: r
	}));
}
if (typeof window < "u" && !window.__tkLang) {
	window.__tkLang = !0;
	for (let e of [
		"alert",
		"confirm",
		"prompt"
	]) {
		let t = window[e]?.bind(window);
		t && (window[e] = (e, ...n) => t(d(e), ...n));
	}
	let e = () => {
		i === "en" && (document.documentElement.lang = "en", ie());
	};
	document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e();
}
// node_modules/@meshtastic/core/dist/chunk-DbKvDyjX.js
var ae = Object.create, oe = Object.defineProperty, se = Object.getOwnPropertyDescriptor, ce = Object.getOwnPropertyNames, le = Object.getPrototypeOf, ue = Object.prototype.hasOwnProperty, p = (e, t) => function() {
	return t || (0, e[ce(e)[0]])((t = { exports: {} }).exports, t), t.exports;
}, de = (e) => {
	let t = {};
	for (var n in e) oe(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
}, fe = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = ce(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !ue.call(e, s) && s !== n && oe(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = se(t, s)) || r.enumerable
	});
	return e;
}, pe = (e, t, n) => (n = e == null ? {} : ae(le(e)), fe(t || !e || !e.__esModule ? oe(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), me = () => "browser", he = (e) => String(e), ge = (e) => typeof e == "string" ? e : e instanceof Error ? e.stack || e.message : (() => {
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
})(), _e = (e, ...t) => t.map(ge).join(" "), ve = { isNativeError: (e) => e instanceof Error }, ye = [
	0,
	4129,
	8258,
	12387,
	16516,
	20645,
	24774,
	28903,
	33032,
	37161,
	41290,
	45419,
	49548,
	53677,
	57806,
	61935,
	4657,
	528,
	12915,
	8786,
	21173,
	17044,
	29431,
	25302,
	37689,
	33560,
	45947,
	41818,
	54205,
	50076,
	62463,
	58334,
	9314,
	13379,
	1056,
	5121,
	25830,
	29895,
	17572,
	21637,
	42346,
	46411,
	34088,
	38153,
	58862,
	62927,
	50604,
	54669,
	13907,
	9842,
	5649,
	1584,
	30423,
	26358,
	22165,
	18100,
	46939,
	42874,
	38681,
	34616,
	63455,
	59390,
	55197,
	51132,
	18628,
	22757,
	26758,
	30887,
	2112,
	6241,
	10242,
	14371,
	51660,
	55789,
	59790,
	63919,
	35144,
	39273,
	43274,
	47403,
	23285,
	19156,
	31415,
	27286,
	6769,
	2640,
	14899,
	10770,
	56317,
	52188,
	64447,
	60318,
	39801,
	35672,
	47931,
	43802,
	27814,
	31879,
	19684,
	23749,
	11298,
	15363,
	3168,
	7233,
	60846,
	64911,
	52716,
	56781,
	44330,
	48395,
	36200,
	40265,
	32407,
	28342,
	24277,
	20212,
	15891,
	11826,
	7761,
	3696,
	65439,
	61374,
	57309,
	53244,
	48923,
	44858,
	40793,
	36728,
	37256,
	33193,
	45514,
	41451,
	53516,
	49453,
	61774,
	57711,
	4224,
	161,
	12482,
	8419,
	20484,
	16421,
	28742,
	24679,
	33721,
	37784,
	41979,
	46042,
	49981,
	54044,
	58239,
	62302,
	689,
	4752,
	8947,
	13010,
	16949,
	21012,
	25207,
	29270,
	46570,
	42443,
	38312,
	34185,
	62830,
	58703,
	54572,
	50445,
	13538,
	9411,
	5280,
	1153,
	29798,
	25671,
	21540,
	17413,
	42971,
	47098,
	34713,
	38840,
	59231,
	63358,
	50973,
	55100,
	9939,
	14066,
	1681,
	5808,
	26199,
	30326,
	17941,
	22068,
	55628,
	51565,
	63758,
	59695,
	39368,
	35305,
	47498,
	43435,
	22596,
	18533,
	30726,
	26663,
	6336,
	2273,
	14466,
	10403,
	52093,
	56156,
	60223,
	64286,
	35833,
	39896,
	43963,
	48026,
	19061,
	23124,
	27191,
	31254,
	2801,
	6864,
	10931,
	14994,
	64814,
	60687,
	56684,
	52557,
	48554,
	44427,
	40424,
	36297,
	31782,
	27655,
	23652,
	19525,
	15522,
	11395,
	7392,
	3265,
	61215,
	65342,
	53085,
	57212,
	44955,
	49082,
	36825,
	40952,
	28183,
	32310,
	20053,
	24180,
	11923,
	16050,
	3793,
	7920
];
typeof Int32Array < "u" && (ye = new Int32Array(ye));
var be = (e, t) => {
	let n = t === void 0 ? 65535 : ~~t;
	for (let t = 0; t < e.length; t++) n = (ye[(n >> 8 ^ e[t]) & 255] ^ n << 8) & 65535;
	return n;
}, xe = Object.defineProperty, m = (e) => {
	let t = {};
	for (var n in e) xe(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
};
function Se(e) {
	let t = !1, n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		switch (i) {
			case "_":
				t = !0;
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
				n.push(i), t = !1;
				break;
			default: t && (t = !1, i = i.toUpperCase()), n.push(i);
		}
	}
	return n.join("");
}
var Ce = /* @__PURE__ */ new Set([
	"constructor",
	"toString",
	"toJSON",
	"valueOf"
]);
function we(e) {
	return Ce.has(e) ? e + "$" : e;
}
function Te() {
	let e = 0, t = 0;
	for (let n = 0; n < 28; n += 7) {
		let r = this.buf[this.pos++];
		if (e |= (r & 127) << n, !(r & 128)) return this.assertBounds(), [e, t];
	}
	let n = this.buf[this.pos++];
	if (e |= (n & 15) << 28, t = (n & 112) >> 4, !(n & 128)) return this.assertBounds(), [e, t];
	for (let n = 3; n <= 31; n += 7) {
		let r = this.buf[this.pos++];
		if (t |= (r & 127) << n, !(r & 128)) return this.assertBounds(), [e, t];
	}
	throw Error("invalid varint");
}
function Ee(e, t, n) {
	for (let r = 0; r < 28; r += 7) {
		let i = e >>> r, a = !(!(i >>> 7) && t == 0), o = (a ? i | 128 : i) & 255;
		if (n.push(o), !a) return;
	}
	let r = e >>> 28 & 15 | (t & 7) << 4, i = !!(t >> 3);
	if (n.push((i ? r | 128 : r) & 255), i) {
		for (let e = 3; e < 31; e += 7) {
			let r = t >>> e, i = !!(r >>> 7), a = (i ? r | 128 : r) & 255;
			if (n.push(a), !i) return;
		}
		n.push(t >>> 31 & 1);
	}
}
var De = 4294967296;
function Oe(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= De && (i += r / De | 0, r %= De);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? Ne(r, i) : Me(r, i);
}
function ke(e, t) {
	let n = Me(e, t), r = n.hi & 0x80000000;
	r && (n = Ne(n.lo, n.hi));
	let i = Ae(n.lo, n.hi);
	return r ? "-" + i : i;
}
function Ae(e, t) {
	if ({lo: e, hi: t} = je(e, t), t <= 2097151) return String(De * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + Pe(o) + Pe(a);
}
function je(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function Me(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function Ne(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, Me(e, t);
}
var Pe = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function Fe(e, t) {
	if (e >= 0) {
		for (; e > 127;) t.push(e & 127 | 128), e >>>= 7;
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e >>= 7;
		t.push(1);
	}
}
function Ie() {
	let e = this.buf[this.pos++], t = e & 127;
	if (!(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
var h = /* @__PURE__ */ Le();
function Le() {
	let e = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
	if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
		let t = BigInt("-9223372036854775808"), n = BigInt("9223372036854775807"), r = BigInt("0"), i = BigInt("18446744073709551615");
		return {
			zero: BigInt(0),
			supported: !0,
			parse(e) {
				let r = typeof e == "bigint" ? e : BigInt(e);
				if (r > n || r < t) throw Error(`invalid int64: ${e}`);
				return r;
			},
			uParse(e) {
				let t = typeof e == "bigint" ? e : BigInt(e);
				if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
				return t;
			},
			enc(t) {
				return e.setBigInt64(0, this.parse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			uEnc(t) {
				return e.setBigInt64(0, this.uParse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			dec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0);
			},
			uDec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0);
			}
		};
	}
	return {
		zero: "0",
		supported: !1,
		parse(e) {
			return typeof e != "string" && (e = e.toString()), Re(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), ze(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), Re(e), Oe(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), ze(e), Oe(e);
		},
		dec(e, t) {
			return ke(e, t);
		},
		uDec(e, t) {
			return Ae(e, t);
		}
	};
}
function Re(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function ze(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
var g;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(g ||= {});
function Be(e, t) {
	switch (e) {
		case g.STRING: return "";
		case g.BOOL: return !1;
		case g.DOUBLE:
		case g.FLOAT: return 0;
		case g.INT64:
		case g.UINT64:
		case g.SFIXED64:
		case g.FIXED64:
		case g.SINT64: return t ? "0" : h.zero;
		case g.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
function Ve(e, t) {
	switch (e) {
		case g.BOOL: return t === !1;
		case g.STRING: return t === "";
		case g.BYTES: return t instanceof Uint8Array && !t.byteLength;
		default: return t == 0;
	}
}
var He = 2, Ue = Symbol.for("reflect unsafe local");
function We(e, t) {
	let n = e[t.localName].case;
	return n === void 0 ? n : t.fields.find((e) => e.localName === n);
}
function Ge(e, t) {
	let n = t.localName;
	if (t.oneof) return e[t.oneof.localName].case === n;
	if (t.presence != He) return e[n] !== void 0 && Object.prototype.hasOwnProperty.call(e, n);
	switch (t.fieldKind) {
		case "list": return e[n].length > 0;
		case "map": return Object.keys(e[n]).length > 0;
		case "scalar": return !Ve(t.scalar, e[n]);
		case "enum": return e[n] !== t.enum.values[0].number;
	}
	throw Error("message field with implicit presence");
}
function Ke(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
function qe(e, t) {
	if (t.oneof) {
		let n = e[t.oneof.localName];
		return n.case === t.localName ? n.value : void 0;
	}
	return e[t.localName];
}
function Je(e, t, n) {
	t.oneof ? e[t.oneof.localName] = {
		case: t.localName,
		value: n
	} : e[t.localName] = n;
}
function Ye(e, t) {
	let n = t.localName;
	if (t.oneof) {
		let r = t.oneof.localName;
		e[r].case === n && (e[r] = { case: void 0 });
	} else if (t.presence != He) delete e[n];
	else switch (t.fieldKind) {
		case "map":
			e[n] = {};
			break;
		case "list":
			e[n] = [];
			break;
		case "enum":
			e[n] = t.enum.values[0].number;
			break;
		case "scalar": e[n] = Be(t.scalar, t.longAsString);
	}
}
function Xe(e) {
	for (let t of e.field) Ke(t, "jsonName") || (t.jsonName = Se(t.name));
	e.nestedType.forEach(Xe);
}
function Ze(e, t) {
	let n = e.values.find((e) => e.name === t);
	if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
	return n.number;
}
function Qe(e, t) {
	switch (e) {
		case g.STRING: return t;
		case g.BYTES: {
			let n = $e(t);
			if (n === !1) throw Error(`cannot parse ${g[e]} default value: ${t}`);
			return n;
		}
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64: return h.parse(t);
		case g.UINT64:
		case g.FIXED64: return h.uParse(t);
		case g.DOUBLE:
		case g.FLOAT: switch (t) {
			case "inf": return 1e400;
			case "-inf": return -1e400;
			case "nan": return NaN;
			default: return parseFloat(t);
		}
		case g.BOOL: return t === "true";
		case g.INT32:
		case g.UINT32:
		case g.SINT32:
		case g.FIXED32:
		case g.SFIXED32: return parseInt(t, 10);
	}
}
function $e(e) {
	let t = [], n = {
		tail: e,
		c: "",
		next() {
			return this.tail.length != 0 && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
		},
		take(e) {
			if (this.tail.length >= e) {
				let t = this.tail.substring(0, e);
				return this.tail = this.tail.substring(e), t;
			}
			return !1;
		}
	};
	for (; n.next();) if (n.c === "\\") {
		if (n.next()) switch (n.c) {
			case "\\":
				t.push(n.c.charCodeAt(0));
				break;
			case "b":
				t.push(8);
				break;
			case "f":
				t.push(12);
				break;
			case "n":
				t.push(10);
				break;
			case "r":
				t.push(13);
				break;
			case "t":
				t.push(9);
				break;
			case "v":
				t.push(11);
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 8);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "x": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "u": {
				let e = n.c, r = n.take(4);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				let a = /* @__PURE__ */ new Uint8Array(4);
				new DataView(a.buffer).setInt32(0, i, !0), t.push(a[0], a[1], a[2], a[3]);
				break;
			}
			case "U": {
				let e = n.c, r = n.take(8);
				if (r === !1) return !1;
				let i = h.uEnc(e + r), a = /* @__PURE__ */ new Uint8Array(8), o = new DataView(a.buffer);
				o.setInt32(0, i.lo, !0), o.setInt32(4, i.hi, !0), t.push(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]);
				break;
			}
		}
	} else t.push(n.c.charCodeAt(0));
	return new Uint8Array(t);
}
function* et(e) {
	switch (e.kind) {
		case "file":
			for (let t of e.messages) yield t, yield* et(t);
			yield* e.enums, yield* e.services, yield* e.extensions;
			break;
		case "message":
			for (let t of e.nestedMessages) yield t, yield* et(t);
			yield* e.nestedEnums, yield* e.nestedExtensions;
	}
}
function tt(...e) {
	let t = nt();
	if (!e.length) return t;
	if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
		for (let n of e[0].file) xt(n, t);
		return t;
	}
	if ("$typeName" in e[0]) {
		let n = e[0], r = e[1], i = /* @__PURE__ */ new Set();
		function a(e) {
			let n = [];
			for (let a of e.dependency) {
				if (t.getFile(a) != null || i.has(a)) continue;
				let o = r(a);
				if (!o) throw Error(`Unable to resolve ${a}, imported by ${e.name}`);
				"kind" in o ? t.addFile(o, !1, !0) : (i.add(o.name), n.push(o));
			}
			return n.concat(...n.map(a));
		}
		for (let e of [n, ...a(n)].reverse()) xt(e, t);
	} else for (let n of e) for (let e of n.files) t.addFile(e);
	return t;
}
function nt() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	return {
		kind: "registry",
		types: e,
		extendees: t,
		[Symbol.iterator]() {
			return e.values();
		},
		get files() {
			return n.values();
		},
		addFile(e, t, r) {
			if (n.set(e.proto.name, e), !t) for (let t of et(e)) this.add(t);
			if (r) for (let n of e.dependencies) this.addFile(n, t, r);
		},
		add(n) {
			if (n.kind == "extension") {
				let e = t.get(n.extendee.typeName);
				e || t.set(n.extendee.typeName, e = /* @__PURE__ */ new Map()), e.set(n.number, n);
			}
			e.set(n.typeName, n);
		},
		get(t) {
			return e.get(t);
		},
		getFile(e) {
			return n.get(e);
		},
		getMessage(t) {
			let n = e.get(t);
			return n?.kind == "message" ? n : void 0;
		},
		getEnum(t) {
			let n = e.get(t);
			return n?.kind == "enum" ? n : void 0;
		},
		getExtension(t) {
			let n = e.get(t);
			return n?.kind == "extension" ? n : void 0;
		},
		getExtensionFor(e, n) {
			return t.get(e.typeName)?.get(n);
		},
		getService(t) {
			let n = e.get(t);
			return n?.kind == "service" ? n : void 0;
		}
	};
}
var rt = 998, it = 999, at = 9, ot = 10, st = 11, ct = 12, lt = 14, ut = 3, dt = 2, ft = 1, pt = 0, mt = 1, ht = 2, gt = 3, _t = 1, vt = 2, yt = 1, bt = {
	998: {
		fieldPresence: 1,
		enumType: 2,
		repeatedFieldEncoding: 2,
		utf8Validation: 3,
		messageEncoding: 1,
		jsonFormat: 2,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1
	},
	999: {
		fieldPresence: 2,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1
	},
	1e3: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1
	},
	1001: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 1,
		defaultSymbolVisibility: 2
	}
};
function xt(e, t) {
	let n = {
		kind: "file",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		edition: At(e),
		name: e.name.replace(/\.proto$/, ""),
		dependencies: jt(e, t),
		enums: [],
		messages: [],
		extensions: [],
		services: [],
		toString() {
			return `file ${e.name}`;
		}
	}, r = /* @__PURE__ */ new Map(), i = {
		get(e) {
			return r.get(e);
		},
		add(e) {
			Ut(e.proto.options?.mapEntry === !0), r.set(e.typeName, e);
		}
	};
	for (let r of e.enumType) wt(r, n, void 0, t);
	for (let r of e.messageType) Tt(r, n, void 0, t, i);
	for (let r of e.service) Et(r, n, t);
	St(n, t);
	for (let e of r.values()) Ct(e, t, i);
	for (let e of n.messages) Ct(e, t, i), St(e, t);
	t.addFile(n, !0);
}
function St(e, t) {
	switch (e.kind) {
		case "file":
			for (let n of e.proto.extension) {
				let r = kt(n, e, t);
				e.extensions.push(r), t.add(r);
			}
			break;
		case "message":
			for (let n of e.proto.extension) {
				let r = kt(n, e, t);
				e.nestedExtensions.push(r), t.add(r);
			}
			for (let n of e.nestedMessages) St(n, t);
	}
}
function Ct(e, t, n) {
	let r = e.proto.oneofDecl.map((t) => Ot(t, e)), i = /* @__PURE__ */ new Set();
	for (let a of e.proto.field) {
		let o = It(a, r), s = kt(a, e, t, o, n);
		e.fields.push(s), e.field[s.localName] = s, o === void 0 ? e.members.push(s) : (o.fields.push(s), i.has(o) || (i.add(o), e.members.push(o)));
	}
	for (let t of r.filter((e) => i.has(e))) e.oneofs.push(t);
	for (let r of e.nestedMessages) Ct(r, t, n);
}
function wt(e, t, n, r) {
	let i = Mt(e.name, e.value), a = {
		kind: "enum",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		open: !0,
		name: e.name,
		typeName: Pt(e, n, t),
		value: {},
		values: [],
		sharedPrefix: i,
		toString() {
			return `enum ${this.typeName}`;
		}
	};
	a.open = Bt(a), r.add(a);
	for (let t of e.value) {
		let e = t.name;
		a.values.push(a.value[t.number] = {
			kind: "enum_value",
			proto: t,
			deprecated: t.options?.deprecated ?? !1,
			parent: a,
			name: e,
			localName: we(i == null ? e : e.substring(i.length)),
			number: t.number,
			toString() {
				return `enum value ${a.typeName}.${e}`;
			}
		});
	}
	(n?.nestedEnums ?? t.enums).push(a);
}
function Tt(e, t, n, r, i) {
	let a = {
		kind: "message",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		name: e.name,
		typeName: Pt(e, n, t),
		fields: [],
		field: {},
		oneofs: [],
		members: [],
		nestedEnums: [],
		nestedMessages: [],
		nestedExtensions: [],
		toString() {
			return `message ${this.typeName}`;
		}
	};
	e.options?.mapEntry === !0 ? i.add(a) : ((n?.nestedMessages ?? t.messages).push(a), r.add(a));
	for (let n of e.enumType) wt(n, t, a, r);
	for (let n of e.nestedType) Tt(n, t, a, r, i);
}
function Et(e, t, n) {
	let r = {
		kind: "service",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		name: e.name,
		typeName: Pt(e, void 0, t),
		methods: [],
		method: {},
		toString() {
			return `service ${this.typeName}`;
		}
	};
	t.services.push(r), n.add(r);
	for (let t of e.method) {
		let e = Dt(t, r, n);
		r.methods.push(e), r.method[e.localName] = e;
	}
}
function Dt(e, t, n) {
	let r;
	r = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
	let i = n.getMessage(Ft(e.inputType)), a = n.getMessage(Ft(e.outputType));
	Ut(i, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), Ut(a, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
	let o = e.name;
	return {
		kind: "rpc",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		parent: t,
		name: o,
		localName: we(o.length ? we(o[0].toLowerCase() + o.substring(1)) : o),
		methodKind: r,
		input: i,
		output: a,
		idempotency: e.options?.idempotencyLevel ?? pt,
		toString() {
			return `rpc ${t.typeName}.${o}`;
		}
	};
}
function Ot(e, t) {
	return {
		kind: "oneof",
		proto: e,
		deprecated: !1,
		parent: t,
		fields: [],
		name: e.name,
		localName: we(Se(e.name)),
		toString() {
			return `oneof ${t.typeName}.${this.name}`;
		}
	};
}
function kt(e, t, n, r, i) {
	let a = i === void 0, o = {
		kind: "field",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		name: e.name,
		number: e.number,
		scalar: void 0,
		message: void 0,
		enum: void 0,
		presence: Lt(e, r, a, t),
		listKind: void 0,
		mapKind: void 0,
		mapKey: void 0,
		delimitedEncoding: void 0,
		packed: void 0,
		longAsString: !1,
		getDefaultValue: void 0
	};
	if (a) {
		let r = t.kind == "file" ? t : t.file, i = t.kind == "file" ? void 0 : t, a = Pt(e, i, r);
		o.kind = "extension", o.file = r, o.parent = i, o.oneof = void 0, o.typeName = a, o.jsonName = `[${a}]`, o.toString = () => `extension ${a}`;
		let s = n.getMessage(Ft(e.extendee));
		Ut(s, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), o.extendee = s;
	} else {
		let n = t;
		Ut(n.kind == "message"), o.parent = n, o.oneof = r, o.localName = r ? Se(e.name) : we(Se(e.name)), o.jsonName = e.jsonName, o.toString = () => `field ${n.typeName}.${e.name}`;
	}
	let s = e.label, c = e.type, l = e.options?.jstype;
	if (s === ut) {
		let r = c == st ? i?.get(Ft(e.typeName)) : void 0;
		if (r) {
			o.fieldKind = "map";
			let { key: e, value: t } = zt(r);
			return o.mapKey = e.scalar, o.mapKind = t.fieldKind, o.message = t.message, o.delimitedEncoding = !1, o.enum = t.enum, o.scalar = t.scalar, o;
		}
		switch (o.fieldKind = "list", c) {
			case st:
			case ot:
				o.listKind = "message", o.message = n.getMessage(Ft(e.typeName)), Ut(o.message), o.delimitedEncoding = Vt(e, t);
				break;
			case lt:
				o.listKind = "enum", o.enum = n.getEnum(Ft(e.typeName)), Ut(o.enum);
				break;
			default: o.listKind = "scalar", o.scalar = c, o.longAsString = l == ft;
		}
		return o.packed = Rt(e, t), o;
	}
	switch (c) {
		case st:
		case ot:
			o.fieldKind = "message", o.message = n.getMessage(Ft(e.typeName)), Ut(o.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.delimitedEncoding = Vt(e, t), o.getDefaultValue = () => void 0;
			break;
		case lt: {
			let t = n.getEnum(Ft(e.typeName));
			Ut(t !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.fieldKind = "enum", o.enum = n.getEnum(Ft(e.typeName)), o.getDefaultValue = () => Ke(e, "defaultValue") ? Ze(t, e.defaultValue) : void 0;
			break;
		}
		default: o.fieldKind = "scalar", o.scalar = c, o.longAsString = l == ft, o.getDefaultValue = () => Ke(e, "defaultValue") ? Qe(c, e.defaultValue) : void 0;
	}
	return o;
}
function At(e) {
	switch (e.syntax) {
		case "":
		case "proto2": return rt;
		case "proto3": return it;
		case "editions":
			if (e.edition in bt) return e.edition;
			throw Error(`${e.name}: unsupported edition`);
		default: throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
	}
}
function jt(e, t) {
	return e.dependency.map((n) => {
		let r = t.getFile(n);
		if (!r) throw Error(`Cannot find ${n}, imported by ${e.name}`);
		return r;
	});
}
function Mt(e, t) {
	let n = Nt(e) + "_";
	for (let e of t) {
		if (!e.name.toLowerCase().startsWith(n)) return;
		let t = e.name.substring(n.length);
		if (t.length == 0 || /^\d/.test(t)) return;
	}
	return n;
}
function Nt(e) {
	return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, (e) => "_" + e)).toLowerCase();
}
function Pt(e, t, n) {
	let r;
	return r = t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
}
function Ft(e) {
	return e.startsWith(".") ? e.substring(1) : e;
}
function It(e, t) {
	if (!Ke(e, "oneofIndex") || e.proto3Optional) return;
	let n = t[e.oneofIndex];
	return Ut(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
}
function Lt(e, t, n, r) {
	if (e.label == dt) return gt;
	if (e.label == ut) return ht;
	if (t || e.proto3Optional || n) return mt;
	let i = Ht("fieldPresence", {
		proto: e,
		parent: r
	});
	return i == ht && (e.type == st || e.type == ot) ? mt : i;
}
function Rt(e, t) {
	if (e.label != ut) return !1;
	switch (e.type) {
		case at:
		case ct:
		case ot:
		case st: return !1;
	}
	let n = e.options;
	return n && Ke(n, "packed") ? n.packed : _t == Ht("repeatedFieldEncoding", {
		proto: e,
		parent: t
	});
}
function zt(e) {
	let t = e.fields.find((e) => e.number === 1), n = e.fields.find((e) => e.number === 2);
	return Ut(t && t.fieldKind == "scalar" && t.scalar != g.BYTES && t.scalar != g.FLOAT && t.scalar != g.DOUBLE && n && n.fieldKind != "list" && n.fieldKind != "map"), {
		key: t,
		value: n
	};
}
function Bt(e) {
	return yt == Ht("enumType", {
		proto: e.proto,
		parent: e.parent ?? e.file
	});
}
function Vt(e, t) {
	return e.type == ot || vt == Ht("messageEncoding", {
		proto: e,
		parent: t
	});
}
function Ht(e, t) {
	let n = t.proto.options?.features;
	if (n) {
		let t = n[e];
		if (t != 0) return t;
	}
	if ("kind" in t) {
		if (t.kind == "message") return Ht(e, t.parent ?? t.file);
		let n = bt[t.edition];
		if (!n) throw Error(`feature default for edition ${t.edition} not found`);
		return n[e];
	}
	return Ht(e, t.parent);
}
function Ut(e, t) {
	if (!e) throw Error(t);
}
function Wt(e) {
	let t = Gt(e);
	return t.messageType.forEach(Xe), tt(t, () => void 0).getFile(t.name);
}
function Gt(e) {
	return Object.assign(Object.create({
		syntax: "",
		edition: 0
	}), Object.assign(Object.assign({
		$typeName: "google.protobuf.FileDescriptorProto",
		dependency: [],
		publicDependency: [],
		weakDependency: [],
		optionDependency: [],
		service: [],
		extension: []
	}, e), {
		messageType: e.messageType.map(Kt),
		enumType: e.enumType.map(Yt)
	}));
}
function Kt(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.DescriptorProto",
		name: e.name,
		field: e.field?.map(qt) ?? [],
		extension: [],
		nestedType: e.nestedType?.map(Kt) ?? [],
		enumType: e.enumType?.map(Yt) ?? [],
		extensionRange: e.extensionRange?.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e)) ?? [],
		oneofDecl: [],
		reservedRange: [],
		reservedName: []
	});
}
function qt(e) {
	return Object.assign(Object.create({
		label: 1,
		typeName: "",
		extendee: "",
		defaultValue: "",
		oneofIndex: 0,
		jsonName: "",
		proto3Optional: !1
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, e), { options: e.options ? Jt(e.options) : void 0 }));
}
function Jt(e) {
	return Object.assign(Object.create({
		ctype: 0,
		packed: !1,
		jstype: 0,
		lazy: !1,
		unverifiedLazy: !1,
		deprecated: !1,
		weak: !1,
		debugRedact: !1,
		retention: 0
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldOptions" }, e), {
		targets: e.targets ?? [],
		editionDefaults: e.editionDefaults?.map((e) => Object.assign({ $typeName: "google.protobuf.FieldOptions.EditionDefault" }, e)) ?? [],
		uninterpretedOption: []
	}));
}
function Yt(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.EnumDescriptorProto",
		name: e.name,
		reservedName: [],
		reservedRange: [],
		value: e.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
	});
}
function Xt(e) {
	let t = tn(), n = e.length * 3 / 4;
	e[e.length - 2] == "=" ? n -= 2 : e[e.length - 1] == "=" && --n;
	let r = new Uint8Array(n), i = 0, a = 0, o, s = 0;
	for (let n = 0; n < e.length; n++) {
		if (o = t[e.charCodeAt(n)], o === void 0) switch (e[n]) {
			case "=": a = 0;
			case "\n":
			case "\r":
			case "	":
			case " ": continue;
			default: throw Error("invalid base64 string");
		}
		switch (a) {
			case 0:
				s = o, a = 1;
				break;
			case 1:
				r[i++] = s << 2 | (o & 48) >> 4, s = o, a = 2;
				break;
			case 2:
				r[i++] = (s & 15) << 4 | (o & 60) >> 2, s = o, a = 3;
				break;
			case 3: r[i++] = (s & 3) << 6 | o, a = 0;
		}
	}
	if (a == 1) throw Error("invalid base64 string");
	return r.subarray(0, i);
}
var Zt, Qt, $t;
function en(e) {
	return Zt || (Zt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Qt = Zt.slice(0, -2).concat("-", "_")), e == "url" ? Qt : Zt;
}
function tn() {
	if (!$t) {
		$t = [];
		let e = en("std");
		for (let t = 0; t < e.length; t++) $t[e[t].charCodeAt(0)] = t;
		$t[45] = e.indexOf("+"), $t[95] = e.indexOf("/");
	}
	return $t;
}
function nn(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
var rn = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
};
function an(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function on(e, t) {
	if (an(e) && Ue in e && "add" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.listKind == r.listKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function sn(e, t) {
	if (an(e) && Ue in e && "has" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.mapKey === r.mapKey && n.mapKind == r.mapKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function cn(e, t) {
	return an(e) && Ue in e && "desc" in e && an(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
var ln = Symbol.for("@bufbuild/protobuf/text-encoding");
function un() {
	if (globalThis[ln] == null) {
		let e = new globalThis.TextEncoder(), t = new globalThis.TextDecoder();
		globalThis[ln] = {
			encodeUtf8(t) {
				return e.encode(t);
			},
			decodeUtf8(e) {
				return t.decode(e);
			},
			checkUtf8(e) {
				try {
					return !0;
				} catch {
					return !1;
				}
			}
		};
	}
	return globalThis[ln];
}
var _;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(_ ||= {});
var dn = 34028234663852886e22, fn = -34028234663852886e22, pn = 0xffffffff, mn = 0x7fffffff, hn = -0x80000000, gn = class {
	constructor(e = un().encodeUtf8) {
		this.encodeUtf8 = e, this.stack = [], this.chunks = [], this.buf = [];
	}
	finish() {
		this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []);
		let e = 0;
		for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
		let t = new Uint8Array(e), n = 0;
		for (let e = 0; e < this.chunks.length; e++) t.set(this.chunks[e], n), n += this.chunks[e].length;
		return this.chunks = [], t;
	}
	fork() {
		return this.stack.push({
			chunks: this.chunks,
			buf: this.buf
		}), this.chunks = [], this.buf = [], this;
	}
	join() {
		let e = this.finish(), t = this.stack.pop();
		if (!t) throw Error("invalid state, fork stack empty");
		return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
	}
	tag(e, t) {
		return this.uint32((e << 3 | t) >>> 0);
	}
	raw(e) {
		return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
	}
	uint32(e) {
		for (yn(e); e > 127;) this.buf.push(e & 127 | 128), e >>>= 7;
		return this.buf.push(e), this;
	}
	int32(e) {
		return vn(e), Fe(e, this.buf), this;
	}
	bool(e) {
		return this.buf.push(+!!e), this;
	}
	bytes(e) {
		return this.uint32(e.byteLength), this.raw(e);
	}
	string(e) {
		let t = this.encodeUtf8(e);
		return this.uint32(t.byteLength), this.raw(t);
	}
	float(e) {
		bn(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
	}
	double(e) {
		let t = /* @__PURE__ */ new Uint8Array(8);
		return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
	}
	fixed32(e) {
		yn(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
	}
	sfixed32(e) {
		vn(e);
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
	}
	sint32(e) {
		return vn(e), e = (e << 1 ^ e >> 31) >>> 0, Fe(e, this.buf), this;
	}
	sfixed64(e) {
		let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer), r = h.enc(e);
		return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
	}
	fixed64(e) {
		let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer), r = h.uEnc(e);
		return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
	}
	int64(e) {
		let t = h.enc(e);
		return Ee(t.lo, t.hi, this.buf), this;
	}
	sint64(e) {
		let t = h.enc(e), n = t.hi >> 31;
		return Ee(t.lo << 1 ^ n, (t.hi << 1 | t.lo >>> 31) ^ n, this.buf), this;
	}
	uint64(e) {
		let t = h.uEnc(e);
		return Ee(t.lo, t.hi, this.buf), this;
	}
}, _n = class {
	constructor(e, t = un().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64 = Te, this.uint32 = Ie, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.uint32(), t = e >>> 3, n = e & 7;
		if (t <= 0 || n < 0 || n > 5) throw Error("illegal tag: field no " + t + " wire type " + n);
		return [t, n];
	}
	skip(e, t) {
		let n = this.pos;
		switch (e) {
			case _.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case _.Bit64: this.pos += 4;
			case _.Bit32:
				this.pos += 4;
				break;
			case _.LengthDelimited:
				let n = this.uint32();
				this.pos += n;
				break;
			case _.StartGroup:
				for (;;) {
					let [e, n] = this.tag();
					if (n === _.EndGroup) {
						if (t !== void 0 && e !== t) throw Error("invalid end group tag");
						break;
					}
					this.skip(n, e);
				}
				break;
			default: throw Error("cant skip wire type " + e);
		}
		return this.assertBounds(), this.buf.subarray(n, this.pos);
	}
	assertBounds() {
		if (this.pos > this.len) throw RangeError("premature EOF");
	}
	int32() {
		return this.uint32() | 0;
	}
	sint32() {
		let e = this.uint32();
		return e >>> 1 ^ -(e & 1);
	}
	int64() {
		return h.dec(...this.varint64());
	}
	uint64() {
		return h.uDec(...this.varint64());
	}
	sint64() {
		let [e, t] = this.varint64(), n = -(e & 1);
		return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, h.dec(e, t);
	}
	bool() {
		let [e, t] = this.varint64();
		return e !== 0 || t !== 0;
	}
	fixed32() {
		return this.view.getUint32((this.pos += 4) - 4, !0);
	}
	sfixed32() {
		return this.view.getInt32((this.pos += 4) - 4, !0);
	}
	fixed64() {
		return h.uDec(this.sfixed32(), this.sfixed32());
	}
	sfixed64() {
		return h.dec(this.sfixed32(), this.sfixed32());
	}
	float() {
		return this.view.getFloat32((this.pos += 4) - 4, !0);
	}
	double() {
		return this.view.getFloat64((this.pos += 8) - 8, !0);
	}
	bytes() {
		let e = this.uint32(), t = this.pos;
		return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
	}
	string() {
		return this.decodeUtf8(this.bytes());
	}
};
function vn(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > mn || e < hn) throw Error("invalid int32: " + e);
}
function yn(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > pn || e < 0) throw Error("invalid uint32: " + e);
}
function bn(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (Number.isFinite(e) && (e > dn || e < fn)) throw Error("invalid float32: " + e);
}
function xn(e, t) {
	let n = e.fieldKind == "list" ? on(t, e) : e.fieldKind == "map" ? sn(t, e) : wn(e, t);
	if (n === !0) return;
	let r;
	switch (e.fieldKind) {
		case "list":
			r = `expected ${kn(e)}, got ${Dn(t)}`;
			break;
		case "map":
			r = `expected ${An(e)}, got ${Dn(t)}`;
			break;
		default: r = En(e, t, n);
	}
	return new rn(e, r);
}
function Sn(e, t, n) {
	let r = wn(e, n);
	if (r !== !0) return new rn(e, `list item #${t + 1}: ${En(e, n, r)}`);
}
function Cn(e, t, n) {
	let r = Tn(t, e.mapKey);
	if (r !== !0) return new rn(e, `invalid map key: ${En({ scalar: e.mapKey }, t, r)}`);
	let i = wn(e, n);
	if (i !== !0) return new rn(e, `map entry ${Dn(t)}: ${En(e, n, i)}`);
}
function wn(e, t) {
	return e.scalar === void 0 ? e.enum === void 0 ? cn(t, e.message) : e.enum.open ? Number.isInteger(t) : e.enum.values.some((e) => e.number === t) : Tn(t, e.scalar);
}
function Tn(e, t) {
	switch (t) {
		case g.DOUBLE: return typeof e == "number";
		case g.FLOAT: return typeof e == "number" ? Number.isNaN(e) || !Number.isFinite(e) ? !0 : e > dn || e < fn ? `${e.toFixed()} out of range` : !0 : !1;
		case g.INT32:
		case g.SFIXED32:
		case g.SINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > mn || e < hn ? `${e.toFixed()} out of range` : !0;
		case g.FIXED32:
		case g.UINT32: return typeof e != "number" || !Number.isInteger(e) ? !1 : e > pn || e < 0 ? `${e.toFixed()} out of range` : !0;
		case g.BOOL: return typeof e == "boolean";
		case g.STRING: return typeof e == "string" ? un().checkUtf8(e) || "invalid UTF8" : !1;
		case g.BYTES: return e instanceof Uint8Array;
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return h.parse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		case g.FIXED64:
		case g.UINT64:
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return h.uParse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
	}
}
function En(e, t, n) {
	return n = typeof n == "string" ? `: ${n}` : `, got ${Dn(t)}`, e.scalar === void 0 ? e.enum === void 0 ? `expected ${On(e.message)}` + n : `expected ${e.enum.toString()}` + n : `expected ${jn(e.scalar)}` + n;
}
function Dn(e) {
	switch (typeof e) {
		case "object": return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : on(e) ? kn(e.field()) : sn(e) ? An(e.field()) : cn(e) ? On(e.desc) : nn(e) ? `message ${e.$typeName}` : "object";
		case "string": return e.length > 30 ? "string" : `"${e.split("\"").join("\\\"")}"`;
		case "boolean":
		case "number": return String(e);
		case "bigint": return String(e) + "n";
		default: return typeof e;
	}
}
function On(e) {
	return `ReflectMessage (${e.typeName})`;
}
function kn(e) {
	switch (e.listKind) {
		case "message": return `ReflectList (${e.message.toString()})`;
		case "enum": return `ReflectList (${e.enum.toString()})`;
		case "scalar": return `ReflectList (${g[e.scalar]})`;
	}
}
function An(e) {
	switch (e.mapKind) {
		case "message": return `ReflectMap (${g[e.mapKey]}, ${e.message.toString()})`;
		case "enum": return `ReflectMap (${g[e.mapKey]}, ${e.enum.toString()})`;
		case "scalar": return `ReflectMap (${g[e.mapKey]}, ${g[e.scalar]})`;
	}
}
function jn(e) {
	switch (e) {
		case g.STRING: return "string";
		case g.BOOL: return "boolean";
		case g.INT64:
		case g.SINT64:
		case g.SFIXED64: return "bigint (int64)";
		case g.UINT64:
		case g.FIXED64: return "bigint (uint64)";
		case g.BYTES: return "Uint8Array";
		case g.DOUBLE: return "number (float64)";
		case g.FLOAT: return "number (float32)";
		case g.FIXED32:
		case g.UINT32: return "number (uint32)";
		case g.INT32:
		case g.SFIXED32:
		case g.SINT32: return "number (int32)";
	}
}
function Mn(e) {
	return Pn(e.$typeName);
}
function Nn(e) {
	let t = e.fields[0];
	return Pn(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
function Pn(e) {
	return e.startsWith("google.protobuf.") && [
		"DoubleValue",
		"FloatValue",
		"Int64Value",
		"UInt64Value",
		"Int32Value",
		"UInt32Value",
		"BoolValue",
		"StringValue",
		"BytesValue"
	].includes(e.substring(16));
}
var Fn = 999, In = 998, Ln = 2;
function v(e, t) {
	if (nn(t, e)) return t;
	let n = qn(e);
	return t !== void 0 && Rn(e, n, t), n;
}
function Rn(e, t, n) {
	for (let r of e.members) {
		let e = n[r.localName];
		if (e == null) continue;
		let i;
		if (r.kind == "oneof") {
			let t = We(n, r);
			if (!t) continue;
			i = t, e = qe(n, t);
		} else i = r;
		switch (i.fieldKind) {
			case "message":
				e = Hn(i, e);
				break;
			case "scalar":
				e = zn(i, e);
				break;
			case "list":
				e = Vn(i, e);
				break;
			case "map": e = Bn(i, e);
		}
		Je(t, i, e);
	}
	return t;
}
function zn(e, t) {
	return e.scalar == g.BYTES ? Un(t) : t;
}
function Bn(e, t) {
	if (an(t)) {
		if (e.scalar == g.BYTES) return Wn(t, Un);
		if (e.mapKind == "message") return Wn(t, (t) => Hn(e, t));
	}
	return t;
}
function Vn(e, t) {
	if (Array.isArray(t)) {
		if (e.scalar == g.BYTES) return t.map(Un);
		if (e.listKind == "message") return t.map((t) => Hn(e, t));
	}
	return t;
}
function Hn(e, t) {
	if (e.fieldKind == "message" && !e.oneof && Nn(e.message)) return zn(e.message.fields[0], t);
	if (an(t)) {
		if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return t;
		if (!nn(t, e.message)) return v(e.message, t);
	}
	return t;
}
function Un(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function Wn(e, t) {
	let n = {};
	for (let r of Object.entries(e)) n[r[0]] = t(r[1]);
	return n;
}
var Gn = Symbol(), Kn = /* @__PURE__ */ new WeakMap();
function qn(e) {
	let t;
	if (Jn(e)) {
		let n = Kn.get(e), r, i;
		if (n) ({prototype: r, members: i} = n);
		else {
			r = {}, i = /* @__PURE__ */ new Set();
			for (let t of e.members) t.kind != "oneof" && (t.fieldKind == "scalar" || t.fieldKind == "enum") && t.presence != Ln && (i.add(t), r[t.localName] = Yn(t));
			Kn.set(e, {
				prototype: r,
				members: i
			});
		}
		t = Object.create(r), t.$typeName = e.typeName;
		for (let n of e.members) i.has(n) || (n.kind != "field" || n.fieldKind != "message" && (n.fieldKind != "scalar" && n.fieldKind != "enum" || n.presence == Ln)) && (t[n.localName] = Yn(n));
	} else {
		t = { $typeName: e.typeName };
		for (let n of e.members) (n.kind == "oneof" || n.presence == Ln) && (t[n.localName] = Yn(n));
	}
	return t;
}
function Jn(e) {
	switch (e.file.edition) {
		case Fn: return !1;
		case In: return !0;
		default: return e.fields.some((e) => e.presence != Ln && e.fieldKind != "message" && !e.oneof);
	}
}
function Yn(e) {
	if (e.kind == "oneof") return { case: void 0 };
	if (e.fieldKind == "list") return [];
	if (e.fieldKind == "map") return {};
	if (e.fieldKind == "message") return Gn;
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? Be(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
function Xn(e, t, n = !0) {
	return new Zn(e, t, n);
}
var Zn = class {
	get sortedFields() {
		return this._sortedFields ??= this.desc.fields.concat().sort((e, t) => e.number - t.number);
	}
	constructor(e, t, n = !0) {
		this.lists = /* @__PURE__ */ new Map(), this.maps = /* @__PURE__ */ new Map(), this.check = n, this.desc = e, this.message = this[Ue] = t ?? v(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
	}
	findNumber(e) {
		return this._fieldsByNumber ||= new Map(this.desc.fields.map((e) => [e.number, e])), this._fieldsByNumber.get(e);
	}
	oneofCase(e) {
		return Qn(this.message, e), We(this.message, e);
	}
	isSet(e) {
		return Qn(this.message, e), Ge(this.message, e);
	}
	clear(e) {
		Qn(this.message, e), Ye(this.message, e);
	}
	get(e) {
		Qn(this.message, e);
		let t = qe(this.message, e);
		switch (e.fieldKind) {
			case "list":
				let n = this.lists.get(e);
				return n && n[Ue] === t || this.lists.set(e, n = new $n(e, t, this.check)), n;
			case "map":
				let r = this.maps.get(e);
				return r && r[Ue] === t || this.maps.set(e, r = new er(e, t, this.check)), r;
			case "message": return nr(e, t, this.check);
			case "scalar": return t === void 0 ? Be(e.scalar, !1) : lr(e, t);
			case "enum": return t ?? e.enum.values[0].number;
		}
	}
	set(e, t) {
		if (Qn(this.message, e), this.check) {
			let n = xn(e, t);
			if (n) throw n;
		}
		let n;
		n = e.fieldKind == "message" ? tr(e, t) : sn(t) || on(t) ? t[Ue] : ur(e, t), Je(this.message, e, n);
	}
	getUnknown() {
		return this.message.$unknown;
	}
	setUnknown(e) {
		this.message.$unknown = e;
	}
};
function Qn(e, t) {
	if (t.parent.typeName !== e.$typeName) throw new rn(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
var $n = class {
	field() {
		return this._field;
	}
	get size() {
		return this._arr.length;
	}
	constructor(e, t, n) {
		this._field = e, this._arr = this[Ue] = t, this.check = n;
	}
	get(e) {
		let t = this._arr[e];
		return t === void 0 ? void 0 : ir(this._field, t, this.check);
	}
	set(e, t) {
		if (e < 0 || e >= this._arr.length) throw new rn(this._field, `list item #${e + 1}: out of range`);
		if (this.check) {
			let n = Sn(this._field, e, t);
			if (n) throw n;
		}
		this._arr[e] = rr(this._field, t);
	}
	add(e) {
		if (this.check) {
			let t = Sn(this._field, this._arr.length, e);
			if (t) throw t;
		}
		this._arr.push(rr(this._field, e));
	}
	clear() {
		this._arr.splice(0, this._arr.length);
	}
	[Symbol.iterator]() {
		return this.values();
	}
	keys() {
		return this._arr.keys();
	}
	*values() {
		for (let e of this._arr) yield ir(this._field, e, this.check);
	}
	*entries() {
		for (let e = 0; e < this._arr.length; e++) yield [e, ir(this._field, this._arr[e], this.check)];
	}
}, er = class {
	constructor(e, t, n = !0) {
		this.obj = this[Ue] = t ?? {}, this.check = n, this._field = e;
	}
	field() {
		return this._field;
	}
	set(e, t) {
		if (this.check) {
			let n = Cn(this._field, e, t);
			if (n) throw n;
		}
		return this.obj[sr(e)] = ar(this._field, t), this;
	}
	delete(e) {
		let t = sr(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
		return n && delete this.obj[t], n;
	}
	clear() {
		for (let e of Object.keys(this.obj)) delete this.obj[e];
	}
	get(e) {
		let t = this.obj[sr(e)];
		return t !== void 0 && (t = or(this._field, t, this.check)), t;
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.obj, sr(e));
	}
	*keys() {
		for (let e of Object.keys(this.obj)) yield cr(e, this._field.mapKey);
	}
	*entries() {
		for (let e of Object.entries(this.obj)) yield [cr(e[0], this._field.mapKey), or(this._field, e[1], this.check)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return Object.keys(this.obj).length;
	}
	*values() {
		for (let e of Object.values(this.obj)) yield or(this._field, e, this.check);
	}
	forEach(e, t) {
		for (let n of this.entries()) e.call(t, n[1], n[0], this);
	}
};
function tr(e, t) {
	return cn(t) ? Mn(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? fr(t.message) : t.message : t;
}
function nr(e, t, n) {
	return t !== void 0 && (Nn(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
		$typeName: e.message.typeName,
		value: lr(e.message.fields[0], t)
	} : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && an(t) && (t = dr(t))), new Zn(e.message, t, n);
}
function rr(e, t) {
	return e.listKind == "message" ? tr(e, t) : ur(e, t);
}
function ir(e, t, n) {
	return e.listKind == "message" ? nr(e, t, n) : lr(e, t);
}
function ar(e, t) {
	return e.mapKind == "message" ? tr(e, t) : ur(e, t);
}
function or(e, t, n) {
	return e.mapKind == "message" ? nr(e, t, n) : t;
}
function sr(e) {
	return typeof e == "string" || typeof e == "number" ? e : String(e);
}
function cr(e, t) {
	switch (t) {
		case g.STRING: return e;
		case g.INT32:
		case g.FIXED32:
		case g.UINT32:
		case g.SFIXED32:
		case g.SINT32: {
			let t = Number.parseInt(e);
			if (Number.isFinite(t)) return t;
			break;
		}
		case g.BOOL:
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			break;
		case g.UINT64:
		case g.FIXED64:
			try {
				return h.uParse(e);
			} catch {}
			break;
		default: try {
			return h.parse(e);
		} catch {}
	}
	return e;
}
function lr(e, t) {
	switch (e.scalar) {
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64:
			"longAsString" in e && e.longAsString && typeof t == "string" && (t = h.parse(t));
			break;
		case g.FIXED64:
		case g.UINT64: "longAsString" in e && e.longAsString && typeof t == "string" && (t = h.uParse(t));
	}
	return t;
}
function ur(e, t) {
	switch (e.scalar) {
		case g.INT64:
		case g.SFIXED64:
		case g.SINT64:
			"longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = h.parse(t));
			break;
		case g.FIXED64:
		case g.UINT64: "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = h.uParse(t));
	}
	return t;
}
function dr(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (an(e)) for (let [n, r] of Object.entries(e)) t.fields[n] = mr(r);
	return t;
}
function fr(e) {
	let t = {};
	for (let [n, r] of Object.entries(e.fields)) t[n] = pr(r);
	return t;
}
function pr(e) {
	switch (e.kind.case) {
		case "structValue": return fr(e.kind.value);
		case "listValue": return e.kind.value.values.map(pr);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function mr(e) {
	let t = {
		$typeName: "google.protobuf.Value",
		kind: { case: void 0 }
	};
	switch (typeof e) {
		case "number":
			t.kind = {
				case: "numberValue",
				value: e
			};
			break;
		case "string":
			t.kind = {
				case: "stringValue",
				value: e
			};
			break;
		case "boolean":
			t.kind = {
				case: "boolValue",
				value: e
			};
			break;
		case "object": if (e === null) t.kind = {
			case: "nullValue",
			value: 0
		};
		else if (Array.isArray(e)) {
			let n = {
				$typeName: "google.protobuf.ListValue",
				values: []
			};
			if (Array.isArray(e)) for (let t of e) n.values.push(mr(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: dr(e)
		};
	}
	return t;
}
var hr = 3, gr = { writeUnknownFields: !0 };
function _r(e) {
	return e ? Object.assign(Object.assign({}, gr), e) : gr;
}
function y(e, t, n) {
	return vr(new gn(), _r(n), Xn(e, t)).finish();
}
function vr(e, t, n) {
	for (let r of n.sortedFields) if (n.isSet(r)) yr(e, t, n, r);
	else if (r.presence == hr) throw Error(`cannot encode ${r} to binary: required field not set`);
	if (t.writeUnknownFields) for (let { no: t, wireType: r, data: i } of n.getUnknown() ?? []) e.tag(t, r).raw(i);
	return e;
}
function yr(e, t, n, r) {
	switch (r.fieldKind) {
		case "scalar":
		case "enum":
			br(e, n.desc.typeName, r.name, r.scalar ?? g.INT32, r.number, n.get(r));
			break;
		case "list":
			Sr(e, t, r, n.get(r));
			break;
		case "message":
			xr(e, t, r, n.get(r));
			break;
		case "map": for (let [i, a] of n.get(r)) Cr(e, t, r, i, a);
	}
}
function br(e, t, n, r, i, a) {
	wr(e.tag(i, Tr(r)), t, n, r, a);
}
function xr(e, t, n, r) {
	n.delimitedEncoding ? vr(e.tag(n.number, _.StartGroup), t, r).tag(n.number, _.EndGroup) : vr(e.tag(n.number, _.LengthDelimited).fork(), t, r).join();
}
function Sr(e, t, n, r) {
	if (n.listKind == "message") {
		for (let i of r) xr(e, t, n, i);
		return;
	}
	let i = n.scalar ?? g.INT32;
	if (n.packed) {
		if (!r.size) return;
		e.tag(n.number, _.LengthDelimited).fork();
		for (let t of r) wr(e, n.parent.typeName, n.name, i, t);
		e.join();
	} else for (let t of r) br(e, n.parent.typeName, n.name, i, n.number, t);
}
function Cr(e, t, n, r, i) {
	switch (e.tag(n.number, _.LengthDelimited).fork(), br(e, n.parent.typeName, n.name, n.mapKey, 1, r), n.mapKind) {
		case "scalar":
		case "enum":
			br(e, n.parent.typeName, n.name, n.scalar ?? g.INT32, 2, i);
			break;
		case "message": vr(e.tag(2, _.LengthDelimited).fork(), t, i).join();
	}
	e.join();
}
function wr(e, t, n, r, i) {
	try {
		switch (r) {
			case g.STRING:
				e.string(i);
				break;
			case g.BOOL:
				e.bool(i);
				break;
			case g.DOUBLE:
				e.double(i);
				break;
			case g.FLOAT:
				e.float(i);
				break;
			case g.INT32:
				e.int32(i);
				break;
			case g.INT64:
				e.int64(i);
				break;
			case g.UINT64:
				e.uint64(i);
				break;
			case g.FIXED64:
				e.fixed64(i);
				break;
			case g.BYTES:
				e.bytes(i);
				break;
			case g.FIXED32:
				e.fixed32(i);
				break;
			case g.SFIXED32:
				e.sfixed32(i);
				break;
			case g.SFIXED64:
				e.sfixed64(i);
				break;
			case g.SINT64:
				e.sint64(i);
				break;
			case g.UINT32:
				e.uint32(i);
				break;
			case g.SINT32: e.sint32(i);
		}
	} catch (e) {
		throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
	}
}
function Tr(e) {
	switch (e) {
		case g.BYTES:
		case g.STRING: return _.LengthDelimited;
		case g.DOUBLE:
		case g.FIXED64:
		case g.SFIXED64: return _.Bit64;
		case g.FIXED32:
		case g.SFIXED32:
		case g.FLOAT: return _.Bit32;
		default: return _.Varint;
	}
}
function Er(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var Dr = /* @__PURE__ */ Er(/* @__PURE__ */ Wt({
	name: "google/protobuf/descriptor.proto",
	package: "google.protobuf",
	messageType: [
		{
			name: "FileDescriptorSet",
			field: [{
				name: "file",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.FileDescriptorProto"
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "FileDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "package",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "dependency",
					number: 3,
					type: 9,
					label: 3
				},
				{
					name: "public_dependency",
					number: 10,
					type: 5,
					label: 3
				},
				{
					name: "weak_dependency",
					number: 11,
					type: 5,
					label: 3
				},
				{
					name: "option_dependency",
					number: 15,
					type: 9,
					label: 3
				},
				{
					name: "message_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "service",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ServiceDescriptorProto"
				},
				{
					name: "extension",
					number: 7,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FileOptions"
				},
				{
					name: "source_code_info",
					number: 9,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.SourceCodeInfo"
				},
				{
					name: "syntax",
					number: 12,
					type: 9,
					label: 1
				},
				{
					name: "edition",
					number: 14,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			]
		},
		{
			name: "DescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "field",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "extension",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "nested_type",
					number: 3,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "extension_range",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ExtensionRange"
				},
				{
					name: "oneof_decl",
					number: 8,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.OneofDescriptorProto"
				},
				{
					name: "options",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MessageOptions"
				},
				{
					name: "reserved_range",
					number: 9,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ReservedRange"
				},
				{
					name: "reserved_name",
					number: 10,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 11,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "ExtensionRange",
				field: [
					{
						name: "start",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 2,
						type: 5,
						label: 1
					},
					{
						name: "options",
						number: 3,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.ExtensionRangeOptions"
					}
				]
			}, {
				name: "ReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "ExtensionRangeOptions",
			field: [
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				},
				{
					name: "declaration",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ExtensionRangeOptions.Declaration",
					options: { retention: 2 }
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "verification",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState",
					defaultValue: "UNVERIFIED",
					options: { retention: 2 }
				}
			],
			nestedType: [{
				name: "Declaration",
				field: [
					{
						name: "number",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "full_name",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "type",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "reserved",
						number: 5,
						type: 8,
						label: 1
					},
					{
						name: "repeated",
						number: 6,
						type: 8,
						label: 1
					}
				]
			}],
			enumType: [{
				name: "VerificationState",
				value: [{
					name: "DECLARATION",
					number: 0
				}, {
					name: "UNVERIFIED",
					number: 1
				}]
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 3,
					type: 5,
					label: 1
				},
				{
					name: "label",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Label"
				},
				{
					name: "type",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Type"
				},
				{
					name: "type_name",
					number: 6,
					type: 9,
					label: 1
				},
				{
					name: "extendee",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "default_value",
					number: 7,
					type: 9,
					label: 1
				},
				{
					name: "oneof_index",
					number: 9,
					type: 5,
					label: 1
				},
				{
					name: "json_name",
					number: 10,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions"
				},
				{
					name: "proto3_optional",
					number: 17,
					type: 8,
					label: 1
				}
			],
			enumType: [{
				name: "Type",
				value: [
					{
						name: "TYPE_DOUBLE",
						number: 1
					},
					{
						name: "TYPE_FLOAT",
						number: 2
					},
					{
						name: "TYPE_INT64",
						number: 3
					},
					{
						name: "TYPE_UINT64",
						number: 4
					},
					{
						name: "TYPE_INT32",
						number: 5
					},
					{
						name: "TYPE_FIXED64",
						number: 6
					},
					{
						name: "TYPE_FIXED32",
						number: 7
					},
					{
						name: "TYPE_BOOL",
						number: 8
					},
					{
						name: "TYPE_STRING",
						number: 9
					},
					{
						name: "TYPE_GROUP",
						number: 10
					},
					{
						name: "TYPE_MESSAGE",
						number: 11
					},
					{
						name: "TYPE_BYTES",
						number: 12
					},
					{
						name: "TYPE_UINT32",
						number: 13
					},
					{
						name: "TYPE_ENUM",
						number: 14
					},
					{
						name: "TYPE_SFIXED32",
						number: 15
					},
					{
						name: "TYPE_SFIXED64",
						number: 16
					},
					{
						name: "TYPE_SINT32",
						number: 17
					},
					{
						name: "TYPE_SINT64",
						number: 18
					}
				]
			}, {
				name: "Label",
				value: [
					{
						name: "LABEL_OPTIONAL",
						number: 1
					},
					{
						name: "LABEL_REPEATED",
						number: 3
					},
					{
						name: "LABEL_REQUIRED",
						number: 2
					}
				]
			}]
		},
		{
			name: "OneofDescriptorProto",
			field: [{
				name: "name",
				number: 1,
				type: 9,
				label: 1
			}, {
				name: "options",
				number: 2,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.OneofOptions"
			}]
		},
		{
			name: "EnumDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "value",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumValueDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumOptions"
				},
				{
					name: "reserved_range",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange"
				},
				{
					name: "reserved_name",
					number: 5,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "EnumReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "EnumValueDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 2,
					type: 5,
					label: 1
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumValueOptions"
				}
			]
		},
		{
			name: "ServiceDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "method",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.MethodDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.ServiceOptions"
				}
			]
		},
		{
			name: "MethodDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "input_type",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "output_type",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MethodOptions"
				},
				{
					name: "client_streaming",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "server_streaming",
					number: 6,
					type: 8,
					label: 1,
					defaultValue: "false"
				}
			]
		},
		{
			name: "FileOptions",
			field: [
				{
					name: "java_package",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "java_outer_classname",
					number: 8,
					type: 9,
					label: 1
				},
				{
					name: "java_multiple_files",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "java_generate_equals_and_hash",
					number: 20,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "java_string_check_utf8",
					number: 27,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "optimize_for",
					number: 9,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FileOptions.OptimizeMode",
					defaultValue: "SPEED"
				},
				{
					name: "go_package",
					number: 11,
					type: 9,
					label: 1
				},
				{
					name: "cc_generic_services",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "java_generic_services",
					number: 17,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "py_generic_services",
					number: 18,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 23,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "cc_enable_arenas",
					number: 31,
					type: 8,
					label: 1,
					defaultValue: "true"
				},
				{
					name: "objc_class_prefix",
					number: 36,
					type: 9,
					label: 1
				},
				{
					name: "csharp_namespace",
					number: 37,
					type: 9,
					label: 1
				},
				{
					name: "swift_prefix",
					number: 39,
					type: 9,
					label: 1
				},
				{
					name: "php_class_prefix",
					number: 40,
					type: 9,
					label: 1
				},
				{
					name: "php_namespace",
					number: 41,
					type: 9,
					label: 1
				},
				{
					name: "php_metadata_namespace",
					number: 44,
					type: 9,
					label: 1
				},
				{
					name: "ruby_package",
					number: 45,
					type: 9,
					label: 1
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "OptimizeMode",
				value: [
					{
						name: "SPEED",
						number: 1
					},
					{
						name: "CODE_SIZE",
						number: 2
					},
					{
						name: "LITE_RUNTIME",
						number: 3
					}
				]
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MessageOptions",
			field: [
				{
					name: "message_set_wire_format",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "no_standard_descriptor_accessor",
					number: 2,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "map_entry",
					number: 7,
					type: 8,
					label: 1
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 11,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 12,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldOptions",
			field: [
				{
					name: "ctype",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.CType",
					defaultValue: "STRING"
				},
				{
					name: "packed",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "jstype",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.JSType",
					defaultValue: "JS_NORMAL"
				},
				{
					name: "lazy",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "unverified_lazy",
					number: 15,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "weak",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false",
					options: { deprecated: !0 }
				},
				{
					name: "debug_redact",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "retention",
					number: 17,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.OptionRetention"
				},
				{
					name: "targets",
					number: 19,
					type: 14,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.OptionTargetType"
				},
				{
					name: "edition_defaults",
					number: 20,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.EditionDefault"
				},
				{
					name: "features",
					number: 21,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "feature_support",
					number: 22,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			nestedType: [{
				name: "EditionDefault",
				field: [{
					name: "edition",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}, {
					name: "value",
					number: 2,
					type: 9,
					label: 1
				}]
			}, {
				name: "FeatureSupport",
				field: [
					{
						name: "edition_introduced",
						number: 1,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "edition_deprecated",
						number: 2,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "deprecation_warning",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "edition_removed",
						number: 4,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					}
				]
			}],
			enumType: [
				{
					name: "CType",
					value: [
						{
							name: "STRING",
							number: 0
						},
						{
							name: "CORD",
							number: 1
						},
						{
							name: "STRING_PIECE",
							number: 2
						}
					]
				},
				{
					name: "JSType",
					value: [
						{
							name: "JS_NORMAL",
							number: 0
						},
						{
							name: "JS_STRING",
							number: 1
						},
						{
							name: "JS_NUMBER",
							number: 2
						}
					]
				},
				{
					name: "OptionRetention",
					value: [
						{
							name: "RETENTION_UNKNOWN",
							number: 0
						},
						{
							name: "RETENTION_RUNTIME",
							number: 1
						},
						{
							name: "RETENTION_SOURCE",
							number: 2
						}
					]
				},
				{
					name: "OptionTargetType",
					value: [
						{
							name: "TARGET_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "TARGET_TYPE_FILE",
							number: 1
						},
						{
							name: "TARGET_TYPE_EXTENSION_RANGE",
							number: 2
						},
						{
							name: "TARGET_TYPE_MESSAGE",
							number: 3
						},
						{
							name: "TARGET_TYPE_FIELD",
							number: 4
						},
						{
							name: "TARGET_TYPE_ONEOF",
							number: 5
						},
						{
							name: "TARGET_TYPE_ENUM",
							number: 6
						},
						{
							name: "TARGET_TYPE_ENUM_ENTRY",
							number: 7
						},
						{
							name: "TARGET_TYPE_SERVICE",
							number: 8
						},
						{
							name: "TARGET_TYPE_METHOD",
							number: 9
						}
					]
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "OneofOptions",
			field: [{
				name: "features",
				number: 1,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.FeatureSet"
			}, {
				name: "uninterpreted_option",
				number: 999,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.UninterpretedOption"
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumOptions",
			field: [
				{
					name: "allow_alias",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 6,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumValueOptions",
			field: [
				{
					name: "deprecated",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "features",
					number: 2,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "debug_redact",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "feature_support",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "ServiceOptions",
			field: [
				{
					name: "features",
					number: 34,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MethodOptions",
			field: [
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "idempotency_level",
					number: 34,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.MethodOptions.IdempotencyLevel",
					defaultValue: "IDEMPOTENCY_UNKNOWN"
				},
				{
					name: "features",
					number: 35,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "IdempotencyLevel",
				value: [
					{
						name: "IDEMPOTENCY_UNKNOWN",
						number: 0
					},
					{
						name: "NO_SIDE_EFFECTS",
						number: 1
					},
					{
						name: "IDEMPOTENT",
						number: 2
					}
				]
			}],
			extensionRange: [{
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "UninterpretedOption",
			field: [
				{
					name: "name",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption.NamePart"
				},
				{
					name: "identifier_value",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "positive_int_value",
					number: 4,
					type: 4,
					label: 1
				},
				{
					name: "negative_int_value",
					number: 5,
					type: 3,
					label: 1
				},
				{
					name: "double_value",
					number: 6,
					type: 1,
					label: 1
				},
				{
					name: "string_value",
					number: 7,
					type: 12,
					label: 1
				},
				{
					name: "aggregate_value",
					number: 8,
					type: 9,
					label: 1
				}
			],
			nestedType: [{
				name: "NamePart",
				field: [{
					name: "name_part",
					number: 1,
					type: 9,
					label: 2
				}, {
					name: "is_extension",
					number: 2,
					type: 8,
					label: 2
				}]
			}]
		},
		{
			name: "FeatureSet",
			field: [
				{
					name: "field_presence",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.FieldPresence",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [
							{
								value: "EXPLICIT",
								edition: 900
							},
							{
								value: "IMPLICIT",
								edition: 999
							},
							{
								value: "EXPLICIT",
								edition: 1e3
							}
						]
					}
				},
				{
					name: "enum_type",
					number: 2,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnumType",
					options: {
						retention: 1,
						targets: [6, 1],
						editionDefaults: [{
							value: "CLOSED",
							edition: 900
						}, {
							value: "OPEN",
							edition: 999
						}]
					}
				},
				{
					name: "repeated_field_encoding",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "EXPANDED",
							edition: 900
						}, {
							value: "PACKED",
							edition: 999
						}]
					}
				},
				{
					name: "utf8_validation",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.Utf8Validation",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "NONE",
							edition: 900
						}, {
							value: "VERIFY",
							edition: 999
						}]
					}
				},
				{
					name: "message_encoding",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.MessageEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "LENGTH_PREFIXED",
							edition: 900
						}]
					}
				},
				{
					name: "json_format",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.JsonFormat",
					options: {
						retention: 1,
						targets: [
							3,
							6,
							1
						],
						editionDefaults: [{
							value: "LEGACY_BEST_EFFORT",
							edition: 900
						}, {
							value: "ALLOW",
							edition: 999
						}]
					}
				},
				{
					name: "enforce_naming_style",
					number: 7,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle",
					options: {
						retention: 2,
						targets: [
							1,
							2,
							3,
							4,
							5,
							6,
							7,
							8,
							9
						],
						editionDefaults: [{
							value: "STYLE_LEGACY",
							edition: 900
						}, {
							value: "STYLE2024",
							edition: 1001
						}]
					}
				},
				{
					name: "default_symbol_visibility",
					number: 8,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility",
					options: {
						retention: 2,
						targets: [1],
						editionDefaults: [{
							value: "EXPORT_ALL",
							edition: 900
						}, {
							value: "EXPORT_TOP_LEVEL",
							edition: 1001
						}]
					}
				}
			],
			nestedType: [{
				name: "VisibilityFeature",
				enumType: [{
					name: "DefaultSymbolVisibility",
					value: [
						{
							name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN",
							number: 0
						},
						{
							name: "EXPORT_ALL",
							number: 1
						},
						{
							name: "EXPORT_TOP_LEVEL",
							number: 2
						},
						{
							name: "LOCAL_ALL",
							number: 3
						},
						{
							name: "STRICT",
							number: 4
						}
					]
				}]
			}],
			enumType: [
				{
					name: "FieldPresence",
					value: [
						{
							name: "FIELD_PRESENCE_UNKNOWN",
							number: 0
						},
						{
							name: "EXPLICIT",
							number: 1
						},
						{
							name: "IMPLICIT",
							number: 2
						},
						{
							name: "LEGACY_REQUIRED",
							number: 3
						}
					]
				},
				{
					name: "EnumType",
					value: [
						{
							name: "ENUM_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "OPEN",
							number: 1
						},
						{
							name: "CLOSED",
							number: 2
						}
					]
				},
				{
					name: "RepeatedFieldEncoding",
					value: [
						{
							name: "REPEATED_FIELD_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "PACKED",
							number: 1
						},
						{
							name: "EXPANDED",
							number: 2
						}
					]
				},
				{
					name: "Utf8Validation",
					value: [
						{
							name: "UTF8_VALIDATION_UNKNOWN",
							number: 0
						},
						{
							name: "VERIFY",
							number: 2
						},
						{
							name: "NONE",
							number: 3
						}
					]
				},
				{
					name: "MessageEncoding",
					value: [
						{
							name: "MESSAGE_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "LENGTH_PREFIXED",
							number: 1
						},
						{
							name: "DELIMITED",
							number: 2
						}
					]
				},
				{
					name: "JsonFormat",
					value: [
						{
							name: "JSON_FORMAT_UNKNOWN",
							number: 0
						},
						{
							name: "ALLOW",
							number: 1
						},
						{
							name: "LEGACY_BEST_EFFORT",
							number: 2
						}
					]
				},
				{
					name: "EnforceNamingStyle",
					value: [
						{
							name: "ENFORCE_NAMING_STYLE_UNKNOWN",
							number: 0
						},
						{
							name: "STYLE2024",
							number: 1
						},
						{
							name: "STYLE_LEGACY",
							number: 2
						}
					]
				}
			],
			extensionRange: [
				{
					start: 1e3,
					end: 9995
				},
				{
					start: 9995,
					end: 1e4
				},
				{
					start: 1e4,
					end: 10001
				}
			]
		},
		{
			name: "FeatureSetDefaults",
			field: [
				{
					name: "defaults",
					number: 1,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault"
				},
				{
					name: "minimum_edition",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				},
				{
					name: "maximum_edition",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			],
			nestedType: [{
				name: "FeatureSetEditionDefault",
				field: [
					{
						name: "edition",
						number: 3,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "overridable_features",
						number: 4,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					},
					{
						name: "fixed_features",
						number: 5,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					}
				]
			}]
		},
		{
			name: "SourceCodeInfo",
			field: [{
				name: "location",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.SourceCodeInfo.Location"
			}],
			nestedType: [{
				name: "Location",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "span",
						number: 2,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "leading_comments",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "trailing_comments",
						number: 4,
						type: 9,
						label: 1
					},
					{
						name: "leading_detached_comments",
						number: 6,
						type: 9,
						label: 3
					}
				]
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "GeneratedCodeInfo",
			field: [{
				name: "annotation",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.GeneratedCodeInfo.Annotation"
			}],
			nestedType: [{
				name: "Annotation",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "source_file",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "begin",
						number: 3,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 4,
						type: 5,
						label: 1
					},
					{
						name: "semantic",
						number: 5,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic"
					}
				],
				enumType: [{
					name: "Semantic",
					value: [
						{
							name: "NONE",
							number: 0
						},
						{
							name: "SET",
							number: 1
						},
						{
							name: "ALIAS",
							number: 2
						}
					]
				}]
			}]
		}
	],
	enumType: [{
		name: "Edition",
		value: [
			{
				name: "EDITION_UNKNOWN",
				number: 0
			},
			{
				name: "EDITION_LEGACY",
				number: 900
			},
			{
				name: "EDITION_PROTO2",
				number: 998
			},
			{
				name: "EDITION_PROTO3",
				number: 999
			},
			{
				name: "EDITION_2023",
				number: 1e3
			},
			{
				name: "EDITION_2024",
				number: 1001
			},
			{
				name: "EDITION_1_TEST_ONLY",
				number: 1
			},
			{
				name: "EDITION_2_TEST_ONLY",
				number: 2
			},
			{
				name: "EDITION_99997_TEST_ONLY",
				number: 99997
			},
			{
				name: "EDITION_99998_TEST_ONLY",
				number: 99998
			},
			{
				name: "EDITION_99999_TEST_ONLY",
				number: 99999
			},
			{
				name: "EDITION_MAX",
				number: 0x7fffffff
			}
		]
	}, {
		name: "SymbolVisibility",
		value: [
			{
				name: "VISIBILITY_UNSET",
				number: 0
			},
			{
				name: "VISIBILITY_LOCAL",
				number: 1
			},
			{
				name: "VISIBILITY_EXPORT",
				number: 2
			}
		]
	}]
}), 1), Or;
(function(e) {
	e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
})(Or ||= {});
var kr;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(kr ||= {});
var Ar;
(function(e) {
	e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
})(Ar ||= {});
var jr;
(function(e) {
	e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(jr ||= {});
var Mr;
(function(e) {
	e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(Mr ||= {});
var Nr;
(function(e) {
	e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(Nr ||= {});
var Pr;
(function(e) {
	e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(Pr ||= {});
var Fr;
(function(e) {
	e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(Fr ||= {});
var Ir;
(function(e) {
	e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(Ir ||= {});
var Lr;
(function(e) {
	e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(Lr ||= {});
var Rr;
(function(e) {
	e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(Rr ||= {});
var zr;
(function(e) {
	e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(zr ||= {});
var Br;
(function(e) {
	e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})(Br ||= {});
var Vr;
(function(e) {
	e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(Vr ||= {});
var Hr;
(function(e) {
	e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(Hr ||= {});
var Ur;
(function(e) {
	e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(Ur ||= {});
var Wr;
(function(e) {
	e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY";
})(Wr ||= {});
var Gr;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(Gr ||= {});
var Kr;
(function(e) {
	e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 0x7fffffff] = "EDITION_MAX";
})(Kr ||= {});
var qr;
(function(e) {
	e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(qr ||= {});
function b(e, t, ...n) {
	if (n.length == 0) return e.enums[t];
	let r = n.pop();
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]).nestedEnums[r];
}
var Jr = { readUnknownFields: !0 };
function Yr(e) {
	return e ? Object.assign(Object.assign({}, Jr), e) : Jr;
}
function x(e, t, n) {
	let r = Xn(e, void 0, !1);
	return Xr(r, new _n(t), Yr(n), !1, t.byteLength), r.message;
}
function Xr(e, t, n, r, i) {
	let a = r ? t.len : t.pos + i, o, s, c = e.getUnknown() ?? [];
	for (; t.pos < a && ([o, s] = t.tag(), !(r && s == _.EndGroup));) {
		let r = e.findNumber(o);
		if (r) Zr(e, t, r, s, n);
		else {
			let e = t.skip(s, o);
			n.readUnknownFields && c.push({
				no: o,
				wireType: s,
				data: e
			});
		}
	}
	if (r && (s != _.EndGroup || o !== i)) throw Error("invalid end group tag");
	c.length > 0 && e.setUnknown(c);
}
function Zr(e, t, n, r, i) {
	switch (n.fieldKind) {
		case "scalar":
			e.set(n, ti(t, n.scalar));
			break;
		case "enum":
			let a = ti(t, g.INT32);
			if (n.enum.open) e.set(n, a);
			else if (n.enum.values.some((e) => e.number === a)) e.set(n, a);
			else if (i.readUnknownFields) {
				let t = [];
				Fe(a, t);
				let i = e.getUnknown() ?? [];
				i.push({
					no: n.number,
					wireType: r,
					data: new Uint8Array(t)
				}), e.setUnknown(i);
			}
			break;
		case "message":
			e.set(n, ei(t, i, n, e.get(n)));
			break;
		case "list":
			$r(t, r, e.get(n), i);
			break;
		case "map": Qr(t, e.get(n), i);
	}
}
function Qr(e, t, n) {
	let r = t.field(), i, a, o = e.uint32(), s = e.pos + o;
	for (; e.pos < s;) {
		let [t] = e.tag();
		switch (t) {
			case 1:
				i = ti(e, r.mapKey);
				break;
			case 2: switch (r.mapKind) {
				case "scalar":
					a = ti(e, r.scalar);
					break;
				case "enum":
					a = e.int32();
					break;
				case "message": a = ei(e, n, r);
			}
		}
	}
	if (i === void 0 && (i = Be(r.mapKey, !1)), a === void 0) switch (r.mapKind) {
		case "scalar":
			a = Be(r.scalar, !1);
			break;
		case "enum":
			a = r.enum.values[0].number;
			break;
		case "message": a = Xn(r.message, void 0, !1);
	}
	t.set(i, a);
}
function $r(e, t, n, r) {
	let i = n.field();
	if (i.listKind === "message") {
		n.add(ei(e, r, i));
		return;
	}
	let a = i.scalar ?? g.INT32;
	if (t != _.LengthDelimited || a == g.STRING || a == g.BYTES) {
		n.add(ti(e, a));
		return;
	}
	let o = e.uint32() + e.pos;
	for (; e.pos < o;) n.add(ti(e, a));
}
function ei(e, t, n, r) {
	let i = n.delimitedEncoding, a = r ?? Xn(n.message, void 0, !1);
	return Xr(a, e, t, i, i ? n.number : e.uint32()), a;
}
function ti(e, t) {
	switch (t) {
		case g.STRING: return e.string();
		case g.BOOL: return e.bool();
		case g.DOUBLE: return e.double();
		case g.FLOAT: return e.float();
		case g.INT32: return e.int32();
		case g.INT64: return e.int64();
		case g.UINT64: return e.uint64();
		case g.FIXED64: return e.fixed64();
		case g.BYTES: return e.bytes();
		case g.FIXED32: return e.fixed32();
		case g.SFIXED32: return e.sfixed32();
		case g.SFIXED64: return e.sfixed64();
		case g.SINT64: return e.sint64();
		case g.UINT32: return e.uint32();
		case g.SINT32: return e.sint32();
	}
}
function S(e, t) {
	let n = x(Dr, Xt(e));
	return n.messageType.forEach(Xe), n.dependency = t?.map((e) => e.proto.name) ?? [], tt(n, (e) => t?.find((t) => t.proto.name === e)).getFile(n.name);
}
function C(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var ni = de({
	ATAK: () => vs,
	Admin: () => A,
	AppOnly: () => hs,
	CannedMessages: () => As,
	Channel: () => ri,
	ClientOnly: () => Ls,
	Config: () => di,
	ConnectionStatus: () => $i,
	LocalOnly: () => Ns,
	Mesh: () => O,
	ModuleConfig: () => sa,
	Mqtt: () => Bs,
	PaxCount: () => Ws,
	Portnums: () => E,
	PowerMon: () => qs,
	RemoteHardware: () => tc,
	Rtttl: () => oc,
	StoreForward: () => lc,
	Telemetry: () => za,
	Xmodem: () => D
}), ri = m({
	ChannelSchema: () => si,
	ChannelSettingsSchema: () => ai,
	Channel_Role: () => ci,
	Channel_RoleSchema: () => li,
	ModuleSettingsSchema: () => oi,
	file_channel: () => ii
}), ii = /* @__PURE__ */ S("Cg1jaGFubmVsLnByb3RvEgptZXNodGFzdGljIrgBCg9DaGFubmVsU2V0dGluZ3MSFwoLY2hhbm5lbF9udW0YASABKA1CAhgBEgsKA3BzaxgCIAEoDBIMCgRuYW1lGAMgASgJEgoKAmlkGAQgASgHEhYKDnVwbGlua19lbmFibGVkGAUgASgIEhgKEGRvd25saW5rX2VuYWJsZWQYBiABKAgSMwoPbW9kdWxlX3NldHRpbmdzGAcgASgLMhoubWVzaHRhc3RpYy5Nb2R1bGVTZXR0aW5ncyJFCg5Nb2R1bGVTZXR0aW5ncxIaChJwb3NpdGlvbl9wcmVjaXNpb24YASABKA0SFwoPaXNfY2xpZW50X211dGVkGAIgASgIIqEBCgdDaGFubmVsEg0KBWluZGV4GAEgASgFEi0KCHNldHRpbmdzGAIgASgLMhsubWVzaHRhc3RpYy5DaGFubmVsU2V0dGluZ3MSJgoEcm9sZRgDIAEoDjIYLm1lc2h0YXN0aWMuQ2hhbm5lbC5Sb2xlIjAKBFJvbGUSDAoIRElTQUJMRUQQABILCgdQUklNQVJZEAESDQoJU0VDT05EQVJZEAJCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQ2hhbm5lbFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), ai = /* @__PURE__ */ C(ii, 0), oi = /* @__PURE__ */ C(ii, 1), si = /* @__PURE__ */ C(ii, 2), ci = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.PRIMARY = 1] = "PRIMARY", e[e.SECONDARY = 2] = "SECONDARY", e;
}({}), li = /* @__PURE__ */ b(ii, 2, 0), ui = /* @__PURE__ */ S("Cg9kZXZpY2VfdWkucHJvdG8SCm1lc2h0YXN0aWMivgMKDkRldmljZVVJQ29uZmlnEg8KB3ZlcnNpb24YASABKA0SGQoRc2NyZWVuX2JyaWdodG5lc3MYAiABKA0SFgoOc2NyZWVuX3RpbWVvdXQYAyABKA0SEwoLc2NyZWVuX2xvY2sYBCABKAgSFQoNc2V0dGluZ3NfbG9jaxgFIAEoCBIQCghwaW5fY29kZRgGIAEoDRIgCgV0aGVtZRgHIAEoDjIRLm1lc2h0YXN0aWMuVGhlbWUSFQoNYWxlcnRfZW5hYmxlZBgIIAEoCBIWCg5iYW5uZXJfZW5hYmxlZBgJIAEoCBIUCgxyaW5nX3RvbmVfaWQYCiABKA0SJgoIbGFuZ3VhZ2UYCyABKA4yFC5tZXNodGFzdGljLkxhbmd1YWdlEisKC25vZGVfZmlsdGVyGAwgASgLMhYubWVzaHRhc3RpYy5Ob2RlRmlsdGVyEjEKDm5vZGVfaGlnaGxpZ2h0GA0gASgLMhkubWVzaHRhc3RpYy5Ob2RlSGlnaGxpZ2h0EhgKEGNhbGlicmF0aW9uX2RhdGEYDiABKAwSIQoIbWFwX2RhdGEYDyABKAsyDy5tZXNodGFzdGljLk1hcCKnAQoKTm9kZUZpbHRlchIWCg51bmtub3duX3N3aXRjaBgBIAEoCBIWCg5vZmZsaW5lX3N3aXRjaBgCIAEoCBIZChFwdWJsaWNfa2V5X3N3aXRjaBgDIAEoCBIRCglob3BzX2F3YXkYBCABKAUSFwoPcG9zaXRpb25fc3dpdGNoGAUgASgIEhEKCW5vZGVfbmFtZRgGIAEoCRIPCgdjaGFubmVsGAcgASgFIn4KDU5vZGVIaWdobGlnaHQSEwoLY2hhdF9zd2l0Y2gYASABKAgSFwoPcG9zaXRpb25fc3dpdGNoGAIgASgIEhgKEHRlbGVtZXRyeV9zd2l0Y2gYAyABKAgSEgoKaWFxX3N3aXRjaBgEIAEoCBIRCglub2RlX25hbWUYBSABKAkiPQoIR2VvUG9pbnQSDAoEem9vbRgBIAEoBRIQCghsYXRpdHVkZRgCIAEoBRIRCglsb25naXR1ZGUYAyABKAUiTAoDTWFwEiIKBGhvbWUYASABKAsyFC5tZXNodGFzdGljLkdlb1BvaW50Eg0KBXN0eWxlGAIgASgJEhIKCmZvbGxvd19ncHMYAyABKAgqJQoFVGhlbWUSCAoEREFSSxAAEgkKBUxJR0hUEAESBwoDUkVEEAIqqQIKCExhbmd1YWdlEgsKB0VOR0xJU0gQABIKCgZGUkVOQ0gQARIKCgZHRVJNQU4QAhILCgdJVEFMSUFOEAMSDgoKUE9SVFVHVUVTRRAEEgsKB1NQQU5JU0gQBRILCgdTV0VESVNIEAYSCwoHRklOTklTSBAHEgoKBlBPTElTSBAIEgsKB1RVUktJU0gQCRILCgdTRVJCSUFOEAoSCwoHUlVTU0lBThALEgkKBURVVENIEAwSCQoFR1JFRUsQDRINCglOT1JXRUdJQU4QDhINCglTTE9WRU5JQU4QDxINCglVS1JBSU5JQU4QEBINCglCVUxHQVJJQU4QERIWChJTSU1QTElGSUVEX0NISU5FU0UQHhIXChNUUkFESVRJT05BTF9DSElORVNFEB9CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIORGV2aWNlVUlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), di = m({
	ConfigSchema: () => fi,
	Config_BluetoothConfigSchema: () => Ji,
	Config_BluetoothConfig_PairingMode: () => Yi,
	Config_BluetoothConfig_PairingModeSchema: () => Xi,
	Config_DeviceConfigSchema: () => pi,
	Config_DeviceConfig_BuzzerMode: () => vi,
	Config_DeviceConfig_BuzzerModeSchema: () => yi,
	Config_DeviceConfig_RebroadcastMode: () => gi,
	Config_DeviceConfig_RebroadcastModeSchema: () => _i,
	Config_DeviceConfig_Role: () => mi,
	Config_DeviceConfig_RoleSchema: () => hi,
	Config_DisplayConfigSchema: () => Mi,
	Config_DisplayConfig_CompassOrientation: () => Vi,
	Config_DisplayConfig_CompassOrientationSchema: () => Hi,
	Config_DisplayConfig_DisplayMode: () => zi,
	Config_DisplayConfig_DisplayModeSchema: () => Bi,
	Config_DisplayConfig_DisplayUnits: () => Fi,
	Config_DisplayConfig_DisplayUnitsSchema: () => Ii,
	Config_DisplayConfig_GpsCoordinateFormat: () => Ni,
	Config_DisplayConfig_GpsCoordinateFormatSchema: () => Pi,
	Config_DisplayConfig_OledType: () => Li,
	Config_DisplayConfig_OledTypeSchema: () => Ri,
	Config_LoRaConfigSchema: () => Ui,
	Config_LoRaConfig_ModemPreset: () => Ki,
	Config_LoRaConfig_ModemPresetSchema: () => qi,
	Config_LoRaConfig_RegionCode: () => Wi,
	Config_LoRaConfig_RegionCodeSchema: () => Gi,
	Config_NetworkConfigSchema: () => Ei,
	Config_NetworkConfig_AddressMode: () => Oi,
	Config_NetworkConfig_AddressModeSchema: () => ki,
	Config_NetworkConfig_IpV4ConfigSchema: () => Di,
	Config_NetworkConfig_ProtocolFlags: () => Ai,
	Config_NetworkConfig_ProtocolFlagsSchema: () => ji,
	Config_PositionConfigSchema: () => bi,
	Config_PositionConfig_GpsMode: () => Ci,
	Config_PositionConfig_GpsModeSchema: () => wi,
	Config_PositionConfig_PositionFlags: () => xi,
	Config_PositionConfig_PositionFlagsSchema: () => Si,
	Config_PowerConfigSchema: () => Ti,
	Config_SecurityConfigSchema: () => Zi,
	Config_SessionkeyConfigSchema: () => Qi,
	file_config: () => w
}), w = /* @__PURE__ */ S("Cgxjb25maWcucHJvdG8SCm1lc2h0YXN0aWMipigKBkNvbmZpZxIxCgZkZXZpY2UYASABKAsyHy5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWdIABI1Cghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnSAASLwoFcG93ZXIYAyABKAsyHi5tZXNodGFzdGljLkNvbmZpZy5Qb3dlckNvbmZpZ0gAEjMKB25ldHdvcmsYBCABKAsyIC5tZXNodGFzdGljLkNvbmZpZy5OZXR3b3JrQ29uZmlnSAASMwoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWdIABItCgRsb3JhGAYgASgLMh0ubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZ0gAEjcKCWJsdWV0b290aBgHIAEoCzIiLm1lc2h0YXN0aWMuQ29uZmlnLkJsdWV0b290aENvbmZpZ0gAEjUKCHNlY3VyaXR5GAggASgLMiEubWVzaHRhc3RpYy5Db25maWcuU2VjdXJpdHlDb25maWdIABI5CgpzZXNzaW9ua2V5GAkgASgLMiMubWVzaHRhc3RpYy5Db25maWcuU2Vzc2lvbmtleUNvbmZpZ0gAEi8KCWRldmljZV91aRgKIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABrMBgoMRGV2aWNlQ29uZmlnEjIKBHJvbGUYASABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRIaCg5zZXJpYWxfZW5hYmxlZBgCIAEoCEICGAESEwoLYnV0dG9uX2dwaW8YBCABKA0SEwoLYnV6emVyX2dwaW8YBSABKA0SSQoQcmVicm9hZGNhc3RfbW9kZRgGIAEoDjIvLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5SZWJyb2FkY2FzdE1vZGUSIAoYbm9kZV9pbmZvX2Jyb2FkY2FzdF9zZWNzGAcgASgNEiIKGmRvdWJsZV90YXBfYXNfYnV0dG9uX3ByZXNzGAggASgIEhYKCmlzX21hbmFnZWQYCSABKAhCAhgBEhwKFGRpc2FibGVfdHJpcGxlX2NsaWNrGAogASgIEg0KBXR6ZGVmGAsgASgJEh4KFmxlZF9oZWFydGJlYXRfZGlzYWJsZWQYDCABKAgSPwoLYnV6emVyX21vZGUYDSABKA4yKi5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuQnV6emVyTW9kZSK/AQoEUm9sZRIKCgZDTElFTlQQABIPCgtDTElFTlRfTVVURRABEgoKBlJPVVRFUhACEhUKDVJPVVRFUl9DTElFTlQQAxoCCAESDAoIUkVQRUFURVIQBBILCgdUUkFDS0VSEAUSCgoGU0VOU09SEAYSBwoDVEFLEAcSEQoNQ0xJRU5UX0hJRERFThAIEhIKDkxPU1RfQU5EX0ZPVU5EEAkSDwoLVEFLX1RSQUNLRVIQChIPCgtST1VURVJfTEFURRALInMKD1JlYnJvYWRjYXN0TW9kZRIHCgNBTEwQABIVChFBTExfU0tJUF9ERUNPRElORxABEg4KCkxPQ0FMX09OTFkQAhIOCgpLTk9XTl9PTkxZEAMSCAoETk9ORRAEEhYKEkNPUkVfUE9SVE5VTVNfT05MWRAFIlQKCkJ1enplck1vZGUSDwoLQUxMX0VOQUJMRUQQABIMCghESVNBQkxFRBABEhYKEk5PVElGSUNBVElPTlNfT05MWRACEg8KC1NZU1RFTV9PTkxZEAMakQUKDlBvc2l0aW9uQ29uZmlnEh8KF3Bvc2l0aW9uX2Jyb2FkY2FzdF9zZWNzGAEgASgNEigKIHBvc2l0aW9uX2Jyb2FkY2FzdF9zbWFydF9lbmFibGVkGAIgASgIEhYKDmZpeGVkX3Bvc2l0aW9uGAMgASgIEhcKC2dwc19lbmFibGVkGAQgASgIQgIYARIbChNncHNfdXBkYXRlX2ludGVydmFsGAUgASgNEhwKEGdwc19hdHRlbXB0X3RpbWUYBiABKA1CAhgBEhYKDnBvc2l0aW9uX2ZsYWdzGAcgASgNEg8KB3J4X2dwaW8YCCABKA0SDwoHdHhfZ3BpbxgJIAEoDRIoCiBicm9hZGNhc3Rfc21hcnRfbWluaW11bV9kaXN0YW5jZRgKIAEoDRItCiVicm9hZGNhc3Rfc21hcnRfbWluaW11bV9pbnRlcnZhbF9zZWNzGAsgASgNEhMKC2dwc19lbl9ncGlvGAwgASgNEjsKCGdwc19tb2RlGA0gASgOMikubWVzaHRhc3RpYy5Db25maWcuUG9zaXRpb25Db25maWcuR3BzTW9kZSKrAQoNUG9zaXRpb25GbGFncxIJCgVVTlNFVBAAEgwKCEFMVElUVURFEAESEAoMQUxUSVRVREVfTVNMEAISFgoSR0VPSURBTF9TRVBBUkFUSU9OEAQSBwoDRE9QEAgSCQoFSFZET1AQEBINCglTQVRJTlZJRVcQIBIKCgZTRVFfTk8QQBIOCglUSU1FU1RBTVAQgAESDAoHSEVBRElORxCAAhIKCgVTUEVFRBCABCI1CgdHcHNNb2RlEgwKCERJU0FCTEVEEAASCwoHRU5BQkxFRBABEg8KC05PVF9QUkVTRU5UEAIahAIKC1Bvd2VyQ29uZmlnEhcKD2lzX3Bvd2VyX3NhdmluZxgBIAEoCBImCh5vbl9iYXR0ZXJ5X3NodXRkb3duX2FmdGVyX3NlY3MYAiABKA0SHwoXYWRjX211bHRpcGxpZXJfb3ZlcnJpZGUYAyABKAISGwoTd2FpdF9ibHVldG9vdGhfc2VjcxgEIAEoDRIQCghzZHNfc2VjcxgGIAEoDRIPCgdsc19zZWNzGAcgASgNEhUKDW1pbl93YWtlX3NlY3MYCCABKA0SIgoaZGV2aWNlX2JhdHRlcnlfaW5hX2FkZHJlc3MYCSABKA0SGAoQcG93ZXJtb25fZW5hYmxlcxggIAEoBBrlAwoNTmV0d29ya0NvbmZpZxIUCgx3aWZpX2VuYWJsZWQYASABKAgSEQoJd2lmaV9zc2lkGAMgASgJEhAKCHdpZmlfcHNrGAQgASgJEhIKCm50cF9zZXJ2ZXIYBSABKAkSEwoLZXRoX2VuYWJsZWQYBiABKAgSQgoMYWRkcmVzc19tb2RlGAcgASgOMiwubWVzaHRhc3RpYy5Db25maWcuTmV0d29ya0NvbmZpZy5BZGRyZXNzTW9kZRJACgtpcHY0X2NvbmZpZxgIIAEoCzIrLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcuSXBWNENvbmZpZxIWCg5yc3lzbG9nX3NlcnZlchgJIAEoCRIZChFlbmFibGVkX3Byb3RvY29scxgKIAEoDRIUCgxpcHY2X2VuYWJsZWQYCyABKAgaRgoKSXBWNENvbmZpZxIKCgJpcBgBIAEoBxIPCgdnYXRld2F5GAIgASgHEg4KBnN1Ym5ldBgDIAEoBxILCgNkbnMYBCABKAciIwoLQWRkcmVzc01vZGUSCAoEREhDUBAAEgoKBlNUQVRJQxABIjQKDVByb3RvY29sRmxhZ3MSEAoMTk9fQlJPQURDQVNUEAASEQoNVURQX0JST0FEQ0FTVBABGvwHCg1EaXNwbGF5Q29uZmlnEhYKDnNjcmVlbl9vbl9zZWNzGAEgASgNEkgKCmdwc19mb3JtYXQYAiABKA4yNC5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkdwc0Nvb3JkaW5hdGVGb3JtYXQSIQoZYXV0b19zY3JlZW5fY2Fyb3VzZWxfc2VjcxgDIAEoDRIZChFjb21wYXNzX25vcnRoX3RvcBgEIAEoCBITCgtmbGlwX3NjcmVlbhgFIAEoCBI8CgV1bml0cxgGIAEoDjItLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcuRGlzcGxheVVuaXRzEjcKBG9sZWQYByABKA4yKS5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLk9sZWRUeXBlEkEKC2Rpc3BsYXltb2RlGAggASgOMiwubWVzaHRhc3RpYy5Db25maWcuRGlzcGxheUNvbmZpZy5EaXNwbGF5TW9kZRIUCgxoZWFkaW5nX2JvbGQYCSABKAgSHQoVd2FrZV9vbl90YXBfb3JfbW90aW9uGAogASgIElAKE2NvbXBhc3Nfb3JpZW50YXRpb24YCyABKA4yMy5tZXNodGFzdGljLkNvbmZpZy5EaXNwbGF5Q29uZmlnLkNvbXBhc3NPcmllbnRhdGlvbhIVCg11c2VfMTJoX2Nsb2NrGAwgASgIIk0KE0dwc0Nvb3JkaW5hdGVGb3JtYXQSBwoDREVDEAASBwoDRE1TEAESBwoDVVRNEAISCAoETUdSUxADEgcKA09MQxAEEggKBE9TR1IQBSIoCgxEaXNwbGF5VW5pdHMSCgoGTUVUUklDEAASDAoISU1QRVJJQUwQASJlCghPbGVkVHlwZRINCglPTEVEX0FVVE8QABIQCgxPTEVEX1NTRDEzMDYQARIPCgtPTEVEX1NIMTEwNhACEg8KC09MRURfU0gxMTA3EAMSFgoST0xFRF9TSDExMDdfMTI4XzY0EAQiQQoLRGlzcGxheU1vZGUSCwoHREVGQVVMVBAAEgwKCFRXT0NPTE9SEAESDAoISU5WRVJURUQQAhIJCgVDT0xPUhADIroBChJDb21wYXNzT3JpZW50YXRpb24SDQoJREVHUkVFU18wEAASDgoKREVHUkVFU185MBABEg8KC0RFR1JFRVNfMTgwEAISDwoLREVHUkVFU18yNzAQAxIWChJERUdSRUVTXzBfSU5WRVJURUQQBBIXChNERUdSRUVTXzkwX0lOVkVSVEVEEAUSGAoUREVHUkVFU18xODBfSU5WRVJURUQQBhIYChRERUdSRUVTXzI3MF9JTlZFUlRFRBAHGqoHCgpMb1JhQ29uZmlnEhIKCnVzZV9wcmVzZXQYASABKAgSPwoMbW9kZW1fcHJlc2V0GAIgASgOMikubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5Nb2RlbVByZXNldBIRCgliYW5kd2lkdGgYAyABKA0SFQoNc3ByZWFkX2ZhY3RvchgEIAEoDRITCgtjb2RpbmdfcmF0ZRgFIAEoDRIYChBmcmVxdWVuY3lfb2Zmc2V0GAYgASgCEjgKBnJlZ2lvbhgHIAEoDjIoLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuUmVnaW9uQ29kZRIRCglob3BfbGltaXQYCCABKA0SEgoKdHhfZW5hYmxlZBgJIAEoCBIQCgh0eF9wb3dlchgKIAEoBRITCgtjaGFubmVsX251bRgLIAEoDRIbChNvdmVycmlkZV9kdXR5X2N5Y2xlGAwgASgIEh4KFnN4MTI2eF9yeF9ib29zdGVkX2dhaW4YDSABKAgSGgoSb3ZlcnJpZGVfZnJlcXVlbmN5GA4gASgCEhcKD3BhX2Zhbl9kaXNhYmxlZBgPIAEoCBIXCg9pZ25vcmVfaW5jb21pbmcYZyADKA0SEwoLaWdub3JlX21xdHQYaCABKAgSGQoRY29uZmlnX29rX3RvX21xdHQYaSABKAgi/gEKClJlZ2lvbkNvZGUSCQoFVU5TRVQQABIGCgJVUxABEgoKBkVVXzQzMxACEgoKBkVVXzg2OBADEgYKAkNOEAQSBgoCSlAQBRIHCgNBTloQBhIGCgJLUhAHEgYKAlRXEAgSBgoCUlUQCRIGCgJJThAKEgoKBk5aXzg2NRALEgYKAlRIEAwSCwoHTE9SQV8yNBANEgoKBlVBXzQzMxAOEgoKBlVBXzg2OBAPEgoKBk1ZXzQzMxAQEgoKBk1ZXzkxORAREgoKBlNHXzkyMxASEgoKBlBIXzQzMxATEgoKBlBIXzg2OBAUEgoKBlBIXzkxNRAVEgsKB0FOWl80MzMQFiKpAQoLTW9kZW1QcmVzZXQSDQoJTE9OR19GQVNUEAASDQoJTE9OR19TTE9XEAESFgoOVkVSWV9MT05HX1NMT1cQAhoCCAESDwoLTUVESVVNX1NMT1cQAxIPCgtNRURJVU1fRkFTVBAEEg4KClNIT1JUX1NMT1cQBRIOCgpTSE9SVF9GQVNUEAYSEQoNTE9OR19NT0RFUkFURRAHEg8KC1NIT1JUX1RVUkJPEAgarQEKD0JsdWV0b290aENvbmZpZxIPCgdlbmFibGVkGAEgASgIEjwKBG1vZGUYAiABKA4yLi5tZXNodGFzdGljLkNvbmZpZy5CbHVldG9vdGhDb25maWcuUGFpcmluZ01vZGUSEQoJZml4ZWRfcGluGAMgASgNIjgKC1BhaXJpbmdNb2RlEg4KClJBTkRPTV9QSU4QABINCglGSVhFRF9QSU4QARIKCgZOT19QSU4QAhq2AQoOU2VjdXJpdHlDb25maWcSEgoKcHVibGljX2tleRgBIAEoDBITCgtwcml2YXRlX2tleRgCIAEoDBIRCglhZG1pbl9rZXkYAyADKAwSEgoKaXNfbWFuYWdlZBgEIAEoCBIWCg5zZXJpYWxfZW5hYmxlZBgFIAEoCBIdChVkZWJ1Z19sb2dfYXBpX2VuYWJsZWQYBiABKAgSHQoVYWRtaW5fY2hhbm5lbF9lbmFibGVkGAggASgIGhIKEFNlc3Npb25rZXlDb25maWdCEQoPcGF5bG9hZF92YXJpYW50QmEKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [ui]), fi = /* @__PURE__ */ C(w, 0), pi = /* @__PURE__ */ C(w, 0, 0), mi = /* @__PURE__ */ function(e) {
	return e[e.CLIENT = 0] = "CLIENT", e[e.CLIENT_MUTE = 1] = "CLIENT_MUTE", e[e.ROUTER = 2] = "ROUTER", e[e.ROUTER_CLIENT = 3] = "ROUTER_CLIENT", e[e.REPEATER = 4] = "REPEATER", e[e.TRACKER = 5] = "TRACKER", e[e.SENSOR = 6] = "SENSOR", e[e.TAK = 7] = "TAK", e[e.CLIENT_HIDDEN = 8] = "CLIENT_HIDDEN", e[e.LOST_AND_FOUND = 9] = "LOST_AND_FOUND", e[e.TAK_TRACKER = 10] = "TAK_TRACKER", e[e.ROUTER_LATE = 11] = "ROUTER_LATE", e;
}({}), hi = /* @__PURE__ */ b(w, 0, 0, 0), gi = /* @__PURE__ */ function(e) {
	return e[e.ALL = 0] = "ALL", e[e.ALL_SKIP_DECODING = 1] = "ALL_SKIP_DECODING", e[e.LOCAL_ONLY = 2] = "LOCAL_ONLY", e[e.KNOWN_ONLY = 3] = "KNOWN_ONLY", e[e.NONE = 4] = "NONE", e[e.CORE_PORTNUMS_ONLY = 5] = "CORE_PORTNUMS_ONLY", e;
}({}), _i = /* @__PURE__ */ b(w, 0, 0, 1), vi = /* @__PURE__ */ function(e) {
	return e[e.ALL_ENABLED = 0] = "ALL_ENABLED", e[e.DISABLED = 1] = "DISABLED", e[e.NOTIFICATIONS_ONLY = 2] = "NOTIFICATIONS_ONLY", e[e.SYSTEM_ONLY = 3] = "SYSTEM_ONLY", e;
}({}), yi = /* @__PURE__ */ b(w, 0, 0, 2), bi = /* @__PURE__ */ C(w, 0, 1), xi = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ALTITUDE = 1] = "ALTITUDE", e[e.ALTITUDE_MSL = 2] = "ALTITUDE_MSL", e[e.GEOIDAL_SEPARATION = 4] = "GEOIDAL_SEPARATION", e[e.DOP = 8] = "DOP", e[e.HVDOP = 16] = "HVDOP", e[e.SATINVIEW = 32] = "SATINVIEW", e[e.SEQ_NO = 64] = "SEQ_NO", e[e.TIMESTAMP = 128] = "TIMESTAMP", e[e.HEADING = 256] = "HEADING", e[e.SPEED = 512] = "SPEED", e;
}({}), Si = /* @__PURE__ */ b(w, 0, 1, 0), Ci = /* @__PURE__ */ function(e) {
	return e[e.DISABLED = 0] = "DISABLED", e[e.ENABLED = 1] = "ENABLED", e[e.NOT_PRESENT = 2] = "NOT_PRESENT", e;
}({}), wi = /* @__PURE__ */ b(w, 0, 1, 1), Ti = /* @__PURE__ */ C(w, 0, 2), Ei = /* @__PURE__ */ C(w, 0, 3), Di = /* @__PURE__ */ C(w, 0, 3, 0), Oi = /* @__PURE__ */ function(e) {
	return e[e.DHCP = 0] = "DHCP", e[e.STATIC = 1] = "STATIC", e;
}({}), ki = /* @__PURE__ */ b(w, 0, 3, 0), Ai = /* @__PURE__ */ function(e) {
	return e[e.NO_BROADCAST = 0] = "NO_BROADCAST", e[e.UDP_BROADCAST = 1] = "UDP_BROADCAST", e;
}({}), ji = /* @__PURE__ */ b(w, 0, 3, 1), Mi = /* @__PURE__ */ C(w, 0, 4), Ni = /* @__PURE__ */ function(e) {
	return e[e.DEC = 0] = "DEC", e[e.DMS = 1] = "DMS", e[e.UTM = 2] = "UTM", e[e.MGRS = 3] = "MGRS", e[e.OLC = 4] = "OLC", e[e.OSGR = 5] = "OSGR", e;
}({}), Pi = /* @__PURE__ */ b(w, 0, 4, 0), Fi = /* @__PURE__ */ function(e) {
	return e[e.METRIC = 0] = "METRIC", e[e.IMPERIAL = 1] = "IMPERIAL", e;
}({}), Ii = /* @__PURE__ */ b(w, 0, 4, 1), Li = /* @__PURE__ */ function(e) {
	return e[e.OLED_AUTO = 0] = "OLED_AUTO", e[e.OLED_SSD1306 = 1] = "OLED_SSD1306", e[e.OLED_SH1106 = 2] = "OLED_SH1106", e[e.OLED_SH1107 = 3] = "OLED_SH1107", e[e.OLED_SH1107_128_64 = 4] = "OLED_SH1107_128_64", e;
}({}), Ri = /* @__PURE__ */ b(w, 0, 4, 2), zi = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.TWOCOLOR = 1] = "TWOCOLOR", e[e.INVERTED = 2] = "INVERTED", e[e.COLOR = 3] = "COLOR", e;
}({}), Bi = /* @__PURE__ */ b(w, 0, 4, 3), Vi = /* @__PURE__ */ function(e) {
	return e[e.DEGREES_0 = 0] = "DEGREES_0", e[e.DEGREES_90 = 1] = "DEGREES_90", e[e.DEGREES_180 = 2] = "DEGREES_180", e[e.DEGREES_270 = 3] = "DEGREES_270", e[e.DEGREES_0_INVERTED = 4] = "DEGREES_0_INVERTED", e[e.DEGREES_90_INVERTED = 5] = "DEGREES_90_INVERTED", e[e.DEGREES_180_INVERTED = 6] = "DEGREES_180_INVERTED", e[e.DEGREES_270_INVERTED = 7] = "DEGREES_270_INVERTED", e;
}({}), Hi = /* @__PURE__ */ b(w, 0, 4, 4), Ui = /* @__PURE__ */ C(w, 0, 5), Wi = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.US = 1] = "US", e[e.EU_433 = 2] = "EU_433", e[e.EU_868 = 3] = "EU_868", e[e.CN = 4] = "CN", e[e.JP = 5] = "JP", e[e.ANZ = 6] = "ANZ", e[e.KR = 7] = "KR", e[e.TW = 8] = "TW", e[e.RU = 9] = "RU", e[e.IN = 10] = "IN", e[e.NZ_865 = 11] = "NZ_865", e[e.TH = 12] = "TH", e[e.LORA_24 = 13] = "LORA_24", e[e.UA_433 = 14] = "UA_433", e[e.UA_868 = 15] = "UA_868", e[e.MY_433 = 16] = "MY_433", e[e.MY_919 = 17] = "MY_919", e[e.SG_923 = 18] = "SG_923", e[e.PH_433 = 19] = "PH_433", e[e.PH_868 = 20] = "PH_868", e[e.PH_915 = 21] = "PH_915", e[e.ANZ_433 = 22] = "ANZ_433", e;
}({}), Gi = /* @__PURE__ */ b(w, 0, 5, 0), Ki = /* @__PURE__ */ function(e) {
	return e[e.LONG_FAST = 0] = "LONG_FAST", e[e.LONG_SLOW = 1] = "LONG_SLOW", e[e.VERY_LONG_SLOW = 2] = "VERY_LONG_SLOW", e[e.MEDIUM_SLOW = 3] = "MEDIUM_SLOW", e[e.MEDIUM_FAST = 4] = "MEDIUM_FAST", e[e.SHORT_SLOW = 5] = "SHORT_SLOW", e[e.SHORT_FAST = 6] = "SHORT_FAST", e[e.LONG_MODERATE = 7] = "LONG_MODERATE", e[e.SHORT_TURBO = 8] = "SHORT_TURBO", e;
}({}), qi = /* @__PURE__ */ b(w, 0, 5, 1), Ji = /* @__PURE__ */ C(w, 0, 6), Yi = /* @__PURE__ */ function(e) {
	return e[e.RANDOM_PIN = 0] = "RANDOM_PIN", e[e.FIXED_PIN = 1] = "FIXED_PIN", e[e.NO_PIN = 2] = "NO_PIN", e;
}({}), Xi = /* @__PURE__ */ b(w, 0, 6, 0), Zi = /* @__PURE__ */ C(w, 0, 7), Qi = /* @__PURE__ */ C(w, 0, 8), $i = m({
	BluetoothConnectionStatusSchema: () => aa,
	DeviceConnectionStatusSchema: () => ta,
	EthernetConnectionStatusSchema: () => ra,
	NetworkConnectionStatusSchema: () => ia,
	SerialConnectionStatusSchema: () => oa,
	WifiConnectionStatusSchema: () => na,
	file_connection_status: () => ea
}), ea = /* @__PURE__ */ S("Chdjb25uZWN0aW9uX3N0YXR1cy5wcm90bxIKbWVzaHRhc3RpYyKxAgoWRGV2aWNlQ29ubmVjdGlvblN0YXR1cxIzCgR3aWZpGAEgASgLMiAubWVzaHRhc3RpYy5XaWZpQ29ubmVjdGlvblN0YXR1c0gAiAEBEjsKCGV0aGVybmV0GAIgASgLMiQubWVzaHRhc3RpYy5FdGhlcm5ldENvbm5lY3Rpb25TdGF0dXNIAYgBARI9CglibHVldG9vdGgYAyABKAsyJS5tZXNodGFzdGljLkJsdWV0b290aENvbm5lY3Rpb25TdGF0dXNIAogBARI3CgZzZXJpYWwYBCABKAsyIi5tZXNodGFzdGljLlNlcmlhbENvbm5lY3Rpb25TdGF0dXNIA4gBAUIHCgVfd2lmaUILCglfZXRoZXJuZXRCDAoKX2JsdWV0b290aEIJCgdfc2VyaWFsImcKFFdpZmlDb25uZWN0aW9uU3RhdHVzEjMKBnN0YXR1cxgBIAEoCzIjLm1lc2h0YXN0aWMuTmV0d29ya0Nvbm5lY3Rpb25TdGF0dXMSDAoEc3NpZBgCIAEoCRIMCgRyc3NpGAMgASgFIk8KGEV0aGVybmV0Q29ubmVjdGlvblN0YXR1cxIzCgZzdGF0dXMYASABKAsyIy5tZXNodGFzdGljLk5ldHdvcmtDb25uZWN0aW9uU3RhdHVzInsKF05ldHdvcmtDb25uZWN0aW9uU3RhdHVzEhIKCmlwX2FkZHJlc3MYASABKAcSFAoMaXNfY29ubmVjdGVkGAIgASgIEhkKEWlzX21xdHRfY29ubmVjdGVkGAMgASgIEhsKE2lzX3N5c2xvZ19jb25uZWN0ZWQYBCABKAgiTAoZQmx1ZXRvb3RoQ29ubmVjdGlvblN0YXR1cxILCgNwaW4YASABKA0SDAoEcnNzaRgCIAEoBRIUCgxpc19jb25uZWN0ZWQYAyABKAgiPAoWU2VyaWFsQ29ubmVjdGlvblN0YXR1cxIMCgRiYXVkGAEgASgNEhQKDGlzX2Nvbm5lY3RlZBgCIAEoCEJlChNjb20uZ2Vla3N2aWxsZS5tZXNoQhBDb25uU3RhdHVzUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), ta = /* @__PURE__ */ C(ea, 0), na = /* @__PURE__ */ C(ea, 1), ra = /* @__PURE__ */ C(ea, 2), ia = /* @__PURE__ */ C(ea, 3), aa = /* @__PURE__ */ C(ea, 4), oa = /* @__PURE__ */ C(ea, 5), sa = m({
	ModuleConfigSchema: () => ca,
	ModuleConfig_AmbientLightingConfigSchema: () => Ma,
	ModuleConfig_AudioConfigSchema: () => ga,
	ModuleConfig_AudioConfig_Audio_Baud: () => _a,
	ModuleConfig_AudioConfig_Audio_BaudSchema: () => va,
	ModuleConfig_CannedMessageConfigSchema: () => ka,
	ModuleConfig_CannedMessageConfig_InputEventChar: () => Aa,
	ModuleConfig_CannedMessageConfig_InputEventCharSchema: () => ja,
	ModuleConfig_DetectionSensorConfigSchema: () => pa,
	ModuleConfig_DetectionSensorConfig_TriggerType: () => ma,
	ModuleConfig_DetectionSensorConfig_TriggerTypeSchema: () => ha,
	ModuleConfig_ExternalNotificationConfigSchema: () => Ta,
	ModuleConfig_MQTTConfigSchema: () => la,
	ModuleConfig_MapReportSettingsSchema: () => ua,
	ModuleConfig_NeighborInfoConfigSchema: () => fa,
	ModuleConfig_PaxcounterConfigSchema: () => ya,
	ModuleConfig_RangeTestConfigSchema: () => Da,
	ModuleConfig_RemoteHardwareConfigSchema: () => da,
	ModuleConfig_SerialConfigSchema: () => ba,
	ModuleConfig_SerialConfig_Serial_Baud: () => xa,
	ModuleConfig_SerialConfig_Serial_BaudSchema: () => Sa,
	ModuleConfig_SerialConfig_Serial_Mode: () => Ca,
	ModuleConfig_SerialConfig_Serial_ModeSchema: () => wa,
	ModuleConfig_StoreForwardConfigSchema: () => Ea,
	ModuleConfig_TelemetryConfigSchema: () => Oa,
	RemoteHardwarePinSchema: () => Na,
	RemoteHardwarePinType: () => Pa,
	RemoteHardwarePinTypeSchema: () => Fa,
	file_module_config: () => T
}), T = /* @__PURE__ */ S("ChNtb2R1bGVfY29uZmlnLnByb3RvEgptZXNodGFzdGljIuMlCgxNb2R1bGVDb25maWcSMwoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWdIABI3CgZzZXJpYWwYAiABKAsyJS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWdIABJUChVleHRlcm5hbF9ub3RpZmljYXRpb24YAyABKAsyMy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5FeHRlcm5hbE5vdGlmaWNhdGlvbkNvbmZpZ0gAEkQKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWdIABI+CgpyYW5nZV90ZXN0GAUgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmFuZ2VUZXN0Q29uZmlnSAASPQoJdGVsZW1ldHJ5GAYgASgLMigubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuVGVsZW1ldHJ5Q29uZmlnSAASRgoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnSAASNQoFYXVkaW8YCCABKAsyJC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BdWRpb0NvbmZpZ0gAEkgKD3JlbW90ZV9oYXJkd2FyZRgJIAEoCzItLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJlbW90ZUhhcmR3YXJlQ29uZmlnSAASRAoNbmVpZ2hib3JfaW5mbxgKIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZ0gAEkoKEGFtYmllbnRfbGlnaHRpbmcYCyABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5BbWJpZW50TGlnaHRpbmdDb25maWdIABJKChBkZXRlY3Rpb25fc2Vuc29yGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuRGV0ZWN0aW9uU2Vuc29yQ29uZmlnSAASPwoKcGF4Y291bnRlchgNIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWdIABqwAgoKTVFUVENvbmZpZxIPCgdlbmFibGVkGAEgASgIEg8KB2FkZHJlc3MYAiABKAkSEAoIdXNlcm5hbWUYAyABKAkSEAoIcGFzc3dvcmQYBCABKAkSGgoSZW5jcnlwdGlvbl9lbmFibGVkGAUgASgIEhQKDGpzb25fZW5hYmxlZBgGIAEoCBITCgt0bHNfZW5hYmxlZBgHIAEoCBIMCgRyb290GAggASgJEh8KF3Byb3h5X3RvX2NsaWVudF9lbmFibGVkGAkgASgIEh0KFW1hcF9yZXBvcnRpbmdfZW5hYmxlZBgKIAEoCBJHChNtYXBfcmVwb3J0X3NldHRpbmdzGAsgASgLMioubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuTWFwUmVwb3J0U2V0dGluZ3MabgoRTWFwUmVwb3J0U2V0dGluZ3MSHQoVcHVibGlzaF9pbnRlcnZhbF9zZWNzGAEgASgNEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgCIAEoDRIeChZzaG91bGRfcmVwb3J0X2xvY2F0aW9uGAMgASgIGoIBChRSZW1vdGVIYXJkd2FyZUNvbmZpZxIPCgdlbmFibGVkGAEgASgIEiIKGmFsbG93X3VuZGVmaW5lZF9waW5fYWNjZXNzGAIgASgIEjUKDmF2YWlsYWJsZV9waW5zGAMgAygLMh0ubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpbhpaChJOZWlnaGJvckluZm9Db25maWcSDwoHZW5hYmxlZBgBIAEoCBIXCg91cGRhdGVfaW50ZXJ2YWwYAiABKA0SGgoSdHJhbnNtaXRfb3Zlcl9sb3JhGAMgASgIGpcDChVEZXRlY3Rpb25TZW5zb3JDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIeChZtaW5pbXVtX2Jyb2FkY2FzdF9zZWNzGAIgASgNEhwKFHN0YXRlX2Jyb2FkY2FzdF9zZWNzGAMgASgNEhEKCXNlbmRfYmVsbBgEIAEoCBIMCgRuYW1lGAUgASgJEhMKC21vbml0b3JfcGluGAYgASgNEloKFmRldGVjdGlvbl90cmlnZ2VyX3R5cGUYByABKA4yOi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcuVHJpZ2dlclR5cGUSEgoKdXNlX3B1bGx1cBgIIAEoCCKIAQoLVHJpZ2dlclR5cGUSDQoJTE9HSUNfTE9XEAASDgoKTE9HSUNfSElHSBABEhAKDEZBTExJTkdfRURHRRACEg8KC1JJU0lOR19FREdFEAMSGgoWRUlUSEVSX0VER0VfQUNUSVZFX0xPVxAEEhsKF0VJVEhFUl9FREdFX0FDVElWRV9ISUdIEAUa5AIKC0F1ZGlvQ29uZmlnEhYKDmNvZGVjMl9lbmFibGVkGAEgASgIEg8KB3B0dF9waW4YAiABKA0SQAoHYml0cmF0ZRgDIAEoDjIvLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkF1ZGlvQ29uZmlnLkF1ZGlvX0JhdWQSDgoGaTJzX3dzGAQgASgNEg4KBmkyc19zZBgFIAEoDRIPCgdpMnNfZGluGAYgASgNEg8KB2kyc19zY2sYByABKA0ipwEKCkF1ZGlvX0JhdWQSEgoOQ09ERUMyX0RFRkFVTFQQABIPCgtDT0RFQzJfMzIwMBABEg8KC0NPREVDMl8yNDAwEAISDwoLQ09ERUMyXzE2MDAQAxIPCgtDT0RFQzJfMTQwMBAEEg8KC0NPREVDMl8xMzAwEAUSDwoLQ09ERUMyXzEyMDAQBhIOCgpDT0RFQzJfNzAwEAcSDwoLQ09ERUMyXzcwMEIQCBp2ChBQYXhjb3VudGVyQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSIgoacGF4Y291bnRlcl91cGRhdGVfaW50ZXJ2YWwYAiABKA0SFgoOd2lmaV90aHJlc2hvbGQYAyABKAUSFQoNYmxlX3RocmVzaG9sZBgEIAEoBRr9BAoMU2VyaWFsQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSDAoEZWNobxgCIAEoCBILCgNyeGQYAyABKA0SCwoDdHhkGAQgASgNEj8KBGJhdWQYBSABKA4yMS5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TZXJpYWxDb25maWcuU2VyaWFsX0JhdWQSDwoHdGltZW91dBgGIAEoDRI/CgRtb2RlGAcgASgOMjEubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnLlNlcmlhbF9Nb2RlEiQKHG92ZXJyaWRlX2NvbnNvbGVfc2VyaWFsX3BvcnQYCCABKAgiigIKC1NlcmlhbF9CYXVkEhAKDEJBVURfREVGQVVMVBAAEgwKCEJBVURfMTEwEAESDAoIQkFVRF8zMDAQAhIMCghCQVVEXzYwMBADEg0KCUJBVURfMTIwMBAEEg0KCUJBVURfMjQwMBAFEg0KCUJBVURfNDgwMBAGEg0KCUJBVURfOTYwMBAHEg4KCkJBVURfMTkyMDAQCBIOCgpCQVVEXzM4NDAwEAkSDgoKQkFVRF81NzYwMBAKEg8KC0JBVURfMTE1MjAwEAsSDwoLQkFVRF8yMzA0MDAQDBIPCgtCQVVEXzQ2MDgwMBANEg8KC0JBVURfNTc2MDAwEA4SDwoLQkFVRF85MjE2MDAQDyJuCgtTZXJpYWxfTW9kZRILCgdERUZBVUxUEAASCgoGU0lNUExFEAESCQoFUFJPVE8QAhILCgdURVhUTVNHEAMSCAoETk1FQRAEEgsKB0NBTFRPUE8QBRIICgRXUzg1EAYSDQoJVkVfRElSRUNUEAca6QIKGkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSEQoJb3V0cHV0X21zGAIgASgNEg4KBm91dHB1dBgDIAEoDRIUCgxvdXRwdXRfdmlicmEYCCABKA0SFQoNb3V0cHV0X2J1enplchgJIAEoDRIOCgZhY3RpdmUYBCABKAgSFQoNYWxlcnRfbWVzc2FnZRgFIAEoCBIbChNhbGVydF9tZXNzYWdlX3ZpYnJhGAogASgIEhwKFGFsZXJ0X21lc3NhZ2VfYnV6emVyGAsgASgIEhIKCmFsZXJ0X2JlbGwYBiABKAgSGAoQYWxlcnRfYmVsbF92aWJyYRgMIAEoCBIZChFhbGVydF9iZWxsX2J1enplchgNIAEoCBIPCgd1c2VfcHdtGAcgASgIEhMKC25hZ190aW1lb3V0GA4gASgNEhkKEXVzZV9pMnNfYXNfYnV6emVyGA8gASgIGpcBChJTdG9yZUZvcndhcmRDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIRCgloZWFydGJlYXQYAiABKAgSDwoHcmVjb3JkcxgDIAEoDRIaChJoaXN0b3J5X3JldHVybl9tYXgYBCABKA0SHQoVaGlzdG9yeV9yZXR1cm5fd2luZG93GAUgASgNEhEKCWlzX3NlcnZlchgGIAEoCBpACg9SYW5nZVRlc3RDb25maWcSDwoHZW5hYmxlZBgBIAEoCBIOCgZzZW5kZXIYAiABKA0SDAoEc2F2ZRgDIAEoCBrJAwoPVGVsZW1ldHJ5Q29uZmlnEh4KFmRldmljZV91cGRhdGVfaW50ZXJ2YWwYASABKA0SIwobZW52aXJvbm1lbnRfdXBkYXRlX2ludGVydmFsGAIgASgNEicKH2Vudmlyb25tZW50X21lYXN1cmVtZW50X2VuYWJsZWQYAyABKAgSIgoaZW52aXJvbm1lbnRfc2NyZWVuX2VuYWJsZWQYBCABKAgSJgoeZW52aXJvbm1lbnRfZGlzcGxheV9mYWhyZW5oZWl0GAUgASgIEhsKE2Fpcl9xdWFsaXR5X2VuYWJsZWQYBiABKAgSHAoUYWlyX3F1YWxpdHlfaW50ZXJ2YWwYByABKA0SIQoZcG93ZXJfbWVhc3VyZW1lbnRfZW5hYmxlZBgIIAEoCBIdChVwb3dlcl91cGRhdGVfaW50ZXJ2YWwYCSABKA0SHAoUcG93ZXJfc2NyZWVuX2VuYWJsZWQYCiABKAgSIgoaaGVhbHRoX21lYXN1cmVtZW50X2VuYWJsZWQYCyABKAgSHgoWaGVhbHRoX3VwZGF0ZV9pbnRlcnZhbBgMIAEoDRIdChVoZWFsdGhfc2NyZWVuX2VuYWJsZWQYDSABKAga1gQKE0Nhbm5lZE1lc3NhZ2VDb25maWcSFwoPcm90YXJ5MV9lbmFibGVkGAEgASgIEhkKEWlucHV0YnJva2VyX3Bpbl9hGAIgASgNEhkKEWlucHV0YnJva2VyX3Bpbl9iGAMgASgNEh0KFWlucHV0YnJva2VyX3Bpbl9wcmVzcxgEIAEoDRJZChRpbnB1dGJyb2tlcl9ldmVudF9jdxgFIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISWgoVaW5wdXRicm9rZXJfZXZlbnRfY2N3GAYgASgOMjsubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQ2FubmVkTWVzc2FnZUNvbmZpZy5JbnB1dEV2ZW50Q2hhchJcChdpbnB1dGJyb2tlcl9ldmVudF9wcmVzcxgHIAEoDjI7Lm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkNhbm5lZE1lc3NhZ2VDb25maWcuSW5wdXRFdmVudENoYXISFwoPdXBkb3duMV9lbmFibGVkGAggASgIEg8KB2VuYWJsZWQYCSABKAgSGgoSYWxsb3dfaW5wdXRfc291cmNlGAogASgJEhEKCXNlbmRfYmVsbBgLIAEoCCJjCg5JbnB1dEV2ZW50Q2hhchIICgROT05FEAASBgoCVVAQERIICgRET1dOEBISCAoETEVGVBATEgkKBVJJR0hUEBQSCgoGU0VMRUNUEAoSCAoEQkFDSxAbEgoKBkNBTkNFTBAYGmUKFUFtYmllbnRMaWdodGluZ0NvbmZpZxIRCglsZWRfc3RhdGUYASABKAgSDwoHY3VycmVudBgCIAEoDRILCgNyZWQYAyABKA0SDQoFZ3JlZW4YBCABKA0SDAoEYmx1ZRgFIAEoDUIRCg9wYXlsb2FkX3ZhcmlhbnQiZAoRUmVtb3RlSGFyZHdhcmVQaW4SEAoIZ3Bpb19waW4YASABKA0SDAoEbmFtZRgCIAEoCRIvCgR0eXBlGAMgASgOMiEubWVzaHRhc3RpYy5SZW1vdGVIYXJkd2FyZVBpblR5cGUqSQoVUmVtb3RlSGFyZHdhcmVQaW5UeXBlEgsKB1VOS05PV04QABIQCgxESUdJVEFMX1JFQUQQARIRCg1ESUdJVEFMX1dSSVRFEAJCZwoTY29tLmdlZWtzdmlsbGUubWVzaEISTW9kdWxlQ29uZmlnUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), ca = /* @__PURE__ */ C(T, 0), la = /* @__PURE__ */ C(T, 0, 0), ua = /* @__PURE__ */ C(T, 0, 1), da = /* @__PURE__ */ C(T, 0, 2), fa = /* @__PURE__ */ C(T, 0, 3), pa = /* @__PURE__ */ C(T, 0, 4), ma = /* @__PURE__ */ function(e) {
	return e[e.LOGIC_LOW = 0] = "LOGIC_LOW", e[e.LOGIC_HIGH = 1] = "LOGIC_HIGH", e[e.FALLING_EDGE = 2] = "FALLING_EDGE", e[e.RISING_EDGE = 3] = "RISING_EDGE", e[e.EITHER_EDGE_ACTIVE_LOW = 4] = "EITHER_EDGE_ACTIVE_LOW", e[e.EITHER_EDGE_ACTIVE_HIGH = 5] = "EITHER_EDGE_ACTIVE_HIGH", e;
}({}), ha = /* @__PURE__ */ b(T, 0, 4, 0), ga = /* @__PURE__ */ C(T, 0, 5), _a = /* @__PURE__ */ function(e) {
	return e[e.CODEC2_DEFAULT = 0] = "CODEC2_DEFAULT", e[e.CODEC2_3200 = 1] = "CODEC2_3200", e[e.CODEC2_2400 = 2] = "CODEC2_2400", e[e.CODEC2_1600 = 3] = "CODEC2_1600", e[e.CODEC2_1400 = 4] = "CODEC2_1400", e[e.CODEC2_1300 = 5] = "CODEC2_1300", e[e.CODEC2_1200 = 6] = "CODEC2_1200", e[e.CODEC2_700 = 7] = "CODEC2_700", e[e.CODEC2_700B = 8] = "CODEC2_700B", e;
}({}), va = /* @__PURE__ */ b(T, 0, 5, 0), ya = /* @__PURE__ */ C(T, 0, 6), ba = /* @__PURE__ */ C(T, 0, 7), xa = /* @__PURE__ */ function(e) {
	return e[e.BAUD_DEFAULT = 0] = "BAUD_DEFAULT", e[e.BAUD_110 = 1] = "BAUD_110", e[e.BAUD_300 = 2] = "BAUD_300", e[e.BAUD_600 = 3] = "BAUD_600", e[e.BAUD_1200 = 4] = "BAUD_1200", e[e.BAUD_2400 = 5] = "BAUD_2400", e[e.BAUD_4800 = 6] = "BAUD_4800", e[e.BAUD_9600 = 7] = "BAUD_9600", e[e.BAUD_19200 = 8] = "BAUD_19200", e[e.BAUD_38400 = 9] = "BAUD_38400", e[e.BAUD_57600 = 10] = "BAUD_57600", e[e.BAUD_115200 = 11] = "BAUD_115200", e[e.BAUD_230400 = 12] = "BAUD_230400", e[e.BAUD_460800 = 13] = "BAUD_460800", e[e.BAUD_576000 = 14] = "BAUD_576000", e[e.BAUD_921600 = 15] = "BAUD_921600", e;
}({}), Sa = /* @__PURE__ */ b(T, 0, 7, 0), Ca = /* @__PURE__ */ function(e) {
	return e[e.DEFAULT = 0] = "DEFAULT", e[e.SIMPLE = 1] = "SIMPLE", e[e.PROTO = 2] = "PROTO", e[e.TEXTMSG = 3] = "TEXTMSG", e[e.NMEA = 4] = "NMEA", e[e.CALTOPO = 5] = "CALTOPO", e[e.WS85 = 6] = "WS85", e[e.VE_DIRECT = 7] = "VE_DIRECT", e;
}({}), wa = /* @__PURE__ */ b(T, 0, 7, 1), Ta = /* @__PURE__ */ C(T, 0, 8), Ea = /* @__PURE__ */ C(T, 0, 9), Da = /* @__PURE__ */ C(T, 0, 10), Oa = /* @__PURE__ */ C(T, 0, 11), ka = /* @__PURE__ */ C(T, 0, 12), Aa = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.UP = 17] = "UP", e[e.DOWN = 18] = "DOWN", e[e.LEFT = 19] = "LEFT", e[e.RIGHT = 20] = "RIGHT", e[e.SELECT = 10] = "SELECT", e[e.BACK = 27] = "BACK", e[e.CANCEL = 24] = "CANCEL", e;
}({}), ja = /* @__PURE__ */ b(T, 0, 12, 0), Ma = /* @__PURE__ */ C(T, 0, 13), Na = /* @__PURE__ */ C(T, 1), Pa = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN = 0] = "UNKNOWN", e[e.DIGITAL_READ = 1] = "DIGITAL_READ", e[e.DIGITAL_WRITE = 2] = "DIGITAL_WRITE", e;
}({}), Fa = /* @__PURE__ */ b(T, 0), E = m({
	PortNum: () => La,
	PortNumSchema: () => Ra,
	file_portnums: () => Ia
}), Ia = /* @__PURE__ */ S("Cg5wb3J0bnVtcy5wcm90bxIKbWVzaHRhc3RpYyrlBAoHUG9ydE51bRIPCgtVTktOT1dOX0FQUBAAEhQKEFRFWFRfTUVTU0FHRV9BUFAQARIXChNSRU1PVEVfSEFSRFdBUkVfQVBQEAISEAoMUE9TSVRJT05fQVBQEAMSEAoMTk9ERUlORk9fQVBQEAQSDwoLUk9VVElOR19BUFAQBRINCglBRE1JTl9BUFAQBhIfChtURVhUX01FU1NBR0VfQ09NUFJFU1NFRF9BUFAQBxIQCgxXQVlQT0lOVF9BUFAQCBINCglBVURJT19BUFAQCRIYChRERVRFQ1RJT05fU0VOU09SX0FQUBAKEg0KCUFMRVJUX0FQUBALEhgKFEtFWV9WRVJJRklDQVRJT05fQVBQEAwSDQoJUkVQTFlfQVBQECASEQoNSVBfVFVOTkVMX0FQUBAhEhIKDlBBWENPVU5URVJfQVBQECISDgoKU0VSSUFMX0FQUBBAEhUKEVNUT1JFX0ZPUldBUkRfQVBQEEESEgoOUkFOR0VfVEVTVF9BUFAQQhIRCg1URUxFTUVUUllfQVBQEEMSCwoHWlBTX0FQUBBEEhEKDVNJTVVMQVRPUl9BUFAQRRISCg5UUkFDRVJPVVRFX0FQUBBGEhQKEE5FSUdIQk9SSU5GT19BUFAQRxIPCgtBVEFLX1BMVUdJThBIEhIKDk1BUF9SRVBPUlRfQVBQEEkSEwoPUE9XRVJTVFJFU1NfQVBQEEoSGAoUUkVUSUNVTFVNX1RVTk5FTF9BUFAQTBIQCgtQUklWQVRFX0FQUBCAAhITCg5BVEFLX0ZPUldBUkRFUhCBAhIICgNNQVgQ/wNCXQoTY29tLmdlZWtzdmlsbGUubWVzaEIIUG9ydG51bXNaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), La = /* @__PURE__ */ function(e) {
	return e[e.UNKNOWN_APP = 0] = "UNKNOWN_APP", e[e.TEXT_MESSAGE_APP = 1] = "TEXT_MESSAGE_APP", e[e.REMOTE_HARDWARE_APP = 2] = "REMOTE_HARDWARE_APP", e[e.POSITION_APP = 3] = "POSITION_APP", e[e.NODEINFO_APP = 4] = "NODEINFO_APP", e[e.ROUTING_APP = 5] = "ROUTING_APP", e[e.ADMIN_APP = 6] = "ADMIN_APP", e[e.TEXT_MESSAGE_COMPRESSED_APP = 7] = "TEXT_MESSAGE_COMPRESSED_APP", e[e.WAYPOINT_APP = 8] = "WAYPOINT_APP", e[e.AUDIO_APP = 9] = "AUDIO_APP", e[e.DETECTION_SENSOR_APP = 10] = "DETECTION_SENSOR_APP", e[e.ALERT_APP = 11] = "ALERT_APP", e[e.KEY_VERIFICATION_APP = 12] = "KEY_VERIFICATION_APP", e[e.REPLY_APP = 32] = "REPLY_APP", e[e.IP_TUNNEL_APP = 33] = "IP_TUNNEL_APP", e[e.PAXCOUNTER_APP = 34] = "PAXCOUNTER_APP", e[e.SERIAL_APP = 64] = "SERIAL_APP", e[e.STORE_FORWARD_APP = 65] = "STORE_FORWARD_APP", e[e.RANGE_TEST_APP = 66] = "RANGE_TEST_APP", e[e.TELEMETRY_APP = 67] = "TELEMETRY_APP", e[e.ZPS_APP = 68] = "ZPS_APP", e[e.SIMULATOR_APP = 69] = "SIMULATOR_APP", e[e.TRACEROUTE_APP = 70] = "TRACEROUTE_APP", e[e.NEIGHBORINFO_APP = 71] = "NEIGHBORINFO_APP", e[e.ATAK_PLUGIN = 72] = "ATAK_PLUGIN", e[e.MAP_REPORT_APP = 73] = "MAP_REPORT_APP", e[e.POWERSTRESS_APP = 74] = "POWERSTRESS_APP", e[e.RETICULUM_TUNNEL_APP = 76] = "RETICULUM_TUNNEL_APP", e[e.PRIVATE_APP = 256] = "PRIVATE_APP", e[e.ATAK_FORWARDER = 257] = "ATAK_FORWARDER", e[e.MAX = 511] = "MAX", e;
}({}), Ra = /* @__PURE__ */ b(Ia, 0), za = m({
	AirQualityMetricsSchema: () => Wa,
	DeviceMetricsSchema: () => Va,
	EnvironmentMetricsSchema: () => Ha,
	HealthMetricsSchema: () => Ka,
	HostMetricsSchema: () => qa,
	LocalStatsSchema: () => Ga,
	Nau7802ConfigSchema: () => Ya,
	PowerMetricsSchema: () => Ua,
	TelemetrySchema: () => Ja,
	TelemetrySensorType: () => Xa,
	TelemetrySensorTypeSchema: () => Za,
	file_telemetry: () => Ba
}), Ba = /* @__PURE__ */ S("Cg90ZWxlbWV0cnkucHJvdG8SCm1lc2h0YXN0aWMi8wEKDURldmljZU1ldHJpY3MSGgoNYmF0dGVyeV9sZXZlbBgBIAEoDUgAiAEBEhQKB3ZvbHRhZ2UYAiABKAJIAYgBARIgChNjaGFubmVsX3V0aWxpemF0aW9uGAMgASgCSAKIAQESGAoLYWlyX3V0aWxfdHgYBCABKAJIA4gBARIbCg51cHRpbWVfc2Vjb25kcxgFIAEoDUgEiAEBQhAKDl9iYXR0ZXJ5X2xldmVsQgoKCF92b2x0YWdlQhYKFF9jaGFubmVsX3V0aWxpemF0aW9uQg4KDF9haXJfdXRpbF90eEIRCg9fdXB0aW1lX3NlY29uZHMiggcKEkVudmlyb25tZW50TWV0cmljcxIYCgt0ZW1wZXJhdHVyZRgBIAEoAkgAiAEBEh4KEXJlbGF0aXZlX2h1bWlkaXR5GAIgASgCSAGIAQESIAoTYmFyb21ldHJpY19wcmVzc3VyZRgDIAEoAkgCiAEBEhsKDmdhc19yZXNpc3RhbmNlGAQgASgCSAOIAQESFAoHdm9sdGFnZRgFIAEoAkgEiAEBEhQKB2N1cnJlbnQYBiABKAJIBYgBARIQCgNpYXEYByABKA1IBogBARIVCghkaXN0YW5jZRgIIAEoAkgHiAEBEhAKA2x1eBgJIAEoAkgIiAEBEhYKCXdoaXRlX2x1eBgKIAEoAkgJiAEBEhMKBmlyX2x1eBgLIAEoAkgKiAEBEhMKBnV2X2x1eBgMIAEoAkgLiAEBEhsKDndpbmRfZGlyZWN0aW9uGA0gASgNSAyIAQESFwoKd2luZF9zcGVlZBgOIAEoAkgNiAEBEhMKBndlaWdodBgPIAEoAkgOiAEBEhYKCXdpbmRfZ3VzdBgQIAEoAkgPiAEBEhYKCXdpbmRfbHVsbBgRIAEoAkgQiAEBEhYKCXJhZGlhdGlvbhgSIAEoAkgRiAEBEhgKC3JhaW5mYWxsXzFoGBMgASgCSBKIAQESGQoMcmFpbmZhbGxfMjRoGBQgASgCSBOIAQESGgoNc29pbF9tb2lzdHVyZRgVIAEoDUgUiAEBEh0KEHNvaWxfdGVtcGVyYXR1cmUYFiABKAJIFYgBAUIOCgxfdGVtcGVyYXR1cmVCFAoSX3JlbGF0aXZlX2h1bWlkaXR5QhYKFF9iYXJvbWV0cmljX3ByZXNzdXJlQhEKD19nYXNfcmVzaXN0YW5jZUIKCghfdm9sdGFnZUIKCghfY3VycmVudEIGCgRfaWFxQgsKCV9kaXN0YW5jZUIGCgRfbHV4QgwKCl93aGl0ZV9sdXhCCQoHX2lyX2x1eEIJCgdfdXZfbHV4QhEKD193aW5kX2RpcmVjdGlvbkINCgtfd2luZF9zcGVlZEIJCgdfd2VpZ2h0QgwKCl93aW5kX2d1c3RCDAoKX3dpbmRfbHVsbEIMCgpfcmFkaWF0aW9uQg4KDF9yYWluZmFsbF8xaEIPCg1fcmFpbmZhbGxfMjRoQhAKDl9zb2lsX21vaXN0dXJlQhMKEV9zb2lsX3RlbXBlcmF0dXJlIooCCgxQb3dlck1ldHJpY3MSGAoLY2gxX3ZvbHRhZ2UYASABKAJIAIgBARIYCgtjaDFfY3VycmVudBgCIAEoAkgBiAEBEhgKC2NoMl92b2x0YWdlGAMgASgCSAKIAQESGAoLY2gyX2N1cnJlbnQYBCABKAJIA4gBARIYCgtjaDNfdm9sdGFnZRgFIAEoAkgEiAEBEhgKC2NoM19jdXJyZW50GAYgASgCSAWIAQFCDgoMX2NoMV92b2x0YWdlQg4KDF9jaDFfY3VycmVudEIOCgxfY2gyX3ZvbHRhZ2VCDgoMX2NoMl9jdXJyZW50Qg4KDF9jaDNfdm9sdGFnZUIOCgxfY2gzX2N1cnJlbnQihQUKEUFpclF1YWxpdHlNZXRyaWNzEhoKDXBtMTBfc3RhbmRhcmQYASABKA1IAIgBARIaCg1wbTI1X3N0YW5kYXJkGAIgASgNSAGIAQESGwoOcG0xMDBfc3RhbmRhcmQYAyABKA1IAogBARIfChJwbTEwX2Vudmlyb25tZW50YWwYBCABKA1IA4gBARIfChJwbTI1X2Vudmlyb25tZW50YWwYBSABKA1IBIgBARIgChNwbTEwMF9lbnZpcm9ubWVudGFsGAYgASgNSAWIAQESGwoOcGFydGljbGVzXzAzdW0YByABKA1IBogBARIbCg5wYXJ0aWNsZXNfMDV1bRgIIAEoDUgHiAEBEhsKDnBhcnRpY2xlc18xMHVtGAkgASgNSAiIAQESGwoOcGFydGljbGVzXzI1dW0YCiABKA1ICYgBARIbCg5wYXJ0aWNsZXNfNTB1bRgLIAEoDUgKiAEBEhwKD3BhcnRpY2xlc18xMDB1bRgMIAEoDUgLiAEBEhAKA2NvMhgNIAEoDUgMiAEBQhAKDl9wbTEwX3N0YW5kYXJkQhAKDl9wbTI1X3N0YW5kYXJkQhEKD19wbTEwMF9zdGFuZGFyZEIVChNfcG0xMF9lbnZpcm9ubWVudGFsQhUKE19wbTI1X2Vudmlyb25tZW50YWxCFgoUX3BtMTAwX2Vudmlyb25tZW50YWxCEQoPX3BhcnRpY2xlc18wM3VtQhEKD19wYXJ0aWNsZXNfMDV1bUIRCg9fcGFydGljbGVzXzEwdW1CEQoPX3BhcnRpY2xlc18yNXVtQhEKD19wYXJ0aWNsZXNfNTB1bUISChBfcGFydGljbGVzXzEwMHVtQgYKBF9jbzIi0gIKCkxvY2FsU3RhdHMSFgoOdXB0aW1lX3NlY29uZHMYASABKA0SGwoTY2hhbm5lbF91dGlsaXphdGlvbhgCIAEoAhITCgthaXJfdXRpbF90eBgDIAEoAhIWCg5udW1fcGFja2V0c190eBgEIAEoDRIWCg5udW1fcGFja2V0c19yeBgFIAEoDRIaChJudW1fcGFja2V0c19yeF9iYWQYBiABKA0SGAoQbnVtX29ubGluZV9ub2RlcxgHIAEoDRIXCg9udW1fdG90YWxfbm9kZXMYCCABKA0SEwoLbnVtX3J4X2R1cGUYCSABKA0SFAoMbnVtX3R4X3JlbGF5GAogASgNEh0KFW51bV90eF9yZWxheV9jYW5jZWxlZBgLIAEoDRIYChBoZWFwX3RvdGFsX2J5dGVzGAwgASgNEhcKD2hlYXBfZnJlZV9ieXRlcxgNIAEoDSJ7Cg1IZWFsdGhNZXRyaWNzEhYKCWhlYXJ0X2JwbRgBIAEoDUgAiAEBEhEKBHNwTzIYAiABKA1IAYgBARIYCgt0ZW1wZXJhdHVyZRgDIAEoAkgCiAEBQgwKCl9oZWFydF9icG1CBwoFX3NwTzJCDgoMX3RlbXBlcmF0dXJlIpECCgtIb3N0TWV0cmljcxIWCg51cHRpbWVfc2Vjb25kcxgBIAEoDRIVCg1mcmVlbWVtX2J5dGVzGAIgASgEEhcKD2Rpc2tmcmVlMV9ieXRlcxgDIAEoBBIcCg9kaXNrZnJlZTJfYnl0ZXMYBCABKARIAIgBARIcCg9kaXNrZnJlZTNfYnl0ZXMYBSABKARIAYgBARINCgVsb2FkMRgGIAEoDRINCgVsb2FkNRgHIAEoDRIOCgZsb2FkMTUYCCABKA0SGAoLdXNlcl9zdHJpbmcYCSABKAlIAogBAUISChBfZGlza2ZyZWUyX2J5dGVzQhIKEF9kaXNrZnJlZTNfYnl0ZXNCDgoMX3VzZXJfc3RyaW5nIp4DCglUZWxlbWV0cnkSDAoEdGltZRgBIAEoBxIzCg5kZXZpY2VfbWV0cmljcxgCIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljc0gAEj0KE2Vudmlyb25tZW50X21ldHJpY3MYAyABKAsyHi5tZXNodGFzdGljLkVudmlyb25tZW50TWV0cmljc0gAEjwKE2Fpcl9xdWFsaXR5X21ldHJpY3MYBCABKAsyHS5tZXNodGFzdGljLkFpclF1YWxpdHlNZXRyaWNzSAASMQoNcG93ZXJfbWV0cmljcxgFIAEoCzIYLm1lc2h0YXN0aWMuUG93ZXJNZXRyaWNzSAASLQoLbG9jYWxfc3RhdHMYBiABKAsyFi5tZXNodGFzdGljLkxvY2FsU3RhdHNIABIzCg5oZWFsdGhfbWV0cmljcxgHIAEoCzIZLm1lc2h0YXN0aWMuSGVhbHRoTWV0cmljc0gAEi8KDGhvc3RfbWV0cmljcxgIIAEoCzIXLm1lc2h0YXN0aWMuSG9zdE1ldHJpY3NIAEIJCgd2YXJpYW50Ij4KDU5hdTc4MDJDb25maWcSEgoKemVyb09mZnNldBgBIAEoBRIZChFjYWxpYnJhdGlvbkZhY3RvchgCIAEoAiqsBAoTVGVsZW1ldHJ5U2Vuc29yVHlwZRIQCgxTRU5TT1JfVU5TRVQQABIKCgZCTUUyODAQARIKCgZCTUU2ODAQAhILCgdNQ1A5ODA4EAMSCgoGSU5BMjYwEAQSCgoGSU5BMjE5EAUSCgoGQk1QMjgwEAYSCQoFU0hUQzMQBxIJCgVMUFMyMhAIEgsKB1FNQzYzMTAQCRILCgdRTUk4NjU4EAoSDAoIUU1DNTg4M0wQCxIJCgVTSFQzMRAMEgwKCFBNU0EwMDNJEA0SCwoHSU5BMzIyMRAOEgoKBkJNUDA4NRAPEgwKCFJDV0w5NjIwEBASCQoFU0hUNFgQERIMCghWRU1MNzcwMBASEgwKCE1MWDkwNjMyEBMSCwoHT1BUMzAwMRAUEgwKCExUUjM5MFVWEBUSDgoKVFNMMjU5MTFGThAWEgkKBUFIVDEwEBcSEAoMREZST0JPVF9MQVJLEBgSCwoHTkFVNzgwMhAZEgoKBkJNUDNYWBAaEgwKCElDTTIwOTQ4EBsSDAoITUFYMTcwNDgQHBIRCg1DVVNUT01fU0VOU09SEB0SDAoITUFYMzAxMDIQHhIMCghNTFg5MDYxNBAfEgkKBVNDRDRYECASCwoHUkFEU0VOUxAhEgoKBklOQTIyNhAiEhAKDERGUk9CT1RfUkFJThAjEgoKBkRQUzMxMBAkEgwKCFJBSzEyMDM1ECUSDAoITUFYMTcyNjEQJhILCgdQQ1QyMDc1ECdCZAoTY29tLmdlZWtzdmlsbGUubWVzaEIPVGVsZW1ldHJ5UHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), Va = /* @__PURE__ */ C(Ba, 0), Ha = /* @__PURE__ */ C(Ba, 1), Ua = /* @__PURE__ */ C(Ba, 2), Wa = /* @__PURE__ */ C(Ba, 3), Ga = /* @__PURE__ */ C(Ba, 4), Ka = /* @__PURE__ */ C(Ba, 5), qa = /* @__PURE__ */ C(Ba, 6), Ja = /* @__PURE__ */ C(Ba, 7), Ya = /* @__PURE__ */ C(Ba, 8), Xa = /* @__PURE__ */ function(e) {
	return e[e.SENSOR_UNSET = 0] = "SENSOR_UNSET", e[e.BME280 = 1] = "BME280", e[e.BME680 = 2] = "BME680", e[e.MCP9808 = 3] = "MCP9808", e[e.INA260 = 4] = "INA260", e[e.INA219 = 5] = "INA219", e[e.BMP280 = 6] = "BMP280", e[e.SHTC3 = 7] = "SHTC3", e[e.LPS22 = 8] = "LPS22", e[e.QMC6310 = 9] = "QMC6310", e[e.QMI8658 = 10] = "QMI8658", e[e.QMC5883L = 11] = "QMC5883L", e[e.SHT31 = 12] = "SHT31", e[e.PMSA003I = 13] = "PMSA003I", e[e.INA3221 = 14] = "INA3221", e[e.BMP085 = 15] = "BMP085", e[e.RCWL9620 = 16] = "RCWL9620", e[e.SHT4X = 17] = "SHT4X", e[e.VEML7700 = 18] = "VEML7700", e[e.MLX90632 = 19] = "MLX90632", e[e.OPT3001 = 20] = "OPT3001", e[e.LTR390UV = 21] = "LTR390UV", e[e.TSL25911FN = 22] = "TSL25911FN", e[e.AHT10 = 23] = "AHT10", e[e.DFROBOT_LARK = 24] = "DFROBOT_LARK", e[e.NAU7802 = 25] = "NAU7802", e[e.BMP3XX = 26] = "BMP3XX", e[e.ICM20948 = 27] = "ICM20948", e[e.MAX17048 = 28] = "MAX17048", e[e.CUSTOM_SENSOR = 29] = "CUSTOM_SENSOR", e[e.MAX30102 = 30] = "MAX30102", e[e.MLX90614 = 31] = "MLX90614", e[e.SCD4X = 32] = "SCD4X", e[e.RADSENS = 33] = "RADSENS", e[e.INA226 = 34] = "INA226", e[e.DFROBOT_RAIN = 35] = "DFROBOT_RAIN", e[e.DPS310 = 36] = "DPS310", e[e.RAK12035 = 37] = "RAK12035", e[e.MAX17261 = 38] = "MAX17261", e[e.PCT2075 = 39] = "PCT2075", e;
}({}), Za = /* @__PURE__ */ b(Ba, 0), D = m({
	XModemSchema: () => $a,
	XModem_Control: () => eo,
	XModem_ControlSchema: () => to,
	file_xmodem: () => Qa
}), Qa = /* @__PURE__ */ S("Cgx4bW9kZW0ucHJvdG8SCm1lc2h0YXN0aWMitgEKBlhNb2RlbRIrCgdjb250cm9sGAEgASgOMhoubWVzaHRhc3RpYy5YTW9kZW0uQ29udHJvbBILCgNzZXEYAiABKA0SDQoFY3JjMTYYAyABKA0SDgoGYnVmZmVyGAQgASgMIlMKB0NvbnRyb2wSBwoDTlVMEAASBwoDU09IEAESBwoDU1RYEAISBwoDRU9UEAQSBwoDQUNLEAYSBwoDTkFLEBUSBwoDQ0FOEBgSCQoFQ1RSTFoQGkJhChNjb20uZ2Vla3N2aWxsZS5tZXNoQgxYbW9kZW1Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), $a = /* @__PURE__ */ C(Qa, 0), eo = /* @__PURE__ */ function(e) {
	return e[e.NUL = 0] = "NUL", e[e.SOH = 1] = "SOH", e[e.STX = 2] = "STX", e[e.EOT = 4] = "EOT", e[e.ACK = 6] = "ACK", e[e.NAK = 21] = "NAK", e[e.CAN = 24] = "CAN", e[e.CTRLZ = 26] = "CTRLZ", e;
}({}), to = /* @__PURE__ */ b(Qa, 0, 0), O = m({
	ChunkedPayloadResponseSchema: () => Go,
	ChunkedPayloadSchema: () => Uo,
	ClientNotificationSchema: () => ko,
	CompressedSchema: () => Lo,
	Constants: () => Jo,
	ConstantsSchema: () => Yo,
	CriticalErrorCode: () => Xo,
	CriticalErrorCodeSchema: () => Zo,
	DataSchema: () => po,
	DeviceMetadataSchema: () => Bo,
	DuplicatedPublicKeySchema: () => No,
	ExcludedModules: () => Qo,
	ExcludedModulesSchema: () => $o,
	FileInfoSchema: () => Fo,
	FromRadioSchema: () => Oo,
	HardwareModel: () => Ko,
	HardwareModelSchema: () => qo,
	HeartbeatSchema: () => Vo,
	KeyVerificationFinalSchema: () => Mo,
	KeyVerificationNumberInformSchema: () => Ao,
	KeyVerificationNumberRequestSchema: () => jo,
	KeyVerificationSchema: () => mo,
	LogRecordSchema: () => wo,
	LogRecord_Level: () => To,
	LogRecord_LevelSchema: () => Eo,
	LowEntropyKeySchema: () => Po,
	MeshPacketSchema: () => _o,
	MeshPacket_Delayed: () => bo,
	MeshPacket_DelayedSchema: () => xo,
	MeshPacket_Priority: () => vo,
	MeshPacket_PrioritySchema: () => yo,
	MqttClientProxyMessageSchema: () => go,
	MyNodeInfoSchema: () => Co,
	NeighborInfoSchema: () => Ro,
	NeighborSchema: () => zo,
	NodeInfoSchema: () => So,
	NodeRemoteHardwarePinSchema: () => Ho,
	PositionSchema: () => no,
	Position_AltSource: () => ao,
	Position_AltSourceSchema: () => oo,
	Position_LocSource: () => ro,
	Position_LocSourceSchema: () => io,
	QueueStatusSchema: () => Do,
	RouteDiscoverySchema: () => co,
	RoutingSchema: () => lo,
	Routing_Error: () => uo,
	Routing_ErrorSchema: () => fo,
	ToRadioSchema: () => Io,
	UserSchema: () => so,
	WaypointSchema: () => ho,
	file_mesh: () => k,
	resend_chunksSchema: () => Wo
}), k = /* @__PURE__ */ S("CgptZXNoLnByb3RvEgptZXNodGFzdGljIocHCghQb3NpdGlvbhIXCgpsYXRpdHVkZV9pGAEgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAiABKA9IAYgBARIVCghhbHRpdHVkZRgDIAEoBUgCiAEBEgwKBHRpbWUYBCABKAcSNwoPbG9jYXRpb25fc291cmNlGAUgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5Mb2NTb3VyY2USNwoPYWx0aXR1ZGVfc291cmNlGAYgASgOMh4ubWVzaHRhc3RpYy5Qb3NpdGlvbi5BbHRTb3VyY2USEQoJdGltZXN0YW1wGAcgASgHEh8KF3RpbWVzdGFtcF9taWxsaXNfYWRqdXN0GAggASgFEhkKDGFsdGl0dWRlX2hhZRgJIAEoEUgDiAEBEigKG2FsdGl0dWRlX2dlb2lkYWxfc2VwYXJhdGlvbhgKIAEoEUgEiAEBEgwKBFBET1AYCyABKA0SDAoESERPUBgMIAEoDRIMCgRWRE9QGA0gASgNEhQKDGdwc19hY2N1cmFjeRgOIAEoDRIZCgxncm91bmRfc3BlZWQYDyABKA1IBYgBARIZCgxncm91bmRfdHJhY2sYECABKA1IBogBARITCgtmaXhfcXVhbGl0eRgRIAEoDRIQCghmaXhfdHlwZRgSIAEoDRIUCgxzYXRzX2luX3ZpZXcYEyABKA0SEQoJc2Vuc29yX2lkGBQgASgNEhMKC25leHRfdXBkYXRlGBUgASgNEhIKCnNlcV9udW1iZXIYFiABKA0SFgoOcHJlY2lzaW9uX2JpdHMYFyABKA0iTgoJTG9jU291cmNlEg0KCUxPQ19VTlNFVBAAEg4KCkxPQ19NQU5VQUwQARIQCgxMT0NfSU5URVJOQUwQAhIQCgxMT0NfRVhURVJOQUwQAyJiCglBbHRTb3VyY2USDQoJQUxUX1VOU0VUEAASDgoKQUxUX01BTlVBTBABEhAKDEFMVF9JTlRFUk5BTBACEhAKDEFMVF9FWFRFUk5BTBADEhIKDkFMVF9CQVJPTUVUUklDEARCDQoLX2xhdGl0dWRlX2lCDgoMX2xvbmdpdHVkZV9pQgsKCV9hbHRpdHVkZUIPCg1fYWx0aXR1ZGVfaGFlQh4KHF9hbHRpdHVkZV9nZW9pZGFsX3NlcGFyYXRpb25CDwoNX2dyb3VuZF9zcGVlZEIPCg1fZ3JvdW5kX3RyYWNrIooCCgRVc2VyEgoKAmlkGAEgASgJEhEKCWxvbmdfbmFtZRgCIAEoCRISCgpzaG9ydF9uYW1lGAMgASgJEhMKB21hY2FkZHIYBCABKAxCAhgBEisKCGh3X21vZGVsGAUgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhMKC2lzX2xpY2Vuc2VkGAYgASgIEjIKBHJvbGUYByABKA4yJC5tZXNodGFzdGljLkNvbmZpZy5EZXZpY2VDb25maWcuUm9sZRISCgpwdWJsaWNfa2V5GAggASgMEhwKD2lzX3VubWVzc2FnYWJsZRgJIAEoCEgAiAEBQhIKEF9pc191bm1lc3NhZ2FibGUiWgoOUm91dGVEaXNjb3ZlcnkSDQoFcm91dGUYASADKAcSEwoLc25yX3Rvd2FyZHMYAiADKAUSEgoKcm91dGVfYmFjaxgDIAMoBxIQCghzbnJfYmFjaxgEIAMoBSLiAwoHUm91dGluZxIzCg1yb3V0ZV9yZXF1ZXN0GAEgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKC3JvdXRlX3JlcGx5GAIgASgLMhoubWVzaHRhc3RpYy5Sb3V0ZURpc2NvdmVyeUgAEjEKDGVycm9yX3JlYXNvbhgDIAEoDjIZLm1lc2h0YXN0aWMuUm91dGluZy5FcnJvckgAIrACCgVFcnJvchIICgROT05FEAASDAoITk9fUk9VVEUQARILCgdHT1RfTkFLEAISCwoHVElNRU9VVBADEhAKDE5PX0lOVEVSRkFDRRAEEhIKDk1BWF9SRVRSQU5TTUlUEAUSDgoKTk9fQ0hBTk5FTBAGEg0KCVRPT19MQVJHRRAHEg8KC05PX1JFU1BPTlNFEAgSFAoQRFVUWV9DWUNMRV9MSU1JVBAJEg8KC0JBRF9SRVFVRVNUECASEgoOTk9UX0FVVEhPUklaRUQQIRIOCgpQS0lfRkFJTEVEECISFgoSUEtJX1VOS05PV05fUFVCS0VZECMSGQoVQURNSU5fQkFEX1NFU1NJT05fS0VZECQSIQodQURNSU5fUFVCTElDX0tFWV9VTkFVVEhPUklaRUQQJUIJCgd2YXJpYW50IssBCgREYXRhEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDwoHcGF5bG9hZBgCIAEoDBIVCg13YW50X3Jlc3BvbnNlGAMgASgIEgwKBGRlc3QYBCABKAcSDgoGc291cmNlGAUgASgHEhIKCnJlcXVlc3RfaWQYBiABKAcSEAoIcmVwbHlfaWQYByABKAcSDQoFZW1vamkYCCABKAcSFQoIYml0ZmllbGQYCSABKA1IAIgBAUILCglfYml0ZmllbGQiPgoPS2V5VmVyaWZpY2F0aW9uEg0KBW5vbmNlGAEgASgEEg0KBWhhc2gxGAIgASgMEg0KBWhhc2gyGAMgASgMIrwBCghXYXlwb2ludBIKCgJpZBgBIAEoDRIXCgpsYXRpdHVkZV9pGAIgASgPSACIAQESGAoLbG9uZ2l0dWRlX2kYAyABKA9IAYgBARIOCgZleHBpcmUYBCABKA0SEQoJbG9ja2VkX3RvGAUgASgNEgwKBG5hbWUYBiABKAkSEwoLZGVzY3JpcHRpb24YByABKAkSDAoEaWNvbhgIIAEoB0INCgtfbGF0aXR1ZGVfaUIOCgxfbG9uZ2l0dWRlX2kibAoWTXF0dENsaWVudFByb3h5TWVzc2FnZRINCgV0b3BpYxgBIAEoCRIOCgRkYXRhGAIgASgMSAASDgoEdGV4dBgDIAEoCUgAEhAKCHJldGFpbmVkGAQgASgIQhEKD3BheWxvYWRfdmFyaWFudCKbBQoKTWVzaFBhY2tldBIMCgRmcm9tGAEgASgHEgoKAnRvGAIgASgHEg8KB2NoYW5uZWwYAyABKA0SIwoHZGVjb2RlZBgEIAEoCzIQLm1lc2h0YXN0aWMuRGF0YUgAEhMKCWVuY3J5cHRlZBgFIAEoDEgAEgoKAmlkGAYgASgHEg8KB3J4X3RpbWUYByABKAcSDgoGcnhfc25yGAggASgCEhEKCWhvcF9saW1pdBgJIAEoDRIQCgh3YW50X2FjaxgKIAEoCBIxCghwcmlvcml0eRgLIAEoDjIfLm1lc2h0YXN0aWMuTWVzaFBhY2tldC5Qcmlvcml0eRIPCgdyeF9yc3NpGAwgASgFEjMKB2RlbGF5ZWQYDSABKA4yHi5tZXNodGFzdGljLk1lc2hQYWNrZXQuRGVsYXllZEICGAESEAoIdmlhX21xdHQYDiABKAgSEQoJaG9wX3N0YXJ0GA8gASgNEhIKCnB1YmxpY19rZXkYECABKAwSFQoNcGtpX2VuY3J5cHRlZBgRIAEoCBIQCghuZXh0X2hvcBgSIAEoDRISCgpyZWxheV9ub2RlGBMgASgNEhAKCHR4X2FmdGVyGBQgASgNIn4KCFByaW9yaXR5EgkKBVVOU0VUEAASBwoDTUlOEAESDgoKQkFDS0dST1VORBAKEgsKB0RFRkFVTFQQQBIMCghSRUxJQUJMRRBGEgwKCFJFU1BPTlNFEFASCAoESElHSBBkEgkKBUFMRVJUEG4SBwoDQUNLEHgSBwoDTUFYEH8iQgoHRGVsYXllZBIMCghOT19ERUxBWRAAEhUKEURFTEFZRURfQlJPQURDQVNUEAESEgoOREVMQVlFRF9ESVJFQ1QQAkIRCg9wYXlsb2FkX3ZhcmlhbnQixwIKCE5vZGVJbmZvEgsKA251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEiYKCHBvc2l0aW9uGAMgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbhILCgNzbnIYBCABKAISEgoKbGFzdF9oZWFyZBgFIAEoBxIxCg5kZXZpY2VfbWV0cmljcxgGIAEoCzIZLm1lc2h0YXN0aWMuRGV2aWNlTWV0cmljcxIPCgdjaGFubmVsGAcgASgNEhAKCHZpYV9tcXR0GAggASgIEhYKCWhvcHNfYXdheRgJIAEoDUgAiAEBEhMKC2lzX2Zhdm9yaXRlGAogASgIEhIKCmlzX2lnbm9yZWQYCyABKAgSIAoYaXNfa2V5X21hbnVhbGx5X3ZlcmlmaWVkGAwgASgIQgwKCl9ob3BzX2F3YXkidAoKTXlOb2RlSW5mbxITCgtteV9ub2RlX251bRgBIAEoDRIUCgxyZWJvb3RfY291bnQYCCABKA0SFwoPbWluX2FwcF92ZXJzaW9uGAsgASgNEhEKCWRldmljZV9pZBgMIAEoDBIPCgdwaW9fZW52GA0gASgJIsABCglMb2dSZWNvcmQSDwoHbWVzc2FnZRgBIAEoCRIMCgR0aW1lGAIgASgHEg4KBnNvdXJjZRgDIAEoCRIqCgVsZXZlbBgEIAEoDjIbLm1lc2h0YXN0aWMuTG9nUmVjb3JkLkxldmVsIlgKBUxldmVsEgkKBVVOU0VUEAASDAoIQ1JJVElDQUwQMhIJCgVFUlJPUhAoEgsKB1dBUk5JTkcQHhIICgRJTkZPEBQSCQoFREVCVUcQChIJCgVUUkFDRRAFIlAKC1F1ZXVlU3RhdHVzEgsKA3JlcxgBIAEoBRIMCgRmcmVlGAIgASgNEg4KBm1heGxlbhgDIAEoDRIWCg5tZXNoX3BhY2tldF9pZBgEIAEoDSL5BQoJRnJvbVJhZGlvEgoKAmlkGAEgASgNEigKBnBhY2tldBgCIAEoCzIWLm1lc2h0YXN0aWMuTWVzaFBhY2tldEgAEikKB215X2luZm8YAyABKAsyFi5tZXNodGFzdGljLk15Tm9kZUluZm9IABIpCglub2RlX2luZm8YBCABKAsyFC5tZXNodGFzdGljLk5vZGVJbmZvSAASJAoGY29uZmlnGAUgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABIrCgpsb2dfcmVjb3JkGAYgASgLMhUubWVzaHRhc3RpYy5Mb2dSZWNvcmRIABIcChJjb25maWdfY29tcGxldGVfaWQYByABKA1IABISCghyZWJvb3RlZBgIIAEoCEgAEjAKDG1vZHVsZUNvbmZpZxgJIAEoCzIYLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnSAASJgoHY2hhbm5lbBgKIAEoCzITLm1lc2h0YXN0aWMuQ2hhbm5lbEgAEi4KC3F1ZXVlU3RhdHVzGAsgASgLMhcubWVzaHRhc3RpYy5RdWV1ZVN0YXR1c0gAEioKDHhtb2RlbVBhY2tldBgMIAEoCzISLm1lc2h0YXN0aWMuWE1vZGVtSAASLgoIbWV0YWRhdGEYDSABKAsyGi5tZXNodGFzdGljLkRldmljZU1ldGFkYXRhSAASRAoWbXF0dENsaWVudFByb3h5TWVzc2FnZRgOIAEoCzIiLm1lc2h0YXN0aWMuTXF0dENsaWVudFByb3h5TWVzc2FnZUgAEigKCGZpbGVJbmZvGA8gASgLMhQubWVzaHRhc3RpYy5GaWxlSW5mb0gAEjwKEmNsaWVudE5vdGlmaWNhdGlvbhgQIAEoCzIeLm1lc2h0YXN0aWMuQ2xpZW50Tm90aWZpY2F0aW9uSAASNAoOZGV2aWNldWlDb25maWcYESABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSABCEQoPcGF5bG9hZF92YXJpYW50IvoDChJDbGllbnROb3RpZmljYXRpb24SFQoIcmVwbHlfaWQYASABKA1IAYgBARIMCgR0aW1lGAIgASgHEioKBWxldmVsGAMgASgOMhsubWVzaHRhc3RpYy5Mb2dSZWNvcmQuTGV2ZWwSDwoHbWVzc2FnZRgEIAEoCRJRCh5rZXlfdmVyaWZpY2F0aW9uX251bWJlcl9pbmZvcm0YCyABKAsyJy5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlckluZm9ybUgAElMKH2tleV92ZXJpZmljYXRpb25fbnVtYmVyX3JlcXVlc3QYDCABKAsyKC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbk51bWJlclJlcXVlc3RIABJCChZrZXlfdmVyaWZpY2F0aW9uX2ZpbmFsGA0gASgLMiAubWVzaHRhc3RpYy5LZXlWZXJpZmljYXRpb25GaW5hbEgAEkAKFWR1cGxpY2F0ZWRfcHVibGljX2tleRgOIAEoCzIfLm1lc2h0YXN0aWMuRHVwbGljYXRlZFB1YmxpY0tleUgAEjQKD2xvd19lbnRyb3B5X2tleRgPIAEoCzIZLm1lc2h0YXN0aWMuTG93RW50cm9weUtleUgAQhEKD3BheWxvYWRfdmFyaWFudEILCglfcmVwbHlfaWQiXgobS2V5VmVyaWZpY2F0aW9uTnVtYmVySW5mb3JtEg0KBW5vbmNlGAEgASgEEhcKD3JlbW90ZV9sb25nbmFtZRgCIAEoCRIXCg9zZWN1cml0eV9udW1iZXIYAyABKA0iRgocS2V5VmVyaWZpY2F0aW9uTnVtYmVyUmVxdWVzdBINCgVub25jZRgBIAEoBBIXCg9yZW1vdGVfbG9uZ25hbWUYAiABKAkicQoUS2V5VmVyaWZpY2F0aW9uRmluYWwSDQoFbm9uY2UYASABKAQSFwoPcmVtb3RlX2xvbmduYW1lGAIgASgJEhAKCGlzU2VuZGVyGAMgASgIEh8KF3ZlcmlmaWNhdGlvbl9jaGFyYWN0ZXJzGAQgASgJIhUKE0R1cGxpY2F0ZWRQdWJsaWNLZXkiDwoNTG93RW50cm9weUtleSIxCghGaWxlSW5mbxIRCglmaWxlX25hbWUYASABKAkSEgoKc2l6ZV9ieXRlcxgCIAEoDSKUAgoHVG9SYWRpbxIoCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXRIABIYCg53YW50X2NvbmZpZ19pZBgDIAEoDUgAEhQKCmRpc2Nvbm5lY3QYBCABKAhIABIqCgx4bW9kZW1QYWNrZXQYBSABKAsyEi5tZXNodGFzdGljLlhNb2RlbUgAEkQKFm1xdHRDbGllbnRQcm94eU1lc3NhZ2UYBiABKAsyIi5tZXNodGFzdGljLk1xdHRDbGllbnRQcm94eU1lc3NhZ2VIABIqCgloZWFydGJlYXQYByABKAsyFS5tZXNodGFzdGljLkhlYXJ0YmVhdEgAQhEKD3BheWxvYWRfdmFyaWFudCJACgpDb21wcmVzc2VkEiQKB3BvcnRudW0YASABKA4yEy5tZXNodGFzdGljLlBvcnROdW0SDAoEZGF0YRgCIAEoDCKHAQoMTmVpZ2hib3JJbmZvEg8KB25vZGVfaWQYASABKA0SFwoPbGFzdF9zZW50X2J5X2lkGAIgASgNEiQKHG5vZGVfYnJvYWRjYXN0X2ludGVydmFsX3NlY3MYAyABKA0SJwoJbmVpZ2hib3JzGAQgAygLMhQubWVzaHRhc3RpYy5OZWlnaGJvciJkCghOZWlnaGJvchIPCgdub2RlX2lkGAEgASgNEgsKA3NuchgCIAEoAhIUCgxsYXN0X3J4X3RpbWUYAyABKAcSJAocbm9kZV9icm9hZGNhc3RfaW50ZXJ2YWxfc2VjcxgEIAEoDSLXAgoORGV2aWNlTWV0YWRhdGESGAoQZmlybXdhcmVfdmVyc2lvbhgBIAEoCRIcChRkZXZpY2Vfc3RhdGVfdmVyc2lvbhgCIAEoDRITCgtjYW5TaHV0ZG93bhgDIAEoCBIPCgdoYXNXaWZpGAQgASgIEhQKDGhhc0JsdWV0b290aBgFIAEoCBITCgtoYXNFdGhlcm5ldBgGIAEoCBIyCgRyb2xlGAcgASgOMiQubWVzaHRhc3RpYy5Db25maWcuRGV2aWNlQ29uZmlnLlJvbGUSFgoOcG9zaXRpb25fZmxhZ3MYCCABKA0SKwoIaHdfbW9kZWwYCSABKA4yGS5tZXNodGFzdGljLkhhcmR3YXJlTW9kZWwSGQoRaGFzUmVtb3RlSGFyZHdhcmUYCiABKAgSDgoGaGFzUEtDGAsgASgIEhgKEGV4Y2x1ZGVkX21vZHVsZXMYDCABKA0iCwoJSGVhcnRiZWF0IlUKFU5vZGVSZW1vdGVIYXJkd2FyZVBpbhIQCghub2RlX251bRgBIAEoDRIqCgNwaW4YAiABKAsyHS5tZXNodGFzdGljLlJlbW90ZUhhcmR3YXJlUGluImUKDkNodW5rZWRQYXlsb2FkEhIKCnBheWxvYWRfaWQYASABKA0SEwoLY2h1bmtfY291bnQYAiABKA0SEwoLY2h1bmtfaW5kZXgYAyABKA0SFQoNcGF5bG9hZF9jaHVuaxgEIAEoDCIfCg1yZXNlbmRfY2h1bmtzEg4KBmNodW5rcxgBIAMoDSKqAQoWQ2h1bmtlZFBheWxvYWRSZXNwb25zZRISCgpwYXlsb2FkX2lkGAEgASgNEhoKEHJlcXVlc3RfdHJhbnNmZXIYAiABKAhIABIZCg9hY2NlcHRfdHJhbnNmZXIYAyABKAhIABIyCg1yZXNlbmRfY2h1bmtzGAQgASgLMhkubWVzaHRhc3RpYy5yZXNlbmRfY2h1bmtzSABCEQoPcGF5bG9hZF92YXJpYW50KvcPCg1IYXJkd2FyZU1vZGVsEgkKBVVOU0VUEAASDAoIVExPUkFfVjIQARIMCghUTE9SQV9WMRACEhIKDlRMT1JBX1YyXzFfMVA2EAMSCQoFVEJFQU0QBBIPCgtIRUxURUNfVjJfMBAFEg4KClRCRUFNX1YwUDcQBhIKCgZUX0VDSE8QBxIQCgxUTE9SQV9WMV8xUDMQCBILCgdSQUs0NjMxEAkSDwoLSEVMVEVDX1YyXzEQChINCglIRUxURUNfVjEQCxIYChRMSUxZR09fVEJFQU1fUzNfQ09SRRAMEgwKCFJBSzExMjAwEA0SCwoHTkFOT19HMRAOEhIKDlRMT1JBX1YyXzFfMVA4EA8SDwoLVExPUkFfVDNfUzMQEBIUChBOQU5PX0cxX0VYUExPUkVSEBESEQoNTkFOT19HMl9VTFRSQRASEg0KCUxPUkFfVFlQRRATEgsKB1dJUEhPTkUQFBIOCgpXSU9fV00xMTEwEBUSCwoHUkFLMjU2MBAWEhMKD0hFTFRFQ19IUlVfMzYwMRAXEhoKFkhFTFRFQ19XSVJFTEVTU19CUklER0UQGBIOCgpTVEFUSU9OX0cxEBkSDAoIUkFLMTEzMTAQGhIUChBTRU5TRUxPUkFfUlAyMDQwEBsSEAoMU0VOU0VMT1JBX1MzEBwSDQoJQ0FOQVJZT05FEB0SDwoLUlAyMDQwX0xPUkEQHhIOCgpTVEFUSU9OX0cyEB8SEQoNTE9SQV9SRUxBWV9WMRAgEg4KCk5SRjUyODQwREsQIRIHCgNQUFIQIhIPCgtHRU5JRUJMT0NLUxAjEhEKDU5SRjUyX1VOS05PV04QJBINCglQT1JURFVJTk8QJRIPCgtBTkRST0lEX1NJTRAmEgoKBkRJWV9WMRAnEhUKEU5SRjUyODQwX1BDQTEwMDU5ECgSCgoGRFJfREVWECkSCwoHTTVTVEFDSxAqEg0KCUhFTFRFQ19WMxArEhEKDUhFTFRFQ19XU0xfVjMQLBITCg9CRVRBRlBWXzI0MDBfVFgQLRIXChNCRVRBRlBWXzkwMF9OQU5PX1RYEC4SDAoIUlBJX1BJQ08QLxIbChdIRUxURUNfV0lSRUxFU1NfVFJBQ0tFUhAwEhkKFUhFTFRFQ19XSVJFTEVTU19QQVBFUhAxEgoKBlRfREVDSxAyEg4KClRfV0FUQ0hfUzMQMxIRCg1QSUNPTVBVVEVSX1MzEDQSDwoLSEVMVEVDX0hUNjIQNRISCg5FQllURV9FU1AzMl9TMxA2EhEKDUVTUDMyX1MzX1BJQ08QNxINCglDSEFUVEVSXzIQOBIeChpIRUxURUNfV0lSRUxFU1NfUEFQRVJfVjFfMBA5EiAKHEhFTFRFQ19XSVJFTEVTU19UUkFDS0VSX1YxXzAQOhILCgdVTlBIT05FEDsSDAoIVERfTE9SQUMQPBITCg9DREVCWVRFX0VPUkFfUzMQPRIPCgtUV0NfTUVTSF9WNBA+EhYKEk5SRjUyX1BST01JQ1JPX0RJWRA/Eh8KG1JBRElPTUFTVEVSXzkwMF9CQU5ESVRfTkFOTxBAEhwKGEhFTFRFQ19DQVBTVUxFX1NFTlNPUl9WMxBBEh0KGUhFTFRFQ19WSVNJT05fTUFTVEVSX1QxOTAQQhIdChlIRUxURUNfVklTSU9OX01BU1RFUl9FMjEzEEMSHQoZSEVMVEVDX1ZJU0lPTl9NQVNURVJfRTI5MBBEEhkKFUhFTFRFQ19NRVNIX05PREVfVDExNBBFEhYKElNFTlNFQ0FQX0lORElDQVRPUhBGEhMKD1RSQUNLRVJfVDEwMDBfRRBHEgsKB1JBSzMxNzIQSBIKCgZXSU9fRTUQSRIaChZSQURJT01BU1RFUl85MDBfQkFORElUEEoSEwoPTUUyNUxTMDFfNFkxMFREEEsSGAoUUlAyMDQwX0ZFQVRIRVJfUkZNOTUQTBIVChFNNVNUQUNLX0NPUkVCQVNJQxBNEhEKDU01U1RBQ0tfQ09SRTIQThINCglSUElfUElDTzIQTxISCg5NNVNUQUNLX0NPUkVTMxBQEhEKDVNFRUVEX1hJQU9fUzMQURILCgdNUzI0U0YxEFISDAoIVExPUkFfQzYQUxIPCgtXSVNNRVNIX1RBUBBUEg0KCVJPVVRBU1RJQxBVEgwKCE1FU0hfVEFCEFYSDAoITUVTSExJTksQVxISCg5YSUFPX05SRjUyX0tJVBBYEhAKDFRISU5LTk9ERV9NMRBZEhAKDFRISU5LTk9ERV9NMhBaEg8KC1RfRVRIX0VMSVRFEFsSFQoRSEVMVEVDX1NFTlNPUl9IVUIQXBIaChZSRVNFUlZFRF9GUklFRF9DSElDS0VOEF0SFgoSSEVMVEVDX01FU0hfUE9DS0VUEF4SFAoQU0VFRURfU09MQVJfTk9ERRBfEhgKFE5PTUFEU1RBUl9NRVRFT1JfUFJPEGASDQoJQ1JPV1BBTkVMEGESCwoHTElOS18zMhBiEhgKFFNFRUVEX1dJT19UUkFDS0VSX0wxEGMSHQoZU0VFRURfV0lPX1RSQUNLRVJfTDFfRUlOSxBkEhQKEFFXQU5UWl9USU5ZX0FSTVMQZRIOCgpUX0RFQ0tfUFJPEGYSEAoMVF9MT1JBX1BBR0VSEGcSHQoZR0FUNTYyX01FU0hfVFJJQUxfVFJBQ0tFUhBoEg8KClBSSVZBVEVfSFcQ/wEqLAoJQ29uc3RhbnRzEggKBFpFUk8QABIVChBEQVRBX1BBWUxPQURfTEVOEOkBKrQCChFDcml0aWNhbEVycm9yQ29kZRIICgROT05FEAASDwoLVFhfV0FUQ0hET0cQARIUChBTTEVFUF9FTlRFUl9XQUlUEAISDAoITk9fUkFESU8QAxIPCgtVTlNQRUNJRklFRBAEEhUKEVVCTE9YX1VOSVRfRkFJTEVEEAUSDQoJTk9fQVhQMTkyEAYSGQoVSU5WQUxJRF9SQURJT19TRVRUSU5HEAcSEwoPVFJBTlNNSVRfRkFJTEVEEAgSDAoIQlJPV05PVVQQCRISCg5TWDEyNjJfRkFJTFVSRRAKEhEKDVJBRElPX1NQSV9CVUcQCxIgChxGTEFTSF9DT1JSVVBUSU9OX1JFQ09WRVJBQkxFEAwSIgoeRkxBU0hfQ09SUlVQVElPTl9VTlJFQ09WRVJBQkxFEA0qgAMKD0V4Y2x1ZGVkTW9kdWxlcxIRCg1FWENMVURFRF9OT05FEAASDwoLTVFUVF9DT05GSUcQARIRCg1TRVJJQUxfQ09ORklHEAISEwoPRVhUTk9USUZfQ09ORklHEAQSFwoTU1RPUkVGT1JXQVJEX0NPTkZJRxAIEhQKEFJBTkdFVEVTVF9DT05GSUcQEBIUChBURUxFTUVUUllfQ09ORklHECASFAoQQ0FOTkVETVNHX0NPTkZJRxBAEhEKDEFVRElPX0NPTkZJRxCAARIaChVSRU1PVEVIQVJEV0FSRV9DT05GSUcQgAISGAoTTkVJR0hCT1JJTkZPX0NPTkZJRxCABBIbChZBTUJJRU5UTElHSFRJTkdfQ09ORklHEIAIEhsKFkRFVEVDVElPTlNFTlNPUl9DT05GSUcQgBASFgoRUEFYQ09VTlRFUl9DT05GSUcQgCASFQoQQkxVRVRPT1RIX0NPTkZJRxCAQBIUCg5ORVRXT1JLX0NPTkZJRxCAgAFCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTWVzaFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	ii,
	w,
	T,
	Ia,
	Ba,
	Qa,
	ui
]), no = /* @__PURE__ */ C(k, 0), ro = /* @__PURE__ */ function(e) {
	return e[e.LOC_UNSET = 0] = "LOC_UNSET", e[e.LOC_MANUAL = 1] = "LOC_MANUAL", e[e.LOC_INTERNAL = 2] = "LOC_INTERNAL", e[e.LOC_EXTERNAL = 3] = "LOC_EXTERNAL", e;
}({}), io = /* @__PURE__ */ b(k, 0, 0), ao = /* @__PURE__ */ function(e) {
	return e[e.ALT_UNSET = 0] = "ALT_UNSET", e[e.ALT_MANUAL = 1] = "ALT_MANUAL", e[e.ALT_INTERNAL = 2] = "ALT_INTERNAL", e[e.ALT_EXTERNAL = 3] = "ALT_EXTERNAL", e[e.ALT_BAROMETRIC = 4] = "ALT_BAROMETRIC", e;
}({}), oo = /* @__PURE__ */ b(k, 0, 1), so = /* @__PURE__ */ C(k, 1), co = /* @__PURE__ */ C(k, 2), lo = /* @__PURE__ */ C(k, 3), uo = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.NO_ROUTE = 1] = "NO_ROUTE", e[e.GOT_NAK = 2] = "GOT_NAK", e[e.TIMEOUT = 3] = "TIMEOUT", e[e.NO_INTERFACE = 4] = "NO_INTERFACE", e[e.MAX_RETRANSMIT = 5] = "MAX_RETRANSMIT", e[e.NO_CHANNEL = 6] = "NO_CHANNEL", e[e.TOO_LARGE = 7] = "TOO_LARGE", e[e.NO_RESPONSE = 8] = "NO_RESPONSE", e[e.DUTY_CYCLE_LIMIT = 9] = "DUTY_CYCLE_LIMIT", e[e.BAD_REQUEST = 32] = "BAD_REQUEST", e[e.NOT_AUTHORIZED = 33] = "NOT_AUTHORIZED", e[e.PKI_FAILED = 34] = "PKI_FAILED", e[e.PKI_UNKNOWN_PUBKEY = 35] = "PKI_UNKNOWN_PUBKEY", e[e.ADMIN_BAD_SESSION_KEY = 36] = "ADMIN_BAD_SESSION_KEY", e[e.ADMIN_PUBLIC_KEY_UNAUTHORIZED = 37] = "ADMIN_PUBLIC_KEY_UNAUTHORIZED", e;
}({}), fo = /* @__PURE__ */ b(k, 3, 0), po = /* @__PURE__ */ C(k, 4), mo = /* @__PURE__ */ C(k, 5), ho = /* @__PURE__ */ C(k, 6), go = /* @__PURE__ */ C(k, 7), _o = /* @__PURE__ */ C(k, 8), vo = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.MIN = 1] = "MIN", e[e.BACKGROUND = 10] = "BACKGROUND", e[e.DEFAULT = 64] = "DEFAULT", e[e.RELIABLE = 70] = "RELIABLE", e[e.RESPONSE = 80] = "RESPONSE", e[e.HIGH = 100] = "HIGH", e[e.ALERT = 110] = "ALERT", e[e.ACK = 120] = "ACK", e[e.MAX = 127] = "MAX", e;
}({}), yo = /* @__PURE__ */ b(k, 8, 0), bo = /* @__PURE__ */ function(e) {
	return e[e.NO_DELAY = 0] = "NO_DELAY", e[e.DELAYED_BROADCAST = 1] = "DELAYED_BROADCAST", e[e.DELAYED_DIRECT = 2] = "DELAYED_DIRECT", e;
}({}), xo = /* @__PURE__ */ b(k, 8, 1), So = /* @__PURE__ */ C(k, 9), Co = /* @__PURE__ */ C(k, 10), wo = /* @__PURE__ */ C(k, 11), To = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.CRITICAL = 50] = "CRITICAL", e[e.ERROR = 40] = "ERROR", e[e.WARNING = 30] = "WARNING", e[e.INFO = 20] = "INFO", e[e.DEBUG = 10] = "DEBUG", e[e.TRACE = 5] = "TRACE", e;
}({}), Eo = /* @__PURE__ */ b(k, 11, 0), Do = /* @__PURE__ */ C(k, 12), Oo = /* @__PURE__ */ C(k, 13), ko = /* @__PURE__ */ C(k, 14), Ao = /* @__PURE__ */ C(k, 15), jo = /* @__PURE__ */ C(k, 16), Mo = /* @__PURE__ */ C(k, 17), No = /* @__PURE__ */ C(k, 18), Po = /* @__PURE__ */ C(k, 19), Fo = /* @__PURE__ */ C(k, 20), Io = /* @__PURE__ */ C(k, 21), Lo = /* @__PURE__ */ C(k, 22), Ro = /* @__PURE__ */ C(k, 23), zo = /* @__PURE__ */ C(k, 24), Bo = /* @__PURE__ */ C(k, 25), Vo = /* @__PURE__ */ C(k, 26), Ho = /* @__PURE__ */ C(k, 27), Uo = /* @__PURE__ */ C(k, 28), Wo = /* @__PURE__ */ C(k, 29), Go = /* @__PURE__ */ C(k, 30), Ko = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.TLORA_V2 = 1] = "TLORA_V2", e[e.TLORA_V1 = 2] = "TLORA_V1", e[e.TLORA_V2_1_1P6 = 3] = "TLORA_V2_1_1P6", e[e.TBEAM = 4] = "TBEAM", e[e.HELTEC_V2_0 = 5] = "HELTEC_V2_0", e[e.TBEAM_V0P7 = 6] = "TBEAM_V0P7", e[e.T_ECHO = 7] = "T_ECHO", e[e.TLORA_V1_1P3 = 8] = "TLORA_V1_1P3", e[e.RAK4631 = 9] = "RAK4631", e[e.HELTEC_V2_1 = 10] = "HELTEC_V2_1", e[e.HELTEC_V1 = 11] = "HELTEC_V1", e[e.LILYGO_TBEAM_S3_CORE = 12] = "LILYGO_TBEAM_S3_CORE", e[e.RAK11200 = 13] = "RAK11200", e[e.NANO_G1 = 14] = "NANO_G1", e[e.TLORA_V2_1_1P8 = 15] = "TLORA_V2_1_1P8", e[e.TLORA_T3_S3 = 16] = "TLORA_T3_S3", e[e.NANO_G1_EXPLORER = 17] = "NANO_G1_EXPLORER", e[e.NANO_G2_ULTRA = 18] = "NANO_G2_ULTRA", e[e.LORA_TYPE = 19] = "LORA_TYPE", e[e.WIPHONE = 20] = "WIPHONE", e[e.WIO_WM1110 = 21] = "WIO_WM1110", e[e.RAK2560 = 22] = "RAK2560", e[e.HELTEC_HRU_3601 = 23] = "HELTEC_HRU_3601", e[e.HELTEC_WIRELESS_BRIDGE = 24] = "HELTEC_WIRELESS_BRIDGE", e[e.STATION_G1 = 25] = "STATION_G1", e[e.RAK11310 = 26] = "RAK11310", e[e.SENSELORA_RP2040 = 27] = "SENSELORA_RP2040", e[e.SENSELORA_S3 = 28] = "SENSELORA_S3", e[e.CANARYONE = 29] = "CANARYONE", e[e.RP2040_LORA = 30] = "RP2040_LORA", e[e.STATION_G2 = 31] = "STATION_G2", e[e.LORA_RELAY_V1 = 32] = "LORA_RELAY_V1", e[e.NRF52840DK = 33] = "NRF52840DK", e[e.PPR = 34] = "PPR", e[e.GENIEBLOCKS = 35] = "GENIEBLOCKS", e[e.NRF52_UNKNOWN = 36] = "NRF52_UNKNOWN", e[e.PORTDUINO = 37] = "PORTDUINO", e[e.ANDROID_SIM = 38] = "ANDROID_SIM", e[e.DIY_V1 = 39] = "DIY_V1", e[e.NRF52840_PCA10059 = 40] = "NRF52840_PCA10059", e[e.DR_DEV = 41] = "DR_DEV", e[e.M5STACK = 42] = "M5STACK", e[e.HELTEC_V3 = 43] = "HELTEC_V3", e[e.HELTEC_WSL_V3 = 44] = "HELTEC_WSL_V3", e[e.BETAFPV_2400_TX = 45] = "BETAFPV_2400_TX", e[e.BETAFPV_900_NANO_TX = 46] = "BETAFPV_900_NANO_TX", e[e.RPI_PICO = 47] = "RPI_PICO", e[e.HELTEC_WIRELESS_TRACKER = 48] = "HELTEC_WIRELESS_TRACKER", e[e.HELTEC_WIRELESS_PAPER = 49] = "HELTEC_WIRELESS_PAPER", e[e.T_DECK = 50] = "T_DECK", e[e.T_WATCH_S3 = 51] = "T_WATCH_S3", e[e.PICOMPUTER_S3 = 52] = "PICOMPUTER_S3", e[e.HELTEC_HT62 = 53] = "HELTEC_HT62", e[e.EBYTE_ESP32_S3 = 54] = "EBYTE_ESP32_S3", e[e.ESP32_S3_PICO = 55] = "ESP32_S3_PICO", e[e.CHATTER_2 = 56] = "CHATTER_2", e[e.HELTEC_WIRELESS_PAPER_V1_0 = 57] = "HELTEC_WIRELESS_PAPER_V1_0", e[e.HELTEC_WIRELESS_TRACKER_V1_0 = 58] = "HELTEC_WIRELESS_TRACKER_V1_0", e[e.UNPHONE = 59] = "UNPHONE", e[e.TD_LORAC = 60] = "TD_LORAC", e[e.CDEBYTE_EORA_S3 = 61] = "CDEBYTE_EORA_S3", e[e.TWC_MESH_V4 = 62] = "TWC_MESH_V4", e[e.NRF52_PROMICRO_DIY = 63] = "NRF52_PROMICRO_DIY", e[e.RADIOMASTER_900_BANDIT_NANO = 64] = "RADIOMASTER_900_BANDIT_NANO", e[e.HELTEC_CAPSULE_SENSOR_V3 = 65] = "HELTEC_CAPSULE_SENSOR_V3", e[e.HELTEC_VISION_MASTER_T190 = 66] = "HELTEC_VISION_MASTER_T190", e[e.HELTEC_VISION_MASTER_E213 = 67] = "HELTEC_VISION_MASTER_E213", e[e.HELTEC_VISION_MASTER_E290 = 68] = "HELTEC_VISION_MASTER_E290", e[e.HELTEC_MESH_NODE_T114 = 69] = "HELTEC_MESH_NODE_T114", e[e.SENSECAP_INDICATOR = 70] = "SENSECAP_INDICATOR", e[e.TRACKER_T1000_E = 71] = "TRACKER_T1000_E", e[e.RAK3172 = 72] = "RAK3172", e[e.WIO_E5 = 73] = "WIO_E5", e[e.RADIOMASTER_900_BANDIT = 74] = "RADIOMASTER_900_BANDIT", e[e.ME25LS01_4Y10TD = 75] = "ME25LS01_4Y10TD", e[e.RP2040_FEATHER_RFM95 = 76] = "RP2040_FEATHER_RFM95", e[e.M5STACK_COREBASIC = 77] = "M5STACK_COREBASIC", e[e.M5STACK_CORE2 = 78] = "M5STACK_CORE2", e[e.RPI_PICO2 = 79] = "RPI_PICO2", e[e.M5STACK_CORES3 = 80] = "M5STACK_CORES3", e[e.SEEED_XIAO_S3 = 81] = "SEEED_XIAO_S3", e[e.MS24SF1 = 82] = "MS24SF1", e[e.TLORA_C6 = 83] = "TLORA_C6", e[e.WISMESH_TAP = 84] = "WISMESH_TAP", e[e.ROUTASTIC = 85] = "ROUTASTIC", e[e.MESH_TAB = 86] = "MESH_TAB", e[e.MESHLINK = 87] = "MESHLINK", e[e.XIAO_NRF52_KIT = 88] = "XIAO_NRF52_KIT", e[e.THINKNODE_M1 = 89] = "THINKNODE_M1", e[e.THINKNODE_M2 = 90] = "THINKNODE_M2", e[e.T_ETH_ELITE = 91] = "T_ETH_ELITE", e[e.HELTEC_SENSOR_HUB = 92] = "HELTEC_SENSOR_HUB", e[e.RESERVED_FRIED_CHICKEN = 93] = "RESERVED_FRIED_CHICKEN", e[e.HELTEC_MESH_POCKET = 94] = "HELTEC_MESH_POCKET", e[e.SEEED_SOLAR_NODE = 95] = "SEEED_SOLAR_NODE", e[e.NOMADSTAR_METEOR_PRO = 96] = "NOMADSTAR_METEOR_PRO", e[e.CROWPANEL = 97] = "CROWPANEL", e[e.LINK_32 = 98] = "LINK_32", e[e.SEEED_WIO_TRACKER_L1 = 99] = "SEEED_WIO_TRACKER_L1", e[e.SEEED_WIO_TRACKER_L1_EINK = 100] = "SEEED_WIO_TRACKER_L1_EINK", e[e.QWANTZ_TINY_ARMS = 101] = "QWANTZ_TINY_ARMS", e[e.T_DECK_PRO = 102] = "T_DECK_PRO", e[e.T_LORA_PAGER = 103] = "T_LORA_PAGER", e[e.GAT562_MESH_TRIAL_TRACKER = 104] = "GAT562_MESH_TRIAL_TRACKER", e[e.PRIVATE_HW = 255] = "PRIVATE_HW", e;
}({}), qo = /* @__PURE__ */ b(k, 0), Jo = /* @__PURE__ */ function(e) {
	return e[e.ZERO = 0] = "ZERO", e[e.DATA_PAYLOAD_LEN = 233] = "DATA_PAYLOAD_LEN", e;
}({}), Yo = /* @__PURE__ */ b(k, 1), Xo = /* @__PURE__ */ function(e) {
	return e[e.NONE = 0] = "NONE", e[e.TX_WATCHDOG = 1] = "TX_WATCHDOG", e[e.SLEEP_ENTER_WAIT = 2] = "SLEEP_ENTER_WAIT", e[e.NO_RADIO = 3] = "NO_RADIO", e[e.UNSPECIFIED = 4] = "UNSPECIFIED", e[e.UBLOX_UNIT_FAILED = 5] = "UBLOX_UNIT_FAILED", e[e.NO_AXP192 = 6] = "NO_AXP192", e[e.INVALID_RADIO_SETTING = 7] = "INVALID_RADIO_SETTING", e[e.TRANSMIT_FAILED = 8] = "TRANSMIT_FAILED", e[e.BROWNOUT = 9] = "BROWNOUT", e[e.SX1262_FAILURE = 10] = "SX1262_FAILURE", e[e.RADIO_SPI_BUG = 11] = "RADIO_SPI_BUG", e[e.FLASH_CORRUPTION_RECOVERABLE = 12] = "FLASH_CORRUPTION_RECOVERABLE", e[e.FLASH_CORRUPTION_UNRECOVERABLE = 13] = "FLASH_CORRUPTION_UNRECOVERABLE", e;
}({}), Zo = /* @__PURE__ */ b(k, 2), Qo = /* @__PURE__ */ function(e) {
	return e[e.EXCLUDED_NONE = 0] = "EXCLUDED_NONE", e[e.MQTT_CONFIG = 1] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 2] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 4] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 8] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 16] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 32] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 64] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 128] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 256] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 512] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 1024] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 2048] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 4096] = "PAXCOUNTER_CONFIG", e[e.BLUETOOTH_CONFIG = 8192] = "BLUETOOTH_CONFIG", e[e.NETWORK_CONFIG = 16384] = "NETWORK_CONFIG", e;
}({}), $o = /* @__PURE__ */ b(k, 3), A = m({
	AdminMessageSchema: () => ts,
	AdminMessage_BackupLocation: () => ss,
	AdminMessage_BackupLocationSchema: () => cs,
	AdminMessage_ConfigType: () => rs,
	AdminMessage_ConfigTypeSchema: () => is,
	AdminMessage_InputEventSchema: () => ns,
	AdminMessage_ModuleConfigType: () => as,
	AdminMessage_ModuleConfigTypeSchema: () => os,
	HamParametersSchema: () => ls,
	KeyVerificationAdminSchema: () => fs,
	KeyVerificationAdmin_MessageType: () => ps,
	KeyVerificationAdmin_MessageTypeSchema: () => ms,
	NodeRemoteHardwarePinsResponseSchema: () => us,
	SharedContactSchema: () => ds,
	file_admin: () => es
}), es = /* @__PURE__ */ S("CgthZG1pbi5wcm90bxIKbWVzaHRhc3RpYyLWGAoMQWRtaW5NZXNzYWdlEhcKD3Nlc3Npb25fcGFzc2tleRhlIAEoDBIdChNnZXRfY2hhbm5lbF9yZXF1ZXN0GAEgASgNSAASMwoUZ2V0X2NoYW5uZWxfcmVzcG9uc2UYAiABKAsyEy5tZXNodGFzdGljLkNoYW5uZWxIABIbChFnZXRfb3duZXJfcmVxdWVzdBgDIAEoCEgAEi4KEmdldF9vd25lcl9yZXNwb25zZRgEIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEkEKEmdldF9jb25maWdfcmVxdWVzdBgFIAEoDjIjLm1lc2h0YXN0aWMuQWRtaW5NZXNzYWdlLkNvbmZpZ1R5cGVIABIxChNnZXRfY29uZmlnX3Jlc3BvbnNlGAYgASgLMhIubWVzaHRhc3RpYy5Db25maWdIABJOChlnZXRfbW9kdWxlX2NvbmZpZ19yZXF1ZXN0GAcgASgOMikubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuTW9kdWxlQ29uZmlnVHlwZUgAEj4KGmdldF9tb2R1bGVfY29uZmlnX3Jlc3BvbnNlGAggASgLMhgubWVzaHRhc3RpYy5Nb2R1bGVDb25maWdIABI0CipnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3JlcXVlc3QYCiABKAhIABI1CitnZXRfY2FubmVkX21lc3NhZ2VfbW9kdWxlX21lc3NhZ2VzX3Jlc3BvbnNlGAsgASgJSAASJQobZ2V0X2RldmljZV9tZXRhZGF0YV9yZXF1ZXN0GAwgASgISAASQgocZ2V0X2RldmljZV9tZXRhZGF0YV9yZXNwb25zZRgNIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlTWV0YWRhdGFIABIeChRnZXRfcmluZ3RvbmVfcmVxdWVzdBgOIAEoCEgAEh8KFWdldF9yaW5ndG9uZV9yZXNwb25zZRgPIAEoCUgAEi4KJGdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVxdWVzdBgQIAEoCEgAElMKJWdldF9kZXZpY2VfY29ubmVjdGlvbl9zdGF0dXNfcmVzcG9uc2UYESABKAsyIi5tZXNodGFzdGljLkRldmljZUNvbm5lY3Rpb25TdGF0dXNIABIxCgxzZXRfaGFtX21vZGUYEiABKAsyGS5tZXNodGFzdGljLkhhbVBhcmFtZXRlcnNIABIvCiVnZXRfbm9kZV9yZW1vdGVfaGFyZHdhcmVfcGluc19yZXF1ZXN0GBMgASgISAASXAomZ2V0X25vZGVfcmVtb3RlX2hhcmR3YXJlX3BpbnNfcmVzcG9uc2UYFCABKAsyKi5tZXNodGFzdGljLk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZUgAEiAKFmVudGVyX2RmdV9tb2RlX3JlcXVlc3QYFSABKAhIABIdChNkZWxldGVfZmlsZV9yZXF1ZXN0GBYgASgJSAASEwoJc2V0X3NjYWxlGBcgASgNSAASRQoSYmFja3VwX3ByZWZlcmVuY2VzGBggASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJGChNyZXN0b3JlX3ByZWZlcmVuY2VzGBkgASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABJMChlyZW1vdmVfYmFja3VwX3ByZWZlcmVuY2VzGBogASgOMicubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuQmFja3VwTG9jYXRpb25IABI/ChBzZW5kX2lucHV0X2V2ZW50GBsgASgLMiMubWVzaHRhc3RpYy5BZG1pbk1lc3NhZ2UuSW5wdXRFdmVudEgAEiUKCXNldF9vd25lchggIAEoCzIQLm1lc2h0YXN0aWMuVXNlckgAEioKC3NldF9jaGFubmVsGCEgASgLMhMubWVzaHRhc3RpYy5DaGFubmVsSAASKAoKc2V0X2NvbmZpZxgiIAEoCzISLm1lc2h0YXN0aWMuQ29uZmlnSAASNQoRc2V0X21vZHVsZV9jb25maWcYIyABKAsyGC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZ0gAEiwKInNldF9jYW5uZWRfbWVzc2FnZV9tb2R1bGVfbWVzc2FnZXMYJCABKAlIABIeChRzZXRfcmluZ3RvbmVfbWVzc2FnZRglIAEoCUgAEhsKEXJlbW92ZV9ieV9ub2RlbnVtGCYgASgNSAASGwoRc2V0X2Zhdm9yaXRlX25vZGUYJyABKA1IABIeChRyZW1vdmVfZmF2b3JpdGVfbm9kZRgoIAEoDUgAEjIKEnNldF9maXhlZF9wb3NpdGlvbhgpIAEoCzIULm1lc2h0YXN0aWMuUG9zaXRpb25IABIfChVyZW1vdmVfZml4ZWRfcG9zaXRpb24YKiABKAhIABIXCg1zZXRfdGltZV9vbmx5GCsgASgHSAASHwoVZ2V0X3VpX2NvbmZpZ19yZXF1ZXN0GCwgASgISAASPAoWZ2V0X3VpX2NvbmZpZ19yZXNwb25zZRgtIAEoCzIaLm1lc2h0YXN0aWMuRGV2aWNlVUlDb25maWdIABI1Cg9zdG9yZV91aV9jb25maWcYLiABKAsyGi5tZXNodGFzdGljLkRldmljZVVJQ29uZmlnSAASGgoQc2V0X2lnbm9yZWRfbm9kZRgvIAEoDUgAEh0KE3JlbW92ZV9pZ25vcmVkX25vZGUYMCABKA1IABIdChNiZWdpbl9lZGl0X3NldHRpbmdzGEAgASgISAASHgoUY29tbWl0X2VkaXRfc2V0dGluZ3MYQSABKAhIABIwCgthZGRfY29udGFjdBhCIAEoCzIZLm1lc2h0YXN0aWMuU2hhcmVkQ29udGFjdEgAEjwKEGtleV92ZXJpZmljYXRpb24YQyABKAsyIC5tZXNodGFzdGljLktleVZlcmlmaWNhdGlvbkFkbWluSAASHgoUZmFjdG9yeV9yZXNldF9kZXZpY2UYXiABKAVIABIcChJyZWJvb3Rfb3RhX3NlY29uZHMYXyABKAVIABIYCg5leGl0X3NpbXVsYXRvchhgIAEoCEgAEhgKDnJlYm9vdF9zZWNvbmRzGGEgASgFSAASGgoQc2h1dGRvd25fc2Vjb25kcxhiIAEoBUgAEh4KFGZhY3RvcnlfcmVzZXRfY29uZmlnGGMgASgFSAASFgoMbm9kZWRiX3Jlc2V0GGQgASgFSAAaUwoKSW5wdXRFdmVudBISCgpldmVudF9jb2RlGAEgASgNEg8KB2tiX2NoYXIYAiABKA0SDwoHdG91Y2hfeBgDIAEoDRIPCgd0b3VjaF95GAQgASgNItYBCgpDb25maWdUeXBlEhEKDURFVklDRV9DT05GSUcQABITCg9QT1NJVElPTl9DT05GSUcQARIQCgxQT1dFUl9DT05GSUcQAhISCg5ORVRXT1JLX0NPTkZJRxADEhIKDkRJU1BMQVlfQ09ORklHEAQSDwoLTE9SQV9DT05GSUcQBRIUChBCTFVFVE9PVEhfQ09ORklHEAYSEwoPU0VDVVJJVFlfQ09ORklHEAcSFQoRU0VTU0lPTktFWV9DT05GSUcQCBITCg9ERVZJQ0VVSV9DT05GSUcQCSK7AgoQTW9kdWxlQ29uZmlnVHlwZRIPCgtNUVRUX0NPTkZJRxAAEhEKDVNFUklBTF9DT05GSUcQARITCg9FWFROT1RJRl9DT05GSUcQAhIXChNTVE9SRUZPUldBUkRfQ09ORklHEAMSFAoQUkFOR0VURVNUX0NPTkZJRxAEEhQKEFRFTEVNRVRSWV9DT05GSUcQBRIUChBDQU5ORURNU0dfQ09ORklHEAYSEAoMQVVESU9fQ09ORklHEAcSGQoVUkVNT1RFSEFSRFdBUkVfQ09ORklHEAgSFwoTTkVJR0hCT1JJTkZPX0NPTkZJRxAJEhoKFkFNQklFTlRMSUdIVElOR19DT05GSUcQChIaChZERVRFQ1RJT05TRU5TT1JfQ09ORklHEAsSFQoRUEFYQ09VTlRFUl9DT05GSUcQDCIjCg5CYWNrdXBMb2NhdGlvbhIJCgVGTEFTSBAAEgYKAlNEEAFCEQoPcGF5bG9hZF92YXJpYW50IlsKDUhhbVBhcmFtZXRlcnMSEQoJY2FsbF9zaWduGAEgASgJEhAKCHR4X3Bvd2VyGAIgASgFEhEKCWZyZXF1ZW5jeRgDIAEoAhISCgpzaG9ydF9uYW1lGAQgASgJImYKHk5vZGVSZW1vdGVIYXJkd2FyZVBpbnNSZXNwb25zZRJEChlub2RlX3JlbW90ZV9oYXJkd2FyZV9waW5zGAEgAygLMiEubWVzaHRhc3RpYy5Ob2RlUmVtb3RlSGFyZHdhcmVQaW4iWAoNU2hhcmVkQ29udGFjdBIQCghub2RlX251bRgBIAEoDRIeCgR1c2VyGAIgASgLMhAubWVzaHRhc3RpYy5Vc2VyEhUKDXNob3VsZF9pZ25vcmUYAyABKAginAIKFEtleVZlcmlmaWNhdGlvbkFkbWluEkIKDG1lc3NhZ2VfdHlwZRgBIAEoDjIsLm1lc2h0YXN0aWMuS2V5VmVyaWZpY2F0aW9uQWRtaW4uTWVzc2FnZVR5cGUSFgoOcmVtb3RlX25vZGVudW0YAiABKA0SDQoFbm9uY2UYAyABKAQSHAoPc2VjdXJpdHlfbnVtYmVyGAQgASgNSACIAQEiZwoLTWVzc2FnZVR5cGUSGQoVSU5JVElBVEVfVkVSSUZJQ0FUSU9OEAASGwoXUFJPVklERV9TRUNVUklUWV9OVU1CRVIQARINCglET19WRVJJRlkQAhIRCg1ET19OT1RfVkVSSUZZEANCEgoQX3NlY3VyaXR5X251bWJlckJgChNjb20uZ2Vla3N2aWxsZS5tZXNoQgtBZG1pblByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [
	ii,
	w,
	ea,
	k,
	T,
	ui
]), ts = /* @__PURE__ */ C(es, 0), ns = /* @__PURE__ */ C(es, 0, 0), rs = /* @__PURE__ */ function(e) {
	return e[e.DEVICE_CONFIG = 0] = "DEVICE_CONFIG", e[e.POSITION_CONFIG = 1] = "POSITION_CONFIG", e[e.POWER_CONFIG = 2] = "POWER_CONFIG", e[e.NETWORK_CONFIG = 3] = "NETWORK_CONFIG", e[e.DISPLAY_CONFIG = 4] = "DISPLAY_CONFIG", e[e.LORA_CONFIG = 5] = "LORA_CONFIG", e[e.BLUETOOTH_CONFIG = 6] = "BLUETOOTH_CONFIG", e[e.SECURITY_CONFIG = 7] = "SECURITY_CONFIG", e[e.SESSIONKEY_CONFIG = 8] = "SESSIONKEY_CONFIG", e[e.DEVICEUI_CONFIG = 9] = "DEVICEUI_CONFIG", e;
}({}), is = /* @__PURE__ */ b(es, 0, 0), as = /* @__PURE__ */ function(e) {
	return e[e.MQTT_CONFIG = 0] = "MQTT_CONFIG", e[e.SERIAL_CONFIG = 1] = "SERIAL_CONFIG", e[e.EXTNOTIF_CONFIG = 2] = "EXTNOTIF_CONFIG", e[e.STOREFORWARD_CONFIG = 3] = "STOREFORWARD_CONFIG", e[e.RANGETEST_CONFIG = 4] = "RANGETEST_CONFIG", e[e.TELEMETRY_CONFIG = 5] = "TELEMETRY_CONFIG", e[e.CANNEDMSG_CONFIG = 6] = "CANNEDMSG_CONFIG", e[e.AUDIO_CONFIG = 7] = "AUDIO_CONFIG", e[e.REMOTEHARDWARE_CONFIG = 8] = "REMOTEHARDWARE_CONFIG", e[e.NEIGHBORINFO_CONFIG = 9] = "NEIGHBORINFO_CONFIG", e[e.AMBIENTLIGHTING_CONFIG = 10] = "AMBIENTLIGHTING_CONFIG", e[e.DETECTIONSENSOR_CONFIG = 11] = "DETECTIONSENSOR_CONFIG", e[e.PAXCOUNTER_CONFIG = 12] = "PAXCOUNTER_CONFIG", e;
}({}), os = /* @__PURE__ */ b(es, 0, 1), ss = /* @__PURE__ */ function(e) {
	return e[e.FLASH = 0] = "FLASH", e[e.SD = 1] = "SD", e;
}({}), cs = /* @__PURE__ */ b(es, 0, 2), ls = /* @__PURE__ */ C(es, 1), us = /* @__PURE__ */ C(es, 2), ds = /* @__PURE__ */ C(es, 3), fs = /* @__PURE__ */ C(es, 4), ps = /* @__PURE__ */ function(e) {
	return e[e.INITIATE_VERIFICATION = 0] = "INITIATE_VERIFICATION", e[e.PROVIDE_SECURITY_NUMBER = 1] = "PROVIDE_SECURITY_NUMBER", e[e.DO_VERIFY = 2] = "DO_VERIFY", e[e.DO_NOT_VERIFY = 3] = "DO_NOT_VERIFY", e;
}({}), ms = /* @__PURE__ */ b(es, 4, 0), hs = m({
	ChannelSetSchema: () => _s,
	file_apponly: () => gs
}), gs = /* @__PURE__ */ S("Cg1hcHBvbmx5LnByb3RvEgptZXNodGFzdGljIm8KCkNoYW5uZWxTZXQSLQoIc2V0dGluZ3MYASADKAsyGy5tZXNodGFzdGljLkNoYW5uZWxTZXR0aW5ncxIyCgtsb3JhX2NvbmZpZxgCIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWdCYgoTY29tLmdlZWtzdmlsbGUubWVzaEINQXBwT25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [ii, w]), _s = /* @__PURE__ */ C(gs, 0), vs = m({
	ContactSchema: () => ws,
	GeoChatSchema: () => xs,
	GroupSchema: () => Ss,
	MemberRole: () => Os,
	MemberRoleSchema: () => ks,
	PLISchema: () => Ts,
	StatusSchema: () => Cs,
	TAKPacketSchema: () => bs,
	Team: () => Es,
	TeamSchema: () => Ds,
	file_atak: () => ys
}), ys = /* @__PURE__ */ S("CgphdGFrLnByb3RvEgptZXNodGFzdGljIvgBCglUQUtQYWNrZXQSFQoNaXNfY29tcHJlc3NlZBgBIAEoCBIkCgdjb250YWN0GAIgASgLMhMubWVzaHRhc3RpYy5Db250YWN0EiAKBWdyb3VwGAMgASgLMhEubWVzaHRhc3RpYy5Hcm91cBIiCgZzdGF0dXMYBCABKAsyEi5tZXNodGFzdGljLlN0YXR1cxIeCgNwbGkYBSABKAsyDy5tZXNodGFzdGljLlBMSUgAEiMKBGNoYXQYBiABKAsyEy5tZXNodGFzdGljLkdlb0NoYXRIABIQCgZkZXRhaWwYByABKAxIAEIRCg9wYXlsb2FkX3ZhcmlhbnQiXAoHR2VvQ2hhdBIPCgdtZXNzYWdlGAEgASgJEg8KAnRvGAIgASgJSACIAQESGAoLdG9fY2FsbHNpZ24YAyABKAlIAYgBAUIFCgNfdG9CDgoMX3RvX2NhbGxzaWduIk0KBUdyb3VwEiQKBHJvbGUYASABKA4yFi5tZXNodGFzdGljLk1lbWJlclJvbGUSHgoEdGVhbRgCIAEoDjIQLm1lc2h0YXN0aWMuVGVhbSIZCgZTdGF0dXMSDwoHYmF0dGVyeRgBIAEoDSI0CgdDb250YWN0EhAKCGNhbGxzaWduGAEgASgJEhcKD2RldmljZV9jYWxsc2lnbhgCIAEoCSJfCgNQTEkSEgoKbGF0aXR1ZGVfaRgBIAEoDxITCgtsb25naXR1ZGVfaRgCIAEoDxIQCghhbHRpdHVkZRgDIAEoBRINCgVzcGVlZBgEIAEoDRIOCgZjb3Vyc2UYBSABKA0qwAEKBFRlYW0SFAoQVW5zcGVjaWZlZF9Db2xvchAAEgkKBVdoaXRlEAESCgoGWWVsbG93EAISCgoGT3JhbmdlEAMSCwoHTWFnZW50YRAEEgcKA1JlZBAFEgoKBk1hcm9vbhAGEgoKBlB1cnBsZRAHEg0KCURhcmtfQmx1ZRAIEggKBEJsdWUQCRIICgRDeWFuEAoSCAoEVGVhbBALEgkKBUdyZWVuEAwSDgoKRGFya19HcmVlbhANEgkKBUJyb3duEA4qfwoKTWVtYmVyUm9sZRIOCgpVbnNwZWNpZmVkEAASDgoKVGVhbU1lbWJlchABEgwKCFRlYW1MZWFkEAISBgoCSFEQAxIKCgZTbmlwZXIQBBIJCgVNZWRpYxAFEhMKD0ZvcndhcmRPYnNlcnZlchAGEgcKA1JUTxAHEgYKAks5EAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKQVRBS1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), bs = /* @__PURE__ */ C(ys, 0), xs = /* @__PURE__ */ C(ys, 1), Ss = /* @__PURE__ */ C(ys, 2), Cs = /* @__PURE__ */ C(ys, 3), ws = /* @__PURE__ */ C(ys, 4), Ts = /* @__PURE__ */ C(ys, 5), Es = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed_Color = 0] = "Unspecifed_Color", e[e.White = 1] = "White", e[e.Yellow = 2] = "Yellow", e[e.Orange = 3] = "Orange", e[e.Magenta = 4] = "Magenta", e[e.Red = 5] = "Red", e[e.Maroon = 6] = "Maroon", e[e.Purple = 7] = "Purple", e[e.Dark_Blue = 8] = "Dark_Blue", e[e.Blue = 9] = "Blue", e[e.Cyan = 10] = "Cyan", e[e.Teal = 11] = "Teal", e[e.Green = 12] = "Green", e[e.Dark_Green = 13] = "Dark_Green", e[e.Brown = 14] = "Brown", e;
}({}), Ds = /* @__PURE__ */ b(ys, 0), Os = /* @__PURE__ */ function(e) {
	return e[e.Unspecifed = 0] = "Unspecifed", e[e.TeamMember = 1] = "TeamMember", e[e.TeamLead = 2] = "TeamLead", e[e.HQ = 3] = "HQ", e[e.Sniper = 4] = "Sniper", e[e.Medic = 5] = "Medic", e[e.ForwardObserver = 6] = "ForwardObserver", e[e.RTO = 7] = "RTO", e[e.K9 = 8] = "K9", e;
}({}), ks = /* @__PURE__ */ b(ys, 1), As = m({
	CannedMessageModuleConfigSchema: () => Ms,
	file_cannedmessages: () => js
}), js = /* @__PURE__ */ S("ChRjYW5uZWRtZXNzYWdlcy5wcm90bxIKbWVzaHRhc3RpYyItChlDYW5uZWRNZXNzYWdlTW9kdWxlQ29uZmlnEhAKCG1lc3NhZ2VzGAEgASgJQm4KE2NvbS5nZWVrc3ZpbGxlLm1lc2hCGUNhbm5lZE1lc3NhZ2VDb25maWdQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Ms = /* @__PURE__ */ C(js, 0), Ns = m({
	LocalConfigSchema: () => Fs,
	LocalModuleConfigSchema: () => Is,
	file_localonly: () => Ps
}), Ps = /* @__PURE__ */ S("Cg9sb2NhbG9ubHkucHJvdG8SCm1lc2h0YXN0aWMisgMKC0xvY2FsQ29uZmlnEi8KBmRldmljZRgBIAEoCzIfLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZxIzCghwb3NpdGlvbhgCIAEoCzIhLm1lc2h0YXN0aWMuQ29uZmlnLlBvc2l0aW9uQ29uZmlnEi0KBXBvd2VyGAMgASgLMh4ubWVzaHRhc3RpYy5Db25maWcuUG93ZXJDb25maWcSMQoHbmV0d29yaxgEIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLk5ldHdvcmtDb25maWcSMQoHZGlzcGxheRgFIAEoCzIgLm1lc2h0YXN0aWMuQ29uZmlnLkRpc3BsYXlDb25maWcSKwoEbG9yYRgGIAEoCzIdLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcSNQoJYmx1ZXRvb3RoGAcgASgLMiIubWVzaHRhc3RpYy5Db25maWcuQmx1ZXRvb3RoQ29uZmlnEg8KB3ZlcnNpb24YCCABKA0SMwoIc2VjdXJpdHkYCSABKAsyIS5tZXNodGFzdGljLkNvbmZpZy5TZWN1cml0eUNvbmZpZyL7BgoRTG9jYWxNb2R1bGVDb25maWcSMQoEbXF0dBgBIAEoCzIjLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk1RVFRDb25maWcSNQoGc2VyaWFsGAIgASgLMiUubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuU2VyaWFsQ29uZmlnElIKFWV4dGVybmFsX25vdGlmaWNhdGlvbhgDIAEoCzIzLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLkV4dGVybmFsTm90aWZpY2F0aW9uQ29uZmlnEkIKDXN0b3JlX2ZvcndhcmQYBCABKAsyKy5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5TdG9yZUZvcndhcmRDb25maWcSPAoKcmFuZ2VfdGVzdBgFIAEoCzIoLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlJhbmdlVGVzdENvbmZpZxI7Cgl0ZWxlbWV0cnkYBiABKAsyKC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5UZWxlbWV0cnlDb25maWcSRAoOY2FubmVkX21lc3NhZ2UYByABKAsyLC5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5DYW5uZWRNZXNzYWdlQ29uZmlnEjMKBWF1ZGlvGAkgASgLMiQubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQXVkaW9Db25maWcSRgoPcmVtb3RlX2hhcmR3YXJlGAogASgLMi0ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuUmVtb3RlSGFyZHdhcmVDb25maWcSQgoNbmVpZ2hib3JfaW5mbxgLIAEoCzIrLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLk5laWdoYm9ySW5mb0NvbmZpZxJIChBhbWJpZW50X2xpZ2h0aW5nGAwgASgLMi4ubWVzaHRhc3RpYy5Nb2R1bGVDb25maWcuQW1iaWVudExpZ2h0aW5nQ29uZmlnEkgKEGRldGVjdGlvbl9zZW5zb3IYDSABKAsyLi5tZXNodGFzdGljLk1vZHVsZUNvbmZpZy5EZXRlY3Rpb25TZW5zb3JDb25maWcSPQoKcGF4Y291bnRlchgOIAEoCzIpLm1lc2h0YXN0aWMuTW9kdWxlQ29uZmlnLlBheGNvdW50ZXJDb25maWcSDwoHdmVyc2lvbhgIIAEoDUJkChNjb20uZ2Vla3N2aWxsZS5tZXNoQg9Mb2NhbE9ubHlQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z", [w, T]), Fs = /* @__PURE__ */ C(Ps, 0), Is = /* @__PURE__ */ C(Ps, 1), Ls = m({
	DeviceProfileSchema: () => zs,
	file_clientonly: () => Rs
}), Rs = /* @__PURE__ */ S("ChBjbGllbnRvbmx5LnByb3RvEgptZXNodGFzdGljIqkDCg1EZXZpY2VQcm9maWxlEhYKCWxvbmdfbmFtZRgBIAEoCUgAiAEBEhcKCnNob3J0X25hbWUYAiABKAlIAYgBARIYCgtjaGFubmVsX3VybBgDIAEoCUgCiAEBEiwKBmNvbmZpZxgEIAEoCzIXLm1lc2h0YXN0aWMuTG9jYWxDb25maWdIA4gBARI5Cg1tb2R1bGVfY29uZmlnGAUgASgLMh0ubWVzaHRhc3RpYy5Mb2NhbE1vZHVsZUNvbmZpZ0gEiAEBEjEKDmZpeGVkX3Bvc2l0aW9uGAYgASgLMhQubWVzaHRhc3RpYy5Qb3NpdGlvbkgFiAEBEhUKCHJpbmd0b25lGAcgASgJSAaIAQESHAoPY2FubmVkX21lc3NhZ2VzGAggASgJSAeIAQFCDAoKX2xvbmdfbmFtZUINCgtfc2hvcnRfbmFtZUIOCgxfY2hhbm5lbF91cmxCCQoHX2NvbmZpZ0IQCg5fbW9kdWxlX2NvbmZpZ0IRCg9fZml4ZWRfcG9zaXRpb25CCwoJX3Jpbmd0b25lQhIKEF9jYW5uZWRfbWVzc2FnZXNCZQoTY29tLmdlZWtzdmlsbGUubWVzaEIQQ2xpZW50T25seVByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [Ps, k]), zs = /* @__PURE__ */ C(Rs, 0), Bs = m({
	MapReportSchema: () => Us,
	ServiceEnvelopeSchema: () => Hs,
	file_mqtt: () => Vs
}), Vs = /* @__PURE__ */ S("CgptcXR0LnByb3RvEgptZXNodGFzdGljImEKD1NlcnZpY2VFbnZlbG9wZRImCgZwYWNrZXQYASABKAsyFi5tZXNodGFzdGljLk1lc2hQYWNrZXQSEgoKY2hhbm5lbF9pZBgCIAEoCRISCgpnYXRld2F5X2lkGAMgASgJIt8DCglNYXBSZXBvcnQSEQoJbG9uZ19uYW1lGAEgASgJEhIKCnNob3J0X25hbWUYAiABKAkSMgoEcm9sZRgDIAEoDjIkLm1lc2h0YXN0aWMuQ29uZmlnLkRldmljZUNvbmZpZy5Sb2xlEisKCGh3X21vZGVsGAQgASgOMhkubWVzaHRhc3RpYy5IYXJkd2FyZU1vZGVsEhgKEGZpcm13YXJlX3ZlcnNpb24YBSABKAkSOAoGcmVnaW9uGAYgASgOMigubWVzaHRhc3RpYy5Db25maWcuTG9SYUNvbmZpZy5SZWdpb25Db2RlEj8KDG1vZGVtX3ByZXNldBgHIAEoDjIpLm1lc2h0YXN0aWMuQ29uZmlnLkxvUmFDb25maWcuTW9kZW1QcmVzZXQSGwoTaGFzX2RlZmF1bHRfY2hhbm5lbBgIIAEoCBISCgpsYXRpdHVkZV9pGAkgASgPEhMKC2xvbmdpdHVkZV9pGAogASgPEhAKCGFsdGl0dWRlGAsgASgFEhoKEnBvc2l0aW9uX3ByZWNpc2lvbhgMIAEoDRIeChZudW1fb25saW5lX2xvY2FsX25vZGVzGA0gASgNEiEKGWhhc19vcHRlZF9yZXBvcnRfbG9jYXRpb24YDiABKAhCXwoTY29tLmdlZWtzdmlsbGUubWVzaEIKTVFUVFByb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM", [w, k]), Hs = /* @__PURE__ */ C(Vs, 0), Us = /* @__PURE__ */ C(Vs, 1), Ws = m({
	PaxcountSchema: () => Ks,
	file_paxcount: () => Gs
}), Gs = /* @__PURE__ */ S("Cg5wYXhjb3VudC5wcm90bxIKbWVzaHRhc3RpYyI1CghQYXhjb3VudBIMCgR3aWZpGAEgASgNEgsKA2JsZRgCIAEoDRIOCgZ1cHRpbWUYAyABKA1CYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUGF4Y291bnRQcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Ks = /* @__PURE__ */ C(Gs, 0), qs = m({
	PowerMonSchema: () => Ys,
	PowerMon_State: () => Xs,
	PowerMon_StateSchema: () => Zs,
	PowerStressMessageSchema: () => Qs,
	PowerStressMessage_Opcode: () => $s,
	PowerStressMessage_OpcodeSchema: () => ec,
	file_powermon: () => Js
}), Js = /* @__PURE__ */ S("Cg5wb3dlcm1vbi5wcm90bxIKbWVzaHRhc3RpYyLgAQoIUG93ZXJNb24i0wEKBVN0YXRlEggKBE5vbmUQABIRCg1DUFVfRGVlcFNsZWVwEAESEgoOQ1BVX0xpZ2h0U2xlZXAQAhIMCghWZXh0MV9PbhAEEg0KCUxvcmFfUlhPbhAIEg0KCUxvcmFfVFhPbhAQEhEKDUxvcmFfUlhBY3RpdmUQIBIJCgVCVF9PbhBAEgsKBkxFRF9PbhCAARIOCglTY3JlZW5fT24QgAISEwoOU2NyZWVuX0RyYXdpbmcQgAQSDAoHV2lmaV9PbhCACBIPCgpHUFNfQWN0aXZlEIAQIv8CChJQb3dlclN0cmVzc01lc3NhZ2USMgoDY21kGAEgASgOMiUubWVzaHRhc3RpYy5Qb3dlclN0cmVzc01lc3NhZ2UuT3Bjb2RlEhMKC251bV9zZWNvbmRzGAIgASgCIp8CCgZPcGNvZGUSCQoFVU5TRVQQABIOCgpQUklOVF9JTkZPEAESDwoLRk9SQ0VfUVVJRVQQAhINCglFTkRfUVVJRVQQAxINCglTQ1JFRU5fT04QEBIOCgpTQ1JFRU5fT0ZGEBESDAoIQ1BVX0lETEUQIBIRCg1DUFVfREVFUFNMRUVQECESDgoKQ1BVX0ZVTExPThAiEgoKBkxFRF9PThAwEgsKB0xFRF9PRkYQMRIMCghMT1JBX09GRhBAEgsKB0xPUkFfVFgQQRILCgdMT1JBX1JYEEISCgoGQlRfT0ZGEFASCQoFQlRfT04QURIMCghXSUZJX09GRhBgEgsKB1dJRklfT04QYRILCgdHUFNfT0ZGEHASCgoGR1BTX09OEHFCYwoTY29tLmdlZWtzdmlsbGUubWVzaEIOUG93ZXJNb25Qcm90b3NaImdpdGh1Yi5jb20vbWVzaHRhc3RpYy9nby9nZW5lcmF0ZWSqAhRNZXNodGFzdGljLlByb3RvYnVmc7oCAGIGcHJvdG8z"), Ys = /* @__PURE__ */ C(Js, 0), Xs = /* @__PURE__ */ function(e) {
	return e[e.None = 0] = "None", e[e.CPU_DeepSleep = 1] = "CPU_DeepSleep", e[e.CPU_LightSleep = 2] = "CPU_LightSleep", e[e.Vext1_On = 4] = "Vext1_On", e[e.Lora_RXOn = 8] = "Lora_RXOn", e[e.Lora_TXOn = 16] = "Lora_TXOn", e[e.Lora_RXActive = 32] = "Lora_RXActive", e[e.BT_On = 64] = "BT_On", e[e.LED_On = 128] = "LED_On", e[e.Screen_On = 256] = "Screen_On", e[e.Screen_Drawing = 512] = "Screen_Drawing", e[e.Wifi_On = 1024] = "Wifi_On", e[e.GPS_Active = 2048] = "GPS_Active", e;
}({}), Zs = /* @__PURE__ */ b(Js, 0, 0), Qs = /* @__PURE__ */ C(Js, 1), $s = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.PRINT_INFO = 1] = "PRINT_INFO", e[e.FORCE_QUIET = 2] = "FORCE_QUIET", e[e.END_QUIET = 3] = "END_QUIET", e[e.SCREEN_ON = 16] = "SCREEN_ON", e[e.SCREEN_OFF = 17] = "SCREEN_OFF", e[e.CPU_IDLE = 32] = "CPU_IDLE", e[e.CPU_DEEPSLEEP = 33] = "CPU_DEEPSLEEP", e[e.CPU_FULLON = 34] = "CPU_FULLON", e[e.LED_ON = 48] = "LED_ON", e[e.LED_OFF = 49] = "LED_OFF", e[e.LORA_OFF = 64] = "LORA_OFF", e[e.LORA_TX = 65] = "LORA_TX", e[e.LORA_RX = 66] = "LORA_RX", e[e.BT_OFF = 80] = "BT_OFF", e[e.BT_ON = 81] = "BT_ON", e[e.WIFI_OFF = 96] = "WIFI_OFF", e[e.WIFI_ON = 97] = "WIFI_ON", e[e.GPS_OFF = 112] = "GPS_OFF", e[e.GPS_ON = 113] = "GPS_ON", e;
}({}), ec = /* @__PURE__ */ b(Js, 1, 0), tc = m({
	HardwareMessageSchema: () => rc,
	HardwareMessage_Type: () => ic,
	HardwareMessage_TypeSchema: () => ac,
	file_remote_hardware: () => nc
}), nc = /* @__PURE__ */ S("ChVyZW1vdGVfaGFyZHdhcmUucHJvdG8SCm1lc2h0YXN0aWMi1gEKD0hhcmR3YXJlTWVzc2FnZRIuCgR0eXBlGAEgASgOMiAubWVzaHRhc3RpYy5IYXJkd2FyZU1lc3NhZ2UuVHlwZRIRCglncGlvX21hc2sYAiABKAQSEgoKZ3Bpb192YWx1ZRgDIAEoBCJsCgRUeXBlEgkKBVVOU0VUEAASDwoLV1JJVEVfR1BJT1MQARIPCgtXQVRDSF9HUElPUxACEhEKDUdQSU9TX0NIQU5HRUQQAxIOCgpSRUFEX0dQSU9TEAQSFAoQUkVBRF9HUElPU19SRVBMWRAFQmMKE2NvbS5nZWVrc3ZpbGxlLm1lc2hCDlJlbW90ZUhhcmR3YXJlWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), rc = /* @__PURE__ */ C(nc, 0), ic = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.WRITE_GPIOS = 1] = "WRITE_GPIOS", e[e.WATCH_GPIOS = 2] = "WATCH_GPIOS", e[e.GPIOS_CHANGED = 3] = "GPIOS_CHANGED", e[e.READ_GPIOS = 4] = "READ_GPIOS", e[e.READ_GPIOS_REPLY = 5] = "READ_GPIOS_REPLY", e;
}({}), ac = /* @__PURE__ */ b(nc, 0, 0), oc = m({
	RTTTLConfigSchema: () => cc,
	file_rtttl: () => sc
}), sc = /* @__PURE__ */ S("CgtydHR0bC5wcm90bxIKbWVzaHRhc3RpYyIfCgtSVFRUTENvbmZpZxIQCghyaW5ndG9uZRgBIAEoCUJmChNjb20uZ2Vla3N2aWxsZS5tZXNoQhFSVFRUTENvbmZpZ1Byb3Rvc1oiZ2l0aHViLmNvbS9tZXNodGFzdGljL2dvL2dlbmVyYXRlZKoCFE1lc2h0YXN0aWMuUHJvdG9idWZzugIAYgZwcm90bzM"), cc = /* @__PURE__ */ C(sc, 0), lc = m({
	StoreAndForwardSchema: () => dc,
	StoreAndForward_HeartbeatSchema: () => mc,
	StoreAndForward_HistorySchema: () => pc,
	StoreAndForward_RequestResponse: () => hc,
	StoreAndForward_RequestResponseSchema: () => gc,
	StoreAndForward_StatisticsSchema: () => fc,
	file_storeforward: () => uc
}), uc = /* @__PURE__ */ S("ChJzdG9yZWZvcndhcmQucHJvdG8SCm1lc2h0YXN0aWMinAcKD1N0b3JlQW5kRm9yd2FyZBI3CgJychgBIAEoDjIrLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlJlcXVlc3RSZXNwb25zZRI3CgVzdGF0cxgCIAEoCzImLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLlN0YXRpc3RpY3NIABI2CgdoaXN0b3J5GAMgASgLMiMubWVzaHRhc3RpYy5TdG9yZUFuZEZvcndhcmQuSGlzdG9yeUgAEjoKCWhlYXJ0YmVhdBgEIAEoCzIlLm1lc2h0YXN0aWMuU3RvcmVBbmRGb3J3YXJkLkhlYXJ0YmVhdEgAEg4KBHRleHQYBSABKAxIABrNAQoKU3RhdGlzdGljcxIWCg5tZXNzYWdlc190b3RhbBgBIAEoDRIWCg5tZXNzYWdlc19zYXZlZBgCIAEoDRIUCgxtZXNzYWdlc19tYXgYAyABKA0SDwoHdXBfdGltZRgEIAEoDRIQCghyZXF1ZXN0cxgFIAEoDRIYChByZXF1ZXN0c19oaXN0b3J5GAYgASgNEhEKCWhlYXJ0YmVhdBgHIAEoCBISCgpyZXR1cm5fbWF4GAggASgNEhUKDXJldHVybl93aW5kb3cYCSABKA0aSQoHSGlzdG9yeRIYChBoaXN0b3J5X21lc3NhZ2VzGAEgASgNEg4KBndpbmRvdxgCIAEoDRIUCgxsYXN0X3JlcXVlc3QYAyABKA0aLgoJSGVhcnRiZWF0Eg4KBnBlcmlvZBgBIAEoDRIRCglzZWNvbmRhcnkYAiABKA0ivAIKD1JlcXVlc3RSZXNwb25zZRIJCgVVTlNFVBAAEhAKDFJPVVRFUl9FUlJPUhABEhQKEFJPVVRFUl9IRUFSVEJFQVQQAhIPCgtST1VURVJfUElORxADEg8KC1JPVVRFUl9QT05HEAQSDwoLUk9VVEVSX0JVU1kQBRISCg5ST1VURVJfSElTVE9SWRAGEhAKDFJPVVRFUl9TVEFUUxAHEhYKElJPVVRFUl9URVhUX0RJUkVDVBAIEhkKFVJPVVRFUl9URVhUX0JST0FEQ0FTVBAJEhAKDENMSUVOVF9FUlJPUhBAEhIKDkNMSUVOVF9ISVNUT1JZEEESEAoMQ0xJRU5UX1NUQVRTEEISDwoLQ0xJRU5UX1BJTkcQQxIPCgtDTElFTlRfUE9ORxBEEhAKDENMSUVOVF9BQk9SVBBqQgkKB3ZhcmlhbnRCagoTY29tLmdlZWtzdmlsbGUubWVzaEIVU3RvcmVBbmRGb3J3YXJkUHJvdG9zWiJnaXRodWIuY29tL21lc2h0YXN0aWMvZ28vZ2VuZXJhdGVkqgIUTWVzaHRhc3RpYy5Qcm90b2J1ZnO6AgBiBnByb3RvMw"), dc = /* @__PURE__ */ C(uc, 0), fc = /* @__PURE__ */ C(uc, 0, 0), pc = /* @__PURE__ */ C(uc, 0, 1), mc = /* @__PURE__ */ C(uc, 0, 2), hc = /* @__PURE__ */ function(e) {
	return e[e.UNSET = 0] = "UNSET", e[e.ROUTER_ERROR = 1] = "ROUTER_ERROR", e[e.ROUTER_HEARTBEAT = 2] = "ROUTER_HEARTBEAT", e[e.ROUTER_PING = 3] = "ROUTER_PING", e[e.ROUTER_PONG = 4] = "ROUTER_PONG", e[e.ROUTER_BUSY = 5] = "ROUTER_BUSY", e[e.ROUTER_HISTORY = 6] = "ROUTER_HISTORY", e[e.ROUTER_STATS = 7] = "ROUTER_STATS", e[e.ROUTER_TEXT_DIRECT = 8] = "ROUTER_TEXT_DIRECT", e[e.ROUTER_TEXT_BROADCAST = 9] = "ROUTER_TEXT_BROADCAST", e[e.CLIENT_ERROR = 64] = "CLIENT_ERROR", e[e.CLIENT_HISTORY = 65] = "CLIENT_HISTORY", e[e.CLIENT_STATS = 66] = "CLIENT_STATS", e[e.CLIENT_PING = 67] = "CLIENT_PING", e[e.CLIENT_PONG = 68] = "CLIENT_PONG", e[e.CLIENT_ABORT = 106] = "CLIENT_ABORT", e;
}({}), gc = /* @__PURE__ */ b(uc, 0, 0), _c = {
	broadcastNum: 0xffffffff,
	minFwVer: 2.2
}, vc = {
	reset: [0, 0],
	bold: [1, 22],
	dim: [2, 22],
	italic: [3, 23],
	underline: [4, 24],
	overline: [53, 55],
	inverse: [7, 27],
	hidden: [8, 28],
	strikethrough: [9, 29],
	black: [30, 39],
	red: [31, 39],
	green: [32, 39],
	yellow: [33, 39],
	blue: [34, 39],
	magenta: [35, 39],
	cyan: [36, 39],
	white: [37, 39],
	blackBright: [90, 39],
	redBright: [91, 39],
	greenBright: [92, 39],
	yellowBright: [93, 39],
	blueBright: [94, 39],
	magentaBright: [95, 39],
	cyanBright: [96, 39],
	whiteBright: [97, 39],
	bgBlack: [40, 49],
	bgRed: [41, 49],
	bgGreen: [42, 49],
	bgYellow: [43, 49],
	bgBlue: [44, 49],
	bgMagenta: [45, 49],
	bgCyan: [46, 49],
	bgWhite: [47, 49],
	bgBlackBright: [100, 49],
	bgRedBright: [101, 49],
	bgGreenBright: [102, 49],
	bgYellowBright: [103, 49],
	bgBlueBright: [104, 49],
	bgMagentaBright: [105, 49],
	bgCyanBright: [106, 49],
	bgWhiteBright: [107, 49]
};
function yc(e, t, n, r = !1) {
	let i = String(t), a = (e, t) => `\u001b[${t[0]}m${e}\u001b[${t[1]}m`, o = (e, t) => t != null && typeof t == "string" ? a(e, vc[t]) : t != null && Array.isArray(t) ? t.reduce((e, t) => o(e, t), e) : t != null && t[e.trim()] != null ? o(e, t[e.trim()]) : t != null && t["*"] != null ? o(e, t["*"]) : e;
	return i.replace(/{{(.+?)}}/g, (t, i) => {
		let s = n[i] == null ? r ? "" : t : String(n[i]);
		return e.stylePrettyLogs ? o(s, e?.prettyLogStyles?.[i] ?? null) + a("", vc.reset) : s;
	});
}
function bc(e, t = 2, n = 0) {
	return e != null && isNaN(e) ? "" : (e = e == null ? e : e + n, t === 2 ? e == null ? "--" : e < 10 ? "0" + e : e.toString() : e == null ? "---" : e < 10 ? "00" + e : e < 100 ? "0" + e : e.toString());
}
function xc(e) {
	return {
		href: e.href,
		protocol: e.protocol,
		username: e.username,
		password: e.password,
		host: e.host,
		hostname: e.hostname,
		port: e.port,
		pathname: e.pathname,
		search: e.search,
		searchParams: [...e.searchParams].map(([e, t]) => ({
			key: e,
			value: t
		})),
		hash: e.hash,
		origin: e.origin
	};
}
var Sc = {
	getCallerStackFrame: Tc,
	getErrorTrace: Ec,
	getMeta: wc,
	transportJSON: Mc,
	transportFormatted: jc,
	isBuffer: Nc,
	isError: Oc,
	prettyFormatLogObj: kc,
	prettyFormatErrorObj: Ac
}, Cc = {
	runtime: "Nodejs",
	runtimeVersion: process?.version,
	hostname: me ? me() : void 0
};
function wc(e, t, n, r, i, a) {
	return Object.assign({}, Cc, {
		name: i,
		parentNames: a,
		date: /* @__PURE__ */ new Date(),
		logLevelId: e,
		logLevelName: t,
		path: r ? void 0 : Tc(n)
	});
}
function Tc(e, t = Error()) {
	return Dc(t?.stack?.split("\n")?.filter((e) => e.includes("    at "))?.[e]);
}
function Ec(e) {
	return e?.stack?.split("\n")?.reduce((e, t) => (t.includes("    at ") && e.push(Dc(t)), e), []);
}
function Dc(e) {
	let t = {
		fullFilePath: void 0,
		fileName: void 0,
		fileNameWithLine: void 0,
		fileColumn: void 0,
		fileLine: void 0,
		filePath: void 0,
		filePathWithLine: void 0,
		method: void 0
	};
	if (e != null && e.includes("    at ")) {
		e = e.replace(/^\s+at\s+/gm, "");
		let n = e.split(" ("), r = e?.slice(-1) === ")" ? e?.match(/\(([^)]+)\)/)?.[1] : e, i = r?.includes(":") ? r?.replace("file://", "")?.replace(process.cwd(), "")?.split(":") : void 0, a = i?.pop(), o = i?.pop(), s = i?.pop(), c = he(`${s}:${o}`), l = s?.split("/")?.pop(), u = `${l}:${o}`;
		s != null && s.length > 0 && (t.fullFilePath = r, t.fileName = l, t.fileNameWithLine = u, t.fileColumn = a, t.fileLine = o, t.filePath = s, t.filePathWithLine = c, t.method = n?.[1] == null ? void 0 : n?.[0]);
	}
	return t;
}
function Oc(e) {
	return ve?.isNativeError == null ? e instanceof Error : ve.isNativeError(e);
}
function kc(e, t) {
	return e.reduce((e, n) => (Oc(n) ? e.errors.push(Ac(n, t)) : e.args.push(n), e), {
		args: [],
		errors: []
	});
}
function Ac(e, t) {
	let n = Ec(e).map((e) => yc(t, t.prettyErrorStackTemplate, { ...e }, !0)), r = {
		errorName: ` ${e.name} `,
		errorMessage: Object.getOwnPropertyNames(e).reduce((t, n) => (n !== "stack" && t.push(e[n]), t), []).join(", "),
		errorStack: n.join("\n")
	};
	return yc(t, t.prettyErrorTemplate, r);
}
function jc(e, t, n, r) {
	let i = (n.length > 0 && t.length > 0 ? "\n" : "") + n.join("\n");
	r.prettyInspectOptions.colors = r.stylePrettyLogs, console.log(e + _e(r.prettyInspectOptions, ...t) + i);
}
function Mc(e) {
	console.log(t(e));
	function t(e) {
		let t = /* @__PURE__ */ new Set();
		return JSON.stringify(e, (e, n) => {
			if (typeof n == "object" && n) {
				if (t.has(n)) return "[Circular]";
				t.add(n);
			}
			return typeof n == "bigint" ? `${n}` : n === void 0 ? "[undefined]" : n;
		});
	}
}
function Nc(e) {
	return Buffer.isBuffer(e);
}
var Pc = class {
	constructor(e, t, n = 4) {
		this.logObj = t, this.stackDepthLevel = n, this.runtime = Sc, this.settings = {
			type: e?.type ?? "pretty",
			name: e?.name,
			parentNames: e?.parentNames,
			minLevel: e?.minLevel ?? 0,
			argumentsArrayName: e?.argumentsArrayName,
			hideLogPositionForProduction: e?.hideLogPositionForProduction ?? !1,
			prettyLogTemplate: e?.prettyLogTemplate ?? "{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}	{{logLevelName}}	{{filePathWithLine}}{{nameWithDelimiterPrefix}}	",
			prettyErrorTemplate: e?.prettyErrorTemplate ?? "\n{{errorName}} {{errorMessage}}\nerror stack:\n{{errorStack}}",
			prettyErrorStackTemplate: e?.prettyErrorStackTemplate ?? "  • {{fileName}}	{{method}}\n	{{filePathWithLine}}",
			prettyErrorParentNamesSeparator: e?.prettyErrorParentNamesSeparator ?? ":",
			prettyErrorLoggerNameDelimiter: e?.prettyErrorLoggerNameDelimiter ?? "	",
			stylePrettyLogs: e?.stylePrettyLogs ?? !0,
			prettyLogTimeZone: e?.prettyLogTimeZone ?? "UTC",
			prettyLogStyles: e?.prettyLogStyles ?? {
				logLevelName: {
					"*": [
						"bold",
						"black",
						"bgWhiteBright",
						"dim"
					],
					SILLY: ["bold", "white"],
					TRACE: ["bold", "whiteBright"],
					DEBUG: ["bold", "green"],
					INFO: ["bold", "blue"],
					WARN: ["bold", "yellow"],
					ERROR: ["bold", "red"],
					FATAL: ["bold", "redBright"]
				},
				dateIsoStr: "white",
				filePathWithLine: "white",
				name: ["white", "bold"],
				nameWithDelimiterPrefix: ["white", "bold"],
				nameWithDelimiterSuffix: ["white", "bold"],
				errorName: [
					"bold",
					"bgRedBright",
					"whiteBright"
				],
				fileName: ["yellow"],
				fileNameWithLine: "white"
			},
			prettyInspectOptions: e?.prettyInspectOptions ?? {
				colors: !0,
				compact: !1,
				depth: 1e400
			},
			metaProperty: e?.metaProperty ?? "_meta",
			maskPlaceholder: e?.maskPlaceholder ?? "[***]",
			maskValuesOfKeys: e?.maskValuesOfKeys ?? ["password"],
			maskValuesOfKeysCaseInsensitive: e?.maskValuesOfKeysCaseInsensitive ?? !1,
			maskValuesRegEx: e?.maskValuesRegEx,
			prefix: [...e?.prefix ?? []],
			attachedTransports: [...e?.attachedTransports ?? []],
			overwrite: {
				mask: e?.overwrite?.mask,
				toLogObj: e?.overwrite?.toLogObj,
				addMeta: e?.overwrite?.addMeta,
				addPlaceholders: e?.overwrite?.addPlaceholders,
				formatMeta: e?.overwrite?.formatMeta,
				formatLogObj: e?.overwrite?.formatLogObj,
				transportFormatted: e?.overwrite?.transportFormatted,
				transportJSON: e?.overwrite?.transportJSON
			}
		};
	}
	log(e, t, ...n) {
		if (e < this.settings.minLevel) return;
		let r = [...this.settings.prefix, ...n], i = this.settings.overwrite?.mask == null ? this.settings.maskValuesOfKeys != null && this.settings.maskValuesOfKeys.length > 0 ? this._mask(r) : r : this.settings.overwrite?.mask(r), a = this.logObj == null ? void 0 : this._recursiveCloneAndExecuteFunctions(this.logObj), o = this.settings.overwrite?.toLogObj == null ? this._toLogObj(i, a) : this.settings.overwrite?.toLogObj(i, a), s = this.settings.overwrite?.addMeta == null ? this._addMetaToLogObj(o, e, t) : this.settings.overwrite?.addMeta(o, e, t), c, l;
		return this.settings.overwrite?.formatMeta != null && (c = this.settings.overwrite?.formatMeta(s?.[this.settings.metaProperty])), this.settings.overwrite?.formatLogObj != null && (l = this.settings.overwrite?.formatLogObj(i, this.settings)), this.settings.type === "pretty" && (c ??= this._prettyFormatLogObjMeta(s?.[this.settings.metaProperty]), l ??= this.runtime.prettyFormatLogObj(i, this.settings)), c != null && l != null ? this.settings.overwrite?.transportFormatted == null ? this.runtime.transportFormatted(c, l.args, l.errors, this.settings) : this.settings.overwrite?.transportFormatted(c, l.args, l.errors, this.settings) : this.settings.overwrite?.transportJSON == null ? this.settings.type !== "hidden" && this.runtime.transportJSON(s) : this.settings.overwrite?.transportJSON(s), this.settings.attachedTransports != null && this.settings.attachedTransports.length > 0 && this.settings.attachedTransports.forEach((e) => {
			e(s);
		}), s;
	}
	attachTransport(e) {
		this.settings.attachedTransports.push(e);
	}
	getSubLogger(e, t) {
		let n = {
			...this.settings,
			...e,
			parentNames: this.settings?.parentNames != null && this.settings?.name != null ? [...this.settings.parentNames, this.settings.name] : this.settings?.name == null ? void 0 : [this.settings.name],
			prefix: [...this.settings.prefix, ...e?.prefix ?? []]
		};
		return new this.constructor(n, t ?? this.logObj, this.stackDepthLevel);
	}
	_mask(e) {
		let t = this.settings.maskValuesOfKeysCaseInsensitive === !0 ? this.settings.maskValuesOfKeys.map((e) => e.toLowerCase()) : this.settings.maskValuesOfKeys;
		return e?.map((e) => this._recursiveCloneAndMaskValuesOfKeys(e, t));
	}
	_recursiveCloneAndMaskValuesOfKeys(e, t, n = []) {
		if (n.includes(e)) return { ...e };
		if (typeof e == "object" && e && n.push(e), this.runtime.isError(e) || this.runtime.isBuffer(e)) return e;
		if (e instanceof Map) return new Map(e);
		if (e instanceof Set) return new Set(e);
		if (Array.isArray(e)) return e.map((e) => this._recursiveCloneAndMaskValuesOfKeys(e, t, n));
		if (e instanceof Date) return new Date(e.getTime());
		if (e instanceof URL) return xc(e);
		if (typeof e == "object" && e) {
			let r = this.runtime.isError(e) ? this._cloneError(e) : Object.create(Object.getPrototypeOf(e));
			return Object.getOwnPropertyNames(e).reduce((r, i) => (r[i] = t.includes(this.settings?.maskValuesOfKeysCaseInsensitive === !0 ? i.toLowerCase() : i) ? this.settings.maskPlaceholder : (() => {
				try {
					return this._recursiveCloneAndMaskValuesOfKeys(e[i], t, n);
				} catch {
					return null;
				}
			})(), r), r);
		}
		if (typeof e == "string") {
			let t = e;
			for (let e of this.settings?.maskValuesRegEx || []) t = t.replace(e, this.settings?.maskPlaceholder || "");
			return t;
		}
		return e;
	}
	_recursiveCloneAndExecuteFunctions(e, t = []) {
		return this.isObjectOrArray(e) && t.includes(e) ? this.shallowCopy(e) : (this.isObjectOrArray(e) && t.push(e), Array.isArray(e) ? e.map((e) => this._recursiveCloneAndExecuteFunctions(e, t)) : e instanceof Date ? new Date(e.getTime()) : this.isObject(e) ? Object.getOwnPropertyNames(e).reduce((n, r) => {
			let i = Object.getOwnPropertyDescriptor(e, r);
			if (i) {
				Object.defineProperty(n, r, i);
				let a = e[r];
				n[r] = typeof a == "function" ? a() : this._recursiveCloneAndExecuteFunctions(a, t);
			}
			return n;
		}, Object.create(Object.getPrototypeOf(e))) : e);
	}
	isObjectOrArray(e) {
		return typeof e == "object" && !!e;
	}
	isObject(e) {
		return typeof e == "object" && !Array.isArray(e) && e !== null;
	}
	shallowCopy(e) {
		return Array.isArray(e) ? [...e] : { ...e };
	}
	_toLogObj(e, t = {}) {
		return e = e?.map((e) => this.runtime.isError(e) ? this._toErrorObject(e) : e), t = this.settings.argumentsArrayName == null ? e.length === 1 && !Array.isArray(e[0]) && this.runtime.isBuffer(e[0]) !== !0 && !(e[0] instanceof Date) ? typeof e[0] == "object" && e[0] != null ? {
			...e[0],
			...t
		} : {
			0: e[0],
			...t
		} : {
			...t,
			...e
		} : {
			...t,
			[this.settings.argumentsArrayName]: e
		}, t;
	}
	_cloneError(e) {
		let t = new e.constructor();
		return Object.getOwnPropertyNames(e).forEach((n) => {
			t[n] = e[n];
		}), t;
	}
	_toErrorObject(e) {
		return {
			nativeError: e,
			name: e.name ?? "Error",
			message: e.message,
			stack: this.runtime.getErrorTrace(e)
		};
	}
	_addMetaToLogObj(e, t, n) {
		return {
			...e,
			[this.settings.metaProperty]: this.runtime.getMeta(t, n, this.stackDepthLevel, this.settings.hideLogPositionForProduction, this.settings.name, this.settings.parentNames)
		};
	}
	_prettyFormatLogObjMeta(e) {
		if (e == null) return "";
		let t = this.settings.prettyLogTemplate, n = {};
		t.includes("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}") ? t = t.replace("{{yyyy}}.{{mm}}.{{dd}} {{hh}}:{{MM}}:{{ss}}:{{ms}}", "{{dateIsoStr}}") : this.settings.prettyLogTimeZone === "UTC" ? (n.yyyy = e?.date?.getUTCFullYear() ?? "----", n.mm = bc(e?.date?.getUTCMonth(), 2, 1), n.dd = bc(e?.date?.getUTCDate(), 2), n.hh = bc(e?.date?.getUTCHours(), 2), n.MM = bc(e?.date?.getUTCMinutes(), 2), n.ss = bc(e?.date?.getUTCSeconds(), 2), n.ms = bc(e?.date?.getUTCMilliseconds(), 3)) : (n.yyyy = e?.date?.getFullYear() ?? "----", n.mm = bc(e?.date?.getMonth(), 2, 1), n.dd = bc(e?.date?.getDate(), 2), n.hh = bc(e?.date?.getHours(), 2), n.MM = bc(e?.date?.getMinutes(), 2), n.ss = bc(e?.date?.getSeconds(), 2), n.ms = bc(e?.date?.getMilliseconds(), 3));
		let r = this.settings.prettyLogTimeZone === "UTC" ? e?.date : /* @__PURE__ */ new Date(e?.date?.getTime() - e?.date?.getTimezoneOffset() * 6e4);
		n.rawIsoStr = r?.toISOString(), n.dateIsoStr = r?.toISOString().replace("T", " ").replace("Z", ""), n.logLevelName = e?.logLevelName, n.fileNameWithLine = e?.path?.fileNameWithLine ?? "", n.filePathWithLine = e?.path?.filePathWithLine ?? "", n.fullFilePath = e?.path?.fullFilePath ?? "";
		let i = this.settings.parentNames?.join(this.settings.prettyErrorParentNamesSeparator);
		return i = i != null && e?.name != null ? i + this.settings.prettyErrorParentNamesSeparator : void 0, n.name = e?.name != null || i != null ? (i ?? "") + e?.name ?? "" : "", n.nameWithDelimiterPrefix = n.name.length > 0 ? this.settings.prettyErrorLoggerNameDelimiter + n.name : "", n.nameWithDelimiterSuffix = n.name.length > 0 ? n.name + this.settings.prettyErrorLoggerNameDelimiter : "", this.settings.overwrite?.addPlaceholders != null && this.settings.overwrite?.addPlaceholders(e, n), yc(this.settings, t, n);
	}
}, Fc = class extends Pc {
	constructor(e, t) {
		let n = typeof window < "u" && typeof document < "u", r = n ? window.chrome !== void 0 && window.CSS !== void 0 && window.CSS.supports("color", "green") : !1, i = n ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
		e ||= {}, e.stylePrettyLogs = e.stylePrettyLogs && n && !r ? !1 : e.stylePrettyLogs, super(e, t, i ? 4 : 5);
	}
	log(e, t, ...n) {
		return super.log(e, t, ...n);
	}
	silly(...e) {
		return super.log(0, "SILLY", ...e);
	}
	trace(...e) {
		return super.log(1, "TRACE", ...e);
	}
	debug(...e) {
		return super.log(2, "DEBUG", ...e);
	}
	info(...e) {
		return super.log(3, "INFO", ...e);
	}
	warn(...e) {
		return super.log(4, "WARN", ...e);
	}
	error(...e) {
		return super.log(5, "ERROR", ...e);
	}
	fatal(...e) {
		return super.log(6, "FATAL", ...e);
	}
	getSubLogger(e, t) {
		return super.getSubLogger(e, t);
	}
}, j = de({
	ChannelNumber: () => Rc,
	DeviceStatusEnum: () => Ic,
	Emitter: () => M,
	EmitterScope: () => Lc
}), Ic = /* @__PURE__ */ function(e) {
	return e[e.DeviceRestarting = 1] = "DeviceRestarting", e[e.DeviceDisconnected = 2] = "DeviceDisconnected", e[e.DeviceConnecting = 3] = "DeviceConnecting", e[e.DeviceReconnecting = 4] = "DeviceReconnecting", e[e.DeviceConnected = 5] = "DeviceConnected", e[e.DeviceConfiguring = 6] = "DeviceConfiguring", e[e.DeviceConfigured = 7] = "DeviceConfigured", e;
}({}), Lc = /* @__PURE__ */ function(e) {
	return e[e.MeshDevice = 1] = "MeshDevice", e[e.SerialConnection = 2] = "SerialConnection", e[e.NodeSerialConnection = 3] = "NodeSerialConnection", e[e.BleConnection = 4] = "BleConnection", e[e.HttpConnection = 5] = "HttpConnection", e;
}({}), M = /* @__PURE__ */ function(e) {
	return e[e.Constructor = 0] = "Constructor", e[e.SendText = 1] = "SendText", e[e.SendWaypoint = 2] = "SendWaypoint", e[e.SendPacket = 3] = "SendPacket", e[e.SendRaw = 4] = "SendRaw", e[e.SetConfig = 5] = "SetConfig", e[e.SetModuleConfig = 6] = "SetModuleConfig", e[e.ConfirmSetConfig = 7] = "ConfirmSetConfig", e[e.SetOwner = 8] = "SetOwner", e[e.SetChannel = 9] = "SetChannel", e[e.ConfirmSetChannel = 10] = "ConfirmSetChannel", e[e.ClearChannel = 11] = "ClearChannel", e[e.GetChannel = 12] = "GetChannel", e[e.GetAllChannels = 13] = "GetAllChannels", e[e.GetConfig = 14] = "GetConfig", e[e.GetModuleConfig = 15] = "GetModuleConfig", e[e.GetOwner = 16] = "GetOwner", e[e.Configure = 17] = "Configure", e[e.HandleFromRadio = 18] = "HandleFromRadio", e[e.HandleMeshPacket = 19] = "HandleMeshPacket", e[e.Connect = 20] = "Connect", e[e.Ping = 21] = "Ping", e[e.ReadFromRadio = 22] = "ReadFromRadio", e[e.WriteToRadio = 23] = "WriteToRadio", e[e.SetDebugMode = 24] = "SetDebugMode", e[e.GetMetadata = 25] = "GetMetadata", e[e.ResetNodes = 26] = "ResetNodes", e[e.Shutdown = 27] = "Shutdown", e[e.Reboot = 28] = "Reboot", e[e.RebootOta = 29] = "RebootOta", e[e.FactoryReset = 30] = "FactoryReset", e[e.EnterDfuMode = 31] = "EnterDfuMode", e[e.RemoveNodeByNum = 32] = "RemoveNodeByNum", e[e.SetCannedMessages = 33] = "SetCannedMessages", e[e.Disconnect = 34] = "Disconnect", e[e.ConnectionStatus = 35] = "ConnectionStatus", e;
}({}), Rc = /* @__PURE__ */ function(e) {
	return e[e.Primary = 0] = "Primary", e[e.Channel1 = 1] = "Channel1", e[e.Channel2 = 2] = "Channel2", e[e.Channel3 = 3] = "Channel3", e[e.Channel4 = 4] = "Channel4", e[e.Channel5 = 5] = "Channel5", e[e.Channel6 = 6] = "Channel6", e[e.Admin = 7] = "Admin", e;
}({}), zc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherWrapper.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DispatcherWrapper = class {
		constructor(e) {
			this._subscribe = (t) => e.subscribe(t), this._unsubscribe = (t) => e.unsubscribe(t), this._one = (t) => e.one(t), this._has = (t) => e.has(t), this._clear = () => e.clear(), this._count = () => e.count, this._onSubscriptionChange = () => e.onSubscriptionChange;
		}
		get onSubscriptionChange() {
			return this._onSubscriptionChange();
		}
		get count() {
			return this._count();
		}
		subscribe(e) {
			return this._subscribe(e);
		}
		sub(e) {
			return this.subscribe(e);
		}
		unsubscribe(e) {
			this._unsubscribe(e);
		}
		unsub(e) {
			this.unsubscribe(e);
		}
		one(e) {
			return this._one(e);
		}
		has(e) {
			return this._has(e);
		}
		clear() {
			this._clear();
		}
	};
}) }), Bc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/Subscription.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.Subscription = class {
		constructor(e, t) {
			this.handler = e, this.isOnce = t, this.isExecuted = !1;
		}
		execute(e, t, n) {
			if (!this.isOnce || !this.isExecuted) {
				this.isExecuted = !0;
				var r = this.handler;
				e ? setTimeout(() => {
					r.apply(t, n);
				}, 1) : r.apply(t, n);
			}
		}
	};
}) }), Vc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/management/EventManagement.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.EventManagement = class {
		constructor(e) {
			this.unsub = e, this.propagationStopped = !1;
		}
		stopPropagation() {
			this.propagationStopped = !0;
		}
	};
}) }), Hc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = zc(), n = Bc(), r = Vc();
	var i = class {
		constructor() {
			this._subscriptions = [];
		}
		get count() {
			return this._subscriptions.length;
		}
		get onSubscriptionChange() {
			return this._onSubscriptionChange ??= new a(), this._onSubscriptionChange.asEvent();
		}
		subscribe(e) {
			return e && (this._subscriptions.push(this.createSubscription(e, !1)), this.triggerSubscriptionChange()), () => {
				this.unsubscribe(e);
			};
		}
		sub(e) {
			return this.subscribe(e);
		}
		one(e) {
			return e && (this._subscriptions.push(this.createSubscription(e, !0)), this.triggerSubscriptionChange()), () => {
				this.unsubscribe(e);
			};
		}
		has(e) {
			return e ? this._subscriptions.some((t) => t.handler == e) : !1;
		}
		unsubscribe(e) {
			if (!e) return;
			let t = !1;
			for (let n = 0; n < this._subscriptions.length; n++) if (this._subscriptions[n].handler == e) {
				this._subscriptions.splice(n, 1), t = !0;
				break;
			}
			t && this.triggerSubscriptionChange();
		}
		unsub(e) {
			this.unsubscribe(e);
		}
		_dispatch(e, t, n) {
			for (let i of [...this._subscriptions]) {
				let a = new r.EventManagement(() => this.unsub(i.handler)), o = Array.prototype.slice.call(n);
				if (o.push(a), i.execute(e, t, o), this.cleanup(i), !e && a.propagationStopped) return { propagationStopped: !0 };
			}
			return e ? null : { propagationStopped: !1 };
		}
		createSubscription(e, t) {
			return new n.Subscription(e, t);
		}
		cleanup(e) {
			let t = !1;
			if (e.isOnce && e.isExecuted) {
				let n = this._subscriptions.indexOf(e);
				n > -1 && (this._subscriptions.splice(n, 1), t = !0);
			}
			t && this.triggerSubscriptionChange();
		}
		asEvent() {
			return this._wrap ??= new t.DispatcherWrapper(this), this._wrap;
		}
		clear() {
			this._subscriptions.length != 0 && (this._subscriptions.splice(0, this._subscriptions.length), this.triggerSubscriptionChange());
		}
		triggerSubscriptionChange() {
			this._onSubscriptionChange != null && this._onSubscriptionChange.dispatch(this.count);
		}
	};
	e.DispatcherBase = i;
	var a = class extends i {
		dispatch(e) {
			this._dispatch(!1, this, arguments);
		}
	};
	e.SubscriptionChangeEventDispatcher = a;
}) }), Uc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/DispatchError.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.DispatchError = class extends Error {
		constructor(e) {
			super(e);
		}
	};
}) }), Wc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/EventListBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.EventListBase = class {
		constructor() {
			this._events = {};
		}
		get(e) {
			let t = this._events[e];
			return t || (t = this.createDispatcher(), this._events[e] = t, t);
		}
		remove(e) {
			delete this._events[e];
		}
	};
}) }), Gc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/handling/HandlingBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.HandlingBase = class {
		constructor(e) {
			this.events = e;
		}
		one(e, t) {
			this.events.get(e).one(t);
		}
		has(e, t) {
			return this.events.get(e).has(t);
		}
		subscribe(e, t) {
			this.events.get(e).subscribe(t);
		}
		sub(e, t) {
			this.subscribe(e, t);
		}
		unsubscribe(e, t) {
			this.events.get(e).unsubscribe(t);
		}
		unsub(e, t) {
			this.unsubscribe(e, t);
		}
	};
}) }), Kc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/events/PromiseSubscription.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.PromiseSubscription = class {
		constructor(e, t) {
			this.handler = e, this.isOnce = t, this.isExecuted = !1;
		}
		async execute(e, t, n) {
			if (!this.isOnce || !this.isExecuted) {
				this.isExecuted = !0;
				var r = this.handler;
				if (e) {
					setTimeout(() => {
						r.apply(t, n);
					}, 1);
					return;
				}
				await r.apply(t, n);
			}
		}
	};
}) }), qc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/dispatching/PromiseDispatcherBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Kc(), n = Vc(), r = Hc(), i = Uc();
	e.PromiseDispatcherBase = class extends r.DispatcherBase {
		_dispatch(e, t, n) {
			throw new i.DispatchError("_dispatch not supported. Use _dispatchAsPromise.");
		}
		createSubscription(e, n) {
			return new t.PromiseSubscription(e, n);
		}
		async _dispatchAsPromise(e, t, r) {
			for (let i of [...this._subscriptions]) {
				let a = new n.EventManagement(() => this.unsub(i.handler)), o = Array.prototype.slice.call(r);
				if (o.push(a), await i.execute(e, t, o), this.cleanup(i), !e && a.propagationStopped) return { propagationStopped: !0 };
			}
			return e ? null : { propagationStopped: !1 };
		}
	};
}) }), Jc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-core@3.0.11/node_modules/ste-core/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.SubscriptionChangeEventDispatcher = e.HandlingBase = e.PromiseDispatcherBase = e.PromiseSubscription = e.DispatchError = e.EventManagement = e.EventListBase = e.DispatcherWrapper = e.DispatcherBase = e.Subscription = void 0;
	let t = Hc();
	Object.defineProperty(e, "DispatcherBase", {
		enumerable: !0,
		get: function() {
			return t.DispatcherBase;
		}
	}), Object.defineProperty(e, "SubscriptionChangeEventDispatcher", {
		enumerable: !0,
		get: function() {
			return t.SubscriptionChangeEventDispatcher;
		}
	});
	let n = Uc();
	Object.defineProperty(e, "DispatchError", {
		enumerable: !0,
		get: function() {
			return n.DispatchError;
		}
	});
	let r = zc();
	Object.defineProperty(e, "DispatcherWrapper", {
		enumerable: !0,
		get: function() {
			return r.DispatcherWrapper;
		}
	});
	let i = Wc();
	Object.defineProperty(e, "EventListBase", {
		enumerable: !0,
		get: function() {
			return i.EventListBase;
		}
	});
	let a = Vc();
	Object.defineProperty(e, "EventManagement", {
		enumerable: !0,
		get: function() {
			return a.EventManagement;
		}
	});
	let o = Gc();
	Object.defineProperty(e, "HandlingBase", {
		enumerable: !0,
		get: function() {
			return o.HandlingBase;
		}
	});
	let s = qc();
	Object.defineProperty(e, "PromiseDispatcherBase", {
		enumerable: !0,
		get: function() {
			return s.PromiseDispatcherBase;
		}
	});
	let c = Kc();
	Object.defineProperty(e, "PromiseSubscription", {
		enumerable: !0,
		get: function() {
			return c.PromiseSubscription;
		}
	});
	let l = Bc();
	Object.defineProperty(e, "Subscription", {
		enumerable: !0,
		get: function() {
			return l.Subscription;
		}
	});
}) }), Yc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventDispatcher.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Jc();
	e.SimpleEventDispatcher = class extends t.DispatcherBase {
		constructor() {
			super();
		}
		dispatch(e) {
			let n = this._dispatch(!1, this, arguments);
			if (n == null) throw new t.DispatchError("Got `null` back from dispatch.");
			return n;
		}
		dispatchAsync(e) {
			this._dispatch(!0, this, arguments);
		}
		asEvent() {
			return super.asEvent();
		}
	};
}) }), Xc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Jc(), n = Yc();
	e.SimpleEventList = class extends t.EventListBase {
		constructor() {
			super();
		}
		createDispatcher() {
			return new n.SimpleEventDispatcher();
		}
	};
}) }), Zc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/SimpleEventHandlingBase.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Jc(), n = Xc();
	e.SimpleEventHandlingBase = class extends t.HandlingBase {
		constructor() {
			super(new n.SimpleEventList());
		}
	};
}) }), Qc = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/NonUniformSimpleEventList.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	let t = Yc();
	e.NonUniformSimpleEventList = class {
		constructor() {
			this._events = {};
		}
		get(e) {
			if (this._events[e]) return this._events[e];
			let t = this.createDispatcher();
			return this._events[e] = t, t;
		}
		remove(e) {
			delete this._events[e];
		}
		createDispatcher() {
			return new t.SimpleEventDispatcher();
		}
	};
}) }), $c = /* @__PURE__ */ p({ "../../node_modules/.pnpm/ste-simple-events@3.0.11/node_modules/ste-simple-events/dist/index.js": ((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.NonUniformSimpleEventList = e.SimpleEventList = e.SimpleEventHandlingBase = e.SimpleEventDispatcher = void 0;
	let t = Yc();
	Object.defineProperty(e, "SimpleEventDispatcher", {
		enumerable: !0,
		get: function() {
			return t.SimpleEventDispatcher;
		}
	});
	let n = Zc();
	Object.defineProperty(e, "SimpleEventHandlingBase", {
		enumerable: !0,
		get: function() {
			return n.SimpleEventHandlingBase;
		}
	});
	let r = Qc();
	Object.defineProperty(e, "NonUniformSimpleEventList", {
		enumerable: !0,
		get: function() {
			return r.NonUniformSimpleEventList;
		}
	});
	let i = Xc();
	Object.defineProperty(e, "SimpleEventList", {
		enumerable: !0,
		get: function() {
			return i.SimpleEventList;
		}
	});
}) }), N = /* @__PURE__ */ pe($c(), 1), el = class {
	constructor() {
		this.onLogEvent = new N.SimpleEventDispatcher(), this.onFromRadio = new N.SimpleEventDispatcher(), this.onMeshPacket = new N.SimpleEventDispatcher(), this.onMyNodeInfo = new N.SimpleEventDispatcher(), this.onNodeInfoPacket = new N.SimpleEventDispatcher(), this.onChannelPacket = new N.SimpleEventDispatcher(), this.onConfigPacket = new N.SimpleEventDispatcher(), this.onModuleConfigPacket = new N.SimpleEventDispatcher(), this.onAtakPacket = new N.SimpleEventDispatcher(), this.onMessagePacket = new N.SimpleEventDispatcher(), this.onRemoteHardwarePacket = new N.SimpleEventDispatcher(), this.onPositionPacket = new N.SimpleEventDispatcher(), this.onUserPacket = new N.SimpleEventDispatcher(), this.onRoutingPacket = new N.SimpleEventDispatcher(), this.onDeviceMetadataPacket = new N.SimpleEventDispatcher(), this.onCannedMessageModulePacket = new N.SimpleEventDispatcher(), this.onWaypointPacket = new N.SimpleEventDispatcher(), this.onAudioPacket = new N.SimpleEventDispatcher(), this.onDetectionSensorPacket = new N.SimpleEventDispatcher(), this.onPingPacket = new N.SimpleEventDispatcher(), this.onIpTunnelPacket = new N.SimpleEventDispatcher(), this.onPaxcounterPacket = new N.SimpleEventDispatcher(), this.onSerialPacket = new N.SimpleEventDispatcher(), this.onStoreForwardPacket = new N.SimpleEventDispatcher(), this.onRangeTestPacket = new N.SimpleEventDispatcher(), this.onTelemetryPacket = new N.SimpleEventDispatcher(), this.onZpsPacket = new N.SimpleEventDispatcher(), this.onSimulatorPacket = new N.SimpleEventDispatcher(), this.onTraceRoutePacket = new N.SimpleEventDispatcher(), this.onNeighborInfoPacket = new N.SimpleEventDispatcher(), this.onAtakPluginPacket = new N.SimpleEventDispatcher(), this.onMapReportPacket = new N.SimpleEventDispatcher(), this.onPrivatePacket = new N.SimpleEventDispatcher(), this.onAtakForwarderPacket = new N.SimpleEventDispatcher(), this.onClientNotificationPacket = new N.SimpleEventDispatcher(), this.onDeviceStatus = new N.SimpleEventDispatcher(), this.onLogRecord = new N.SimpleEventDispatcher(), this.onMeshHeartbeat = new N.SimpleEventDispatcher(), this.onDeviceDebugLog = new N.SimpleEventDispatcher(), this.onPendingSettingsChange = new N.SimpleEventDispatcher(), this.onQueueStatus = new N.SimpleEventDispatcher();
	}
}, tl = /* @__PURE__ */ pe($c(), 1), nl = class {
	constructor() {
		this.queue = [], this.lock = !1, this.ackNotifier = new tl.SimpleEventDispatcher(), this.errorNotifier = new tl.SimpleEventDispatcher(), this.timeout = 6e4;
	}
	getState() {
		return this.queue;
	}
	clear() {
		this.queue = [];
	}
	push(e) {
		let t = {
			...e,
			sent: !1,
			added: /* @__PURE__ */ new Date(),
			promise: new Promise((t, n) => {
				this.ackNotifier.subscribe((n) => {
					e.id === n && (this.remove(e.id), t(n));
				}), this.errorNotifier.subscribe((t) => {
					e.id === t.id && (this.remove(e.id), n(t));
				}), setTimeout(() => {
					if (this.queue.findIndex((t) => t.id === e.id) !== -1) {
						this.remove(e.id);
						let r = x(O.ToRadioSchema, e.data);
						if (r.payloadVariant.case === "heartbeat" || r.payloadVariant.case === "wantConfigId") {
							t(e.id);
							return;
						}
						console.warn(`Packet ${e.id} of type ${r.payloadVariant.case} timed out`), n({
							id: e.id,
							error: O.Routing_Error.TIMEOUT
						});
					}
				}, this.timeout);
			})
		};
		this.queue.push(t);
	}
	remove(e) {
		this.lock ? setTimeout(() => this.remove(e), 100) : this.queue = this.queue.filter((t) => t.id !== e);
	}
	processAck(e) {
		this.ackNotifier.dispatch(e);
	}
	processError(e) {
		console.error(`Error received for packet ${e.id}: ${O.Routing_Error[e.error]}`), this.errorNotifier.dispatch(e);
	}
	wait(e) {
		let t = this.queue.find((t) => t.id === e);
		if (!t) throw Error("Packet does not exist");
		return t.promise;
	}
	async processQueue(e) {
		if (this.lock) return;
		this.lock = !0;
		let t = e.getWriter();
		try {
			for (; this.queue.filter((e) => !e.sent).length > 0;) {
				let e = this.queue.filter((e) => !e.sent)[0];
				if (e) {
					await new Promise((e) => setTimeout(e, 200));
					try {
						await t.write(e.data), e.sent = !0;
					} catch (n) {
						if (n?.code === "ECONNRESET" || n?.code === "ERR_INVALID_STATE") throw t.releaseLock(), this.lock = !1, n;
						console.error(`Error sending packet ${e.id}`, n);
					}
				}
			}
		} finally {
			t.releaseLock(), this.lock = !1;
		}
	}
}, rl = () => {
	let e = new Uint8Array([]), t = new TextDecoder();
	return new TransformStream({ transform(n, r) {
		e = new Uint8Array([...e, ...n]);
		let i = !1;
		for (; e.length !== 0 && !i;) {
			let n = e.findIndex((e) => e === 148);
			if (e[n + 1] === 195) {
				e.subarray(0, n).length && (r.enqueue({
					type: "debug",
					data: t.decode(e.subarray(0, n))
				}), e = e.subarray(n));
				let a = e[2], o = e[3];
				if (a !== void 0 && o !== void 0 && e.length >= 4 + (a << 8) + o) {
					let t = e.subarray(4, 4 + (a << 8) + o), n = t.findIndex((e) => e === 148);
					n !== -1 && t[n + 1] === 195 ? (console.warn(`⚠️ Malformed packet found, discarding: ${e.subarray(0, n - 1).toString()}`), e = e.subarray(n)) : (e = e.subarray(3 + (a << 8) + o + 1), r.enqueue({
						type: "packet",
						data: t
					}));
				} else i = !0;
			} else i = !0;
		}
	} });
}, il = () => new TransformStream({ transform(e, t) {
	let n = e.length, r = new Uint8Array([
		148,
		195,
		n >> 8 & 255,
		n & 255
	]);
	t.enqueue(new Uint8Array([...r, ...e]));
} }), al = class {
	constructor(e) {
		this.sendRaw = e, this.rxBuffer = [], this.txBuffer = [], this.textEncoder = new TextEncoder(), this.counter = 0;
	}
	async downloadFile(e) {
		return await this.sendCommand(D.XModem_Control.STX, this.textEncoder.encode(e), 0);
	}
	async uploadFile(e, t) {
		for (let e = 0; e < t.length; e += 128) this.txBuffer.push(t.slice(e, e + 128));
		return await this.sendCommand(D.XModem_Control.SOH, this.textEncoder.encode(e), 0);
	}
	async sendCommand(e, t, n, r) {
		let i = v(O.ToRadioSchema, { payloadVariant: {
			case: "xmodemPacket",
			value: {
				buffer: t,
				control: e,
				seq: n,
				crc16: r
			}
		} });
		return await this.sendRaw(y(O.ToRadioSchema, i));
	}
	async handlePacket(e) {
		switch (await new Promise((e) => setTimeout(e, 100)), e.control) {
			case D.XModem_Control.NUL: break;
			case D.XModem_Control.SOH: return this.counter = e.seq, this.validateCrc16(e) ? (this.rxBuffer[this.counter] = e.buffer, this.sendCommand(D.XModem_Control.ACK)) : await this.sendCommand(D.XModem_Control.NAK, void 0, e.seq);
			case D.XModem_Control.STX:
			case D.XModem_Control.EOT: break;
			case D.XModem_Control.ACK:
				if (this.counter++, this.txBuffer[this.counter - 1]) return this.sendCommand(D.XModem_Control.SOH, this.txBuffer[this.counter - 1], this.counter, be(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
				if (this.counter === this.txBuffer.length + 1) return this.sendCommand(D.XModem_Control.EOT);
				this.clear();
				break;
			case D.XModem_Control.NAK: return this.sendCommand(D.XModem_Control.SOH, this.txBuffer[this.counter], this.counter, be(this.txBuffer[this.counter - 1] ?? /* @__PURE__ */ new Uint8Array()));
			case D.XModem_Control.CAN:
				this.clear();
				break;
			case D.XModem_Control.CTRLZ:
		}
		return Promise.resolve(0);
	}
	validateCrc16(e) {
		return be(e.buffer) === e.crc16;
	}
	clear() {
		this.counter = 0, this.rxBuffer = [], this.txBuffer = [];
	}
}, ol = de({
	EventSystem: () => el,
	Queue: () => nl,
	Xmodem: () => al,
	fromDeviceStream: () => rl,
	toDeviceStream: () => il
}), sl = (e) => new WritableStream({ write(t) {
	switch (t.type) {
		case "status": {
			let { status: n, reason: r } = t.data;
			e.updateDeviceStatus(n), e.log.info(M[M.ConnectionStatus], `🔗 ${Ic[n]} ${r ? `(${r})` : ""}`);
			break;
		}
		case "debug": break;
		case "packet": {
			let n;
			try {
				n = x(O.FromRadioSchema, t.data);
			} catch (t) {
				e.log.error(M[M.HandleFromRadio], "⚠️  Received undecodable packet", t);
				break;
			}
			switch (e.events.onFromRadio.dispatch(n), n.payloadVariant.case) {
				case "packet":
					try {
						e.handleMeshPacket(n.payloadVariant.value);
					} catch (t) {
						e.log.error(M[M.HandleFromRadio], "⚠️  Unable to handle mesh packet", t);
					}
					break;
				case "myInfo":
					e.events.onMyNodeInfo.dispatch(n.payloadVariant.value), e.log.info(M[M.HandleFromRadio], "📱 Received Node info for this device");
					break;
				case "nodeInfo":
					e.log.info(M[M.HandleFromRadio], `📱 Received Node Info packet for node: ${n.payloadVariant.value.num}`), e.events.onNodeInfoPacket.dispatch(n.payloadVariant.value), n.payloadVariant.value.position && e.events.onPositionPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: Rc.Primary,
						data: n.payloadVariant.value.position
					}), n.payloadVariant.value.user && e.events.onUserPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: n.payloadVariant.value.num,
						to: n.payloadVariant.value.num,
						type: "direct",
						channel: Rc.Primary,
						data: n.payloadVariant.value.user
					});
					break;
				case "config":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(M[M.HandleFromRadio], `💾 Received Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(M[M.HandleFromRadio], "⚠️ Received Config packet of variant: UNK"), e.events.onConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "logRecord":
					e.log.trace(M[M.HandleFromRadio], "Received onLogRecord"), e.events.onLogRecord.dispatch(n.payloadVariant.value);
					break;
				case "configCompleteId":
					n.payloadVariant.value !== e.configId && e.log.error(M[M.HandleFromRadio], `❌ Invalid config id received from device, expected ${e.configId} but received ${n.payloadVariant.value}`), e.log.info(M[M.HandleFromRadio], `⚙️ Valid config id received from device: ${e.configId}`), e.updateDeviceStatus(Ic.DeviceConfigured);
					break;
				case "rebooted":
					e.configure().catch(() => {});
					break;
				case "moduleConfig":
					n.payloadVariant.value.payloadVariant.case ? e.log.trace(M[M.HandleFromRadio], `💾 Received Module Config packet of variant: ${n.payloadVariant.value.payloadVariant.case}`) : e.log.warn(M[M.HandleFromRadio], "⚠️ Received Module Config packet of variant: UNK"), e.events.onModuleConfigPacket.dispatch(n.payloadVariant.value);
					break;
				case "channel":
					e.log.trace(M[M.HandleFromRadio], `🔐 Received Channel: ${n.payloadVariant.value.index}`), e.events.onChannelPacket.dispatch(n.payloadVariant.value);
					break;
				case "queueStatus":
					e.log.trace(M[M.HandleFromRadio], `🚧 Received Queue Status: ${n.payloadVariant.value}`), e.events.onQueueStatus.dispatch(n.payloadVariant.value);
					break;
				case "xmodemPacket":
					e.xModem.handlePacket(n.payloadVariant.value);
					break;
				case "metadata":
					Number.parseFloat(n.payloadVariant.value.firmwareVersion) < _c.minFwVer && e.log.fatal(M[M.HandleFromRadio], `Device firmware outdated. Min supported: ${_c.minFwVer} got : ${n.payloadVariant.value.firmwareVersion}`), e.log.debug(M[M.GetMetadata], "🏷️ Received metadata packet"), e.events.onDeviceMetadataPacket.dispatch({
						id: n.id,
						rxTime: /* @__PURE__ */ new Date(),
						from: 0,
						to: 0,
						type: "direct",
						channel: Rc.Primary,
						data: n.payloadVariant.value
					});
					break;
				case "mqttClientProxyMessage": break;
				case "clientNotification":
					e.log.trace(M[M.HandleFromRadio], `📣 Received ClientNotification: ${n.payloadVariant.value.message}`), e.events.onClientNotificationPacket.dispatch(n.payloadVariant.value);
					break;
				default: e.log.warn(M[M.HandleFromRadio], `⚠️ Unhandled payload variant: ${n.payloadVariant.case}`);
			}
		}
	}
} }), cl = class {
	constructor(e, t) {
		this.log = new Fc({
			name: "iMeshDevice",
			prettyLogTemplate: "{{hh}}:{{MM}}:{{ss}}:{{ms}}	{{logLevelName}}	[{{name}}]	"
		}), this.transport = e, this.deviceStatus = Ic.DeviceDisconnected, this.isConfigured = !1, this.pendingSettingsChanges = !1, this.myNodeInfo = v(O.MyNodeInfoSchema), this.configId = t ?? this.generateRandId(), this.queue = new nl(), this.events = new el(), this.xModem = new al(this.sendRaw.bind(this)), this.events.onDeviceStatus.subscribe((e) => {
			this.deviceStatus = e, e === Ic.DeviceConfigured ? this.isConfigured = !0 : e === Ic.DeviceConfiguring ? this.isConfigured = !1 : e === Ic.DeviceDisconnected && (this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete());
		}), this.events.onMyNodeInfo.subscribe((e) => {
			this.myNodeInfo = e;
		}), this.events.onPendingSettingsChange.subscribe((e) => {
			this.pendingSettingsChanges = e;
		}), this.transport.fromDevice.pipeTo(sl(this));
	}
	async sendText(e, t, n, r, i, a) {
		this.log.debug(M[M.SendText], `📤 Sending message to ${t ?? "broadcast"} on channel ${r?.toString() ?? 0}`);
		let o = new TextEncoder();
		return await this.sendPacket(o.encode(e), E.PortNum.TEXT_MESSAGE_APP, t ?? "broadcast", r, n, !1, !0, i, a);
	}
	sendWaypoint(e, t, n) {
		return this.log.debug(M[M.SendWaypoint], `📤 Sending waypoint to ${t} on channel ${n?.toString() ?? 0}`), e.id = this.generateRandId(), this.sendPacket(y(O.WaypointSchema, e), E.PortNum.WAYPOINT_APP, t, n, !0, !1);
	}
	async sendPacket(e, t, n, r = Rc.Primary, i = !0, a = !0, o = !1, s, c) {
		this.log.trace(M[M.SendPacket], `📤 Sending ${E.PortNum[t]} to ${n}`);
		let l = v(O.MeshPacketSchema, {
			payloadVariant: {
				case: "decoded",
				value: {
					payload: e,
					portnum: t,
					wantResponse: a,
					emoji: c,
					replyId: s,
					dest: 0,
					requestId: 0,
					source: 0
				}
			},
			from: this.myNodeInfo.myNodeNum,
			to: n === "broadcast" ? _c.broadcastNum : n === "self" ? this.myNodeInfo.myNodeNum : n,
			id: this.generateRandId(),
			wantAck: i,
			channel: r
		}), u = v(O.ToRadioSchema, { payloadVariant: {
			case: "packet",
			value: l
		} });
		return o && (l.rxTime = Math.trunc(Date.now() / 1e3), this.handleMeshPacket(l)), await this.sendRaw(y(O.ToRadioSchema, u), l.id);
	}
	async sendRaw(e, t = this.generateRandId()) {
		if (e.length > 512) throw Error("Message longer than 512 bytes, it will not be sent!");
		return this.queue.push({
			id: t,
			data: e
		}), await this.queue.processQueue(this.transport.toDevice), this.queue.wait(t);
	}
	async setConfig(e) {
		this.log.debug(M[M.SetConfig], `⚙️ Setting config, Variant: ${e.payloadVariant.case ?? "Unknown"}`), this.pendingSettingsChanges || await this.beginEditSettings();
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setConfig",
			value: e
		} });
		return this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async setModuleConfig(e) {
		this.log.debug(M[M.SetModuleConfig], "⚙️ Setting module config");
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setModuleConfig",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async setCannedMessages(e) {
		this.log.debug(M[M.SetCannedMessages], "⚙️ Setting CannedMessages");
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setCannedMessageModuleMessages",
			value: e.messages
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async setOwner(e) {
		this.log.debug(M[M.SetOwner], "👤 Setting owner");
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setOwner",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async setChannel(e) {
		this.log.debug(M[M.SetChannel], `📻 Setting Channel: ${e.index}`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async enterDfuMode() {
		this.log.debug(M[M.EnterDfuMode], "🔌 Entering DFU mode");
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "enterDfuModeRequest",
			value: !0
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	async setPosition(e) {
		return await this.sendPacket(y(O.PositionSchema, e), E.PortNum.POSITION_APP, "self");
	}
	async setFixedPosition(e, t) {
		let n = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setFixedPosition",
			value: v(O.PositionSchema, {
				latitudeI: Math.floor(e / 1e-7),
				longitudeI: Math.floor(t / 1e-7)
			})
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, n), E.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async removeFixedPosition() {
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "removeFixedPosition",
			value: !0
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self", 0, !0, !1);
	}
	async getChannel(e) {
		this.log.debug(M[M.GetChannel], `📻 Requesting Channel: ${e}`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "getChannelRequest",
			value: e + 1
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async getConfig(e) {
		this.log.debug(M[M.GetConfig], "⚙️ Requesting config");
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "getConfigRequest",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async getModuleConfig(e) {
		this.log.debug(M[M.GetModuleConfig], "⚙️ Requesting module config");
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "getModuleConfigRequest",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async getOwner() {
		this.log.debug(M[M.GetOwner], "👤 Requesting owner");
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "getOwnerRequest",
			value: !0
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	async getMetadata(e) {
		this.log.debug(M[M.GetMetadata], `🏷️ Requesting metadata from ${e}`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "getDeviceMetadataRequest",
			value: !0
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, e, Rc.Admin);
	}
	async clearChannel(e) {
		this.log.debug(M[M.ClearChannel], `📻 Clearing Channel ${e}`);
		let t = v(ri.ChannelSchema, {
			index: e,
			role: ri.Channel_Role.DISABLED
		}), n = v(A.AdminMessageSchema, { payloadVariant: {
			case: "setChannel",
			value: t
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, n), E.PortNum.ADMIN_APP, "self");
	}
	async beginEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!0);
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "beginEditSettings",
			value: !0
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	async commitEditSettings() {
		this.events.onPendingSettingsChange.dispatch(!1);
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "commitEditSettings",
			value: !0
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	async resetNodes() {
		this.log.debug(M[M.ResetNodes], "📻 Resetting NodeDB");
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "nodedbReset",
			value: 1
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	async removeNodeByNum(e) {
		this.log.debug(M[M.RemoveNodeByNum], `📻 Removing Node ${e} from NodeDB`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "removeByNodenum",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async shutdown(e) {
		this.log.debug(M[M.Shutdown], `🔌 Shutting down ${e > 2 ? "now" : `in ${e} seconds`}`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "shutdownSeconds",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async reboot(e) {
		this.log.debug(M[M.Reboot], `🔌 Rebooting node ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "rebootSeconds",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async rebootOta(e) {
		this.log.debug(M[M.RebootOta], `🔌 Rebooting into OTA mode ${e === 0 ? "now" : `in ${e} seconds`}`);
		let t = v(A.AdminMessageSchema, { payloadVariant: {
			case: "rebootOtaSeconds",
			value: e
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, t), E.PortNum.ADMIN_APP, "self");
	}
	async factoryResetDevice() {
		this.log.debug(M[M.FactoryReset], "♻️ Factory resetting device");
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetDevice",
			value: 1
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	async factoryResetConfig() {
		this.log.debug(M[M.FactoryReset], "♻️ Factory resetting config");
		let e = v(A.AdminMessageSchema, { payloadVariant: {
			case: "factoryResetConfig",
			value: 1
		} });
		return await this.sendPacket(y(A.AdminMessageSchema, e), E.PortNum.ADMIN_APP, "self");
	}
	configure() {
		this.log.debug(M[M.Configure], "⚙️ Requesting device configuration"), this.updateDeviceStatus(Ic.DeviceConfiguring);
		let e = v(O.ToRadioSchema, { payloadVariant: {
			case: "wantConfigId",
			value: this.configId
		} });
		return this.sendRaw(y(O.ToRadioSchema, e)).catch((e) => {
			throw this.deviceStatus === Ic.DeviceDisconnected ? Error("Device connection lost") : e;
		});
	}
	heartbeat() {
		this.log.debug(M[M.Ping], "❤️ Send heartbeat ping to radio");
		let e = v(O.ToRadioSchema, { payloadVariant: {
			case: "heartbeat",
			value: {}
		} });
		return this.sendRaw(y(O.ToRadioSchema, e));
	}
	setHeartbeatInterval(e) {
		this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this._heartbeatIntervalId = setInterval(() => {
			this.heartbeat().catch((e) => {
				this.log.error(M[M.Ping], `⚠️ Unable to send heartbeat: ${e.message}`);
			});
		}, e);
	}
	async traceRoute(e) {
		let t = v(O.RouteDiscoverySchema, { route: [] });
		return await this.sendPacket(y(O.RouteDiscoverySchema, t), E.PortNum.TRACEROUTE_APP, e);
	}
	async requestPosition(e) {
		return await this.sendPacket(/* @__PURE__ */ new Uint8Array(), E.PortNum.POSITION_APP, e);
	}
	updateDeviceStatus(e) {
		e !== this.deviceStatus && this.events.onDeviceStatus.dispatch(e);
	}
	generateRandId() {
		let e = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1));
		if (!e[0]) throw Error("Cannot generate CSPRN");
		return Math.floor(e[0] * 2 ** -32 * 1e9);
	}
	complete() {
		this.queue.clear();
	}
	async disconnect() {
		this.log.debug(M[M.Disconnect], "🔌 Disconnecting from device"), this._heartbeatIntervalId !== void 0 && clearInterval(this._heartbeatIntervalId), this.complete(), await this.transport.toDevice.close(), await this.transport.disconnect();
	}
	handleMeshPacket(e) {
		switch (this.events.onMeshPacket.dispatch(e), e.from !== this.myNodeInfo.myNodeNum && this.events.onMeshHeartbeat.dispatch(/* @__PURE__ */ new Date()), e.payloadVariant.case) {
			case "decoded":
				this.handleDecodedPacket(e.payloadVariant.value, e);
				break;
			case "encrypted":
				this.log.debug(M[M.HandleMeshPacket], "🔐 Device received encrypted data packet, ignoring.");
				break;
			default: throw Error(`Unhandled case ${e.payloadVariant.case}`);
		}
	}
	handleDecodedPacket(e, t) {
		let n, r, i = {
			id: t.id,
			rxTime: /* @__PURE__ */ new Date(t.rxTime * 1e3),
			type: t.to === _c.broadcastNum ? "broadcast" : "direct",
			from: t.from,
			to: t.to,
			channel: t.channel
		};
		switch (this.log.trace(M[M.HandleMeshPacket], `📦 Received ${E.PortNum[e.portnum]} packet`), e.portnum) {
			case E.PortNum.TEXT_MESSAGE_APP:
				this.events.onMessagePacket.dispatch({
					...i,
					data: new TextDecoder().decode(e.payload)
				});
				break;
			case E.PortNum.REMOTE_HARDWARE_APP:
				this.events.onRemoteHardwarePacket.dispatch({
					...i,
					data: x(tc.HardwareMessageSchema, e.payload)
				});
				break;
			case E.PortNum.POSITION_APP:
				this.events.onPositionPacket.dispatch({
					...i,
					data: x(O.PositionSchema, e.payload)
				});
				break;
			case E.PortNum.NODEINFO_APP:
				this.events.onUserPacket.dispatch({
					...i,
					data: x(O.UserSchema, e.payload)
				});
				break;
			case E.PortNum.ROUTING_APP:
				switch (r = x(O.RoutingSchema, e.payload), this.events.onRoutingPacket.dispatch({
					...i,
					data: r
				}), r.variant.case) {
					case "errorReason":
						r.variant.value === O.Routing_Error.NONE ? this.queue.processAck(e.requestId) : this.queue.processError({
							id: e.requestId,
							error: r.variant.value
						});
						break;
					case "routeReply":
					case "routeRequest": break;
					default: throw Error(`Unhandled case ${r.variant.case}`);
				}
				break;
			case E.PortNum.ADMIN_APP:
				switch (n = x(A.AdminMessageSchema, e.payload), n.payloadVariant.case) {
					case "getChannelResponse":
						this.events.onChannelPacket.dispatch(n.payloadVariant.value);
						break;
					case "getOwnerResponse":
						this.events.onUserPacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					case "getConfigResponse":
						this.events.onConfigPacket.dispatch(n.payloadVariant.value);
						break;
					case "getModuleConfigResponse":
						this.events.onModuleConfigPacket.dispatch(n.payloadVariant.value);
						break;
					case "getDeviceMetadataResponse":
						this.log.debug(M[M.GetMetadata], `🏷️ Received metadata packet from ${e.source}`), this.events.onDeviceMetadataPacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					case "getCannedMessageModuleMessagesResponse":
						this.log.debug(M[M.GetMetadata], "🥫 Received CannedMessage Module Messages response packet"), this.events.onCannedMessageModulePacket.dispatch({
							...i,
							data: n.payloadVariant.value
						});
						break;
					default: this.log.error(M[M.HandleMeshPacket], `⚠️ Received unhandled AdminMessage, type ${n.payloadVariant.case ?? "undefined"}`, e.payload);
				}
				break;
			case E.PortNum.WAYPOINT_APP:
				this.events.onWaypointPacket.dispatch({
					...i,
					data: x(O.WaypointSchema, e.payload)
				});
				break;
			case E.PortNum.AUDIO_APP:
				this.events.onAudioPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.DETECTION_SENSOR_APP:
				this.events.onDetectionSensorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.REPLY_APP:
				this.events.onPingPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.IP_TUNNEL_APP:
				this.events.onIpTunnelPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.PAXCOUNTER_APP:
				this.events.onPaxcounterPacket.dispatch({
					...i,
					data: x(Ws.PaxcountSchema, e.payload)
				});
				break;
			case E.PortNum.SERIAL_APP:
				this.events.onSerialPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.STORE_FORWARD_APP:
				this.events.onStoreForwardPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.RANGE_TEST_APP:
				this.events.onRangeTestPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.TELEMETRY_APP:
				this.events.onTelemetryPacket.dispatch({
					...i,
					data: x(za.TelemetrySchema, e.payload)
				});
				break;
			case E.PortNum.ZPS_APP:
				this.events.onZpsPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.SIMULATOR_APP:
				this.events.onSimulatorPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.TRACEROUTE_APP:
				this.events.onTraceRoutePacket.dispatch({
					...i,
					data: x(O.RouteDiscoverySchema, e.payload)
				});
				break;
			case E.PortNum.NEIGHBORINFO_APP:
				this.events.onNeighborInfoPacket.dispatch({
					...i,
					data: x(O.NeighborInfoSchema, e.payload)
				});
				break;
			case E.PortNum.ATAK_PLUGIN:
				this.events.onAtakPluginPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.MAP_REPORT_APP:
				this.events.onMapReportPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.PRIVATE_APP:
				this.events.onPrivatePacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			case E.PortNum.ATAK_FORWARDER:
				this.events.onAtakForwarderPacket.dispatch({
					...i,
					data: e.payload
				});
				break;
			default: throw Error(`Unhandled case ${e.portnum}`);
		}
	}
}, ll = /* @__PURE__ */ new Map();
async function ul(e, t) {
	(e.readable || e.writable) && (await ll.get(e)?.disconnect(), await dl(e)), await e.open({ baudRate: t });
}
async function dl(e) {
	if (e) try {
		e.readable && !e.readable.locked && await e.readable.cancel().catch(() => {}), e.writable && !e.writable.locked && await e.writable.abort().catch(() => {}), (e.readable || e.writable) && await e.close();
	} catch {}
}
var fl = class e {
	static async create(t = 115200) {
		let n = await navigator.serial.requestPort();
		return await ul(n, t), new e(n);
	}
	static async createFromPort(t, n = 115200) {
		return await ul(t, n), new e(t);
	}
	constructor(e) {
		if (!e.readable || !e.writable) throw Error("Stream not accessible");
		this.connection = e, this.lastStatus = j.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.abort = new AbortController(), ll.set(e, this);
		let t = ol.toDeviceStream();
		this.pipe = t.readable.pipeTo(e.writable, { signal: this.abort.signal }).catch(() => {
			this.abort.signal.aborted || this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "write-error");
		}), this._toDevice = t.writable, this._fromDevice = new ReadableStream({
			start: async (t) => {
				this.ctrl = t, this.emitStatus(j.DeviceStatusEnum.DeviceConnecting), this.reader = e.readable.pipeThrough(ol.fromDeviceStream()).getReader(), this.onOsDisconnect = (t) => t.port === e && this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "serial-disconnected"), navigator.serial.addEventListener("disconnect", this.onOsDisconnect), this.emitStatus(j.DeviceStatusEnum.DeviceConnected);
				try {
					for (;;) {
						let { value: e, done: n } = await this.reader.read();
						if (n) break;
						t.enqueue(e);
					}
					t.close();
				} catch (e) {
					if (!this.closingByUser) {
						this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "read-error");
						try {
							t.error(e instanceof Error ? e : Error(String(e)));
						} catch {}
					}
				} finally {
					try {
						this.reader.releaseLock();
					} catch {}
					navigator.serial.removeEventListener("disconnect", this.onOsDisconnect);
				}
			},
			cancel: () => this.disconnect()
		});
	}
	get toDevice() {
		return this._toDevice;
	}
	get fromDevice() {
		return this._fromDevice;
	}
	emitStatus(e, t) {
		if (e !== this.lastStatus) {
			this.lastStatus = e;
			try {
				this.ctrl?.enqueue({
					type: "status",
					data: {
						status: e,
						reason: t
					}
				});
			} catch {}
		}
	}
	async disconnect() {
		if (this.closed) return this.closed;
		this.closingByUser = !0;
		let e = this.connection;
		return this.closed = (async () => {
			let t = (e) => Promise.race([Promise.resolve(e).catch(() => {}), new Promise((e) => setTimeout(e, 1500))]);
			this.abort.abort(), await t(this.reader?.cancel()), await t(this.pipe), await t(dl(e)), ll.delete(e), this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "user");
		})(), this.closed;
	}
};
// node_modules/@meshtastic/transport-web-bluetooth/dist/mod.js
function pl(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var ml = class e {
	static {
		this.ToRadioUuid = "f75c76d2-129e-4dad-a1dd-7866124401e7";
	}
	static {
		this.FromRadioUuid = "2c55e69e-4993-11ed-b878-0242ac120002";
	}
	static {
		this.FromNumUuid = "ed9da18c-a800-4f66-a670-aa7547e34453";
	}
	static {
		this.ServiceUuid = "6ba1b218-15a8-461f-9fa8-5dcae273eafd";
	}
	static async create() {
		let t = await navigator.bluetooth.requestDevice({ filters: [{ services: [e.ServiceUuid] }] });
		return await e.prepareConnection(t);
	}
	static async createFromDevice(t) {
		return await e.prepareConnection(t);
	}
	static async prepareConnection(t) {
		let n = await t.gatt?.connect();
		if (!n) throw Error("Failed to connect to GATT server");
		let r = await n.getPrimaryService(e.ServiceUuid), i = await r.getCharacteristic(e.ToRadioUuid), a = await r.getCharacteristic(e.FromRadioUuid), o = await r.getCharacteristic(e.FromNumUuid);
		if (!i || !a || !o) throw Error("Failed to find required characteristics");
		return new e(i, a, o, n);
	}
	constructor(e, t, n, r) {
		this.lastStatus = j.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.reading = !1, this.onGattDisconnected = () => {
			this.closingByUser || this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "gatt-disconnected");
		}, this.onFromNumChanged = () => {
			this.readFromRadio();
		}, this.toRadioCharacteristic = e, this.fromRadioCharacteristic = t, this.fromNumCharacteristic = n, this.gattServer = r, this._fromDevice = new ReadableStream({ start: async (e) => {
			this.fromDeviceController = e, this.emitStatus(j.DeviceStatusEnum.DeviceConnecting), this.gattServer.device.addEventListener("gattserverdisconnected", this.onGattDisconnected);
			try {
				await this.fromNumCharacteristic.startNotifications(), this.fromNumCharacteristic.addEventListener("characteristicvaluechanged", this.onFromNumChanged), this.emitStatus(j.DeviceStatusEnum.DeviceConnected), this.readFromRadio();
			} catch {
				this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "notify-failed"), this.gattServer.device.removeEventListener("gattserverdisconnected", this.onGattDisconnected);
			}
		} }), this._toDevice = new WritableStream({ write: async (e) => {
			try {
				let t = pl(e);
				await this.toRadioCharacteristic.writeValue(t), this.readFromRadio();
			} catch (e) {
				throw this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "write-error"), e;
			}
		} });
	}
	get toDevice() {
		return this._toDevice;
	}
	get fromDevice() {
		return this._fromDevice;
	}
	disconnect() {
		try {
			this.closingByUser = !0, this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "user");
			try {
				this.fromNumCharacteristic.stopNotifications?.();
			} catch {}
			this.fromNumCharacteristic.removeEventListener("characteristicvaluechanged", this.onFromNumChanged), this.gattServer.device.removeEventListener("gattserverdisconnected", this.onGattDisconnected), this.gattServer.disconnect();
		} finally {
			this.closingByUser = !1;
		}
		return Promise.resolve();
	}
	async readFromRadio() {
		if (!this.reading) {
			this.reading = !0;
			try {
				let e = !0;
				for (; e && this.fromRadioCharacteristic;) {
					let t = await this.fromRadioCharacteristic.readValue();
					t.byteLength === 0 ? e = !1 : this.enqueue({
						type: "packet",
						data: new Uint8Array(t.buffer)
					});
				}
			} catch (e) {
				throw this.closingByUser || this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "read-error"), e;
			} finally {
				this.reading = !1;
			}
		}
	}
	emitStatus(e, t) {
		e !== this.lastStatus && (this.lastStatus = e, this.fromDeviceController?.enqueue({
			type: "status",
			data: {
				status: e,
				reason: t
			}
		}));
	}
	enqueue(e) {
		this.fromDeviceController?.enqueue(e);
	}
}, hl = 3e3, gl = 7e3, _l = 4e3;
function vl(e) {
	return e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : e.slice().buffer;
}
var yl = class e {
	static async create(t, n) {
		let r = `${n ? "https" : "http"}://${t}`;
		return await fetch(`${r}/api/v1/toradio`, { method: "OPTIONS" }), new e(r);
	}
	constructor(e) {
		this.lastStatus = j.DeviceStatusEnum.DeviceDisconnected, this.closingByUser = !1, this.url = e, this.receiveBatchRequests = !1, this.fetchInterval = hl, this.fetching = !1, this._toDevice = new WritableStream({ write: async (e) => {
			try {
				await this.writeToRadio(e);
			} catch (e) {
				if (!this.closingByUser) {
					this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
					return;
				}
				throw e;
			}
		} }), this._fromDevice = new ReadableStream({
			start: (e) => {
				this.fromDeviceController = e, this.emitStatus(j.DeviceStatusEnum.DeviceConnecting), this.safePoll(), this.interval = setInterval(() => void this.safePoll(), this.fetchInterval);
			},
			cancel: () => {
				this.interval && clearInterval(this.interval), this.interval = void 0;
			}
		});
	}
	async readFromRadio() {
		let e = /* @__PURE__ */ new ArrayBuffer(1);
		for (; e.byteLength > 0;) {
			let t = new AbortController();
			this.inflightReadController = t;
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(gl)]);
			try {
				let t = await fetch(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
					method: "GET",
					headers: { Accept: "application/x-protobuf" },
					signal: n
				});
				if (!t.ok) throw Error(`fromradio ${t.status} ${t.statusText}`);
				this.emitStatus(j.DeviceStatusEnum.DeviceConnected), e = await t.arrayBuffer(), e.byteLength > 0 && this.fromDeviceController?.enqueue({
					type: "packet",
					data: new Uint8Array(e)
				});
			} finally {
				this.inflightReadController = void 0;
			}
		}
	}
	async writeToRadio(e) {
		try {
			let t = await fetch(`${this.url}/api/v1/toradio`, {
				method: "PUT",
				headers: { "Content-Type": "application/x-protobuf" },
				body: vl(e),
				signal: AbortSignal.timeout(_l)
			});
			if (!t.ok) throw Error(`toradio ${t.status} ${t.statusText}`);
		} catch (e) {
			if (!this.closingByUser) {
				this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
				return;
			}
			throw e;
		}
	}
	get toDevice() {
		return this._toDevice;
	}
	get fromDevice() {
		return this._fromDevice;
	}
	disconnect() {
		this.closingByUser = !0, this.interval && clearInterval(this.interval), this.interval = void 0, this.fetching = !1;
		try {
			this.inflightReadController?.abort();
		} catch {}
		return this.inflightReadController = void 0, this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, "user"), Promise.resolve();
	}
	emitStatus(e, t) {
		e !== this.lastStatus && (this.lastStatus = e, this.fromDeviceController?.enqueue({
			type: "status",
			data: {
				status: e,
				reason: t
			}
		}));
	}
	isTimeoutOrAbort(e) {
		return e instanceof DOMException && (e.name === "AbortError" || e.name === "TimeoutError") || e instanceof Error && (e.name === "AbortError" || e.name === "TimeoutError");
	}
	async safePoll() {
		if (!this.fetching) {
			this.fetching = !0;
			try {
				await this.readFromRadio();
			} catch (e) {
				this.closingByUser || this.emitStatus(j.DeviceStatusEnum.DeviceDisconnected, this.isTimeoutOrAbort(e) ? "read-timeout" : "read-error");
			} finally {
				this.fetching = !1;
			}
		}
	}
};
// node_modules/@bufbuild/protobuf/dist/esm/is-message.js
function bl(e, t) {
	return typeof e == "object" && e && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 || t.typeName === e.$typeName : !1;
}
// node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var P;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(P ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/wire/varint.js
function xl() {
	let e = this.buf, t = this.pos, n = 0, r = 0;
	for (let i = 0; i < 28; i += 7) {
		let a = e[t++];
		if (n |= (a & 127) << i, !(a & 128)) {
			this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
			return;
		}
	}
	let i = e[t++];
	if (n |= (i & 15) << 28, r = (i & 112) >> 4, !(i & 128)) this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
	else {
		for (let i = 3; i <= 31; i += 7) {
			let a = e[t++];
			if (r |= (a & 127) << i, !(a & 128)) {
				this.pos = t, this.assertBounds(), this.varint64Lo = n, this.varint64Hi = r;
				return;
			}
		}
		throw Error("invalid varint");
	}
}
var Sl = 4294967296;
function Cl(e) {
	let t = e[0] === "-";
	t && (e = e.slice(1));
	let n = 1e6, r = 0, i = 0;
	function a(t, a) {
		let o = Number(e.slice(t, a));
		i *= n, r = r * n + o, r >= Sl && (i += r / Sl | 0, r %= Sl);
	}
	return a(-24, -18), a(-18, -12), a(-12, -6), a(-6), t ? Ol(r, i) : Dl(r, i);
}
function wl(e, t) {
	let n = Dl(e, t), r = n.hi & 0x80000000;
	r && (n = Ol(n.lo, n.hi));
	let i = Tl(n.lo, n.hi);
	return r ? "-" + i : i;
}
function Tl(e, t) {
	if ({lo: e, hi: t} = El(e, t), t <= 2097151) return String(Sl * t + e);
	let n = e & 0xffffff, r = (e >>> 24 | t << 8) & 0xffffff, i = t >> 16 & 65535, a = n + r * 6777216 + i * 6710656, o = r + i * 8147497, s = i * 2, c = 1e7;
	return a >= c && (o += Math.floor(a / c), a %= c), o >= c && (s += Math.floor(o / c), o %= c), s.toString() + kl(o) + kl(a);
}
function El(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function Dl(e, t) {
	return {
		lo: e | 0,
		hi: t | 0
	};
}
function Ol(e, t) {
	return t = ~t, e ? e = ~e + 1 : t += 1, Dl(e, t);
}
var kl = (e) => {
	let t = String(e);
	return "0000000".slice(t.length) + t;
};
function Al(e, t) {
	if (e >>> 0 < 128) t.push(e);
	else if (e >= 0) {
		for (; e > 127;) t.push(e & 127 | 128), e >>>= 7;
		t.push(e);
	} else {
		for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e >>= 7;
		t.push(1);
	}
}
function jl() {
	let e = this.buf[this.pos++];
	if (!(e & 128)) return this.assertBounds(), e;
	let t = e & 127;
	if (e = this.buf[this.pos++], t |= (e & 127) << 7, !(e & 128) || (e = this.buf[this.pos++], t |= (e & 127) << 14, !(e & 128)) || (e = this.buf[this.pos++], t |= (e & 127) << 21, !(e & 128))) return this.assertBounds(), t;
	e = this.buf[this.pos++], t |= (e & 15) << 28;
	for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
	if (e & 128) throw Error("invalid varint");
	return this.assertBounds(), t >>> 0;
}
// node_modules/@bufbuild/protobuf/dist/esm/proto-int64.js
var F = /*@__PURE__*/ Ml();
function Ml() {
	let e = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
	if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (globalThis.Deno || globalThis.Bun || typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
		let t = BigInt("-9223372036854775808"), n = BigInt("9223372036854775807"), r = BigInt("0"), i = BigInt("18446744073709551615");
		return {
			zero: BigInt(0),
			supported: !0,
			parse(e) {
				let r = typeof e == "bigint" ? e : BigInt(e);
				if (r > n || r < t) throw Error(`invalid int64: ${e}`);
				return r;
			},
			uParse(e) {
				let t = typeof e == "bigint" ? e : BigInt(e);
				if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
				return t;
			},
			enc(t) {
				return e.setBigInt64(0, this.parse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			uEnc(t) {
				return e.setBigInt64(0, this.uParse(t), !0), {
					lo: e.getInt32(0, !0),
					hi: e.getInt32(4, !0)
				};
			},
			dec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigInt64(0, !0);
			},
			uDec(t, n) {
				return e.setInt32(0, t, !0), e.setInt32(4, n, !0), e.getBigUint64(0, !0);
			}
		};
	}
	return {
		zero: "0",
		supported: !1,
		parse(e) {
			return typeof e != "string" && (e = e.toString()), Nl(e), e;
		},
		uParse(e) {
			return typeof e != "string" && (e = e.toString()), Pl(e), e;
		},
		enc(e) {
			return typeof e != "string" && (e = e.toString()), Nl(e), Cl(e);
		},
		uEnc(e) {
			return typeof e != "string" && (e = e.toString()), Pl(e), Cl(e);
		},
		dec(e, t) {
			return wl(e, t);
		},
		uDec(e, t) {
			return Tl(e, t);
		}
	};
}
function Nl(e) {
	if (!/^-?[0-9]+$/.test(e)) throw Error("invalid int64: " + e);
}
function Pl(e) {
	if (!/^[0-9]+$/.test(e)) throw Error("invalid uint64: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/scalar.js
function Fl(e, t) {
	switch (e) {
		case P.STRING: return "";
		case P.BOOL: return !1;
		case P.DOUBLE:
		case P.FLOAT: return 0;
		case P.INT64:
		case P.UINT64:
		case P.SFIXED64:
		case P.FIXED64:
		case P.SINT64: return t ? "0" : F.zero;
		case P.BYTES: return /* @__PURE__ */ new Uint8Array();
		default: return 0;
	}
}
function Il(e, t) {
	switch (e) {
		case P.BOOL: return t === !1;
		case P.STRING: return t === "";
		case P.BYTES: return t instanceof Uint8Array && !t.byteLength;
		case P.DOUBLE:
		case P.FLOAT: return Object.is(t, 0);
		default: return t == 0;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/unsafe.js
var Ll = 2, I = Symbol.for("reflect unsafe local");
function Rl(e, t) {
	let n = e[t.localName].case;
	return n === void 0 ? n : t.fields.find((e) => e.localName === n);
}
function zl(e, t) {
	let n = t.localName;
	if (t.oneof) return e[t.oneof.localName].case === n;
	if (t.presence != Ll) return e[n] !== void 0 && Object.prototype.hasOwnProperty.call(e, n);
	switch (t.fieldKind) {
		case "list": return e[n].length > 0;
		case "map": return Object.keys(e[n]).length > 0;
		case "scalar": return !Il(t.scalar, e[n]);
		case "enum": return e[n] !== t.enum.values[0].number;
	}
	throw Error("message field with implicit presence");
}
function Bl(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
function Vl(e, t) {
	if (t.oneof) {
		let n = e[t.oneof.localName];
		return n.case === t.localName ? n.value : void 0;
	}
	return e[t.localName];
}
function Hl(e, t, n) {
	t.oneof ? e[t.oneof.localName] = {
		case: t.localName,
		value: n
	} : e[t.localName] = n;
}
function Ul(e, t, n) {
	t === "__proto__" ? Object.defineProperty(e, "__proto__", {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n;
}
function Wl(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
function Gl(e, t) {
	let n = t.localName;
	if (t.oneof) {
		let r = t.oneof.localName;
		e[r].case === n && (e[r] = { case: void 0 });
	} else if (t.presence != Ll) delete e[n];
	else switch (t.fieldKind) {
		case "map":
			e[n] = {};
			break;
		case "list":
			e[n] = [];
			break;
		case "enum":
			e[n] = t.enum.values[0].number;
			break;
		case "scalar": e[n] = Fl(t.scalar, t.longAsString);
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/guard.js
function Kl(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ql(e, t) {
	if (Kl(e) && I in e && "add" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.listKind == r.listKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function Jl(e, t) {
	if (Kl(e) && I in e && "has" in e && "field" in e && typeof e.field == "function") {
		if (t !== void 0) {
			let n = t, r = e.field();
			return n.mapKey === r.mapKey && n.mapKind == r.mapKind && n.scalar === r.scalar && n.message?.typeName === r.message?.typeName && n.enum?.typeName === r.enum?.typeName;
		}
		return !0;
	}
	return !1;
}
function Yl(e, t) {
	return Kl(e) && I in e && "desc" in e && Kl(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/wrappers.js
function Xl(e) {
	return eu(e.$typeName);
}
function Zl(e) {
	let t = e.fields[0];
	return eu(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
function Ql(e) {
	switch (e.typeName) {
		case "google.protobuf.Any":
		case "google.protobuf.Timestamp":
		case "google.protobuf.Duration":
		case "google.protobuf.FieldMask":
		case "google.protobuf.Struct":
		case "google.protobuf.Value":
		case "google.protobuf.ListValue": return !0;
		default: return Zl(e);
	}
}
var $l = /*@__PURE__*/ new Set([
	"google.protobuf.DoubleValue",
	"google.protobuf.FloatValue",
	"google.protobuf.Int64Value",
	"google.protobuf.UInt64Value",
	"google.protobuf.Int32Value",
	"google.protobuf.UInt32Value",
	"google.protobuf.BoolValue",
	"google.protobuf.StringValue",
	"google.protobuf.BytesValue"
]);
function eu(e) {
	return $l.has(e);
}
// node_modules/@bufbuild/protobuf/dist/esm/create.js
var tu = 999, nu = 998, ru = 2;
function L(e, t) {
	return bl(t, e) ? t : au(e)(t);
}
var iu = /* @__PURE__ */ new WeakMap();
function au(e) {
	let t = iu.get(e);
	return t === void 0 && (t = uu(e), iu.set(e, t)), t;
}
var ou = 0, su = 1, cu = 2, lu = 3;
function uu(e) {
	let t = e.typeName, { properties: n, prototype: r } = du(e);
	return (e) => {
		let i;
		r === void 0 ? i = { $typeName: t } : (i = Object.create(r), i.$typeName = t);
		for (let t = 0; t < n.length; t++) {
			let r = n[t], a = r.name, o = e?.[a];
			switch (r.kind) {
				case ou:
					o == null ? r.constant !== void 0 && (i[a] = r.constant) : i[a] = r.convert === void 0 ? o : r.convert(o);
					break;
				case su:
					i[a] = r.convert !== void 0 && Array.isArray(o) ? o.map(r.convert) : o ?? [];
					break;
				case cu:
					if (r.convert === void 0 || !Kl(o)) i[a] = o ?? {};
					else {
						let e = {}, t = Object.keys(o);
						for (let n = 0; n < t.length; n++) Ul(e, t[n], r.convert(o[t[n]]));
						i[a] = e;
					}
					break;
				case lu: {
					let e = o;
					if (e?.case != null) {
						let t = r.convert.get(e.case);
						if (t !== void 0) {
							i[a] = {
								case: e.case,
								value: t(e.value)
							};
							break;
						}
					}
					i[a] = { case: void 0 };
					break;
				}
			}
		}
		return i;
	};
}
function du(e) {
	let t = [], n = {}, r = hu(e);
	for (let i of e.members) {
		let e = i.localName;
		if (i.kind == "oneof") t.push({
			name: e,
			kind: lu,
			constant: void 0,
			convert: fu(i)
		});
		else switch (i.fieldKind) {
			case "message":
				t.push({
					name: e,
					kind: ou,
					constant: void 0,
					convert: pu(i)
				});
				break;
			case "list":
				t.push({
					name: e,
					kind: su,
					constant: void 0,
					convert: i.listKind == "message" ? pu(i) ?? ((e) => e) : i.scalar == P.BYTES ? mu : void 0
				});
				break;
			case "map":
				t.push({
					name: e,
					kind: cu,
					constant: void 0,
					convert: i.mapKind == "message" ? pu(i) ?? ((e) => e) : i.scalar == P.BYTES ? mu : void 0
				});
				break;
			default: {
				let a = gu(i);
				t.push({
					name: e,
					kind: ou,
					constant: i.presence == ru ? a : void 0,
					convert: i.fieldKind == "scalar" && i.scalar == P.BYTES ? mu : void 0
				}), r && (n[e] = a);
				break;
			}
		}
	}
	return {
		properties: t,
		prototype: r ? n : void 0
	};
}
function fu(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.fields) {
		let e;
		n.fieldKind == "message" ? e = pu(n) : n.fieldKind == "scalar" && n.scalar == P.BYTES && (e = mu), t.set(n.localName, e ?? ((e) => e));
	}
	return t;
}
function pu(e) {
	if (e.fieldKind == "message" && !e.oneof && Zl(e.message)) return e.message.fields[0].scalar == P.BYTES ? mu : void 0;
	if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return;
	let t = e.message, n;
	return (e) => !Kl(e) || bl(e, t) ? e : (n ??= au(t), n(e));
}
function mu(e) {
	return Array.isArray(e) ? new Uint8Array(e) : e;
}
function hu(e) {
	switch (e.file.edition) {
		case tu: return !1;
		case nu: return !0;
		default: return e.fields.some((e) => e.presence != ru && e.fieldKind != "message" && !e.oneof);
	}
}
function gu(e) {
	let t = e.getDefaultValue();
	return t === void 0 ? e.fieldKind == "scalar" ? Fl(e.scalar, e.longAsString) : e.enum.values[0].number : e.fieldKind == "scalar" && e.longAsString ? t.toString() : t;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/error.js
var _u = [
	"FieldValueInvalidError",
	"FieldListRangeError",
	"ForeignFieldError"
], R = class extends Error {
	constructor(e, t, n = "FieldValueInvalidError") {
		super(t), this.name = n, this.field = () => e;
	}
};
function vu(e) {
	return e instanceof Error && _u.includes(e.name) && "field" in e && typeof e.field == "function";
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/text-encoding.js
var yu;
function bu(e) {
	yu = Object.assign(Object.assign({}, e), { encodeUtf8Into: e.encodeUtf8Into ?? Su(e.encodeUtf8.bind(e)) });
}
function xu() {
	if (!yu) {
		let e = globalThis;
		if (!e.TextEncoder || !e.TextDecoder) throw Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");
		let t = new e.TextEncoder(), n = new e.TextDecoder("utf-8", { ignoreBOM: !0 }), r, i = {
			encodeUtf8(e) {
				return t.encode(e);
			},
			decodeUtf8(t, i) {
				return i ? (r ||= new e.TextDecoder("utf-8", {
					fatal: !0,
					ignoreBOM: !0
				}), r.decode(t)) : n.decode(t);
			},
			checkUtf8(e) {
				try {
					return encodeURIComponent(e), !0;
				} catch {
					return !1;
				}
			}
		};
		t.encodeInto && (i.encodeUtf8Into = t.encodeInto.bind(t));
		let a = String.prototype.isWellFormed;
		a && (i.checkUtf8 = (e) => a.call(e)), bu(i);
	}
	return yu;
}
function Su(e) {
	return (t, n) => {
		let r = e(t);
		return n.set(r), { written: r.byteLength };
	};
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/binary-encoding.js
var z;
(function(e) {
	e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(z ||= {});
var Cu = class {
	constructor(e) {
		this.stackPos = [], this.encodeUtf8Into = e ? Su(e) : xu().encodeUtf8Into, this.buffer = Eu, this.viewCache = Du, this.pos = 0;
	}
	ensureCapacity(e) {
		let t = this.pos + e;
		if (t > this.buffer.length) {
			let e = this.buffer.length || wu;
			for (; e < t;) e *= 2;
			let n = new Uint8Array(e);
			this.pos > 0 && n.set(this.buffer), this.buffer = n;
		}
	}
	view() {
		let e = this.buffer, t = this.viewCache;
		if (t.byteLength === e.byteLength) return t;
		let n = new DataView(e.buffer);
		return this.viewCache = n, n;
	}
	finish() {
		let e = this.buffer.slice(0, this.pos);
		return this.pos = 0, this.stackPos = [], e;
	}
	fork() {
		return this.stackPos.push(this.pos), this.ensureCapacity(Tu), this.buffer[this.pos++] = 0, this;
	}
	join() {
		let e = this.stackPos.pop();
		if (e === void 0) throw Error("invalid state, fork stack empty");
		let t = this.pos - e - Tu, n = ku(t);
		return n > Tu && (this.ensureCapacity(n - Tu), this.buffer.copyWithin(e + n, e + Tu, this.pos)), this.pos = e, this.uint32(t), this.pos += t, this;
	}
	tag(e, t) {
		return this.uint32((e << 3 | t) >>> 0);
	}
	raw(e) {
		return this.ensureCapacity(e.length), this.buffer.set(e, this.pos), this.pos += e.length, this;
	}
	uint32(e) {
		if (Mu(e), this.ensureCapacity(5), e < 128) return this.buffer[this.pos++] = e, this;
		for (; e > 127;) this.buffer[this.pos++] = e & 127 | 128, e >>>= 7;
		return this.buffer[this.pos++] = e, this;
	}
	int32(e) {
		if (ju(e), e >= 0) return this.uint32(e);
		this.ensureCapacity(10);
		for (let t = 0; t < 9; t++) this.buffer[this.pos++] = e & 127 | 128, e >>= 7;
		return this.buffer[this.pos++] = 1, this;
	}
	bool(e) {
		return this.ensureCapacity(1), this.buffer[this.pos++] = +!!e, this;
	}
	bytes(e) {
		return this.uint32(e.byteLength), this.raw(e);
	}
	string(e) {
		typeof e != "string" && (e = String(e));
		let t = e.length;
		if (t <= Ou) {
			this.ensureCapacity(t + 1);
			let n = this.buffer, r = this.pos;
			n[r++] = t;
			let i = 0;
			for (; i < t; i++) {
				let t = e.charCodeAt(i);
				if (t > 127) break;
				n[r++] = t;
			}
			if (i == t) return this.pos = r, this;
		}
		this.ensureCapacity(t * 3 + 5);
		let n = ku(t), r = this.buffer, i = this.pos, { written: a } = this.encodeUtf8Into(e, r.subarray(i + n)), o = ku(a);
		return o != n && r.copyWithin(i + o, i + n, i + n + a), this.uint32(a), this.pos += a, this;
	}
	float(e) {
		return Nu(e), this.ensureCapacity(4), this.view().setFloat32(this.pos, e, !0), this.pos += 4, this;
	}
	double(e) {
		return this.ensureCapacity(8), this.view().setFloat64(this.pos, e, !0), this.pos += 8, this;
	}
	fixed32(e) {
		return Mu(e), this.ensureCapacity(4), this.view().setUint32(this.pos, e, !0), this.pos += 4, this;
	}
	sfixed32(e) {
		return ju(e), this.ensureCapacity(4), this.view().setInt32(this.pos, e, !0), this.pos += 4, this;
	}
	sint32(e) {
		return ju(e), this.uint32((e << 1 ^ e >> 31) >>> 0);
	}
	sfixed64(e) {
		let t = F.enc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	fixed64(e) {
		let t = F.uEnc(e);
		this.ensureCapacity(8);
		let n = this.view();
		return n.setInt32(this.pos, t.lo, !0), n.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
	}
	int64(e) {
		let t = F.enc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	sint64(e) {
		let t = F.enc(e), n = t.hi >> 31, r = t.lo << 1 ^ n, i = (t.hi << 1 | t.lo >>> 31) ^ n;
		return this.writeVarint64(r, i);
	}
	uint64(e) {
		let t = F.uEnc(e);
		return this.writeVarint64(t.lo, t.hi);
	}
	writeVarint64(e, t) {
		this.ensureCapacity(10);
		let n = this.buffer, r = this.pos;
		for (let i = 0; i < 28; i += 7) {
			let a = e >>> i, o = !(!(a >>> 7) && t == 0);
			if (n[r++] = (o ? a | 128 : a) & 255, !o) return this.pos = r, this;
		}
		let i = e >>> 28 & 15 | (t & 7) << 4, a = !!(t >> 3);
		if (n[r++] = (a ? i | 128 : i) & 255, !a) return this.pos = r, this;
		for (let e = 3; e < 31; e += 7) {
			let i = t >>> e, a = !!(i >>> 7);
			if (n[r++] = (a ? i | 128 : i) & 255, !a) return this.pos = r, this;
		}
		return n[r++] = t >>> 31 & 1, this.pos = r, this;
	}
}, wu = 128, Tu = 1, Eu = /* @__PURE__ */ new Uint8Array(), Du = new DataView(Eu.buffer), Ou = 32;
function ku(e) {
	return e < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5;
}
var Au = class {
	constructor(e, t = xu().decodeUtf8) {
		this.decodeUtf8 = t, this.varint64Lo = 0, this.varint64Hi = 0, this.varint64 = xl, this.uint32 = jl, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
	}
	tag() {
		let e = this.pos, t = this.uint32(), n = this.pos - e;
		if (n > 5 || n == 5 && this.buf[this.pos - 1] > 15) throw Error("illegal tag: varint overflows uint32");
		let r = t >>> 3, i = t & 7;
		if (r <= 0 || i > 5) throw Error("illegal tag: field no " + r + " wire type " + i);
		return [r, i];
	}
	skip(e, t, n = 100) {
		let r = this.pos;
		switch (e) {
			case z.Varint:
				for (; this.buf[this.pos++] & 128;);
				break;
			case z.Bit64: this.pos += 4;
			case z.Bit32:
				this.pos += 4;
				break;
			case z.LengthDelimited:
				let r = this.uint32();
				this.pos += r;
				break;
			case z.StartGroup:
				if (n <= 0) throw Error("maximum recursion depth reached");
				for (;;) {
					let [e, r] = this.tag();
					if (r === z.EndGroup) {
						if (t !== void 0 && e !== t) throw Error("invalid end group tag");
						break;
					}
					this.skip(r, e, n - 1);
				}
				break;
			default: throw Error("cant skip wire type " + e);
		}
		return this.assertBounds(), this.buf.subarray(r, this.pos);
	}
	assertBounds() {
		if (this.pos > this.len) throw RangeError("premature EOF");
	}
	int32() {
		return this.uint32() | 0;
	}
	sint32() {
		let e = this.uint32();
		return e >>> 1 ^ -(e & 1);
	}
	int64() {
		return this.varint64(), F.dec(this.varint64Lo, this.varint64Hi);
	}
	uint64() {
		return this.varint64(), F.uDec(this.varint64Lo, this.varint64Hi);
	}
	sint64() {
		this.varint64();
		let e = this.varint64Lo, t = this.varint64Hi, n = -(e & 1);
		return e = (e >>> 1 | (t & 1) << 31) ^ n, t = t >>> 1 ^ n, F.dec(e, t);
	}
	bool() {
		let e = this.buf[this.pos];
		return e < 128 ? (this.pos++, e !== 0) : (this.varint64(), this.varint64Lo !== 0 || this.varint64Hi !== 0);
	}
	fixed32() {
		return this.view.getUint32((this.pos += 4) - 4, !0);
	}
	sfixed32() {
		return this.view.getInt32((this.pos += 4) - 4, !0);
	}
	fixed64() {
		return F.uDec(this.sfixed32(), this.sfixed32());
	}
	sfixed64() {
		return F.dec(this.sfixed32(), this.sfixed32());
	}
	float() {
		return this.view.getFloat32((this.pos += 4) - 4, !0);
	}
	double() {
		return this.view.getFloat64((this.pos += 8) - 8, !0);
	}
	bytes() {
		let e = this.uint32(), t = this.pos;
		return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
	}
	string(e) {
		let t = this.uint32(), n = this.pos;
		this.pos += t, this.assertBounds();
		let r = this.buf;
		if (t <= Ou) {
			let i = Array(t);
			for (let a = 0; a < t; a++) {
				let t = r[n + a];
				if (t > 127) return this.decodeUtf8(r.subarray(n, this.pos), e);
				i[a] = t;
			}
			return String.fromCharCode.apply(String, i);
		}
		return this.decodeUtf8(r.subarray(n, this.pos), e);
	}
};
function ju(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid int32: " + typeof e);
	if (!Number.isInteger(e) || e > 0x7fffffff || e < -0x80000000) throw Error("invalid int32: " + e);
}
function Mu(e) {
	if (typeof e == "string") e = Number(e);
	else if (typeof e != "number") throw Error("invalid uint32: " + typeof e);
	if (!Number.isInteger(e) || e > 0xffffffff || e < 0) throw Error("invalid uint32: " + e);
}
function Nu(e) {
	if (typeof e == "string") {
		let t = e;
		if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw Error("invalid float32: " + t);
	} else if (typeof e != "number") throw Error("invalid float32: " + typeof e);
	if (!Number.isFinite(Math.fround(e)) && Number.isFinite(e)) throw Error("invalid float32: " + e);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect-check.js
function Pu(e, t) {
	let n = e.fieldKind == "list" ? ql(t, e) : e.fieldKind == "map" ? Jl(t, e) : Lu(e, t);
	if (n === !0) return;
	let r;
	switch (e.fieldKind) {
		case "list":
			r = `expected ${Vu(e)}, got ${B(t)}`;
			break;
		case "map":
			r = `expected ${Hu(e)}, got ${B(t)}`;
			break;
		default: r = zu(e, t, n);
	}
	return new R(e, r);
}
function Fu(e, t, n) {
	let r = Lu(e, n);
	if (r !== !0) return new R(e, `list item #${t + 1}: ${zu(e, n, r)}`);
}
function Iu(e, t, n) {
	let r = Ru(e.mapKey)(t);
	if (r !== !0) return new R(e, `invalid map key: ${zu({ scalar: e.mapKey }, t, r)}`);
	let i = Lu(e, n);
	if (i !== !0) return new R(e, `map entry ${B(t)}: ${zu(e, n, i)}`);
}
function Lu(e, t) {
	return e.scalar === void 0 ? e.enum === void 0 ? Yl(t, e.message) : e.enum.open ? Ru(P.INT32)(t) : e.enum.values.some((e) => e.number === t) : Ru(e.scalar)(t);
}
function Ru(e) {
	switch (e) {
		case P.DOUBLE: return (e) => typeof e == "number";
		case P.FLOAT: return (e) => typeof e == "number" ? !Number.isFinite(Math.fround(e)) && Number.isFinite(e) ? `${e.toFixed()} out of range` : !0 : !1;
		case P.INT32:
		case P.SFIXED32:
		case P.SINT32: return (e) => typeof e != "number" || !Number.isInteger(e) ? !1 : e > 0x7fffffff || e < -0x80000000 ? `${e.toFixed()} out of range` : !0;
		case P.FIXED32:
		case P.UINT32: return (e) => typeof e != "number" || !Number.isInteger(e) ? !1 : e > 0xffffffff || e < 0 ? `${e.toFixed()} out of range` : !0;
		case P.BOOL: return (e) => typeof e == "boolean";
		case P.STRING: return (e) => typeof e == "string" ? xu().checkUtf8(e) || "invalid UTF8" : !1;
		case P.BYTES: return (e) => e instanceof Uint8Array;
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64: return (e) => {
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return F.parse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		};
		case P.FIXED64:
		case P.UINT64: return (e) => {
			if (typeof e == "bigint" || typeof e == "number" || typeof e == "string" && e.length > 0) try {
				return F.uParse(e), !0;
			} catch {
				return `${e} out of range`;
			}
			return !1;
		};
	}
}
function zu(e, t, n) {
	return n = typeof n == "string" ? `: ${n}` : `, got ${B(t)}`, e.scalar === void 0 ? e.enum === void 0 ? `expected ${Bu(e.message)}` + n : `expected ${e.enum.toString()}` + n : `expected ${Uu(e.scalar)}` + n;
}
function B(e) {
	switch (typeof e) {
		case "object": return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : ql(e) ? Vu(e.field()) : Jl(e) ? Hu(e.field()) : Yl(e) ? Bu(e.desc) : bl(e) ? `message ${e.$typeName}` : "object";
		case "string": return e.length > 30 ? "string" : `"${e.split("\"").join("\\\"")}"`;
		case "boolean":
		case "number": return String(e);
		case "bigint": return String(e) + "n";
		default: return typeof e;
	}
}
function Bu(e) {
	return `ReflectMessage (${e.typeName})`;
}
function Vu(e) {
	switch (e.listKind) {
		case "message": return `ReflectList (${e.message.toString()})`;
		case "enum": return `ReflectList (${e.enum.toString()})`;
		case "scalar": return `ReflectList (${P[e.scalar]})`;
	}
}
function Hu(e) {
	switch (e.mapKind) {
		case "message": return `ReflectMap (${P[e.mapKey]}, ${e.message.toString()})`;
		case "enum": return `ReflectMap (${P[e.mapKey]}, ${e.enum.toString()})`;
		case "scalar": return `ReflectMap (${P[e.mapKey]}, ${P[e.scalar]})`;
	}
}
function Uu(e) {
	switch (e) {
		case P.STRING: return "string";
		case P.BOOL: return "boolean";
		case P.INT64:
		case P.SINT64:
		case P.SFIXED64: return "bigint (int64)";
		case P.UINT64:
		case P.FIXED64: return "bigint (uint64)";
		case P.BYTES: return "Uint8Array";
		case P.DOUBLE: return "number (float64)";
		case P.FLOAT: return "number (float32)";
		case P.FIXED32:
		case P.UINT32: return "number (uint32)";
		case P.INT32:
		case P.SFIXED32:
		case P.SINT32: return "number (int32)";
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/message.js
var Wu = 0;
function Gu(e) {
	if (Ku(e)) return {
		toMessage: (e) => qu(e),
		toLocal: (e) => Ju(e)
	};
	if (e.fieldKind == "message" && !e.oneof && Zl(e.message)) {
		let t = e.message, n = t.fields[0].localName;
		return {
			toMessage: (e) => {
				let r = L(t);
				return e !== void 0 && (r[n] = e), r;
			},
			toLocal: (e) => e[n]
		};
	}
	let t = e.message;
	return {
		toMessage: (e) => e === void 0 ? L(t) : e,
		toLocal: (e) => e
	};
}
function Ku(e) {
	return e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value";
}
function qu(e) {
	let t = {
		$typeName: "google.protobuf.Struct",
		fields: {}
	};
	if (Kl(e)) for (let n of Object.keys(e)) Ul(t.fields, n, Xu(e[n]));
	return t;
}
function Ju(e) {
	let t = {};
	for (let n of Object.keys(e.fields)) Ul(t, n, Yu(e.fields[n]));
	return t;
}
function Yu(e) {
	switch (e.kind.case) {
		case "structValue": return Ju(e.kind.value);
		case "listValue": return e.kind.value.values.map(Yu);
		case "nullValue":
		case void 0: return null;
		default: return e.kind.value;
	}
}
function Xu(e) {
	let t = {
		$typeName: "google.protobuf.Value",
		kind: { case: void 0 }
	};
	switch (typeof e) {
		case "number":
			t.kind = {
				case: "numberValue",
				value: e
			};
			break;
		case "string":
			t.kind = {
				case: "stringValue",
				value: e
			};
			break;
		case "boolean":
			t.kind = {
				case: "boolValue",
				value: e
			};
			break;
		case "object": if (e === null) t.kind = {
			case: "nullValue",
			value: Wu
		};
		else if (Array.isArray(e)) {
			let n = {
				$typeName: "google.protobuf.ListValue",
				values: []
			};
			if (Array.isArray(e)) for (let t of e) n.values.push(Xu(t));
			t.kind = {
				case: "listValue",
				value: n
			};
		} else t.kind = {
			case: "structValue",
			value: qu(e)
		};
	}
	return t;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect.js
function Zu(e, t, n = !0) {
	return new $u(e, t, n);
}
var Qu = /* @__PURE__ */ new WeakMap(), $u = class {
	get sortedFields() {
		let e = Qu.get(this.desc);
		if (e) return e;
		let t = this.desc.fields.concat().sort((e, t) => e.number - t.number);
		return Qu.set(this.desc, t), t;
	}
	constructor(e, t, n = !0) {
		this.lists = /* @__PURE__ */ new Map(), this.maps = /* @__PURE__ */ new Map(), this.check = n, this.desc = e, this.message = this[I] = t ?? L(e), this.fields = e.fields, this.oneofs = e.oneofs, this.members = e.members;
	}
	findNumber(e) {
		return this._fieldsByNumber ||= new Map(this.desc.fields.map((e) => [e.number, e])), this._fieldsByNumber.get(e);
	}
	oneofCase(e) {
		return ed(this.message, e), Rl(this.message, e);
	}
	isSet(e) {
		return ed(this.message, e), zl(this.message, e);
	}
	clear(e) {
		ed(this.message, e), Gl(this.message, e);
	}
	get(e) {
		ed(this.message, e);
		let t = Vl(this.message, e);
		switch (e.fieldKind) {
			case "list":
				let n = this.lists.get(e);
				return n && n[I] === t || this.lists.set(e, n = new td(e, t, this.check)), n;
			case "map":
				let r = this.maps.get(e);
				return r && r[I] === t || this.maps.set(e, r = new nd(e, t, this.check)), r;
			case "message": return id(e, t, this.check);
			case "scalar": return t === void 0 ? Fl(e.scalar, !1) : dd(e, t);
			case "enum": return t ?? e.enum.values[0].number;
		}
	}
	set(e, t) {
		if (ed(this.message, e), this.check) {
			let n = Pu(e, t);
			if (n) throw n;
		}
		let n;
		n = e.fieldKind == "message" ? rd(e, t) : Jl(t) || ql(t) ? t[I] : fd(e, t), Hl(this.message, e, n);
	}
	getUnknown() {
		return this.message.$unknown;
	}
	setUnknown(e) {
		this.message.$unknown = e;
	}
};
function ed(e, t) {
	if (t.parent.typeName !== e.$typeName) throw new R(t, `cannot use ${t.toString()} with message ${e.$typeName}`, "ForeignFieldError");
}
var td = class {
	field() {
		return this._field;
	}
	get size() {
		return this._arr.length;
	}
	constructor(e, t, n) {
		this._field = e, this._arr = this[I] = t, this.check = n;
	}
	get(e) {
		let t = this._arr[e];
		return t === void 0 ? void 0 : od(this._field, t, this.check);
	}
	set(e, t) {
		if (e < 0 || e >= this._arr.length) throw new R(this._field, `list item #${e + 1}: out of range`);
		if (this.check) {
			let n = Fu(this._field, e, t);
			if (n) throw n;
		}
		this._arr[e] = ad(this._field, t);
	}
	add(e) {
		if (this.check) {
			let t = Fu(this._field, this._arr.length, e);
			if (t) throw t;
		}
		this._arr.push(ad(this._field, e));
	}
	clear() {
		this._arr.splice(0, this._arr.length);
	}
	[Symbol.iterator]() {
		return this.values();
	}
	keys() {
		return this._arr.keys();
	}
	*values() {
		for (let e of this._arr) yield od(this._field, e, this.check);
	}
	*entries() {
		for (let e = 0; e < this._arr.length; e++) yield [e, od(this._field, this._arr[e], this.check)];
	}
}, nd = class {
	constructor(e, t, n = !0) {
		this.obj = this[I] = t ?? {}, this.check = n, this._field = e;
	}
	field() {
		return this._field;
	}
	set(e, t) {
		if (this.check) {
			let n = Iu(this._field, e, t);
			if (n) throw n;
		}
		return Ul(this.obj, ld(e), sd(this._field, t)), this;
	}
	delete(e) {
		let t = ld(e), n = Object.prototype.hasOwnProperty.call(this.obj, t);
		return n && delete this.obj[t], n;
	}
	clear() {
		for (let e of Object.keys(this.obj)) delete this.obj[e];
	}
	get(e) {
		let t = Wl(this.obj, ld(e));
		return t !== void 0 && (t = cd(this._field, t, this.check)), t;
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.obj, ld(e));
	}
	*keys() {
		for (let e of Object.keys(this.obj)) yield ud(e, this._field.mapKey);
	}
	*entries() {
		for (let e of Object.entries(this.obj)) yield [ud(e[0], this._field.mapKey), cd(this._field, e[1], this.check)];
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	get size() {
		return Object.keys(this.obj).length;
	}
	*values() {
		for (let e of Object.values(this.obj)) yield cd(this._field, e, this.check);
	}
	forEach(e, t) {
		for (let n of this.entries()) e.call(t, n[1], n[0], this);
	}
};
function rd(e, t) {
	return Yl(t) ? Xl(t.message) && !e.oneof && e.fieldKind == "message" ? t.message.value : t.desc.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" ? Ju(t.message) : t.message : t;
}
function id(e, t, n) {
	return t !== void 0 && (Zl(e.message) && !e.oneof && e.fieldKind == "message" ? t = {
		$typeName: e.message.typeName,
		value: dd(e.message.fields[0], t)
	} : e.message.typeName == "google.protobuf.Struct" && e.parent.typeName != "google.protobuf.Value" && Kl(t) && (t = qu(t))), new $u(e.message, t, n);
}
function ad(e, t) {
	return e.listKind == "message" ? rd(e, t) : fd(e, t);
}
function od(e, t, n) {
	return e.listKind == "message" ? id(e, t, n) : dd(e, t);
}
function sd(e, t) {
	return e.mapKind == "message" ? rd(e, t) : fd(e, t);
}
function cd(e, t, n) {
	return e.mapKind == "message" ? id(e, t, n) : t;
}
function ld(e) {
	return typeof e == "string" || typeof e == "number" ? e : String(e);
}
function ud(e, t) {
	switch (t) {
		case P.STRING: return e;
		case P.INT32:
		case P.FIXED32:
		case P.UINT32:
		case P.SFIXED32:
		case P.SINT32: {
			let t = Number.parseInt(e);
			if (Number.isFinite(t)) return t;
			break;
		}
		case P.BOOL:
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			break;
		case P.UINT64:
		case P.FIXED64:
			try {
				return F.uParse(e);
			} catch {}
			break;
		default: try {
			return F.parse(e);
		} catch {}
	}
	return e;
}
function dd(e, t) {
	switch (e.scalar) {
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64:
			"longAsString" in e && e.longAsString && typeof t == "string" && (t = F.parse(t));
			break;
		case P.FIXED64:
		case P.UINT64: "longAsString" in e && e.longAsString && typeof t == "string" && (t = F.uParse(t));
	}
	return t;
}
function fd(e, t) {
	switch (e.scalar) {
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64:
			"longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = F.parse(t));
			break;
		case P.FIXED64:
		case P.UINT64: "longAsString" in e && e.longAsString ? t = String(t) : (typeof t == "string" || typeof t == "number") && (t = F.uParse(t));
	}
	return t;
}
// node_modules/@bufbuild/protobuf/dist/esm/clone.js
function pd(e, t) {
	return md(Zu(e, t)).message;
}
function md(e) {
	let t = Zu(e.desc);
	for (let n of e.fields) if (e.isSet(n)) switch (n.fieldKind) {
		case "list":
			let r = t.get(n);
			for (let t of e.get(n)) r.add(hd(n, t));
			break;
		case "map":
			let i = t.get(n);
			for (let t of e.get(n).entries()) i.set(t[0], hd(n, t[1]));
			break;
		default: t.set(n, hd(n, e.get(n)));
	}
	let n = e.getUnknown();
	return n && n.length > 0 && t.setUnknown([...n]), t;
}
function hd(e, t) {
	return e.message !== void 0 && Yl(t) ? md(t) : e.scalar == P.BYTES && t instanceof Uint8Array ? t.slice() : t;
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/base64-encoding.js
var gd = Uint8Array.prototype.setFromBase64;
function _d(e) {
	let t = e.length, n = t - (t + 3 >> 2);
	!(t & 3) && e[t - 1] == "=" && (n -= e[t - 2] == "=" ? 2 : 1);
	let r = new Uint8Array(n), i = -1;
	if (gd) try {
		let n = gd.call(r, e);
		n.read == t && (i = n.written);
	} catch {}
	return i < 0 && (i = vd(r, e)), i == n ? r : r.subarray(0, i);
}
function vd(e, t) {
	let n = Ed(), r = 0, i = 0, a, o = 0;
	for (let s = 0; s < t.length; s++) {
		if (a = n[t.charCodeAt(s)], a === void 0) switch (t[s]) {
			case "=": i = 0;
			case "\n":
			case "\r":
			case "	":
			case " ": continue;
			default: throw Error("invalid base64 string");
		}
		switch (i) {
			case 0:
				o = a, i = 1;
				break;
			case 1:
				e[r++] = o << 2 | (a & 48) >> 4, o = a, i = 2;
				break;
			case 2:
				e[r++] = (o & 15) << 4 | (a & 60) >> 2, o = a, i = 3;
				break;
			case 3: e[r++] = (o & 3) << 6 | a, i = 0;
		}
	}
	if (i == 1) throw Error("invalid base64 string");
	return r;
}
var yd = Uint8Array.prototype.toBase64, bd = {
	std: {
		alphabet: "base64",
		omitPadding: !1
	},
	std_raw: {
		alphabet: "base64",
		omitPadding: !0
	},
	url: {
		alphabet: "base64url",
		omitPadding: !0
	}
};
function xd(e, t = "std") {
	if (yd) return yd.call(e, bd[t]);
	let n = Td(t), r = t == "std", i = "", a = 0, o, s = 0;
	for (let t = 0; t < e.length; t++) switch (o = e[t], a) {
		case 0:
			i += n[o >> 2], s = (o & 3) << 4, a = 1;
			break;
		case 1:
			i += n[s | o >> 4], s = (o & 15) << 2, a = 2;
			break;
		case 2: i += n[s | o >> 6], i += n[o & 63], a = 0;
	}
	return a && (i += n[s], r && (i += "=", a == 1 && (i += "="))), i;
}
var Sd, Cd, wd;
function Td(e) {
	return Sd || (Sd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Cd = Sd.slice(0, -2).concat("-", "_")), e == "url" ? Cd : Sd;
}
function Ed() {
	if (!wd) {
		wd = [];
		let e = Td("std");
		for (let t = 0; t < e.length; t++) wd[e[t].charCodeAt(0)] = t;
		wd[45] = e.indexOf("+"), wd[95] = e.indexOf("/");
	}
	return wd;
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/names.js
function Dd(e) {
	let t = !1, n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		switch (i) {
			case "_":
				t = !0;
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
				n.push(i), t = !1;
				break;
			default: t && (t = !1, i = i.toUpperCase()), n.push(i);
		}
	}
	return n.join("");
}
function Od(e) {
	return e.replace(/[A-Z]/g, (e) => "_" + e.toLowerCase());
}
var kd = /* @__PURE__ */ new Set([
	"constructor",
	"toString",
	"toJSON",
	"valueOf"
]);
function Ad(e) {
	return kd.has(e) ? e + "$" : e;
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/restore-json-names.js
function jd(e) {
	for (let t of e.field) Bl(t, "jsonName") || (t.jsonName = Dd(t.name));
	e.nestedType.forEach(jd);
}
// node_modules/@bufbuild/protobuf/dist/esm/wire/text-format.js
function Md(e, t) {
	let n = e.values.find((e) => e.name === t);
	if (!n) throw Error(`cannot parse ${e} default value: ${t}`);
	return n.number;
}
function Nd(e, t) {
	switch (e) {
		case P.STRING: return t;
		case P.BYTES: {
			let n = Pd(t);
			if (n === !1) throw Error(`cannot parse ${P[e]} default value: ${t}`);
			return n;
		}
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64: return F.parse(t);
		case P.UINT64:
		case P.FIXED64: return F.uParse(t);
		case P.DOUBLE:
		case P.FLOAT: switch (t) {
			case "inf": return 1e400;
			case "-inf": return -1e400;
			case "nan": return NaN;
			default: return parseFloat(t);
		}
		case P.BOOL: return t === "true";
		case P.INT32:
		case P.UINT32:
		case P.SINT32:
		case P.FIXED32:
		case P.SFIXED32: return parseInt(t, 10);
	}
}
function Pd(e) {
	let t = [], n = {
		tail: e,
		c: "",
		next() {
			return this.tail.length != 0 && (this.c = this.tail[0], this.tail = this.tail.substring(1), !0);
		},
		take(e) {
			if (this.tail.length >= e) {
				let t = this.tail.substring(0, e);
				return this.tail = this.tail.substring(e), t;
			}
			return !1;
		}
	};
	for (; n.next();) if (n.c === "\\") {
		if (n.next()) switch (n.c) {
			case "\\":
				t.push(n.c.charCodeAt(0));
				break;
			case "b":
				t.push(8);
				break;
			case "f":
				t.push(12);
				break;
			case "n":
				t.push(10);
				break;
			case "r":
				t.push(13);
				break;
			case "t":
				t.push(9);
				break;
			case "v":
				t.push(11);
				break;
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 8);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "x": {
				let e = n.c, r = n.take(2);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				t.push(i);
				break;
			}
			case "u": {
				let e = n.c, r = n.take(4);
				if (r === !1) return !1;
				let i = parseInt(e + r, 16);
				if (Number.isNaN(i)) return !1;
				let a = /* @__PURE__ */ new Uint8Array(4);
				new DataView(a.buffer).setInt32(0, i, !0), t.push(a[0], a[1], a[2], a[3]);
				break;
			}
			case "U": {
				let e = n.c, r = n.take(8);
				if (r === !1) return !1;
				let i = F.uEnc(e + r), a = /* @__PURE__ */ new Uint8Array(8), o = new DataView(a.buffer);
				o.setInt32(0, i.lo, !0), o.setInt32(4, i.hi, !0), t.push(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]);
				break;
			}
		}
	} else t.push(n.c.charCodeAt(0));
	return new Uint8Array(t);
}
// node_modules/@bufbuild/protobuf/dist/esm/reflect/nested-types.js
function* Fd(e) {
	switch (e.kind) {
		case "file":
			for (let t of e.messages) yield t, yield* Fd(t);
			yield* e.enums, yield* e.services, yield* e.extensions;
			break;
		case "message":
			for (let t of e.nestedMessages) yield t, yield* Fd(t);
			yield* e.nestedEnums, yield* e.nestedExtensions;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/registry.js
function Id(e, t) {
	return Ld([e, t]);
}
function Ld(e, t) {
	let n = Rd();
	if (!e.length) return n;
	if ("$typeName" in e[0] && e[0].$typeName == "google.protobuf.FileDescriptorSet") {
		for (let r of e[0].file) t?.(r), sf(r, n);
		return n;
	}
	if ("$typeName" in e[0]) {
		let r = e[0], i = e[1], a = /* @__PURE__ */ new Set();
		function o(e) {
			let t = [];
			for (let r of e.dependency) {
				if (n.getFile(r) != null || a.has(r)) continue;
				let o = i(r);
				if (!o) throw Error(`Unable to resolve ${r}, imported by ${e.name}`);
				"kind" in o ? n.addFile(o, !1, !0) : (a.add(o.name), t.push(o));
			}
			return t.concat(...t.map(o));
		}
		for (let e of [r, ...o(r)].reverse()) t?.(e), sf(e, n);
	} else for (let t of e) for (let e of t.files) n.addFile(e);
	return n;
}
function Rd() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	return {
		kind: "registry",
		types: e,
		extendees: t,
		[Symbol.iterator]() {
			return e.values();
		},
		get files() {
			return n.values();
		},
		addFile(e, t, r) {
			if (n.set(e.proto.name, e), !t) for (let t of Fd(e)) this.add(t);
			if (r) for (let n of e.dependencies) this.addFile(n, t, r);
		},
		add(n) {
			if (n.kind == "extension") {
				let e = t.get(n.extendee.typeName);
				e || t.set(n.extendee.typeName, e = /* @__PURE__ */ new Map()), e.set(n.number, n);
			}
			e.set(n.typeName, n);
		},
		get(t) {
			return e.get(t);
		},
		getFile(e) {
			return n.get(e);
		},
		getMessage(t) {
			let n = e.get(t);
			return n?.kind == "message" ? n : void 0;
		},
		getEnum(t) {
			let n = e.get(t);
			return n?.kind == "enum" ? n : void 0;
		},
		getExtension(t) {
			let n = e.get(t);
			return n?.kind == "extension" ? n : void 0;
		},
		getExtensionFor(e, n) {
			return t.get(e.typeName)?.get(n);
		},
		getService(t) {
			let n = e.get(t);
			return n?.kind == "service" ? n : void 0;
		}
	};
}
var zd = 998, Bd = 999, Vd = 9999, Hd = 9, Ud = 10, Wd = 11, Gd = 12, Kd = 14, qd = 3, Jd = 2, Yd = 1, Xd = 0, Zd = 1, Qd = 2, $d = 3, ef = 1, tf = 2, nf = 1, rf = 2, af = 1002, of = {
	998: {
		fieldPresence: 1,
		enumType: 2,
		repeatedFieldEncoding: 2,
		utf8Validation: 3,
		messageEncoding: 1,
		jsonFormat: 2,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1,
		enforceProtoLimits: 1
	},
	999: {
		fieldPresence: 2,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1,
		enforceProtoLimits: 1
	},
	1e3: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 2,
		defaultSymbolVisibility: 1,
		enforceProtoLimits: 1
	},
	1001: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 1,
		defaultSymbolVisibility: 2,
		enforceProtoLimits: 1
	},
	1002: {
		fieldPresence: 1,
		enumType: 1,
		repeatedFieldEncoding: 1,
		utf8Validation: 2,
		messageEncoding: 1,
		jsonFormat: 1,
		enforceNamingStyle: 3,
		defaultSymbolVisibility: 4,
		enforceProtoLimits: 2
	}
};
function sf(e, t) {
	let n = {
		kind: "file",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		edition: gf(e),
		name: e.name.replace(/\.proto$/, ""),
		dependencies: _f(e, t),
		enums: [],
		messages: [],
		extensions: [],
		services: [],
		toString() {
			return `file ${e.name}`;
		}
	}, r = /* @__PURE__ */ new Map(), i = {
		get(e) {
			return r.get(e);
		},
		add(e) {
			jf(e.proto.options?.mapEntry === !0), r.set(e.typeName, e);
		}
	};
	for (let r of e.enumType) uf(r, n, void 0, t);
	for (let r of e.messageType) df(r, n, void 0, t, i);
	for (let r of e.service) ff(r, n, t);
	cf(n, t);
	for (let e of r.values()) lf(e, t, i);
	for (let e of n.messages) lf(e, t, i), cf(e, t);
	t.addFile(n, !0);
}
function cf(e, t) {
	switch (e.kind) {
		case "file":
			for (let n of e.proto.extension) {
				let r = hf(n, e, t);
				e.extensions.push(r), t.add(r);
			}
			break;
		case "message":
			for (let n of e.proto.extension) {
				let r = hf(n, e, t);
				e.nestedExtensions.push(r), t.add(r);
			}
			for (let n of e.nestedMessages) cf(n, t);
	}
}
function lf(e, t, n) {
	let r = e.proto.oneofDecl.map((t) => mf(t, e)), i = /* @__PURE__ */ new Set();
	for (let a of e.proto.field) {
		let o = Cf(a, r), s = hf(a, e, t, o, n);
		e.fields.push(s), e.field[s.localName] = s, o === void 0 ? e.members.push(s) : (o.fields.push(s), i.has(o) || (i.add(o), e.members.push(o)));
	}
	for (let t of r.filter((e) => i.has(e))) e.oneofs.push(t);
	for (let r of e.nestedMessages) lf(r, t, n);
}
function uf(e, t, n, r) {
	var i, a;
	let o = vf(e.name, e.value), s = {
		kind: "enum",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		open: !0,
		name: e.name,
		typeName: xf(e, n, t),
		value: {},
		values: [],
		sharedPrefix: o,
		toString() {
			return `enum ${this.typeName}`;
		}
	};
	s.open = Df(s), r.add(s);
	for (let t of e.value) {
		let e = t.name, n = {
			kind: "enum_value",
			proto: t,
			deprecated: t.options?.deprecated ?? !1,
			parent: s,
			name: e,
			localName: Ad(o == null ? e : e.substring(o.length)),
			number: t.number,
			jsonName: yf(t) ?? e,
			toString() {
				return `enum value ${s.typeName}.${e}`;
			}
		};
		s.values.push(n), (i = s.value)[a = t.number] ?? (i[a] = n);
	}
	(n?.nestedEnums ?? t.enums).push(s);
}
function df(e, t, n, r, i) {
	let a = {
		kind: "message",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		parent: n,
		name: e.name,
		typeName: xf(e, n, t),
		fields: [],
		field: {},
		oneofs: [],
		members: [],
		nestedEnums: [],
		nestedMessages: [],
		nestedExtensions: [],
		toString() {
			return `message ${this.typeName}`;
		}
	};
	e.options?.mapEntry === !0 ? i.add(a) : ((n?.nestedMessages ?? t.messages).push(a), r.add(a));
	for (let n of e.enumType) uf(n, t, a, r);
	for (let n of e.nestedType) df(n, t, a, r, i);
}
function ff(e, t, n) {
	let r = {
		kind: "service",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		file: t,
		name: e.name,
		typeName: xf(e, void 0, t),
		methods: [],
		method: {},
		toString() {
			return `service ${this.typeName}`;
		}
	};
	t.services.push(r), n.add(r);
	for (let t of e.method) {
		let e = pf(t, r, n);
		r.methods.push(e), r.method[e.localName] = e;
	}
}
function pf(e, t, n) {
	let r;
	r = e.clientStreaming && e.serverStreaming ? "bidi_streaming" : e.clientStreaming ? "client_streaming" : e.serverStreaming ? "server_streaming" : "unary";
	let i = n.getMessage(Sf(e.inputType)), a = n.getMessage(Sf(e.outputType));
	jf(i, `invalid MethodDescriptorProto: input_type ${e.inputType} not found`), jf(a, `invalid MethodDescriptorProto: output_type ${e.inputType} not found`);
	let o = e.name;
	return {
		kind: "rpc",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		parent: t,
		name: o,
		localName: Ad(o.length ? Ad(o[0].toLowerCase() + o.substring(1)) : o),
		methodKind: r,
		input: i,
		output: a,
		idempotency: e.options?.idempotencyLevel ?? Xd,
		toString() {
			return `rpc ${t.typeName}.${o}`;
		}
	};
}
function mf(e, t) {
	return {
		kind: "oneof",
		proto: e,
		deprecated: !1,
		parent: t,
		fields: [],
		name: e.name,
		localName: Ad(Dd(e.name)),
		toString() {
			return `oneof ${t.typeName}.${this.name}`;
		}
	};
}
function hf(e, t, n, r, i) {
	let a = i === void 0, o = {
		kind: "field",
		proto: e,
		deprecated: e.options?.deprecated ?? !1,
		name: e.name,
		number: e.number,
		scalar: void 0,
		message: void 0,
		enum: void 0,
		presence: wf(e, r, a, t),
		utf8Validation: kf(e, t),
		listKind: void 0,
		mapKind: void 0,
		mapKey: void 0,
		delimitedEncoding: void 0,
		packed: void 0,
		longAsString: !1,
		getDefaultValue: void 0
	}, s;
	if (a) {
		let r = t.kind == "file" ? t : t.file, i = t.kind == "file" ? void 0 : t, a = xf(e, i, r);
		o.kind = "extension", o.file = r, o.parent = i, o.oneof = void 0, o.typeName = a, o.jsonName = `[${a}]`, s = () => `extension ${a}`;
		let c = n.getMessage(Sf(e.extendee));
		jf(c, `invalid FieldDescriptorProto: extendee ${e.extendee} not found`), o.extendee = c;
	} else {
		let n = t;
		jf(n.kind == "message"), o.parent = n, o.oneof = r, o.localName = r ? Dd(e.name) : Ad(Dd(e.name)), o.jsonName = e.jsonName, s = () => `field ${n.typeName}.${e.name}`;
	}
	Object.defineProperty(o, "toString", {
		value: s,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
	let c = e.label, l = e.type, u = e.options?.jstype;
	if (c === qd) {
		let r = l == Wd ? i?.get(Sf(e.typeName)) : void 0;
		if (r) {
			o.fieldKind = "map";
			let { key: e, value: t } = Ef(r);
			return o.mapKey = e.scalar, o.mapKind = t.fieldKind, o.message = t.message, o.delimitedEncoding = !1, o.enum = t.enum, o.scalar = t.scalar, o;
		}
		switch (o.fieldKind = "list", l) {
			case Wd:
			case Ud:
				o.listKind = "message", o.message = n.getMessage(Sf(e.typeName)), jf(o.message), o.delimitedEncoding = Of(e, t);
				break;
			case Kd:
				o.listKind = "enum", o.enum = n.getEnum(Sf(e.typeName)), jf(o.enum);
				break;
			default: o.listKind = "scalar", o.scalar = l, o.longAsString = u == Yd;
		}
		return o.packed = Tf(e, t), o;
	}
	switch (l) {
		case Wd:
		case Ud:
			o.fieldKind = "message", o.message = n.getMessage(Sf(e.typeName)), jf(o.message, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.delimitedEncoding = Of(e, t), o.getDefaultValue = () => void 0;
			break;
		case Kd: {
			let t = n.getEnum(Sf(e.typeName));
			jf(t !== void 0, `invalid FieldDescriptorProto: type_name ${e.typeName} not found`), o.fieldKind = "enum", o.enum = n.getEnum(Sf(e.typeName)), o.getDefaultValue = () => Bl(e, "defaultValue") ? Md(t, e.defaultValue) : void 0;
			break;
		}
		default: o.fieldKind = "scalar", o.scalar = l, o.longAsString = u == Yd, o.getDefaultValue = () => Bl(e, "defaultValue") ? Nd(l, e.defaultValue) : void 0;
	}
	return o;
}
function gf(e) {
	switch (e.syntax) {
		case "":
		case "proto2": return zd;
		case "proto3": return Bd;
		case "editions":
			if (e.edition === Vd) return af;
			if (e.edition in of) return e.edition;
			throw Error(`${e.name}: unsupported edition`);
		default: throw Error(`${e.name}: unsupported syntax "${e.syntax}"`);
	}
}
function _f(e, t) {
	return e.dependency.map((n) => {
		let r = t.getFile(n);
		if (!r) throw Error(`Cannot find ${n}, imported by ${e.name}`);
		return r;
	});
}
function vf(e, t) {
	let n = bf(e) + "_";
	for (let e of t) {
		if (!e.name.toLowerCase().startsWith(n)) return;
		let t = e.name.substring(n.length);
		if (t.length == 0 || /^\d/.test(t)) return;
	}
	return n;
}
function yf(e) {
	let t;
	for (let n of e.options?.$unknown ?? []) {
		if (n.no !== 998 || n.wireType !== z.LengthDelimited) continue;
		let e = new Au(new Au(n.data).bytes());
		for (; e.pos < e.len;) {
			let [n, r] = e.tag();
			n === 1 && r === z.LengthDelimited ? t = e.string() : e.skip(r, n);
		}
	}
	return t;
}
function bf(e) {
	return (e.substring(0, 1) + e.substring(1).replace(/[A-Z]/g, (e) => "_" + e)).toLowerCase();
}
function xf(e, t, n) {
	let r;
	return r = t ? `${t.typeName}.${e.name}` : n.proto.package.length > 0 ? `${n.proto.package}.${e.name}` : `${e.name}`, r;
}
function Sf(e) {
	return e.startsWith(".") ? e.substring(1) : e;
}
function Cf(e, t) {
	if (!Bl(e, "oneofIndex") || e.proto3Optional) return;
	let n = t[e.oneofIndex];
	return jf(n, `invalid FieldDescriptorProto: oneof #${e.oneofIndex} for field #${e.number} not found`), n;
}
function wf(e, t, n, r) {
	if (e.label == Jd) return $d;
	if (e.label == qd) return Qd;
	if (t || e.proto3Optional || n) return Zd;
	let i = Af("fieldPresence", {
		proto: e,
		parent: r
	});
	return i == Qd && (e.type == Wd || e.type == Ud) ? Zd : i;
}
function Tf(e, t) {
	if (e.label != qd) return !1;
	switch (e.type) {
		case Hd:
		case Gd:
		case Ud:
		case Wd: return !1;
	}
	let n = e.options;
	return n && Bl(n, "packed") ? n.packed : ef == Af("repeatedFieldEncoding", {
		proto: e,
		parent: t
	});
}
function Ef(e) {
	let t = e.fields.find((e) => e.number === 1), n = e.fields.find((e) => e.number === 2);
	return jf(t && t.fieldKind == "scalar" && t.scalar != P.BYTES && t.scalar != P.FLOAT && t.scalar != P.DOUBLE && n && n.fieldKind != "list" && n.fieldKind != "map"), {
		key: t,
		value: n
	};
}
function Df(e) {
	return nf == Af("enumType", {
		proto: e.proto,
		parent: e.parent ?? e.file
	});
}
function Of(e, t) {
	return e.type == Ud || tf == Af("messageEncoding", {
		proto: e,
		parent: t
	});
}
function kf(e, t) {
	return rf == Af("utf8Validation", {
		proto: e,
		parent: t
	});
}
function Af(e, t) {
	let n = t.proto.options?.features;
	if (n) {
		let t = n[e];
		if (t != 0) return t;
	}
	if ("kind" in t) {
		if (t.kind == "message") return Af(e, t.parent ?? t.file);
		let n = of[t.edition];
		if (!n) throw Error(`feature default for edition ${t.edition} not found`);
		return n[e];
	}
	return Af(e, t.parent);
}
function jf(e, t) {
	if (!e) throw Error(t);
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/boot.js
function Mf(e) {
	let t = Nf(e);
	return t.messageType.forEach(jd), Id(t, () => void 0).getFile(t.name);
}
function Nf(e) {
	return Object.assign(Object.create({
		syntax: "",
		edition: 0
	}), Object.assign(Object.assign({
		$typeName: "google.protobuf.FileDescriptorProto",
		dependency: [],
		publicDependency: [],
		weakDependency: [],
		optionDependency: [],
		service: [],
		extension: []
	}, e), {
		messageType: e.messageType.map(Pf),
		enumType: e.enumType.map(Lf)
	}));
}
function Pf(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.DescriptorProto",
		name: e.name,
		field: e.field?.map(Ff) ?? [],
		extension: [],
		nestedType: e.nestedType?.map(Pf) ?? [],
		enumType: e.enumType?.map(Lf) ?? [],
		extensionRange: e.extensionRange?.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e)) ?? [],
		oneofDecl: [],
		reservedRange: [],
		reservedName: []
	});
}
function Ff(e) {
	return Object.assign(Object.create({
		label: 1,
		typeName: "",
		extendee: "",
		defaultValue: "",
		oneofIndex: 0,
		jsonName: "",
		proto3Optional: !1
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, e), { options: e.options ? If(e.options) : void 0 }));
}
function If(e) {
	return Object.assign(Object.create({
		ctype: 0,
		packed: !1,
		jstype: 0,
		lazy: !1,
		unverifiedLazy: !1,
		deprecated: !1,
		weak: !1,
		debugRedact: !1,
		retention: 0
	}), Object.assign(Object.assign({ $typeName: "google.protobuf.FieldOptions" }, e), {
		targets: e.targets ?? [],
		editionDefaults: e.editionDefaults?.map((e) => Object.assign({ $typeName: "google.protobuf.FieldOptions.EditionDefault" }, e)) ?? [],
		uninterpretedOption: []
	}));
}
function Lf(e) {
	return Object.assign(Object.create({ visibility: 0 }), {
		$typeName: "google.protobuf.EnumDescriptorProto",
		name: e.name,
		reservedName: [],
		reservedRange: [],
		value: e.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
	});
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/message.js
function Rf(e, t, ...n) {
	return n.reduce((e, t) => e.nestedMessages[t], e.messages[t]);
}
var zf = /*@__PURE__*/ Rf(/* @__PURE__ */ Mf({
	name: "google/protobuf/descriptor.proto",
	package: "google.protobuf",
	messageType: [
		{
			name: "FileDescriptorSet",
			field: [{
				name: "file",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.FileDescriptorProto"
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "FileDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "package",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "dependency",
					number: 3,
					type: 9,
					label: 3
				},
				{
					name: "public_dependency",
					number: 10,
					type: 5,
					label: 3
				},
				{
					name: "weak_dependency",
					number: 11,
					type: 5,
					label: 3
				},
				{
					name: "option_dependency",
					number: 15,
					type: 9,
					label: 3
				},
				{
					name: "message_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "service",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ServiceDescriptorProto"
				},
				{
					name: "extension",
					number: 7,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FileOptions"
				},
				{
					name: "source_code_info",
					number: 9,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.SourceCodeInfo"
				},
				{
					name: "syntax",
					number: 12,
					type: 9,
					label: 1
				},
				{
					name: "edition",
					number: 14,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			]
		},
		{
			name: "DescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "field",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "extension",
					number: 6,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldDescriptorProto"
				},
				{
					name: "nested_type",
					number: 3,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto"
				},
				{
					name: "enum_type",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto"
				},
				{
					name: "extension_range",
					number: 5,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ExtensionRange"
				},
				{
					name: "oneof_decl",
					number: 8,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.OneofDescriptorProto"
				},
				{
					name: "options",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MessageOptions"
				},
				{
					name: "reserved_range",
					number: 9,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.DescriptorProto.ReservedRange"
				},
				{
					name: "reserved_name",
					number: 10,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 11,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "ExtensionRange",
				field: [
					{
						name: "start",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 2,
						type: 5,
						label: 1
					},
					{
						name: "options",
						number: 3,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.ExtensionRangeOptions"
					}
				]
			}, {
				name: "ReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "ExtensionRangeOptions",
			field: [
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				},
				{
					name: "declaration",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.ExtensionRangeOptions.Declaration",
					options: { retention: 2 }
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "verification",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState",
					defaultValue: "UNVERIFIED",
					options: { retention: 2 }
				}
			],
			nestedType: [{
				name: "Declaration",
				field: [
					{
						name: "number",
						number: 1,
						type: 5,
						label: 1
					},
					{
						name: "full_name",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "type",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "reserved",
						number: 5,
						type: 8,
						label: 1
					},
					{
						name: "repeated",
						number: 6,
						type: 8,
						label: 1
					}
				]
			}],
			enumType: [{
				name: "VerificationState",
				value: [{
					name: "DECLARATION",
					number: 0
				}, {
					name: "UNVERIFIED",
					number: 1
				}]
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 3,
					type: 5,
					label: 1
				},
				{
					name: "label",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Label"
				},
				{
					name: "type",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldDescriptorProto.Type"
				},
				{
					name: "type_name",
					number: 6,
					type: 9,
					label: 1
				},
				{
					name: "extendee",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "default_value",
					number: 7,
					type: 9,
					label: 1
				},
				{
					name: "oneof_index",
					number: 9,
					type: 5,
					label: 1
				},
				{
					name: "json_name",
					number: 10,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 8,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions"
				},
				{
					name: "proto3_optional",
					number: 17,
					type: 8,
					label: 1
				}
			],
			enumType: [{
				name: "Type",
				value: [
					{
						name: "TYPE_DOUBLE",
						number: 1
					},
					{
						name: "TYPE_FLOAT",
						number: 2
					},
					{
						name: "TYPE_INT64",
						number: 3
					},
					{
						name: "TYPE_UINT64",
						number: 4
					},
					{
						name: "TYPE_INT32",
						number: 5
					},
					{
						name: "TYPE_FIXED64",
						number: 6
					},
					{
						name: "TYPE_FIXED32",
						number: 7
					},
					{
						name: "TYPE_BOOL",
						number: 8
					},
					{
						name: "TYPE_STRING",
						number: 9
					},
					{
						name: "TYPE_GROUP",
						number: 10
					},
					{
						name: "TYPE_MESSAGE",
						number: 11
					},
					{
						name: "TYPE_BYTES",
						number: 12
					},
					{
						name: "TYPE_UINT32",
						number: 13
					},
					{
						name: "TYPE_ENUM",
						number: 14
					},
					{
						name: "TYPE_SFIXED32",
						number: 15
					},
					{
						name: "TYPE_SFIXED64",
						number: 16
					},
					{
						name: "TYPE_SINT32",
						number: 17
					},
					{
						name: "TYPE_SINT64",
						number: 18
					}
				]
			}, {
				name: "Label",
				value: [
					{
						name: "LABEL_OPTIONAL",
						number: 1
					},
					{
						name: "LABEL_REPEATED",
						number: 3
					},
					{
						name: "LABEL_REQUIRED",
						number: 2
					}
				]
			}]
		},
		{
			name: "OneofDescriptorProto",
			field: [{
				name: "name",
				number: 1,
				type: 9,
				label: 1
			}, {
				name: "options",
				number: 2,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.OneofOptions"
			}]
		},
		{
			name: "EnumDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "value",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumValueDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumOptions"
				},
				{
					name: "reserved_range",
					number: 4,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange"
				},
				{
					name: "reserved_name",
					number: 5,
					type: 9,
					label: 3
				},
				{
					name: "visibility",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.SymbolVisibility"
				}
			],
			nestedType: [{
				name: "EnumReservedRange",
				field: [{
					name: "start",
					number: 1,
					type: 5,
					label: 1
				}, {
					name: "end",
					number: 2,
					type: 5,
					label: 1
				}]
			}]
		},
		{
			name: "EnumValueDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "number",
					number: 2,
					type: 5,
					label: 1
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.EnumValueOptions"
				}
			]
		},
		{
			name: "ServiceDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "method",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.MethodDescriptorProto"
				},
				{
					name: "options",
					number: 3,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.ServiceOptions"
				}
			]
		},
		{
			name: "MethodDescriptorProto",
			field: [
				{
					name: "name",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "input_type",
					number: 2,
					type: 9,
					label: 1
				},
				{
					name: "output_type",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "options",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.MethodOptions"
				},
				{
					name: "client_streaming",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "server_streaming",
					number: 6,
					type: 8,
					label: 1,
					defaultValue: "false"
				}
			]
		},
		{
			name: "FileOptions",
			field: [
				{
					name: "java_package",
					number: 1,
					type: 9,
					label: 1
				},
				{
					name: "java_outer_classname",
					number: 8,
					type: 9,
					label: 1
				},
				{
					name: "java_multiple_files",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false",
					options: {}
				},
				{
					name: "java_generate_equals_and_hash",
					number: 20,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "java_string_check_utf8",
					number: 27,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "optimize_for",
					number: 9,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FileOptions.OptimizeMode",
					defaultValue: "SPEED"
				},
				{
					name: "go_package",
					number: 11,
					type: 9,
					label: 1
				},
				{
					name: "cc_generic_services",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "java_generic_services",
					number: 17,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "py_generic_services",
					number: 18,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 23,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "cc_enable_arenas",
					number: 31,
					type: 8,
					label: 1,
					defaultValue: "true",
					options: {}
				},
				{
					name: "objc_class_prefix",
					number: 36,
					type: 9,
					label: 1
				},
				{
					name: "csharp_namespace",
					number: 37,
					type: 9,
					label: 1
				},
				{
					name: "swift_prefix",
					number: 39,
					type: 9,
					label: 1
				},
				{
					name: "php_class_prefix",
					number: 40,
					type: 9,
					label: 1
				},
				{
					name: "php_namespace",
					number: 41,
					type: 9,
					label: 1
				},
				{
					name: "php_metadata_namespace",
					number: 44,
					type: 9,
					label: 1
				},
				{
					name: "ruby_package",
					number: 45,
					type: 9,
					label: 1
				},
				{
					name: "features",
					number: 50,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "OptimizeMode",
				value: [
					{
						name: "SPEED",
						number: 1
					},
					{
						name: "CODE_SIZE",
						number: 2
					},
					{
						name: "LITE_RUNTIME",
						number: 3
					}
				]
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MessageOptions",
			field: [
				{
					name: "message_set_wire_format",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "no_standard_descriptor_accessor",
					number: 2,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "map_entry",
					number: 7,
					type: 8,
					label: 1
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 11,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 12,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "FieldOptions",
			field: [
				{
					name: "ctype",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.CType",
					defaultValue: "STRING"
				},
				{
					name: "packed",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "jstype",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.JSType",
					defaultValue: "JS_NORMAL"
				},
				{
					name: "lazy",
					number: 5,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "unverified_lazy",
					number: 15,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "weak",
					number: 10,
					type: 8,
					label: 1,
					defaultValue: "false",
					options: { deprecated: !0 }
				},
				{
					name: "debug_redact",
					number: 16,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "retention",
					number: 17,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.OptionRetention"
				},
				{
					name: "targets",
					number: 19,
					type: 14,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.OptionTargetType"
				},
				{
					name: "edition_defaults",
					number: 20,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FieldOptions.EditionDefault"
				},
				{
					name: "features",
					number: 21,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "feature_support",
					number: 22,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			nestedType: [{
				name: "EditionDefault",
				field: [{
					name: "edition",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}, {
					name: "value",
					number: 2,
					type: 9,
					label: 1
				}]
			}, {
				name: "FeatureSupport",
				field: [
					{
						name: "edition_introduced",
						number: 1,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "edition_deprecated",
						number: 2,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "deprecation_warning",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "edition_removed",
						number: 4,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "removal_error",
						number: 5,
						type: 9,
						label: 1
					}
				]
			}],
			enumType: [
				{
					name: "CType",
					value: [
						{
							name: "STRING",
							number: 0
						},
						{
							name: "CORD",
							number: 1
						},
						{
							name: "STRING_PIECE",
							number: 2
						}
					]
				},
				{
					name: "JSType",
					value: [
						{
							name: "JS_NORMAL",
							number: 0
						},
						{
							name: "JS_STRING",
							number: 1
						},
						{
							name: "JS_NUMBER",
							number: 2
						}
					]
				},
				{
					name: "OptionRetention",
					value: [
						{
							name: "RETENTION_UNKNOWN",
							number: 0
						},
						{
							name: "RETENTION_RUNTIME",
							number: 1
						},
						{
							name: "RETENTION_SOURCE",
							number: 2
						}
					]
				},
				{
					name: "OptionTargetType",
					value: [
						{
							name: "TARGET_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "TARGET_TYPE_FILE",
							number: 1
						},
						{
							name: "TARGET_TYPE_EXTENSION_RANGE",
							number: 2
						},
						{
							name: "TARGET_TYPE_MESSAGE",
							number: 3
						},
						{
							name: "TARGET_TYPE_FIELD",
							number: 4
						},
						{
							name: "TARGET_TYPE_ONEOF",
							number: 5
						},
						{
							name: "TARGET_TYPE_ENUM",
							number: 6
						},
						{
							name: "TARGET_TYPE_ENUM_ENTRY",
							number: 7
						},
						{
							name: "TARGET_TYPE_SERVICE",
							number: 8
						},
						{
							name: "TARGET_TYPE_METHOD",
							number: 9
						}
					]
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "OneofOptions",
			field: [{
				name: "features",
				number: 1,
				type: 11,
				label: 1,
				typeName: ".google.protobuf.FeatureSet"
			}, {
				name: "uninterpreted_option",
				number: 999,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.UninterpretedOption"
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumOptions",
			field: [
				{
					name: "allow_alias",
					number: 2,
					type: 8,
					label: 1
				},
				{
					name: "deprecated",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "deprecated_legacy_json_field_conflicts",
					number: 6,
					type: 8,
					label: 1,
					options: { deprecated: !0 }
				},
				{
					name: "features",
					number: 7,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "EnumValueOptions",
			field: [
				{
					name: "deprecated",
					number: 1,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "features",
					number: 2,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "debug_redact",
					number: 3,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "feature_support",
					number: 4,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FieldOptions.FeatureSupport"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "ServiceOptions",
			field: [
				{
					name: "features",
					number: 34,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "MethodOptions",
			field: [
				{
					name: "deprecated",
					number: 33,
					type: 8,
					label: 1,
					defaultValue: "false"
				},
				{
					name: "idempotency_level",
					number: 34,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.MethodOptions.IdempotencyLevel",
					defaultValue: "IDEMPOTENCY_UNKNOWN"
				},
				{
					name: "features",
					number: 35,
					type: 11,
					label: 1,
					typeName: ".google.protobuf.FeatureSet"
				},
				{
					name: "uninterpreted_option",
					number: 999,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption"
				}
			],
			enumType: [{
				name: "IdempotencyLevel",
				value: [
					{
						name: "IDEMPOTENCY_UNKNOWN",
						number: 0
					},
					{
						name: "NO_SIDE_EFFECTS",
						number: 1
					},
					{
						name: "IDEMPOTENT",
						number: 2
					}
				]
			}],
			extensionRange: [{
				start: 990,
				end: 999
			}, {
				start: 1e3,
				end: 536870912
			}]
		},
		{
			name: "UninterpretedOption",
			field: [
				{
					name: "name",
					number: 2,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.UninterpretedOption.NamePart"
				},
				{
					name: "identifier_value",
					number: 3,
					type: 9,
					label: 1
				},
				{
					name: "positive_int_value",
					number: 4,
					type: 4,
					label: 1
				},
				{
					name: "negative_int_value",
					number: 5,
					type: 3,
					label: 1
				},
				{
					name: "double_value",
					number: 6,
					type: 1,
					label: 1
				},
				{
					name: "string_value",
					number: 7,
					type: 12,
					label: 1
				},
				{
					name: "aggregate_value",
					number: 8,
					type: 9,
					label: 1
				}
			],
			nestedType: [{
				name: "NamePart",
				field: [{
					name: "name_part",
					number: 1,
					type: 9,
					label: 2
				}, {
					name: "is_extension",
					number: 2,
					type: 8,
					label: 2
				}]
			}]
		},
		{
			name: "FeatureSet",
			field: [
				{
					name: "field_presence",
					number: 1,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.FieldPresence",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [
							{
								value: "EXPLICIT",
								edition: 900
							},
							{
								value: "IMPLICIT",
								edition: 999
							},
							{
								value: "EXPLICIT",
								edition: 1e3
							}
						]
					}
				},
				{
					name: "enum_type",
					number: 2,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnumType",
					options: {
						retention: 1,
						targets: [6, 1],
						editionDefaults: [{
							value: "CLOSED",
							edition: 900
						}, {
							value: "OPEN",
							edition: 999
						}]
					}
				},
				{
					name: "repeated_field_encoding",
					number: 3,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "EXPANDED",
							edition: 900
						}, {
							value: "PACKED",
							edition: 999
						}]
					}
				},
				{
					name: "utf8_validation",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.Utf8Validation",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "NONE",
							edition: 900
						}, {
							value: "VERIFY",
							edition: 999
						}]
					}
				},
				{
					name: "message_encoding",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.MessageEncoding",
					options: {
						retention: 1,
						targets: [4, 1],
						editionDefaults: [{
							value: "LENGTH_PREFIXED",
							edition: 900
						}]
					}
				},
				{
					name: "json_format",
					number: 6,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.JsonFormat",
					options: {
						retention: 1,
						targets: [
							3,
							6,
							1
						],
						editionDefaults: [{
							value: "LEGACY_BEST_EFFORT",
							edition: 900
						}, {
							value: "ALLOW",
							edition: 999
						}]
					}
				},
				{
					name: "enforce_naming_style",
					number: 7,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle",
					options: {
						retention: 2,
						targets: [
							1,
							2,
							3,
							4,
							5,
							6,
							7,
							8,
							9
						],
						editionDefaults: [
							{
								value: "STYLE_LEGACY",
								edition: 900
							},
							{
								value: "STYLE2024",
								edition: 1001
							},
							{
								value: "STYLE2026",
								edition: 1002
							}
						]
					}
				},
				{
					name: "default_symbol_visibility",
					number: 8,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility",
					options: {
						retention: 2,
						targets: [1],
						editionDefaults: [
							{
								value: "EXPORT_ALL",
								edition: 900
							},
							{
								value: "EXPORT_TOP_LEVEL",
								edition: 1001
							},
							{
								value: "STRICT",
								edition: 1002
							}
						]
					}
				},
				{
					name: "enforce_proto_limits",
					number: 9,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.FeatureSet.ProtoLimitsFeature.EnforceProtoLimits",
					options: {
						retention: 2,
						targets: [
							6,
							3,
							4,
							5
						],
						editionDefaults: [{
							value: "LEGACY_NO_EXPLICIT_LIMITS",
							edition: 900
						}, {
							value: "PROTO_LIMITS2026",
							edition: 1002
						}]
					}
				}
			],
			nestedType: [{
				name: "VisibilityFeature",
				enumType: [{
					name: "DefaultSymbolVisibility",
					value: [
						{
							name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN",
							number: 0
						},
						{
							name: "EXPORT_ALL",
							number: 1
						},
						{
							name: "EXPORT_TOP_LEVEL",
							number: 2
						},
						{
							name: "LOCAL_ALL",
							number: 3
						},
						{
							name: "STRICT",
							number: 4
						}
					]
				}]
			}, {
				name: "ProtoLimitsFeature",
				enumType: [{
					name: "EnforceProtoLimits",
					value: [
						{
							name: "PROTO_LIMITS_UNKNOWN",
							number: 0
						},
						{
							name: "LEGACY_NO_EXPLICIT_LIMITS",
							number: 1
						},
						{
							name: "PROTO_LIMITS2026",
							number: 2
						}
					]
				}]
			}],
			enumType: [
				{
					name: "FieldPresence",
					value: [
						{
							name: "FIELD_PRESENCE_UNKNOWN",
							number: 0
						},
						{
							name: "EXPLICIT",
							number: 1
						},
						{
							name: "IMPLICIT",
							number: 2
						},
						{
							name: "LEGACY_REQUIRED",
							number: 3
						}
					]
				},
				{
					name: "EnumType",
					value: [
						{
							name: "ENUM_TYPE_UNKNOWN",
							number: 0
						},
						{
							name: "OPEN",
							number: 1
						},
						{
							name: "CLOSED",
							number: 2
						}
					]
				},
				{
					name: "RepeatedFieldEncoding",
					value: [
						{
							name: "REPEATED_FIELD_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "PACKED",
							number: 1
						},
						{
							name: "EXPANDED",
							number: 2
						}
					]
				},
				{
					name: "Utf8Validation",
					value: [
						{
							name: "UTF8_VALIDATION_UNKNOWN",
							number: 0
						},
						{
							name: "VERIFY",
							number: 2
						},
						{
							name: "NONE",
							number: 3
						}
					]
				},
				{
					name: "MessageEncoding",
					value: [
						{
							name: "MESSAGE_ENCODING_UNKNOWN",
							number: 0
						},
						{
							name: "LENGTH_PREFIXED",
							number: 1
						},
						{
							name: "DELIMITED",
							number: 2
						}
					]
				},
				{
					name: "JsonFormat",
					value: [
						{
							name: "JSON_FORMAT_UNKNOWN",
							number: 0
						},
						{
							name: "ALLOW",
							number: 1
						},
						{
							name: "LEGACY_BEST_EFFORT",
							number: 2
						}
					]
				},
				{
					name: "EnforceNamingStyle",
					value: [
						{
							name: "ENFORCE_NAMING_STYLE_UNKNOWN",
							number: 0
						},
						{
							name: "STYLE2024",
							number: 1
						},
						{
							name: "STYLE_LEGACY",
							number: 2
						},
						{
							name: "STYLE2026",
							number: 3
						}
					]
				}
			],
			extensionRange: [
				{
					start: 1e3,
					end: 9995
				},
				{
					start: 9995,
					end: 1e4
				},
				{
					start: 1e4,
					end: 10001
				}
			]
		},
		{
			name: "FeatureSetDefaults",
			field: [
				{
					name: "defaults",
					number: 1,
					type: 11,
					label: 3,
					typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault"
				},
				{
					name: "minimum_edition",
					number: 4,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				},
				{
					name: "maximum_edition",
					number: 5,
					type: 14,
					label: 1,
					typeName: ".google.protobuf.Edition"
				}
			],
			nestedType: [{
				name: "FeatureSetEditionDefault",
				field: [
					{
						name: "edition",
						number: 3,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.Edition"
					},
					{
						name: "overridable_features",
						number: 4,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					},
					{
						name: "fixed_features",
						number: 5,
						type: 11,
						label: 1,
						typeName: ".google.protobuf.FeatureSet"
					}
				]
			}]
		},
		{
			name: "SourceCodeInfo",
			field: [{
				name: "location",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.SourceCodeInfo.Location"
			}],
			nestedType: [{
				name: "Location",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "span",
						number: 2,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "leading_comments",
						number: 3,
						type: 9,
						label: 1
					},
					{
						name: "trailing_comments",
						number: 4,
						type: 9,
						label: 1
					},
					{
						name: "leading_detached_comments",
						number: 6,
						type: 9,
						label: 3
					}
				]
			}],
			extensionRange: [{
				start: 536e6,
				end: 536000001
			}]
		},
		{
			name: "GeneratedCodeInfo",
			field: [{
				name: "annotation",
				number: 1,
				type: 11,
				label: 3,
				typeName: ".google.protobuf.GeneratedCodeInfo.Annotation"
			}],
			nestedType: [{
				name: "Annotation",
				field: [
					{
						name: "path",
						number: 1,
						type: 5,
						label: 3,
						options: { packed: !0 }
					},
					{
						name: "source_file",
						number: 2,
						type: 9,
						label: 1
					},
					{
						name: "begin",
						number: 3,
						type: 5,
						label: 1
					},
					{
						name: "end",
						number: 4,
						type: 5,
						label: 1
					},
					{
						name: "semantic",
						number: 5,
						type: 14,
						label: 1,
						typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic"
					}
				],
				enumType: [{
					name: "Semantic",
					value: [
						{
							name: "NONE",
							number: 0
						},
						{
							name: "SET",
							number: 1
						},
						{
							name: "ALIAS",
							number: 2
						}
					]
				}]
			}]
		}
	],
	enumType: [{
		name: "Edition",
		value: [
			{
				name: "EDITION_UNKNOWN",
				number: 0
			},
			{
				name: "EDITION_LEGACY",
				number: 900
			},
			{
				name: "EDITION_PROTO2",
				number: 998
			},
			{
				name: "EDITION_PROTO3",
				number: 999
			},
			{
				name: "EDITION_2023",
				number: 1e3
			},
			{
				name: "EDITION_2024",
				number: 1001
			},
			{
				name: "EDITION_2026",
				number: 1002
			},
			{
				name: "EDITION_UNSTABLE",
				number: 9999
			},
			{
				name: "EDITION_1_TEST_ONLY",
				number: 1
			},
			{
				name: "EDITION_2_TEST_ONLY",
				number: 2
			},
			{
				name: "EDITION_99997_TEST_ONLY",
				number: 99997
			},
			{
				name: "EDITION_99998_TEST_ONLY",
				number: 99998
			},
			{
				name: "EDITION_99999_TEST_ONLY",
				number: 99999
			},
			{
				name: "EDITION_MAX",
				number: 0x7fffffff
			}
		]
	}, {
		name: "SymbolVisibility",
		value: [
			{
				name: "VISIBILITY_UNSET",
				number: 0
			},
			{
				name: "VISIBILITY_LOCAL",
				number: 1
			},
			{
				name: "VISIBILITY_EXPORT",
				number: 2
			}
		]
	}]
}), 1), Bf;
(function(e) {
	e[e.DECLARATION = 0] = "DECLARATION", e[e.UNVERIFIED = 1] = "UNVERIFIED";
})(Bf ||= {});
var Vf;
(function(e) {
	e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.GROUP = 10] = "GROUP", e[e.MESSAGE = 11] = "MESSAGE", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.ENUM = 14] = "ENUM", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(Vf ||= {});
var Hf;
(function(e) {
	e[e.OPTIONAL = 1] = "OPTIONAL", e[e.REPEATED = 3] = "REPEATED", e[e.REQUIRED = 2] = "REQUIRED";
})(Hf ||= {});
var Uf;
(function(e) {
	e[e.SPEED = 1] = "SPEED", e[e.CODE_SIZE = 2] = "CODE_SIZE", e[e.LITE_RUNTIME = 3] = "LITE_RUNTIME";
})(Uf ||= {});
var Wf;
(function(e) {
	e[e.STRING = 0] = "STRING", e[e.CORD = 1] = "CORD", e[e.STRING_PIECE = 2] = "STRING_PIECE";
})(Wf ||= {});
var Gf;
(function(e) {
	e[e.JS_NORMAL = 0] = "JS_NORMAL", e[e.JS_STRING = 1] = "JS_STRING", e[e.JS_NUMBER = 2] = "JS_NUMBER";
})(Gf ||= {});
var Kf;
(function(e) {
	e[e.RETENTION_UNKNOWN = 0] = "RETENTION_UNKNOWN", e[e.RETENTION_RUNTIME = 1] = "RETENTION_RUNTIME", e[e.RETENTION_SOURCE = 2] = "RETENTION_SOURCE";
})(Kf ||= {});
var qf;
(function(e) {
	e[e.TARGET_TYPE_UNKNOWN = 0] = "TARGET_TYPE_UNKNOWN", e[e.TARGET_TYPE_FILE = 1] = "TARGET_TYPE_FILE", e[e.TARGET_TYPE_EXTENSION_RANGE = 2] = "TARGET_TYPE_EXTENSION_RANGE", e[e.TARGET_TYPE_MESSAGE = 3] = "TARGET_TYPE_MESSAGE", e[e.TARGET_TYPE_FIELD = 4] = "TARGET_TYPE_FIELD", e[e.TARGET_TYPE_ONEOF = 5] = "TARGET_TYPE_ONEOF", e[e.TARGET_TYPE_ENUM = 6] = "TARGET_TYPE_ENUM", e[e.TARGET_TYPE_ENUM_ENTRY = 7] = "TARGET_TYPE_ENUM_ENTRY", e[e.TARGET_TYPE_SERVICE = 8] = "TARGET_TYPE_SERVICE", e[e.TARGET_TYPE_METHOD = 9] = "TARGET_TYPE_METHOD";
})(qf ||= {});
var Jf;
(function(e) {
	e[e.IDEMPOTENCY_UNKNOWN = 0] = "IDEMPOTENCY_UNKNOWN", e[e.NO_SIDE_EFFECTS = 1] = "NO_SIDE_EFFECTS", e[e.IDEMPOTENT = 2] = "IDEMPOTENT";
})(Jf ||= {});
var Yf;
(function(e) {
	e[e.DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", e[e.EXPORT_ALL = 1] = "EXPORT_ALL", e[e.EXPORT_TOP_LEVEL = 2] = "EXPORT_TOP_LEVEL", e[e.LOCAL_ALL = 3] = "LOCAL_ALL", e[e.STRICT = 4] = "STRICT";
})(Yf ||= {});
var Xf;
(function(e) {
	e[e.PROTO_LIMITS_UNKNOWN = 0] = "PROTO_LIMITS_UNKNOWN", e[e.LEGACY_NO_EXPLICIT_LIMITS = 1] = "LEGACY_NO_EXPLICIT_LIMITS", e[e.PROTO_LIMITS2026 = 2] = "PROTO_LIMITS2026";
})(Xf ||= {});
var Zf;
(function(e) {
	e[e.FIELD_PRESENCE_UNKNOWN = 0] = "FIELD_PRESENCE_UNKNOWN", e[e.EXPLICIT = 1] = "EXPLICIT", e[e.IMPLICIT = 2] = "IMPLICIT", e[e.LEGACY_REQUIRED = 3] = "LEGACY_REQUIRED";
})(Zf ||= {});
var Qf;
(function(e) {
	e[e.ENUM_TYPE_UNKNOWN = 0] = "ENUM_TYPE_UNKNOWN", e[e.OPEN = 1] = "OPEN", e[e.CLOSED = 2] = "CLOSED";
})(Qf ||= {});
var $f;
(function(e) {
	e[e.REPEATED_FIELD_ENCODING_UNKNOWN = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN", e[e.PACKED = 1] = "PACKED", e[e.EXPANDED = 2] = "EXPANDED";
})($f ||= {});
var ep;
(function(e) {
	e[e.UTF8_VALIDATION_UNKNOWN = 0] = "UTF8_VALIDATION_UNKNOWN", e[e.VERIFY = 2] = "VERIFY", e[e.NONE = 3] = "NONE";
})(ep ||= {});
var tp;
(function(e) {
	e[e.MESSAGE_ENCODING_UNKNOWN = 0] = "MESSAGE_ENCODING_UNKNOWN", e[e.LENGTH_PREFIXED = 1] = "LENGTH_PREFIXED", e[e.DELIMITED = 2] = "DELIMITED";
})(tp ||= {});
var np;
(function(e) {
	e[e.JSON_FORMAT_UNKNOWN = 0] = "JSON_FORMAT_UNKNOWN", e[e.ALLOW = 1] = "ALLOW", e[e.LEGACY_BEST_EFFORT = 2] = "LEGACY_BEST_EFFORT";
})(np ||= {});
var rp;
(function(e) {
	e[e.ENFORCE_NAMING_STYLE_UNKNOWN = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN", e[e.STYLE2024 = 1] = "STYLE2024", e[e.STYLE_LEGACY = 2] = "STYLE_LEGACY", e[e.STYLE2026 = 3] = "STYLE2026";
})(rp ||= {});
var ip;
(function(e) {
	e[e.NONE = 0] = "NONE", e[e.SET = 1] = "SET", e[e.ALIAS = 2] = "ALIAS";
})(ip ||= {});
var ap;
(function(e) {
	e[e.EDITION_UNKNOWN = 0] = "EDITION_UNKNOWN", e[e.EDITION_LEGACY = 900] = "EDITION_LEGACY", e[e.EDITION_PROTO2 = 998] = "EDITION_PROTO2", e[e.EDITION_PROTO3 = 999] = "EDITION_PROTO3", e[e.EDITION_2023 = 1e3] = "EDITION_2023", e[e.EDITION_2024 = 1001] = "EDITION_2024", e[e.EDITION_2026 = 1002] = "EDITION_2026", e[e.EDITION_UNSTABLE = 9999] = "EDITION_UNSTABLE", e[e.EDITION_1_TEST_ONLY = 1] = "EDITION_1_TEST_ONLY", e[e.EDITION_2_TEST_ONLY = 2] = "EDITION_2_TEST_ONLY", e[e.EDITION_99997_TEST_ONLY = 99997] = "EDITION_99997_TEST_ONLY", e[e.EDITION_99998_TEST_ONLY = 99998] = "EDITION_99998_TEST_ONLY", e[e.EDITION_99999_TEST_ONLY = 99999] = "EDITION_99999_TEST_ONLY", e[e.EDITION_MAX = 0x7fffffff] = "EDITION_MAX";
})(ap ||= {});
var op;
(function(e) {
	e[e.VISIBILITY_UNSET = 0] = "VISIBILITY_UNSET", e[e.VISIBILITY_LOCAL = 1] = "VISIBILITY_LOCAL", e[e.VISIBILITY_EXPORT = 2] = "VISIBILITY_EXPORT";
})(op ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/from-binary.js
function sp(e) {
	return Object.assign(Object.assign({
		readUnknownFields: !0,
		recursionLimit: 100
	}, e), { depth: 0 });
}
function cp(e, t, n) {
	let r = L(e);
	return up(e).read(r, new Au(t), sp(n), t.byteLength), r;
}
var lp = /* @__PURE__ */ new WeakMap();
function up(e) {
	let t = lp.get(e);
	return t === void 0 && (t = dp(e)), t;
}
function dp(e) {
	let t = String(e), n = /* @__PURE__ */ new Map(), r = {
		read: fp(t, n),
		readGroup: pp(t, n)
	};
	lp.set(e, r);
	for (let t of e.fields) n.set(t.number, hp(t));
	return r;
}
function fp(e, t) {
	return (n, r, i, a) => {
		if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${e} from binary: maximum recursion depth of ${i.recursionLimit} reached`);
		let o = r.pos + a, s = n.$unknown ?? [];
		for (; r.pos < o;) {
			let [e, a] = r.tag(), o = t.get(e);
			if (o === void 0) {
				let t = r.skip(a, e, i.recursionLimit - i.depth);
				i.readUnknownFields && s.push({
					no: e,
					wireType: a,
					data: t
				});
			} else o(n, r, i, a);
		}
		s.length > 0 && (n.$unknown = s), i.depth--;
	};
}
function pp(e, t) {
	return (n, r, i, a) => {
		if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${e} from binary: maximum recursion depth of ${i.recursionLimit} reached`);
		let o, s, c = n.$unknown ?? [];
		for (; r.pos < r.len && ([o, s] = r.tag(), s != z.EndGroup);) {
			let e = t.get(o);
			if (e === void 0) {
				let e = r.skip(s, o, i.recursionLimit - i.depth);
				i.readUnknownFields && c.push({
					no: o,
					wireType: s,
					data: e
				});
			} else e(n, r, i, s);
		}
		if (s != z.EndGroup || o !== a) throw Error("invalid end group tag");
		c.length > 0 && (n.$unknown = c), i.depth--;
	};
}
function mp(e, t, n, r, i) {
	hp(n)(e[I], t, i, r);
}
function hp(e) {
	switch (e.fieldKind) {
		case "scalar": return gp(e);
		case "enum": return _p(e);
		case "message": return vp(e);
		case "list": return bp(e);
		case "map": return xp(e);
	}
}
function gp(e) {
	let t = Sp(e.scalar, e.utf8Validation, e.longAsString), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i) => {
			e[r] = {
				case: n,
				value: t(i)
			};
		};
	}
	return (e, r) => {
		e[n] = t(r);
	};
}
function _p(e) {
	let t = e.localName, n = e.oneof?.localName;
	if (e.enum.open) return n === void 0 ? (e, n) => {
		e[t] = n.int32();
	} : (e, r) => {
		e[n] = {
			case: t,
			value: r.int32()
		};
	};
	let r = e.enum.values, i = e.number;
	return (e, a, o, s) => {
		let c = a.int32();
		if (r.some((e) => e.number === c)) n === void 0 ? e[t] = c : e[n] = {
			case: t,
			value: c
		};
		else if (o.readUnknownFields) {
			let t = [];
			Al(c, t);
			let n = e.$unknown ?? [];
			n.push({
				no: i,
				wireType: s,
				data: new Uint8Array(t)
			}), e.$unknown = n;
		}
	};
}
function vp(e) {
	let t = e.localName, { toMessage: n, toLocal: r } = Gu(e), i = yp(e);
	if (e.oneof) {
		let a = e.oneof.localName;
		return (e, o, s) => {
			let c = e[a], l = n(c.case === t ? c.value : void 0);
			i(l, o, s), e[a] = {
				case: t,
				value: r(l)
			};
		};
	}
	return (e, a, o) => {
		let s = n(e[t]);
		i(s, a, o), e[t] = r(s);
	};
}
function yp(e) {
	let t = up(e.message);
	if (e.delimitedEncoding) {
		let n = e.number;
		return (e, r, i) => t.readGroup(e, r, i, n);
	}
	return (e, n, r) => t.read(e, n, r, n.uint32());
}
function bp(e) {
	let t = e.localName;
	if (e.listKind == "message") {
		let { toMessage: n, toLocal: r } = Gu(e), i = yp(e);
		return (e, a, o) => {
			let s = n(void 0);
			i(s, a, o), e[t].push(r(s));
		};
	}
	let n = e.listKind == "enum" ? P.INT32 : e.scalar, r = e.listKind == "scalar" && e.longAsString, i = Sp(n, e.utf8Validation, r), a = n != P.STRING && n != P.BYTES;
	return (e, n, r, o) => {
		let s = e[t];
		if (o == z.LengthDelimited && a) {
			let e = n.uint32() + n.pos;
			for (; n.pos < e;) s.push(i(n));
		} else s.push(i(n));
	};
}
function xp(e) {
	let t = e.localName, n = Sp(e.mapKey, e.utf8Validation, !1), r = Fl(e.mapKey, !1), i, a;
	switch (e.mapKind) {
		case "scalar": {
			let t = e.scalar, n = Sp(t, e.utf8Validation, !1);
			if (i = (e) => n(e), t == P.BYTES) a = () => /* @__PURE__ */ new Uint8Array();
			else {
				let e = Fl(t, !1);
				a = () => e;
			}
			break;
		}
		case "enum": {
			let t = e.enum.values[0].number;
			i = (e) => e.int32(), a = () => t;
			break;
		}
		case "message": {
			let { toMessage: t, toLocal: n } = Gu(e), r = up(e.message).read;
			i = (e, i, a) => {
				let o = t(a);
				return r(o, e, i, e.uint32()), n(o);
			}, a = () => n(t(void 0));
			break;
		}
	}
	return (e, o, s) => {
		let c = e[t], l, u, d = o.uint32(), f = o.pos + d;
		for (; o.pos < f;) {
			let [e, t] = o.tag();
			switch (e) {
				case 1:
					l = n(o);
					break;
				case 2:
					u = i(o, s, u);
					break;
				default: o.skip(t, e, s.recursionLimit - s.depth);
			}
		}
		l === void 0 && (l = r), u === void 0 && (u = a()), Ul(c, l, u);
	};
}
function Sp(e, t, n) {
	switch (e) {
		case P.STRING: return (e) => e.string(t);
		case P.BOOL: return (e) => e.bool();
		case P.DOUBLE: return (e) => e.double();
		case P.FLOAT: return (e) => e.float();
		case P.INT32: return (e) => e.int32();
		case P.INT64: return n ? (e) => String(e.int64()) : (e) => e.int64();
		case P.UINT64: return n ? (e) => String(e.uint64()) : (e) => e.uint64();
		case P.FIXED64: return n ? (e) => String(e.fixed64()) : (e) => e.fixed64();
		case P.BYTES: return (e) => e.bytes();
		case P.FIXED32: return (e) => e.fixed32();
		case P.SFIXED32: return (e) => e.sfixed32();
		case P.SFIXED64: return n ? (e) => String(e.sfixed64()) : (e) => e.sfixed64();
		case P.SINT64: return n ? (e) => String(e.sint64()) : (e) => e.sint64();
		case P.UINT32: return (e) => e.uint32();
		case P.SINT32: return (e) => e.sint32();
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/codegenv2/file.js
function Cp(e, t) {
	let n = cp(zf, _d(e));
	return n.messageType.forEach(jd), n.dependency = t?.map((e) => e.proto.name) ?? [], Id(n, (e) => t?.find((t) => t.proto.name === e)).getFile(n.name);
}
var wp = /*@__PURE__*/ Rf(/* @__PURE__ */ Cp("Chlnb29nbGUvcHJvdG9idWYvYW55LnByb3RvEg9nb29nbGUucHJvdG9idWYiJgoDQW55EhAKCHR5cGVfdXJsGAEgASgJEg0KBXZhbHVlGAIgASgMQnYKE2NvbS5nb29nbGUucHJvdG9idWZCCEFueVByb3RvUAFaLGdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2FueXBiogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"), 0), Tp = 2, Ep = 3, Dp = { writeUnknownFields: !0 };
function Op(e) {
	return e ? Object.assign(Object.assign({}, Dp), e) : Dp;
}
function kp(e, t, n) {
	let r = new Cu();
	return jp(e)(r, Op(n), t), r.finish();
}
var Ap = /* @__PURE__ */ new WeakMap();
function jp(e) {
	let t = Ap.get(e);
	return t === void 0 && (t = Mp(e)), t;
}
function Mp(e) {
	let t = e.typeName, n = e.fields.concat().sort((e, t) => e.number - t.number), r = n[0], i = [], a = (e, n, a) => {
		if (a.$typeName !== t && r !== void 0) throw new R(r, `cannot use ${r} with message ${a.$typeName}`, "ForeignFieldError");
		for (let t = 0; t < i.length; t++) i[t](e, n, a);
		let o = a.$unknown;
		if (o !== void 0 && n.writeUnknownFields) for (let t = 0; t < o.length; t++) {
			let { no: n, wireType: r, data: i } = o[t];
			e.tag(n, r).raw(i);
		}
	};
	Ap.set(e, a);
	for (let e of n) i.push(Np(e));
	return a;
}
function Np(e) {
	switch (e.fieldKind) {
		case "message":
		case "scalar":
		case "enum": return Pp(e);
		case "list": return Ip(e);
		case "map": return Lp(e);
	}
}
function Pp(e) {
	let t = Fp(e), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i, a) => {
			let o = a[r];
			o.case === n && t(e, i, o.value);
		};
	}
	if (e.presence != Tp) {
		let r = e.presence == Ep ? `cannot encode ${e} to binary: required field not set` : void 0;
		return (e, i, a) => {
			let o = a[n];
			if (o !== void 0 && Object.prototype.hasOwnProperty.call(a, n)) t(e, i, o);
			else if (r !== void 0) throw Error(r);
		};
	}
	if (e.fieldKind == "enum") {
		let r = e.enum.values[0].number;
		return (e, i, a) => {
			let o = a[n];
			o !== r && t(e, i, o);
		};
	}
	switch (e.scalar) {
		case P.BOOL: return (e, r, i) => {
			let a = i[n];
			a !== !1 && t(e, r, a);
		};
		case P.STRING: return (e, r, i) => {
			let a = i[n];
			a !== "" && t(e, r, a);
		};
		case P.BYTES: return (e, r, i) => {
			let a = i[n];
			(!(a instanceof Uint8Array) || a.byteLength > 0) && t(e, r, a);
		};
		case P.DOUBLE:
		case P.FLOAT: return (e, r, i) => {
			let a = i[n];
			Object.is(a, 0) || t(e, r, a);
		};
		default: return (e, r, i) => {
			let a = i[n];
			a != 0 && t(e, r, a);
		};
	}
}
function Fp(e) {
	switch (e.fieldKind) {
		case "message": {
			let { toMessage: t } = Gu(e), n = Up(e);
			return (e, r, i) => {
				n(e, r, t(i));
			};
		}
		case "scalar":
		case "enum": {
			let t = e.fieldKind == "enum" ? P.INT32 : e.scalar, n = e.number, r = Wp(t), i = Bp(t, e.parent.typeName, e.name);
			return (e, t, a) => {
				e.tag(n, r), i(e, a);
			};
		}
	}
}
function Ip(e) {
	let t = e.localName, n = e.number;
	switch (e.listKind) {
		case "message": {
			let { toMessage: n } = Gu(e), r = Up(e);
			return (e, i, a) => {
				let o = a[t];
				for (let t = 0; t < o.length; t++) r(e, i, n(o[t]));
			};
		}
		case "scalar":
		case "enum": {
			let r = e.listKind == "enum" ? P.INT32 : e.scalar, i = Bp(r, e.parent.typeName, e.name);
			if (e.packed) return (e, r, a) => {
				let o = a[t];
				if (o.length != 0) {
					e.tag(n, z.LengthDelimited).fork();
					for (let t = 0; t < o.length; t++) i(e, o[t]);
					e.join();
				}
			};
			let a = Wp(r);
			return (e, r, o) => {
				let s = o[t];
				for (let t = 0; t < s.length; t++) e.tag(n, a), i(e, s[t]);
			};
		}
	}
}
function Lp(e) {
	let t = e.localName, n = e.number, r = Rp(e);
	if (e.mapKind == "message") {
		let { toMessage: i } = Gu(e), a = jp(e.message);
		return (e, o, s) => {
			let c = s[t], l = Object.keys(c);
			for (let t = 0; t < l.length; t++) {
				let s = l[t];
				e.tag(n, z.LengthDelimited).fork(), r(e, s), e.tag(2, z.LengthDelimited).fork(), a(e, o, i(c[s])), e.join(), e.join();
			}
		};
	}
	let i = e.mapKind == "enum" ? P.INT32 : e.scalar, a = Wp(i), o = Bp(i, e.parent.typeName, e.name);
	return (e, i, s) => {
		let c = s[t], l = Object.keys(c);
		for (let t = 0; t < l.length; t++) {
			let i = l[t];
			e.tag(n, z.LengthDelimited).fork(), r(e, i), e.tag(2, a), o(e, c[i]), e.join();
		}
	};
}
function Rp(e) {
	let t = Wp(e.mapKey), n = Bp(e.mapKey, e.parent.typeName, e.name), r = zp(e.mapKey);
	return (e, i) => {
		e.tag(1, t), n(e, r(i));
	};
}
function zp(e) {
	switch (e) {
		case P.STRING: return (e) => e;
		case P.BOOL: return (e) => e === "true" || e !== "false" && e;
		case P.UINT64:
		case P.FIXED64: return (e) => {
			try {
				return F.uParse(e);
			} catch {
				return e;
			}
		};
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64: return (e) => {
			try {
				return F.parse(e);
			} catch {
				return e;
			}
		};
		default: return (e) => {
			let t = Number.parseInt(e);
			return Number.isFinite(t) ? t : e;
		};
	}
}
function Bp(e, t, n) {
	let r = Vp(e);
	return (e, i) => {
		try {
			r(e, i);
		} catch (e) {
			throw e instanceof Error ? Error(`cannot encode field ${t}.${n} to binary: ${e.message}`) : e;
		}
	};
}
function Vp(e) {
	switch (e) {
		case P.STRING: return (e, t) => e.string(t);
		case P.BOOL: return (e, t) => e.bool(t);
		case P.DOUBLE: return (e, t) => e.double(t);
		case P.FLOAT: return (e, t) => e.float(t);
		case P.INT32: return (e, t) => e.int32(t);
		case P.INT64: return (e, t) => e.int64(t);
		case P.UINT64: return (e, t) => e.uint64(t);
		case P.FIXED64: return (e, t) => e.fixed64(t);
		case P.BYTES: return (e, t) => e.bytes(t);
		case P.FIXED32: return (e, t) => e.fixed32(t);
		case P.SFIXED32: return (e, t) => e.sfixed32(t);
		case P.SFIXED64: return (e, t) => e.sfixed64(t);
		case P.SINT64: return (e, t) => e.sint64(t);
		case P.UINT32: return (e, t) => e.uint32(t);
		case P.SINT32: return (e, t) => e.sint32(t);
	}
}
function Hp(e, t, n, r) {
	Np(r)(e, t, n[I]);
}
function Up(e) {
	let t = e.number, n = jp(e.message);
	return e.delimitedEncoding ? (e, r, i) => {
		e.tag(t, z.StartGroup), n(e, r, i), e.tag(t, z.EndGroup);
	} : (e, r, i) => {
		e.tag(t, z.LengthDelimited).fork(), n(e, r, i), e.join();
	};
}
function Wp(e) {
	switch (e) {
		case P.BYTES:
		case P.STRING: return z.LengthDelimited;
		case P.DOUBLE:
		case P.FIXED64:
		case P.SFIXED64: return z.Bit64;
		case P.FIXED32:
		case P.SFIXED32:
		case P.FLOAT: return z.Bit32;
		default: return z.Varint;
	}
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/any.js
function Gp(e, t, n) {
	let r = !1;
	return n || (n = L(wp), r = !0), n.value = kp(e, t), n.typeUrl = Jp(t.$typeName), r ? n : void 0;
}
function Kp(e, t) {
	return e.typeUrl !== "" && (typeof t == "string" ? t : t.typeName) === Yp(e.typeUrl);
}
function qp(e, t) {
	if (e.typeUrl === "") return;
	let n = t.kind == "message" ? t : t.getMessage(Yp(e.typeUrl));
	if (n && Kp(e, n)) return cp(n, e.value);
}
function Jp(e) {
	return `type.googleapis.com/${e}`;
}
function Yp(e) {
	let t = e.lastIndexOf("/"), n = t >= 0 ? e.substring(t + 1) : e;
	if (!n.length) throw Error(`invalid type url: ${e}`);
	return n;
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/google/protobuf/struct_pb.js
var Xp = /*@__PURE__*/ Cp("Chxnb29nbGUvcHJvdG9idWYvc3RydWN0LnByb3RvEg9nb29nbGUucHJvdG9idWYihAEKBlN0cnVjdBIzCgZmaWVsZHMYASADKAsyIy5nb29nbGUucHJvdG9idWYuU3RydWN0LkZpZWxkc0VudHJ5GkUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRIlCgV2YWx1ZRgCIAEoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZToCOAEi6gEKBVZhbHVlEjAKCm51bGxfdmFsdWUYASABKA4yGi5nb29nbGUucHJvdG9idWYuTnVsbFZhbHVlSAASFgoMbnVtYmVyX3ZhbHVlGAIgASgBSAASFgoMc3RyaW5nX3ZhbHVlGAMgASgJSAASFAoKYm9vbF92YWx1ZRgEIAEoCEgAEi8KDHN0cnVjdF92YWx1ZRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIABIwCgpsaXN0X3ZhbHVlGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLkxpc3RWYWx1ZUgAQgYKBGtpbmQiMwoJTGlzdFZhbHVlEiYKBnZhbHVlcxgBIAMoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZSobCglOdWxsVmFsdWUSDgoKTlVMTF9WQUxVRRAAQn8KE2NvbS5nb29nbGUucHJvdG9idWZCC1N0cnVjdFByb3RvUAFaL2dvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3N0cnVjdHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM"), Zp = /*@__PURE__*/ Rf(Xp, 0), Qp = /*@__PURE__*/ Rf(Xp, 1), $p = /*@__PURE__*/ Rf(Xp, 2), em;
(function(e) {
	e[e.NULL_VALUE = 0] = "NULL_VALUE";
})(em ||= {});
// node_modules/@bufbuild/protobuf/dist/esm/extensions.js
function tm(e, t, n) {
	am(t, e);
	let r = rm(e.$unknown, t), [i, a, o] = im(t), s = sp(n);
	for (let e of r) mp(i, new Au(e.data), a, e.wireType, s);
	return o();
}
function nm(e, t, n) {
	am(t, e);
	let r = (e.$unknown ?? []).filter((e) => e.no !== t.number), [i, a] = im(t, n), o = new Cu();
	Hp(o, { writeUnknownFields: !0 }, i, a);
	let s = new Au(o.finish());
	for (; s.pos < s.len;) {
		let [e, t] = s.tag(), n = s.skip(t, e);
		r.push({
			no: e,
			wireType: t,
			data: n
		});
	}
	e.$unknown = r;
}
function rm(e, t) {
	if (e === void 0) return [];
	if (t.fieldKind === "enum" || t.fieldKind === "scalar") {
		for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.number) return [e[n]];
		return [];
	}
	return e.filter((e) => e.no === t.number);
}
function im(e, t) {
	let n = e.typeName, r = Object.assign(Object.assign({}, e), {
		kind: "field",
		parent: e.extendee,
		localName: n
	}), i = Object.assign(Object.assign({}, e.extendee), {
		fields: [r],
		members: [r],
		oneofs: []
	}), a = L(i, t === void 0 ? void 0 : { [n]: t });
	return [
		Zu(i, a),
		r,
		() => {
			let t = a[n];
			if (t === void 0) {
				let t = e.message;
				return Zl(t) ? Fl(t.fields[0].scalar, t.fields[0].longAsString) : L(t);
			}
			return t;
		}
	];
}
function am(e, t) {
	if (e.extendee.typeName != t.$typeName) throw Error(`extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
// node_modules/@bufbuild/protobuf/dist/esm/wkt/json.js
var om = /*@__PURE__*/ Date.parse("0001-01-01T00:00:00Z"), sm = /*@__PURE__*/ Date.parse("9999-12-31T23:59:59Z"), cm = 3, lm = 2, um = {
	alwaysEmitImplicit: !1,
	enumAsInteger: !1,
	useProtoFieldName: !1
};
function dm(e) {
	return e ? Object.assign(Object.assign({}, um), e) : um;
}
function fm(e, t, n) {
	return mm(e)(dm(n), t);
}
var pm = /* @__PURE__ */ new WeakMap();
function mm(e) {
	let t = pm.get(e);
	return t === void 0 && (t = hm(e)), t;
}
function hm(e) {
	let t = e.typeName, n = _m(e);
	if (n !== void 0) {
		let r = e.fields[0], i = (e, i) => {
			if (i.$typeName !== t && r !== void 0) throw new R(r, `cannot use ${r} with message ${i.$typeName}`, "ForeignFieldError");
			return n(e, i);
		};
		return pm.set(e, i), i;
	}
	let r = e.fields.concat().sort((e, t) => e.number - t.number), i = r[0], a = [], o = (n, r) => {
		if (r.$typeName !== t && i !== void 0) throw new R(i, `cannot use ${i} with message ${r.$typeName}`, "ForeignFieldError");
		let o = {};
		for (let e = 0; e < a.length; e++) a[e](n, r, o);
		return n.registry && jm(o, n, n.registry, r, e), o;
	};
	pm.set(e, o);
	for (let e of r) {
		let t = vm(e);
		a.push(e.jsonName === "__proto__" || e.name === "__proto__" ? gm(t) : t);
	}
	return o;
}
function gm(e) {
	return (t, n, r) => {
		let i = Object.create(null);
		e(t, n, i);
		for (let e of Object.keys(i)) Ul(r, e, i[e]);
	};
}
function _m(e) {
	if (e.typeName.startsWith("google.protobuf.")) switch (e.typeName) {
		case "google.protobuf.Any": return (e, t) => Mm(t, e);
		case "google.protobuf.Timestamp": return (e, t) => Rm(t);
		case "google.protobuf.Duration": return (e, t) => Nm(t);
		case "google.protobuf.FieldMask": return (e, t) => Pm(t);
		case "google.protobuf.Struct": return (e, t) => Fm(t);
		case "google.protobuf.Value": return (e, t) => Im(t);
		case "google.protobuf.ListValue": return (e, t) => Lm(t);
		default:
			if (Zl(e)) {
				let t = e.fields[0], n = t.localName, r = Fl(t.scalar, !1), i = km(t);
				return (e, t) => {
					let a = t[n];
					return i(e, a === void 0 ? r : a);
				};
			}
			return;
	}
}
function vm(e) {
	switch (e.fieldKind) {
		case "scalar":
		case "enum":
		case "message": return ym(e);
		case "list":
		case "map": {
			let t = e.fieldKind == "list" ? Cm(e) : Tm(e), n = e.name, r = e.jsonName, i = e.localName;
			return (e, a, o) => {
				let s = t(e, a[i]);
				s !== void 0 && (o[e.useProtoFieldName ? n : r] = s);
			};
		}
	}
}
function ym(e) {
	let t = xm(e), n = e.name, r = e.jsonName, i = e.localName;
	if (e.oneof) {
		let a = e.oneof.localName;
		return (e, o, s) => {
			let c = o[a];
			c.case === i && (s[e.useProtoFieldName ? n : r] = t(e, c.value));
		};
	}
	if (e.presence != lm) {
		let a = e.presence == cm ? `cannot encode ${e} to JSON: required field not set` : void 0;
		return (e, o, s) => {
			let c = o[i];
			if (c !== void 0 && Object.prototype.hasOwnProperty.call(o, i)) s[e.useProtoFieldName ? n : r] = t(e, c);
			else if (a !== void 0) throw Error(a);
		};
	}
	if (e.fieldKind == "enum") {
		let a = e.enum.values[0].number;
		return (e, o, s) => {
			let c = o[i];
			(c !== a || e.alwaysEmitImplicit) && (s[e.useProtoFieldName ? n : r] = t(e, c));
		};
	}
	switch (e.scalar) {
		case P.BOOL: return (e, a, o) => {
			let s = a[i];
			(s !== !1 || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		case P.STRING: return (e, a, o) => {
			let s = a[i];
			(s !== "" || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		case P.BYTES: return (e, a, o) => {
			let s = a[i];
			(!(s instanceof Uint8Array) || s.byteLength > 0 || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		case P.DOUBLE:
		case P.FLOAT: return (e, a, o) => {
			let s = a[i];
			(!Object.is(s, 0) || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
		default: return (e, a, o) => {
			let s = a[i];
			(s != 0 || e.alwaysEmitImplicit) && (o[e.useProtoFieldName ? n : r] = t(e, s));
		};
	}
}
function bm(e) {
	switch (e.fieldKind) {
		case "scalar":
		case "enum":
		case "message": return xm(e);
		case "list": return Cm(e);
		case "map": return Tm(e);
	}
}
function xm(e) {
	switch (e.fieldKind) {
		case "scalar": return km(e);
		case "enum": return Dm(e);
		case "message": return Sm(e);
	}
}
function Sm(e) {
	let { toMessage: t } = Gu(e), n = mm(e.message);
	return (e, r) => n(e, t(r));
}
function Cm(e) {
	let t = wm(e);
	return (e, n) => {
		let r = n;
		if (r.length == 0 && !e.alwaysEmitImplicit) return;
		let i = [];
		for (let n = 0; n < r.length; n++) i.push(t(e, r[n]));
		return i;
	};
}
function wm(e) {
	switch (e.listKind) {
		case "scalar": return km(e);
		case "enum": return Dm(e);
		case "message": return Sm(e);
	}
}
function Tm(e) {
	let t = Em(e);
	return (e, n) => {
		let r = n, i = Object.keys(r);
		if (i.length == 0 && !e.alwaysEmitImplicit) return;
		let a = {};
		for (let n = 0; n < i.length; n++) {
			let o = i[n];
			Ul(a, o, t(e, r[o]));
		}
		return a;
	};
}
function Em(e) {
	switch (e.mapKind) {
		case "scalar": return km(e);
		case "enum": return Dm(e);
		case "message": return Sm(e);
	}
}
function Dm(e) {
	let t = e.enum;
	return t.typeName == "google.protobuf.NullValue" ? (e, n) => {
		if (typeof n != "number") throw Om(t, n);
		return null;
	} : (e, n) => {
		if (typeof n != "number") throw Om(t, n);
		return e.enumAsInteger ? n : t.value[n]?.jsonName ?? n;
	};
}
function Om(e, t) {
	return /* @__PURE__ */ Error(`cannot encode ${e} to JSON: expected number, got ${B(t)}`);
}
function km(e) {
	switch (e.scalar) {
		case P.INT32:
		case P.SFIXED32:
		case P.SINT32:
		case P.FIXED32:
		case P.UINT32: return (t, n) => {
			if (typeof n != "number") throw Am(e, n);
			return n;
		};
		case P.FLOAT:
		case P.DOUBLE: return (t, n) => {
			if (typeof n != "number") throw Am(e, n);
			return Number.isNaN(n) ? "NaN" : n === 1e400 ? "Infinity" : n === -1e400 ? "-Infinity" : n;
		};
		case P.STRING: return (t, n) => {
			if (typeof n != "string") throw Am(e, n);
			return n;
		};
		case P.BOOL: return (t, n) => {
			if (typeof n != "boolean") throw Am(e, n);
			return n;
		};
		case P.UINT64:
		case P.FIXED64:
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64: return (t, n) => {
			if (typeof n == "bigint" || typeof n == "string" || typeof n == "number" && Number.isInteger(n)) return n.toString();
			throw Am(e, n);
		};
		case P.BYTES: return (t, n) => {
			if (n instanceof Uint8Array) return xd(n);
			throw Am(e, n);
		};
	}
}
function Am(e, t) {
	return /* @__PURE__ */ Error(`cannot encode ${e} to JSON: ${Pu(e, t)?.message}`);
}
function jm(e, t, n, r, i) {
	let a = r.$unknown;
	if (a === void 0) return;
	let o = /* @__PURE__ */ new Set();
	for (let s = 0; s < a.length; s++) {
		let { no: c } = a[s];
		if (!o.has(c)) {
			o.add(c);
			let a = n.getExtensionFor(i, c);
			if (!a) continue;
			let [s, l] = im(a, tm(r, a)), u = s[I], d = bm(l)(t, u[l.localName]);
			d !== void 0 && (e[a.jsonName] = d);
		}
	}
}
function Mm(e, t) {
	if (e.typeUrl === "") return {};
	let { registry: n } = t, r, i;
	if (n && (r = qp(e, n), r && (i = n.getMessage(r.$typeName))), !i || !r) throw Error(`cannot encode message ${e.$typeName} to JSON: "${e.typeUrl}" is not in the type registry`);
	let a = Ql(i) ? { value: mm(i)(t, r) } : mm(i)(t, r);
	return a["@type"] = e.typeUrl, a;
}
function Nm(e) {
	let t = Number(e.seconds), n = e.nanos;
	if (t > 315576e6 || t < -315576e6) throw Error(`cannot encode message ${e.$typeName} to JSON: value out of range`);
	if (t > 0 && n < 0 || t < 0 && n > 0) throw Error(`cannot encode message ${e.$typeName} to JSON: nanos sign must match seconds sign`);
	let r = e.seconds.toString();
	if (n !== 0) {
		let e = Math.abs(n).toString();
		e = "0".repeat(9 - e.length) + e, e.substring(3) === "000000" ? e = e.substring(0, 3) : e.substring(6) === "000" && (e = e.substring(0, 6)), r += "." + e, n < 0 && t == 0 && (r = "-" + r);
	}
	return r + "s";
}
function Pm(e) {
	return e.paths.map((t) => {
		if (Od(Dd(t)) !== t) throw Error(`cannot encode message ${e.$typeName} to JSON: lowerCamelCase of path name "${t}" is irreversible`);
		return Dd(t);
	}).join(",");
}
function Fm(e) {
	let t = {}, n = Object.keys(e.fields);
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		Ul(t, i, Im(e.fields[i]));
	}
	return t;
}
function Im(e) {
	switch (e.kind.case) {
		case "nullValue": return null;
		case "numberValue":
			if (!Number.isFinite(e.kind.value)) throw Error(`${e.$typeName} cannot be NaN or Infinity`);
			return e.kind.value;
		case "boolValue":
		case "stringValue": return e.kind.value;
		case "structValue": return Fm(e.kind.value);
		case "listValue": return Lm(e.kind.value);
		default: throw Error(`${e.$typeName} must have a value`);
	}
}
function Lm(e) {
	return e.values.map(Im);
}
function Rm(e) {
	let t = Number(e.seconds) * 1e3;
	if (t < om || t > sm) throw Error(`cannot encode message ${e.$typeName} to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
	if (e.nanos < 0) throw Error(`cannot encode message ${e.$typeName} to JSON: nanos must not be negative`);
	if (e.nanos > 999999999) throw Error(`cannot encode message ${e.$typeName} to JSON: nanos must not be greater than 999999999`);
	let n = "Z";
	if (e.nanos > 0) {
		let t = (e.nanos + 1e9).toString().substring(1);
		n = t.substring(3) === "000000" ? "." + t.substring(0, 3) + "Z" : t.substring(6) === "000" ? "." + t.substring(0, 6) + "Z" : "." + t + "Z";
	}
	return new Date(t).toISOString().replace(".000Z", n);
}
// node_modules/@bufbuild/protobuf/dist/esm/from-json.js
var zm = 2;
function Bm(e) {
	return Object.assign(Object.assign({
		ignoreUnknownFields: !1,
		recursionLimit: 100
	}, e), { depth: 0 });
}
function Vm(e, t, n) {
	let r = L(e);
	return Hm(e, r, t, n), r;
}
function Hm(e, t, n, r) {
	try {
		Wm(e)(t, n, Bm(r));
	} catch (e) {
		throw vu(e) ? Error(`cannot decode ${e.field()} from JSON: ${e.message}`, { cause: e }) : e;
	}
}
var Um = /* @__PURE__ */ new WeakMap();
function Wm(e) {
	let t = Um.get(e);
	return t === void 0 && (t = Gm(e)), t;
}
function Gm(e) {
	let t = String(e), n = Km(e);
	if (n !== void 0) {
		let r = (e, r, i) => {
			if (++i.depth > i.recursionLimit) throw Error(`cannot decode ${t} from JSON: maximum recursion depth of ${i.recursionLimit} reached`);
			n(e, r, i), i.depth--;
		};
		return Um.set(e, r), r;
	}
	let r = e.typeName, i = /* @__PURE__ */ new Map(), a = (e, n, a) => {
		if (++a.depth > a.recursionLimit) throw Error(`cannot decode ${t} from JSON: maximum recursion depth of ${a.recursionLimit} reached`);
		if (n == null || Array.isArray(n) || typeof n != "object") throw Error(`cannot decode ${t} from JSON: ${B(n)}`);
		let o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), c = Object.keys(n);
		for (let l = 0; l < c.length; l++) {
			let u = c[l], d = n[u], f = i.get(u);
			if (f !== void 0) {
				let t = f.field;
				if (s.has(t)) throw new R(t, "set multiple times");
				if (s.add(t), f.oneofScalarNullSkip && d === null) continue;
				if (f.oneof) {
					let e = o.get(f.oneof);
					if (e !== void 0) throw new R(f.oneof, `oneof set multiple times by ${e.name} and ${t.name}`);
					o.set(f.oneof, t);
				}
				f.read(e, d, a);
			} else {
				let n = u.startsWith("[") && u.endsWith("]") ? a.registry?.getExtension(u.substring(1, u.length - 1)) : void 0;
				if (n?.extendee.typeName == r) {
					let [t, r, i] = im(n);
					qm(r)(t[I], d, a), nm(e, n, i());
				}
				if (n === void 0 && !a.ignoreUnknownFields) throw Error(`cannot decode ${t} from JSON: key "${u}" is unknown`);
			}
		}
		a.depth--;
	};
	Um.set(e, a);
	for (let t of e.fields) {
		let e = {
			read: qm(t),
			field: t,
			oneof: t.oneof,
			oneofScalarNullSkip: t.oneof !== void 0 && t.fieldKind == "scalar"
		};
		i.set(t.name, e).set(t.jsonName, e);
	}
	return a;
}
function Km(e) {
	if (e.typeName.startsWith("google.protobuf.")) switch (e.typeName) {
		case "google.protobuf.Any": return (e, t, n) => lh(e, t, n);
		case "google.protobuf.Timestamp": return (e, t) => uh(e, t);
		case "google.protobuf.Duration": return (e, t) => dh(e, t);
		case "google.protobuf.FieldMask": return (e, t) => fh(e, t);
		case "google.protobuf.Struct": return (e, t, n) => ph(e, t, n);
		case "google.protobuf.Value": return (e, t, n) => mh(e, t, n);
		case "google.protobuf.ListValue": return (e, t, n) => hh(e, t, n);
		default:
			if (Zl(e)) {
				let t = e.fields[0], n = t.localName, r = t.scalar, i = t.longAsString, a = ih(t);
				return (e, t) => {
					t === null ? e[n] = Fl(r, i) : e[n] = a(t);
				};
			}
			return;
	}
}
function qm(e) {
	switch (e.fieldKind) {
		case "scalar": return Jm(e);
		case "enum": return Xm(e);
		case "message": return Zm(e);
		case "list": return Qm(e);
		case "map": return eh(e);
	}
}
function Jm(e) {
	let t = ih(e), n = e.localName;
	if (e.oneof) {
		let r = e.oneof.localName;
		return (e, i) => {
			e[r] = {
				case: n,
				value: t(i)
			};
		};
	}
	let r = Ym(e);
	return (e, i) => {
		i === null ? r(e) : e[n] = t(i);
	};
}
function Ym(e) {
	let t = e.localName;
	if (e.presence != zm) return (e) => {
		delete e[t];
	};
	if (e.fieldKind == "enum") {
		let n = e.enum.values[0].number;
		return (e) => {
			e[t] = n;
		};
	}
	let n = e.scalar, r = e.longAsString;
	return (e) => {
		e[t] = Fl(n, r);
	};
}
function Xm(e) {
	let t = nh(e.enum), n = rh(e.enum), r = e.localName, i = e.enum.typeName != "google.protobuf.NullValue";
	if (e.oneof) {
		let a = e.oneof.localName;
		return (o, s, c) => {
			if (s === null && i) {
				o[a].case === r && (o[a] = { case: void 0 });
				return;
			}
			let l = t(s, c.ignoreUnknownFields);
			if (l === th) return;
			let u = n(l);
			if (u !== !0) throw new R(e, zu(e, l, u));
			o[a] = {
				case: r,
				value: l
			};
		};
	}
	let a = Ym(e);
	return (o, s, c) => {
		if (s === null && i) {
			a(o);
			return;
		}
		let l = t(s, c.ignoreUnknownFields);
		if (l === th) return;
		let u = n(l);
		if (u !== !0) throw new R(e, zu(e, l, u));
		o[r] = l;
	};
}
function Zm(e) {
	let t = e.localName, { toMessage: n, toLocal: r } = Gu(e), i = Wm(e.message), a = e.message.typeName != "google.protobuf.Value";
	if (e.oneof) {
		let o = e.oneof.localName;
		return (e, s, c) => {
			let l = e[o];
			if (s === null && a) {
				l.case === t && (e[o] = { case: void 0 });
				return;
			}
			let u = n(l.case === t ? l.value : void 0);
			i(u, s, c), e[o] = {
				case: t,
				value: r(u)
			};
		};
	}
	return (e, o, s) => {
		if (o === null && a) {
			delete e[t];
			return;
		}
		let c = n(e[t]);
		i(c, o, s), e[t] = r(c);
	};
}
function Qm(e) {
	let t = e.localName, n = $m(e);
	return (r, i, a) => {
		if (i === null) return;
		if (!Array.isArray(i)) throw new R(e, "expected Array, got " + B(i));
		let o = r[t];
		for (let e = 0; e < i.length; e++) {
			let t = n(i[e], a, o.length);
			t !== th && o.push(t);
		}
	};
}
function $m(e) {
	switch (e.listKind) {
		case "scalar": {
			let t = ah(e), n = Ru(e.scalar), r = oh(e);
			return (i, a, o) => {
				if (i === null) throw new R(e, "list item must not be null");
				let s = t(i), c = n(s);
				if (c !== !0) throw new R(e, `list item #${o + 1}: ${zu(e, s, c)}`);
				return r(s);
			};
		}
		case "enum": {
			let t = nh(e.enum), n = rh(e.enum), r = e.enum.typeName != "google.protobuf.NullValue";
			return (i, a, o) => {
				if (i === null && r) throw new R(e, "list item must not be null");
				let s = t(i, a.ignoreUnknownFields);
				if (s === th) return s;
				let c = n(s);
				if (c !== !0) throw new R(e, `list item #${o + 1}: ${zu(e, s, c)}`);
				return s;
			};
		}
		case "message": {
			let { toMessage: t, toLocal: n } = Gu(e), r = Wm(e.message), i = e.message.typeName != "google.protobuf.Value";
			return (a, o) => {
				if (a === null && i) throw new R(e, "list item must not be null");
				let s = t(void 0);
				return r(s, a, o), n(s);
			};
		}
	}
}
function eh(e) {
	let t = e.localName, n = e.mapKey, r = sh(n), i = Ru(n), a, o, s = (e) => e, c = !0;
	switch (e.mapKind) {
		case "scalar":
			a = ah(e), o = Ru(e.scalar), s = oh(e);
			break;
		case "enum": {
			let t = nh(e.enum);
			a = (e, n) => t(e, n.ignoreUnknownFields), o = rh(e.enum), c = e.enum.typeName != "google.protobuf.NullValue";
			break;
		}
		case "message": {
			let { toMessage: t, toLocal: n } = Gu(e), r = Wm(e.message);
			c = e.message.typeName != "google.protobuf.Value", a = (e, i) => {
				let a = t(void 0);
				return r(a, e, i), n(a);
			};
			break;
		}
	}
	return (l, u, d) => {
		if (u === null) return;
		if (typeof u != "object" || Array.isArray(u)) throw new R(e, "expected object, got " + B(u));
		let f = l[t], ee = /* @__PURE__ */ new Set(), te = Object.keys(u);
		for (let t = 0; t < te.length; t++) {
			let l = te[t], ne = u[l], re = r(l);
			if (ee.has(re)) throw new R(e, `duplicate map key "${l}"`);
			if (ee.add(re), ne === null && c) throw new R(e, "map value must not be null");
			let ie = a(ne, d);
			if (ie === th) continue;
			let ae = i(re);
			if (ae !== !0) throw new R(e, `invalid map key: ${zu({ scalar: n }, re, ae)}`);
			if (o !== void 0) {
				let t = o(ie);
				if (t !== !0) throw new R(e, `map entry ${B(re)}: ${zu(e, ie, t)}`);
			}
			Ul(f, re, s(ie));
		}
	};
}
var th = Symbol();
function nh(e) {
	let t = e.values[0].number, n = /* @__PURE__ */ new Map();
	for (let t of e.values) n.set(t.jsonName, t.number);
	for (let t of e.values) n.set(t.name, t.number);
	return (r, i) => {
		if (r === null) return t;
		switch (typeof r) {
			case "number":
				if (Number.isInteger(r)) return r;
				break;
			case "string": {
				let e = n.get(r);
				if (e !== void 0) return e;
				if (i) return th;
				break;
			}
		}
		throw Error(`cannot decode ${e} from JSON: ${B(r)}`);
	};
}
function rh(e) {
	if (e.open) return Ru(P.INT32);
	let t = e.values;
	return (e) => t.some((t) => t.number === e);
}
function ih(e) {
	let t = ah(e), n = Ru(e.scalar), r = oh(e);
	return (i) => {
		let a = t(i), o = n(a);
		if (o !== !0) throw new R(e, zu(e, a, o));
		return r(a);
	};
}
function ah(e) {
	switch (e.scalar) {
		case P.DOUBLE:
		case P.FLOAT: return (t) => {
			if (t === "NaN") return NaN;
			if (t === "Infinity") return 1e400;
			if (t === "-Infinity") return -1e400;
			if (typeof t == "number") {
				if (Number.isNaN(t)) throw new R(e, "unexpected NaN number");
				if (!Number.isFinite(t)) throw new R(e, "unexpected infinite number");
				return t;
			}
			if (typeof t == "string") {
				if (t === "" || t.trim().length !== t.length) return t;
				let e = Number(t);
				return Number.isFinite(e) ? e : t;
			}
			return t;
		};
		case P.INT32:
		case P.FIXED32:
		case P.SFIXED32:
		case P.SINT32:
		case P.UINT32: return ch;
		case P.BYTES: return (t) => {
			if (typeof t == "string") {
				if (t === "") return /* @__PURE__ */ new Uint8Array();
				try {
					return _d(t);
				} catch (t) {
					throw new R(e, t instanceof Error ? t.message : String(t));
				}
			}
			return t;
		};
		default: return (e) => e;
	}
}
function oh(e) {
	let t = e.fieldKind !== "map" && e.longAsString;
	switch (e.scalar) {
		case P.INT64:
		case P.SFIXED64:
		case P.SINT64: return t ? (e) => String(e) : (e) => typeof e == "string" || typeof e == "number" ? F.parse(e) : e;
		case P.FIXED64:
		case P.UINT64: return t ? (e) => String(e) : (e) => typeof e == "string" || typeof e == "number" ? F.uParse(e) : e;
		default: return (e) => e;
	}
}
function sh(e) {
	switch (e) {
		case P.BOOL: return (e) => {
			switch (e) {
				case "true": return !0;
				case "false": return !1;
			}
			return e;
		};
		case P.INT32:
		case P.FIXED32:
		case P.UINT32:
		case P.SFIXED32:
		case P.SINT32: return ch;
		case P.INT64:
		case P.SINT64:
		case P.SFIXED64:
		case P.UINT64:
		case P.FIXED64: return (e) => /^-?0+$/.test(e) ? "0" : e.replace(/^(-?)0+(?=\d)/, "$1");
		default: return (e) => e;
	}
}
function ch(e) {
	if (typeof e == "string") {
		if (e === "" || e.trim().length !== e.length) return e;
		let t = Number(e);
		return Number.isNaN(t) ? e : t;
	}
	return e;
}
function lh(e, t, n) {
	if (t === null || Array.isArray(t) || typeof t != "object") throw Error(`cannot decode message ${e.$typeName} from JSON: expected object but got ${B(t)}`);
	if (Object.keys(t).length == 0) return;
	let r = t["@type"];
	if (typeof r != "string" || r == "") throw Error(`cannot decode message ${e.$typeName} from JSON: "@type" is empty`);
	let i = r.includes("/") ? r.substring(r.lastIndexOf("/") + 1) : r;
	if (!i.length) throw Error(`cannot decode message ${e.$typeName} from JSON: "@type" is invalid`);
	let a = n.registry?.getMessage(i);
	if (!a) throw Error(`cannot decode message ${e.$typeName} from JSON: ${r} is not in the type registry`);
	let o = L(a);
	if (Ql(a) && Object.prototype.hasOwnProperty.call(t, "value")) Wm(a)(o, t.value, n);
	else {
		let e = {};
		for (let n of Object.keys(t)) n !== "@type" && Ul(e, n, t[n]);
		Wm(a)(o, e, n);
	}
	Gp(a, o, e);
}
function uh(e, t) {
	if (typeof t != "string") throw Error(`cannot decode message ${e.$typeName} from JSON: ${B(t)}`);
	let n = t.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
	if (!n) throw Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
	let r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
	if (Number.isNaN(r)) throw Error(`cannot decode message ${e.$typeName} from JSON: invalid RFC 3339 string`);
	if (r < om || r > sm) throw Error(`cannot decode message ${e.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
	e.seconds = F.parse(r / 1e3), e.nanos = 0, n[7] && (e.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9);
}
function dh(e, t) {
	if (typeof t != "string") throw Error(`cannot decode message ${e.$typeName} from JSON: ${B(t)}`);
	let n = t.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
	if (n === null) throw Error(`cannot decode message ${e.$typeName} from JSON: ${B(t)}`);
	let r = Number(n[1]);
	if (r > 315576e6 || r < -315576e6) throw Error(`cannot decode message ${e.$typeName} from JSON: ${B(t)}`);
	if (e.seconds = F.parse(r), typeof n[2] != "string") return;
	let i = n[2] + "0".repeat(9 - n[2].length);
	e.nanos = parseInt(i), (r < 0 || Object.is(r, -0)) && (e.nanos = -e.nanos);
}
function fh(e, t) {
	if (typeof t != "string") throw Error(`cannot decode message ${e.$typeName} from JSON: ${B(t)}`);
	t !== "" && (e.paths = t.split(",").map((t) => {
		if (t.includes("_")) throw Error(`cannot decode message ${e.$typeName} from JSON: path names must be lowerCamelCase`);
		return Od(t);
	}));
}
function ph(e, t, n) {
	if (typeof t != "object" || !t || Array.isArray(t)) throw Error(`cannot decode message ${e.$typeName} from JSON ${B(t)}`);
	let r = Object.keys(t);
	for (let i = 0; i < r.length; i++) {
		let a = r[i], o = L(Qp);
		mh(o, t[a], n), Ul(e.fields, a, o);
	}
}
function mh(e, t, n) {
	if (++n.depth > n.recursionLimit) throw Error(`cannot decode ${e.$typeName} from JSON: maximum recursion depth of ${n.recursionLimit} reached`);
	switch (typeof t) {
		case "number":
			e.kind = {
				case: "numberValue",
				value: t
			};
			break;
		case "string":
			e.kind = {
				case: "stringValue",
				value: t
			};
			break;
		case "boolean":
			e.kind = {
				case: "boolValue",
				value: t
			};
			break;
		case "object":
			if (t === null) e.kind = {
				case: "nullValue",
				value: em.NULL_VALUE
			};
			else if (Array.isArray(t)) {
				let r = L($p);
				hh(r, t, n), e.kind = {
					case: "listValue",
					value: r
				};
			} else {
				let r = L(Zp);
				ph(r, t, n), e.kind = {
					case: "structValue",
					value: r
				};
			}
			break;
		default: throw Error(`cannot decode message ${e.$typeName} from JSON ${B(t)}`);
	}
	return n.depth--, e;
}
function hh(e, t, n) {
	if (!Array.isArray(t)) throw Error(`cannot decode message ${e.$typeName} from JSON ${B(t)}`);
	for (let r = 0; r < t.length; r++) {
		let i = L(Qp);
		mh(i, t[r], n), e.values.push(i);
	}
}
// m5/labels.js
var gh = {
	device: "Gerät",
	position: "Position & GPS",
	power: "Energie",
	network: "WLAN & Netzwerk",
	display: "Anzeige",
	lora: "Funk (LoRa)",
	bluetooth: "Bluetooth",
	security: "Sicherheit",
	mqtt: "MQTT-Brücke",
	serial: "Serielle Schnittstelle",
	externalNotification: "Buzzer & LEDs",
	storeForward: "Speichern & Weiterleiten",
	rangeTest: "Reichweitentest",
	telemetry: "Telemetrie & Sensoren",
	cannedMessage: "Schnellnachrichten (Modul)",
	audio: "Audio",
	remoteHardware: "Fern-Hardware",
	neighborInfo: "Nachbar-Info",
	ambientLighting: "Umgebungslicht",
	detectionSensor: "Erkennungssensor",
	paxcounter: "Personenzähler",
	statusmessage: "Statusnachricht",
	trafficManagement: "Verkehrssteuerung",
	tak: "TAK",
	meshBeacon: "Mesh-Bake"
}, _h = {
	useLongNodeName: "Lange Knotennamen",
	enableMessageBubbles: "Nachrichten-Blasen",
	femLnaMode: "FEM/LNA-Modus",
	serialHalOnly: "Nur serielle HAL",
	role: "Rolle",
	rebroadcastMode: "Weiterleiten",
	nodeInfoBroadcastSecs: "Knoten-Info senden alle (s)",
	doubleTapAsButtonPress: "Doppeltippen = Tastendruck",
	isManaged: "Verwaltet (nur Admin)",
	disableTripleClick: "Dreifachklick aus",
	tzdef: "Zeitzone (POSIX)",
	ledHeartbeatDisabled: "LED-Herzschlag aus",
	buzzerMode: "Buzzer-Modus",
	buttonGpio: "Tasten-GPIO",
	buzzerGpio: "Buzzer-GPIO",
	positionBroadcastSecs: "Position senden alle (s)",
	positionBroadcastSmartEnabled: "Intelligente Position",
	fixedPosition: "Feste Position",
	gpsUpdateInterval: "GPS-Abfrage alle (s)",
	positionFlags: "Positions-Felder",
	broadcastSmartMinimumDistance: "Intelligent: min. Abstand (m)",
	broadcastSmartMinimumIntervalSecs: "Intelligent: min. Intervall (s)",
	gpsMode: "GPS",
	gpsEnabled: "GPS an",
	isPowerSaving: "Stromsparmodus",
	onBatteryShutdownAfterSecs: "Auf Akku ausschalten nach (s)",
	adcMultiplierOverride: "ADC-Faktor",
	waitBluetoothSecs: "Bluetooth warten (s)",
	sdsSecs: "Tiefschlaf nach (s)",
	lsSecs: "Leichtschlaf (s)",
	minWakeSecs: "Mindest-Wachzeit (s)",
	deviceBatteryInaAddress: "INA-Adresse",
	wifiEnabled: "WLAN an",
	wifiSsid: "WLAN-Name (SSID)",
	wifiPsk: "WLAN-Passwort",
	ntpServer: "NTP-Server",
	ethEnabled: "Ethernet an",
	addressMode: "Adressmodus",
	ipv4Config: "IPv4",
	rsyslogServer: "Syslog-Server",
	screenOnSecs: "Bildschirm an (s)",
	autoScreenCarouselSecs: "Seitenwechsel automatisch (s)",
	flipScreen: "Bild drehen",
	units: "Einheiten",
	displaymode: "Anzeigemodus",
	headingBold: "Überschriften fett",
	wakeOnTapOrMotion: "Aufwecken bei Bewegung",
	use12hClock: "12-Stunden-Uhr",
	usePreset: "Voreinstellung nutzen",
	modemPreset: "Voreinstellung",
	bandwidth: "Bandbreite (kHz)",
	spreadFactor: "Spreading Factor",
	codingRate: "Coding Rate",
	frequencyOffset: "Frequenz-Versatz",
	region: "Region",
	hopLimit: "Max. Sprünge (Hops)",
	txEnabled: "Senden an",
	txPower: "Sendeleistung (dBm)",
	channelNum: "Frequenz-Slot",
	overrideDutyCycle: "Duty-Cycle ignorieren",
	sx126xRxBoostedGain: "RX-Verstärkung (SX126x)",
	overrideFrequency: "Frequenz überschreiben (MHz)",
	ignoreIncoming: "Ignorierte Knoten",
	ignoreMqtt: "MQTT-Pakete ignorieren",
	configOkToMqtt: "Erlaube MQTT-Weiterleitung",
	enabled: "Aktiv",
	mode: "Modus",
	fixedPin: "Fester PIN",
	publicKey: "Öffentlicher Schlüssel",
	privateKey: "Privater Schlüssel",
	adminKey: "Admin-Schlüssel",
	serialEnabled: "Serielle Konsole",
	debugLogApiEnabled: "Debug-Log über API",
	adminChannelEnabled: "Admin-Kanal (alt)",
	address: "Adresse",
	username: "Benutzer",
	password: "Passwort",
	encryptionEnabled: "Verschlüsselt",
	jsonEnabled: "JSON",
	tlsEnabled: "TLS",
	root: "Topic-Wurzel",
	proxyToClientEnabled: "Über App weiterleiten",
	mapReportingEnabled: "Kartenmeldung",
	mapReportSettings: "Kartenmeldung",
	name: "Name",
	psk: "Schlüssel (PSK, Base64)",
	uplinkEnabled: "Senden zu MQTT",
	downlinkEnabled: "Empfangen von MQTT",
	moduleSettings: "Modul-Einstellungen",
	positionPrecision: "Positionsgenauigkeit",
	isMuted: "Stumm",
	longName: "Langer Name",
	shortName: "Kurzname (4 Zeichen)",
	isLicensed: "Amateurfunk-Lizenz (unverschlüsselt)",
	isUnmessagable: "Nicht anschreibbar",
	rxGpio: "RX-GPIO",
	txGpio: "TX-GPIO",
	gpsEnGpio: "GPS-Enable-GPIO",
	powermonEnables: "Strommessung (Bitmaske)",
	ip: "IP-Adresse",
	gateway: "Gateway",
	subnet: "Subnetzmaske",
	dns: "DNS-Server",
	enabledProtocols: "Protokolle (Bitmaske)",
	ipv6Enabled: "IPv6 an",
	gpsFormat: "Koordinaten-Format",
	compassNorthTop: "Kompass: Norden oben",
	oled: "OLED-Typ",
	compassOrientation: "Kompass-Ausrichtung",
	paFanDisabled: "PA-Lüfter aus",
	version: "Version",
	screenBrightness: "Helligkeit",
	screenTimeout: "Bildschirm-Zeitlimit",
	screenLock: "Bildschirmsperre",
	settingsLock: "Einstellungen sperren",
	pinCode: "PIN-Code",
	theme: "Farbschema",
	alertEnabled: "Hinweise an",
	bannerEnabled: "Banner an",
	ringToneId: "Klingelton",
	language: "Sprache",
	nodeFilter: "Knotenfilter",
	unknownSwitch: "Unbekannte ausblenden",
	offlineSwitch: "Offline ausblenden",
	publicKeySwitch: "Nur mit Schlüssel",
	hopsAway: "Max. Sprünge entfernt",
	positionSwitch: "Nur mit Position",
	nodeName: "Knotenname",
	channel: "Kanal",
	nodeHighlight: "Knoten hervorheben",
	chatSwitch: "Chat",
	telemetrySwitch: "Telemetrie",
	iaqSwitch: "Luftqualität",
	calibrationData: "Kalibrierdaten",
	mapData: "Kartendaten",
	home: "Startpunkt",
	zoom: "Zoom",
	latitude: "Breitengrad",
	longitude: "Längengrad",
	style: "Stil",
	followGps: "GPS folgen",
	publishIntervalSecs: "Sendeintervall (s)",
	shouldReportLocation: "Position melden",
	echo: "Echo",
	rxd: "RX-Pin",
	txd: "TX-Pin",
	baud: "Baudrate",
	timeout: "Zeitlimit",
	overrideConsoleSerialPort: "Konsolen-Port übernehmen",
	outputMs: "Ausgabedauer (ms)",
	output: "Ausgang-GPIO",
	outputVibra: "Vibrations-GPIO",
	outputBuzzer: "Buzzer-GPIO",
	active: "Aktiv high",
	alertMessage: "Bei Nachricht",
	alertMessageVibra: "Bei Nachricht: Vibration",
	alertMessageBuzzer: "Bei Nachricht: Buzzer",
	alertBell: "Bei Glocke",
	alertBellVibra: "Bei Glocke: Vibration",
	alertBellBuzzer: "Bei Glocke: Buzzer",
	usePwm: "PWM-Buzzer",
	nagTimeout: "Wiederholen für (s)",
	useI2sAsBuzzer: "I2S als Buzzer",
	heartbeat: "Herzschlag",
	records: "Einträge",
	historyReturnMax: "Verlauf: max. Einträge",
	historyReturnWindow: "Verlauf: Zeitfenster (min)",
	isServer: "Ist Server",
	sender: "Sendeintervall (s)",
	save: "Ergebnisse speichern",
	deviceUpdateInterval: "Geräte-Telemetrie alle (s)",
	environmentUpdateInterval: "Umwelt-Telemetrie alle (s)",
	environmentMeasurementEnabled: "Umweltsensoren messen",
	environmentScreenEnabled: "Umweltwerte anzeigen",
	environmentDisplayFahrenheit: "Fahrenheit",
	airQualityEnabled: "Luftqualität messen",
	airQualityInterval: "Luftqualität alle (s)",
	powerMeasurementEnabled: "Strom messen",
	powerUpdateInterval: "Strom alle (s)",
	powerScreenEnabled: "Stromwerte anzeigen",
	healthMeasurementEnabled: "Gesundheitswerte messen",
	healthUpdateInterval: "Gesundheitswerte alle (s)",
	healthScreenEnabled: "Gesundheitswerte anzeigen",
	rotary1Enabled: "Drehgeber an",
	inputbrokerPinA: "Drehgeber Pin A",
	inputbrokerPinB: "Drehgeber Pin B",
	inputbrokerPinPress: "Drehgeber Taster-Pin",
	inputbrokerEventCw: "Ereignis rechts",
	inputbrokerEventCcw: "Ereignis links",
	inputbrokerEventPress: "Ereignis Druck",
	updown1Enabled: "Auf/Ab-Tasten an",
	allowInputSource: "Eingabequelle",
	sendBell: "Glocke senden",
	codec2Enabled: "Codec2 an",
	pttPin: "PTT-Pin",
	bitrate: "Bitrate",
	i2sWs: "I2S WS",
	i2sSd: "I2S SD",
	i2sDin: "I2S DIN",
	i2sSck: "I2S SCK",
	allowUndefinedPinAccess: "Undefinierte Pins erlauben",
	availablePins: "Verfügbare Pins",
	updateInterval: "Intervall (s)",
	transmitOverLora: "Über LoRa senden",
	ledState: "LED an",
	current: "Stromstärke",
	red: "Rot",
	green: "Grün",
	blue: "Blau",
	minimumBroadcastSecs: "Min. Sendeabstand (s)",
	stateBroadcastSecs: "Status senden alle (s)",
	monitorPin: "Überwachter Pin",
	detectionTriggerType: "Auslöser",
	usePullup: "Pull-up an",
	paxcounterUpdateInterval: "Intervall (s)",
	wifiThreshold: "WLAN-Schwelle (dBm)",
	bleThreshold: "BLE-Schwelle (dBm)",
	index: "Index",
	settings: "Kanal-Einstellungen",
	id: "ID",
	isClientMuted: "Stumm (Client)",
	hwModel: "Hardware"
};
function vh(e) {
	if (_h[e]) return _h[e];
	let t = e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function yh(e) {
	if (bh[e.name]) return bh[e.name];
	if (/\d/.test(e.name) || /^[A-Z]{2,3}$/.test(e.name)) return e.name.replace(/^BAUD_/, "").replace(/_/g, " ");
	let t = e.name.replace(/_/g, " ").toLowerCase();
	return t.charAt(0).toUpperCase() + t.slice(1);
}
var bh = {
	CLIENT: "Teilnehmer (Standard)",
	CLIENT_MUTE: "Teilnehmer stumm (leitet nicht weiter)",
	ROUTER: "Router",
	ROUTER_CLIENT: "Router + Teilnehmer",
	REPEATER: "Verstärker (Repeater)",
	TRACKER: "Tracker",
	SENSOR: "Sensor",
	TAK: "TAK",
	CLIENT_HIDDEN: "Teilnehmer versteckt",
	LOST_AND_FOUND: "Verloren & Gefunden",
	TAK_TRACKER: "TAK-Tracker",
	ROUTER_LATE: "Router (verzögert)",
	ALL: "Alle",
	ALL_SKIP_DECODING: "Alle, ohne Entschlüsseln",
	LOCAL_ONLY: "Nur lokale Kanäle",
	KNOWN_ONLY: "Nur bekannte Knoten",
	NONE: "Keine",
	CORE_PORTNUMS_ONLY: "Nur Kernpakete",
	ALL_ENABLED: "Alles an",
	DISABLED: "Aus",
	NOTIFICATIONS_ONLY: "Nur Benachrichtigungen",
	SYSTEM_ONLY: "Nur Systemtöne",
	ENABLED: "An",
	NOT_PRESENT: "Nicht vorhanden",
	DHCP: "DHCP (automatisch)",
	STATIC: "Statisch",
	DEC: "Dezimalgrad",
	DMS: "Grad/Minuten/Sekunden",
	UTM: "UTM",
	MGRS: "MGRS",
	OLC: "Plus Code",
	OSGR: "OSGR",
	METRIC: "Metrisch",
	IMPERIAL: "Imperial",
	OLED_AUTO: "Automatisch",
	DEFAULT: "Standard",
	TWOCOLOR: "Zweifarbig",
	INVERTED: "Invertiert",
	COLOR: "Farbig",
	DEGREES_0: "0°",
	DEGREES_90: "90°",
	DEGREES_180: "180°",
	DEGREES_270: "270°",
	DEGREES_0_INVERTED: "0° gespiegelt",
	DEGREES_90_INVERTED: "90° gespiegelt",
	DEGREES_180_INVERTED: "180° gespiegelt",
	DEGREES_270_INVERTED: "270° gespiegelt",
	LONG_FAST: "Weit / schnell (Standard)",
	LONG_SLOW: "Weit / langsam",
	VERY_LONG_SLOW: "Sehr weit / langsam",
	MEDIUM_SLOW: "Mittel / langsam",
	MEDIUM_FAST: "Mittel / schnell",
	SHORT_SLOW: "Kurz / langsam",
	SHORT_FAST: "Kurz / schnell",
	LONG_MODERATE: "Weit / mittel",
	SHORT_TURBO: "Kurz / Turbo",
	UNSET: "Nicht gesetzt",
	RANDOM_PIN: "Zufalls-PIN (auf dem Display)",
	FIXED_PIN: "Fester PIN",
	NO_PIN: "Ohne PIN",
	DARK: "Dunkel",
	LIGHT: "Hell",
	RED: "Rot",
	ENGLISH: "Englisch",
	FRENCH: "Französisch",
	GERMAN: "Deutsch",
	ITALIAN: "Italienisch",
	PORTUGUESE: "Portugiesisch",
	SPANISH: "Spanisch",
	SWEDISH: "Schwedisch",
	FINNISH: "Finnisch",
	POLISH: "Polnisch",
	TURKISH: "Türkisch",
	SERBIAN: "Serbisch",
	RUSSIAN: "Russisch",
	DUTCH: "Niederländisch",
	GREEK: "Griechisch",
	NORWEGIAN: "Norwegisch",
	SLOVENIAN: "Slowenisch",
	UKRAINIAN: "Ukrainisch",
	BULGARIAN: "Bulgarisch",
	SIMPLIFIED_CHINESE: "Chinesisch (vereinfacht)",
	TRADITIONAL_CHINESE: "Chinesisch (traditionell)",
	BAUD_DEFAULT: "Standard",
	SIMPLE: "Einfach",
	PROTO: "Protobuf",
	TEXTMSG: "Textnachrichten",
	NMEA: "NMEA",
	CALTOPO: "CalTopo",
	WS85: "WS85",
	VE_DIRECT: "VE.Direct",
	UP: "Hoch",
	DOWN: "Runter",
	LEFT: "Links",
	RIGHT: "Rechts",
	SELECT: "Auswahl",
	BACK: "Zurück",
	CANCEL: "Abbrechen",
	CODEC2_DEFAULT: "Standard",
	LOGIC_LOW: "Pegel LOW",
	LOGIC_HIGH: "Pegel HIGH",
	FALLING_EDGE: "Fallende Flanke",
	RISING_EDGE: "Steigende Flanke",
	EITHER_EDGE_ACTIVE_LOW: "Beide Flanken (aktiv LOW)",
	EITHER_EDGE_ACTIVE_HIGH: "Beide Flanken (aktiv HIGH)",
	PRIMARY: "Primär",
	SECONDARY: "Sekundär"
}, V = {
	min: 0,
	max: 255
}, xh = {
	min: -128,
	max: 127
}, Sh = {
	min: 0,
	max: 65535
}, Ch = {
	User: {
		longName: 24,
		shortName: 4
	},
	"Config.DeviceConfig": { tzdef: 64 },
	"Config.PowerConfig": { deviceBatteryInaAddress: V },
	"Config.NetworkConfig": {
		wifiSsid: 32,
		wifiPsk: 64,
		ntpServer: 32,
		rsyslogServer: 32
	},
	"Config.LoRaConfig": {
		bandwidth: Sh,
		codingRate: V,
		txPower: xh,
		channelNum: Sh,
		ignoreIncoming: [null, 3]
	},
	"Config.SecurityConfig": {
		publicKey: 32,
		privateKey: 32,
		adminKey: [32, 3]
	},
	"ModuleConfig.MQTTConfig": {
		address: 63,
		username: 63,
		password: 31,
		root: 31
	},
	"ModuleConfig.DetectionSensorConfig": {
		name: 19,
		monitorPin: V
	},
	"ModuleConfig.AudioConfig": {
		pttPin: V,
		i2sWs: V,
		i2sSd: V,
		i2sDin: V,
		i2sSck: V
	},
	"ModuleConfig.ExternalNotificationConfig": {
		outputVibra: V,
		outputBuzzer: V,
		nagTimeout: Sh
	},
	"ModuleConfig.CannedMessageConfig": { allowInputSource: 15 },
	"ModuleConfig.AmbientLightingConfig": {
		current: V,
		red: V,
		green: V,
		blue: V
	},
	"ModuleConfig.StatusMessageConfig": { nodeStatus: 79 },
	"ModuleConfig.MeshBeaconConfig": {
		broadcastMessage: 60,
		broadcastTargets: [null, 4]
	},
	ChannelSettings: {
		psk: 32,
		name: 11
	}
}, wh = (e, t) => Ch[e.typeName.replace(/^meshtastic\./, "")]?.[t], Th = (e) => new TextEncoder().encode(e).length;
function Eh(e, t) {
	if (!t || Th(e) <= t) return e;
	let n = [...e];
	for (; Th(n.join("")) > t;) n.pop();
	return n.join("");
}
// m5/form.js
var Dh = /* @__PURE__ */ new Set([
	P.INT64,
	P.UINT64,
	P.FIXED64,
	P.SFIXED64,
	P.SINT64
]), Oh = /* @__PURE__ */ new Set([P.FLOAT, P.DOUBLE]), kh = /* @__PURE__ */ new Set([
	P.UINT32,
	P.FIXED32,
	P.UINT64,
	P.FIXED64
]), Ah = (e, t) => Oh.has(e) || Dh.has(e) ? {
	min: kh.has(e) ? 0 : -1e400,
	max: 1e400
} : t?.max === void 0 ? kh.has(e) ? {
	min: 0,
	max: 0xffffffff
} : {
	min: -0x80000000,
	max: 0x7fffffff
} : t, jh = /psk|password|privateKey/i, H = (e, t = {}, ...n) => {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) e === "class" ? r.className = n : e.startsWith("on") ? r.addEventListener(e.slice(2), n) : n != null && r.setAttribute(e, n);
	for (let e of n) e != null && r.append(e);
	return r;
};
function Mh(e) {
	let t = "";
	for (let n of e ?? []) t += String.fromCharCode(n);
	return btoa(t);
}
function Nh(e) {
	let t = atob(e.trim());
	return Uint8Array.from(t, (e) => e.charCodeAt(0));
}
function Ph(e, t, n, r, i) {
	let a = "tk-" + Math.random().toString(36).slice(2), o;
	return t === P.BOOL ? (o = H("input", {
		type: "checkbox",
		id: a,
		class: "form-check-input",
		role: "switch"
	}), o.checked = !!n(), o.addEventListener("change", () => r(o.checked))) : t === P.STRING ? (o = H("input", {
		type: jh.test(e.localName) ? "password" : "text",
		id: a,
		class: "form-control form-control-sm"
	}), o.value = n() ?? "", o.addEventListener("input", () => {
		let e = Eh(o.value, i);
		e !== o.value && (o.value = e), r(e);
	})) : t === P.BYTES ? (o = H("input", {
		type: jh.test(e.localName) ? "password" : "text",
		id: a,
		class: "form-control form-control-sm",
		placeholder: "Schlüssel (Base64)"
	}), o.value = Mh(n()), o.addEventListener("change", () => {
		try {
			let e = Nh(o.value);
			if (i && e.length > i) throw Error("zu lang");
			r(e), o.classList.remove("is-invalid");
		} catch {
			o.classList.add("is-invalid");
		}
	})) : (o = H("input", {
		type: "number",
		id: a,
		class: "form-control form-control-sm",
		step: Oh.has(t) ? "any" : "1"
	}), o.value = String(n() ?? 0), o.addEventListener("input", () => {
		let { min: e, max: n } = Ah(t, i), a = Number(o.value), s = o.value.trim() !== "" && a >= e && a <= n && (Oh.has(t) || Number.isInteger(a));
		o.classList.toggle("is-invalid", !s), s && (Dh.has(t) ? r(BigInt(o.value)) : r(Oh.has(t) ? parseFloat(o.value) : parseInt(o.value, 10)));
	})), {
		input: o,
		id: a
	};
}
function Fh(e, t, n) {
	let r = "tk-" + Math.random().toString(36).slice(2), i = H("select", {
		id: r,
		class: "form-select form-select-sm"
	});
	for (let t of e.values) {
		let e = H("option", { value: String(t.number) }, yh(t));
		i.append(e);
	}
	return i.value = String(t() ?? 0), i.addEventListener("change", () => n(parseInt(i.value, 10))), {
		input: i,
		id: r
	};
}
function Ih(e, t, n, r) {
	return t.type === "checkbox" ? H("div", { class: "form-check form-switch mb-2" }, t, H("label", {
		class: "form-check-label",
		for: n
	}, e)) : H("div", { class: "mb-2" }, H("label", {
		class: "form-label small mb-1",
		for: n
	}, e), t, r ? H("div", { class: "form-text" }, r) : null);
}
function U(e, ...t) {
	return H("fieldset", { class: "border rounded p-3 h-100" }, H("legend", { class: "float-none w-auto px-1 fs-6 fw-bold" }, e), ...t);
}
function Lh(e, t, n = {}) {
	let r = H("div");
	for (let i of e.fields) {
		if (i.deprecated || n.skip?.includes(i.localName)) continue;
		let a = vh(i.localName), o = () => t[i.localName], s = (e) => {
			t[i.localName] = e, n.onChange?.();
		};
		if (!i.oneof) switch (i.fieldKind) {
			case "scalar": {
				let c = n.custom?.[i.localName], { input: l, id: u } = c ? c(o, s) : Ph(i, i.scalar, o, s, wh(e, i.localName)), d = Ih(a, l, u);
				if (i.localName === "fixedPin") {
					let e = () => d.classList.toggle("d-none", t.mode !== 1);
					r.addEventListener("change", e), e();
				}
				r.append(d);
				break;
			}
			case "enum": {
				let { input: e, id: t } = Fh(i.enum, o, s);
				r.append(Ih(a, e, t));
				break;
			}
			case "message": {
				t[i.localName] || (t[i.localName] = L(i.message));
				let e = H("fieldset", { class: "border rounded p-2 mb-2" }, H("legend", { class: "float-none w-auto px-1 fs-6 fw-bold" }, a));
				e.append(Lh(i.message, t[i.localName], n)), r.append(e);
				break;
			}
			case "list": {
				if (i.listKind === "message") break;
				let t = "tk-" + Math.random().toString(36).slice(2), n = H("textarea", {
					id: t,
					rows: "2",
					class: "form-control form-control-sm",
					placeholder: "ein Wert pro Zeile"
				});
				n.value = (o() ?? []).map((e) => i.scalar === P.BYTES ? Mh(e) : String(e)).join("\n"), n.addEventListener("change", () => {
					let t = n.value.split("\n").map((e) => e.trim()).filter(Boolean), [r, a] = [wh(e, i.localName) ?? []].flat(), o;
					try {
						if (o = i.listKind === "enum" ? t.map((e) => parseInt(e, 10)) : i.scalar === P.BYTES ? t.map(Nh) : i.scalar === P.STRING ? t : Dh.has(i.scalar) ? t.map((e) => BigInt(e)) : t.map(Number), o.some((e) => Number.isNaN(e) || r && e.length > r) || a && o.length > a) throw Error("ungültig");
						n.classList.remove("is-invalid");
					} catch {
						return n.classList.add("is-invalid");
					}
					s(o);
				}), r.append(Ih(a, n, t, "ein Wert pro Zeile"));
				break;
			}
		}
	}
	return r;
}
var Rh = { telemetry: [[14, "Geräte-Telemetrie ins Netz senden"]] };
function zh(e, t) {
	return (Rh[e] ?? []).map(([n, r]) => {
		let i = `tk-neu-${e}-${n}`, a = H("input", {
			type: "checkbox",
			class: "form-check-input",
			id: i
		});
		return a.checked = !!t.$unknown?.some((e) => e.no === n && e.data[0]), a.addEventListener("change", () => {
			t.$unknown = [...(t.$unknown ?? []).filter((e) => e.no !== n), {
				no: n,
				wireType: 0,
				data: new Uint8Array([+!!a.checked])
			}];
		}), H("div", { class: "form-check form-switch mb-2" }, a, H("label", {
			class: "form-check-label",
			for: i
		}, r));
	});
}
function Bh(e, t) {
	return t && e.payloadVariant.case === "telemetry" && (e.payloadVariant.value.$unknown = [{
		no: 14,
		wireType: 0,
		data: new Uint8Array([1])
	}]), e;
}
var Vh = (e) => !!e?.$unknown?.some((e) => e.no === 14 && e.data[0]), Hh = (e) => Object.assign(Error(e), { de: !0 });
function Uh(e) {
	if (e?.de) return e.message;
	let t = e?.name ?? "", n = String(e?.message ?? e ?? "");
	return t === "NotFoundError" || /No port selected|User cancelled/i.test(n) ? "Kein Gerät ausgewählt." : t === "SecurityError" ? "Der Browser hat den Zugriff verweigert. Seite über https öffnen und erneut versuchen." : t === "NetworkError" || /Failed to open serial port|already open/i.test(n) ? "Der USB-Anschluss ist belegt. Andere Programme oder Browser-Tabs mit dem Gerät schließen und neu verbinden." : t === "InvalidStateError" ? "Die Verbindung ist schon offen. Erst trennen, dann neu verbinden." : /timeout|timed out/i.test(n) ? "Zeitüberschreitung: Das Gerät antwortet nicht. Kabel prüfen und neu verbinden." : /Bluetooth|GATT/i.test(n) ? "Bluetooth-Verbindung fehlgeschlagen. Gerät in der Nähe? Bluetooth am Gerät an?" : /Failed to connect|Couldn't sync|Invalid head of packet|Failed to read/i.test(n) ? "Keine Verbindung zum Bootloader. Kabel neu stecken; falls nötig die Taste beim Einstecken gedrückt halten." : "Unerwarteter Fehler (" + n + ").";
}
// m5/live.js
var Wh = (e) => String(e ?? "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, ""), Gh = "local";
async function Kh(e, t = {}) {
	if (!e.startsWith("http:")) return fetch(e, t);
	try {
		return await fetch(e, {
			...t,
			targetAddressSpace: Gh
		});
	} catch (n) {
		if (n instanceof TypeError && Gh === "local" && /targetAddressSpace|enum/i.test(n.message)) return Gh = "private", fetch(e, {
			...t,
			targetAddressSpace: Gh
		});
		throw n;
	}
}
var qh = class extends yl {
	async readFromRadio() {
		let e = /* @__PURE__ */ new ArrayBuffer(1);
		for (; e.byteLength > 0;) {
			let t = new AbortController();
			this.inflightReadController = t;
			let n = AbortSignal.any([t.signal, AbortSignal.timeout(7e3)]);
			try {
				let t = await Kh(`${this.url}/api/v1/fromradio?all=${this.receiveBatchRequests ? "true" : "false"}`, {
					method: "GET",
					headers: { Accept: "application/x-protobuf" },
					signal: n
				});
				if (!t.ok) throw Error(`fromradio ${t.status}`);
				this.emitStatus(7), e = await t.arrayBuffer(), e.byteLength > 0 && this.fromDeviceController?.enqueue({
					type: "packet",
					data: new Uint8Array(e)
				});
			} finally {
				this.inflightReadController = void 0;
			}
		}
	}
	async writeToRadio(e) {
		try {
			let t = await Kh(`${this.url}/api/v1/toradio`, {
				method: "PUT",
				headers: { "Content-Type": "application/x-protobuf" },
				body: e.slice().buffer,
				signal: AbortSignal.timeout(4e3)
			});
			if (!t.ok) throw Error(`toradio ${t.status}`);
		} catch (e) {
			if (!this.closingByUser) return void this.emitStatus(2, this.isTimeoutOrAbort(e) ? "write-timeout" : "write-error");
			throw e;
		}
	}
};
async function Jh(e) {
	if (e = Wh(e), !e) throw Hh("Bitte die Adresse des Geräts eingeben (steht auf dem Gerät unter Menü → WLAN & Web).");
	let t;
	try {
		let n = await Kh(`http://${e}/api/v1/toradio`, {
			method: "OPTIONS",
			signal: AbortSignal.timeout(3e4)
		});
		if (!n.ok) throw Error("toradio " + n.status);
		t = new qh(`http://${e}`);
	} catch {
		try {
			t = await yl.create(e, !0);
		} catch {
			throw Object.assign(Hh(`Das Gerät unter ${e} ist nicht erreichbar.`), { unreachable: !0 });
		}
	}
	t.interval && clearInterval(t.interval), t.interval = setInterval(() => void t.safePoll(), 400);
	let n = t.writeToRadio.bind(t);
	return t.writeToRadio = async (e) => {
		await n(e), setTimeout(() => void t.safePoll(), 30);
	}, t;
}
var Yh = (e, t = 3e3) => Promise.race([Promise.resolve(e), new Promise((e) => setTimeout(e, t))]);
function Xh(e, t, n, r) {
	let i = Date.now();
	e.events.onFromRadio.subscribe(() => i = Date.now());
	let a = setInterval(() => {
		if (!n()) return void (i = Date.now());
		let e = Date.now() - i;
		e > 25e3 ? (clearInterval(a), r()) : e > 1e4 && t("hb");
	}, 3e3);
	return () => clearInterval(a);
}
// m5/devicebar.js
var Zh = (e) => H("i", { class: "fas " + e + " me-1" }), Qh = () => typeof window < "u" && window.ThinkKiraHost?.version >= 1 ? window.ThinkKiraHost : null, $h = null, eg = 0, tg = 0;
function ng(e) {
	let t = Qh();
	if ($h = e, clearTimeout(tg), !t || !t.verbunden || e.connected || e.busy) return;
	let n = eg + 8e3 - Date.now();
	if (n > 0) return void (tg = setTimeout(() => ng($h), n));
	eg = Date.now(), queueMicrotask(() => e.connect("host"));
}
var rg = !1;
function ig() {
	let e = Qh();
	e && !rg && (rg = !0, e.beiAenderung((e) => {
		e.verbunden && $h && !$h.connected && !$h.busy ? (eg = 0, ng($h)) : !e.verbunden && $h?.connected && $h.disconnect?.();
	}));
}
function ag(e) {
	let { connected: t, busy: n } = e;
	if ((e.kinds ?? [
		"serial",
		"ble",
		"wlan"
	]).some((e) => e !== "serial") && Qh()) {
		ig(), ng(e);
		let n = t ? og(e, t).filter(Boolean) : [];
		return H("div", { class: "card card-body mb-3 tk-devbar tk-devbar-app" + (n.length ? "" : " d-none") }, ...n);
	}
	let r = H("input", {
		type: "text",
		class: "form-control form-control-sm",
		placeholder: "Adresse im WLAN",
		value: e.host ?? "",
		"aria-label": "Adresse des Geräts im WLAN",
		inputmode: "url"
	});
	r.addEventListener("input", () => e.onHost?.(r.value)), r.addEventListener("keydown", (t) => t.key === "Enter" && e.connect("wlan"));
	let i = (t, n) => t in navigator ? () => e.connect(n) : () => e.onError?.((n === "ble" ? "Bluetooth" : "USB") + " geht nur in Chrome oder Edge am Computer. Alternativ per WLAN verbinden."), a = t ? e.status + (e.version ? " · ThinkKira " + e.version : "") : e.status === "getrennt" ? "nicht verbunden" : e.status, o = e.kinds ?? [
		"serial",
		"ble",
		"wlan"
	];
	return H("div", { class: "card card-body mb-3 tk-devbar" }, H("div", { class: "d-flex flex-wrap gap-2 align-items-center" }, H("span", { class: "fw-bold me-1" }, Zh("fa-microchip"), "Gerät:"), ...t || n ? [] : [
		o.includes("serial") ? H("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("serial", "serial")
		}, Zh("fa-plug"), "USB") : null,
		o.includes("ble") ? H("button", {
			type: "button",
			class: "btn btn-sm btn-primary",
			onclick: i("bluetooth", "ble")
		}, Zh("fa-broadcast-tower"), "Bluetooth") : null,
		o.includes("wlan") ? H("div", { class: "input-group input-group-sm w-auto" }, r, H("button", {
			type: "button",
			class: "btn btn-primary",
			onclick: () => e.connect("wlan")
		}, Zh("fa-wifi"), "WLAN")) : null
	], t || n ? H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: () => e.disconnect()
	}, Zh("fa-times"), "Trennen") : null, H("span", { class: "badge " + (t ? "text-bg-success" : "text-bg-secondary") }, a)), ...og(e, t), !t && e.hint ? H("div", { class: "form-text" }, e.hint) : null);
}
function og(e, t) {
	let n = (t || e.panelOffline) && e.panel?.filter(Boolean).length ? e.panel.filter(Boolean) : null, r = e.panelOpen !== !1;
	return [n ? H("div", { class: "border-top mt-2 pt-1" }, H("button", {
		type: "button",
		class: "btn btn-link btn-sm p-0 text-decoration-none fw-bold d-flex align-items-center gap-1",
		style: "color:inherit",
		"aria-expanded": r ? "true" : "false",
		onclick: () => e.onPanel?.(!r)
	}, Zh("fa-exchange-alt"), e.panelTitle ?? "Mit dem Gerät", H("i", { class: "fas " + (r ? "fa-chevron-up" : "fa-chevron-down") + " small text-muted ms-1" })), r ? H("div", { class: "d-flex flex-wrap align-items-center" }, ...n) : null) : null];
}
var sg, cg;
function lg(e, t = !1) {
	sg && sg.isConnected || (sg = H("div", {
		class: "position-fixed bottom-0 end-0 p-3 tk-toast",
		style: "z-index:2000;max-width:min(32rem,100vw)",
		role: "status",
		"aria-live": "polite"
	}), document.body.append(sg));
	let n = H("button", {
		type: "button",
		class: "btn-close ms-2",
		"aria-label": "Schließen",
		onclick: () => sg.replaceChildren()
	});
	sg.replaceChildren(H("div", { class: "alert shadow py-2 mb-0 d-flex align-items-start " + (t ? "alert-danger" : "alert-success") }, H("div", { class: "flex-grow-1" }, e), n)), clearTimeout(cg), cg = setTimeout(() => sg.replaceChildren(), t ? 15e3 : 6e3);
}
// m5/einstellungen.js
var ug = (e) => e.replace(/ \(.*\)$/, ""), dg = (e, t) => {
	let n = e.values.find((e) => e.number === (t ?? 0));
	return n ? ug(yh(n)) : "";
}, fg = (...e) => e.filter(Boolean).join(" · "), pg = (e, t = []) => e.fields.filter((e) => !e.deprecated && !e.oneof && !t.includes(e.localName)).map((e) => vh(e.localName)), mg = [
	["Netz", [
		"region",
		"usePreset",
		"modemPreset",
		"hopLimit"
	]],
	["Senden", ["txEnabled", "txPower"]],
	["MQTT", ["ignoreMqtt", "configOkToMqtt"]]
];
function hg(e, t = []) {
	let n = e.fields.map((e) => e.localName), r = mg.flatMap(([, e]) => e), i = n.filter((e) => !r.includes(e));
	return [...mg, ["Feineinstellung", i]].map(([e, r]) => [e, n.filter((e) => !r.includes(e) || t.includes(e))]);
}
function gg(e) {
	return new Promise((t) => {
		let n = H("input", {
			type: "file",
			accept: e,
			class: "d-none"
		}), r = (e) => (n.remove(), t(e));
		n.addEventListener("change", () => r(n.files[0] ?? null)), n.addEventListener("cancel", () => r(null)), document.body.append(n), n.click();
	});
}
var _g = (e) => H("i", {
	class: "fas " + e,
	"aria-hidden": "true"
}), W = null, vg = null, yg = !0, bg = "", xg = 0, Sg = "", Cg = null, wg = null, Tg = () => W.gruppen.flatMap((e) => e.zeilen.filter(Boolean)), Eg = (e) => Tg().find((t) => t.id === e);
async function Dg(e) {
	let t = Eg(e);
	t && !kg(t) && (t.aktion ? (document.activeElement?.blur?.(), await t.aktion(), (W.leise ?? W.rerender)()) : (vg.matches || (xg = window.scrollY), yg = !1, W.go(e), vg.matches || window.scrollTo(0, 0)));
}
async function Og(e, t) {
	await Eg(e)?.setzen(t), Sg = "", (W.leise ?? W.rerender)();
}
var kg = (e) => !!W.aus && !e.immer;
function Ag(e, t) {
	let n = kg(e), r = "tk-e-zeile" + (e.gefahr ? " gefahr" : "") + (!W.aus && vg.matches && W.seite === e.id ? " aktiv" : ""), i = t || (n ? "" : e.wert), a = H("span", { class: "tk-e-text" }, H("b", {}, e.titel), i ? H("small", {}, i) : null);
	if (e.setzen && !e.optionen) {
		let t = H("input", {
			type: "checkbox",
			role: "switch",
			class: "form-check-input",
			"data-id": e.id,
			disabled: n ? "" : null,
			onchange: (t) => Og(e.id, t.target.checked)
		});
		return t.checked = !!e.an && !n, H("label", { class: r + (n ? " aus" : "") }, _g(e.ic), a, H("span", { class: "form-switch" }, t));
	}
	if (e.optionen) {
		let t = H("select", {
			class: "form-select form-select-sm",
			"data-id": e.id,
			"aria-label": e.titel,
			onchange: (t) => Og(e.id, t.target.value)
		}, ...e.optionen.map(([e, t]) => H("option", { value: e }, t)));
		return t.value = e.an, H("label", { class: r }, _g(e.ic), a, t);
	}
	return H("button", {
		type: "button",
		class: r,
		"data-id": e.id,
		disabled: n ? "" : null,
		"aria-current": r.endsWith(" aktiv") ? "true" : null,
		onclick: () => Dg(e.id)
	}, _g(e.ic), a, e.neu ? H("span", { class: "badge text-bg-danger" }, String(e.neu)) : null, _g("fa-chevron-right tk-e-pfeil"));
}
function jg(e, t) {
	let n = (e) => !!e && (e.toLowerCase().includes(t) || (W.tr?.(e) ?? "").toLowerCase().includes(t));
	return !t || n(e.titel) || !kg(e) && n(e.wert) ? !0 : e.suche?.find(n) ?? !1;
}
function Mg() {
	let e = bg.trim().toLowerCase(), t = W.gruppen.map((t) => ({
		titel: t.titel,
		zeilen: t.zeilen.filter(Boolean).map((t) => [t, jg(t, e)]).filter(([, e]) => e)
	})).filter((e) => e.zeilen.length), n = JSON.stringify([
		vg.matches,
		!!W.aus,
		W.seite,
		t.map((e) => [e.titel, e.zeilen.map(([e, t]) => [
			e.id,
			e.titel,
			e.wert,
			e.an,
			e.neu,
			t
		])])
	]);
	if (n === Sg) return;
	Sg = n;
	let r = Cg.gruppen.contains(document.activeElement) ? document.activeElement.dataset.id : null;
	Cg.gruppen.replaceChildren(...t.length ? t.map((e) => H("section", { class: "tk-e-gruppe" }, H("h2", {}, e.titel), H("div", { class: "tk-e-karte" }, ...e.zeilen.map(([e, t]) => Ag(e, typeof t == "string" ? t : ""))))) : [H("p", { class: "tk-e-leer" }, "Nichts gefunden. Versuche ein anderes Wort.")]), r && Cg.gruppen.querySelector(`[data-id="${r}"]`)?.focus({ preventScroll: !0 });
}
function Ng() {
	let e = H("input", {
		type: "search",
		class: "tk-e-feld",
		placeholder: "Einstellungen suchen",
		"aria-label": "Einstellungen suchen",
		autocomplete: "off",
		enterkeyhint: "search"
	});
	e.addEventListener("input", () => {
		bg = e.value, Mg();
	});
	let t = H("div", { class: "tk-e-gruppen" }), n = H("div", { class: "tk-e-links" }, H("label", { class: "tk-e-suche" }, _g("fa-search"), e), t), r = H("div", { class: "tk-e-inhalt" });
	Cg = {
		box: H("div", { class: "tk-e" }, n, r),
		links: n,
		rechts: r,
		gruppen: t
	};
}
function Pg(e, t) {
	W = t;
	let n = window.ThinkKiraHost?.appZeilen?.();
	n?.length && (W.gruppen = [...W.gruppen, {
		titel: "App",
		zeilen: n.map((e) => ({
			...e,
			immer: !0
		}))
	}]), vg || (vg = matchMedia("(min-width: 900px)"), vg.addEventListener("change", () => W.rerender())), Cg || Ng();
	let { box: r, links: i, rechts: a } = Cg;
	W.aus && (yg = !0);
	let o = !W.aus && (vg.matches || !yg);
	if (i.hidden = o && !vg.matches, a.hidden = !o, r.classList.toggle("tk-e-pc", vg.matches), r.parentNode !== e) e.replaceChildren(r);
	else for (let t of [...e.children]) t !== r && t.remove();
	if (r.before(...(W.oben ?? []).filter(Boolean)), !(o && W.still && a.childElementCount && wg === W.seite)) {
		if (o) {
			wg = W.seite;
			let e = Eg(W.seite)?.titel ?? "", t = vg.matches ? null : H("button", {
				type: "button",
				class: "tk-e-zurueck",
				"aria-label": "Zurück zur Übersicht",
				onclick: () => {
					yg = !0, W.rerender(), window.scrollTo(0, xg);
				}
			}, _g("fa-chevron-left"));
			a.replaceChildren(...[H("div", { class: "tk-e-kopf" }, ...[t, H("h2", {}, e)].filter(Boolean)), W.content()].filter(Boolean));
		} else a.replaceChildren();
	}
	i.hidden || Mg();
}
// m5/mqtt.js
var Fg = ni, Ig = {
	standort: 1,
	werte: 2,
	name: 4,
	text: 8,
	andere: 16
}, Lg = {
	text: 32,
	standort: 64,
	funk: 128,
	zeit: 256
}, Rg = 511, zg = Ig.standort | Ig.werte | Ig.name | Lg.standort | Lg.zeit, Bg = "mqtt.meshtastic.org", Vg = (e) => new TextEncoder().encode(e).length, Hg = {
	wlan: "Das Gerät verbindet sich selbst über sein WLAN.",
	programm: "Über das ThinkKira-Programm oder die App (USB oder Bluetooth). Das Gerät muss dort verbunden sein."
}, Ug = (e) => ({
	maske: +e[0],
	zustand: +e[1]
});
function Wg(e) {
	let t = e.moduleConfig.mqtt;
	return t ? t.enabled ? "An, " + Gg(e) : "Aus" : "wird gelesen …";
}
var Gg = (e) => window.ThinkKiraHost?.mqttStand?.() || [
	"nicht verbunden",
	"verbunden",
	"über Programm oder App"
][e.mq?.zustand ?? 0] || "nicht verbunden";
function Kg(e) {
	let { state: t } = e, n = t.moduleConfig.mqtt;
	if (!n || !t.mq) return U("MQTT", H("div", { class: "text-muted small" }, "wird gelesen …"));
	Date.now() - t.mqFrage < 1e4 || (t.mqFrage = Date.now(), setTimeout(() => e.kiraSend("mqtt"), 0));
	let r = pd(Fg.ModuleConfig.ModuleConfig_MQTTConfigSchema, n), i = !r.enabled && t.mq.maske === Rg ? zg : t.mq.maske, a = 0, o = (e, t, n, r) => {
		let i = "tk-mqtt-" + a++, o = H("input", {
			type: "checkbox",
			role: "switch",
			class: "form-check-input",
			id: i,
			"aria-label": e,
			onchange: (e) => n(e.target.checked)
		});
		return o.checked = t, H("div", { class: "form-check form-switch mb-2" }, o, H("label", {
			class: "form-check-label",
			for: i
		}, e, r ? H("small", { class: "d-block text-muted" }, r) : null));
	}, s = (e, t, n) => o(e, !!(i & t), (e) => i = e ? i | t : i & ~t, n), c = (e, t, n, i = {}) => {
		let a = "tk-mqtt-" + t, o = H("input", {
			type: "text",
			class: "form-control form-control-sm",
			id: a,
			value: r[t] ?? "",
			autocomplete: "off",
			spellcheck: "false",
			...i
		});
		return o.addEventListener("input", () => {
			r[t] = t === "password" ? o.value : o.value.trim(), o.classList.toggle("is-invalid", Vg(r[t]) > n);
		}), H("div", { class: "mb-2" }, H("label", {
			class: "form-label small mb-1",
			for: a
		}, e), o, H("div", { class: "invalid-feedback" }, `Höchstens ${n} Zeichen.`));
	}, l = n.enabled ? Gg(t) : "aus", u = e.weg === "wlan" && !t.config.network?.wifiEnabled, d = U("Server", o("MQTT einschalten", r.enabled, (e) => r.enabled = e, "Status: " + l), u ? H("div", { class: "alert alert-warning small py-2 mb-2" }, "WLAN ist aus. MQTT geht erst, wenn du WLAN einschaltest.") : null, e.weg === "programm" && !window.ThinkKiraHost?.mqttStand ? H("div", { class: "alert alert-warning small py-2 mb-2" }, "Dieses Gerät hat kein WLAN. MQTT braucht das ThinkKira-Programm oder die App in einer Version, die MQTT weiterleitet.") : null, c("Adresse", "address", 63, {
		placeholder: "mqtt.example.com:8883",
		inputmode: "url",
		autocapitalize: "off"
	}), H("div", { class: "form-text mb-2" }, `Leer oder ${Bg}: öffentlicher Server. Dort können Fremde mitlesen.`), c("Benutzer", "username", 63, {
		placeholder: "leer = ohne Anmeldung",
		autocapitalize: "off"
	}), c("Passwort", "password", 31, {
		type: "password",
		autocomplete: "new-password"
	}), o("Verschlüsselte Verbindung (TLS)", r.tlsEnabled, (e) => r.tlsEnabled = e, "Meist Port 8883, ohne TLS Port 1883"), H("div", { class: "small text-muted mb-2" }, "Weg: " + Hg[e.weg]), H("details", { class: "small" }, H("summary", {}, "Erweitert"), Lh(Fg.ModuleConfig.ModuleConfig_MQTTConfigSchema, r, { skip: [
		"enabled",
		"address",
		"username",
		"password",
		"encryptionEnabled",
		"jsonEnabled",
		"tlsEnabled",
		"proxyToClientEnabled"
	] }))), f = U("Senden", s("Standort", Ig.standort, "Position des Geräts und Wegpunkte"), s("Akku und Gerätewerte", Ig.werte, "Akku, Spannung, Laufzeit"), s("Name und Gerätetyp", Ig.name), s("Nachrichten", Ig.text, "Kanal-Nachrichten und alles Übrige"), s("Daten anderer Geräte im Funknetz", Ig.andere, "Bei öffentlichen Servern nur, wenn diese Geräte es erlauben")), ee = U("Holen", s("Uhrzeit", Lg.zeit, e.weg === "wlan" ? "Aus dem Internet per WLAN" : "Vom PC oder Handy"), s("Nachrichten", Lg.text), s("Standorte anderer Geräte", Lg.standort), s("Geholtes ins Funknetz weitergeben", Lg.funk, "Braucht Sendezeit")), te = /* @__PURE__ */ new Map(), ne = U("Kanäle", ...t.channels.filter((e) => e && e.role !== 0).map((e) => {
		let t = "tk-mqtt-ch" + e.index, n = H("select", {
			class: "form-select form-select-sm w-auto",
			id: t
		});
		for (let [e, t] of [
			["0", "aus"],
			["1", "senden"],
			["2", "holen"],
			["3", "senden + holen"]
		]) n.append(H("option", { value: e }, t));
		let r = +!!e.settings?.uplinkEnabled + (e.settings?.downlinkEnabled ? 2 : 0);
		return n.value = String(r), n.addEventListener("change", () => +n.value === r ? te.delete(e.index) : te.set(e.index, +n.value)), H("div", { class: "d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2" }, H("label", { for: t }, `Kanal ${e.index} · ${e.settings?.name || (e.index ? "ohne Name" : "Standard")}`), n);
	}), o("Inhalt verschlüsselt lassen", r.encryptionEnabled, (e) => r.encryptionEnabled = e, "Lesen kann nur, wer den Kanal-Schlüssel hat"));
	return H("div", {}, e.grid(d, f, ee, ne), e.btn("Speichern", async () => {
		let n = t.channels.filter((e) => e && e.role !== 0).map((e) => te.get(e.index) ?? +!!e.settings?.uplinkEnabled + (e.settings?.downlinkEnabled ? 2 : 0));
		if (r.enabled && !n.some(Boolean)) return e.toast("Bitte unten bei „Kanäle“ mindestens einen Kanal auf senden oder holen stellen.", !0);
		if (/^\w+:\/\//.test(r.address)) return e.toast("Bitte die Adresse ohne mqtt:// oder https:// eintragen, z. B. mqtt.example.com:8883.", !0);
		if (Vg(r.address) > 63 || Vg(r.username) > 63 || Vg(r.password) > 31) return e.toast("Bitte zuerst die rot markierten Felder prüfen.", !0);
		if (r.proxyToClientEnabled = e.weg === "programm", !await e.kiraSpeichern("mqtt|" + i)) return;
		let a = t.config.lora, o = r.enabled && a?.ignoreMqtt && n.some((e) => e & 2) && i & (Lg.text | Lg.standort);
		await e.withEdit((e) => {
			let n = [e.setModuleConfig(L(Fg.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
				case: "mqtt",
				value: r
			} }))];
			for (let [r, i] of te) {
				let a = pd(Fg.Channel.ChannelSchema, t.channels[r]);
				a.settings.uplinkEnabled = !!(i & 1), a.settings.downlinkEnabled = !!(i & 2), t.channels[r] = a, n.push(e.setChannel(a));
			}
			return o && (t.config.lora = pd(Fg.Config.Config_LoRaConfigSchema, a), t.config.lora.ignoreMqtt = !1, n.push(e.setConfig(L(Fg.Config.ConfigSchema, { payloadVariant: {
				case: "lora",
				value: t.config.lora
			} })))), Promise.all(n);
		}) && (t.moduleConfig.mqtt = r, t.mq = {
			...t.mq,
			maske: i
		}, te.clear());
	}, "primary", "fa-save"));
}
// m5/fueralle.js
var qg = 287, Jg = 7, Yg = (e) => new Promise((t) => setTimeout(t, e)), Xg = (e) => H("i", {
	class: "fas " + e,
	"aria-hidden": "true"
}), Zg = (e) => ({
	m5: "M5",
	sx: "SX",
	gat: "GAT"
})[e] ?? e ?? "";
function Qg() {
	let e = Qh();
	if (!e?.alle) return [];
	let t = e.alle();
	return t.length > 1 ? t : [];
}
async function $g(e, t) {
	let n = await Qh().transport(e), r = new cl(n);
	try {
		await new Promise((e, t) => {
			let n = setTimeout(() => t(/* @__PURE__ */ Error("Gerät antwortet nicht.")), 3e4);
			r.events.onDeviceStatus.subscribe((t) => t === Jg && (clearTimeout(n), e())), r.configure().catch(() => {});
		}), ((e) => e?.catch?.((e) => console.warn("Für alle:", e)))(t(r, (e) => r.sendPacket(new TextEncoder().encode(e), qg, "self", 0, !1, !1).catch((e) => console.warn(e))));
		let e = Date.now();
		for (; r.queue?.queue?.some((e) => !e.sent);) {
			if (Date.now() - e > 6e4) throw Error("Das Gerät nimmt keine Daten an.");
			await Yg(100);
		}
		await Yg(300);
	} finally {
		try {
			r.complete?.();
		} catch {}
		try {
			await n.disconnect();
		} catch {}
	}
}
var e_ = (e) => (t) => (t.beginEditSettings?.().catch?.(() => {}), e(t), t.commitEditSettings());
function t_(e) {
	let t = Qh(), n = Qg();
	return !n.length || e.gleicherTyp && !n.some((e) => e.id !== t.id && e.geraet === t.geraet) ? null : H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-info tk-fa-knopf " + (e.klasse ?? "ms-2 mt-2"),
		onclick: () => n_(e)
	}, Xg("fa-layer-group me-1"), "Für alle übernehmen");
}
function n_(e) {
	let t = Qh(), n = Qg();
	if (!n.length) return;
	let r = t.geraet, i = n.map((n) => {
		let i = n.id === t.id, a = !e.gleicherTyp || n.geraet === r, o = H("input", {
			type: "checkbox",
			class: "form-check-input",
			checked: a ? "" : null,
			disabled: a ? null : ""
		}), c = H("small", {}, [
			Zg(n.geraet),
			i ? "dieses Gerät" : null,
			a ? null : "anderer Typ – wird übersprungen"
		].filter(Boolean).join(" · ")), l = H("span", { class: "tk-fa-ende" }), u = H("label", { class: "tk-fa-zeile" + (a ? "" : " aus") }, o, H("span", { class: "tk-fa-text" }, H("b", {}, n.name || n.id), c), l);
		return o.addEventListener("change", s), {
			g: n,
			hier: i,
			box: o,
			ende: l,
			zeile: u
		};
	}), a = H("button", {
		type: "button",
		class: "btn btn-primary"
	}), o = H("button", {
		type: "button",
		class: "btn btn-outline-secondary",
		onclick: () => l.remove()
	}, "Schließen");
	function s() {
		let e = i.filter((e) => e.box.checked).length;
		a.disabled = !e, a.replaceChildren(Xg("fa-paper-plane me-1"), e === 1 ? "An 1 Gerät senden" : `An ${e} Geräte senden`);
	}
	s(), a.addEventListener("click", async () => {
		a.disabled = !0, o.disabled = !0, i.forEach((e) => e.box.disabled = !0);
		let t = 0, n = 0;
		for (let r of i) if (r.box.checked) {
			r.ende.replaceChildren(H("span", {
				class: "spinner-border spinner-border-sm",
				"aria-hidden": "true"
			}));
			try {
				r.hier ? (document.activeElement?.blur?.(), await Promise.race([e.hier(), Yg(1e4)])) : await $g(r.g.id, e.senden), r.ende.replaceChildren(Xg("fa-check text-success")), t++;
			} catch (e) {
				r.ende.replaceChildren(H("span", {
					class: "text-danger small",
					title: String(e?.message ?? e)
				}, Xg("fa-times me-1"), "Fehler")), n++;
			}
		}
		c.replaceChildren(H("div", { class: "small " + (n ? "text-warning" : "text-success") }, n ? `${t} übernommen, ${n} mit Fehler.` : `An ${t} ${t === 1 ? "Gerät" : "Geräte"} übertragen.`), o), o.disabled = !1;
	});
	let c = H("div", { class: "tk-fa-fuss" }, o, a), l = H("div", {
		class: "tk-fa-huelle",
		onclick: (e) => e.target === l && !o.disabled && l.remove()
	}, H("div", {
		class: "tk-fa-blatt",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Für alle übernehmen"
	}, H("div", { class: "tk-fa-kopf" }, Xg("fa-layer-group"), H("b", {}, "Für alle übernehmen")), H("div", { class: "tk-fa-was" }, e.was), H("div", { class: "small text-muted" }, "Diese Geräte bekommen die Einstellung:"), H("div", { class: "tk-fa-liste" }, ...i.map((e) => e.zeile)), c));
	document.body.append(l), a.focus();
}
// m5/speichern.js
var r_ = 287, i_ = (e) => new Promise((t) => setTimeout(t, e));
async function a_(e, t = 15e3) {
	let n = Date.now();
	for (; e.queue?.queue?.some((e) => !e.sent);) {
		if (Date.now() - n > t) return !1;
		await i_(50);
	}
	return !0;
}
async function o_(e, t) {
	let n = new TextEncoder().encode(t);
	if (!e || n.length > 233) return !1;
	let r = null;
	return e.sendPacket(n, r_, "self", 0, !1, !1).catch((e) => r = e instanceof Error ? e : null), await a_(e) && !r;
}
function s_() {
	let e = null, t = !1, n = !1, r = (e) => !e.closest?.(".tk-e-links, .tk-msg-input"), i = (e) => r(e.target) && e.target.type !== "file" && (n = !0);
	return {
		an(n) {
			if (e !== n) {
				e = n, n.addEventListener("input", i), n.addEventListener("change", i), n.addEventListener("pointerdown", () => t = !0);
				for (let e of ["pointerup", "pointercancel"]) window.addEventListener(e, () => setTimeout(() => t = !1, 50));
			}
		},
		frei: () => n = !1,
		get gedrueckt() {
			return t;
		},
		get geaendert() {
			return n;
		},
		get tippt() {
			let t = document.activeElement;
			return !!e?.contains(t) && r(t) && (/^(TEXTAREA|SELECT)$/.test(t.tagName) || t.tagName === "INPUT" && !/^(checkbox|radio|file|button)$/.test(t.type));
		}
	};
}
// m5/schluessel.js
function c_(e, t) {
	let n = L(ni.Admin.AdminMessageSchema, { payloadVariant: {
		case: "setConfig",
		value: L(ni.Config.ConfigSchema, { payloadVariant: {
			case: "security",
			value: t
		} })
	} });
	return e.sendPacket(kp(ni.Admin.AdminMessageSchema, n), ni.Portnums.PortNum.ADMIN_APP, "self");
}
function l_(e) {
	let t = e?.deviceId;
	if (!t?.length) {
		let n = e?.$unknown?.find((e) => e.no === 12)?.data;
		t = n?.length === 17 && n[0] === 16 ? n.subarray(1) : n?.length === 16 ? n : null;
	}
	return !t?.length || t.every((e) => e === t[0]) ? "" : [...t].map((e) => e.toString(16).padStart(2, "0")).join("");
}
function u_() {
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32));
	return e[0] &= 248, e[31] = e[31] & 127 | 64, e;
}
function d_(e, t) {
	let n = e.config?.security?.security;
	if (!n || !(n.privateKey || n.publicKey) || t && e.chip === t) return {
		config: e.config,
		fremd: !1
	};
	let { privateKey: r, publicKey: i, ...a } = n;
	return {
		config: {
			...e.config,
			security: {
				...e.config.security,
				security: a
			}
		},
		fremd: !0
	};
}
// m5/standort.js
function f_(e) {
	let t = String(e ?? "").trim();
	if (!t || /[^\d\s.,;°+\-NSEWO]/i.test(t)) return null;
	let n = t.includes("."), r = [...t.matchAll(n ? /([+-]?\d+(?:\.\d+)?)\s*°?\s*([NSEWO])?/gi : /([+-]?\d+(?:,\d+)?)\s*°?\s*([NSEWO])?/gi)];
	if (r.length !== 2) return null;
	let [i, a] = r.map(([, e, t]) => Number(e.replace(",", ".")) * (/[SW]/i.test(t ?? "") ? -1 : 1));
	return Math.abs(i) > 90 || Math.abs(a) > 180 || !i && !a ? null : {
		lat: i,
		lon: a
	};
}
var p_ = (e) => `${e.lat.toFixed(5)}, ${e.lon.toFixed(5)}`, m_ = () => !window.thinkkira && "geolocation" in navigator;
function h_() {
	return new Promise((e, t) => navigator.geolocation.getCurrentPosition((t) => e({
		lat: t.coords.latitude,
		lon: t.coords.longitude
	}), t, {
		enableHighAccuracy: !0,
		maximumAge: 6e4,
		timeout: 2e4
	}));
}
function g_(e, t) {
	if (!m_()) return null;
	let n = H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary me-2 mt-2",
		style: "white-space:nowrap"
	}, H("i", { class: "fas fa-crosshairs me-1" }), "Meinen Standort einsetzen");
	return n.addEventListener("click", async () => {
		n.disabled = !0;
		try {
			e.value = p_(await h_()), e.dispatchEvent(new Event("input", { bubbles: !0 }));
		} catch {
			t("Kein Standort. Bitte den Standort im Handy oder Browser erlauben oder von Hand eintragen.", !0);
		}
		n.disabled = !1;
	}), n;
}
function __({ state: e, toast: t, renderSoon: n }) {
	let r = e.config.position;
	if (!r) return null;
	let i = e.nodes.get(e.myNodeNum), a = i?.position, o = r.fixedPosition && (a?.latitudeI || a?.longitudeI) ? {
		lat: a.latitudeI / 1e7,
		lon: a.longitudeI / 1e7
	} : null, s = H("input", {
		type: "text",
		id: "tk-fest",
		class: "form-control form-control-sm",
		placeholder: "52.39060, 13.06450",
		autocomplete: "off",
		value: e.festEntwurf ?? (o ? p_(o) : "")
	});
	s.addEventListener("input", () => e.festEntwurf = s.value);
	let c = (e, t, n, r) => H("button", {
		type: "button",
		class: `btn btn-sm btn-${n} me-2 mt-2`,
		style: "white-space:nowrap",
		onclick: r
	}, H("i", { class: `fas ${t} me-1` }), e), l = async (r, a, o) => {
		let s = e.device;
		if (!s) return t("Bitte zuerst das Gerät verbinden.", !0);
		let c = !1;
		if (r(s).catch((e) => c ||= e instanceof Error || !!e?.error && e.error !== 3), !await a_(s) || c) return t("Nicht gespeichert: Das Gerät nimmt keine Daten an.", !0);
		t(a ? "Fester Standort gespeichert." : "Fester Standort ist aus."), e.config.position.fixedPosition = a, i && (i.position = o), e.festEntwurf = null, n();
	};
	return U("Fester Standort", H("div", { class: "form-text mb-2" }, "Für ein Gerät ohne GPS oder ohne Empfang: Es nutzt dann immer diese Position, auch für andere im Mesh sichtbar. Die Zahlen bekommst du in Google Maps mit einem Rechtsklick auf den Ort."), H("div", { class: "mb-2" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-fest"
	}, "Breite, Länge"), s), H("div", { class: "small text-muted" }, r.fixedPosition ? o ? "Fester Standort ist an." : "Fester Standort ist an, aber ohne Position." : "Fester Standort ist aus."), c("Standort speichern", "fa-save", "primary", () => {
		let e = f_(s.value);
		return e ? l((t) => t.setFixedPosition(e.lat, e.lon), !0, {
			...a,
			latitudeI: Math.round(e.lat * 1e7),
			longitudeI: Math.round(e.lon * 1e7)
		}) : t("Bitte Breite und Länge eintragen, zum Beispiel 52.3906, 13.0645.", !0);
	}), g_(s, t), r.fixedPosition ? c("Ausschalten", "fa-times", "outline-secondary", () => l((e) => e.removeFixedPosition(), !1, void 0)) : null);
}
// m5/main.js
var G = ni, v_ = 7, K = {
	device: null,
	status: "getrennt",
	myNodeNum: 0,
	chip: "",
	metadata: null,
	config: {},
	moduleConfig: {},
	channels: [],
	nodes: /* @__PURE__ */ new Map(),
	waypoints: /* @__PURE__ */ new Map(),
	messages: [],
	unread: 0,
	msgTo: "ch:0",
	wifiNets: null,
	wifi: null,
	wlanHost: localStorage.getItem("tk-wlan-host") ?? "",
	wlanHelp: !1,
	wifiScanning: !1,
	kira: null,
	kiraStats: null,
	kiraPending: null,
	page: "device",
	dirty: !1
}, y_, b_ = s_();
async function x_(e) {
	K.wlanHost = Wh(e), localStorage.setItem("tk-wlan-host", K.wlanHost);
	try {
		let e = await Jh(K.wlanHost);
		return K.wlanHelp = !1, e;
	} catch (e) {
		throw e.unreachable ? (K.wlanHelp = !0, Hh(e.message + " Siehe Hinweis unten.")) : e;
	}
}
var S_ = (e, t) => [
	4e3,
	9e3,
	16e3
].forEach((n) => setTimeout(() => K.device === e && !K.kira && J(t), n));
async function C_(e, t = null) {
	try {
		O_("verbinde …");
		let n = e === "host" ? await window.ThinkKiraHost.transport() : e === "serial" ? t ? await fl.createFromPort(t, 115200) : await fl.create(115200) : e === "wlan" ? await x_(K.wlanHost) : await ml.create();
		K.kind = e, K.lastFrame = Date.now();
		let r = new cl(n);
		K.device = r, K.transport = n, K.transportKind = {
			serial: "USB",
			wlan: "WLAN",
			ble: "Bluetooth",
			host: {
				serial: "USB",
				wlan: "WLAN",
				ble: "Bluetooth"
			}[window.ThinkKiraHost?.art]
		}[e], K.config = {}, K.moduleConfig = {}, K.channels = [], K.nodes.clear(), K.messages = [], K.unread = 0, K.kira = null, K.battNote = void 0, K.energy = null, K.sos = null, K.sosX = null, K.sosXDraft = null, K.sosEntwurf = K.nameEntwurf = K.modusEntwurf = K.antwortEntwurf = K.apEntwurf = null, K.live = null, K.liveFrage = 0, K.mq = null, K.mqAlt = void 0, K.mqFrage = 0, K.wifiLoc = null, K.wifiLoc = null, K.boot = null, K.kiraStats = null, K.kiraStatsAsked = !1, K.wifiNets = null, K.wifi = null, K.wifiSaved = K.wifiSavedBuf = null, K.wifiSavedAsked = !1, K.ap = null, K.apAsked = !1, K.wifiEdit = null, K.bootLog = K.bootLogBuf = null, r.events.onDeviceStatus.subscribe((e) => {
			e === v_ ? (K.stopWatch?.(), K.stopWatch = Xh(r, J, () => x1("0.7.7"), () => {
				K.device === r && (w_(r, n), E_("Verbindung verloren (Gerät neu gestartet?)"));
			}), O_("verbunden"), J(`time|${Math.floor(Date.now() / 1e3)}`), J("get"), S_(r, "get")) : e === 2 && K.device === r && !K.closing ? (w_(r, n), E_("Verbindung verloren")) : e === 6 && O_("lese Einstellungen …");
		}), r.events.onMyNodeInfo.subscribe((e) => {
			K.myNodeNum = e.myNodeNum, K.chip = l_(e);
		}), r.events.onDeviceMetadataPacket.subscribe((e) => {
			K.metadata = e.data, q();
		}), r.events.onConfigPacket.subscribe((e) => {
			e.payloadVariant.case && (K.config[e.payloadVariant.case] = e.payloadVariant.value), q();
		}), r.events.onModuleConfigPacket.subscribe((e) => {
			e.payloadVariant.case && (K.moduleConfig[e.payloadVariant.case] = e.payloadVariant.value), q();
		}), r.events.onChannelPacket.subscribe((e) => {
			K.channels[e.index] = e, q();
		}), r.events.onNodeInfoPacket.subscribe((e) => {
			K.nodes.set(e.num, e), q();
		}), r.events.onMeshPacket.subscribe(H_), r.events.onMessagePacket.subscribe((e) => {
			K.messages.push({
				from: e.from,
				to: e.to,
				channel: e.channel,
				text: e.data,
				time: e.rxTime?.getTime?.() || Date.now(),
				mine: e.from === K.myNodeNum
			}), K.messages.length > 300 && K.messages.shift(), e.from !== K.myNodeNum && K.unread++, q();
		}), r.events.onPositionPacket.subscribe((e) => {
			let t = K.nodes.get(e.from);
			t && (t.position = e.data), q();
		}), K.diag = {
			frames: 0,
			packets: 0,
			kira: 0,
			logs: []
		}, r.events.onFromRadio.subscribe(() => {
			K.diag.frames++, K.lastFrame = Date.now();
		}), r.events.onMeshPacket.subscribe(() => K.diag.packets++), r.events.onLogRecord.subscribe((e) => {
			/rate|queue|full|drop|ignore|kira|error|fail/i.test(e.message ?? "") && (K.diag.logs.push(e.message), K.diag.logs.length > 15 && K.diag.logs.shift());
		}), r.events.onWaypointPacket.subscribe((e) => {
			K.waypoints.set(e.data.id, {
				...e.data,
				from: e.from
			}), q();
		});
		let i = setInterval(() => {
			if (K.device !== r || K.status === "verbunden") return clearInterval(i);
			Date.now() - K.lastFrame > 4e3 && r.configure().catch(() => {});
		}, 5e3);
		await r.configure();
	} catch (e) {
		console.error(e), K.device && await w_(K.device, K.transport), E_("Fehler: " + Uh(e));
	}
}
async function w_(e, t) {
	try {
		e?.complete?.();
	} catch {}
	try {
		await Yh(e?.transport?.toDevice?.close());
	} catch {}
	try {
		await Yh(t?.disconnect());
	} catch {}
}
async function T_(e, t) {
	t && await new Promise((e) => setTimeout(e, 7e3));
	let n = Date.now();
	for (; Date.now() - n < 25e3;) {
		if (K.device !== e) return;
		if (!t && e.queue?.queue?.every((e) => e.sent) && J("hb"), await new Promise((e) => setTimeout(e, 1e3)), K.device === e && Date.now() - K.lastFrame > 4e3) {
			await w_(e, K.transport), E_("Gerät startet neu. Verbindung getrennt. Bitte danach neu verbinden.");
			return;
		}
	}
}
function E_(e) {
	K.stopWatch?.(), K.stopWatch = null, K.device = null, K.transport = null, K.dirty = !1, K.kira = null, K.energy = null, K.sos = null, K.sosX = null, K.sosXDraft = null, K.live = null, K.kiraStats = null, K.wifiNets = null, K.wifiScanning = !1, O_(e);
}
async function D_() {
	K.device && (!K.dirty || confirm("Es gibt ungespeicherte Änderungen. Trotzdem trennen und verwerfen?")) && (K.closing = !0, O_("trenne …"), await w_(K.device, K.transport), K.closing = !1, E_("getrennt – das Gerät kann jetzt abgezogen werden"));
}
window.addEventListener("beforeunload", (e) => {
	K.device && K.dirty && e.preventDefault();
}), window.addEventListener("pagehide", () => {
	K.device && w_(K.device, K.transport);
});
function O_(e) {
	if (K.status === e) return q();
	K.status = e, $();
}
var k_ = 0;
function q() {
	k_ ||= setTimeout(() => {
		if (k_ = 0, b_.gedrueckt) return q();
		$(!0);
	}, 150);
}
async function A_(e, t) {
	let n = K.device;
	if (!n) return Q("Bitte zuerst das Gerät verbinden.", !0);
	if (y_?.querySelector(".is-invalid")) return Q("Bitte zuerst die rot markierten Felder prüfen.", !0);
	let r = document.activeElement?.tagName === "BUTTON" ? document.activeElement : null, i = r?.innerHTML, a = !1;
	r && (r.disabled = !0, r.replaceChildren(H("span", {
		class: "spinner-border spinner-border-sm me-1",
		"aria-hidden": "true"
	}), "Speichere …")), Q("Speichere …");
	try {
		let i = null, o = (e) => e?.catch?.((e) => {
			console.warn("Speichern:", e), e instanceof Error ? i ??= e : e?.error && e.error !== 3 && (i ??= Hh("Das Gerät hat die Einstellung abgelehnt."));
		});
		if (t || o(n.beginEditSettings?.()), o(e(n)), t || o(n.commitEditSettings()), !await a_(n)) throw Hh("Das Gerät nimmt keine Daten an.");
		if (i) throw i;
		Q("Gespeichert und ans Gerät übertragen. Es übernimmt die Einstellungen (startet ggf. neu)."), K.dirty = !1, a = !0, T_(n, t), r && (r.replaceChildren(q_("fa-check"), "Gespeichert"), r.classList.add("btn-success"));
	} catch (e) {
		console.error(e), Q("Fehler beim Speichern: " + Uh(e), !0), r && r.replaceChildren(q_("fa-exclamation-triangle"), "Fehler");
	} finally {
		r && setTimeout(() => {
			r.disabled = !1, r.classList.remove("btn-success"), r.innerHTML = i;
		}, 3e3);
	}
	return a;
}
var j_ = (e, t, n) => n ? e[t] = n : e[t], M_ = (e, t) => e === "security" ? A_((n) => c_(n, j_(K.config, e, t)), !0) : A_((n) => n.setConfig(L(G.Config.ConfigSchema, { payloadVariant: {
	case: e,
	value: j_(K.config, e, t)
} }))), N_ = (e, t) => A_((n) => n.setModuleConfig(L(G.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
	case: e,
	value: j_(K.moduleConfig, e, t)
} })));
function P_() {
	let e = {
		thinkkira: 1,
		created: (/* @__PURE__ */ new Date()).toISOString(),
		chip: K.chip,
		config: {},
		moduleConfig: {},
		channels: [],
		owner: null
	};
	for (let [t, n] of Object.entries(K.config)) e.config[t] = fm(G.Config.ConfigSchema, L(G.Config.ConfigSchema, { payloadVariant: {
		case: t,
		value: n
	} }));
	for (let [t, n] of Object.entries(K.moduleConfig)) e.moduleConfig[t] = fm(G.ModuleConfig.ModuleConfigSchema, L(G.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
		case: t,
		value: n
	} }));
	e.telemetrieSenden = Vh(K.moduleConfig.telemetry);
	for (let t of K.channels) t && e.channels.push(fm(G.Channel.ChannelSchema, t));
	let t = K.nodes.get(K.myNodeNum);
	return t?.user && (e.owner = fm(G.Mesh.UserSchema, t.user)), e;
}
function F_() {
	let e = new Blob([JSON.stringify(P_(), null, 2)], { type: "application/json" });
	H("a", {
		href: URL.createObjectURL(e),
		download: `thinkkira-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`
	}).click();
}
async function I_(e) {
	let t = JSON.parse(await e.text());
	if (!t.config) return Q("Keine gültige Sicherung", !0);
	let { config: n, fremd: r } = d_(t, K.chip);
	await A_((e) => {
		let r = [];
		for (let t of Object.values(n)) r.push(e.setConfig(Vm(G.Config.ConfigSchema, t)));
		for (let n of Object.values(t.moduleConfig ?? {})) r.push(e.setModuleConfig(Bh(Vm(G.ModuleConfig.ModuleConfigSchema, n), t.telemetrieSenden ?? Vh(K.moduleConfig.telemetry))));
		for (let n of t.channels ?? []) r.push(e.setChannel(Vm(G.Channel.ChannelSchema, n)));
		return t.owner && r.push(e.setOwner(Vm(G.Mesh.UserSchema, t.owner))), Promise.all(r);
	}) && r && Q("Sicherung eingespielt. Die Mesh-Nummer dieses Geräts bleibt, damit nicht zwei Geräte dieselbe haben.");
}
var L_ = () => K.myNodeNum ? "!" + (K.myNodeNum >>> 0).toString(16).padStart(8, "0") : "–";
async function R_() {
	let e = K.config.security;
	if (!e?.publicKey?.length) return Q("Das Gerät hat noch keinen Schlüssel. Bitte zuerst unter „Funk“ die Region wählen.", !0);
	if (!confirm("Diesem Gerät eine neue Mesh-Nummer geben? Das Gerät startet neu. Andere sehen es dann als neues Gerät, die alte Nummer kommt nicht zurück. Name, Kanäle und Einstellungen bleiben.")) return;
	let t = pd(G.Config.Config_SecurityConfigSchema, e);
	t.privateKey = u_(), t.publicKey = /* @__PURE__ */ new Uint8Array(), await A_((e) => c_(e, t), !0) && Q("Neue Mesh-Nummer wird übernommen. Das Gerät startet neu.");
}
var z_ = () => U("Mesh-Nummer", H("div", { class: "mb-2" }, "Jetzige Nummer: ", H("strong", {}, L_())), Z("Jedes Gerät braucht eine eigene Nummer. Haben zwei Geräte dieselbe, gib einem davon hier eine neue."), Y("Neue Mesh-Nummer", R_, "outline-danger", "fa-random")), B_ = 287, V_;
function H_(e) {
	let t = e?.payloadVariant?.case === "decoded" ? e.payloadVariant.value : null;
	if (!t || t.portnum !== B_) return;
	let n = new TextDecoder().decode(t.payload);
	K.diag && (K.diag.kira++, K.diag.lastKira = n.slice(0, 30));
	let [r, i, a, ...o] = n.split("|");
	if (r === "LD") {
		K.led = {
			on: i === "1",
			mask: +a,
			beat: o[0] === "1"
		}, K.config.device && (K.config.device.ledHeartbeatDisabled = !K.led.beat), q();
		return;
	}
	if (r === "AP") {
		K.ap = {
			mode: +i,
			ssid: a ?? "",
			status: o.join("|")
		}, q();
		return;
	}
	if (r === "WL") {
		K.wifiLoc = {
			on: i === "1",
			status: a ?? ""
		}, q();
		return;
	}
	if (r === "mq") {
		K.mqAlt = !1, K.mq = Ug([i, a]), q();
		return;
	}
	if (r === "lv") {
		K.live = {
			on: i === "1",
			every: +a,
			status: o[0] ?? "",
			name: o[1] ?? "",
			url: o.slice(2).join("|")
		}, q();
		return;
	}
	if (r === "Ox") {
		K.sosX = {
			mode: +i,
			mesh: a !== "0",
			urls: K.sosX?.urls ?? [
				"",
				"",
				""
			]
		}, K.sosXDraft?.neu || (K.sosXDraft = null), q();
		return;
	}
	if (r === "Ou") {
		K.sosX && +i >= 1 && +i <= 3 && (K.sosX.urls[i - 1] = [a, ...o].filter((e) => e !== void 0).join("|")), K.sosXDraft?.neu || (K.sosXDraft = null), q();
		return;
	}
	if (r === "O") {
		K.sos = {
			delay: +i,
			repeat: +a,
			channel: +o[0],
			text: o.slice(1).join("|")
		}, q();
		return;
	}
	if (r === "bn") {
		K.battNote = +i, q();
		return;
	}
	if (r === "E") {
		K.energy = {
			profile: +i,
			battery: +a,
			charging: o[0] === "1",
			gpsRest: o[1] === void 0 ? null : +o[1],
			rate: o[2] === void 0 ? -1 : +o[2]
		}, q();
		return;
	}
	if (r === "b") {
		i === "end" ? (K.bootLog = K.bootLogBuf ?? [], K.bootLogBuf = null) : (K.bootLogBuf ??= []).push({
			reason: i,
			up: a,
			heap: o[0],
			thread: o[1],
			at: o[2],
			crumb: o[3],
			version: o[4]
		}), q();
		return;
	}
	if (r === "B") {
		K.boot = {
			reason: i,
			up: +a,
			heap: +o[0],
			full: o[1],
			fast: o[2],
			at: Date.now()
		}, q();
		return;
	}
	if (r === "Wm") {
		i === "end" ? (K.wifiSaved = K.wifiSavedBuf ?? [], K.wifiSavedBuf = null, K.wifiAktion && K.page === "cfg:network" ? $() : q(), K.wifiAktion = !1) : (K.wifiSavedBuf ??= []).push([a, ...o].join("|"));
		return;
	}
	if (r === "W") {
		K.wifi = {
			on: i === "1",
			up: a === "1",
			ip: o[0] ?? ""
		}, q();
		return;
	}
	if (r === "m") {
		K.kira = {
			mode: i,
			version: a
		}, x1("0.7.2") && !K.bootLog && J("bl"), x1("0.8.6") && !K.live && J("live"), x1("0.8.10") && !K.mq && K.mqAlt === void 0 && (K.mqAlt = !0, J("mqtt")), x1("0.8.14") && !K.wifiLoc && J("wifiloc"), x1("0.8.26") && !K.led && J("led"), x1("0.8.19") && K.battNote === void 0 && J("battnote"), q();
		return;
	}
	if (r === "s" && i !== "end") {
		let e = [
			i,
			a,
			...o
		].map((e) => parseInt(e, 10));
		K.kiraPending = {
			counters: {
				rxGood: e[0],
				rxBad: e[1],
				tx: e[2],
				relay: e[3],
				pings: e[4],
				pongs: e[5]
			},
			heard: [],
			range: []
		};
		return;
	}
	if (r === "h" && K.kiraPending) {
		K.kiraPending.heard.push({
			from: i,
			rssi: +a,
			snr: +o[0],
			ago: +o[1]
		});
		return;
	}
	if (r === "r") {
		let e = {
			seq: +i,
			from: a,
			rssiThem: +o[0],
			snrThem: +o[1],
			rssiUs: +o[2],
			snrUs: +o[3],
			ago: +o[4]
		};
		K.kiraPending ? K.kiraPending.range.push(e) : (K.kiraStats ??= {
			counters: null,
			heard: [],
			range: []
		}, K.kiraStats.range.unshift(e), K.page === "kira" ? $() : q(), Q("Antwort von " + W_(a) + ": " + e.rssiUs + " dBm"));
		return;
	}
	if (r === "s" && i === "end") {
		K.kiraStats = K.kiraPending, K.kiraPending = null, K.page === "kira" ? $() : q();
		return;
	}
	if (r === "err" && i === "unbekannter Befehl" && K.mqAlt) return void (K.mqAlt = !1);
	if (r === "err") {
		Q("Gerät meldet: " + i, !0);
		return;
	}
	if (r !== "w") return;
	if (i === "end") {
		clearTimeout(V_), K.wifiScanning = !1, K.wifiNets.sort((e, t) => t.rssi - e.rssi), K.page === "cfg:network" ? $() : q(), a === "-1" ? Q("Diese Firmware kann keine WLAN-Suche.", !0) : Q(K.wifiNets.length ? K.wifiNets.length + " WLAN-Netze gefunden. Bitte unten auswählen." : "Keine WLAN-Netze gefunden.");
		return;
	}
	let s = o.join("|");
	K.wifiNets && !K.wifiNets.some((e) => e.ssid === s) && K.wifiNets.push({
		ssid: s,
		rssi: parseInt(i, 10),
		open: a === "1"
	});
}
var J = (e) => o_(K.device, e);
async function U_(e) {
	let t = await J(e);
	return t || Q(new TextEncoder().encode(e).length > 233 ? "Zu lang. Bitte kürzen und noch einmal speichern." : "Nicht gespeichert: Das Gerät nimmt keine Daten an.", !0), t;
}
function W_(e) {
	let t = K.nodes.get(parseInt(e, 16));
	return t?.user?.shortName || t?.user?.longName || "!" + e;
}
async function G_() {
	if (K.device && !K.wifiScanning) {
		K.wifiScanning = !0, K.wifiNets = [], $();
		try {
			await K.device.sendPacket(new TextEncoder().encode("wifiscan"), B_, "self", 0, !1, !1);
		} catch (e) {
			console.error(e);
		}
		clearTimeout(V_), V_ = setTimeout(() => {
			K.wifiScanning && (K.wifiScanning = !1, $(), Q("Das Gerät antwortet nicht auf die WLAN-Suche. Bitte zuerst die neueste ThinkKira-Firmware über den Loader aufspielen.", !0));
		}, 12e3);
	}
}
function K_(e, t) {
	let n = "tk-ssid", r = "__manuell__", i = e() ?? "", a = K.wifiNets ?? [], o = H("select", {
		id: n,
		class: "form-select form-select-sm"
	});
	o.append(H("option", { value: "" }, a.length ? "– Netz auswählen –" : "– erst „Netze suchen“ klicken –"));
	for (let e of a) {
		let t = e.rssi >= -60 ? "sehr gut" : e.rssi >= -70 ? "gut" : e.rssi >= -80 ? "mäßig" : "schwach";
		o.append(H("option", { value: e.ssid }, e.ssid + " (" + t + ", " + e.rssi + " dBm" + (e.open ? ", offen" : "") + ")"));
	}
	i && !a.some((e) => e.ssid === i) && o.append(H("option", { value: i }, i + " (gespeichert)")), o.append(H("option", { value: r }, "Anderes Netz (manuell eingeben) …")), o.value = i;
	let s = H("input", {
		type: "text",
		class: "form-control form-control-sm mt-2 d-none",
		placeholder: "WLAN-Name eingeben",
		maxlength: "32"
	});
	s.addEventListener("input", () => t(s.value)), o.addEventListener("change", () => {
		let e = o.value === r;
		s.classList.toggle("d-none", !e), e ? (s.value = "", s.focus()) : t(o.value);
	});
	let c = H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: G_
	}, K.wifiScanning ? H("span", { class: "spinner-border spinner-border-sm me-1" }) : q_("fa-search"), K.wifiScanning ? "Suche …" : "Netze suchen");
	return (K.wifiScanning || !K.device) && (c.disabled = !0), {
		input: H("div", {}, H("div", { class: "input-group input-group-sm" }, o, c), s),
		id: n
	};
}
var q_ = (e) => H("i", { class: "fas " + e + " me-1" }), Y = (e, t, n = "primary", r) => H("button", {
	type: "button",
	class: "btn btn-sm btn-" + n + " me-2 mt-2",
	onclick: t
}, r ? q_(r) : null, e), J_ = (e, t) => t_({
	was: e,
	hier: () => A_(t),
	senden: e_(t),
	klasse: "me-2 mt-2"
}), Y_ = (e, t) => (n) => n.setConfig(L(G.Config.ConfigSchema, { payloadVariant: {
	case: e,
	value: j_(K.config, e, t)
} })), X_ = (e, t) => (n) => n.setModuleConfig(L(G.ModuleConfig.ModuleConfigSchema, { payloadVariant: {
	case: e,
	value: j_(K.moduleConfig, e, t)
} })), X = (...e) => H("div", { class: "row g-3 mb-3" }, ...e.filter(Boolean).map((e) => H("div", { class: "col-lg-6" }, e))), Z = (e) => H("div", { class: "form-text mb-2" }, e), Z_ = [
	{
		id: "device",
		title: "Gerät",
		ic: "fa-microchip"
	},
	{
		id: "messages",
		title: "Nachrichten",
		ic: "fa-envelope"
	},
	{
		id: "nodes",
		title: "Knoten",
		ic: "fa-users"
	},
	{
		id: "channels",
		title: "Kanäle",
		ic: "fa-comments"
	},
	{
		id: "cfg:lora",
		title: "Funk",
		ic: "fa-broadcast-tower"
	},
	{
		id: "kira",
		title: "Kira-Funk",
		ic: "fa-satellite-dish"
	},
	{
		id: "cfg:position",
		title: "Standort",
		ic: "fa-map-marker-alt"
	},
	{
		id: "cfg:power",
		title: "Energie",
		ic: "fa-battery-three-quarters"
	},
	{
		id: "cfg:network",
		title: "WLAN",
		ic: "fa-wifi"
	},
	{
		id: "cfg:bluetooth",
		title: "Bluetooth",
		ic: "fa-mobile-alt"
	},
	{
		id: "cfg:display",
		title: "Anzeige",
		ic: "fa-tv"
	},
	{
		id: "cfg:security",
		title: "Sicherheit",
		ic: "fa-lock"
	},
	{
		id: "mqtt",
		title: "MQTT",
		ic: "fa-cloud",
		wenn: () => !!K.mq
	},
	{
		id: "modules",
		title: "Module",
		ic: "fa-puzzle-piece"
	},
	{
		id: "sos",
		title: "SOS",
		ic: "fa-bell"
	},
	{
		id: "system",
		title: "System",
		ic: "fa-cog"
	}
], Q_ = (e) => G.Config.ConfigSchema.fields.find((t) => t.localName === e).message;
function $_(e) {
	return G.ModuleConfig.ModuleConfigSchema.fields.filter((e) => K.moduleConfig[e.localName] && !(K.kira && a1.includes(e.localName)) && !(K.mq && e.localName === "mqtt")).filter((t) => {
		if (!e) return !0;
		let n = K.moduleConfig[t.localName];
		return "enabled" in n ? n.enabled : Vh(n) || Object.entries(n).some(([e, t]) => e.endsWith("Enabled") && t === !0);
	}).map((e) => gh[e.localName] ?? e.localName);
}
async function e1() {
	let e = await gg("application/json,.json");
	if (e && confirm(`Sicherung „${e.name}“ einspielen? Die jetzigen Einstellungen werden überschrieben.`)) try {
		await I_(e);
	} catch (e) {
		console.error(e), Q("Keine gültige Sicherung", !0);
	}
}
function t1() {
	let e = G.Config, t = K.config, n = K.kira, r = (e, n) => t[e] ? n(t[e]) : "wird gelesen …", i = (e, t, n, i) => ({
		id: "cfg:" + e,
		titel: t,
		ic: n,
		wert: r(e, i),
		suche: [...pg(Q_(e), c1(e)), ...{
			security: ["Mesh-Nummer"],
			position: ["Fester Standort"]
		}[e] ?? []]
	}), a = K.nodes.get(K.myNodeNum), o = K.energy ? K.energy.battery : a?.deviceMetrics?.batteryLevel, s = K.channels.filter((e) => e && e.role !== 0).length, c = [...K.nodes.keys()].filter((e) => e !== K.myNodeNum).length, l = $_(!0), u = !!t.network?.wifiEnabled;
	return [
		{
			titel: "Einstellungen",
			zeilen: [
				{
					id: "device",
					titel: "Gerät und Name",
					ic: "fa-microchip",
					wert: r("device", (t) => fg(a?.user?.longName, dg(e.Config_DeviceConfig_RoleSchema, t.role))),
					suche: [
						"Name",
						"Kurzname",
						...pg(Q_("device"), c1("device"))
					]
				},
				i("lora", "Funk (LoRa)", "fa-broadcast-tower", (t) => fg(dg(e.Config_LoRaConfig_RegionCodeSchema, t.region), t.usePreset ? dg(e.Config_LoRaConfig_ModemPresetSchema, t.modemPreset) : "Eigene Werte")),
				{
					id: "kira",
					titel: "Kira-Funk",
					ic: "fa-satellite-dish",
					wert: n ? n.mode === "kira" ? "Kira-Funk" : "Meshtastic-Netz" : "Keine Antwort",
					suche: [
						"Funkmodus",
						"Reichweite",
						"Ping",
						"Statistik"
					]
				},
				{
					id: "channels",
					titel: "Kanäle",
					ic: "fa-comments",
					wert: `${s} aktiv`,
					suche: [
						"Schlüssel (PSK)",
						"Kanalname",
						"Positionsgenauigkeit"
					]
				},
				i("network", "WLAN", "fa-wifi", (e) => K.ap?.mode ? fg(K.ap.mode === 1 ? "Access Point" : "Expander", K.ap.ssid) : e.wifiEnabled ? K.wifi ? K.wifi.up ? fg("Verbunden", K.wifi.ip) : "An, nicht verbunden" : "An" : "Aus"),
				i("bluetooth", "Bluetooth", "fa-mobile-alt", (t) => u ? "Aus, weil WLAN an ist" : t.enabled ? fg("An", dg(e.Config_BluetoothConfig_PairingModeSchema, t.mode)) : "Aus"),
				i("position", "Standort", "fa-map-marker-alt", (e) => fg(e.fixedPosition ? "Feste Position" : K.wifiLoc?.on ? "Über WLAN" : "Vom Handy")),
				i("power", "Energie", "fa-battery-three-quarters", (e) => fg(e.isPowerSaving ? "Stromsparmodus" : "Normal", o > 100 ? "lädt (USB)" : o >= 0 ? `Akku ${o} %${K.energy?.charging ? " (lädt)" : ""}` : K.energy ? "Kein Akku erkannt" : "")),
				i("display", "Anzeige", "fa-tv", (e) => e.use12hClock ? "12-Stunden-Uhr" : "24-Stunden-Uhr"),
				i("security", "Sicherheit", "fa-lock", (e) => e.publicKey?.length ? "Schlüssel vorhanden" : "Kein Schlüssel"),
				...K.mq ? [{
					id: "mqtt",
					titel: "MQTT",
					ic: "fa-cloud",
					wert: Wg(K),
					suche: [
						"Server",
						"Broker",
						"Senden",
						"Holen",
						"Uhrzeit"
					]
				}] : [],
				{
					id: "modules",
					titel: "Module",
					ic: "fa-puzzle-piece",
					wert: l.length ? l.join(", ") : "Keins aktiv",
					suche: $_(!1)
				}
			]
		},
		{
			titel: "Mesh und Alltag",
			zeilen: [
				{
					id: "messages",
					titel: "Nachrichten",
					ic: "fa-envelope",
					neu: K.unread,
					wert: K.unread ? `${K.unread} neu` : "Keine neuen"
				},
				{
					id: "nodes",
					titel: "Knoten",
					ic: "fa-users",
					wert: c ? `${c} ${c === 1 ? "anderer" : "andere"}` : "Noch keine anderen"
				},
				{
					id: "sos",
					titel: "SOS",
					ic: "fa-bell",
					wert: K.sos?.text,
					suche: ["Notfall", "Webhook"]
				}
			]
		},
		{
			titel: "Direkt schalten",
			zeilen: [K.led || !K.device ? {
				id: "sw:led",
				titel: "LED-Hinweise",
				ic: "fa-lightbulb",
				an: K.led?.on,
				setzen: async (e) => {
					let t = K.led;
					await U_(`led|${+!!e}|${t.mask}|${+!!t.beat}`) && (t.on = e);
				}
			} : null, K.wifiLoc || !K.device ? {
				id: "sw:ort",
				titel: "Position über WLAN bestimmen",
				ic: "fa-wifi",
				an: K.wifiLoc?.on,
				setzen: async (e) => {
					await U_("wifiloc|" + +!!e) && (K.wifiLoc.on = e);
				}
			} : null]
		},
		{
			titel: "Sichern und Wiederherstellen",
			zeilen: [{
				id: "a:sichern",
				titel: "Einstellungen sichern",
				ic: "fa-download",
				wert: "Als Datei speichern",
				suche: ["Backup"],
				aktion: F_
			}, {
				id: "a:laden",
				titel: "Sicherung einspielen",
				ic: "fa-upload",
				wert: "Aus einer Datei",
				suche: ["Backup"],
				aktion: e1
			}]
		},
		{
			titel: "Fortgeschritten",
			zeilen: [
				{
					id: "info",
					titel: "Geräte-Info und Protokoll",
					ic: "fa-file-alt",
					wert: n1(),
					suche: [
						"Firmware",
						"Knoten-Nr.",
						"Laufzeit"
					]
				},
				{
					id: "a:neustart",
					titel: "Neustart",
					ic: "fa-redo",
					wert: "Gerät startet neu",
					aktion: () => confirm("Gerät jetzt neu starten?") && K.device?.reboot(2)
				},
				{
					id: "a:werk",
					titel: "Werkseinstellungen",
					ic: "fa-exclamation-triangle",
					gefahr: !0,
					wert: "Setzt alle Einstellungen zurück",
					aktion: () => confirm("Alle Einstellungen auf Werkseinstellungen zurücksetzen?") && K.device?.factoryResetConfig()
				}
			]
		}
	];
}
var n1 = () => K.kira?.version ? "ThinkKira " + K.kira.version : K.metadata?.firmwareVersion ? "Meshtastic " + K.metadata.firmwareVersion : null;
function r1() {
	let e = K.nodes.get(K.myNodeNum), t = (e, t) => H("div", { class: "col-6 col-md-3" }, H("div", { class: "small text-muted" }, e), H("div", { class: "fw-bold" }, t));
	return H("div", { class: "row g-2 mb-3" }, t("Name", e?.user?.longName ?? "–"), t("Knoten-Nr.", K.myNodeNum ? "!" + K.myNodeNum.toString(16).padStart(8, "0") : "–"), t("Firmware", n1() ?? "–"), t("Andere Knoten", String([...K.nodes.keys()].filter((e) => e !== K.myNodeNum).length)));
}
var i1 = {
	device: [
		"buttonGpio",
		"buzzerGpio",
		"doubleTapAsButtonPress",
		"disableTripleClick",
		"ledHeartbeatDisabled",
		"buzzerMode"
	],
	position: [
		"fixedPosition",
		"rxGpio",
		"txGpio",
		"gpsEnGpio",
		"gpsUpdateInterval",
		"gpsMode"
	],
	power: [
		"adcMultiplierOverride",
		"deviceBatteryInaAddress",
		"powermonEnables",
		"sdsSecs",
		"waitBluetoothSecs",
		"lsSecs",
		"minWakeSecs"
	],
	network: ["ethEnabled"],
	display: [
		"units",
		"displaymode",
		"gpsFormat",
		"screenOnSecs",
		"autoScreenCarouselSecs",
		"flipScreen",
		"oled",
		"headingBold",
		"wakeOnTapOrMotion",
		"compassOrientation",
		"compassNorthTop",
		"bearingsViewRadar",
		"radarFavoritesOnly",
		"useLongNodeName",
		"enableMessageBubbles"
	],
	lora: [
		"paFanDisabled",
		"femLnaMode",
		"serialHalOnly"
	]
}, a1 = [
	"serial",
	"storeForward",
	"rangeTest",
	"audio",
	"remoteHardware",
	"detectionSensor",
	"paxcounter",
	"tak",
	"meshBeacon",
	"cannedMessage",
	"ambientLighting",
	"externalNotification",
	"neighborInfo"
], o1 = {
	mqtt: ["jsonEnabled"],
	externalNotification: [
		"output",
		"outputVibra",
		"outputBuzzer",
		"useI2sAsBuzzer",
		"alertMessageVibra",
		"alertBellVibra",
		"active",
		"usePwm",
		"alertMessage",
		"alertBell"
	],
	telemetry: [
		"powerMeasurementEnabled",
		"powerUpdateInterval",
		"powerScreenEnabled",
		"healthMeasurementEnabled",
		"healthUpdateInterval",
		"healthScreenEnabled",
		"environmentMeasurementEnabled",
		"environmentUpdateInterval",
		"environmentDisplayFahrenheit",
		"environmentScreenEnabled",
		"airQualityEnabled",
		"airQualityInterval",
		"airQualityScreenEnabled"
	]
}, s1 = {
	device: "Die Tasten stellst du im Designer ein. Der Buzzer-Modus unten ist die Ton-Einstellung (am Gerät: Seite Einstellungen → Töne). LEDs stellst du oben im Bereich „LEDs“ ein.",
	position: "Die Anschlüsse sind beim LoRa V4 Kit fest.",
	power: "Die Akku-Messung ist für das Gerät fest eingestellt. Tiefschlaf-Dauer wird nicht genutzt.",
	network: "Das LoRa V4 Kit hat keinen LAN-Anschluss.",
	display: "Die ThinkKira-Oberfläche nutzt hier Einheiten (Entfernung, Tempo, Höhe), 12-Stunden-Uhr und Anzeigemodus: nur „Invertiert“ wirkt (E-Ink hat keine Farben). Bildschirmschoner, Seiten und Licht stellst du am Gerät, im Designer oder unter „System“ ein.",
	lora: "Diese Funk-Bauteile hat das LoRa V4 Kit nicht.",
	modules: "Diese Module sind in ThinkKira nicht eingebaut. Schnellantworten haben einen eigenen Reiter. RGB-Licht hat das Gerät nicht.",
	mqtt: "JSON-Nachrichten kann die Firmware auf diesem Gerät nicht senden.",
	externalNotification: "Summer-Anschluss fest, keinen Vibrationsmotor. Die LED stellst du unter Gerät → „LEDs“ ein.",
	telemetry: "Strom-, Gesundheits- und Luftqualitätssensoren nutzt ThinkKira nicht. Der Umweltsensor wird immer in °C auf der Startseite gezeigt."
}, c1 = (e) => K.kira ? i1[e] ?? [] : [];
function l1(e, t) {
	return null;
}
async function u1(e) {
	if (e.longName = e.longName.trim(), e.shortName = e.shortName.trim(), !e.longName || !e.shortName) return Q("Bitte beide Namen eingeben.", !0);
	if (!await A_((t) => t.setOwner(e))) return;
	let t = K.nodes.get(K.myNodeNum);
	t && (t.user = pd(G.Mesh.UserSchema, e)), K.nameEntwurf = null, window.ThinkKiraHost?.nameGeaendert?.(e.longName), q();
}
function d1() {
	let e = K.nodes.get(K.myNodeNum), t = null;
	if (e?.user) {
		let n = K.nameEntwurf ?? pd(G.Mesh.UserSchema, e.user);
		t = U("Name", Lh(G.Mesh.UserSchema, n, {
			skip: [
				"id",
				"macaddr",
				"hwModel",
				"publicKey",
				"role"
			],
			onChange: () => K.nameEntwurf = n
		}), Y("Name speichern", () => u1(n), "primary", "fa-save"));
	}
	let n = K.config.device, r = n ? U("Geräte-Einstellungen", l1(c1("device"), s1.device), Lh(G.Config.Config_DeviceConfigSchema, n, { skip: c1("device") }), Y("Speichern", () => M_("device", n), "primary", "fa-save")) : null;
	return X(t, m1(), r);
}
var f1 = [
	{
		key: "hand",
		label: "Handgerät",
		icon: "fa-hand-holding",
		text: "Unterwegs: Bluetooth zum Handy, Anzeige an.",
		role: "CLIENT",
		wifi: !1
	},
	{
		key: "repeater",
		label: "Repeater / Basis",
		icon: "fa-tower-broadcast",
		text: "Fest aufgestellt (z. B. Solar): leitet alles weiter.",
		role: "ROUTER",
		wifi: !1
	},
	{
		key: "gateway",
		label: "Gateway zu Hause",
		icon: "fa-house-signal",
		text: "Mit WLAN zu Hause: Handy-App und Live-Seite über WLAN. WLAN-Name und Passwort unter „WLAN & Netzwerk“ eintragen.",
		role: "CLIENT",
		wifi: !0
	}
];
function p1() {
	let e = G.Config.Config_DeviceConfig_Role, t = K.config.device?.role, n = !!K.config.network?.wifiEnabled;
	return t === e.ROUTER || t === e.REPEATER || t === e.ROUTER_LATE ? "repeater" : n ? "gateway" : "hand";
}
function m1() {
	if (!K.kira || !K.config.device || !K.config.network) return null;
	let e = G.Config.Config_DeviceConfig_Role, t = p1();
	return U("Rolle", Z("Wähle, wofür das Gerät da ist. Danach startet es neu."), ...f1.map((n) => H("div", { class: "d-flex align-items-start gap-2 mb-2" }, H("button", {
		class: "btn btn-sm " + (t === n.key ? "btn-primary" : "btn-outline-primary") + " text-nowrap",
		style: "min-width:11rem",
		onclick: () => A_((t) => (K.config.device.role = e[n.role], K.config.network.wifiEnabled = n.wifi, t.setConfig(L(G.Config.ConfigSchema, { payloadVariant: {
			case: "device",
			value: K.config.device
		} })), t.setConfig(L(G.Config.ConfigSchema, { payloadVariant: {
			case: "network",
			value: K.config.network
		} }))))
	}, H("i", { class: "fas " + n.icon + " me-1" }), n.label, t === n.key ? H("i", { class: "fas fa-check ms-1" }) : null), H("small", { class: "text-muted" }, n.text))));
}
function h1(e) {
	let t = K.config[e];
	if (!t) return H("div", { class: "alert alert-warning" }, "Noch nicht vom Gerät geladen.");
	let n = G.Config.ConfigSchema.fields.find((t) => t.localName === e).message;
	if (e === "lora" && window.ThinkKiraHost) {
		let r = hg(n, c1(e)), i = H("div", { class: "tk-e-knoepfe" }, Y("Speichern", () => M_(e, t), "primary", "fa-save"), J_(gh[e], Y_(e, t)));
		return H("div", {}, ...r.map(([e, r], i) => U(e, i ? null : Z(K.kira ? "Für Deutschland: Region EU_868. Zwischen Meshtastic-Netz und Kira-Funk wechselst du unter „Kira-Funk“." : "Für Deutschland: Region EU_868."), Lh(n, t, { skip: r }))), i);
	}
	return X(U(gh[e] ?? e, e === "lora" ? Z(K.kira ? "Für Deutschland: Region EU_868. Zwischen Meshtastic-Netz und Kira-Funk wechselst du im Reiter „Kira-Funk“." : "Für Deutschland: Region EU_868.") : null, l1(c1(e), s1[e]), e === "network" ? Z("„Netze suchen“ lässt das Gerät die WLAN-Netze in der Nähe suchen (dauert ein paar Sekunden). Ist WLAN an, ist Bluetooth aus.") : null, e === "network" && K.wifi ? v1() : null, e === "network" ? g1() : null, e === "network" ? _1() : null, Lh(n, t, e === "network" ? {
		custom: { wifiSsid: K_ },
		skip: c1(e)
	} : { skip: c1(e) }), Y("Speichern", () => M_(e, t), "primary", "fa-save"), ["network", "security"].includes(e) ? null : J_(gh[e] ?? e, Y_(e, t))), e === "security" ? z_() : null);
}
function g1() {
	if (!K.kira) return null;
	!K.ap && !K.apAsked && (K.apAsked = !0, setTimeout(() => J("ap"), 0));
	let e = K.ap;
	if (!e) return H("div", { class: "small text-muted mb-3" }, "WLAN-Modus wird gelesen …");
	let t = [
		[
			0,
			"Normal",
			"Das Gerät verbindet sich nur mit dem eingestellten WLAN (oder WLAN ist aus)."
		],
		[
			1,
			"Access Point",
			"Das Gerät macht ein eigenes WLAN ohne Router. Handy oder PC verbinden sich damit, der Konfigurator geht dann per WLAN unter https://192.168.4.1. Bluetooth bleibt an, das eingestellte WLAN wird ausgeschaltet."
		],
		[
			2,
			"Expander",
			"Das Gerät hängt am eingestellten WLAN (unten) und gibt dessen Internet über ein eigenes WLAN weiter, z. B. für den Garten. Langsamer als ein echter Repeater (ESP32), für Handy und Messenger reicht es."
		]
	], n = K.apEntwurf, r = H("select", {
		id: "tk-apmode",
		class: "form-select form-select-sm"
	});
	t.forEach(([t, i]) => r.append(H("option", {
		value: String(t),
		selected: t === (n?.mode ?? e.mode) ? "" : null
	}, i)));
	let i = H("div", { class: "form-text mb-2" }), a = () => i.textContent = t[+r.value][2];
	r.addEventListener("change", a), a();
	let o = H("input", {
		type: "text",
		id: "tk-apssid",
		class: "form-control form-control-sm",
		maxlength: "32",
		value: n?.ssid ?? e.ssid
	}), s = H("input", {
		type: "password",
		id: "tk-appsk",
		class: "form-control form-control-sm",
		maxlength: "63",
		placeholder: "leer = unverändert (Vorgabe: thinkkira)"
	});
	n && (s.value = n.pw);
	for (let e of [
		r,
		o,
		s
	]) e.addEventListener("input", () => K.apEntwurf = {
		mode: +r.value,
		ssid: o.value,
		pw: s.value
	});
	return H("div", { class: "border rounded p-2 mb-3" }, H("div", { class: "small fw-bold mb-1" }, "WLAN-Modus"), H("div", { class: "small mb-2" }, `Jetzt: ${t[e.mode]?.[1] ?? "?"}` + (e.mode ? ` · ${e.ssid} · ${e.status}` : "")), H("div", { class: "mb-1" }, r), i, H("div", { class: "row g-2 mb-2" }, H("div", { class: "col-sm-6" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-apssid"
	}, "Name des eigenen WLANs"), o), H("div", { class: "col-sm-6" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-appsk"
	}, "Passwort"), s)), Y("WLAN-Modus speichern", async () => {
		let t = o.value.trim();
		if (!t || t.length > 32 || t.includes("|")) return Q("Bitte einen WLAN-Namen eingeben (höchstens 32 Zeichen, ohne |).", !0);
		if (s.value && (s.value.length < 8 || s.value.length > 63 || s.value.includes("|"))) return Q("Das Passwort muss 8 bis 63 Zeichen haben (ohne |).", !0);
		if (+r.value == 2 && !K.config.network?.wifiSsid) return Q("Für den Expander zuerst unten das WLAN eintragen und speichern.", !0);
		await U_(`ap|${r.value}|${t === e.ssid ? "" : t}|${s.value}`) && Q("Gespeichert. Das Gerät startet neu – danach bitte neu verbinden.");
	}, "primary", "fa-save"), Z("Bitte das Passwort ändern: Wer im eigenen WLAN ist, kann das Gerät einstellen. Am Gerät: Einstellungen → WLAN-Modus."));
}
function _1() {
	if (!K.kira || !x1("0.8.11")) return null;
	!K.wifiSaved && !K.wifiSavedAsked && (K.wifiSavedAsked = !0, setTimeout(() => J("wifil"), 0));
	let e = K.wifiSaved ?? [], t = K.wifiEdit, n = () => {
		let e = H("input", {
			type: "text",
			class: "form-control form-control-sm",
			maxlength: "32",
			value: t.ssid,
			placeholder: "Name (SSID)",
			"aria-label": "Name (SSID)"
		}), n = H("input", {
			type: "password",
			class: "form-control form-control-sm",
			maxlength: "63",
			value: t.psk,
			placeholder: t.i < 0 ? "Passwort (leer = offenes WLAN)" : "Passwort (leer = unverändert)",
			"aria-label": "Passwort"
		});
		return e.addEventListener("input", () => t.ssid = e.value), n.addEventListener("input", () => t.psk = n.value), H("div", { class: "border rounded p-2 mb-2" }, H("div", { class: "row g-2" }, H("div", { class: "col-sm-6" }, e), H("div", { class: "col-sm-6" }, n)), Y("Speichern", async () => {
			let e = t.ssid.trim();
			if (!e || e.length > 32 || e.includes("|")) return Q("Bitte einen WLAN-Namen eingeben (höchstens 32 Zeichen, ohne |).", !0);
			if (t.psk && (t.psk.length < 8 || t.psk.length > 63)) return Q("Das Passwort muss 8 bis 63 Zeichen haben.", !0);
			let n = +(t.i >= 0 && !t.psk);
			K.wifiEdit = null, K.wifiAktion = !0, await U_(`wifie|${t.i}|${n}|${e}|${t.psk}`) && Q("WLAN gespeichert.");
		}, "primary", "fa-save"), Y("Abbrechen", () => (K.wifiEdit = null, $()), "outline-secondary"));
	};
	return H("div", { class: "mb-3" }, H("div", { class: "small fw-bold mb-1" }, "Gemerkte WLANs"), Z("Jedes WLAN, mit dem sich das Gerät verbunden hat, wird gemerkt (bis zu 8). Findet es das eingestellte WLAN nicht, verbindet es sich automatisch mit einem gemerkten in der Nähe. Hier kannst du Namen und Passwörter ändern oder Netze vorab anlegen."), e.length ? H("ul", { class: "list-group list-group-flush small mb-2" }, ...e.map((e, r) => t && t.i === r ? n() : H("li", { class: "list-group-item d-flex justify-content-between align-items-center px-0 py-1" }, H("span", {}, H("i", { class: "fas fa-wifi me-2 text-muted" }), e), H("span", { class: "text-nowrap" }, H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary me-1",
		title: "Bearbeiten",
		onclick: () => (K.wifiEdit = {
			i: r,
			ssid: e,
			psk: ""
		}, $())
	}, H("i", { class: "fas fa-pen" })), H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-danger",
		title: "Vergessen",
		onclick: () => confirm(`WLAN „${e}“ vergessen?`) && (K.wifiAktion = !0, U_("wifid|" + r))
	}, H("i", { class: "fas fa-trash" })))))) : H("div", { class: "small text-muted mb-2" }, K.wifiSaved ? "Noch keine gemerkt." : "Wird geladen …"), t && t.i < 0 ? n() : e.length < 8 ? Y("WLAN hinzufügen", () => (K.wifiEdit = {
		i: -1,
		ssid: "",
		psk: ""
	}, $()), "outline-primary", "fa-plus") : null);
}
function v1() {
	let e = K.wifi;
	return e.on ? e.up ? H("div", { class: "small mb-2 d-flex flex-wrap align-items-center gap-2" }, `WLAN am Gerät: verbunden, Adresse ${e.ip}`, K.wlanHost === e.ip ? H("span", { class: "badge text-bg-success" }, "für „Per WLAN verbinden“ gemerkt") : H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary",
		onclick: () => {
			K.wlanHost = e.ip, localStorage.setItem("tk-wlan-host", e.ip), $();
		}
	}, "Adresse für „Per WLAN verbinden“ merken")) : H("div", { class: "small mb-2" }, "WLAN am Gerät: an, aber nicht verbunden") : H("div", { class: "small mb-2" }, "WLAN am Gerät: aus");
}
function y1() {
	let e = [];
	for (let t = 0; t < 8; t++) {
		let n = K.channels[t];
		n && e.push(U(`Kanal ${t}${t === 0 ? " (primär)" : ""}`, Lh(G.Channel.ChannelSchema, n, { skip: ["index"] }), Y(`Kanal ${t} speichern`, () => A_((e) => e.setChannel(K.channels[t] = n)), "primary", "fa-save")));
	}
	let t = J_("Alle Kanäle (Namen, Schlüssel, Einstellungen)", (e) => K.channels.forEach((t) => t && e.setChannel(t)));
	return H("div", {}, t ? H("div", { class: "mb-2" }, t) : null, X(...e));
}
function b1() {
	let e = [], t = K.kira ? [...a1, ...K.mq ? ["mqtt"] : []] : [], n = [];
	for (let r of G.ModuleConfig.ModuleConfigSchema.fields) {
		let i = K.moduleConfig[r.localName];
		if (!i) continue;
		if (t.includes(r.localName)) {
			n.push(r.localName);
			continue;
		}
		let a = K.kira ? o1[r.localName] ?? [] : [];
		e.push(U(gh[r.localName] ?? r.localName, l1(a.filter((e) => r.message.fields.some((t) => t.localName === e)), s1[r.localName]), ...zh(r.localName, i), Lh(r.message, i, { skip: a }), Y("Speichern", () => N_(r.localName, i), "primary", "fa-save"), J_(gh[r.localName] ?? r.localName, X_(r.localName, i))));
	}
	return H("div", {}, l1(n, s1.modules), X(...e));
}
function x1() {
	return !!K.kira;
}
function S1() {
	if (!x1("0.7.2")) return null;
	let e = K.bootLog, t = (e ?? []).map((e) => {
		let t = e.up === "-" ? "?" : C1(+e.up), n = [e.thread === "-" ? "" : "Ablauf: " + e.thread, e.crumb === "-" ? "" : "bei: " + e.crumb].filter(Boolean).join(", ");
		return H("li", {}, `${e.reason} nach ${t}` + (e.heap !== "-" && +e.heap ? ` · min. frei ${e.heap} KB` : "") + (n ? ` · ${n}` : "") + ` · ${e.version}`);
	});
	return H("details", { class: "small mt-2" }, H("summary", {}, "Neustart-Protokoll (für die Fehlersuche)"), e ? t.length ? H("ol", { class: "mb-1 ps-3" }, ...t) : H("div", { class: "text-muted" }, "Noch keine Einträge.") : H("div", { class: "text-muted" }, "Wird gelesen …"), H("button", {
		type: "button",
		class: "btn btn-sm btn-outline-secondary mt-1",
		onclick: () => J("bl")
	}, "Neu lesen"), H("div", { class: "form-text" }, "Neueste zuerst. „Ablauf“ zeigt, was im Gerät gerade lief, als es neu startete. Bei Problemen bitte diese Liste schicken."));
}
function C1(e) {
	return e < 3600 ? Math.round(e / 60) + " min" : e < 86400 ? (e / 3600).toFixed(1).replace(".", ",") + " h" : (e / 86400).toFixed(1).replace(".", ",") + " Tagen";
}
function w1() {
	let e = K.live;
	if (!e) {
		let e = K.kira && x1("0.8.6");
		return e && !(Date.now() - K.liveFrage < 5e3) && (K.liveFrage = Date.now(), setTimeout(() => J("live"), 0), setTimeout(q, 5500)), U("Live-Standort", Z(K.kira ? e ? "Wird gelesen …" : "Braucht ThinkKira 0.8.6 oder neuer." : "Gerät verbinden."));
	}
	let t = H("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-live-on"
	});
	t.checked = e.on;
	let n = H("input", {
		type: "url",
		id: "tk-live-url",
		class: "form-control form-control-sm",
		maxlength: "159",
		placeholder: "https://example.com/live",
		value: e.url
	}), r = H("input", {
		type: "text",
		id: "tk-live-name",
		class: "form-control form-control-sm",
		maxlength: "39",
		placeholder: K.nodes.get(K.myNodeNum)?.user?.longName || "Gerätename",
		value: e.name
	}), i = H("select", {
		id: "tk-live-every",
		class: "form-select form-select-sm"
	});
	for (let [e, t] of [
		[15, "15 s"],
		[30, "30 s"],
		[60, "1 min"],
		[120, "2 min"],
		[300, "5 min"],
		[600, "10 min"],
		[1800, "30 min"]
	]) i.append(H("option", { value: String(e) }, t));
	return i.value = String([
		15,
		30,
		60,
		120,
		300,
		600,
		1800
	].includes(e.every) ? e.every : 60), U("Live-Standort", Z("Das Gerät schickt seine Position regelmäßig per WLAN an diese Adresse. Unterwegs z. B. über einen Handy-Hotspot. Es bleibt auch nach einem Neustart an, bis du es ausschaltest. Ist WLAN an, ist Bluetooth aus."), H("div", { class: "form-check form-switch mb-2" }, t, H("label", {
		class: "form-check-label",
		for: "tk-live-on"
	}, "Live-Standort senden")), H("div", { class: "mb-2" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-live-url"
	}, "Webhook-Adresse"), n), H("div", { class: "mb-2" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-live-name"
	}, "Name auf der Karte (leer = Gerätename)"), r), H("div", { class: "mb-2" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-live-every"
	}, "Senden alle"), i), H("div", { class: "small text-muted mb-2" }, "Letzter Versuch: " + (e.status || "–")), Y("Live-Standort speichern", async () => {
		let e = n.value.trim(), a = e && !/^\w+:\/\//.test(e) ? "https://" + e : e;
		if (a && !/^https?:\/\/[^\s|]+$/.test(a)) return Q("Bitte eine gültige Adresse eingeben (beginnt mit https://).", !0);
		if (t.checked && !a) return Q("Bitte zuerst die Webhook-Adresse eingeben.", !0);
		let o = r.value.replace(/[|"\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 39);
		await U_(`live|${+!!t.checked}|${i.value}|${o}|${a}`) && Q("Live-Standort gespeichert.");
	}, "primary", "fa-save"));
}
var T1 = [
	[1, "Nachricht empfangen (1× kurz)"],
	[4, "SOS läuft (alle 2 s doppelt)"],
	[32, "Akku unter 15 % (alle 10 s kurz)"]
];
function E1() {
	let e = K.led;
	if (!e) return U("LED", Z(K.kira ? "Wird gelesen …" : "Gerät verbinden."));
	let t = async (e, t, n) => {
		await U_(`led|${+!!e}|${t}|${+!!n}`) && Q("Gespeichert.");
	}, n = (e, t, n, r, i = !1) => {
		let a = H("input", {
			type: "checkbox",
			class: "form-check-input",
			id: e,
			disabled: i ? "" : null
		});
		return a.checked = n, a.addEventListener("change", () => r(a.checked)), H("div", { class: "form-check form-switch mb-1" }, a, H("label", {
			class: "form-check-label",
			for: e
		}, t));
	};
	return U("LED", Z("Wann die weiße LED blinkt. Herzschlag: kurzes Blinken als Lebenszeichen."), n("tk-led-on", "LED-Hinweise an (Hauptschalter)", e.on, (n) => t(n, e.mask, e.beat)), ...T1.map(([r, i]) => n("tk-led-" + r, i, !!(e.mask & r), (n) => t(e.on, n ? e.mask | r : e.mask & ~r, e.beat), !e.on)), H("hr", { class: "my-2" }), n("tk-led-beat", "LED-Herzschlag", e.beat, (n) => t(e.on, e.mask, n)));
}
function D1() {
	let e = K.wifiLoc;
	if (!e) return U("WLAN-Ortung", Z(K.kira ? "Wird gelesen …" : "Gerät verbinden."));
	let t = H("input", {
		type: "checkbox",
		class: "form-check-input",
		id: "tk-wifiloc"
	});
	return t.checked = e.on, t.addEventListener("change", async () => {
		await U_("wifiloc|" + +!!t.checked) && Q("Gespeichert.");
	}), U("WLAN-Ortung", Z("Ist das Gerät mit WLAN verbunden, bestimmt es nach 5 Minuten ohne andere Position den Standort aus den WLANs in der Nähe (höchstens alle 10 Minuten, Genauigkeit etwa 20–200 m). Dafür gehen die Kennungen (MAC-Adressen) der WLANs in der Nähe an beacondb.net. Standard: aus."), H("div", { class: "form-check form-switch mb-2" }, t, H("label", {
		class: "form-check-label",
		for: "tk-wifiloc"
	}, "Position über WLAN bestimmen")), H("div", { class: "small text-muted mb-2" }, "Status: " + (e.status === "wartet auf GPS" ? "wartet" : e.status || "–")));
}
function O1() {
	let e = K.sosEntwurf ?? K.sos;
	if (!e) return U("SOS", Z(K.kira ? "Wird gelesen …" : "Gerät verbinden."));
	let t = (e, t, n, r, i, a) => {
		let o = H("input", {
			id: e,
			type: "number",
			class: "form-control form-control-sm",
			min: String(r),
			max: String(i),
			value: String(n)
		});
		return [H("div", { class: "col-4" }, H("label", {
			class: "form-label small mb-1",
			for: e
		}, `${t} (${a})`), o), o];
	}, [n, r] = t("tk-sos-d", "Countdown", e.delay, 0, 30, "s"), [i, a] = t("tk-sos-r", "Wiederholen alle", e.repeat, 30, 3600, "s"), [o, s] = t("tk-sos-c", "Kanal", e.channel, 0, 7, "0–7"), c = H("input", {
		id: "tk-sos-t",
		type: "text",
		class: "form-control form-control-sm",
		maxlength: "47",
		value: e.text
	});
	for (let e of [
		r,
		a,
		s,
		c
	]) e.addEventListener("input", () => K.sosEntwurf = {
		delay: r.value,
		repeat: a.value,
		channel: s.value,
		text: c.value
	});
	let l = K.sosX, u = l && (K.sosXDraft ??= {
		mode: l.mode,
		mesh: l.mesh,
		urls: [...l.urls]
	}), d = [];
	if (l) {
		let e = H("select", {
			id: "tk-sos-mode",
			class: "form-select form-select-sm"
		});
		if ([[0, K.kira?.mode === "kira" ? "ThinkKira-Netz (Kira-Funk)" : "Meshtastic-Netz (wie bisher)"], [2, "Eigene Einstellungen (Webhooks, Live-Standort)"]].forEach(([t, n]) => e.append(H("option", { value: String(t) }, n))), e.value = u.mode === 2 ? "2" : "0", e.addEventListener("change", () => {
			u.mode = +e.value, u.neu = !0, $();
		}), d.push(H("div", { class: "mb-2" }, H("label", {
			class: "form-label small mb-1",
			for: "tk-sos-mode"
		}, "SOS geht an"), e)), u.mode !== 2 && d.push(Z("SOS geht in das Funknetz, in dem das Gerät gerade ist (Meshtastic oder Kira-Funk). Es wird nicht gewechselt. Ist ein Live-Link eingetragen, geht der Live-Standort bei SOS an (alle 10 s, per WLAN) und danach zurück.")), u.mode === 2) {
			let e = H("input", {
				type: "checkbox",
				class: "form-check-input",
				id: "tk-sos-mesh"
			});
			e.checked = u.mesh, e.addEventListener("change", () => (u.mesh = e.checked, u.neu = !0)), d.push(Z("Bei SOS geht der Live-Standort automatisch an (alle 10 s) und nach „SOS beenden“ zurück in den alten Zustand. Die Webhooks bekommen alle 15 s die Position mit \"sos\": true (per WLAN)."), H("div", { class: "form-check form-switch mb-2" }, e, H("label", {
				class: "form-check-label",
				for: "tk-sos-mesh"
			}, "Zusätzlich ins Funknetz (Kanal oben)")), ...[
				0,
				1,
				2
			].map((e) => {
				let t = H("input", {
					type: "url",
					id: `tk-sos-u${e}`,
					class: "form-control form-control-sm",
					maxlength: "159",
					placeholder: "https://example.com/sos",
					value: u.urls[e]
				});
				return t.addEventListener("input", () => (u.urls[e] = t.value.trim(), u.neu = !0)), H("div", { class: "mb-2" }, H("label", {
					class: "form-label small mb-1",
					for: t.id
				}, `Webhook ${e + 1}`), t);
			}));
		}
	}
	return U("SOS", Z("Zweittaste 3 s halten startet den Countdown (jede Taste bricht ab). Dann geht der Text mit deiner Position an alle im Kanal, wiederholt bis zum Abbruch."), ...d, H("div", { class: "row g-2 mb-2" }, n, i, o), H("div", { class: "mb-2" }, H("label", {
		class: "form-label small mb-1",
		for: "tk-sos-t"
	}, "Text vor der Position"), c), Y("SOS speichern", async () => {
		let e = c.value.replace(/[|\n]/g, " ").trim();
		if (!e) return Q("Bitte einen Text eingeben.", !0);
		if (u && u.urls.some((e) => e && !/^https?:\/\/[^\s|]+$/.test(e))) return Q("Bitte gültige Webhook-Adressen eingeben (beginnen mit https://).", !0);
		let t = [`sos|${+r.value}|${+a.value}|${+s.value}|${e}`];
		if (u) {
			t.push(`sosx|${u.mode}|${+!!u.mesh}`);
			for (let e = 0; e < 3; e++) u.urls[e] !== l.urls[e] && t.push(`sosu|${e + 1}|${u.urls[e]}`);
		}
		if (r.value === "" || +r.value < 0 || +r.value > 30 || +a.value < 30 || +a.value > 3600 || s.value === "" || +s.value < 0 || +s.value > 7) return Q("Countdown 0–30 s, Wiederholen 30–3600 s, Kanal 0–7.", !0);
		for (let e of t) if (!await U_(e)) return;
		K.sos = {
			delay: +r.value,
			repeat: +a.value,
			channel: +s.value,
			text: e
		}, u && (K.sosX = {
			mode: u.mode,
			mesh: u.mesh,
			urls: [...u.urls]
		}), K.sosEntwurf = K.sosXDraft = null, K.page === "sos" && $(), Q("SOS-Einstellungen gespeichert.");
	}, "primary", "fa-save"));
}
function k1() {
	if (K.battNote === void 0) return K.kira && !x1("0.8.19") ? Z("Akku-Hinweis: braucht ThinkKira 0.8.19 oder neuer.") : null;
	let e = H("select", {
		id: "tk-akku-hinweis",
		class: "form-select form-select-sm"
	});
	for (let [t, n] of [
		[1, "bei 80 %"],
		[2, "bei 90 %"],
		[3, "wenn der Akku voll ist"],
		[0, "aus"]
	]) e.append(H("option", { value: String(t) }, n));
	return e.value = String(K.battNote), e.addEventListener("change", async () => {
		await U_("battnote|" + e.value) && Q("Gespeichert.");
	}), H("div", {}, H("hr", { class: "my-2" }), H("label", {
		class: "form-label small mb-1",
		for: e.id
	}, "Beim Laden „bitte abstecken“ zeigen"), e, Z("Das Gerät kann das Laden nicht selbst stoppen, es sagt nur Bescheid. Automatisch geht es mit einer schaltbaren Steckdose und der „Ladestation“ in Home Assistant."));
}
function A1() {
	let e = K.kira, t;
	if (!e) t = U("Funkmodus", H("div", { class: "alert alert-warning mb-0" }, "Keine Antwort vom ThinkKira-Modul. Bitte die neueste ThinkKira-Firmware über den Loader aufspielen."));
	else {
		let n = H("select", {
			id: "tk-mode",
			class: "form-select form-select-sm",
			onchange: () => K.modusEntwurf = n.value
		});
		n.append(H("option", { value: "meshtastic" }, "Meshtastic (Standard, kompatibel mit allen Meshtastic-Geräten)")), n.append(H("option", { value: "kira" }, "Kira-Funk (eigenes Netz, nur ThinkKira-Geräte)")), n.value = K.modusEntwurf ?? e.mode, t = U("Funkmodus", H("div", { class: "mb-2" }, H("label", {
			class: "form-label small mb-1",
			for: "tk-mode"
		}, "Modus"), n), Z("Kira-Funk nutzt ein eigenes Sync-Word: Die Geräte hören nur noch andere ThinkKira-Geräte im Kira-Funk, nicht mehr das Meshtastic-Netz. Kanäle und Verschlüsselung bleiben gleich. Beim Wechsel startet das Gerät neu."), Y("Modus speichern", async () => {
			if (n.value === e.mode) return Q("Der Modus ist schon eingestellt.");
			await U_("mode|" + n.value) && Q("Gespeichert. Das Gerät startet neu – danach bitte neu verbinden.");
		}, "primary", "fa-save"));
	}
	let n = U("ThinkKira", H("div", { class: "small mb-1" }, e ? "Version " + e.version : "ThinkKira antwortet nicht."), K.boot ? H("div", { class: "small text-muted" }, `Läuft seit ${C1(K.boot.up)} · letzter Neustart: ${K.boot.reason} · frei ${K.boot.heap} KB` + (K.boot.full === void 0 ? "" : ` · Bildwechsel seit Start: ${K.boot.full} voll (Blinken), ${K.boot.fast} schnell`)) : null, S1()), r = K.kiraStats, i = [];
	if (r?.counters) {
		let e = r.counters, t = (e, t) => H("div", { class: "col-6 col-md-4" }, H("div", { class: "small text-muted" }, e), H("div", { class: "fw-bold" }, String(t)));
		i.push(H("div", { class: "row g-2 mb-3" }, t("Empfangen", e.rxGood), t("Empfangsfehler", e.rxBad), t("Gesendet", e.tx), t("Weitergeleitet", e.relay), t("Pings", e.pings), t("Antworten", e.pongs)));
	}
	r?.heard?.length && (i.push(H("div", { class: "fw-bold small mb-1" }, "Zuletzt gehört")), i.push(j1([
		"Knoten",
		"RSSI",
		"SNR",
		"vor"
	], r.heard.map((e) => [
		W_(e.from),
		e.rssi + " dBm",
		e.snr.toFixed(1) + " dB",
		e.ago + " s"
	])))), r || i.push(Z("Noch keine Werte geladen."));
	let a = U("Funk-Statistik", ...i, Y("Aktualisieren", () => J("stats"), "outline-secondary", "fa-sync")), o = [Z("Sendet einen Ping an alle direkt erreichbaren ThinkKira-Geräte (ohne Weiterleitung). Jede Antwort zeigt, wie gut beide Seiten sich hören.")];
	r?.range?.length && o.push(j1([
		"#",
		"Gerät",
		"dort gehört",
		"hier gehört"
	], r.range.map((e) => [
		String(e.seq),
		W_(e.from),
		e.rssiThem + " dBm / " + e.snrThem.toFixed(1) + " dB",
		e.rssiUs + " dBm / " + e.snrUs.toFixed(1) + " dB"
	])));
	let s = U("Reichweitentest", ...o, Y("Ping senden", async () => {
		await J("ping") && Q("Ping gesendet. Antworten erscheinen hier.");
	}, "primary", "fa-satellite-dish"));
	K.device && e && !r && !K.kiraStatsAsked && (K.kiraStatsAsked = !0, setTimeout(() => J("stats"), 0));
	let c = K.energy, l = U("Akku", c && c.battery >= 0 ? H("div", { class: "small mb-2" }, `Akku ${c.battery} %${c.charging ? " (lädt)" : ""}`) : Z(e ? "Kein Akku erkannt." : "Gerät verbinden."), c && c.rate > 0 ? H("div", { class: "small mb-2" }, `Verbrauch ${(c.rate / 10).toFixed(1).replace(".", ",")} %/h – noch ca. ${Math.round(c.battery * 10 / c.rate)} h`) : null, Z("Sparen (Schlafmodus zwischen Funk und Tastendruck) stellst du am Gerät unter Einstellungen → Energie oder unten mit „Stromsparmodus“ ein."), k1());
	return {
		modeBox: t,
		statBox: a,
		rangeBox: s,
		energyBox: l,
		bootBox: n
	};
}
function j1(e, t) {
	return H("div", { class: "table-responsive" }, H("table", { class: "table table-sm table-striped mb-2" }, H("thead", {}, H("tr", {}, ...e.map((e) => H("th", {}, e)))), H("tbody", {}, ...t.map((e) => H("tr", {}, ...e.map((e) => H("td", {}, e)))))));
}
function M1() {
	let e = A1().bootBox, t = H("input", {
		type: "file",
		class: "form-control form-control-sm",
		accept: "application/json,.json"
	});
	return t.addEventListener("change", () => I_(t.files[0])), X(U("Sicherung", Z("Alle Einstellungen, Kanäle und den Namen als Datei sichern oder zurückspielen."), Y("Alle Einstellungen sichern", F_, "primary", "fa-download"), H("div", { class: "mt-3" }, H("label", { class: "form-label small mb-1" }, "Sicherung wiederherstellen"), t)), U("Gerät", Y("Neustart", () => K.device?.reboot(2), "outline-secondary", "fa-redo"), Y("Werkseinstellungen", () => {
		confirm("Alle Einstellungen auf Werkseinstellungen zurücksetzen?") && K.device?.factoryResetConfig();
	}, "outline-danger", "fa-exclamation-triangle")), e);
}
var N1 = (e) => "!" + (e >>> 0).toString(16).padStart(8, "0");
function P1(e) {
	if (e === K.myNodeNum) return "Ich";
	let t = K.nodes.get(e)?.user;
	return t?.longName || t?.shortName || N1(e);
}
var F1 = (e) => {
	if (!e) return "–";
	let t = Date.now() / 1e3 - e;
	return t < 90 ? "gerade eben" : t < 5400 ? `vor ${Math.round(t / 60)} min` : t < 172800 ? `vor ${Math.round(t / 3600)} h` : `vor ${Math.round(t / 86400)} Tagen`;
};
function I1(e, t) {
	if (!e?.latitudeI || !t?.latitudeI) return null;
	let n = Math.PI / 180, r = e.latitudeI * 1e-7, i = t.latitudeI * 1e-7, a = Math.sin((i - r) * n / 2) ** 2 + Math.cos(r * n) * Math.cos(i * n) * Math.sin((t.longitudeI - e.longitudeI) * 1e-7 * n / 2) ** 2;
	return 12742 * Math.asin(Math.sqrt(a));
}
var L1 = (e) => e === null ? "–" : e < 1 ? Math.round(e * 1e3) + " m" : e.toFixed(+(e < 10)).replace(".", ",") + " km";
function R1() {
	K.unread && (K.unread = 0, q());
	let e = K.channels.filter((e) => e && e.role !== 0), t = [...K.nodes.values()].filter((e) => e.num !== K.myNodeNum).sort((e, t) => (t.lastHeard ?? 0) - (e.lastHeard ?? 0)), n = H("select", {
		class: "form-select form-select-sm",
		"aria-label": "Empfänger",
		onchange: (e) => (K.msgTo = e.target.value, $())
	});
	n.append(H("optgroup", { label: "An alle im Kanal" }, ...e.map((e) => H("option", { value: "ch:" + e.index }, `Kanal ${e.index}: ${e.settings?.name || (e.index === 0 ? "Standard" : "ohne Namen")}`)))), t.length && n.append(H("optgroup", { label: "Direkt an" }, ...t.map((e) => H("option", { value: "dm:" + e.num }, P1(e.num))))), [...n.querySelectorAll("option")].some((e) => e.value === K.msgTo) || (K.msgTo = "ch:0"), n.value = K.msgTo;
	let [r, i] = K.msgTo.split(":"), a = K.messages.filter((e) => r === "ch" ? e.to === 0xffffffff && e.channel === +i : e.from === +i && e.to === K.myNodeNum || e.mine && e.to === +i), o = document.activeElement?.classList?.contains("tk-msg-input"), s = H("input", {
		type: "text",
		class: "form-control tk-msg-input",
		maxlength: "200",
		placeholder: "Nachricht …",
		"aria-label": "Nachricht",
		value: K.msgDraft ?? ""
	});
	s.addEventListener("input", () => K.msgDraft = s.value), o && setTimeout(() => s.focus(), 0);
	let c = async () => {
		let e = s.value.trim();
		if (e) try {
			let t = r === "ch" ? "broadcast" : +i, n = r === "ch" ? +i : 0;
			K.messages.push({
				from: K.myNodeNum,
				to: r === "ch" ? 0xffffffff : +i,
				channel: n,
				text: e,
				time: Date.now(),
				mine: !0
			}), s.value = K.msgDraft = "", $(), await K.device.sendText(e, t, !0, n);
		} catch (e) {
			Q("Nicht gesendet: " + Uh(e), !0);
		}
	};
	s.addEventListener("keydown", (e) => e.key === "Enter" && c());
	let l = H("div", {
		class: "border rounded p-2 mb-2 tk-chat",
		style: "height:50vh;min-height:240px;overflow:auto"
	}, ...a.length ? a.map((e) => H("div", { class: "d-flex mb-2 " + (e.mine ? "justify-content-end" : "") }, H("div", {
		class: "px-2 py-1 rounded " + (e.mine ? "text-bg-primary" : "bg-body-secondary"),
		style: "max-width:80%"
	}, H("div", { class: "small opacity-75" }, (e.mine ? "Ich" : P1(e.from)) + " · " + new Date(e.time).toLocaleTimeString("de-DE", {
		hour: "2-digit",
		minute: "2-digit"
	})), H("div", { style: "white-space:pre-wrap;word-break:break-word" }, e.text)))) : [H("div", { class: "text-muted small" }, "Noch keine Nachrichten in diesem Gespräch.")]);
	return setTimeout(() => l.scrollTop = l.scrollHeight, 0), H("div", {}, H("div", { class: "mb-2" }, n), l, H("div", { class: "input-group" }, s, H("button", {
		type: "button",
		class: "btn btn-primary",
		onclick: c
	}, q_("fa-paper-plane"), "Senden")), Z("Hier erscheinen Nachrichten, die ankommen, solange die Seite verbunden ist. Ältere stehen am Gerät unter Nachrichten."));
}
function z1() {
	let e = K.nodes.get(K.myNodeNum), t = [...K.nodes.values()].filter((e) => e.num !== K.myNodeNum).sort((e, t) => (t.lastHeard ?? 0) - (e.lastHeard ?? 0));
	return t.length ? H("div", {}, j1([
		"Knoten",
		"Zuletzt gehört",
		"Akku",
		"Abstand",
		"Signal",
		"Weg",
		""
	], t.map((t) => {
		let n = t.deviceMetrics?.batteryLevel;
		return [
			H("div", {}, H("div", { class: "fw-bold" }, P1(t.num)), H("div", { class: "small text-muted" }, (t.user?.shortName ? t.user.shortName + " · " : "") + N1(t.num))),
			F1(t.lastHeard),
			n ? n > 100 ? "Netzteil" : n + " %" : "–",
			L1(I1(e?.position, t.position)),
			t.snr ? t.snr.toFixed(1) + " dB" : "–",
			t.hopsAway === void 0 ? "–" : t.hopsAway === 0 ? "direkt" : t.hopsAway + " Sprünge",
			H("button", {
				type: "button",
				class: "btn btn-sm btn-outline-primary",
				title: "Nachricht schreiben",
				onclick: () => {
					K.msgTo = "dm:" + t.num, K.page = "messages", $();
				}
			}, H("i", { class: "fas fa-envelope" }))
		];
	})), Z("Abstand nur, wenn beide ihre Position senden.")) : H("p", { class: "text-muted" }, "Das Gerät kennt noch keine anderen Knoten.");
}
function B1() {
	let e = K.page;
	if (e === "device") return d1();
	if (e === "info") return H("div", {}, r1(), X(A1().bootBox));
	if (e === "messages") return R1();
	if (e === "nodes") return z1();
	if (e === "channels") return y1();
	if (e === "mqtt") return Kg({
		state: K,
		weg: "wlan",
		btn: Y,
		grid: X,
		toast: Q,
		withEdit: A_,
		kiraSend: J,
		kiraSpeichern: U_
	});
	if (e === "cfg:power") return H("div", {}, X(A1().energyBox), h1("power"));
	if (e === "cfg:position") return H("div", {}, h1("position"), X(__({
		state: K,
		toast: Q,
		renderSoon: q
	}), w1(), D1()));
	if (e === "cfg:device") return H("div", {}, X(E1()), h1("device"));
	if (e.startsWith("cfg:")) return h1(e.slice(4));
	if (e === "modules") return b1();
	if (e === "kira") {
		let e = A1();
		return H("div", {}, X(e.modeBox, e.statBox), X(e.rangeBox));
	}
	return e === "sos" ? X(O1()) : M1();
}
var Q = (e, t = !1) => lg(e, t);
function V1() {
	let e = "https://" + K.wlanHost;
	return H("div", { class: "alert alert-info" }, H("div", { class: "fw-bold mb-1" }, "So klappt die Verbindung per WLAN:"), H("ol", { class: "mb-0" }, H("li", {}, "Gerät und Computer sind im selben WLAN. WLAN ist am Gerät eingeschaltet (Konfigurator → Einstellungen → WLAN). Bluetooth ist dann aus."), H("li", {}, "Die Adresse steht auf dem Gerät unter Menü → WLAN & Web."), H("li", {}, "„Per WLAN verbinden“ drücken. Fragt der Browser nach Zugriff auf „Geräte im lokalen Netzwerk“: Zulassen. Das gilt dauerhaft für diese Seite."), H("li", {}, "Wurde es abgelehnt: Schloss-Symbol links neben der Adresszeile → „Lokales Netzwerk“ → Zulassen, Seite neu laden."), H("li", {}, "Nur falls es so nicht klappt (älterer Browser): einmal ", H("a", {
		href: e,
		target: "_blank",
		rel: "noopener"
	}, e + " öffnen"), " und die Zertifikats-Warnung bestätigen (Erweitert → Weiter zu …).")));
}
function $(e = !1) {
	if (!y_) return;
	b_.an(y_);
	let t = b_.tippt && document.activeElement.tagName === "SELECT", n = e && !!K.device && (K.page === "messages" ? t : b_.geaendert || b_.tippt);
	if (n ? b_.geaendert || setTimeout(q, 500) : b_.frei(), n && !window.ThinkKiraHost) return;
	let r = !!K.device, i = "serial" in navigator, a = "bluetooth" in navigator, o = [ag({
		connected: r,
		busy: !1,
		status: K.status === "verbunden" ? "verbunden" + (K.transportKind ? " per " + K.transportKind : "") : K.status,
		version: K.kira?.version,
		host: K.wlanHost,
		onHost: (e) => K.wlanHost = e,
		connect: (e) => C_(e),
		disconnect: D_,
		onError: (e) => Q(e, !0)
	})];
	!r && K.wlanHelp && o.push(V1()), !i && !a && o.push(H("div", { class: "alert alert-warning" }, "Dein Browser kann nicht auf USB oder Bluetooth zugreifen. Bitte Chrome oder Edge am Computer verwenden."));
	let s = (e) => {
		K.page = e, $();
	};
	if (window.ThinkKiraHost) return Pg(y_, {
		oben: o.filter(Boolean),
		aus: !r,
		gruppen: t1(),
		seite: K.page,
		go: s,
		content: B1,
		still: n,
		leise: q,
		rerender: $,
		tr: d
	});
	if (!r) o.push(H("p", { class: "text-muted" }, "Gerät per USB-Kabel, Bluetooth oder WLAN verbinden. Danach lassen sich alle Einstellungen ändern. Für WLAN muss das Gerät im selben Netz sein; seine Adresse steht auf dem Gerät unter Menü → WLAN & Web."));
	else {
		o.push(r1());
		let e = H("select", {
			class: "form-select mb-3 d-md-none",
			"aria-label": "Bereich wählen",
			onchange: (e) => s(e.target.value)
		});
		for (let t of Z_.filter((e) => !e.wenn || e.wenn())) e.append(H("option", {
			value: t.id,
			selected: K.page === t.id ? "" : null
		}, t.title + (t.id === "messages" && K.unread ? ` (${K.unread} neu)` : "")));
		let t = H("ul", { class: "nav nav-pills flex-wrap gap-1 mb-3 d-none d-md-flex" });
		for (let e of Z_.filter((e) => !e.wenn || e.wenn())) t.append(H("li", { class: "nav-item" }, H("button", {
			type: "button",
			class: "nav-link py-1 px-2" + (K.page === e.id ? " active" : ""),
			onclick: () => {
				K.page = e.id, $();
			}
		}, q_(e.ic), e.title, e.id === "messages" && K.unread && K.page !== "messages" ? H("span", { class: "badge text-bg-danger ms-1" }, String(K.unread)) : null)));
		o.push(e, t, B1());
	}
	y_.replaceChildren(...o.filter(Boolean));
}
function H1(e = "#tk-config") {
	y_ = typeof e == "string" ? document.querySelector(e) : e, y_ && $();
}
typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => H1()) : H1());
export { H1 as mount };
