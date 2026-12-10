---
id: OPL-0003
titel: Fehlerhafte Links in der Liste der Lösungsstrategien
status: geklaert
quelle: Sudoku.md
betrifft: [../../../wiki/articles/loesungsstrategien.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0003: Fehlerhafte Links in der Liste der Lösungsstrategien

## Frage

Welche Strategien bzw. Links sind gemeint?

## Kontext

In [Sudoku.md](../../3_processed/Sudoku.md), Abschnitt „Lösungsstrategien“:

1. Nr. 41 „Quad Forcing Chains“ verlinkt auf `Cell_Forcing_Chains`, denselben Link wie Nr. 38.
2. Nr. 2 „Hidden Pairs“ und Nr. 14 „Hidden Quads“ verlinken beide auf `Hidden_Candidates#NP`; Nr. 5 „Hidden Triples“ nutzt dagegen `#HT`.

## Optionen

1. Links korrigieren (vermutlich `#HP` und `#HQ`; für Nr. 41 die richtige Seite recherchieren) und Nr. 41 beibehalten.
2. Links korrigieren und Nr. 41 streichen, falls „Quad Forcing Chains“ keine eigenständige Strategie ist.

**Empfehlung:** Option 1, nach Prüfung auf sudokuwiki.org.

## Entscheidung

Option 1. Geprüft auf sudokuwiki.org am 2026-12-10: Die Seite `Hidden_Candidates` hat die Anker `#HT` und `#HQ`; Hidden Pairs stehen ohne eigenen Anker am Seitenanfang. Die Seite `Quad_Forcing_Chains` existiert; im Solver von sudokuwiki.org ist sie eine eigene Strategie, die zuletzt geprüft wird.

- Nr. 2 Hidden Pairs → <https://www.sudokuwiki.org/Hidden_Candidates>
- Nr. 14 Hidden Quads → <https://www.sudokuwiki.org/Hidden_Candidates#HQ>
- Nr. 41 Quad Forcing Chains → <https://www.sudokuwiki.org/Quad_Forcing_Chains>, bleibt als eigene Strategie in der Liste
