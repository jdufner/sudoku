---
id: REQ-0025
titel: Zellen leeren
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [gui-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0025: Zellen leeren

Der Spieler leert die markierten Zellen. Anders als „Rückgängig“, das den letzten Zug zurücknimmt, wirkt „Löschen“ auf die Markierung.

## Akzeptanzkriterien

- „Löschen“ (Taste Entf) entfernt Ziffer, Kandidaten und Farben der markierten Zellen
- Vorgegebene Ziffern bleiben
- Das Leeren ist rückgängig machbar

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0005 Rückgängig](req-0005-rueckgaengig.md)
- [REQ-0028 Vollständige Ziffern deaktivieren](req-0028-vollstaendige-ziffern-deaktivieren.md)
- [OPL-0010](../../ingest/3_processed/opl/opl-0010-loeschen-und-zuruecksetzen.md) Löschen und Zurücksetzen

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
