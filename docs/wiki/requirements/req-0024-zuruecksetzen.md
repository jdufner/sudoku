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

Der Spieler kann Kandidaten, Kandidaten und gesetzte Ziffern oder Farben auf einmal löschen.

## Akzeptanzkriterien

- „Alle Kandidaten löschen“ entfernt alle Kandidaten (Raster bzw. rechts oben und mittig)
- „Kandidaten und gesetzte Ziffern löschen“ entfernt zusätzlich alle selbst gesetzten Ziffern
- „Alle Farben löschen“ entfernt alle Einfärbungen der Zellen
- Vorgegebene Ziffern bleiben; die ersten beiden Funktionen lassen Farben stehen
- Alle drei Funktionen sind ein Schritt für „Rückgängig“ und brauchen keine Sicherheitsabfrage

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0012 Zellen einfärben](req-0012-zellen-einfaerben.md)
- [OPL-0010](../../ingest/2_in-process/opl/opl-0010-loeschen-und-zuruecksetzen.md) Löschen und Zurücksetzen
- [OPL-0013](../../ingest/2_in-process/opl/opl-0013-farben-beim-zuruecksetzen.md) Farben beim Zurücksetzen (geklärt)

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
