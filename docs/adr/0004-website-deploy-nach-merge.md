# ADR 0004: Website-Deploy ohne Klick, Freigabe im Chat vor dem Merge

- Status: Vorgeschlagen (Freigabe durch Esbjörn Gerking mit dem Merge des PR)
- Datum: 2026-11-29
- Entschieden von: Esbjörn Gerking ("Neee soll hier freigeben werden", Auswahl "Ja, Merge nach Chat-Go deployt", 29.11.2026)
- Vorbereitet mit: Claude Code, https://claude.ai/code/session_01UrpZRM1DmMimVSWW7DgsRe
- Bezug: ADR 0003, Richtlinie KI-Softwareentwicklung §9.4, Risiko R-02

## Kontext
Bisher wartete jeder Website-Deploy nach dem Merge zusätzlich auf eine Klick-Freigabe in der GitHub-Umgebung `production`. Der Inhaber gibt Änderungen bereits im Chat frei, bevor gemergt wird, und möchte den zweiten Schritt in GitHub für die Website nicht mehr. Für Infrastruktur bleibt der Klick gewollt.

## Entscheidung
- `deploy.yml` läuft in der neuen Umgebung `website` ohne Pflicht-Prüfer. Der Merge auf `main` startet den Live-Deploy.
- Die Freigabe ist das ausdrückliche Go des Inhabers vor dem Merge (im Chat oder in GitHub). Ein Agent merged nur nach diesem Go und nur mit grünen Checks; das Ruleset `main-schutz` erzwingt PR, Pflicht-Checks und signierte Commits.
- `infra.yml` bleibt in `production` mit Pflicht-Prüfer (ADR 0003). Die WIF-Zuordnung in `infra/main.tf` gibt das Infra-Konto nur in `production` frei, das Deploy-Konto in `website` und übergangsweise `production`.

## Betrachtete Alternativen
- Pflicht-Prüfer aus `production` entfernen: hätte auch `tofu apply` ohne Klick laufen lassen; verworfen.
- Klick in GitHub beibehalten: vom Inhaber nicht gewünscht.

## Konsequenzen
- Positiv: ein Schritt weniger; Änderungen sind nach dem Go wenige Minuten später live.
- Negativ: Zwischen Merge und Live-Gang gibt es keine zweite Kontrolle. Gegenmaßnahmen: Pflicht-Checks, Vorschau und Sichtprüfung im PR, Deploy-Konto darf nur Hosting, Rückgängig per Revert-PR oder Rollback in Firebase Hosting.
- Agenten dürfen weiterhin nicht selbst deployen (`firebase deploy`) und erteilen nie die Klick-Freigabe für Infrastruktur.
