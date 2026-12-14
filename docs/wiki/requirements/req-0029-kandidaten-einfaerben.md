---
id: REQ-0029
titel: Kandidaten einfärben
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: []
aktualisiert: 2026-12-14
---

# REQ-0029: Kandidaten einfärben

Der Spieler kann einzelne Kandidaten farbig markieren, unabhängig von der Farbe der Zelle.

## Akzeptanzkriterien

- Eigener Modus „Kandidatenfarbe“: Zellen markieren, Kandidat im Ziffernblock wählen, dann Farbe im Ziffernblock wählen
- Bei „Ziffer → Zelle“ werden zuerst Kandidat und Farbe gewählt, dann die Zellen
- Die Farbe wirkt in allen markierten Zellen, die den Kandidaten enthalten; andere Zellen bleiben unverändert
- Nur sichtbare Kandidaten werden eingefärbt: Ein nur mittig notierter Kandidat bleibt im 3x3-Raster ungefärbt
- Höchstens eine Farbe je Kandidat: Eine neue Farbe ersetzt die alte, dieselbe Farbe erneut gewählt entfernt sie
- Dieselben 9 Farben wie beim Einfärben von Zellen ([REQ-0012](req-0012-zellen-einfaerben.md))
- Die Farbe ist in beiden Darstellungen sichtbar (3x3-Raster und Mittig / Rechts oben) und bleibt beim Umschalten erhalten
- Der eingefärbte Kandidat bleibt auch in einer eingefärbten Zelle lesbar und erkennbar
- Wird der Kandidat entfernt, entfällt auch seine Farbe
- Einfärben ist rückgängig machbar und wird mit dem Spielstand gespeichert

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Kandidat](../articles/kandidat.md)
- [REQ-0005 Rückgängig](req-0005-rueckgaengig.md)
- [REQ-0006 Spielstand speichern](req-0006-spielstand-speichern.md)
- [REQ-0011 Kandidaten anzeigen](req-0011-kandidaten-anzeigen.md)
- [REQ-0012 Zellen einfärben](req-0012-zellen-einfaerben.md)
- [REQ-0024 Zurücksetzen](req-0024-zuruecksetzen.md)
- [REQ-0026 Aufbau der Spieloberfläche](req-0026-aufbau-der-spieloberflaeche.md)
- [OPL-0035](../../ingest/3_processed/opl/opl-0035-tastenkuerzel-kandidatenfarbe.md) Tastenkürzel für den Modus „Kandidatenfarbe“
- [OPL-0041](../../ingest/3_processed/opl/opl-0041-mittige-kandidaten-im-raster-einfaerben.md) Mittige Kandidaten im 3x3-Raster einfärben

## Quellen

- Anforderung des Menschen vom 2026-12-13, siehe [OPL-0034](../../ingest/3_processed/opl/opl-0034-kandidaten-einfaerben.md) Kandidaten einfärben
