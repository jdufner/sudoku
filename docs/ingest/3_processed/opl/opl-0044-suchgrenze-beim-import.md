---
id: OPL-0044
titel: Suchgrenze beim Import
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0008-import-export.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0044: Suchgrenze beim Import

## Frage

Was geschieht, wenn die Prüfung eines importierten Rätsels sehr lange dauert?

## Kontext

[REQ-0008](../../../wiki/requirements/req-0008-import-export.md) verlangt, unlösbare und mehrdeutige Rätsel abzuweisen ([OPL-0024](opl-0024-pruefung-beim-import.md)). Das Backtracking lief ohne Grenze und blockierte die Oberfläche: Ein unlösbares Rätsel mit 17 Vorgaben war nach 45 Sekunden nicht geprüft.

Gemessene Suchschritte eindeutiger Rätsel: meist unter 10.000, das aufwendigste von 11 bekannten schweren Rätseln rund 122.000.

Herkunft: [Prüfung der Codestruktur des solver](../../../wiki/articles/pruefung-der-codestruktur.md) (2026-12-14).

## Optionen

1. Die Suche nach einer festen Zahl von Schritten abbrechen und das Rätsel mit eigener Meldung abweisen. Das Ergebnis ist auf jedem Gerät gleich.
2. Nach einer festen Zeit abbrechen. Ein langsames Gerät weist dann Rätsel ab, die ein schnelles annimmt.
3. Im Hintergrund (Web Worker) ohne Grenze prüfen.

**Empfehlung:** Option 1.

## Entscheidung

Option 1. Die Grenze liegt bei 200.000 Suchschritten (auf dem Entwicklungsrechner rund 1 bis 1,5 Sekunden). Die Meldung nennt als wahrscheinlichen Grund, dass das Rätsel nicht lösbar oder nicht eindeutig ist.
