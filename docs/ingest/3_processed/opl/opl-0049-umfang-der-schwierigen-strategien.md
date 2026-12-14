---
id: OPL-0049
titel: Umfang der schwierigen Strategien
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/chute-remote-pairs.md, ../../../wiki/articles/w-wing.md, ../../../wiki/articles/simple-colouring.md, ../../../wiki/articles/loesungsstrategien.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0049: Umfang der schwierigen Strategien

## Frage

Welche Varianten der schwierigen Strategien gehören zu Nr. 9, 11 und 13?

## Kontext

Die [Übersicht](../../../wiki/articles/loesungsstrategien.md) nennt nur Namen und verlinkt SudokuWiki. Dort stehen neben dem Grundmuster weitere Varianten:

- [Chute Remote Pairs](../../../wiki/articles/chute-remote-pairs.md): Fehlen beide Ziffern im dritten Block, sind weitere Eliminierungen in Zellen möglich, die nur eine der beiden Zellen sehen.
- [W-Wing](../../../wiki/articles/w-wing.md): längere Ketten gleicher Paare (Remote Pairs mit 4, 6 oder 8 Zellen).
- [Simple Colouring](../../../wiki/articles/simple-colouring.md): Regel 7, laut SudokuWiki im Juli 2026 ergänzt: Eine Farbe ist falsch, wenn sie einer Ziffer in einem Haus jeden Platz nimmt.

Der Umfang bestimmt, welche Rätsel als „schwierig“ gelten ([Schwierigkeitsgrade](../../../wiki/articles/schwierigkeitsgrade.md)). Was hier fehlt, machen Strategien höherer Grade lösbar.

Herkunft: Anlegen der Artikel zu den schwierigen Strategien (2026-12-14).

## Optionen

1. Nur die Grundmuster: Eliminierung in Zellen, die beide Zellen sehen; W-Wing mit einem verbindenden Haus; Simple Colouring mit Regel 2 und 4.
2. Wie Option 1, zusätzlich Regel 7 beim Simple Colouring.
3. Alle genannten Varianten.

**Empfehlung:** Option 1. Die Grundmuster sind leicht zu erklären. So sind `solver`, Testfälle und Artikel umgesetzt; weitere Varianten lassen sich später ergänzen, ändern dann aber den Grad einzelner Rätsel.

## Entscheidung

Option 1, nur die Grundmuster. Weitere Varianten lassen sich später ergänzen; dann kann sich der Grad einzelner Rätsel ändern.
