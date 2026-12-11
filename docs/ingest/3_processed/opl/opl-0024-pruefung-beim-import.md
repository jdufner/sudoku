---
id: OPL-0024
titel: Prüfung beim Import
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0008-import-export.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0024: Prüfung beim Import

## Frage

Was wird beim Import eines Rätsels geprüft, und welchen Schwierigkeitsgrad erhält es?

## Kontext

[REQ-0008](../../../wiki/requirements/req-0008-import-export.md) verlangt, ungültige Eingaben abzuweisen, ohne festzulegen, was ungültig ist: nur das Format (81 Zeichen), auch Regelkonflikte der Vorgaben oder auch Lösbarkeit und Eindeutigkeit. Offen ist auch der Grad eines importierten Rätsels ([REQ-0019](../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)).

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Format, Regelkonflikte und eindeutige Lösbarkeit prüfen (Backtracking, Sekundenbruchteile); unlösbare oder mehrdeutige Rätsel abweisen. Den Grad mit den implementierten Strategien bestimmen, sonst „unbekannt“.
2. Nur Format und Regelkonflikte prüfen; mehrdeutige Rätsel zulassen, die Lösungshilfe ist dann eingeschränkt.
3. Wie Option 1, mehrdeutige Rätsel aber mit Warnung zulassen.

**Empfehlung:** Option 1. Lösungshilfe und Fehlerprüfung setzen eine eindeutige Lösung voraus.

## Entscheidung

Option 1. Format, Regelkonflikte und eindeutige Lösbarkeit prüfen; unlösbare oder mehrdeutige Rätsel abweisen. Grad mit den implementierten Strategien, sonst „unbekannt“.
