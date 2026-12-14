---
id: REQ-0013
titel: Kandidaten automatisch ermitteln
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# REQ-0013: Kandidaten automatisch ermitteln

Das Spiel kann die Kandidaten aller leeren Zellen automatisch ermitteln.

## Akzeptanzkriterien

- Kandidaten entsprechen den nach den Spielregeln möglichen Ziffern
- Die ermittelten Kandidaten ersetzen die im 3x3-Raster bzw. rechts oben, auch von Hand entfernte; die mittigen bleiben unverändert ([REQ-0011](req-0011-kandidaten-anzeigen.md))
- Ausschlüsse der Lösungshilfe werden dabei aufgehoben ([REQ-0014](req-0014-schrittweise-hilfe.md))
- Das Ermitteln ist ein Schritt für „Rückgängig“ ([REQ-0005](req-0005-rueckgaengig.md))

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Kandidat](../articles/kandidat.md)
- [Spielregeln](../articles/spielregeln.md)
- [OPL-0037](../../ingest/3_processed/opl/opl-0037-ermitteln-und-dritte-farbe.md) Kandidaten ermitteln und dritte Farbe
- [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md) Kandidaten der Lösungshilfe und Notizen des Spielers

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
