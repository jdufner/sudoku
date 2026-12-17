---
id: OPL-0063
titel: GitHub Pages ohne eigene Domain
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-17
geklaert: 2026-12-17
---

# OPL-0063: GitHub Pages ohne eigene Domain

## Frage

Unter welcher Adresse läuft der `solver`, nachdem `sudoku.jdufner.de` nicht möglich ist?

## Kontext

Nach [OPL-0062](opl-0062-adresse-und-veroeffentlichung.md) sollte der `solver` unter `sudoku.jdufner.de` laufen. Das Paket des Menschen bei Strato erlaubt keine Subdomains. Das öffentliche Repository auf GitHub heißt `jdufner/sudoku_html`; es wird als lokales Remote `github` neben `raspi` geführt, nicht als Push-Spiegel in Gitea.

Herkunft: Anweisung des Menschen (2026-12-17).

## Optionen

1. Ohne eigene Domain unter der Adresse von GitHub Pages, `https://jdufner.github.io/sudoku_html/`.
2. Die Hauptdomain `jdufner.de`; was dort bisher läuft, ist danach nicht mehr erreichbar.
3. Ein Paket bei Strato mit Subdomains.

**Empfehlung:** Option 1. Die App läuft dank relativer Pfade unter einem Unterpfad; geprüft mit Rätseln, Erklärungsseite und Service Worker.

## Entscheidung

Option 1, ändert die Adresse aus OPL-0062; der übrige Ablauf von OPL-0062 bleibt. Lokal gibt es dazu das Remote `github` (`git@github.com:jdufner/sudoku_html.git`).
