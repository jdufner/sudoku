---
id: OPL-0076
titel: Umfang von Cell und Unit Forcing Chains
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/cell-forcing-chains.md, ../../../wiki/articles/unit-forcing-chains.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md, ../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0076: Umfang von Cell und Unit Forcing Chains

## Frage

1. In welchen Varianten werden Nr. 38 und 39 umgesetzt?
2. Was geschieht mit den schon veröffentlichten extremen Rätseln?

## Kontext

[OPL-0066](opl-0066-umfang-der-extremen-strategien.md) hatte beide Strategien zurückgestellt; für die extremen Strategien gilt dort jeweils nur das Grundmuster. SudokuWiki beginnt mit zwei, drei oder vier Kandidaten einer Zelle oder drei oder vier Plätzen eines Hauses und lässt in den Ketten auch Gruppen und Almost Locked Sets zu.

Ab jetzt sind mehr Rätsel lösbar. Deshalb wählt der `generator` beim Grad „Extrem“ zum selben Startwert teilweise andere Rätsel: Von den veröffentlichten kämen für Januar 2027 noch 14 von 31 gleich heraus, für Februar 3 von 28. Leichte, mittlere und schwierige Rätsel bleiben gleich.

Herkunft: Auftrag des Menschen, mit Cell und Unit Forcing Chains weiterzumachen (2026-12-19).

## Optionen

Zu Frage 1:

- a) Genau drei Startkandidaten, Ketten aus einzelnen Zellen. Zwei deckt schon Nr. 32 ab, vier sind Nr. 41 (Quad Forcing Chains).
- b) Wie a), auch mit vier Startkandidaten; Nr. 41 entfiele.
- c) Wie SudokuWiki, mit Gruppen und Almost Locked Sets.

Zu Frage 2:

- a) Die Dateien bleiben, wie sie sind.
- b) Die extremen Rätsel für Januar und Februar neu erzeugen.

## Entscheidung

1a und 2a. 1a wendet den Grundsatz aus OPL-0066 an; das LLM hat die Variante bei der Umsetzung so gewählt. 2a, weil veröffentlichte Rätsel gleich bleiben sollen ([OPL-0074](opl-0074-extreme-raetsel-in-der-monatsdatei.md)).
