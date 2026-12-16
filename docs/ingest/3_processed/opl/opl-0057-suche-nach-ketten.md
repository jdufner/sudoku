---
id: OPL-0057
titel: Suche nach Ketten
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/x-cycles.md, ../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md]
erstellt: 2026-12-16
geklaert: 2026-12-16
---

# OPL-0057: Suche nach Ketten

## Frage

Wie werden Ketten (X-Cycles, XY-Chain, 3D Medusa) gesucht, damit `solver` und `generator` dieselbe finden?

## Kontext

Ketten können sehr lang werden, und dieselbe Eliminierung lässt sich oft über verschiedene Ketten begründen. [REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) verlangt dieselben Schritte in beiden Implementierungen. SudokuWiki sucht alle Ketten und zieht kürzere vor.

Herkunft: Beginn der teuflischen Strategien (2026-12-16).

## Optionen

1. Kürzeste zuerst, ohne Längengrenze; bei gleicher Länge die mit der ersten Startzelle.
2. Wie Option 1 mit einer Höchstlänge, z. B. 12 Zellen.
3. Die erste gefundene Kette einer Tiefensuche in fester Reihenfolge.

**Empfehlung:** Option 1. Eindeutig festgelegt und für Spieler am leichtesten nachzuvollziehen.

## Entscheidung

Option 1. Die Kette ergibt eine Breitensuche mit Nachbarn in zeilenweiser Reihenfolge; die Einzelheiten stehen in den Strategie-Artikeln, zuerst bei [X-Cycles](../../../wiki/articles/x-cycles.md). Die Reihenfolge der Ziffern 1–9 bleibt wie bei den übrigen Strategien vorrangig.
