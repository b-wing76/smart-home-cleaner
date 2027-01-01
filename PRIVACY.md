# Technical privacy information / Technische Datenschutzhinweise

Version 1.4.0. This document describes the local extension's current data handling. It is not a completed legal privacy notice for a public website or store. The publisher must add the necessary contact/legal information and review applicable requirements before store distribution.

## English
- The extension retrieves smart-home device names, appliance IDs, reachability, manufacturer and other available device details from the chosen Alexa/Amazon origin using the user's existing authenticated browser session. Where required, the CSRF value is passed within the Amazon tab to Amazon's own request.
- Device information, selections and logs are processed in the Cleaner tab. JSON exports are generated only on request and stored in the user's browser download location.
- There is no developer-operated backend, telemetry, advertising, remote code or tracking. The extension does not send Alexa device data, login details, cookies or tokens to the developer.
- The always-available PayPal support link and optional post-cleanup message open the same user-supplied PayPal page only after an explicit click. No Alexa data is included in the link. Preset support links include only the selected amount (3, 5 or 10) and the currency (EUR) in addition to the recipient address; the custom-amount link contains no amount. PayPal handles its own data and payment processing; the recipient may receive transaction details.
- The extension's host permissions are limited to the four Alexa/Amazon origins listed in its manifest. The scripting permission is used to execute the necessary requests within the matching Amazon tab.
- Closing the Cleaner tab discards its in-memory state. Locally downloaded exports can be deleted by the user. Amazon and PayPal process interactions with their own services under their own privacy notices.

## Deutsch
- Die Erweiterung ruft Smart-Home-Geraetenamen, IDs, Erreichbarkeit, Hersteller und weitere verfuegbare Angaben von der ausgewaehlten Alexa-/Amazon-Domain ab. Dazu wird die bereits angemeldete Browser-Sitzung genutzt. Eine erforderliche CSRF-Kennung wird innerhalb des Amazon-Tabs nur fuer die Anfrage an Amazon verwendet.
- Geraetedaten, Auswahl und Protokolle werden im Cleaner-Tab verarbeitet. JSON-Dateien werden nur auf Anforderung in den lokalen Downloadbereich des Nutzers exportiert.
- Es gibt keinen Entwickler-Server, keine Werbung, Telemetrie, externen Programmcode und kein Tracking. Geraete- und Anmeldedaten, Cookies sowie Token werden nicht an den Entwickler uebermittelt.
- Der jederzeit sichtbare PayPal-Link und der optionale Hinweis nach der Bereinigung oeffnen PayPal nur auf ausdruecklichen Klick. Alexa-Daten werden nicht im Link uebergeben. Bei Auswahl einer festen Stufe enthaelt der Link neben der Empfaengeradresse nur den Betrag (3, 5 oder 10) und die Waehrung (EUR); der freie Betrag wird nicht vorgegeben. PayPal verarbeitet die Daten und Zahlung eigenstaendig. Der Empfaenger kann Transaktionsdaten erhalten.
- Die Host-Berechtigungen sind auf die vier im Manifest genannten Alexa-/Amazon-Domains beschraenkt. Die Scripting-Berechtigung ermoeglicht die erforderlichen Anfragen im passenden Amazon-Tab.
- Das Schliessen des Cleaner-Tabs verwirft dessen temporaeren Sitzungszustand. Heruntergeladene JSON-Dateien koennen Nutzer selbst loeschen. Fuer die Dienste Amazon und PayPal gelten deren eigene Datenschutzhinweise.
