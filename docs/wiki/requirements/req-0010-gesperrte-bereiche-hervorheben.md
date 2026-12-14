---
id: REQ-0010
titel: Gesperrte Bereiche hervorheben
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung, gui-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0010: Gesperrte Bereiche hervorheben

Die Bereiche, in denen die ausgewählte Ziffer nicht mehr gesetzt werden kann, werden durch ein X markiert.

## Akzeptanzkriterien

- Nach Auswahl einer Ziffer sind alle leeren Zellen, in denen sie nicht mehr stehen kann, mit einem dünnen, hellen X markiert
- Zellen mit Ziffer werden nicht markiert
- Kandidaten unter dem X bleiben lesbar
- Das X ist auf jedem Hintergrund erkennbar (eingefärbte Zellen, Hervorhebung, hellgraue Blöcke)
- Ein- und ausschaltbar

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Haus](../articles/haus.md)
- [OPL-0006](../../ingest/3_processed/opl/opl-0006-hervorhebungen-schaltbar.md) Hervorhebungen schaltbar
- [OPL-0030](../../ingest/3_processed/opl/opl-0030-darstellung-gesperrter-bereiche.md) Darstellung gesperrter Bereiche

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- [GUI-Prototyp](../articles/gui-prototyp.md)
