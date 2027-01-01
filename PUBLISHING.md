# Publication guide / Veroeffentlichungsanleitung

Project: Smart Home Cleaner for Alexa, version 1.5.0
Repository: https://github.com/b-wing76/smart-home-cleaner

## GitHub
1. Keep the public README, LICENSE.md, NOTICE.md, LEGAL.md, PRIVACY.md and INSTALLATION.md at repository root; the loadable extension resides in `extension/`.
2. Commit source and documentation, not real device inventories, logs or credentials. The included .gitignore helps prevent committing these.
3. For a versioned downloadable release: open the repository's Releases section, click Draft a new release, select/create the tag `v1.5.0` from the tested main branch, add the title `Smart Home Cleaner 1.5.0` and summarize the changelog.
4. Attach the complete versioned package, e.g. `Alexa-Device-Cleaner-1.5.zip`, then review and publish. Mark as prerelease if the broader beta testing is not completed.
5. Confirm that GitHub displays the README and the installation instructions correctly. The public source archive via Code > Download ZIP is also installable using the `extension/` folder.
6. GitHub funding configuration is included in `.github/FUNDING.yml`. If needed, enable the repository's sponsor button in its settings and check that the link is correct.

## Browser stores (separate from GitHub)
1. Review the latest Chrome Web Store and Microsoft Edge Add-ons developer policies as well as Amazon's applicable terms, privacy and trademarks.
2. Create the required developer accounts and verify the publisher identity.
3. Complete the privacy policy draft with the appropriate contact and legal information and host it at a public URL. Use the store's privacy questionnaires to disclose the actual data access and host/scripting permissions.
4. Use the store package with `manifest.json` in the archive root, not the normal installation ZIP containing project documents. A store package is included under `release/` in the versioned download.
5. Prepare screenshots only with demo devices, never real account details. Complete the English and German store descriptions using the drafts.
6. Submit the package for review. Approval is not guaranteed because the extension uses undocumented Amazon interfaces.
7. Do not mark the extension as store-approved until approval has actually been obtained.

## Deutsch
1. Die Dateien README.md, INSTALLATION.md, LICENSE.md, NOTICE.md, LEGAL.md und PRIVACY.md bilden die oeffentliche Projekt-Dokumentation. Die Erweiterung liegt in `extension/`.
2. Oeffentliche GitHub-Releases ueber Releases > Draft a new release anlegen. Tag `v1.5.0`, getesteten main-Stand und Titel angeben. Das vollstaendige Versions-ZIP als Download anhaengen.
3. Wenn die Beta-Tests noch nicht abgeschlossen sind, als Vorabversion kennzeichnen.
4. GitHub-Funding ist konfiguriert; gegebenenfalls den Sponsor-Button in den Repository-Einstellungen aktivieren.
5. Fuer Chrome und Edge separate Entwicklerkonten und Store-Pruefung nutzen. Datenschutzangaben, Kontaktinformationen, Amazon-Bedingungen und Markenrechte vor Einreichung pruefen. Das Store-ZIP muss manifest.json direkt auf oberster Ebene enthalten.
6. Die vorbereiteten Store-Beschreibungen und Datenschutzentwuerfe vervollstaendigen. Screenshots ausschliesslich mit Demo-Geraeten verwenden.
7. Keine Store-Zulassung oder dauerhafte Funktionsfaehigkeit versprechen, solange sie nicht tatsaechlich bestaetigt sind.

## Release checklist
- [ ] Real-account testing on different Alexa regions and integrations.
- [ ] PayPal recipient verified by the maintainer; no payment is required to test the link.
- [ ] Current legal/platform/Amazon rules and the freeware terms reviewed.
- [ ] Maintainer/support contact and applicable privacy/legal disclosures completed.
- [ ] GitHub release archive verified and tagged.
- [ ] Store approval obtained before claiming an official listing.

The project is source-available freeware; separate MIT licences for technical references are unchanged. See NOTICE.md and extension/third-party-licenses/.

Provider name and GitHub contact are public; postal address and contact email have not been supplied for publication. Review section 5 DDG and GDPR information duties, Amazon service terms, any tax and PayPal obligations before expanding distribution or submitting to stores.
