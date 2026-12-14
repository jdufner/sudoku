---
id: REQ-0012
titel: Zellen einfärben
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# REQ-0012: Zellen einfärben

Der Spieler kann Zellen farbig markieren.

## Akzeptanzkriterien

- Maximal 2 Farben pro Zelle; eine dritte ersetzt die älteste
- 9 Farben, je eine pro Feld des Ziffernblocks und Taste 1–9 (der Prototyp hatte 6)
- Die Ränder zwischen den Zellen bleiben auch bei eingefärbten Zellen sichtbar

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [REQ-0024 Zurücksetzen](req-0024-zuruecksetzen.md) Alle Farben löschen
- [REQ-0029 Kandidaten einfärben](req-0029-kandidaten-einfaerben.md)
- [OPL-0025](../../ingest/3_processed/opl/opl-0025-anzahl-der-farben.md) Anzahl der Farben zum Einfärben
- [OPL-0029](../../ingest/3_processed/opl/opl-0029-raender-eingefaerbter-zellen.md) Ränder eingefärbter Zellen
- [OPL-0037](../../ingest/3_processed/opl/opl-0037-ermitteln-und-dritte-farbe.md) Kandidaten ermitteln und dritte Farbe

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
