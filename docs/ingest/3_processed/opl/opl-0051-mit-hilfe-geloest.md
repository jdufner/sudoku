---
id: OPL-0051
titel: Mit Hilfe gelöste Rätsel
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0014-schrittweise-hilfe.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md, ../../../wiki/requirements/req-0007-bisherige-spiele.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0051: Mit Hilfe gelöste Rätsel

## Frage

Ab wann gilt ein Rätsel als mit Hilfe gelöst, und was wird dazu gespeichert?

## Kontext

Die Lösungshilfe ([REQ-0014](../../../wiki/requirements/req-0014-schrittweise-hilfe.md)) nennt nacheinander die Strategie, den Ort und das Muster mit den Kandidaten. Die Grenze soll sich später noch ändern lassen.

Herkunft: Wunsch nach der Umsetzung der schwierigen Strategien (2026-12-14).

## Optionen

1. Nur speichern, ob Hilfe genutzt wurde (ja oder nein).
2. Die höchste gesehene Stufe speichern und daraus ableiten, ob sie als Hilfe zählt.

**Empfehlung:** Option 2. Nach einer Änderung der Grenze stimmen auch die schon gespeicherten Spiele.

## Entscheidung

Als Hilfe zählt, wenn ein Kandidat genannt wurde; die Nennung der Strategie allein zählt nicht. Gespeichert wird nach Option 2. Der Ort (Stufe 2a) nennt keinen bestimmten Kandidaten und zählt deshalb ebenfalls nicht. Die Grenze steht im `solver` an einer Stelle (`ZAEHLT_AB` in `core/hilfe.ts`).
