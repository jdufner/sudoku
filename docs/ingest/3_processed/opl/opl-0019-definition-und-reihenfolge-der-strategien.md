---
id: OPL-0019
titel: Definition und Umsetzungsreihenfolge der Strategien
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0015-loesungsstrategien-implementieren.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/articles/schwierigkeitsgrade.md, ../../../wiki/requirements/epics/epic-03-loesungsstrategien.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0019: Definition und Umsetzungsreihenfolge der Strategien

## Frage

Wie werden die 42 Strategien für die Umsetzung definiert, und in welcher Reihenfolge werden sie umgesetzt?

## Kontext

Die [Übersicht](../../../wiki/articles/loesungsstrategien.md) nennt je Strategie nur Name, [Schwierigkeitsgrad](../../../wiki/articles/schwierigkeitsgrade.md) und einen Link auf sudokuwiki.org. Eine eigene Definition und Testrätsel fehlen. [REQ-0015](../../../wiki/requirements/req-0015-loesungsstrategien-implementieren.md) verlangt alle 42 Strategien.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Je Strategie ein Wiki-Artikel (`typ: strategie`) mit Muster, Eliminierung und mindestens einem Testfall im Format aus OPL-0017, angelegt per Ingest vor der Umsetzung. Umsetzung in Ausbaustufen nach Schwierigkeitsgrad: zuerst Leicht (Nr. 1–5), dann Schwierig, Teuflisch, Extrem. Ein Backtracking-Löser liefert von Anfang an die Lösung (für Prüfungen, OPL-0023, OPL-0024).
2. Direkt nach sudokuwiki.org umsetzen und die Wiki-Artikel nachziehen.
3. Zuerst alle 42 Artikel, dann die Umsetzung.

**Empfehlung:** Option 1. Jede Ausbaustufe ist für sich spielbar und testbar; das Wiki bleibt die Quelle für TypeScript und Rust.

## Entscheidung

Option 1. Je Strategie ein Wiki-Artikel mit Muster, Eliminierung, Testfall und Hilfestufen, angelegt vor der Umsetzung. Umsetzung in Ausbaustufen nach Schwierigkeitsgrad, zuerst Leicht (Nr. 1–5). Ein Backtracking-Löser liefert von Anfang an die Lösung.
