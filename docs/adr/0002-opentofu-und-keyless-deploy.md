# ADR 0002: Infrastruktur mit OpenTofu, Deployment ohne gespeicherte Schlüssel

- Status: Vorgeschlagen (Freigabe durch Esbjörn Gerking mit dem Merge von PR #1)
- Datum: 2026-11-28
- Entschieden von: Esbjörn Gerking
- Vorbereitet mit: Claude Code, https://claude.ai/code/session_01UrpZRM1DmMimVSWW7DgsRe
- Bezug: PR #1, Review-Hinweis zu Deploy-Rechten aus Pull Requests

## Kontext
Firebase-Projekt, Hosting-Site, Custom Domains und die Deploy-Berechtigung von GitHub sollen nachvollziehbar und reproduzierbar sein. Dauerhafte Schlüssel sollen nirgends liegen.

## Entscheidung
- OpenTofu (`infra/`), State in einem versionierten GCS-Bucket.
- GitHub Actions meldet sich per Workload Identity Federation (OIDC) an. Google vertraut nur Tokens mit `sub = repo:EsGerking/EGD:environment:production`, `ref = refs/heads/main` und `event_name = push`.
- Der Deploy-Job läuft in der GitHub-Umgebung `production`, die eine menschliche Freigabe verlangt.
- Das Dienstkonto hat nur `roles/firebasehosting.admin` und `roles/firebase.viewer`.
- `tofu apply` läuft nur durch einen Menschen (einmalig per `infra/bootstrap.sh`), nie aus einer Agenten-Session.

## Betrachtete Alternativen
- JSON-Schlüssel als GitHub-Secret: dauerhafter Schlüssel, widerspricht der Richtlinie.
- Vorschau-Deploys pro Pull Request: verworfen, weil dafür auch PR-Jobs Deploy-Rechte bräuchten.

## Konsequenzen
- Positiv: keine Schlüssel, Deploy nur nach Merge und Freigabe, Rechte minimal.
- Negativ: Vorschau nur manuell über einen Vorschaukanal.
- Risiken: Fehlkonfiguration der Umgebung `production` (ohne Pflicht-Reviewer läuft der Deploy automatisch). Gegenmaßnahme: Einrichtung laut README prüfen.
