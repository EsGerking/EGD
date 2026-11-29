# ADR 0003: Infrastruktur nur über die Pipeline

- Status: Vorgeschlagen (Freigabe durch Esbjörn Gerking mit dem Merge des PR)
- Datum: 2026-11-29
- Entschieden von: Esbjörn Gerking ("Ja, Infra-Pipeline bauen", 29.11.2026)
- Vorbereitet mit: Claude Code, https://claude.ai/code/session_01UrpZRM1DmMimVSWW7DgsRe
- Bezug: Richtlinie KI-Softwareentwicklung, Grundregel 13 und §9.4; ADR 0002; Risiko R-13

## Kontext
Bisher lief `tofu apply` lokal auf dem Rechner des Inhabers. Der Inhaber möchte weder OpenTofu noch andere Befehle lokal im Terminal ausführen. Agenten dürfen nicht selbst anwenden oder deployen.

## Entscheidung
- Workflow `.github/workflows/infra.yml`:
  - Pull Request mit Änderungen an `infra/`: `tofu plan` mit dem nur lesenden Dienstkonto `github-infra-plan` über den eigenen Provider `github-oidc-plan`. Der Plan steht in der Zusammenfassung des Laufs und ist Teil des Reviews.
  - Push auf `main`: `tofu apply` mit dem Dienstkonto `github-infra`, nur in der Umgebung `production`, also erst nach Klick-Freigabe durch den Inhaber.
- Vertrauen über unveränderliche IDs (`repository_id`, `repository_owner_id`) und den Workflow-Pfad (`job_workflow_ref`): Das Deploy-Konto ist nur für `deploy.yml`, das Infra-Konto nur für `infra.yml` auf `main` nutzbar.
- Nicht geheime Einstellungen in `infra/production.auto.tfvars`; Projekt-ID und Billing-Konto als GitHub-Repository-Variablen (`GCP_PROJECT_ID`, `GCP_BILLING_ACCOUNT`), nicht im öffentlichen Repository. Fehlt `GCP_BILLING_ACCOUNT`, bricht der Lauf ab, damit das Budget nicht entfernt wird.
- Einmaliger Bootstrap: Die neuen Konten und Rechte muss einmal ein Mensch mit eigenen Rechten anlegen. Danach wird die lokale Google-Anmeldung widerrufen.

## Betrachtete Alternativen
- Weiter lokal anwenden: widerspricht dem Wunsch des Inhabers und ist schlechter nachvollziehbar.
- Plan und Apply mit demselben Konto: ein PR-Job hätte Schreibrechte; verworfen.
- Terraform Cloud/Spacelift: zusätzlicher Anbieter und Kosten ohne Mehrwert für diese Größe.

## Konsequenzen
- Positiv: Jede Änderung ist PR, Plan, Review, Merge, Freigabe; keine lokalen Befehle, keine Schlüssel.
- Negativ: Das Infra-Konto hat weitreichende Rechte im Projekt (IAM, Dienste, Firebase). Gegenmaßnahmen siehe R-13.
- Notfall: Bei ausgefallener Pipeline darf der Inhaber einmalig lokal anwenden; das wird im Risikoregister vermerkt.
