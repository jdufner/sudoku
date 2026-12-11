---
id: REQ-0014
titel: Schrittweise Lösungshilfe
epic: EPIC-02
komponente: solver
status: entwurf
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-11
---

# REQ-0014: Schrittweise Lösungshilfe

Das Spiel hilft schrittweise beim nächsten Lösungsschritt: dem Eliminieren von Kandidaten oder dem Setzen eines Werts.

## Akzeptanzkriterien

- Die Hilfe ist mehrstufig: 1. Nennung der Lösungsstrategie; 2. Nennung der betroffenen Häuser und des Kandidaten bzw. Werts (diese Stufe kann noch geteilt werden); 3. Eliminieren der Kandidaten bzw. Setzen des Werts
- Stufen und Darstellung werden je Strategie im Strategie-Artikel festgelegt ([REQ-0015](req-0015-loesungsstrategien-implementieren.md))
- Grundlage sind die Kandidaten des Spielers; leere Zellen ohne Kandidaten werden vorher automatisch ermittelt ([REQ-0013](req-0013-kandidaten-automatisch-ermitteln.md))
- Weicht eine gesetzte Ziffer von der Lösung ab oder fehlt ein richtiger Kandidat, meldet die Hilfe zuerst diesen Fehler

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Lösungsstrategien](../articles/loesungsstrategien.md)
- [Haus](../articles/haus.md)
- [OPL-0018](../../ingest/3_processed/opl/opl-0018-umfang-der-loesungshilfe.md) Umfang der schrittweisen Lösungshilfe

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
