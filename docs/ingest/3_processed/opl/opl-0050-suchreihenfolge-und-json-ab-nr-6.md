---
id: OPL-0050
titel: Suchreihenfolge und JSON-Felder ab Nr. 6
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/articles/unique-rectangles-1.md, ../../../wiki/articles/chute-remote-pairs.md, ../../../wiki/articles/y-wing.md, ../../../wiki/articles/w-wing.md, ../../../wiki/articles/rectangle-elimination.md, ../../../wiki/articles/simple-colouring.md, ../../../wiki/articles/xyz-wing.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0050: Suchreihenfolge und JSON-Felder ab Nr. 6

## Frage

In welcher Reihenfolge werden Muster gesucht, die an kein einzelnes Haus gebunden sind, und wie beschreibt ein Schritt Zellen mit verschiedenen Aufgaben?

## Kontext

[REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) legt fest: Ziffern 1–9, dann Häuser; `zellen` zeilenweise sortiert. Das genügt ab Nr. 6 nicht:

- Bei Rechtecken und Flügeln gibt es kein Haus, nach dem gesucht wird.
- Die Lösungshilfe muss wissen, welche Zelle zum Beispiel die Angel eines Y-Wing ist.
- Simple Colouring braucht die Aufteilung der Kette in zwei Farben.

Herkunft: Anlegen der Artikel zu den schwierigen Strategien (2026-12-14).

## Optionen

1. Suche: Zifferngruppen aufsteigend, je Gruppe die Zellen des Musters in der Reihenfolge ihrer Aufgabe, jeweils zeilenweise (Einzelheiten in den Artikeln). JSON: `zellen` in der Reihenfolge der Aufgaben, dazu ein Feld `farben` nur für Simple Colouring.
2. Suche wie Option 1. JSON: `zellen` bleibt sortiert, ein neues Feld `rollen` ordnet jeder Zelle ihre Aufgabe zu.

**Empfehlung:** Option 1. Sie kommt mit einem zusätzlichen Feld aus und lässt die bisherigen Testfälle unverändert. So sind `solver`, Testfälle und Artikel umgesetzt. Option 2 ist ohne die Tabelle in REQ-0016 lesbar, macht aber jeden Schritt länger.

## Entscheidung

Option 1. Suchreihenfolgen stehen in den Artikeln der Strategien, Reihenfolge der Häuser und Zellen und das Feld `farben` in [REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md).
