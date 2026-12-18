---
id: OPL-0068
titel: Gemeinsame Version nach Datum
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0020-monatliches-release.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0018-generierung-in-rust.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0068: Gemeinsame Version nach Datum

## Frage

Erhalten `solver` und `generator` dieselbe oder getrennte Versionsnummern, und nach welchem Schema?

## Kontext

Beide trugen nur den Platzhalter `0.0.0`. Sie müssen dieselben Strategien enthalten ([REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md)); veröffentlicht wird nur der `solver`, einmal im Monat mit neuen Rätseln ([REQ-0020](../../../wiki/requirements/req-0020-monatliches-release.md)).

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

1. Gemeinsame Version nach Datum, z. B. `2026.12.0`.
2. Gemeinsame semantische Version, z. B. `1.0.0`.
3. Getrennte Versionen.

**Empfehlung:** Option 1. Gleiche Version heißt gleiche Strategien und Grade. Das Datum zeigt das Alter der App und passt zum monatlichen Release. Nachteil: Die Version des `generator` steigt auch, wenn sich nur die Oberfläche ändert.

## Entscheidung

Option 1:

- Schema `JJJJ.M.N`: Jahr, Monat ohne führende Null und laufende Nummer im Monat ab 0
- Erhöht wird sie je Veröffentlichung, nicht je Commit; der veröffentlichte Commit erhält das Git-Tag `vJJJJ.M.N`
- Sie steht in `solver/package.json` und `generator/Cargo.toml`; ein Test im `solver` prüft, dass beide übereinstimmen
- Der `solver` zeigt sie am Ende der Seitenleiste, auf dem Handy unter „Ansicht“; der `generator` nennt sie mit `--version`
- Die Version des Spielstands ([OPL-0045](opl-0045-version-des-spielstands.md)) ist davon unabhängig
