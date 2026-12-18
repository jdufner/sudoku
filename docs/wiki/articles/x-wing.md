---
titel: X-Wing
typ: strategie
tags: [strategie, mittel, fisch]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# X-Wing

Strategie Nr. 7, Grad [Mittel](schwierigkeitsgrade.md). Eine Ziffer steht in zwei parallelen Linien nur an denselben zwei Stellen. Daraus folgt, wo sie in den kreuzenden Linien steht.

## Muster

Eine Ziffer ist in zwei Zeilen nur noch in je zwei Zellen [Kandidat](kandidat.md), und diese Zellen liegen in denselben zwei Spalten. Ebenso mit vertauschten Zeilen und Spalten.

## Begründung

Die Ziffer steht in jeder der beiden Zeilen in einer der beiden Spalten, und zwar in verschiedenen. Damit hat jede der beiden Spalten die Ziffer schon in einer der zwei Zeilen.

## Eliminierung

Die Ziffer wird aus allen anderen Zellen der beiden Spalten entfernt, beim Muster in Spalten aus allen anderen Zellen der beiden Zeilen.

## Suchreihenfolge

Ziffern 1–9, je Ziffer erst Zeilenpaare (1/2, 1/3, …), dann Spaltenpaare.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „X-Wing“ | keine |
| 2a | „Suche in Zeile 6 und Zeile 7 nach einer Ziffer, die dort nur in zwei Spalten stehen kann.“ | die beiden Zeilen bzw. Spalten des Musters |
| 2b | „Die 5 kann in Zeile 6 und Zeile 7 nur in Spalte A und Spalte I stehen. Sie entfällt im Rest von Spalte A und Spalte I.“ | zusätzlich die kreuzenden Linien, die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Muster in Zeilen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| A6 | 5, 7 | Eckpunkt |
| I6 | 5, 7 | Eckpunkt |
| A7 | 1, 5 | Eckpunkt |
| I7 | 1, 5 | Eckpunkt |

Die 5 kann in Zeile 6 und Zeile 7 nur in Spalte A und Spalte I stehen. Sie entfällt im Rest von Spalte A und Spalte I. Entfernt: 5 in I5; 5 in A8; 5 in I8; 5 in A9.

Ausgangsstand, erwarteter Schritt in [07-x-wing-zeilen.json](../../../testdaten/strategien/07-x-wing-zeilen.json):

```
356817429.9.54216321436975843175689298.234.1..6219834..4967328..7.42.93..2398..74
```

### Muster in Spalten

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| C1 | 1, 4 | Eckpunkt |
| E1 | 3, 4, 5 | Eckpunkt |
| C7 | 1, 4 | Eckpunkt |
| E7 | 4, 5, 7 | Eckpunkt |

Die 4 kann in Spalte C und Spalte E nur in Zeile 1 und Zeile 7 stehen. Sie entfällt im Rest von Zeile 1 und Zeile 7. Entfernt: 4 in F1; 4 in D7.

Ausgangsstand, erwarteter Schritt in [07-x-wing-spalten.json](../../../testdaten/strategien/07-x-wing-spalten.json):

```
7..8..926.62.91875985267413873.2.691129..65485461892376....23892.79.8164.9861.752
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Swordfish](swordfish.md)
- [Box/Line Reduction](box-line-reduction.md)
- [Finned X-Wing](finned-x-wing.md) erlaubt zusätzliche Plätze in einem Block.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [X-Wing](https://www.sudokuwiki.org/X_Wing_Strategy)
- Sudopedia: [X-Wing](https://www.sudopedia.org/wiki/X-Wing)
