---
titel: Lösungsstrategien
typ: strategie
tags: [strategie, uebersicht]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-18
---

# Lösungsstrategien

Übersicht der 42 Lösungsstrategien, die `solver` und `generator` implementieren sollen, sortiert nach Schwierigkeit. Die Strategien eliminieren [Kandidaten](kandidat.md) oder setzen Ziffern. Die Zuordnung zu den [Schwierigkeitsgraden](schwierigkeitsgrade.md) folgt der Nummerierung.

Die leichten, mittleren und schwierigen Strategien (Nr. 1–21 und 23–26) sowie Nr. 27, 30–33 und 35 sind umgesetzt und haben eine eigene Seite, die übrigen noch nicht. Nr. 22 wird vorerst nicht umgesetzt ([OPL-0056](../../ingest/3_processed/opl/opl-0056-umfang-von-nr-22.md)). Von den extremen Strategien werden zunächst Nr. 27, 30–33 und 35 umgesetzt; Nr. 28, 29, 34 und 36–41 sind zurückgestellt ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)). Vor ihrer Umsetzung erhält jede Strategie einen Artikel mit Muster, Eliminierung, Testfall und den Stufen der Lösungshilfe ([REQ-0015](../requirements/req-0015-loesungsstrategien-implementieren.md)).

| Nr. | Strategie | Grad | Referenz |
|---|---|---|---|
| 1 | [Singles](singles.md) | Leicht | [Getting_Started](https://www.sudokuwiki.org/Getting_Started) |
| 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | Leicht | [Naked_Candidates#NP](https://www.sudokuwiki.org/Naked_Candidates#NP) / [Hidden_Candidates](https://www.sudokuwiki.org/Hidden_Candidates) |
| 3 | [Pointing Pairs](pointing-pairs.md) | Leicht | [Intersection_Removal](https://www.sudokuwiki.org/Intersection_Removal) |
| 4 | [Box/Line Reduction](box-line-reduction.md) | Leicht | [Intersection_Removal#LBR](https://www.sudokuwiki.org/Intersection_Removal#LBR) |
| 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | Leicht | [Naked_Candidates#NT](https://www.sudokuwiki.org/Naked_Candidates#NT) / [Hidden_Candidates#HT](https://www.sudokuwiki.org/Hidden_Candidates#HT) |
| 6 | [BUG+1](bug-plus-1.md) | Mittel | [BUG](https://www.sudokuwiki.org/BUG) |
| 7 | [X-Wing](x-wing.md) | Mittel | [X_Wing_Strategy](https://www.sudokuwiki.org/X_Wing_Strategy) |
| 8 | [Unique Rectangles 1](unique-rectangles-1.md) | Mittel | [Unique_Rectangles](https://www.sudokuwiki.org/Unique_Rectangles) |
| 9 | [Chute Remote Pairs](chute-remote-pairs.md) | Mittel | [Chute_Remote_Pairs](https://www.sudokuwiki.org/Chute_Remote_Pairs) |
| 10 | [Y-Wing](y-wing.md) | Mittel | [Y_Wing_Strategy](https://www.sudokuwiki.org/Y_Wing_Strategy) |
| 11 | [W-Wing](w-wing.md) | Mittel | [W_Wing_Strategy](https://www.sudokuwiki.org/W_Wing_Strategy) |
| 12 | [Rectangle Elimination](rectangle-elimination.md) | Mittel | [Rectangle_Elimination](https://www.sudokuwiki.org/Rectangle_Elimination) |
| 13 | [Simple Colouring](simple-colouring.md) | Mittel | [Simple_Colouring](https://www.sudokuwiki.org/Simple_Colouring) |
| 14 | [Naked Quads + Hidden Quads](naked-und-hidden-quads.md) | Mittel | [Naked_Candidates#NQ](https://www.sudokuwiki.org/Naked_Candidates#NQ) / [Hidden_Candidates#HQ](https://www.sudokuwiki.org/Hidden_Candidates#HQ) |
| 15 | [Swordfish](swordfish.md) | Mittel | [Sword_Fish_Strategy](https://www.sudokuwiki.org/Sword_Fish_Strategy) |
| 16 | [XYZ-Wing](xyz-wing.md) | Mittel | [XYZ_Wing](https://www.sudokuwiki.org/XYZ_Wing) |
| 17 | [X-Cycles](x-cycles.md) | Schwierig | [X_Cycles](https://www.sudokuwiki.org/X_Cycles) |
| 18 | [XY-Chain](xy-chain.md) | Schwierig | [XY_Chains](https://www.sudokuwiki.org/XY_Chains) |
| 19 | [3D Medusa](3d-medusa.md) | Schwierig | [3D_Medusa](https://www.sudokuwiki.org/3D_Medusa) |
| 20 | [Jellyfish](jellyfish.md) | Schwierig | [Jelly_Fish_Strategy](https://www.sudokuwiki.org/Jelly_Fish_Strategy) |
| 21 | [Unique Rectangles 2+](unique-rectangles-2.md) | Schwierig | [Unique_Rectangles](https://www.sudokuwiki.org/Unique_Rectangles) |
| 22 | Various static patterns | Schwierig | [Static_Patterns](https://www.sudokuwiki.org/Static_Patterns) |
| 23 | [Extended Unique Rectangles](extended-unique-rectangles.md) | Schwierig | [Extended_Unique_Rectangles](https://www.sudokuwiki.org/Extended_Unique_Rectangles) |
| 24 | [Hidden Unique Rectangles](hidden-unique-rectangles.md) | Schwierig | [Hidden_Unique_Rectangles](https://www.sudokuwiki.org/Hidden_Unique_Rectangles) |
| 25 | [WXYZ-Wing](wxyz-wing.md) | Schwierig | [WXYZ_Wing](https://www.sudokuwiki.org/WXYZ_Wing) |
| 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | Schwierig | [Aligned_Pair_Exclusion](https://www.sudokuwiki.org/Aligned_Pair_Exclusion) |
| 27 | [Grouped X-Cycles](grouped-x-cycles.md) | Extrem | [Grouped_X_Cycles](https://www.sudokuwiki.org/Grouped_X_Cycles) |
| 28 | Forcing Nets | Extrem | [Forcing_Nets](https://www.sudokuwiki.org/Forcing_Nets) |
| 29 | Exocet | Extrem | [Exocet](https://www.sudokuwiki.org/Exocet) |
| 30 | [Finned X-Wing](finned-x-wing.md) | Extrem | [Finned_X_Wing](https://www.sudokuwiki.org/Finned_X_Wing) |
| 31 | [Finned Swordfish](finned-swordfish.md) | Extrem | [Finned_Swordfish](https://www.sudokuwiki.org/Finned_Swordfish) |
| 32 | [Alternating Inference Chains](alternating-inference-chains.md) | Extrem | [Alternating_Inference_Chains](https://www.sudokuwiki.org/Alternating_Inference_Chains) |
| 33 | [Almost Locked Sets](almost-locked-sets.md) | Extrem | [Almost_Locked_Sets](https://www.sudokuwiki.org/Almost_Locked_Sets) |
| 34 | Death Blossom | Extrem | [Death_Blossom](https://www.sudokuwiki.org/Death_Blossom) |
| 35 | [Sue-De-Coq](sue-de-coq.md) | Extrem | [Sue_De_Coq](https://www.sudokuwiki.org/Sue_De_Coq) |
| 36 | Digit Forcing Chains | Extrem | [Digit_Forcing_Chains](https://www.sudokuwiki.org/Digit_Forcing_Chains) |
| 37 | Nishio Forcing Chains | Extrem | [Nishio_Forcing_Chains](https://www.sudokuwiki.org/Nishio_Forcing_Chains) |
| 38 | Cell Forcing Chains | Extrem | [Cell_Forcing_Chains](https://www.sudokuwiki.org/Cell_Forcing_Chains) |
| 39 | Unit Forcing Chains | Extrem | [Unit_Forcing_Chains](https://www.sudokuwiki.org/Unit_Forcing_Chains) |
| 40 | Pattern Overlay | Extrem | [Pattern_Overlay](https://www.sudokuwiki.org/Pattern_Overlay) |
| 41 | Quad Forcing Chains | Extrem | [Quad_Forcing_Chains](https://www.sudokuwiki.org/Quad_Forcing_Chains) |
| 42 | Bowman's Bingo | Letzter Ausweg | [Bowmans_Bingo](https://www.sudokuwiki.org/Bowmans_Bingo) |

Die Links zu Nr. 2, 14 und 41 weichen von der Quelle ab. Dort verwiesen sie auf falsche Seiten oder Anker; korrigiert gemäß [OPL-0003](../../ingest/3_processed/opl/opl-0003-links-in-strategieliste.md).

## Aufbau der Strategie-Artikel

Jeder Artikel beschreibt Muster, Begründung, Eliminierung (bei Singles und BUG+1: Wirkung), Suchreihenfolge, Lösungshilfe und Testfälle. Für alle gilt:

- **Schritt:** Ein Muster ist nur dann ein Schritt, wenn es eine Ziffer setzt oder mindestens einen Kandidaten entfernt. Ein Schritt umfasst alle Eliminierungen des gefundenen Musters.
- **Suchreihenfolge:** Es gilt die erste Strategie der Übersicht, die einen Schritt findet; Ausnahme: Nr. 30 und 31 werden vor Nr. 27 gesucht. Häuser werden in der Reihenfolge Zeilen 1–9, Spalten A–I, Blöcke 1–9 durchsucht; die Blöcke sind zeilenweise nummeriert (Block 1 = A1:C3, Block 2 = D1:F3, …, Block 9 = G7:I9). Hat eine Strategie die Varianten Naked und Hidden, werden zuerst alle Naked-Muster gesucht ([OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md)). Grundlage ist [REQ-0016](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md).
- **Lösungshilfe:** Stufen gemäß [REQ-0014](../requirements/req-0014-schrittweise-hilfe.md); die zweite ist geteilt: 2a nennt den Ort, 2b das vollständige Muster.
- **Testfälle:** Ausgangsstand (Ziffern in [Kurzschreibweise](kurzschreibweise.md)) und erwarteter Schritt; Schnittstelle, Ablauf und JSON-Felder stehen in [REQ-0016](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), festgelegt in [OPL-0047](../../ingest/3_processed/opl/opl-0047-json-felder-eines-loesungsschritts.md). Der Schritt ist der erste, der nach der Suchreihenfolge gefunden wird. Alle Rätsel sind eindeutig lösbar. Zum Ansehen den Ausgangsstand im `solver` importieren und „Tipp anzeigen“ wählen. Die App zeigt jeden Artikel als Erklärungsseite; die Testfälle sind dort in der Reihenfolge des Artikels die Beispiele, je Variante mindestens eines ([REQ-0030](../requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)).

Die Titel von OPL-0049 und OPL-0055 verwenden noch die alten Namen der Grade ([OPL-0067](../../ingest/3_processed/opl/opl-0067-umbenennung-der-schwierigkeitsgrade.md)).

Für die mittleren Strategien gelten zusätzlich:

- [OPL-0049](../../ingest/3_processed/opl/opl-0049-umfang-der-schwierigen-strategien.md) Umfang der schwierigen Strategien
- [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md) Suchreihenfolge und JSON-Felder ab Nr. 6

Für die schwierigen Strategien gelten zusätzlich:

- [OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md) Umfang der teuflischen Strategien
- [OPL-0057](../../ingest/3_processed/opl/opl-0057-suche-nach-ketten.md) Suche nach Ketten

Für die extremen Strategien gilt zusätzlich:

- [OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md) Umfang der extremen Strategien und Suchreihenfolge

## Siehe auch

- [Schwierigkeitsgrade](schwierigkeitsgrade.md)
- [Kandidat](kandidat.md)
- [EPIC-03 Lösungsstrategien](../requirements/epics/epic-03-loesungsstrategien.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
