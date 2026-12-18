---
titel: Unique Rectangles 2+
typ: strategie
tags: [strategie, schwierig, eindeutigkeit]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Unique Rectangles 2+

Strategie Nr. 21, Grad [Schwierig](schwierigkeitsgrade.md). Erweitert [Unique Rectangles 1](unique-rectangles-1.md) auf Rechtecke, in denen zwei Ecken weitere [Kandidaten](kandidat.md) haben. Umgesetzt sind Typ 2, 3 (mit Paar) und 4, jeweils in beiden Lagen; nicht Typ 2C, 2D, Typ 3 mit Tripel und Typ 5 ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Muster

Vier leere Zellen liegen in zwei Zeilen, zwei Spalten und genau zwei Blöcken, alle mit den Kandidaten a und b:

- **Boden:** zwei Ecken auf einer Seite des Rechtecks mit genau a und b.
- **Dach:** die beiden anderen Ecken, mit weiteren Kandidaten.

Das Dach liegt entweder in einem Block (Typ 2, 3, 4) oder in zwei Blöcken (Lage b: 2b, 3b, 4b). In der Lage b teilen sich die Dachzellen nur eine Zeile oder Spalte, sonst auch den Block.

## Begründung

Stünden im Dach nur a und b, ließen sich a und b im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Mindestens eine Dachzelle enthält also eine ihrer weiteren Ziffern.

## Typen und Eliminierung

| Typ | Befund | Eliminierung |
|---|---|---|
| 2 | Beide Dachzellen haben genau dieselbe weitere Ziffer c. | c steht im Dach und entfällt in allen Zellen, die beide Dachzellen sehen. |
| 3 | Die Dachzellen haben zusammen genau zwei weitere Ziffern x und y, und eine Zelle in einem Haus, das sie teilen, enthält genau x und y. | Das Dach wirkt wie eine Zelle mit x und y und bildet mit dieser Zelle ein [Naked Pair](naked-und-hidden-pairs.md): x und y entfallen im Rest des Hauses. |
| 4 | In einem Haus, das die Dachzellen teilen, steht a nur im Dach. | a steht in einer Dachzelle; stünde b in der anderen, gäbe es zwei Lösungen. b entfällt in beiden Dachzellen. |

## Voraussetzung

Wie bei [Unique Rectangles 1](unique-rectangles-1.md#voraussetzung): Das Rätsel hat genau eine Lösung.

## Suchreihenfolge

Ziffernpaare aufsteigend, je Paar die Rechtecke wie bei Nr. 8. Je Rechteck Typ 2, 3, 4 der Reihe nach. Bei Typ 3 und 4 die geteilten Häuser in der Reihenfolge Zeilen, Spalten, Blöcke, bei Typ 4 je Haus a vor b.

Der Schritt nennt den Typ (`regel`), als Häuser die beiden Blöcke und bei Typ 3 und 4 das geteilte Haus, als Zellen den Boden, das Dach und bei Typ 3 die Zelle mit x und y.

## Lösungshilfe

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Unique Rectangle“ | keine |
| 2a | „Suche in Block 6 und Block 9 nach einem Rechteck mit denselben zwei Ziffern, in dem zwei Ecken weitere Kandidaten haben.“ | die beiden Blöcke |
| 2b | Typ 2: „G7 und G8 enthalten nur 4 und 8. D7 und D8 enthalten außer 4 und 8 nur die 1. Fehlte sie in beiden, ließen sich 4 und 8 im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die 1 steht also in D7 oder D8 und entfällt in allen Zellen, die beide sehen.“ | zusätzlich alle Kandidaten der Zellen des Musters, das geteilte Haus, die zu entfernenden Kandidaten |
| | Typ 3: „G5 und H5 enthalten nur 2 und 5. G9 und H9 enthalten außer 2 und 5 noch 3 und 7. Eine davon steht in G9 oder H9, sonst hätte das Rätsel zwei Lösungen. Zusammen mit E9, das nur 3 und 7 enthält, bilden sie in Zeile 9 ein Paar. 3 und 7 entfallen im Rest von Zeile 9.“ | |
| | Typ 4: „A7 und A9 enthalten nur 3 und 5. In Spalte E kann die 3 nur in E7 und E9 stehen. Stünde in der anderen Zelle die 5, ließen sich 3 und 5 im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die 5 entfällt in E7 und E9.“ | |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Ein Testfall je Typ und Lage. Typ 3, 4 und 4b ergeben sich aus den Spielregeln und lassen sich direkt importieren; die übrigen geben die Kandidaten des Ausgangsstands an.

| Typ | Datei | Boden | Dach | Ergebnis |
|---|---|---|---|---|
| 2 | [21-unique-rectangle-typ-2.json](../../../testdaten/strategien/21-unique-rectangle-typ-2.json) | G7, G8: 4, 8 | D7, D8: 1, 4, 8 | Entfernt: 1 in D9. |
| 2b | [21-unique-rectangle-typ-2b.json](../../../testdaten/strategien/21-unique-rectangle-typ-2b.json) | H3, H5: 1, 8 | G3, G5: 1, 8, 9 | Entfernt: 9 in G1. |
| 3 | [21-unique-rectangle-typ-3.json](../../../testdaten/strategien/21-unique-rectangle-typ-3.json) | G5, H5: 2, 5 | G9, H9: 2, 3, 5, 7; Paar E9: 3, 7 | Entfernt: 7 in I9. |
| 3b | [21-unique-rectangle-typ-3b.json](../../../testdaten/strategien/21-unique-rectangle-typ-3b.json) | A6, A9: 1, 6 | C6: 1, 3, 6; C9: 1, 5, 6; Paar C7: 3, 5 | Entfernt: 5 in C1, C2. |
| 4 | [21-unique-rectangle-typ-4.json](../../../testdaten/strategien/21-unique-rectangle-typ-4.json) | A7, A9: 3, 5 | E7: 2, 3, 5, 7; E9: 3, 4, 5 | Die 3 hat in Spalte E nur E7 und E9. Entfernt: 5 in E7, E9. |
| 4b | [21-unique-rectangle-typ-4b.json](../../../testdaten/strategien/21-unique-rectangle-typ-4b.json) | F1, F7: 1, 8 | E1: 1, 4, 8; E7: 1, 5, 8 | Die 8 hat in Spalte E nur E1 und E7. Entfernt: 1 in E1, E7. |

Ausgangsstände zum Import:

```
Typ 3:  79...3.6.31.2..98.682..9..3159.2..4.473198..62685....9531..2.9.927..56..8469.1...
Typ 4:  2583964711478..963963417.5.7156.938.639.8..1.8241.3.9..8.....4.49..68.3..76....2.
Typ 4b: 973....525..732....2..953..6.28.95....9..6....15..3...397...246254967813.6.324795
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Unique Rectangles 1](unique-rectangles-1.md)
- [Extended Unique Rectangles](extended-unique-rectangles.md)
- [Hidden Unique Rectangles](hidden-unique-rectangles.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Unique Rectangles](https://www.sudokuwiki.org/Unique_Rectangles)
- Sudopedia: [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test)
