---
id: REQ-0016
titel: Gleiche Strategien in solver und generator
epic: EPIC-03
komponente: beide
status: entwurf
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-11
---

# REQ-0016: Gleiche Strategien in solver und generator

solver (TypeScript) und generator (Rust) implementieren dieselben Lösungsstrategien mit gleichem Ergebnis.

## Akzeptanzkriterien

- Für dasselbe Rätsel liefern beide Implementierungen dieselben Lösungsschritte
- Ein Lösungsschritt ist als JSON beschrieben: Strategie (Nr. der Übersicht), gesetzte Werte (Zelle, Ziffer), entfernte Kandidaten (Zelle, Ziffer), beteiligte Häuser und Zellen
- Feste Suchreihenfolge: Strategien in der Reihenfolge der Übersicht; innerhalb einer Strategie Ziffern 1–9, Häuser in der Reihenfolge Zeilen 1–9, Spalten A–I, Blöcke 1–9; der erste Fund ist der Schritt und umfasst alle Eliminierungen dieses Musters
- Gemeinsame Testfälle (Ausgangsstand und erwarteter Schritt) liegen in `testdaten/` und werden von beiden Test-Suites gelesen

## Siehe auch

- [EPIC-03 Lösungsstrategien](epics/epic-03-loesungsstrategien.md)
- [Lösungsstrategien](../articles/loesungsstrategien.md)
- [OPL-0017](../../ingest/3_processed/opl/opl-0017-format-eines-loesungsschritts.md) Format und Reihenfolge eines Lösungsschritts

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
