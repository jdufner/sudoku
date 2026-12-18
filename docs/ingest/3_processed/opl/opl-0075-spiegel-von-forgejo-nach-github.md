---
id: OPL-0075
titel: Spiegel von Forgejo nach GitHub
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md, ../../../../solver/README.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0075: Spiegel von Forgejo nach GitHub

## Frage

Wer überträgt `main` und die Tags nach GitHub?

## Kontext

Nach [OPL-0073](opl-0073-weg-der-veroeffentlichung-auf-github.md) wurde dafür von Hand auf das Remote `github` gepusht. Forgejo, der Git-Server auf dem Raspi, kann das selbst übernehmen.

Herkunft: Anweisung des Menschen (2026-12-19).

## Optionen

1. Wie bisher von Hand mit `git push github main`.
2. Nur auf `raspi` pushen; Forgejo spiegelt nach GitHub.

## Entscheidung

Option 2; ändert OPL-0073. Damit veröffentlicht jeder Push auf `main` bei `raspi`. Was noch nicht erscheinen soll, bleibt lokal oder auf einem anderen Branch.
