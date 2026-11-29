# egerking.com

Website von Esbjörn Gerking Digital! (EGD!): statische, zweisprachige Seite (Deutsch unter `/`, Englisch unter `/en`), gebaut mit [Astro](https://astro.build), gehostet auf Firebase Hosting, Infrastruktur mit OpenTofu.

## Lokal entwickeln

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # statische Dateien in dist/
```

Alle Texte liegen in `src/data/site.ts` (Deutsch und Englisch nebeneinander). Seiten, Navigation, Sitemap, hreflang und strukturierte Daten werden daraus erzeugt.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `src/data/site.ts` | Alle Inhalte, Seiten-Slugs, Leistungen, FAQ |
| `src/pages/[...path].astro` | Erzeugt alle 34 Seiten (17 je Sprache) |
| `src/components/` | Seitentypen (Start, Leistung, Projekte, Über, Kontakt, Impressum, Datenschutz …) |
| `public/llms.txt`, `public/robots.txt` | Hinweise für KI-Crawler und Suchmaschinen |
| `firebase.json` | Hosting, saubere URLs, 301-Weiterleitungen der alten Wix-URLs, Security-Header |
| `infra/` | OpenTofu: Firebase-Projekt, Hosting-Site, Custom Domains, keyless Deploy aus GitHub |
| `.github/workflows/` | Build und Prüfung bei jedem PR, Live-Deploy bei Merge auf `main` (nur `main` darf deployen) |

## Infrastruktur (OpenTofu über die Pipeline)

Änderungen an `infra/` laufen nur über Pull Requests (ADR 0003):

1. Pull Request: `infra.yml` führt `tofu plan` mit einem nur lesenden Konto aus; der Plan steht in der Zusammenfassung des Laufs.
2. Merge auf `main`: `infra.yml` wartet auf die Freigabe der Umgebung `production` (Review deployments → Approve) und führt dann `tofu apply` aus.

GitHub-Repository-Variablen (Settings → Secrets and variables → Actions → Variables):

| Variable | Wert |
| --- | --- |
| `GCP_PROJECT_ID` | die Projekt-ID |
| `GCP_WIF_PROVIDER` | Ausgabe `workload_identity_provider` |
| `GCP_DEPLOY_SA` | Ausgabe `deployer_service_account` |
| `GCP_BILLING_ACCOUNT` | ID des Billing-Kontos (nur als Variable, nicht im Repository) |

Nicht geheime Einstellungen (Site-ID, Domains) stehen in `infra/production.auto.tfvars`.

Ersteinrichtung (einmalig, durch einen Menschen mit Projektrechten): State-Bucket und erste Ressourcen per `infra/bootstrap.sh <gcp-project-id>`. Danach die lokale Anmeldung widerrufen (`gcloud auth revoke --all`, `gcloud auth application-default revoke`); ab dann nur noch die Pipeline.

## Regeln für Änderungen

Das Repository folgt der Richtlinie für KI-gestützte Entwicklung: `CLAUDE.md` (Regeln für Agenten), `CONTRIBUTING.md` (Ablauf, Risikoklassen), `docs/adr/` (Entscheidungen), `docs/risiken.md` (Risikoregister), `.claude/settings.json` (Sperrliste für Agenten).

Einmalig in GitHub einzurichten (nur durch den Inhaber, nicht durch einen Agenten):

1. **Umgebung `production`** (nur Infrastruktur): Settings → Environments → New environment `production` → Required reviewers: `EsGerking`; Deployment branches: nur `main`. Ohne diesen Schritt läuft `tofu apply` nach dem Merge ohne Freigabe. Der Website-Deploy nutzt die Umgebung `website` ohne Pflicht-Freigabe (ADR 0004); empfohlen ist dort Deployment branches: nur `main`.
2. **Schutz von `main`**: Settings → Rules → Rulesets → New branch ruleset für `main`: Pull Request Pflicht, Status-Checks `build`, `infra`, `secrets`, `pr-title`, `analyze` Pflicht, Squash-Merge, kein Force-Push, kein Löschen, signierte Commits.
3. **Security**: Settings → Code security → Secret scanning mit Push protection, Dependabot alerts.

## Domain-Umzug (Strato)

1. Vorschau auf `https://<site_id>.web.app` prüfen.
2. Domains stehen in `infra/production.auto.tfvars` und sind angelegt (Pipeline bzw. Ersteinrichtung).
3. Die Ausgabe `dns_records` bei Strato eintragen (A/TXT bzw. CNAME). Firebase stellt danach automatisch ein SSL-Zertifikat aus.
4. Erst wenn die Seite unter egerking.com läuft, das Wix-Abo kündigen.
