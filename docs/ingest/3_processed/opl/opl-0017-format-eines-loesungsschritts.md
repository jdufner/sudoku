---
id: OPL-0017
titel: Format und Reihenfolge eines Lösungsschritts
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md, ../../../wiki/requirements/req-0014-schrittweise-hilfe.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md, ../../../wiki/requirements/epics/epic-03-loesungsstrategien.md, ../../../wiki/articles/loesungsstrategien.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0017: Format und Reihenfolge eines Lösungsschritts

## Frage

Wie ist ein Lösungsschritt definiert, damit `solver` (TypeScript) und `generator` (Rust) dieselben Schritte liefern?

## Kontext

[REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) verlangt für dasselbe Rätsel dieselben Lösungsschritte. Dafür müssen beide Seiten gleich festlegen:

- **Inhalt eines Schritts:** Strategie (Nr. aus der [Übersicht](../../../wiki/articles/loesungsstrategien.md)), gesetzte Werte (Zelle, Ziffer), entfernte Kandidaten (Zelle, Ziffer), beteiligte Häuser und Zellen für die Erklärung ([REQ-0014](../../../wiki/requirements/req-0014-schrittweise-hilfe.md)).
- **Suchreihenfolge:** Greift eine Strategie an mehreren Stellen, muss feststehen, welcher Fund zuerst kommt. Ein Vorschlag: Strategien in der Reihenfolge der Übersicht ([REQ-0019](../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)); innerhalb einer Strategie Ziffern 1–9, Häuser in der Reihenfolge Zeilen 1–9, Spalten A–I, Blöcke 1–9; der erste Fund ist der Schritt und umfasst alle Eliminierungen dieses Musters.
- **Gemeinsame Testfälle:** Dateien mit Ausgangsstand (Ziffern, Kandidaten) und erwartetem Schritt, die beide Test-Suites lesen.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Wie im Kontext vorgeschlagen: Schritt als JSON-Format, feste Suchreihenfolge, gemeinsame Testfälle in einem Verzeichnis `testdaten/` im Repository.
2. Nur das Endergebnis vergleichen (Lösung und Schwierigkeitsgrad); die Schritte dürfen abweichen. Lockert REQ-0016.
3. Die Strategien nur in Rust implementieren und im `solver` per WebAssembly nutzen. Keine doppelte Implementierung, widerspricht aber dem Ansatz von REQ-0016 und REQ-0017 und der Projektbeschreibung (TypeScript).

**Empfehlung:** Option 1. Sie erfüllt REQ-0016 prüfbar; die gemeinsamen Testfälle sind zugleich die Spezifikation jeder Strategie (OPL-0019).

## Entscheidung

Option 1. Schritt als JSON-Format (Strategie, gesetzte Werte, entfernte Kandidaten, beteiligte Häuser und Zellen), feste Suchreihenfolge wie im Kontext, gemeinsame Testfälle in `testdaten/`.
