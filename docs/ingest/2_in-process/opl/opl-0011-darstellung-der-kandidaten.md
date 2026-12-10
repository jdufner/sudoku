---
id: OPL-0011
titel: Darstellung der Kandidaten
status: geklaert
quelle: gui-prototyp.html
betrifft: [../../../wiki/requirements/req-0011-kandidaten-anzeigen.md, ../../../wiki/articles/kandidat.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0011: Darstellung der Kandidaten

## Frage

Wie werden Kandidaten dargestellt, und wie hängen 3x3-Raster, Mittig und Rechts oben zusammen?

## Kontext

OPL-0001 legte Center- und Corner-Notation neben dem 3x3-Raster fest. Im Prototyp waren zunächst drei sich ausschließende Darstellungen wählbar. Quelle: [gui-prototyp.html](../../3_processed/gui-prototyp.html).

## Optionen

1. Drei sich ausschließende Darstellungen
2. Entweder 3x3-Raster oder Mittig und Rechts oben gleichzeitig

**Empfehlung:** Option 2.

## Entscheidung

Option 2. Mittig und Rechts oben sind gleichzeitig in einer Zelle sichtbar. Die Kandidaten im 3x3-Raster und rechts oben sind dieselben und wandern beim Umschalten. Mittig ist eine zusätzliche Gruppe, im 3x3-Raster ausgeblendet, aber erhalten. Präzisiert OPL-0001.
