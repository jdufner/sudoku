---
id: REQ-0011
titel: Kandidaten anzeigen
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung, gui-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0011: Kandidaten anzeigen

Der Spieler kann Kandidaten in Zellen notieren und anzeigen.

## Akzeptanzkriterien

- Zwei umschaltbare Darstellungen: „3x3-Raster“ oder „Mittig / Rechts oben“
- Bei „Mittig / Rechts oben“ sind Kandidaten mittig in der Zelle (Center-Notation) und rechts oben (Corner-Notation) gleichzeitig sichtbar und farblich unterschieden
- Die Kandidaten im 3x3-Raster und rechts oben sind dieselben; beim Umschalten wandern sie zwischen beiden Darstellungen
- Die Kandidaten mittig sind eine zusätzliche Gruppe; im 3x3-Raster sind sie ausgeblendet, bleiben aber erhalten und lassen sich dort nicht einfärben ([REQ-0029](req-0029-kandidaten-einfaerben.md))
- Die Notizen dürfen unvollständig sein; die Lösungshilfe rechnet mit einer eigenen Liste ([REQ-0014](req-0014-schrittweise-hilfe.md))
- Automatisch ermittelte Kandidaten erscheinen im 3x3-Raster bzw. rechts oben
- Eine gesetzte Ziffer entfernt alle Kandidaten ihrer Zelle und sich selbst aus den Kandidaten aller Zellen im selben [Haus](../articles/haus.md), in beiden Gruppen; „Rückgängig“ stellt sie wieder her
- Präzisiert [OPL-0001](../../ingest/3_processed/opl/opl-0001-kandidaten-anzeige.md) durch [OPL-0011](../../ingest/3_processed/opl/opl-0011-darstellung-der-kandidaten.md): Raster und Center-/Corner-Notation sind keine drei unabhängigen Darstellungen

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Kandidat](../articles/kandidat.md)
- [REQ-0029 Kandidaten einfärben](req-0029-kandidaten-einfaerben.md)
- [OPL-0001](../../ingest/3_processed/opl/opl-0001-kandidaten-anzeige.md) Bedeutung von „mittig und rechts oben“ (geklärt)
- [OPL-0011](../../ingest/3_processed/opl/opl-0011-darstellung-der-kandidaten.md) Darstellung der Kandidaten (geklärt)
- [OPL-0036](../../ingest/3_processed/opl/opl-0036-wirkung-gesetzter-ziffern.md) Wirkung gesetzter Ziffern
- [OPL-0041](../../ingest/3_processed/opl/opl-0041-mittige-kandidaten-im-raster-einfaerben.md) Mittige Kandidaten im 3x3-Raster einfärben
- [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md) Kandidaten der Lösungshilfe und Notizen des Spielers

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- [GUI-Prototyp](../articles/gui-prototyp.md)
