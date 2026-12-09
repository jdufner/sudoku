# Sudoku

## Ziel

Das ist ein Sudoku in HTML, das sowohl auf dem Desktop als auch auf dem Handy gespielt werden kann (werbefrei).
Die Rätsel sind liegen in verschiedenen Schwierigkeitsgraden vor.
Je höher der Schwierigkeitsgrad desto fortgeschrittenere Lösungsstrategien müssen angewendet werden.
Das Sudoku bietet dem Spieler verschiedene Hilfsmittel zur Lösung an.

## Lösungsstrategien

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

## Hilfsmittel

Die Sudoku soll dem Spieler folgende Hilfsmittel anbieten:
* Farbige Hervorhebung gleicher Ziffern (optional nur gesetzte Ziffern oder der gesetzten Ziffern und der Kandidaten)
* Farbiges Hervorhebung der Bereiche in der die ausgewählte Ziffer nicht mehr gesetzt werden kann.
* Kandidaten, in einer verkleinerten 3x3 Matrix oder mittig und rechts oben
* Zellenweises Einfärbung (maximal bis zu 4 Farben pro Zelle)
* Automatische Ermittlung der Kandidaten
* Schrittweise Hilfe zur Eliminierung des nächsten Kandidaten
    * Nennung des Algorithmus
    * Nennung des Zeile, Spalte oder Haus
    * Nennung des Werts
    * Setzen des nächsten Wert

## Referenzen

* [SudokuWiki.org](https://www.sudokuwiki.org/Sudoku.htm)
* [Sudopedia](https://www.sudopedia.org/)
* [Every Sudoku Technique Explained! (Easiest to Hardest)](https://www.youtube.com/watch?v=5WG__A1h3WA)
* [Every Advanced Sudoku Techniques Explained! (Easiest to Hardest)](https://www.youtube.com/watch?v=IhDRyhK6gCw)
