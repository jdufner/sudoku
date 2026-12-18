---
titel: Aligned Pair Exclusion
typ: strategie
tags: [strategie, schwierig]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Aligned Pair Exclusion

Strategie Nr. 26, Grad [Schwierig](schwierigkeitsgrade.md). Prüft alle Kombinationen der [Kandidaten](kandidat.md) zweier Zellen eines Hauses. Ein Kandidat, der zu keinem Kandidaten der anderen Zelle passt, entfällt. Umgesetzt ist Typ 1: Zellpaar im selben Haus, ausgeschlossen durch Zellen mit zwei Kandidaten und Almost Locked Sets bis 3 Zellen ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Muster

Zwei leere Zellen p und q in einem [Haus](haus.md). Eine Gruppe ist ein Almost Locked Set: n Zellen eines Hauses (n = 1 bis 3) mit zusammen n+1 Kandidaten. Eine einzelne Zelle mit zwei Kandidaten ist die Gruppe mit n = 1. p und q gehören nicht zur Gruppe.

Die Kombination x in p und y in q ist unmöglich, wenn

- x = y ist, weil sich p und q sehen, oder
- eine Gruppe x und y enthält, alle ihre Zellen mit x p sehen und alle ihre Zellen mit y q sehen.

## Begründung

Im zweiten Fall verlöre die Gruppe x und y. Ihren n Zellen blieben n−1 Ziffern, zu wenig. Passt ein Kandidat von p zu keinem Kandidaten von q, kann er nicht stimmen; ebenso umgekehrt.

SudokuWiki verlangt, dass jede Zelle der Gruppe beide Zellen des Paars sieht. Die Bedingung hier ist etwas weiter: Es genügt, dass die Plätze von x p sehen und die von y q. Die Begründung gilt in beiden Fällen gleich.

## Eliminierung

Jeder Kandidat von p oder q, der mit keinem Kandidaten der anderen Zelle zusammenpasst, wird entfernt. Alle in einem Schritt.

## Suchreihenfolge

Häuser in ihrer Reihenfolge, je Haus die Paare zeilenweise. Ein Paar, das in zwei Häusern liegt, wird beim ersten geprüft. Je Kombination zählt die erste Gruppe: erst Zellen mit zwei Kandidaten zeilenweise, dann je Haus die Gruppen aus 2 und aus 3 Zellen.

Der Schritt nennt das Haus und die beiden Zellen. Im Feld `gruppen` stehen die Gruppen, die die entfernten Kandidaten ausschließen, in der Reihenfolge ihrer ersten Verwendung.

APE ist unter den schwierigen Strategien die häufigste: Unter 20.000 zufälligen minimalen Rätseln wurde sie 3154-mal angewandt, fast immer mit einer Gruppe aus 2 oder 3 Zellen.

## Lösungshilfe

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Aligned Pair Exclusion“ | keine |
| 2a | „Suche in Zeile 7 zwei Zellen, deren Kandidaten nicht in jeder Kombination zusammenpassen.“ | das Haus |
| 2b | „A7 und C7 sehen sich, haben also verschiedene Ziffern. Zusammen dürfen sie außerdem keiner Gruppe aus n Zellen mit n+1 Kandidaten, die sie sehen, zwei Ziffern nehmen: G7, H7 und H8 mit 3, 5, 8 und 9. Damit passen die 5 in C7 und die 9 in C7 zu keinem Kandidaten der anderen Zelle und entfallen.“ | zusätzlich die Zellen der Gruppen, die Zellen und Kandidaten des Paars, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Beide Testfälle geben die Kandidaten des Ausgangsstands an.

| Testfall | Paar | Gruppen | Ergebnis |
|---|---|---|---|
| [26-ape-zellen-mit-zwei-kandidaten.json](../../../testdaten/strategien/26-ape-zellen-mit-zwei-kandidaten.json) | G5: 1, 6, 8; I5: 1, 2, 3, 6 | H6: 1, 8; H4: 2, 8; A5: 3, 8; D5: 6, 8 | Die 8 in G5 passt zu keinem Kandidaten von I5. Entfernt: 8 in G5. |
| [26-ape-almost-locked-set.json](../../../testdaten/strategien/26-ape-almost-locked-set.json) | A7: 5, 9; C7: 3, 4, 5, 8, 9 | G7, H7, H8 mit 3, 5, 8, 9 | Entfernt: 5 und 9 in C7. |

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [WXYZ-Wing](wxyz-wing.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Aligned Pair Exclusion](https://www.sudokuwiki.org/Aligned_Pair_Exclusion)
- Sudopedia: [Aligned Pair Exclusion](https://www.sudopedia.org/wiki/Aligned_Pair_Exclusion), [Subset Exclusion](https://www.sudopedia.org/wiki/Subset_Exclusion)
