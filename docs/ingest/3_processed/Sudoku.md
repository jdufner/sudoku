# Sudoku

## Ziel

Das ist ein Sudoku, das sowohl auf dem Desktop als auch auf dem Handy gespielt werden kann (werbefrei).
Die Rätsel sind liegen in verschiedenen Schwierigkeitsgraden vor.
Je höher der Schwierigkeitsgrad desto fortgeschrittenere Lösungsstrategien müssen angewendet werden.
Das Sudoku bietet dem Spieler verschiedene Hilfsmittel zur Lösung an.

## Spielbeschreibung

Ein Sudoku ist ein Rätselspiel, bei dem in jeder Zeile, Spalte oder Block die Zahl 1-9 genau einmal vorkommt.
Im Rätsel sind einige Zellen leer, die vom Spieler gefüllt werden müssen, um die vorige Bedingung zu erfüllen.

### Spielfeld

#### Definition

Das Spielfeld besteht aus einem Raster von 81 Zellen, 9 Zeilen x 9 Spalten.
Die Zeilen werden mit 1-9 und die Spalten A-I bezeichnet.

|   | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| 1 |   |   |   |   |   |   |   |   |   |
| 2 |   |   |   |   |   |   |   |   |   |
| 3 |   |   |   |   |   |   |   |   |   |
| 4 |   |   |   |   |   |   |   |   |   |
| 5 |   |   |   |   |   |   |   |   |   |
| 6 |   |   |   |   |   |   |   |   |   |
| 7 |   |   |   |   |   |   |   |   |   |
| 8 |   |   |   |   |   |   |   |   |   |
| 9 |   |   |   |   |   |   |   |   |   |

Das Raster kann weiter unterteilt werden:
* 1 Raster mit 81 Zellen A1:I9
* 3 Türme mit jeweils 27 Zellen A1:C9, D1:F9, G1:I9
* 3 Etage mit jeweils 27 Zellen A1:I3, A4:I6, A7:I9
* 9 Zeilen mit jeweils 9 Zellen A1:I1, A2:I2, A3:I3, A4:I4, A5:I5, A6:I6, A7:I7, A8:I8, A9:I9 
* 9 Spalten mit jeweils 9 Zellen A1:A9, B1:B9, C1:C9, D1:D9, E1:E9, F1:F9, G1:G9, H1:H9, I1:I9
* 9 Blöcke mit jeweils 9 Zellen A1:C3, D1:F3, G1:I3, A4:C6, D4:F6, G4:I6, A7:C9, D7:F9, G7:I9
* 81 Zellen A1, A2, ..., A9, B1, ..., I9
* Jede Zelle hat Kandidaten 1-9.

Anmerkungen:
* Der Überbegriff für Zeilen, Spalten und Blöcke ist Haus.

#### Im- / Export

Für Im-/Export eines Sudokus kann ein komplettes Spielfeld wie folgt in Kurzschreibweise geschrieben werden.
Es werden dazu alle Zellen zeilweise aneinander geschrieben.
Leere Zellen werden durch einen '.' oder '0' repräsentiert, wobei '.' bevorzugt wird.

Schreibweise mit '.':

    3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4

Schreibweise mit '0':

    300967001040302080020000070070000090000873000500010003004705100905000207800621004

### Lösungsstrategien

Es werden folgende Lösungsstrategien implementiert:
1. [Singles](https://www.sudokuwiki.org/Getting_Started)
2. Pairs [Naked](https://www.sudokuwiki.org/Naked_Candidates#NP) + [Hidden](https://www.sudokuwiki.org/Hidden_Candidates#NP)
3. [Pointing Pairs](https://www.sudokuwiki.org/Intersection_Removal)
4. [Box/Line Reduction](https://www.sudokuwiki.org/Intersection_Removal#LBR)
5. Triples [Naked](https://www.sudokuwiki.org/Naked_Candidates#NT) + [Hidden](https://www.sudokuwiki.org/Hidden_Candidates#HT)
6. [BUG+1](https://www.sudokuwiki.org/BUG)
7. [X-Wing](https://www.sudokuwiki.org/X_Wing_Strategy)
8. [Unique Rectangles 1](https://www.sudokuwiki.org/Unique_Rectangles)
9. [Chute Remote Pairs](https://www.sudokuwiki.org/Chute_Remote_Pairs)
10. [Y-Wing](https://www.sudokuwiki.org/Y_Wing_Strategy)
11. [W-Wing](https://www.sudokuwiki.org/W_Wing_Strategy)
12. [Rectangle Elimination](https://www.sudokuwiki.org/Rectangle_Elimination)
13. [Simple Colouring](https://www.sudokuwiki.org/Simple_Colouring)
14. Quads [Naked](https://www.sudokuwiki.org/Naked_Candidates#NQ) + [Hidden](https://www.sudokuwiki.org/Hidden_Candidates#NP)
15. [Swordfish](https://www.sudokuwiki.org/Sword_Fish_Strategy)
16. [XYZ Wing](https://www.sudokuwiki.org/XYZ_Wing)
17. [X-Cycles](https://www.sudokuwiki.org/X_Cycles)
18. [XY-Chain](https://www.sudokuwiki.org/XY_Chains)
19. [3D Medusa](https://www.sudokuwiki.org/3D_Medusa)
20. [Jellyfish](https://www.sudokuwiki.org/Jelly_Fish_Strategy)
21. [Unique Rectangles 2+](https://www.sudokuwiki.org/Unique_Rectangles)
22. [Various static patterns](https://www.sudokuwiki.org/Static_Patterns)
23. [Extended Unique Rectangles](https://www.sudokuwiki.org/Extended_Unique_Rectangles)
24. [Hidden Unique Rectangles](https://www.sudokuwiki.org/Hidden_Unique_Rectangles)
25. [WXYZ-Wing](https://www.sudokuwiki.org/WXYZ_Wing)
26. [Aligned Pair Exclusion](https://www.sudokuwiki.org/Aligned_Pair_Exclusion)
27. [Grouped X-Cycles](https://www.sudokuwiki.org/Grouped_X_Cycles)
28. [Forcing Nets](https://www.sudokuwiki.org/Forcing_Nets)
29. [Exocet](https://www.sudokuwiki.org/Exocet)
30. [Finned X-Wing](https://www.sudokuwiki.org/Finned_X_Wing)
31. [Finned Swordfish](https://www.sudokuwiki.org/Finned_Swordfish)
32. [Alternating Inference Chains](https://www.sudokuwiki.org/Alternating_Inference_Chains)
33. [Almost Locked Sets](https://www.sudokuwiki.org/Almost_Locked_Sets)
34. [Death Blossom](https://www.sudokuwiki.org/Death_Blossom)
35. [Sue-De-Coq](https://www.sudokuwiki.org/Sue_De_Coq)
36. [Digit Forcing Chains](https://www.sudokuwiki.org/Digit_Forcing_Chains)
37. [Nishio Forcing Chains](https://www.sudokuwiki.org/Nishio_Forcing_Chains)
38. [Cell Forcing Chains](https://www.sudokuwiki.org/Cell_Forcing_Chains)
39. [Unit Forcing Chains](https://www.sudokuwiki.org/Unit_Forcing_Chains)
40. [Pattern Overlay](https://www.sudokuwiki.org/Pattern_Overlay)
41. [Quad Forcing CHains](https://www.sudokuwiki.org/Cell_Forcing_Chains)
42. [Bowman's Bingo](https://www.sudokuwiki.org/Bowmans_Bingo)

Die Lösungsstrategien sind nach Schwierigkeitsgrad sortiert:
* Leicht: 1-5
* Schwierig: 6-16
* Teuflisch: 17-26
* Extrem: 27-41
* Letzter Ausweg: 42

## GUI

Das GUI soll in HTML, CSS und Typescript implementiert werden.
Das GUI ist das UI für den Spieler zum Lösen von Sudokus.

### Features

* Timer
* Rückgängig
* Visuelle und spielerische Hilfsmittel (siehe unten)
* Speicherung des Spielstands
* Bisherige Spiele
* Offline-Fähigkeit

### Implementierungshinweise

Die Implementierung der Lösungsstrategien in Typescript soll auch außerhalb vom Brower testbar sein.

### Releases

* Ein Release pro Monat mit Rätseln für jeden Tag des Monats in den verschiedenen Schwierigkeitsgraden.

### Hilfsmittel

Die Sudoku soll dem Spieler folgende Hilfsmittel anbieten:
* Farbige Hervorhebung gleicher Ziffern (optional nur gesetzte Ziffern oder der gesetzten Ziffern und der Kandidaten)
* Farbiges Hervorhebung der Bereiche in der die ausgewählte Ziffer nicht mehr gesetzt werden kann.
* Kandidaten, in einem verkleinerten 3x3 Raster oder mittig und rechts oben
* Zellenweise Einfärbung (maximal 2 Farben pro Zelle)
* Automatische Ermittlung der Kandidaten
* Schrittweise Hilfe zur Eliminierung des nächsten Kandidaten
    * Nennung der Lösungsstrategie
    * Nennung des Zeile, Spalte oder Haus
    * Nennung des Werts
    * Setzen des nächsten Wert

## Backend in Rust

Das Backend ist für die Generierung von Rätseln zuständig.
Typescript / Javascript, das im UI genutzt wird, ist für die aufwändige Generierung zu langsam, daher soll die Generierung in Rust implementiert werden.
Das Backend implementiert dieselben Lösungsstrategien wie das UI.

## Referenzen

* [SudokuWiki.org](https://www.sudokuwiki.org/Sudoku.htm)
* [Sudopedia](https://www.sudopedia.org/)
* [Every Sudoku Technique Explained! (Easiest to Hardest)](https://www.youtube.com/watch?v=5WG__A1h3WA)
* [Every Advanced Sudoku Techniques Explained! (Easiest to Hardest)](https://www.youtube.com/watch?v=IhDRyhK6gCw)
