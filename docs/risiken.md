# Risikoregister

Stand: 2026-11-28. Überprüfung nach jedem abgeschlossenen Projektschritt und nach jedem Vorfall.

| # | Risiko | Eintritt | Auswirkung | Maßnahme | Verantwortlich | Status |
| --- | --- | --- | --- | --- | --- | --- |
| R-01 | Sicherheitslücken in Astro oder Build-Abhängigkeiten | mittel | mittel (Build-Zeit; Laufzeit ist rein statisch) | `npm audit` blockiert ab hoch, Dependabot mit 7 Tagen Wartezeit, `npm ci --ignore-scripts` | Esbjörn Gerking | aktiv |
| R-02 | Unberechtigtes Deployment aus Pull Requests oder Forks | niedrig | hoch (Website verändert) | WIF-Bedingung auf main, push und Umgebung `production`; Pflicht-Freigabe der Umgebung | Esbjörn Gerking | WIF-Bedingung angewendet (2026-11-28); offen bis Umgebung in GitHub eingerichtet |
| R-03 | Geheimnisse im Repository | niedrig | hoch | keine Schlüssel nötig (OIDC), gitleaks in der Pipeline, Secret Scanning mit Push-Schutz in GitHub | Esbjörn Gerking | aktiv |
| R-04 | Fehlkonfiguration der Infrastruktur | niedrig | mittel | `tofu validate`, Checkov in der Pipeline, Review durch Code Owner. Ausnahme: CKV_GCP_125 ist ein Fehlalarm (Prüfung erkennt `repository_id` nicht), Bedingung prüft unveränderliche Repo- und Owner-ID, Umgebung, Ref und Event und wurde manuell geprüft, Überprüfung bei jedem Checkov-Update | Esbjörn Gerking | aktiv |
| R-05 | Kompromittierte GitHub Actions | niedrig | hoch | Actions per Commit-SHA gepinnt, Updates über Dependabot, minimale `permissions` | Esbjörn Gerking | aktiv |
| R-06 | Rechtliche Mängel in Impressum oder Datenschutzerklärung | mittel | mittel (Abmahnung) | rechtliche Prüfung vor Go-live | Esbjörn Gerking | offen |
| R-07 | Inhalte, die dem aktuellen Arbeitgeber schaden | niedrig | hoch | Regel in `CLAUDE.md`, Prüfung jeder Textänderung im Review | Esbjörn Gerking | aktiv |
| R-08 | SEO-Verlust beim Umzug von Wix | mittel | mittel | 301-Weiterleitungen alter URLs, Sitemap, Prüfung nach DNS-Umstellung, Wix erst nach Go-live kündigen | Esbjörn Gerking | offen |
| R-09 | Kosten in Google Cloud | niedrig | niedrig | Firebase Hosting im kostenfreien Rahmen; Budget 10 €/Monat mit Alarm bei 50/90/100 % (`google_billing_budget`, aktiv sobald `billing_account` in terraform.tfvars gesetzt ist) | Esbjörn Gerking | aktiv (angewendet 2026-11-28) |
| R-11 | Einschleusen fremder Skripte oder Einbettung der Seite (XSS, Clickjacking) | niedrig | mittel | Content-Security-Policy ohne Skripte (`script-src 'none'`), HSTS, `frame-ancestors 'none'` in `firebase.json`. Ausnahme: `style-src 'unsafe-inline'` für einzelne Inline-Styles, ohne Nutzereingaben vertretbar | Esbjörn Gerking | aktiv |
| R-12 | Bildrechte | niedrig | mittel (Abmahnung) | Fotos nur von Unsplash (Unsplash-Lizenz) oder aus dem eigenen Bestand der bisherigen Website, lokal gespeichert, Bildnachweis im Impressum; Inhaber hat die Nutzung aller Inhalte und Bilder der alten Website freigegeben (2026-11-28) | Esbjörn Gerking | aktiv |
| R-10 | Agent ändert mehr als beauftragt | mittel | mittel | `.claude/settings.json` (Sperrliste, Rückfrage bei `infra/` und `.github/`), kein Merge-Recht, Review | Esbjörn Gerking | aktiv |
| R-13 | Missbrauch des Infra-Dienstkontos `github-infra` (Rechte auf IAM, Dienste, Firebase im Projekt) | niedrig | hoch | Nur nutzbar von `infra.yml` auf `main` nach Push und Klick-Freigabe der Umgebung `production` (Bedingung über unveränderliche Repository-IDs und `job_workflow_ref`); PR-Jobs nur mit lesendem Konto `github-infra-plan`; Plan im Review sichtbar; Ruleset erzwingt PR, Checks und signierte Commits auf `main`; keine Schlüssel (ADR 0003) | Esbjörn Gerking | offen (aktiv nach Bootstrap) |
