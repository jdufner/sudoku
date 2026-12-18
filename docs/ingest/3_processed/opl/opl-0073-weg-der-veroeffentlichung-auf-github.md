---
id: OPL-0073
titel: Weg der Veröffentlichung auf GitHub
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md, ../../../../solver/README.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0073: Weg der Veröffentlichung auf GitHub

## Frage

Wie gelangt der Stand von `main` nach GitHub, damit GitHub Pages ihn veröffentlicht?

## Kontext

Ein Push auf `main` bei GitHub startet Tests, Build und Veröffentlichung ([OPL-0063](opl-0063-github-pages-ohne-eigene-domain.md)). Das Remote `github` ist im lokalen Repository nicht mehr eingerichtet, `main` folgt `raspi/main`. Die README des `solver` beschreibt noch den lokalen Push auf `github`.

Herkunft: Das Remote `github` fehlt seit dem 2026-12-18.

## Optionen

1. Das Remote `github` wieder einrichten, nicht als Upstream; veröffentlicht wird bewusst mit `git push github main`.
2. Der Git-Server auf dem Raspi spiegelt nach GitHub; dann veröffentlicht jeder Push auf `raspi`.
3. Ein anderer Weg des Menschen.

**Empfehlung:** Option 1. Arbeitsstände bleiben auf dem Raspi, und eine Veröffentlichung ist eine eigene Entscheidung, passend zur Version je Veröffentlichung ([OPL-0068](opl-0068-gemeinsame-version-nach-datum.md)).

## Entscheidung

Option 1. `main` folgt `raspi/main`; veröffentlicht wird mit `git push github main` und dem Tag der Version.
