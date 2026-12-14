---
id: REQ-0024
titel: Zurücksetzen
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [gui-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0024: Zurücksetzen

Der Spieler kann Kandidaten, Kandidaten und gesetzte Ziffern oder Farben auf einmal löschen.

## Akzeptanzkriterien

- „Alle Kandidaten löschen“ entfernt alle Kandidaten (Raster bzw. rechts oben und mittig) samt ihren Farben
- „Kandidaten und gesetzte Ziffern löschen“ entfernt zusätzlich alle selbst gesetzten Ziffern
- Beide heben auch die Ausschlüsse der Lösungshilfe auf ([REQ-0014](req-0014-schrittweise-hilfe.md))
- „Alle Farben löschen“ entfernt alle Einfärbungen der Zellen und Kandidaten
- Vorgegebene Ziffern bleiben; die ersten beiden Funktionen lassen die Farben der Zellen stehen
- Alle drei Funktionen sind ein Schritt für „Rückgängig“ und brauchen keine Sicherheitsabfrage

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0012 Zellen einfärben](req-0012-zellen-einfaerben.md)
- [REQ-0029 Kandidaten einfärben](req-0029-kandidaten-einfaerben.md)
- [OPL-0010](../../ingest/3_processed/opl/opl-0010-loeschen-und-zuruecksetzen.md) Löschen und Zurücksetzen
- [OPL-0013](../../ingest/3_processed/opl/opl-0013-farben-beim-zuruecksetzen.md) Farben beim Zurücksetzen (geklärt)
- [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md) Kandidaten der Lösungshilfe und Notizen des Spielers

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
