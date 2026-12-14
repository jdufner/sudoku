---
id: REQ-0017
titel: Strategien außerhalb des Browsers testbar
epic: EPIC-03
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# REQ-0017: Strategien außerhalb des Browsers testbar

Die TypeScript-Implementierung der Lösungsstrategien ist ohne Browser testbar.

## Akzeptanzkriterien

- Die Strategien haben keine Abhängigkeit zum DOM
- Die Tests laufen auf der Kommandozeile
- Umsetzung in TypeScript ohne UI-Framework mit Vite, Vitest, npm und aktueller Node-LTS
- Spielfeld, Regeln, Kandidaten und Strategien liegen in `solver/src/core` (ohne DOM), die Oberfläche in `solver/src/ui`

## Siehe auch

- [EPIC-03 Lösungsstrategien](epics/epic-03-loesungsstrategien.md)
- [OPL-0016](../../ingest/3_processed/opl/opl-0016-technologie-des-solver.md) Technologie und Projektstruktur des solver
- [Prüfung der Codestruktur des solver](../articles/pruefung-der-codestruktur.md)

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
