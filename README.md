# Smart Home Cleaner for Alexa

![Smart Home Cleaner icon](extension/icons/icon128.png)

**Version 1.5.0 - Free, independent browser extension for reviewing and bulk-removing selected Alexa smart-home devices.**

[**Download Version 1.5 / Version 1.5 herunterladen (ZIP)**](downloads/Alexa-Device-Cleaner-1.5.zip?raw=true)

Please use version 1.5; older archives do not include the updated legal and licence notices. / Bitte Version 1.5 verwenden; aeltere Pakete enthalten die neuen Rechts- und Lizenzhinweise noch nicht.

[English installation and usage](#english) | [Deutsch: Installation und Bedienung](#deutsch) | [Support via PayPal](https://paypal.me/bjoernfluegel)

> Unofficial tool, not affiliated with or supported by Amazon. It uses undocumented Amazon interfaces and may stop working if Amazon changes them. Removing devices is irreversible through this tool and may affect groups/routines. Use only with your own authorized account.

## English

### Features
- Search, reachability filters and duplicate-name hints.
- Select devices individually or in batches, with a review and explicit `DELETE` confirmation.
- Fresh preflight check, protected entries and post-removal verification.
- Inventory and removal log exports for reference.
- Demo mode, English/German interfaces, included help page.
- Free, no subscription, no telemetry or developer backend. Voluntary PayPal support.

### Install (Chrome / Edge)

1. Download the project ZIP from GitHub using **Code > Download ZIP**, or use the versioned download if a release is available.
2. Extract the entire ZIP into a permanent folder.
3. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge. Windows users can optionally run the corresponding `Setup_*.bat`.
4. Enable **Developer mode**, click **Load unpacked** and select the **extension** folder containing `manifest.json`.
5. Launch Smart Home Cleaner for Alexa from the extensions menu. You can pin the extension.

### Use
1. Select the correct Amazon region. Click **Open Amazon** and sign in on the Amazon page if necessary.
2. Leave the Amazon tab open and click **Load devices** in Cleaner.
3. Filter and select unwanted entries. Choose **All devices** if needed; protected entries cannot be selected.
4. Click **Review & remove selection**, check every device, type `DELETE` and confirm only if you are sure.
5. Read the removal log and refresh the Alexa mobile app. Absence from the verification list does not guarantee permanent removal if a source integration can announce the device again.

**Detailed installation guide, update instructions and troubleshooting:** [INSTALLATION.md](INSTALLATION.md).

## Deutsch

### Funktionen
- Geraetesuche, Statusfilter und Hinweise auf doppelte Namen.
- Einzel- und Mehrfachauswahl mit Vorschau und Bestaetigung per `DELETE`.
- Vorabpruefung, geschuetzte Eintraege und Kontrolle nach dem Entfernen.
- Inventar- und Loeschprotokoll-Export zur Referenz.
- Demo, Deutsch und Englisch, integrierte Hilfe.
- Kostenlos, kein Abo, keine Telemetrie, kein Entwickler-Server. Freiwillige PayPal-Unterstuetzung.

### Installation (Chrome / Edge)
1. ZIP von GitHub herunterladen: **Code > Download ZIP** oder eine vorhandene Versionsdatei unter Releases.
2. ZIP vollstaendig in einen dauerhaft genutzten Ordner entpacken.
3. `chrome://extensions` oder `edge://extensions` im Browser oeffnen. Windows-Nutzer koennen alternativ `Setup_Chrome.bat` oder `Setup_Edge.bat` verwenden.
4. Entwicklermodus aktivieren, **Entpackte Erweiterung laden** / **Entpackt laden** und den Ordner **extension** mit `manifest.json` auswaehlen.
5. Smart Home Cleaner for Alexa im Erweiterungsmenue starten und bei Bedarf anheften.

### Bedienung
1. Passende Amazon-Region waehlen, **Amazon oeffnen** und bei Bedarf direkt bei Amazon anmelden.
2. Amazon-Tab offen lassen und im Cleaner auf **Geraete laden** klicken.
3. Geraete filtern und markieren. Bei Bedarf **Alle Geraete** anzeigen. Geschuetzte Eintraege sind nicht auswaehlbar.
4. **Auswahl pruefen & entfernen**, die Vorschau kontrollieren, `DELETE` eingeben und erst dann bestaetigen.
5. Loeschprotokoll pruefen und Alexa-App aktualisieren. Ein Geraet kann wieder auftauchen, wenn die urspruengliche Integration es erneut meldet.

**Ausfuehrliche Anleitung und Hilfe:** [INSTALLATION.md](INSTALLATION.md).

> Unabhaengige, inoffizielle Software, nicht von Amazon unterstuetzt. Interne Schnittstellen koennen sich jederzeit aendern. Das Entfernen kann Gruppen und Routinen beeintraechtigen und ist im Tool nicht rueckgaengig zu machen. Nur fuer eigene, berechtigte Konten nutzen.

## License / Lizenz

Copyright (c) 2027 Bjoern Fluegel (project maintainer), to the extent rights exist and are held by the maintainer. Freeware: free use is permitted; redistribution, resale and separate republication are not generally licensed. This is source-available freeware, **not an open-source license**. Applicable law and rights under GitHub's terms remain unaffected. See [LICENSE.md](LICENSE.md), [NOTICE.md](NOTICE.md), and the [third-party MIT licence texts](extension/third-party-licenses/). Separate rights in third-party material remain unchanged.

## Support / Unterstuetzung

All features are free. If the tool saved you time, voluntary support helps with further development.

[**3 EUR**](https://paypal.me/bjoernfluegel/3EUR) | [**5 EUR**](https://paypal.me/bjoernfluegel/5EUR) | [**10 EUR**](https://paypal.me/bjoernfluegel/10EUR) | [**Other amount / Anderer Betrag**](https://paypal.me/bjoernfluegel)

Choose a suggested amount of 3, 5 or 10 EUR, or enter your own amount. PayPal opens only after your click; you confirm the payment there. No subscription or paid features. This is voluntary support for an independent personal software project, not a charitable donation; no tax-deductible donation receipt is offered.

Waehle 3, 5 oder 10 EUR oder einen eigenen Betrag. Jede Zahlung bestaetigst du selbst bei PayPal. Freiwillige Unterstuetzung, keine gemeinnuetzige Spende; es wird keine steuerlich absetzbare Spendenbescheinigung angeboten.

## Privacy and testing

- [Legal information, provider and contact / Rechtliches und Kontakt](LEGAL.md)
- [Privacy information / Datenschutz](PRIVACY.md)
- [Third-party notices / Drittanbieterhinweise](NOTICE.md)
- [Installation and troubleshooting](INSTALLATION.md)
- Run the completely local simulated tests with Node.js 20+:
  `node --test tests/*.test.mjs`

These tests do not connect to real Amazon or PayPal accounts.

Maintainer resources: [Publishing guide](PUBLISHING.md).
The project is a publicly available beta; compatibility and Amazon permission are not guaranteed. Use only for personal, non-commercial management of your own authorized account, where permitted by applicable terms. Do not circumvent access restrictions.

## Technical background

This independent implementation is based on publicly documented observations of the relevant Alexa API paths, with no external scripts or dependencies at runtime; see NOTICE.md for source-specific attribution and licence details:

- [alexa-ghost-device-cleanup](https://github.com/VikiCore/alexa-ghost-device-cleanup)
- [AlexaDeviceManager notes](https://github.com/EGulinsky/AlexaDeviceManager/blob/main/NOTES.md)
- [Community API notes](https://gist.github.com/batzlerg/dfcfac09763351930b90ee0a8c986505)

Amazon and Alexa are trademarks of their respective owner. This project is not affiliated with Amazon.
