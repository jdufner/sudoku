---
id: OPL-0041
titel: Mittige Kandidaten im 3x3-Raster einfärben
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0029-kandidaten-einfaerben.md, ../../../wiki/requirements/req-0011-kandidaten-anzeigen.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0041: Mittige Kandidaten im 3x3-Raster einfärben

## Frage

Wirkt die Kandidatenfarbe im 3x3-Raster auch auf Kandidaten, die nur mittig notiert und dort ausgeblendet sind?

## Kontext

Nach [REQ-0029](../../../wiki/requirements/req-0029-kandidaten-einfaerben.md) wirkt die Farbe in allen markierten Zellen, die den Kandidaten enthalten. Nach [REQ-0011](../../../wiki/requirements/req-0011-kandidaten-anzeigen.md) sind mittige Kandidaten im 3x3-Raster ausgeblendet, bleiben aber erhalten. Die Implementierung färbt nur sichtbare Kandidaten: Ist ein Kandidat nur mittig notiert, bleibt er im Raster ungefärbt, und der Hinweis nennt ihn als nicht vorhanden.

Herkunft: Abgleich der Implementierung des `solver` mit den Anforderungen (2026-12-14).

## Optionen

1. Verhalten der Implementierung übernehmen: Nur sichtbare Kandidaten werden eingefärbt.
2. Auch ausgeblendete Kandidaten einfärben; die Farbe erscheint erst bei „Mittig / Rechts oben“.

**Empfehlung:** Option 1. Eine Eingabe ohne sichtbare Wirkung wäre verwirrend.

## Entscheidung

Option 1. Nur sichtbare Kandidaten werden eingefärbt; nur mittig notierte bleiben im 3x3-Raster ungefärbt.
