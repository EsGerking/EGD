# Mitarbeit

Gilt für Menschen und KI-Agenten gleichermaßen.

## Ablauf

1. Kurzlebiger Branch pro Aufgabe: `feat/…`, `fix/…`, `docs/…`, `chore/…`, `ci/…`; Branches von Agenten mit `claude/…`.
2. Kleine, erklärte Commits nach [Conventional Commits](https://www.conventionalcommits.org/de/). KI-Beteiligung als Trailer (`Co-Authored-By`, Session-Link).
3. Pull Request mit ausgefüllter Vorlage. Der PR-Titel ist ein Conventional Commit, weil per Squash gemergt wird.
4. Alle Checks grün (Build, Abhängigkeits-Audit, OpenTofu, Checkov, Secret-Scan, CodeQL, PR-Titel).
5. Menschliches Review, dann Squash-Merge durch einen Menschen oder, nach seinem ausdrücklichen Go, durch den Agenten.
6. Deployment auf egerking.com startet nach dem Merge ohne weiteren Klick (Umgebung `website`, ADR 0004). Infrastruktur (`infra.yml`) wartet weiter auf die Freigabe in der Umgebung `production` (ADR 0003).

## Risikoklassen

| Klasse | Beispiele | Mindestanforderung |
| --- | --- | --- |
| Niedrig | Texte, Tippfehler, Doku | 1 Review, Checks grün |
| Mittel | Neue Seiten, Komponenten, Layout, neue Abhängigkeit | 1 Review mit Checkliste, Prüfung der Abhängigkeit im PR |
| Hoch | `infra/`, `.github/`, `firebase.json` (Header, Weiterleitungen), `CLAUDE.md` | Review durch Code Owner, ADR bei Entscheidungen |

## Abhängigkeiten

Neue Pakete nur nach Prüfung: exakter Name, gepflegt, nicht brandneu, Lizenz MIT/Apache-2.0/BSD/ISC/MPL-2.0, notwendig, keine bekannten kritischen Schwachstellen. Lockfile wird eingecheckt, installiert wird mit `npm ci --ignore-scripts`. Updates kommen über Dependabot mit einer Wartezeit von 7 Tagen.

## Rücknahme

Jede Änderung lässt sich per `git revert` und erneutem Deployment zurücknehmen. Firebase Hosting hält zusätzlich frühere Versionen vor (Konsole → Hosting → Release-Verlauf → Rollback).
