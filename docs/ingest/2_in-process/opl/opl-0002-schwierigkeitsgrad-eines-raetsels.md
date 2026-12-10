---
id: OPL-0002
titel: Bestimmung des Schwierigkeitsgrads eines Rätsels
status: geklaert
quelle: Sudoku.md
betrifft: [../../../wiki/articles/schwierigkeitsgrade.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0002: Bestimmung des Schwierigkeitsgrads eines Rätsels

## Frage

Wie wird der Schwierigkeitsgrad eines einzelnen Rätsels bestimmt?

## Kontext

[Sudoku.md](../../3_processed/Sudoku.md) ordnet die Lösungsstrategien Schwierigkeitsgraden zu („Leicht: 1-5“ usw.) und sagt: „Je höher der Schwierigkeitsgrad desto fortgeschrittenere Lösungsstrategien müssen angewendet werden.“ Wie daraus der Grad eines Rätsels folgt, steht nicht da.

## Optionen

1. Der Grad der schwierigsten Strategie, die zur Lösung mindestens nötig ist, wenn immer die einfachste anwendbare Strategie zuerst angewendet wird.
2. Zusätzlich die Anzahl der Anwendungen schwieriger Strategien berücksichtigen (Punktesystem).

**Empfehlung:** Option 1, weil sie einfach, reproduzierbar und mit der Quelle vereinbar ist.

## Entscheidung

Option 1. Der Schwierigkeitsgrad eines Rätsels ist der Grad der schwierigsten Strategie, die zur Lösung nötig ist, wenn immer die einfachste anwendbare Strategie zuerst angewendet wird. Ein Punktesystem wird nicht verwendet.
