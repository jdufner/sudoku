---
id: OPL-0079
titel: Umfang von Exocet
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/exocet.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0079: Umfang von Exocet

## Frage

1. Welche Regeln werden umgesetzt?
2. An welcher Stelle wird Nr. 29 gesucht?

## Kontext

[OPL-0066](opl-0066-umfang-der-extremen-strategien.md) hatte Nr. 29 zurückgestellt. SudokuWiki bezeichnet die eigene Beschreibung als unvollständig, und in den Kommentaren dort ist umstritten, was die Bedingung „höchstens zweimal“ genau verlangt. Die Bedingungen sind deshalb im Artikel eigens begründet.

Gemessen: In 3 von 96.000 zufälligen minimalen Rätseln kommt der Exocet vor. Eines der schweren Rätsel von SudokuWiki lässt sich nur mit ihm lösen. Das mit „???“ markierte Rätsel der Sammlung enthält einen Exocet, bleibt aber ungelöst. In den 236 schon veröffentlichten Rätseln für Januar und Februar 2027 kommt er nicht vor.

Herkunft: Auftrag des Menschen, Nr. 29 umzusetzen (2026-12-19).

## Optionen

Zu Frage 1:

- a) Nur die Grundregel: Aus den Zielzellen entfallen alle Kandidaten, die keine Basisziffern sind.
- b) Auch die Regeln, die einzelne Basisziffern ausschließen, und der Double Exocet.

Zu Frage 2:

- a) Nach der Nummer, also nach Nr. 27 und vor Nr. 32.
- b) Nach den übrigen extremen Strategien.

## Entscheidung

1a und 2a; das LLM hat es bei der Umsetzung so gewählt. 1a nach dem Grundsatz aus OPL-0066, jeweils nur das Grundmuster umzusetzen; Regeln, die einzelne Basisziffern ausschließen, lösten in der Probe kein weiteres Rätsel. 2a, weil Exocet sonst kaum je als Tipp vorkäme. Die Suchreihenfolge im Grad „Extrem“ ist damit 30, 31, 27, 29, 32, 33, 35, 34, 38, 39, 41, 28.
