# Privacy information / Datenschutzhinweise
Draft for technical review and completion before public distribution.
Version 1.4.0

## English

**Provider and contact:** [insert actual publisher and contact details]

Smart Home Cleaner is a browser extension for inspecting and removing selected smart-home entries in a user's own authorized Amazon account.

- The extension accesses the selected Alexa/Amazon origin to retrieve device information (such as device names, appliance IDs, status, manufacturer, and discovery details). It uses the user's existing authenticated browser session for requests to Amazon. Where necessary, the browser tab supplies the CSRF value to Amazon's own request; the extension does not send the value to the developer or other services.
- Device information, selections, status and logs are processed in the Cleaner tab. Optional JSON exports are created only when the user requests them, in the user's browser download location.
- The extension has no developer-operated backend, analytics, advertising, tracking pixels, remote code or telemetry. It does not send device data, credentials, cookies or tokens to the developer.
- A voluntary support link is always available, and a dismissible support panel may appear after a fully verified real cleanup. The link opens https://paypal.me/bjoernfluegel in a new tab only on an explicit click. Selected preset links contain the amount (3, 5 or 10) and currency (EUR); the custom-amount link contains no amount. No Alexa device or account information is sent. PayPal handles payments in accordance with its own privacy and service terms. The recipient may receive transaction details from PayPal.
- Amazon processes the requests made to its service under its own applicable terms and privacy notices.
- The host permissions are limited to the four Alexa/Amazon origins listed in the manifest. The scripting permission is used to execute the necessary requests within the matching Amazon tab.
- The user may close the Cleaner tab to discard the session's in-memory lists and logs, delete downloaded JSON exports manually, and remove the extension from the browser's extension manager.

**Contact for privacy requests:** [insert actual contact information]

## Deutsch

**Anbieter und Kontakt:** [tatsaechliche Angaben ergaenzen]

Smart Home Cleaner ist eine Browser-Erweiterung zur Anzeige und Entfernung ausgewaehlter Smart-Home-Eintraege im eigenen, berechtigten Amazon-Konto.

- Die Erweiterung greift auf die gewaehlte Alexa-/Amazon-Domain zu, um Geraeteinformationen wie Geraetenamen, Geraete-IDs, Status, Hersteller und Erkennungsdaten abzurufen. Sie verwendet die bereits angemeldete Browser-Sitzung fuer Anfragen an Amazon. Eine gegebenenfalls erforderliche CSRF-Kennung wird innerhalb des Amazon-Tabs an Amazon selbst uebermittelt, nicht an den Entwickler oder andere Dienste.
- Geraeteinformationen, Auswahl und Protokolle werden im Cleaner-Tab verarbeitet. Optionale JSON-Dateien werden nur auf ausdrueckliche Anforderung im Downloadbereich des Nutzers erstellt.
- Es gibt keinen vom Entwickler betriebenen Hintergrundserver, keine Werbung, Analyse, Tracking-Pixel, externen Programmcode oder Telemetrie. Geraete- und Zugangsdaten, Cookies sowie Token werden nicht an den Entwickler uebermittelt.
- Der freiwillige PayPal-Link ist jederzeit sichtbar; nach einer vollstaendig verifizierten Bereinigung kann zusaetzlich ein ausblendbarer Hinweis erscheinen. Erst durch einen ausdruecklichen Klick oeffnet sich https://paypal.me/bjoernfluegel in einem neuen Tab. Die Links mit festem Vorschlag enthalten den Betrag (3, 5 oder 10) und die Waehrung (EUR); der freie Betrag wird nicht vorgegeben. Alexa-Geraete- oder Kontoinformationen werden nicht uebermittelt. Die Zahlungsabwicklung uebernimmt PayPal nach seinen eigenen Bedingungen und Datenschutzhinweisen. Der Empfaenger kann Transaktionsdaten von PayPal erhalten.
- Amazon verarbeitet die Anfragen an seinen Dienst nach den fuer diesen Dienst geltenden Bedingungen und Datenschutzhinweisen.
- Die Host-Berechtigungen sind auf die vier im Manifest genannten Alexa-/Amazon-Domains beschraenkt. Die Scripting-Berechtigung dient dazu, Anfragen im passenden Amazon-Tab auszufuehren.
- Das Schliessen des Cleaner-Tabs verwirft die waehrend der Sitzung im Arbeitsspeicher gehaltenen Listen und Protokolle. Heruntergeladene JSON-Dateien koennen Nutzer selbst loeschen. Die Erweiterung kann jederzeit ueber die Browser-Erweiterungsverwaltung entfernt werden.

**Kontakt fuer Datenschutzanfragen:** [tatsaechliche Kontaktdaten ergaenzen]

---

This technical draft is not a completed legal privacy notice. Before release, complete publisher information, review the final implementation and applicable privacy, platform, legal and payment obligations, and host the finished notice at a public URL. Any website or added service needs its own accurate disclosures.
