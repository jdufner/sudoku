---
titel: BUG+1
typ: strategie
tags: [strategie, mittel, eindeutigkeit]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# BUG+1

Strategie Nr. 6, Grad [Mittel](schwierigkeitsgrade.md). BUG steht für „Bivalue Universal Grave“: ein Stand, in dem alle leeren Zellen zwei [Kandidaten](kandidat.md) haben. Ein solcher Stand kommt in einem eindeutig lösbaren Rätsel nicht vor. Die Strategie setzt wie [Singles](singles.md) eine Ziffer.

## Muster

Alle leeren Zellen haben genau zwei Kandidaten, nur eine hat drei. Entfernt man in dieser Zelle eine bestimmte Ziffer, steht jeder Kandidat in jedem [Haus](haus.md) genau zweimal oder gar nicht. Diese Ziffer kommt in Zeile, Spalte und Block der Zelle je dreimal vor.

## Begründung

Stünde jeder Kandidat in jedem Haus genau zweimal, ließe sich aus jeder Lösung eine zweite bilden: In jeder leeren Zelle nimmt man den jeweils anderen Kandidaten. Da das Rätsel nur eine Lösung hat, muss die überzählige Ziffer richtig sein.

## Wirkung

Die überzählige Ziffer wird in die Zelle mit drei Kandidaten gesetzt.

## Voraussetzung

Die Strategie setzt voraus, dass das Rätsel genau eine Lösung hat. Der `solver` prüft das beim Import ([REQ-0008](../requirements/req-0008-import-export.md)).

## Suchreihenfolge

Es gibt höchstens eine passende Zelle und Ziffer.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „BUG+1“ | keine |
| 2a | „Alle leeren Zellen bis auf eine haben genau zwei Kandidaten.“ | alle leeren Zellen |
| 2b | „Die 1 ist in Zeile 2, Spalte A und Block 1 dreimal Kandidat. Entfiele sie in A2, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen. A2 ist also 1.“ | zusätzlich die Plätze der Ziffer in Zeile, Spalte und Block der Zelle |
| 3 | Ziffer setzen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### BUG+1

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| A2 | 1, 5, 8 | Zelle mit drei Kandidaten |

Die 1 ist in Zeile 2, Spalte A und Block 1 dreimal Kandidat. Entfiele sie in A2, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen. A2 ist also 1. Gesetzt: 1 in A2.

Ausgangsstand, erwarteter Schritt in [06-bug-plus-1.json](../../../testdaten/strategien/06-bug-plus-1.json):

```
926851347..72436.9.43679.25439586271765412938281937564.7239.4.63981647526.472..93
```

### Zweites Beispiel

Die 1 ist in Zeile 6, Spalte G und Block 6 dreimal Kandidat. Entfiele sie in G6, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen. G6 ist also 1. G6 wird 1.

Ausgangsstand, erwarteter Schritt in [06-bug-plus-1-2.json](../../../testdaten/strategien/06-bug-plus-1-2.json):

```
245631.9.718429563936785214389147652.67253..9.52968...69.5724..57.894.26824316975
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Unique Rectangles 1](unique-rectangles-1.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [BUG](https://www.sudokuwiki.org/BUG)
- Sudopedia: [Bivalue Universal Grave](https://www.sudopedia.org/wiki/Bivalue_Universal_Grave)
