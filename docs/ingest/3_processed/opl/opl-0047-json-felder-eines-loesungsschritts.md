---
id: OPL-0047
titel: JSON-Felder eines Lösungsschritts
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/articles/singles.md, ../../../wiki/articles/naked-und-hidden-pairs.md, ../../../wiki/articles/pointing-pairs.md, ../../../wiki/articles/box-line-reduction.md, ../../../wiki/articles/naked-und-hidden-triples.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0047: JSON-Felder eines Lösungsschritts

## Frage

Wie heißen die JSON-Felder eines Testfalls und eines Lösungsschritts?

## Kontext

[OPL-0017](opl-0017-format-eines-loesungsschritts.md) und [REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) legen den Inhalt fest, aber keine Feldnamen. Die Testfälle in den Strategie-Artikeln brauchen sie, ebenso später die Dateien in `testdaten/`. Vorschlag:

| Feld | Inhalt |
|---|---|
| `ausgangsstand.ziffern` | Spielfeld in [Kurzschreibweise](../../../wiki/articles/kurzschreibweise.md) |
| `ausgangsstand.kandidaten` | optional, z. B. `{ "A1": [1, 2] }`; fehlt das Feld, gelten die Kandidaten nach den Spielregeln |
| `schritt.strategie` | Nummer der [Übersicht](../../../wiki/articles/loesungsstrategien.md) |
| `schritt.variante` | `naked` oder `hidden`; entfällt bei Strategien ohne Varianten |
| `schritt.haeuser` | beteiligte Häuser, z. B. `Zeile 4`, `Spalte C`, `Block 1`. Bei Nr. 3 und 4 zuerst das Haus, in dem die Ziffer festliegt, dann das der Eliminierung. Bei Naked Pairs und Triples alle gemeinsamen Häuser der Zellen. Leer bei Naked Singles |
| `schritt.zellen` | Zellen des Musters, zeilenweise sortiert |
| `schritt.ziffern` | Ziffern des Musters, aufsteigend |
| `schritt.gesetzt` | gesetzte Werte als `{ "zelle", "ziffer" }` |
| `schritt.entfernt` | entfernte Kandidaten als `{ "zelle", "ziffer" }`, sortiert nach Zelle (zeilenweise), dann Ziffer |

Kandidaten, die durch eine gesetzte Ziffer entfallen, stehen nicht in `entfernt`; sie folgen aus den Spielregeln.

Herkunft: Anlegen der Artikel zu den leichten Strategien (2026-12-14).

## Optionen

1. Feldnamen wie im Kontext, deutsch wie die Bezeichner im `solver`.
2. Dieselben Felder mit englischen Namen.
3. Wie Option 1, aber ohne `variante`; die Hilfe leitet sie aus dem Schritt ab.

**Empfehlung:** Option 1. Die Hilfe braucht die Variante schon in Stufe 1.

## Entscheidung

Option 1, Feldnamen wie im Kontext. Dazu erhalten alle Strategien eine einheitliche Schnittstelle: Sie bekommen den Stand (Ziffern und Kandidaten) und liefern einen Schritt oder keinen. Eine bloße Liste zu entfernender Kandidaten reicht nicht, weil die Lösungshilfe das Muster braucht und Singles eine Ziffer setzen. Schnittstelle und Ablauf stehen in [REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md).
