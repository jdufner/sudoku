---
id: REQ-0008
titel: Import und Export
epic: EPIC-01
komponente: solver
status: entwurf
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-11
---

# REQ-0008: Import und Export

Rätsel können in der Kurzschreibweise importiert und exportiert werden.

## Akzeptanzkriterien

- Import einer Zeichenkette mit 81 Zeichen, leere Zellen als `.` oder `0`
- Export verwendet `.` für leere Zellen
- Ungültige Eingaben werden abgewiesen: falsches Format, Regelkonflikte der Vorgaben, unlösbare oder mehrdeutige Rätsel
- Der Schwierigkeitsgrad wird mit den implementierten Strategien bestimmt, sonst „unbekannt“

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [Kurzschreibweise](../articles/kurzschreibweise.md)
- [OPL-0024](../../ingest/3_processed/opl/opl-0024-pruefung-beim-import.md) Prüfung beim Import

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
