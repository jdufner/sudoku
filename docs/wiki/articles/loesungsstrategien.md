---
titel: Lösungsstrategien
typ: strategie
tags: [strategie, uebersicht]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Lösungsstrategien

Übersicht der 42 Lösungsstrategien, die `solver` und `generator` implementieren sollen, sortiert nach Schwierigkeit. Die Strategien eliminieren [Kandidaten](kandidat.md) oder setzen Ziffern. Die Zuordnung zu den [Schwierigkeitsgraden](schwierigkeitsgrade.md) folgt der Nummerierung.

Die leichten, mittleren und schwierigen Strategien (Nr. 1–21 und 23–26) sowie Nr. 27–35, 38, 39 und 41 sind umgesetzt und haben eine eigene Seite, die übrigen noch nicht. Nr. 22 wird vorerst nicht umgesetzt ([OPL-0056](../../ingest/3_processed/opl/opl-0056-umfang-von-nr-22.md)). Nr. 36 und 37 sind durch Nr. 32 [abgedeckt](alternating-inference-chains.md#digit-und-nishio-forcing-chains) und werden nicht eigens gesucht ([OPL-0080](../../ingest/3_processed/opl/opl-0080-digit-und-nishio-forcing-chains.md)). Von den extremen Strategien ist nur noch Nr. 40 zurückgestellt ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md), [OPL-0076](../../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md)). Vor ihrer Umsetzung erhält jede Strategie einen Artikel mit Muster, Eliminierung, Testfall und den Stufen der Lösungshilfe ([REQ-0015](../requirements/req-0015-loesungsstrategien-implementieren.md)).

Wie sich die Strategien beider Seiten zueinander verhalten, auch in umgekehrter Richtung, steht in [Strategien bei SudokuWiki und Sudopedia](strategien-sudokuwiki-und-sudopedia.md).

| Nr. | Strategie | Grad | SudokuWiki | Sudopedia |
|---|---|---|---|---|
| 1 | [Singles](singles.md) | Leicht | [Getting_Started](https://www.sudokuwiki.org/Getting_Started) | [Full House](https://www.sudopedia.org/wiki/Full_House) / [Last Digit](https://www.sudopedia.org/wiki/Last_Digit) / [Hidden Single](https://www.sudopedia.org/wiki/Hidden_Single) / [Naked Single](https://www.sudopedia.org/wiki/Naked_Single) |
| 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | Leicht | [Naked_Candidates#NP](https://www.sudokuwiki.org/Naked_Candidates#NP) / [Hidden_Candidates](https://www.sudokuwiki.org/Hidden_Candidates) | [Naked Pair](https://www.sudopedia.org/wiki/Naked_Pair) / [Hidden Pair](https://www.sudopedia.org/wiki/Hidden_Pair) / [Locked Pair](https://www.sudopedia.org/wiki/Locked_Pair) |
| 3 | [Pointing Pairs](pointing-pairs.md) | Leicht | [Intersection_Removal](https://www.sudokuwiki.org/Intersection_Removal) | [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates) |
| 4 | [Box/Line Reduction](box-line-reduction.md) | Leicht | [Intersection_Removal#LBR](https://www.sudokuwiki.org/Intersection_Removal#LBR) | [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates) |
| 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | Leicht | [Naked_Candidates#NT](https://www.sudokuwiki.org/Naked_Candidates#NT) / [Hidden_Candidates#HT](https://www.sudokuwiki.org/Hidden_Candidates#HT) | [Naked Triple](https://www.sudopedia.org/wiki/Naked_Triple) / [Hidden Triple](https://www.sudopedia.org/wiki/Hidden_Triple) / [Locked Triple](https://www.sudopedia.org/wiki/Locked_Triple) |
| 6 | [BUG+1](bug-plus-1.md) | Mittel | [BUG](https://www.sudokuwiki.org/BUG) | [Bivalue Universal Grave](https://www.sudopedia.org/wiki/Bivalue_Universal_Grave) |
| 7 | [X-Wing](x-wing.md) | Mittel | [X_Wing_Strategy](https://www.sudokuwiki.org/X_Wing_Strategy) | [X-Wing](https://www.sudopedia.org/wiki/X-Wing) |
| 8 | [Unique Rectangles 1](unique-rectangles-1.md) | Mittel | [Unique_Rectangles](https://www.sudokuwiki.org/Unique_Rectangles) | [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) |
| 9 | [Chute Remote Pairs](chute-remote-pairs.md) | Mittel | [Chute_Remote_Pairs](https://www.sudokuwiki.org/Chute_Remote_Pairs) | [W-Wing](https://www.sudopedia.org/wiki/W-Wing) (verwandt) |
| 10 | [Y-Wing](y-wing.md) | Mittel | [Y_Wing_Strategy](https://www.sudokuwiki.org/Y_Wing_Strategy) | [XY-Wing](https://www.sudopedia.org/wiki/XY-Wing) |
| 11 | [W-Wing](w-wing.md) | Mittel | [W_Wing_Strategy](https://www.sudokuwiki.org/W_Wing_Strategy) | [W-Wing](https://www.sudopedia.org/wiki/W-Wing) |
| 12 | [Rectangle Elimination](rectangle-elimination.md) | Mittel | [Rectangle_Elimination](https://www.sudokuwiki.org/Rectangle_Elimination) | [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle) |
| 13 | [Simple Colouring](simple-colouring.md) | Mittel | [Simple_Colouring](https://www.sudokuwiki.org/Simple_Colouring) | [Simple Colors](https://www.sudopedia.org/wiki/Simple_Colors) / [Color Trap](https://www.sudopedia.org/wiki/Color_Trap) / [Color Wrap](https://www.sudopedia.org/wiki/Color_Wrap) |
| 14 | [Naked Quads + Hidden Quads](naked-und-hidden-quads.md) | Mittel | [Naked_Candidates#NQ](https://www.sudokuwiki.org/Naked_Candidates#NQ) / [Hidden_Candidates#HQ](https://www.sudokuwiki.org/Hidden_Candidates#HQ) | [Naked Quad](https://www.sudopedia.org/wiki/Naked_Quad) / [Hidden Quad](https://www.sudopedia.org/wiki/Hidden_Quad) |
| 15 | [Swordfish](swordfish.md) | Mittel | [Sword_Fish_Strategy](https://www.sudokuwiki.org/Sword_Fish_Strategy) | [Swordfish](https://www.sudopedia.org/wiki/Swordfish) |
| 16 | [XYZ-Wing](xyz-wing.md) | Mittel | [XYZ_Wing](https://www.sudokuwiki.org/XYZ_Wing) | [XYZ-Wing](https://www.sudopedia.org/wiki/XYZ-Wing) |
| 17 | [X-Cycles](x-cycles.md) | Schwierig | [X_Cycles](https://www.sudokuwiki.org/X_Cycles) | [Fishy Cycle](https://www.sudopedia.org/wiki/Fishy_Cycle) / [X-Chain](https://www.sudopedia.org/wiki/X-Chain) / [Skyscraper](https://www.sudopedia.org/wiki/Skyscraper) / [2-String Kite](https://www.sudopedia.org/wiki/2-String_Kite) |
| 18 | [XY-Chain](xy-chain.md) | Schwierig | [XY_Chains](https://www.sudokuwiki.org/XY_Chains) | [XY-Chain](https://www.sudopedia.org/wiki/XY-Chain) / [Remote Pairs](https://www.sudopedia.org/wiki/Remote_Pairs) |
| 19 | [3D Medusa](3d-medusa.md) | Schwierig | [3D_Medusa](https://www.sudokuwiki.org/3D_Medusa) | [3D Medusa](https://www.sudopedia.org/wiki/3D_Medusa) |
| 20 | [Jellyfish](jellyfish.md) | Schwierig | [Jelly_Fish_Strategy](https://www.sudokuwiki.org/Jelly_Fish_Strategy) | [Jellyfish](https://www.sudopedia.org/wiki/Jellyfish) |
| 21 | [Unique Rectangles 2+](unique-rectangles-2.md) | Schwierig | [Unique_Rectangles](https://www.sudokuwiki.org/Unique_Rectangles) | [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) |
| 22 | Various static patterns | Schwierig | [Static_Patterns](https://www.sudokuwiki.org/Static_Patterns) | [Avoidable Rectangle](https://www.sudopedia.org/wiki/Avoidable_Rectangle) |
| 23 | [Extended Unique Rectangles](extended-unique-rectangles.md) | Schwierig | [Extended_Unique_Rectangles](https://www.sudokuwiki.org/Extended_Unique_Rectangles) | [BUG Lite](https://www.sudopedia.org/wiki/BUG_Lite) |
| 24 | [Hidden Unique Rectangles](hidden-unique-rectangles.md) | Schwierig | [Hidden_Unique_Rectangles](https://www.sudokuwiki.org/Hidden_Unique_Rectangles) | [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) |
| 25 | [WXYZ-Wing](wxyz-wing.md) | Schwierig | [WXYZ_Wing](https://www.sudokuwiki.org/WXYZ_Wing) | [WXYZ-Wing](https://www.sudopedia.org/wiki/WXYZ-Wing) |
| 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | Schwierig | [Aligned_Pair_Exclusion](https://www.sudokuwiki.org/Aligned_Pair_Exclusion) | [Aligned Pair Exclusion](https://www.sudopedia.org/wiki/Aligned_Pair_Exclusion) / [Subset Exclusion](https://www.sudopedia.org/wiki/Subset_Exclusion) |
| 27 | [Grouped X-Cycles](grouped-x-cycles.md) | Extrem | [Grouped_X_Cycles](https://www.sudokuwiki.org/Grouped_X_Cycles) | [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle) |
| 28 | [Forcing Nets](forcing-nets.md) | Extrem | [Forcing_Nets](https://www.sudokuwiki.org/Forcing_Nets) | [Forcing Net](https://www.sudopedia.org/wiki/Forcing_Net) |
| 29 | [Exocet](exocet.md) | Extrem | [Exocet](https://www.sudokuwiki.org/Exocet) | – |
| 30 | [Finned X-Wing](finned-x-wing.md) | Extrem | [Finned_X_Wing](https://www.sudokuwiki.org/Finned_X_Wing) | [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish) |
| 31 | [Finned Swordfish](finned-swordfish.md) | Extrem | [Finned_Swordfish](https://www.sudokuwiki.org/Finned_Swordfish) | [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish) |
| 32 | [Alternating Inference Chains](alternating-inference-chains.md) | Extrem | [Alternating_Inference_Chains](https://www.sudokuwiki.org/Alternating_Inference_Chains) | [Alternating Inference Chain](https://www.sudopedia.org/wiki/Alternating_Inference_Chain) / [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) |
| 33 | [Almost Locked Sets](almost-locked-sets.md) | Extrem | [Almost_Locked_Sets](https://www.sudokuwiki.org/Almost_Locked_Sets) | [ALS-XZ](https://www.sudopedia.org/wiki/ALS-XZ) |
| 34 | [Death Blossom](death-blossom.md) | Extrem | [Death_Blossom](https://www.sudokuwiki.org/Death_Blossom) | [Death Blossom](https://www.sudopedia.org/wiki/Death_Blossom) |
| 35 | [Sue-De-Coq](sue-de-coq.md) | Extrem | [Sue_De_Coq](https://www.sudokuwiki.org/Sue_De_Coq) | [Sue de Coq](https://www.sudopedia.org/wiki/Sue_de_Coq) / [Subset Counting](https://www.sudopedia.org/wiki/Subset_Counting) |
| 36 | Digit Forcing Chains | Extrem | [Digit_Forcing_Chains](https://www.sudokuwiki.org/Digit_Forcing_Chains) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) |
| 37 | Nishio Forcing Chains | Extrem | [Nishio_Forcing_Chains](https://www.sudokuwiki.org/Nishio_Forcing_Chains) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) |
| 38 | [Cell Forcing Chains](cell-forcing-chains.md) | Extrem | [Cell_Forcing_Chains](https://www.sudokuwiki.org/Cell_Forcing_Chains) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) (verwandt) / [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) (verwandt) |
| 39 | [Unit Forcing Chains](unit-forcing-chains.md) | Extrem | [Unit_Forcing_Chains](https://www.sudokuwiki.org/Unit_Forcing_Chains) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) (verwandt) / [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) (verwandt) |
| 40 | Pattern Overlay | Extrem | [Pattern_Overlay](https://www.sudokuwiki.org/Pattern_Overlay) | [Templating](https://www.sudopedia.org/wiki/Templating) |
| 41 | [Quad Forcing Chains](quad-forcing-chains.md) | Extrem | [Quad_Forcing_Chains](https://www.sudokuwiki.org/Quad_Forcing_Chains) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) (verwandt) |
| 42 | Bowman's Bingo | Letzter Ausweg | [Bowmans_Bingo](https://www.sudokuwiki.org/Bowmans_Bingo) | [Bowman Bingo](https://www.sudopedia.org/wiki/Bowman_Bingo) |

Die Links zu Nr. 2, 14 und 41 weichen von der Quelle ab. Dort verwiesen sie auf falsche Seiten oder Anker; korrigiert gemäß [OPL-0003](../../ingest/3_processed/opl/opl-0003-links-in-strategieliste.md).

## Aufbau der Strategie-Artikel

Jeder Artikel beschreibt Muster, Begründung, Eliminierung (bei Singles und BUG+1: Wirkung), Suchreihenfolge, Lösungshilfe und Testfälle. Für alle gilt:

- **Schritt:** Ein Muster ist nur dann ein Schritt, wenn es eine Ziffer setzt oder mindestens einen Kandidaten entfernt. Ein Schritt umfasst alle Eliminierungen des gefundenen Musters.
- **Suchreihenfolge:** Es gilt die erste Strategie der Übersicht, die einen Schritt findet; Ausnahmen: Nr. 30 und 31 werden vor Nr. 27 gesucht, Nr. 35 vor Nr. 34 und Nr. 28 nach Nr. 41. Häuser werden in der Reihenfolge Zeilen 1–9, Spalten A–I, Blöcke 1–9 durchsucht; die Blöcke sind zeilenweise nummeriert (Block 1 = A1:C3, Block 2 = D1:F3, …, Block 9 = G7:I9). Hat eine Strategie die Varianten Naked und Hidden, werden zuerst alle Naked-Muster gesucht ([OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md)). Grundlage ist [REQ-0016](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md).
- **Lösungshilfe:** Stufen gemäß [REQ-0014](../requirements/req-0014-schrittweise-hilfe.md); die zweite ist geteilt: 2a nennt den Ort, 2b das vollständige Muster.
- **Testfälle:** Ausgangsstand (Ziffern in [Kurzschreibweise](kurzschreibweise.md)) und erwarteter Schritt; Schnittstelle, Ablauf und JSON-Felder stehen in [REQ-0016](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), festgelegt in [OPL-0047](../../ingest/3_processed/opl/opl-0047-json-felder-eines-loesungsschritts.md). Der Schritt ist der erste, der nach der Suchreihenfolge gefunden wird. Alle Rätsel sind eindeutig lösbar. Zum Ansehen den Ausgangsstand im `solver` importieren und „Tipp anzeigen“ wählen. Die App zeigt jeden Artikel als Erklärungsseite; die Testfälle sind dort in der Reihenfolge des Artikels die Beispiele, je Variante mindestens eines ([REQ-0030](../requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)).

Die Titel von OPL-0049 und OPL-0055 verwenden noch die alten Namen der Grade ([OPL-0067](../../ingest/3_processed/opl/opl-0067-umbenennung-der-schwierigkeitsgrade.md)).

Für die mittleren Strategien gelten zusätzlich:

- [OPL-0049](../../ingest/3_processed/opl/opl-0049-umfang-der-schwierigen-strategien.md) Umfang der schwierigen Strategien
- [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md) Suchreihenfolge und JSON-Felder ab Nr. 6

Für die schwierigen Strategien gelten zusätzlich:

- [OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md) Umfang der teuflischen Strategien
- [OPL-0057](../../ingest/3_processed/opl/opl-0057-suche-nach-ketten.md) Suche nach Ketten

Für die extremen Strategien gelten zusätzlich:

- [OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md) Umfang der extremen Strategien und Suchreihenfolge
- [OPL-0076](../../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md) Umfang von Cell und Unit Forcing Chains
- [OPL-0077](../../ingest/3_processed/opl/opl-0077-umfang-von-death-blossom.md) Umfang und Reihenfolge von Death Blossom
- [OPL-0078](../../ingest/3_processed/opl/opl-0078-umfang-von-forcing-nets.md) Umfang von Forcing Nets
- [OPL-0079](../../ingest/3_processed/opl/opl-0079-umfang-von-exocet.md) Umfang von Exocet
- [OPL-0080](../../ingest/3_processed/opl/opl-0080-digit-und-nishio-forcing-chains.md) Digit und Nishio Forcing Chains

## Siehe auch

- [Strategien bei SudokuWiki und Sudopedia](strategien-sudokuwiki-und-sudopedia.md)
- [Phistomefel-Ring](phistomefel-ring.md), als Strategie geprüft und nicht empfohlen
- [Schwierigkeitsgrade](schwierigkeitsgrade.md)
- [Kandidat](kandidat.md)
- [EPIC-03 Lösungsstrategien](../requirements/epics/epic-03-loesungsstrategien.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
