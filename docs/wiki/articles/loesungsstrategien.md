---
titel: Lösungsstrategien
typ: strategie
tags: [strategie, uebersicht]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-11
---

# Lösungsstrategien

Übersicht der 42 Lösungsstrategien, die `solver` und `generator` implementieren sollen, sortiert nach Schwierigkeit. Die Strategien eliminieren [Kandidaten](kandidat.md) oder setzen Ziffern. Die Zuordnung zu den [Schwierigkeitsgraden](schwierigkeitsgrade.md) folgt der Nummerierung.

Einzelne Strategien haben noch keine eigene Seite. Vor ihrer Umsetzung erhält jede Strategie einen Artikel mit Muster, Eliminierung, Testfall und den Stufen der Lösungshilfe ([REQ-0015](../requirements/req-0015-loesungsstrategien-implementieren.md)).

| Nr. | Strategie | Grad | Referenz |
|---|---|---|---|
| 1 | Singles | Leicht | [Getting_Started](https://www.sudokuwiki.org/Getting_Started) |
| 2 | Naked Pairs + Hidden Pairs | Leicht | [Naked_Candidates#NP](https://www.sudokuwiki.org/Naked_Candidates#NP) / [Hidden_Candidates](https://www.sudokuwiki.org/Hidden_Candidates) |
| 3 | Pointing Pairs | Leicht | [Intersection_Removal](https://www.sudokuwiki.org/Intersection_Removal) |
| 4 | Box/Line Reduction | Leicht | [Intersection_Removal#LBR](https://www.sudokuwiki.org/Intersection_Removal#LBR) |
| 5 | Naked Triples + Hidden Triples | Leicht | [Naked_Candidates#NT](https://www.sudokuwiki.org/Naked_Candidates#NT) / [Hidden_Candidates#HT](https://www.sudokuwiki.org/Hidden_Candidates#HT) |
| 6 | BUG+1 | Schwierig | [BUG](https://www.sudokuwiki.org/BUG) |
| 7 | X-Wing | Schwierig | [X_Wing_Strategy](https://www.sudokuwiki.org/X_Wing_Strategy) |
| 8 | Unique Rectangles 1 | Schwierig | [Unique_Rectangles](https://www.sudokuwiki.org/Unique_Rectangles) |
| 9 | Chute Remote Pairs | Schwierig | [Chute_Remote_Pairs](https://www.sudokuwiki.org/Chute_Remote_Pairs) |
| 10 | Y-Wing | Schwierig | [Y_Wing_Strategy](https://www.sudokuwiki.org/Y_Wing_Strategy) |
| 11 | W-Wing | Schwierig | [W_Wing_Strategy](https://www.sudokuwiki.org/W_Wing_Strategy) |
| 12 | Rectangle Elimination | Schwierig | [Rectangle_Elimination](https://www.sudokuwiki.org/Rectangle_Elimination) |
| 13 | Simple Colouring | Schwierig | [Simple_Colouring](https://www.sudokuwiki.org/Simple_Colouring) |
| 14 | Naked Quads + Hidden Quads | Schwierig | [Naked_Candidates#NQ](https://www.sudokuwiki.org/Naked_Candidates#NQ) / [Hidden_Candidates#HQ](https://www.sudokuwiki.org/Hidden_Candidates#HQ) |
| 15 | Swordfish | Schwierig | [Sword_Fish_Strategy](https://www.sudokuwiki.org/Sword_Fish_Strategy) |
| 16 | XYZ-Wing | Schwierig | [XYZ_Wing](https://www.sudokuwiki.org/XYZ_Wing) |
| 17 | X-Cycles | Teuflisch | [X_Cycles](https://www.sudokuwiki.org/X_Cycles) |
| 18 | XY-Chain | Teuflisch | [XY_Chains](https://www.sudokuwiki.org/XY_Chains) |
| 19 | 3D Medusa | Teuflisch | [3D_Medusa](https://www.sudokuwiki.org/3D_Medusa) |
| 20 | Jellyfish | Teuflisch | [Jelly_Fish_Strategy](https://www.sudokuwiki.org/Jelly_Fish_Strategy) |
| 21 | Unique Rectangles 2+ | Teuflisch | [Unique_Rectangles](https://www.sudokuwiki.org/Unique_Rectangles) |
| 22 | Various static patterns | Teuflisch | [Static_Patterns](https://www.sudokuwiki.org/Static_Patterns) |
| 23 | Extended Unique Rectangles | Teuflisch | [Extended_Unique_Rectangles](https://www.sudokuwiki.org/Extended_Unique_Rectangles) |
| 24 | Hidden Unique Rectangles | Teuflisch | [Hidden_Unique_Rectangles](https://www.sudokuwiki.org/Hidden_Unique_Rectangles) |
| 25 | WXYZ-Wing | Teuflisch | [WXYZ_Wing](https://www.sudokuwiki.org/WXYZ_Wing) |
| 26 | Aligned Pair Exclusion | Teuflisch | [Aligned_Pair_Exclusion](https://www.sudokuwiki.org/Aligned_Pair_Exclusion) |
| 27 | Grouped X-Cycles | Extrem | [Grouped_X_Cycles](https://www.sudokuwiki.org/Grouped_X_Cycles) |
| 28 | Forcing Nets | Extrem | [Forcing_Nets](https://www.sudokuwiki.org/Forcing_Nets) |
| 29 | Exocet | Extrem | [Exocet](https://www.sudokuwiki.org/Exocet) |
| 30 | Finned X-Wing | Extrem | [Finned_X_Wing](https://www.sudokuwiki.org/Finned_X_Wing) |
| 31 | Finned Swordfish | Extrem | [Finned_Swordfish](https://www.sudokuwiki.org/Finned_Swordfish) |
| 32 | Alternating Inference Chains | Extrem | [Alternating_Inference_Chains](https://www.sudokuwiki.org/Alternating_Inference_Chains) |
| 33 | Almost Locked Sets | Extrem | [Almost_Locked_Sets](https://www.sudokuwiki.org/Almost_Locked_Sets) |
| 34 | Death Blossom | Extrem | [Death_Blossom](https://www.sudokuwiki.org/Death_Blossom) |
| 35 | Sue-De-Coq | Extrem | [Sue_De_Coq](https://www.sudokuwiki.org/Sue_De_Coq) |
| 36 | Digit Forcing Chains | Extrem | [Digit_Forcing_Chains](https://www.sudokuwiki.org/Digit_Forcing_Chains) |
| 37 | Nishio Forcing Chains | Extrem | [Nishio_Forcing_Chains](https://www.sudokuwiki.org/Nishio_Forcing_Chains) |
| 38 | Cell Forcing Chains | Extrem | [Cell_Forcing_Chains](https://www.sudokuwiki.org/Cell_Forcing_Chains) |
| 39 | Unit Forcing Chains | Extrem | [Unit_Forcing_Chains](https://www.sudokuwiki.org/Unit_Forcing_Chains) |
| 40 | Pattern Overlay | Extrem | [Pattern_Overlay](https://www.sudokuwiki.org/Pattern_Overlay) |
| 41 | Quad Forcing Chains | Extrem | [Quad_Forcing_Chains](https://www.sudokuwiki.org/Quad_Forcing_Chains) |
| 42 | Bowman's Bingo | Letzter Ausweg | [Bowmans_Bingo](https://www.sudokuwiki.org/Bowmans_Bingo) |

Die Links zu Nr. 2, 14 und 41 weichen von der Quelle ab. Dort verwiesen sie auf falsche Seiten oder Anker; korrigiert gemäß [OPL-0003](../../ingest/3_processed/opl/opl-0003-links-in-strategieliste.md).

## Siehe auch

- [Schwierigkeitsgrade](schwierigkeitsgrade.md)
- [Kandidat](kandidat.md)
- [EPIC-03 Lösungsstrategien](../requirements/epics/epic-03-loesungsstrategien.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
