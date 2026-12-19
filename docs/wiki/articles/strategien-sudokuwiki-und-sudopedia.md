---
titel: Strategien bei SudokuWiki und Sudopedia
typ: analyse
tags: [strategie, vergleich]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Strategien bei SudokuWiki und Sudopedia

Zuordnung der [Lösungsstrategien](loesungsstrategien.md) von SudokuWiki zu den Techniken der Sudopedia, in beide Richtungen. Stand der Seiten: 2026-12-19. Die Nummern sind die des Solvers von SudokuWiki und zugleich die dieses Projekts.

## Lesart

Die Beziehung gilt immer aus Sicht der ersten Spalte:

| Beziehung | Bedeutung |
|---|---|
| gleich | dieselbe Strategie, eventuell unter anderem Namen |
| umfasst | die andere Strategie ist ein Sonderfall oder eine Variante dieser |
| Teil von | diese Strategie ist ein Sonderfall oder eine Variante der anderen |
| verwandt | ähnlicher Gedanke oder teilweise gleiche Ergebnisse, nicht austauschbar |
| keine Entsprechung | die andere Seite führt nichts Passendes in ihrer Liste |

Ein `*` heißt: Die Zuordnung steht auf keiner der gelesenen Seiten ausdrücklich, sie folgt aus Name und Beschreibung. Ohne `*` stützt sie sich auf eine Aussage einer der beiden Seiten.

## Gleiche Namen, verschiedene Bedeutung

- **Multi-Colors:** In der Sudopedia mehrere Färbungen einer Ziffer. SudokuWiki verwendet „Multi-Colouring“ für 3D Medusa (Nr. 19), also für mehrere Ziffern.
- **Nishio:** In der Sudopedia auf eine Ziffer beschränkt. Nishio Forcing Chains (Nr. 37) laufen über alle Ziffern. Im Spiel sind sie durch Nr. 32 [abgedeckt](alternating-inference-chains.md#digit-und-nishio-forcing-chains).
- **Remote Pairs:** In der Sudopedia eine XY-Chain mit zwei Ziffern. Chute Remote Pairs (Nr. 9) sind ein anderes Muster aus nur zwei Zellen.
- **Typen der Unique Rectangles:** Typ 1–4 stimmen im Wesentlichen überein. Typ 2C bei SudokuWiki entspricht UT5 der Sudopedia, Typ 5 bei SudokuWiki entspricht UT6 *.

## Von SudokuWiki zur Sudopedia

| Nr. | SudokuWiki | Sudopedia | Beziehung | Anmerkung |
|---|---|---|---|---|
| 1 | [Singles](singles.md) | [Full House](https://www.sudopedia.org/wiki/Full_House) | umfasst * |  |
| 1 | [Singles](singles.md) | [Last Digit](https://www.sudopedia.org/wiki/Last_Digit) | umfasst * |  |
| 1 | [Singles](singles.md) | [Hidden Single](https://www.sudopedia.org/wiki/Hidden_Single) | umfasst * |  |
| 1 | [Singles](singles.md) | [Naked Single](https://www.sudopedia.org/wiki/Naked_Single) | umfasst * |  |
| 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | [Naked Pair](https://www.sudopedia.org/wiki/Naked_Pair) | umfasst * |  |
| 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | [Hidden Pair](https://www.sudopedia.org/wiki/Hidden_Pair) | umfasst * |  |
| 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | [Locked Pair](https://www.sudopedia.org/wiki/Locked_Pair) | umfasst * | Naked Pair im Schnitt von Linie und Block |
| 3 | [Pointing Pairs](pointing-pairs.md) | [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates) | Teil von | dort „Pointing“ |
| 4 | [Box/Line Reduction](box-line-reduction.md) | [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates) | Teil von | dort „Claiming“ |
| 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | [Naked Triple](https://www.sudopedia.org/wiki/Naked_Triple) | umfasst * |  |
| 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | [Hidden Triple](https://www.sudopedia.org/wiki/Hidden_Triple) | umfasst * |  |
| 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | [Locked Triple](https://www.sudopedia.org/wiki/Locked_Triple) | umfasst * | Naked Triple im Schnitt von Linie und Block |
| – | Gurth's Theorem | [Gurth's Symmetrical Placement](https://www.sudopedia.org/wiki/Gurth%27s_Symmetrical_Placement) | gleich * |  |
| 6 | [BUG+1](bug-plus-1.md) | [Bivalue Universal Grave](https://www.sudopedia.org/wiki/Bivalue_Universal_Grave) | Teil von | dort der Fall BUG+1 |
| 7 | [X-Wing](x-wing.md) | [X-Wing](https://www.sudopedia.org/wiki/X-Wing) | gleich * |  |
| 8 | [Unique Rectangles 1](unique-rectangles-1.md) | [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) | Teil von | Typ 1 (UT1) |
| 9 | [Chute Remote Pairs](chute-remote-pairs.md) | [W-Wing](https://www.sudopedia.org/wiki/W-Wing) | verwandt | SudokuWiki zählt sie zur Familie der W-Wings |
| 10 | [Y-Wing](y-wing.md) | [XY-Wing](https://www.sudopedia.org/wiki/XY-Wing) | gleich * | nur der Name ist anders |
| 11 | [W-Wing](w-wing.md) | [W-Wing](https://www.sudopedia.org/wiki/W-Wing) | gleich * |  |
| 12 | [Rectangle Elimination](rectangle-elimination.md) | [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle) | gleich | ersetzt bei SudokuWiki die früheren Empty Rectangles |
| 13 | [Simple Colouring](simple-colouring.md) | [Simple Colors](https://www.sudopedia.org/wiki/Simple_Colors) | gleich * |  |
| 13 | [Simple Colouring](simple-colouring.md) | [Color Trap](https://www.sudopedia.org/wiki/Color_Trap) | umfasst | Regel 4 |
| 13 | [Simple Colouring](simple-colouring.md) | [Color Wrap](https://www.sudopedia.org/wiki/Color_Wrap) | umfasst | Regel 2 |
| 13 | [Simple Colouring](simple-colouring.md) | [X-Colors](https://www.sudopedia.org/wiki/X-Colors) | verwandt * | berücksichtigt zusätzlich die Folgen jeder Farbe |
| 14 | [Naked Quads + Hidden Quads](naked-und-hidden-quads.md) | [Naked Quad](https://www.sudopedia.org/wiki/Naked_Quad) | umfasst * |  |
| 14 | [Naked Quads + Hidden Quads](naked-und-hidden-quads.md) | [Hidden Quad](https://www.sudopedia.org/wiki/Hidden_Quad) | umfasst * |  |
| 15 | [Swordfish](swordfish.md) | [Swordfish](https://www.sudopedia.org/wiki/Swordfish) | gleich * |  |
| 16 | [XYZ-Wing](xyz-wing.md) | [XYZ-Wing](https://www.sudopedia.org/wiki/XYZ-Wing) | gleich * |  |
| 17 | [X-Cycles](x-cycles.md) | [Fishy Cycle](https://www.sudopedia.org/wiki/Fishy_Cycle) | umfasst | dort auch „X-Cycle“; nur die durchgehende Schleife |
| 17 | [X-Cycles](x-cycles.md) | [X-Chain](https://www.sudopedia.org/wiki/X-Chain) | umfasst * | entspricht der Schleife mit zwei schwachen Verbindungen an einer Zelle |
| 17 | [X-Cycles](x-cycles.md) | [Skyscraper](https://www.sudopedia.org/wiki/Skyscraper) | umfasst * | kurze X-Chain |
| 17 | [X-Cycles](x-cycles.md) | [2-String Kite](https://www.sudopedia.org/wiki/2-String_Kite) | umfasst * | kurze X-Chain |
| 17 | [X-Cycles](x-cycles.md) | [Multi-Colors](https://www.sudopedia.org/wiki/Multi-Colors) | verwandt | laut Sudopedia gleich stark wie X-Chain |
| 17 | [X-Cycles](x-cycles.md) | [Color Wing](https://www.sudopedia.org/wiki/Color_Wing) | verwandt | laut Sudopedia dasselbe wie Multi-Colors |
| 17 | [X-Cycles](x-cycles.md) | [Broken Wing](https://www.sudopedia.org/wiki/Broken_Wing) | verwandt * | Schleife ungerader Länge aus Plätzen einer Ziffer |
| 18 | [XY-Chain](xy-chain.md) | [XY-Chain](https://www.sudopedia.org/wiki/XY-Chain) | gleich * |  |
| 18 | [XY-Chain](xy-chain.md) | [Remote Pairs](https://www.sudopedia.org/wiki/Remote_Pairs) | umfasst | XY-Chain mit nur zwei Ziffern |
| 19 | [3D Medusa](3d-medusa.md) | [3D Medusa](https://www.sudopedia.org/wiki/3D_Medusa) | gleich * |  |
| 20 | [Jellyfish](jellyfish.md) | [Jellyfish](https://www.sudopedia.org/wiki/Jellyfish) | gleich * |  |
| 20 | [Jellyfish](jellyfish.md) | [Squirmbag](https://www.sudopedia.org/wiki/Squirmbag) | verwandt * | zu jedem Fisch mit fünf Linien gibt es einen ergänzenden mit höchstens vier |
| 21 | [Unique Rectangles 2+](unique-rectangles-2.md) | [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) | Teil von | Typ 2–6 (UT2–UT6); die Nummern weichen teilweise ab, siehe oben |
| 22 | Various static patterns | [Avoidable Rectangle](https://www.sudopedia.org/wiki/Avoidable_Rectangle) | umfasst | eines von fünf Mustern |
| 23 | [Extended Unique Rectangles](extended-unique-rectangles.md) | [BUG Lite](https://www.sudopedia.org/wiki/BUG_Lite) | Teil von * | tödliches Muster, das kein Unique Rectangle ist |
| 24 | [Hidden Unique Rectangles](hidden-unique-rectangles.md) | [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) | Teil von | Abschnitt „Hidden Unique Rectangle“ |
| 25 | [WXYZ-Wing](wxyz-wing.md) | [WXYZ-Wing](https://www.sudopedia.org/wiki/WXYZ-Wing) | gleich * |  |
| 25 | [WXYZ-Wing](wxyz-wing.md) | [ALS-XZ](https://www.sudopedia.org/wiki/ALS-XZ) | verwandt | der WXYZ-Wing lässt sich als ALS-XZ darstellen |
| 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | [Aligned Pair Exclusion](https://www.sudopedia.org/wiki/Aligned_Pair_Exclusion) | gleich * |  |
| 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | [Subset Exclusion](https://www.sudopedia.org/wiki/Subset_Exclusion) | Teil von | Erweiterung auf beliebige Zellen |
| 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | [Aligned Triple Exclusion](https://www.sudopedia.org/wiki/Aligned_Triple_Exclusion) | verwandt | Erweiterung auf drei Zellen |
| 27 | [Grouped X-Cycles](grouped-x-cycles.md) | [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle) | umfasst | Sonderfall des Grouped Turbot Fish |
| 27 | [Grouped X-Cycles](grouped-x-cycles.md) | [Weak Colors](https://www.sudopedia.org/wiki/Weak_Colors) | verwandt * | Färbung mit Verbindungen über Zellgruppen |
| 28 | [Forcing Nets](forcing-nets.md) | [Forcing Net](https://www.sudopedia.org/wiki/Forcing_Net) | Teil von | SudokuWiki sucht nur Widersprüche, Sudopedia auch gemeinsame Folgen |
| 28 | [Forcing Nets](forcing-nets.md) | [Tabling](https://www.sudopedia.org/wiki/Tabling) | verwandt | Sudopedia nennt beide ähnlich |
| 29 | [Exocet](exocet.md) | – | keine Entsprechung | Sudopedia hat keine Seite dazu |
| 30 | [Finned X-Wing](finned-x-wing.md) | [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish) | Teil von | Größe 2 |
| 30 | [Finned X-Wing](finned-x-wing.md) | [Sashimi Fish](https://www.sudopedia.org/wiki/Sashimi_Fish) | verwandt * | als Variante Sashimi in Nr. 30 enthalten, Größe 2 |
| 30 | [Finned X-Wing](finned-x-wing.md) | [Skyscraper](https://www.sudopedia.org/wiki/Skyscraper) | verwandt | ein Skyscraper ist auch ein Sashimi X-Wing |
| 31 | [Finned Swordfish](finned-swordfish.md) | [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish) | Teil von | Größe 3 |
| 31 | [Finned Swordfish](finned-swordfish.md) | [Sashimi Fish](https://www.sudopedia.org/wiki/Sashimi_Fish) | verwandt * | als Variante Sashimi in Nr. 31 enthalten, Größe 3 |
| 32 | [Alternating Inference Chains](alternating-inference-chains.md) | [Alternating Inference Chain](https://www.sudopedia.org/wiki/Alternating_Inference_Chain) | gleich * |  |
| 32 | [Alternating Inference Chains](alternating-inference-chains.md) | [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) | Teil von | mit Kandidaten als Knoten |
| 32 | [Alternating Inference Chains](alternating-inference-chains.md) | [Nice Loop](https://www.sudopedia.org/wiki/Nice_Loop) | verwandt * | Knoten sind dort Zellen statt Kandidaten |
| 33 | [Almost Locked Sets](almost-locked-sets.md) | [ALS-XZ](https://www.sudopedia.org/wiki/ALS-XZ) | umfasst * |  |
| 33 | [Almost Locked Sets](almost-locked-sets.md) | [ALS-XY-Wing](https://www.sudopedia.org/wiki/ALS-XY-Wing) | verwandt * | drei statt zwei Gruppen |
| 33 | [Almost Locked Sets](almost-locked-sets.md) | [ALS-XY-Chain](https://www.sudopedia.org/wiki/ALS-XY-Chain) | verwandt * | Kette aus mehreren Gruppen |
| 34 | [Death Blossom](death-blossom.md) | [Death Blossom](https://www.sudopedia.org/wiki/Death_Blossom) | gleich * |  |
| 35 | [Sue-De-Coq](sue-de-coq.md) | [Sue de Coq](https://www.sudopedia.org/wiki/Sue_de_Coq) | gleich * |  |
| 35 | [Sue-De-Coq](sue-de-coq.md) | [Subset Counting](https://www.sudopedia.org/wiki/Subset_Counting) | Teil von | Sonderfall davon |
| 36 | Digit Forcing Chains | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | Teil von * |  |
| 37 | Nishio Forcing Chains | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | Teil von * |  |
| 37 | Nishio Forcing Chains | [Nice Loop](https://www.sudopedia.org/wiki/Nice_Loop) | verwandt | nach einem Leserkommentar, dem der Autor zustimmt, eine unterbrochene Schleife |
| 37 | Nishio Forcing Chains | [Nishio](https://www.sudopedia.org/wiki/Nishio) | verwandt * | dort nur eine Ziffer, hier Ketten über alle Ziffern |
| 38 | [Cell Forcing Chains](cell-forcing-chains.md) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | verwandt * | mehrere Ketten mit gemeinsamer Folge |
| 38 | [Cell Forcing Chains](cell-forcing-chains.md) | [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) | verwandt * | zweite Lesart: zwei Ketten aus einer Zelle mit zwei Kandidaten |
| 39 | [Unit Forcing Chains](unit-forcing-chains.md) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | verwandt * | mehrere Ketten mit gemeinsamer Folge |
| 39 | [Unit Forcing Chains](unit-forcing-chains.md) | [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) | verwandt * | zweite Lesart: zwei Ketten aus einem Haus mit zwei Plätzen |
| 40 | Pattern Overlay | [Templating](https://www.sudopedia.org/wiki/Templating) | gleich * | Sudopedia nennt beide Namen |
| 41 | [Quad Forcing Chains](quad-forcing-chains.md) | [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | verwandt * | mehrere Ketten mit gemeinsamer Folge |
| 42 | Bowman's Bingo | [Bowman Bingo](https://www.sudopedia.org/wiki/Bowman_Bingo) | gleich * | SudokuWiki verwendet seit Mai 2026 ein neues Verfahren |
| 42 | Bowman's Bingo | [Forcing Net](https://www.sudopedia.org/wiki/Forcing_Net) | verwandt | laut SudokuWiki der fünfte Fall der Forcing Nets |
| 42 | Bowman's Bingo | [Trial & Error](https://www.sudopedia.org/wiki/Trial_%26_Error) | verwandt | Sudopedia verweist aufeinander |
| 42 | Bowman's Bingo | [Tabling](https://www.sudopedia.org/wiki/Tabling) | verwandt | Sudopedia verweist aufeinander |

Gurth's Theorem steht im Solver von SudokuWiki ohne Nummer und gehört nicht zu den 42 Strategien dieses Projekts. Nr. 22 umfasst fünf Muster; zu Tridagons, Fireworks, SK Loops und Twinned XY-Chains führt die Liste der Sudopedia nichts.

## Von der Sudopedia zu SudokuWiki

Gegliedert wie die Seite der Sudopedia. Die Oberbegriffe Naked Subset und Hidden Subset sowie der Eintrag „Uniqueness Controversy“, der keine Technik beschreibt, fehlen hier.

### Singles

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Full House](https://www.sudopedia.org/wiki/Full_House) | 1 | [Singles](singles.md) | Teil von * |  |
| [Last Digit](https://www.sudopedia.org/wiki/Last_Digit) | 1 | [Singles](singles.md) | Teil von * |  |
| [Hidden Single](https://www.sudopedia.org/wiki/Hidden_Single) | 1 | [Singles](singles.md) | Teil von * |  |
| [Naked Single](https://www.sudopedia.org/wiki/Naked_Single) | 1 | [Singles](singles.md) | Teil von * |  |

### Intersections

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates) | 3 | [Pointing Pairs](pointing-pairs.md) | umfasst | dort „Pointing“ |
| [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates) | 4 | [Box/Line Reduction](box-line-reduction.md) | umfasst | dort „Claiming“ |
| [Locked Pair](https://www.sudopedia.org/wiki/Locked_Pair) | 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | Teil von * | Naked Pair im Schnitt von Linie und Block |
| [Locked Triple](https://www.sudopedia.org/wiki/Locked_Triple) | 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | Teil von * | Naked Triple im Schnitt von Linie und Block |
| [Almost Locked Candidates](https://www.sudopedia.org/wiki/Almost_Locked_Candidates) | – | – | keine Entsprechung | SudokuWiki nennt in der Strategieübersicht „Almost Locked Pair/Triple“, nicht im Solver |

### Subsets

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Naked Pair](https://www.sudopedia.org/wiki/Naked_Pair) | 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | Teil von * |  |
| [Naked Triple](https://www.sudopedia.org/wiki/Naked_Triple) | 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | Teil von * |  |
| [Naked Quad](https://www.sudopedia.org/wiki/Naked_Quad) | 14 | [Naked Quads + Hidden Quads](naked-und-hidden-quads.md) | Teil von * |  |
| [Hidden Pair](https://www.sudopedia.org/wiki/Hidden_Pair) | 2 | [Naked Pairs + Hidden Pairs](naked-und-hidden-pairs.md) | Teil von * |  |
| [Hidden Triple](https://www.sudopedia.org/wiki/Hidden_Triple) | 5 | [Naked Triples + Hidden Triples](naked-und-hidden-triples.md) | Teil von * |  |
| [Hidden Quad](https://www.sudopedia.org/wiki/Hidden_Quad) | 14 | [Naked Quads + Hidden Quads](naked-und-hidden-quads.md) | Teil von * |  |

### Fish

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [X-Wing](https://www.sudopedia.org/wiki/X-Wing) | 7 | [X-Wing](x-wing.md) | gleich * |  |
| [Swordfish](https://www.sudopedia.org/wiki/Swordfish) | 15 | [Swordfish](swordfish.md) | gleich * |  |
| [Jellyfish](https://www.sudopedia.org/wiki/Jellyfish) | 20 | [Jellyfish](jellyfish.md) | gleich * |  |
| [Squirmbag](https://www.sudopedia.org/wiki/Squirmbag) | 20 | [Jellyfish](jellyfish.md) | verwandt * | zu jedem Fisch mit fünf Linien gibt es einen ergänzenden mit höchstens vier |
| [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish) | 30 | [Finned X-Wing](finned-x-wing.md) | umfasst | Größe 2 |
| [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish) | 31 | [Finned Swordfish](finned-swordfish.md) | umfasst | Größe 3 |
| [Sashimi Fish](https://www.sudopedia.org/wiki/Sashimi_Fish) | 30 | [Finned X-Wing](finned-x-wing.md) | verwandt * | als Variante Sashimi in Nr. 30 enthalten, Größe 2 |
| [Sashimi Fish](https://www.sudopedia.org/wiki/Sashimi_Fish) | 31 | [Finned Swordfish](finned-swordfish.md) | verwandt * | als Variante Sashimi in Nr. 31 enthalten, Größe 3 |
| [Franken Fish](https://www.sudopedia.org/wiki/Franken_Fish) | – | – | keine Entsprechung | Fisch mit Blöcken als Linien |
| [Mutant Fish](https://www.sudopedia.org/wiki/Mutant_Fish) | – | – | keine Entsprechung | Fisch aus gemischten Häusern |
| [Kraken Fish](https://www.sudopedia.org/wiki/Kraken_Fish) | – | – | keine Entsprechung | Fisch mit Ketten |

### Single Digit Patterns

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Skyscraper](https://www.sudopedia.org/wiki/Skyscraper) | 17 | [X-Cycles](x-cycles.md) | Teil von * | kurze X-Chain |
| [Skyscraper](https://www.sudopedia.org/wiki/Skyscraper) | 30 | [Finned X-Wing](finned-x-wing.md) | verwandt | ein Skyscraper ist auch ein Sashimi X-Wing |
| [2-String Kite](https://www.sudopedia.org/wiki/2-String_Kite) | 17 | [X-Cycles](x-cycles.md) | Teil von * | kurze X-Chain |
| [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle) | 12 | [Rectangle Elimination](rectangle-elimination.md) | gleich | ersetzt bei SudokuWiki die früheren Empty Rectangles |
| [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle) | 27 | [Grouped X-Cycles](grouped-x-cycles.md) | Teil von | Sonderfall des Grouped Turbot Fish |

### Coloring

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Simple Colors](https://www.sudopedia.org/wiki/Simple_Colors) | 13 | [Simple Colouring](simple-colouring.md) | gleich * |  |
| [Multi-Colors](https://www.sudopedia.org/wiki/Multi-Colors) | 17 | [X-Cycles](x-cycles.md) | verwandt | laut Sudopedia gleich stark wie X-Chain |
| [Weak Colors](https://www.sudopedia.org/wiki/Weak_Colors) | 27 | [Grouped X-Cycles](grouped-x-cycles.md) | verwandt * | Färbung mit Verbindungen über Zellgruppen |
| [X-Colors](https://www.sudopedia.org/wiki/X-Colors) | 13 | [Simple Colouring](simple-colouring.md) | verwandt * | berücksichtigt zusätzlich die Folgen jeder Farbe |
| [Color Trap](https://www.sudopedia.org/wiki/Color_Trap) | 13 | [Simple Colouring](simple-colouring.md) | Teil von | Regel 4 |
| [Color Wrap](https://www.sudopedia.org/wiki/Color_Wrap) | 13 | [Simple Colouring](simple-colouring.md) | Teil von | Regel 2 |
| [Color Wing](https://www.sudopedia.org/wiki/Color_Wing) | 17 | [X-Cycles](x-cycles.md) | verwandt | laut Sudopedia dasselbe wie Multi-Colors |
| [3D Medusa](https://www.sudopedia.org/wiki/3D_Medusa) | 19 | [3D Medusa](3d-medusa.md) | gleich * |  |

### Uniqueness

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) | 8 | [Unique Rectangles 1](unique-rectangles-1.md) | umfasst | Typ 1 (UT1) |
| [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) | 21 | [Unique Rectangles 2+](unique-rectangles-2.md) | umfasst | Typ 2–6 (UT2–UT6); die Nummern weichen teilweise ab, siehe oben |
| [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test) | 24 | [Hidden Unique Rectangles](hidden-unique-rectangles.md) | umfasst | Abschnitt „Hidden Unique Rectangle“ |
| [Avoidable Rectangle](https://www.sudopedia.org/wiki/Avoidable_Rectangle) | 22 | Various static patterns | Teil von | eines von fünf Mustern |
| [Bivalue Universal Grave](https://www.sudopedia.org/wiki/Bivalue_Universal_Grave) | 6 | [BUG+1](bug-plus-1.md) | umfasst | dort der Fall BUG+1 |
| [BUG Lite](https://www.sudopedia.org/wiki/BUG_Lite) | 23 | [Extended Unique Rectangles](extended-unique-rectangles.md) | umfasst * | tödliches Muster, das kein Unique Rectangle ist |

### Chains and Loops

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | 36 | Digit Forcing Chains | umfasst * |  |
| [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | 37 | Nishio Forcing Chains | umfasst * |  |
| [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | 38 | [Cell Forcing Chains](cell-forcing-chains.md) | verwandt * | mehrere Ketten mit gemeinsamer Folge |
| [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | 39 | [Unit Forcing Chains](unit-forcing-chains.md) | verwandt * | mehrere Ketten mit gemeinsamer Folge |
| [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) | 41 | [Quad Forcing Chains](quad-forcing-chains.md) | verwandt * | mehrere Ketten mit gemeinsamer Folge |
| [X-Chain](https://www.sudopedia.org/wiki/X-Chain) | 17 | [X-Cycles](x-cycles.md) | Teil von * | entspricht der Schleife mit zwei schwachen Verbindungen an einer Zelle |
| [XY-Chain](https://www.sudopedia.org/wiki/XY-Chain) | 18 | [XY-Chain](xy-chain.md) | gleich * |  |
| [Remote Pairs](https://www.sudopedia.org/wiki/Remote_Pairs) | 18 | [XY-Chain](xy-chain.md) | Teil von | XY-Chain mit nur zwei Ziffern |
| [Fishy Cycle](https://www.sudopedia.org/wiki/Fishy_Cycle) | 17 | [X-Cycles](x-cycles.md) | Teil von | dort auch „X-Cycle“; nur die durchgehende Schleife |
| [Broken Wing](https://www.sudopedia.org/wiki/Broken_Wing) | 17 | [X-Cycles](x-cycles.md) | verwandt * | Schleife ungerader Länge aus Plätzen einer Ziffer |
| [Nice Loop](https://www.sudopedia.org/wiki/Nice_Loop) | 32 | [Alternating Inference Chains](alternating-inference-chains.md) | verwandt * | Knoten sind dort Zellen statt Kandidaten |
| [Nice Loop](https://www.sudopedia.org/wiki/Nice_Loop) | 37 | Nishio Forcing Chains | verwandt | nach einem Leserkommentar, dem der Autor zustimmt, eine unterbrochene Schleife |
| [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) | 32 | [Alternating Inference Chains](alternating-inference-chains.md) | umfasst | mit Kandidaten als Knoten |
| [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) | 38 | [Cell Forcing Chains](cell-forcing-chains.md) | verwandt * | zweite Lesart: zwei Ketten aus einer Zelle mit zwei Kandidaten |
| [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) | 39 | [Unit Forcing Chains](unit-forcing-chains.md) | verwandt * | zweite Lesart: zwei Ketten aus einem Haus mit zwei Plätzen |
| [Alternating Inference Chain](https://www.sudopedia.org/wiki/Alternating_Inference_Chain) | 32 | [Alternating Inference Chains](alternating-inference-chains.md) | gleich * |  |
| [Oriented Chains](https://www.sudopedia.org/wiki/Oriented_Chains) | – | – | keine Entsprechung | Verallgemeinerte XY-Chains (xyt, nrczt usw.) |

### Wings

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [XY-Wing](https://www.sudopedia.org/wiki/XY-Wing) | 10 | [Y-Wing](y-wing.md) | gleich * | nur der Name ist anders |
| [XYZ-Wing](https://www.sudopedia.org/wiki/XYZ-Wing) | 16 | [XYZ-Wing](xyz-wing.md) | gleich * |  |
| [WXYZ-Wing](https://www.sudopedia.org/wiki/WXYZ-Wing) | 25 | [WXYZ-Wing](wxyz-wing.md) | gleich * |  |
| [W-Wing](https://www.sudopedia.org/wiki/W-Wing) | 11 | [W-Wing](w-wing.md) | gleich * |  |
| [W-Wing](https://www.sudopedia.org/wiki/W-Wing) | 9 | [Chute Remote Pairs](chute-remote-pairs.md) | verwandt | SudokuWiki zählt sie zur Familie der W-Wings |

### Almost Locked Sets

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [ALS-XZ](https://www.sudopedia.org/wiki/ALS-XZ) | 33 | [Almost Locked Sets](almost-locked-sets.md) | Teil von * |  |
| [ALS-XZ](https://www.sudopedia.org/wiki/ALS-XZ) | 25 | [WXYZ-Wing](wxyz-wing.md) | verwandt | der WXYZ-Wing lässt sich als ALS-XZ darstellen |
| [ALS-XY-Wing](https://www.sudopedia.org/wiki/ALS-XY-Wing) | 33 | [Almost Locked Sets](almost-locked-sets.md) | verwandt * | drei statt zwei Gruppen |
| [ALS-XY-Chain](https://www.sudopedia.org/wiki/ALS-XY-Chain) | 33 | [Almost Locked Sets](almost-locked-sets.md) | verwandt * | Kette aus mehreren Gruppen |
| [Death Blossom](https://www.sudopedia.org/wiki/Death_Blossom) | 34 | [Death Blossom](death-blossom.md) | gleich * |  |

### Enumeration on Selected Cells

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Aligned Pair Exclusion](https://www.sudopedia.org/wiki/Aligned_Pair_Exclusion) | 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | gleich * |  |
| [Aligned Triple Exclusion](https://www.sudopedia.org/wiki/Aligned_Triple_Exclusion) | 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | verwandt | Erweiterung auf drei Zellen |
| [Subset Exclusion](https://www.sudopedia.org/wiki/Subset_Exclusion) | 26 | [Aligned Pair Exclusion](aligned-pair-exclusion.md) | umfasst | Erweiterung auf beliebige Zellen |

### Miscellaneous

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Sue de Coq](https://www.sudopedia.org/wiki/Sue_de_Coq) | 35 | [Sue-De-Coq](sue-de-coq.md) | gleich * |  |
| [Subset Counting](https://www.sudopedia.org/wiki/Subset_Counting) | 35 | [Sue-De-Coq](sue-de-coq.md) | umfasst | Sonderfall davon |
| [Braid Analysis](https://www.sudopedia.org/wiki/Braid_Analysis) | – | – | keine Entsprechung |  |
| [Constraint Subsets](https://www.sudopedia.org/wiki/Constraint_Subsets) | – | – | keine Entsprechung | gemeinsame Sicht auf Subsets und Fische |
| [Equivalence Marks](https://www.sudopedia.org/wiki/Equivalence_Marks) | – | – | keine Entsprechung | Markierungen ähnlich dem Färben |
| [Gurth's Symmetrical Placement](https://www.sudopedia.org/wiki/Gurth%27s_Symmetrical_Placement) | – | Gurth's Theorem | gleich * |  |

### Techniques of Last Resort

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Forcing Net](https://www.sudopedia.org/wiki/Forcing_Net) | 28 | [Forcing Nets](forcing-nets.md) | umfasst | SudokuWiki sucht nur Widersprüche, Sudopedia auch gemeinsame Folgen |
| [Forcing Net](https://www.sudopedia.org/wiki/Forcing_Net) | 42 | Bowman's Bingo | verwandt | laut SudokuWiki der fünfte Fall der Forcing Nets |
| [Tabling](https://www.sudopedia.org/wiki/Tabling) | 28 | [Forcing Nets](forcing-nets.md) | verwandt | Sudopedia nennt beide ähnlich |
| [Tabling](https://www.sudopedia.org/wiki/Tabling) | 42 | Bowman's Bingo | verwandt | Sudopedia verweist aufeinander |
| [Graded Equivalence Marks](https://www.sudopedia.org/wiki/Graded_Equivalence_Marks) | – | – | keine Entsprechung | Markierungen von zwei gegensätzlichen Annahmen aus |
| [Bowman Bingo](https://www.sudopedia.org/wiki/Bowman_Bingo) | 42 | Bowman's Bingo | gleich * | SudokuWiki verwendet seit Mai 2026 ein neues Verfahren |
| [Trial & Error](https://www.sudopedia.org/wiki/Trial_%26_Error) | 42 | Bowman's Bingo | verwandt | Sudopedia verweist aufeinander |
| [Nishio](https://www.sudopedia.org/wiki/Nishio) | 37 | Nishio Forcing Chains | verwandt * | dort nur eine Ziffer, hier Ketten über alle Ziffern |
| [Templating](https://www.sudopedia.org/wiki/Templating) | 40 | Pattern Overlay | gleich * | Sudopedia nennt beide Namen |
| [Guess](https://www.sudopedia.org/wiki/Guess) | – | – | keine Entsprechung | Raten, keine Strategie |

### Brute Force

| Sudopedia | Nr. | SudokuWiki | Beziehung | Anmerkung |
|---|---|---|---|---|
| [Backtracking Algorithms](https://www.sudopedia.org/wiki/Backtracking_Algorithms) | – | – | keine Entsprechung | für Programme |

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Schwierigkeitsgrade](schwierigkeitsgrade.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Sudoku Solver](https://www.sudokuwiki.org/Sudoku.htm), [Strategy Families](https://www.sudokuwiki.org/Strategy_Families) und Seiten einzelner Strategien
- Sudopedia: [Solving Technique](https://www.sudopedia.org/wiki/Solving_Technique) und Seiten einzelner Techniken
