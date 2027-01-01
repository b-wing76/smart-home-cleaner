# Installation and usage / Installation und Bedienung

**Smart Home Cleaner for Alexa - 1.5.0**

Legal, provider contact, third-party licences and data handling / Rechtliches, Anbieter, Drittlizenzen und Datenschutz: [LEGAL.md](LEGAL.md) | [NOTICE.md](NOTICE.md) | [PRIVACY.md](PRIVACY.md).

[English](#english) | [Deutsch](#deutsch)

## English

### Requirements

An up-to-date Chromium-based Chrome or Edge browser that allows developer-mode extensions, an authorized Amazon account, and an internet connection to Amazon. No Python, Node.js or administrator privileges are required for normal use. Node.js is only needed to run the simulated developer tests.

### First installation
1. Download the project ZIP or versioned release ZIP if available, then **extract the complete ZIP**.
2. Open Chrome or Edge. On Windows, you may double-click the supplied `Setup_Chrome.bat` or `Setup_Edge.bat`; they only open the extensions page and folder.
3. Manually go to `chrome://extensions/` or `edge://extensions/`.
4. Enable Developer mode, select **Load unpacked**, then choose the extracted `extension` folder. This is the folder with `manifest.json`, not the containing project folder or archive.
5. Find **Smart Home Cleaner for Alexa** from the extension icon and optionally pin it.
6. Confirm that the dashboard header says version **1.5**.

### Cleanup
- Choose the region, click **Open Amazon** and sign in only on the Amazon website if required. The Amazon tab might display JSON; leave it open.
- In Cleaner click **Load devices**. Start with **Unreachable** or use **All devices** to find entries with other reported statuses.
- Select your intended devices via checkboxes or a visible-device selection button. Use filters to avoid selecting other devices. Names and status are not proof that a device is safe to remove. Entries with invalid/ambiguous IDs, recognizable Amazon hardware or scenes are protected.
- Optionally choose **Export inventory**. Exports are for reference and do not provide automatic restoration.
- Click **Review & remove selection**, review every entry, type **DELETE** and confirm. Lowercase `delete` is also accepted; no locale-specific characters are required.
- The extension rechecks device data, removes only selected and eligible entries, then reloads the device list. Inspect **Removal log**. "No longer listed" means an entry was absent from the follow-up list, not a guarantee of permanent removal. Refresh the Alexa app afterwards.

### Troubleshooting

| Problem | What to check |
|---|---|
| No Amazon tab | Click Open Amazon and authenticate in the same browser profile. |
| No devices | Check the selected region and the filter (All devices). If needed try Europe (Layla). |
| Can't select a device | Read the Note column; protected, ambiguous or missing IDs remain blocked. |
| Device returns | Its original skill or integration may still announce it. Change the integration's configuration as appropriate. |
| API/HTTP error | Check sign-in, region and network. Amazon may have changed its undocumented interface. Stop rather than repeatedly retrying. |
| Update | Close the old dashboard, replace the files in the same folder, click Reload on the browser extensions page and open Cleaner again. |

### Optional support and uninstall
The PayPal support buttons for 3, 5 and 10 EUR or another amount are visible at all times and payment is never required. A dismissible thank-you message may also appear after fully verified cleanup. The chosen link opens PayPal only when clicked; the payer confirms the payment there.

To uninstall, remove the extension in the browser's extensions manager. If desired, remove the extracted project folder and your locally downloaded JSON exports. Removing the extension does not restore deleted Alexa entries.

## Deutsch

### Voraussetzungen

Ein aktueller Chrome- oder Edge-Browser, der Erweiterungen im Entwicklermodus zulaesst, ein eigenes berechtigtes Amazon-Konto und eine Internetverbindung zu Amazon. Python, Node.js und Administratorrechte sind fuer die Nutzung nicht erforderlich. Node.js ist nur fuer die simulierten Entwicklertests erforderlich.

### Erstinstallation
1. Projekt-ZIP oder vorhandenes Release-ZIP herunterladen und **vollstaendig entpacken**.
2. Chrome oder Edge oeffnen. Unter Windows kann optional `Setup_Chrome.bat` oder `Setup_Edge.bat` gestartet werden; die Batchdatei oeffnet nur die Erweiterungsverwaltung und den Ordner.
3. `chrome://extensions/` oder `edge://extensions/` in die Adresszeile eingeben.
4. Entwicklermodus aktivieren, **Entpackte Erweiterung laden** / **Entpackt laden** anklicken. Den Ordner `extension` mit der Datei `manifest.json` auswaehlen, nicht die ZIP oder den uebergeordneten Projektordner.
5. **Smart Home Cleaner for Alexa** im Erweiterungsmenue starten und bei Bedarf anheften.
6. Im Kopfbereich des Cleaners muss Version **1.5** stehen.

### Bedienung
- Passende Region waehlen, **Amazon oeffnen** anklicken und bei Bedarf direkt auf der Amazon-Seite anmelden. Eine JSON-Liste ist normal. Amazon-Tab offen lassen.
- Im Cleaner **Geraete laden** anklicken. Der Standardfilter zeigt Nicht erreichbare; unter **Alle Geraete** sind auch andere Status sichtbar.
- Gewuenschte Eintraege einzeln oder gesammelt markieren. Die Filter nutzen, um versehentliche Auswahl zu vermeiden. Gleiche Namen und Status sind allein kein sicherer Hinweis. Eintraege ohne eindeutige gueltige ID, erkennbare Amazon-Geraete und Szenen bleiben geschuetzt.
- Optional das Inventar exportieren. Der JSON-Export ist eine Referenz, kein automatisch wiederherstellbares Backup.
- **Auswahl pruefen & entfernen** anklicken, Vorschau kontrollieren, **DELETE** eingeben und bestaetigen. Kleingeschriebenes `delete` funktioniert ebenfalls.
- Der Cleaner prueft die Auswahl erneut, entfernt nur markierte, zulaessige Eintraege und laedt danach die Liste erneut. **Loeschprotokoll** ansehen. "Nicht mehr gelistet" bedeutet, dass der Eintrag bei der Kontrolle fehlt; eine dauerhafte Entfernung ist nicht garantiert. Alexa-App danach aktualisieren.

### Fehlerbehebung

| Problem | Loesung |
|---|---|
| Kein Amazon-Tab | Amazon oeffnen und im selben Browserprofil anmelden. |
| Keine Geraete | Region und Filter (Alle Geraete) pruefen. Alternativ Europa (Layla) testen. |
| Geraet nicht auswaehlbar | Hinweisspalte pruefen. Geschuetzte Eintraege und fehlende/mehrdeutige IDs bleiben gesperrt. |
| Geraet taucht wieder auf | Die urspruengliche Smart-Home-Integration kann das Geraet erneut melden. Gegebenenfalls deren Konfiguration korrigieren. |
| API- oder HTTP-Fehler | Anmeldung, Region und Netzwerk pruefen. Amazon kann die Schnittstelle aendern. Nicht unkontrolliert erneut loeschen. |
| Update | Alten Cleaner-Tab schliessen, Dateien im selben Ordner ersetzen, in der Erweiterungsverwaltung Neu laden waehlen, danach erneut starten. |

### Freiwillige Unterstuetzung / Deinstallation

Die PayPal-Buttons fuer 3, 5 und 10 EUR oder einen eigenen Betrag sind jederzeit sichtbar. Die Nutzung bleibt kostenlos. Nach vollstaendig verifizierter Bereinigung kann zusaetzlich ein ausblendbarer Dankeshinweis erscheinen. PayPal wird nur nach eigenem Klick geoeffnet; die Zahlung wird dort selbst bestaetigt.

Zur Deinstallation die Erweiterung in der Erweiterungsverwaltung entfernen. Den Projektordner und selbst heruntergeladene JSON-Dateien bei Bedarf ebenfalls entfernen. Eine Deinstallation stellt bereits entfernte Alexa-Geraete nicht wieder her.

### Wichtiger Hinweis

Nur mit dem eigenen berechtigten Konto nutzen. Nicht von Amazon unterstuetzte Schnittstelle, die sich aendern kann. Die Entfernung kann Gruppen und Routinen beeinflussen. Sie kann durch dieses Tool nicht rueckgaengig gemacht werden.
