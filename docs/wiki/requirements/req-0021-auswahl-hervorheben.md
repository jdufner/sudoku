---
id: REQ-0021
titel: Auswahl hervorheben
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: [gui-prototyp]
aktualisiert: 2026-12-22
---

# REQ-0021: Auswahl hervorheben

Zeile, Spalte und Block der ausgewählten Zelle werden hervorgehoben.

## Akzeptanzkriterien

- Zeile, Spalte und Block der ausgewählten Zelle sind sehr hellgelb hinterlegt, die Zelle selbst hat einen blauen Rahmen ([OPL-0069](../../ingest/3_processed/opl/opl-0069-hervorhebung-in-gelb.md))
- Die Hervorhebung ist ein- und ausschaltbar
- Unteroption „… nur bei gesetzten Ziffern“, anfangs aus und nur bei eingeschalteter Hervorhebung: Die Hervorhebung wandert nur, wenn der Spieler eine Zelle mit Ziffer (Vorgabe oder eigene) auswählt, und bleibt bei der Wahl leerer Zellen stehen. Bis dahin ist nichts hervorgehoben. Gleiche Ziffern und gesperrte Bereiche richten sich dann ebenfalls nach dieser Zelle; die aktive Wahl bei „Ziffer → Zelle“ geht vor. Der blaue Rahmen folgt weiter der Auswahl ([OPL-0089](../../ingest/3_processed/opl/opl-0089-hervorhebung-nur-bei-gesetzten-ziffern.md))

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Haus](../articles/haus.md)
- [OPL-0006](../../ingest/3_processed/opl/opl-0006-hervorhebungen-schaltbar.md) Hervorhebungen schaltbar
- [OPL-0089](../../ingest/3_processed/opl/opl-0089-hervorhebung-nur-bei-gesetzten-ziffern.md) Hervorhebung nur bei gesetzten Ziffern

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
