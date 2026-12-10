---
id: REQ-0024
titel: Zurücksetzen
epic: EPIC-01
komponente: solver
status: entwurf
quellen: [gui-prototyp]
aktualisiert: 2026-12-10
---

# REQ-0024: Zurücksetzen

Der Spieler kann Kandidaten oder Kandidaten und gesetzte Ziffern auf einmal löschen.

## Akzeptanzkriterien

- „Alle Kandidaten löschen“ entfernt alle Kandidaten (Raster bzw. rechts oben und mittig)
- „Kandidaten und gesetzte Ziffern löschen“ entfernt zusätzlich alle selbst gesetzten Ziffern
- Vorgegebene Ziffern bleiben
- Beide Funktionen sind ein Schritt für „Rückgängig“ und brauchen keine Sicherheitsabfrage
- Umgang mit Farben offen, siehe OPL-0013

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [OPL-0010](../../ingest/2_in-process/opl/opl-0010-loeschen-und-zuruecksetzen.md) Löschen und Zurücksetzen
- [OPL-0013](../../ingest/2_in-process/opl/opl-0013-farben-beim-zuruecksetzen.md) Farben beim Zurücksetzen (offen)

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
