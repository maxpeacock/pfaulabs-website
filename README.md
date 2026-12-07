# pfaulabs.de

Statische Website von pfaulabs auf Englisch, Rechtstexte und Support zusätzlich auf Deutsch.
Kein Build-Schritt, keine Cookies, keine externen Ressourcen.

## Vor dem Veröffentlichen

- [x] Postfach `kontakt@pfaulabs.de` eingerichtet (iCloud+, DNS bei INWX).
- [x] Telefonnummer im Impressum eingetragen.
- [ ] Schreibweise der Anschrift in `impressum.html` und `datenschutz.html` prüfen.
- [ ] Prüfen, ob GitHub weiterhin nach dem EU-US Data Privacy Framework zertifiziert ist
      (dataprivacyframework.gov), sonst Abschnitt 3 der Datenschutzerklärung anpassen.

## Veröffentlichen mit GitHub Pages

1. Auf github.com ein **öffentliches** Repository anlegen, z. B. `pfaulabs-website`.
2. Den Inhalt dieses Ordners hochladen (Weboberfläche: „Add file → Upload files“, oder per Git).
3. Im Repository: **Settings → Pages → Build and deployment**: Source „Deploy from a branch“,
   Branch `main`, Ordner `/ (root)`.
4. Unter **Custom domain** `pfaulabs.de` eintragen (die Datei `CNAME` enthält das bereits).
5. Bei **INWX → Domains → pfaulabs.de → DNS** diese Einträge anlegen:

   | Typ   | Name | Wert                    |
   |-------|------|-------------------------|
   | A     | @    | 185.199.108.153         |
   | A     | @    | 185.199.109.153         |
   | A     | @    | 185.199.110.153         |
   | A     | @    | 185.199.111.153         |
   | AAAA  | @    | 2606:50c0:8000::153     |
   | AAAA  | @    | 2606:50c0:8001::153     |
   | AAAA  | @    | 2606:50c0:8002::153     |
   | AAAA  | @    | 2606:50c0:8003::153     |
   | CNAME | www  | `<github-name>.github.io` |

   Vorhandene A/AAAA-Einträge von INWX für `@` vorher entfernen. Mail-Einträge (MX) nicht anfassen.
6. Wenn GitHub die Domain geprüft hat (bis zu 24 h): in Settings → Pages **Enforce HTTPS** einschalten.

## URLs für App Store Connect

- Datenschutz-URL: `https://pfaulabs.de/privacy.html` (deutsch: `/datenschutz.html`)
- Support-URL: `https://pfaulabs.de/support.html` (deutsch: `/support-de.html`)
