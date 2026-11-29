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

## Einmalige Einrichtung von Google Cloud (OpenTofu)

Voraussetzung: bestehendes Google-Cloud-Projekt mit Abrechnung, lokal `gcloud` und `tofu` installiert.

```bash
gcloud auth login
gcloud auth application-default login
cd infra
./bootstrap.sh <gcp-project-id>
```

Das Skript legt einen State-Bucket an und führt `tofu apply` aus. Danach die Ausgaben als GitHub-Repository-Variablen setzen (Settings → Secrets and variables → Actions → Variables):

| Variable | Wert |
| --- | --- |
| `GCP_PROJECT_ID` | die Projekt-ID |
| `GCP_WIF_PROVIDER` | Ausgabe `workload_identity_provider` |
| `GCP_DEPLOY_SA` | Ausgabe `deployer_service_account` |

Ab dann deployt GitHub Actions ohne gespeicherte Schlüssel. Falls die Site-ID `egerking` bei Firebase schon vergeben ist, in `infra/terraform.tfvars` und `firebase.json` eine andere wählen.

## Regeln für Änderungen

Das Repository folgt der Richtlinie für KI-gestützte Entwicklung: `CLAUDE.md` (Regeln für Agenten), `CONTRIBUTING.md` (Ablauf, Risikoklassen), `docs/adr/` (Entscheidungen), `docs/risiken.md` (Risikoregister), `.claude/settings.json` (Sperrliste für Agenten).

Einmalig in GitHub einzurichten (nur durch den Inhaber, nicht durch einen Agenten):

1. **Umgebung `production`**: Settings → Environments → New environment `production` → Required reviewers: `EsGerking`; Deployment branches: nur `main`. Ohne diesen Schritt läuft der Live-Deploy nach dem Merge ohne Freigabe.
2. **Schutz von `main`**: Settings → Rules → Rulesets → New branch ruleset für `main`: Pull Request Pflicht, Status-Checks `build`, `infra`, `secrets`, `pr-title`, `analyze` Pflicht, Squash-Merge, kein Force-Push, kein Löschen, signierte Commits.
3. **Security**: Settings → Code security → Secret scanning mit Push protection, Dependabot alerts.

## Domain-Umzug (Strato)

1. Vorschau auf `https://<site_id>.web.app` prüfen.
2. In `infra/terraform.tfvars` `custom_domains = ["www.egerking.com", "egerking.com"]` setzen, `tofu apply`.
3. Die Ausgabe `dns_records` bei Strato eintragen (A/TXT bzw. CNAME). Firebase stellt danach automatisch ein SSL-Zertifikat aus.
4. Erst wenn die Seite unter egerking.com läuft, das Wix-Abo kündigen.
