---
id: OPL-0072
titel: Hilfe-Seiten mit eigener Adresse
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md, ../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0072: Hilfe-Seiten mit eigener Adresse

## Frage

1. Unter welcher Adresse stehen die Hilfe-Seiten und ihre Indexseite?
2. Wo steht der Link auf die Indexseite?
3. Was geschieht mit den Erklärungsseiten im Spiel?

## Kontext

Die Erklärungen der Lösungsstrategien gibt es nur innerhalb der App, ohne eigene Adresse ([REQ-0030](../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)). Künftig erzeugt der Build aus denselben Wiki-Artikeln je Strategie eine Seite und eine Indexseite, nach Grad geordnet. Das Spiel liegt unter `jdufner.github.io/sudoku/` ([OPL-0063](opl-0063-github-pages-ohne-eigene-domain.md)).

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

Zu Frage 1:

- a) Index unter `jdufner.github.io/sudoku/strategien/`, darunter z. B. `strategien/x-wing.html`.
- b) Direkt unter `jdufner.github.io/`; das braucht ein eigenes Repository.

Zu Frage 2:

- a) Im Spiel im Bereich „Lösungsstrategien“ ([OPL-0071](opl-0071-anzeige-der-noetigen-loesungsstrategien.md)) und in der README.
- b) Wie a), dazu in der Kopfzeile.

Zu Frage 3:

- a) Sie bleiben; aus einem Tipp heraus verlässt der Spieler das Spiel nicht.
- b) Der Tipp führt auf die neuen Seiten, die Erklärung im Spiel entfällt.

**Empfehlung:** 1a, 2a und 3a. Die Seiten werden mit dem Spiel gebaut und veröffentlicht.

## Entscheidung

1a, 2a und 3a:

- Index unter `https://jdufner.github.io/sudoku/strategien/`, je Strategie eine Seite mit dem Dateinamen ihres Wiki-Artikels, z. B. `strategien/x-wing.html`
- Links auf den Index im Bereich „Lösungsstrategien“, in einem neuen Tab, und in der README
- Die Erklärungsseiten im Spiel bleiben
- Der Build erzeugt fertiges HTML mit demselben Code wie die Erklärungsseiten im Spiel; das DOM dafür liefert `happy-dom`, nur als Entwicklungsabhängigkeit. Auch der Entwicklungsserver liefert die Seiten aus, und sie sind offline verfügbar.
