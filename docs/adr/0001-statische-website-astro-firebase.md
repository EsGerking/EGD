# ADR 0001: Statische Website mit Astro auf Firebase Hosting

- Status: Vorgeschlagen (Freigabe durch Esbjörn Gerking mit dem Merge von PR #1)
- Datum: 2026-11-28
- Entschieden von: Esbjörn Gerking (Vorgabe "Wix → Firebase Hosting, Infrastruktur mit OpenTofu")
- Vorbereitet mit: Claude Code, https://claude.ai/code/session_01UrpZRM1DmMimVSWW7DgsRe
- Bezug: PR #1, Positionierung "EGD!"

## Kontext
Die bisherige Seite läuft auf Wix. Ziel sind volle Kontrolle über Inhalte, SEO/GEO (hreflang, strukturierte Daten, llms.txt), Zweisprachigkeit DE/EN, keine Cookies und Hosting auf Google Cloud.

## Entscheidung
- Astro als Generator für rein statische Seiten. Alle Inhalte in `src/data/site.ts`, eine Seitenvorlage erzeugt beide Sprachen.
- Firebase Hosting mit sauberen URLs, 301-Weiterleitungen der alten Wix-URLs und Security-Headern (`firebase.json`).
- Kein JavaScript zur Laufzeit, keine externen Schriften, kein Tracking.

## Betrachtete Alternativen
- Wix behalten: wenig Kontrolle über Markup und strukturierte Daten, Cookie-Banner nötig.
- Next.js oder ähnliche Frameworks: unnötige Komplexität für eine Inhaltsseite.
- Cloud Storage + Load Balancer: mehr Infrastruktur und Kosten ohne Vorteil.

## Konsequenzen
- Positiv: schnell, sicher (keine Serverlogik), günstig, vollständig versioniert.
- Negativ: Texte ändern heißt Code ändern (PR); kein Redaktionssystem.
- Risiken: Sicherheitslücken in Build-Werkzeugen (Astro). Gegenmaßnahme: `npm audit` in der Pipeline, Dependabot.
