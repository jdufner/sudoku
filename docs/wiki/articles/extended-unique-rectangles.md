---
titel: Extended Unique Rectangles
typ: strategie
tags: [strategie, schwierig, eindeutigkeit]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Extended Unique Rectangles

Strategie Nr. 23, Grad [Schwierig](schwierigkeitsgrade.md). Erweitert [Unique Rectangles 1](unique-rectangles-1.md) vom Rechteck aus 2×2 Zellen mit zwei Ziffern auf 2×3 Zellen mit drei Ziffern. Umgesetzt ist Typ 1 ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Muster

Sechs leere Zellen liegen in zwei Linien (Zeilen oder Spalten) und drei kreuzenden Linien. Dabei liegen die beiden Linien in derselben Etage bzw. demselben Turm, oder die drei kreuzenden Linien liegen in derselben. Fünf der Zellen enthalten zusammen nur drei Ziffern. Die sechste enthält mindestens eine dieser drei Ziffern und mindestens eine weitere.

SudokuWiki beschreibt das Muster nur an Beispielen. Die Bedingung für die Lage folgt aus der Begründung.

## Begründung

Stünde auch in der sechsten Zelle eine der drei Ziffern, enthielten alle sechs nur diese drei. Jede der beiden Linien hätte dann alle drei Ziffern, und in jeder kreuzenden Linie stünden zwei verschiedene. Vertauscht man die Inhalte der beiden Linien in den sechs Zellen, bleiben alle Linien gültig. Auch die Blöcke bleiben gültig: Liegen die beiden Linien in einer Etage, tauscht jeder Block nur in sich. Liegen die kreuzenden Linien in einer, enthält jeder Block die drei Zellen einer Linie, also alle drei Ziffern. Das Rätsel hätte zwei Lösungen.

## Eliminierung

Die drei Ziffern werden aus der sechsten Zelle entfernt.

## Voraussetzung

Wie bei [Unique Rectangles 1](unique-rectangles-1.md#voraussetzung): Das Rätsel hat genau eine Lösung.

## Suchreihenfolge

Erst Zeilenpaare, dann Spaltenpaare, je Paar aufsteigend, je Paar die kreuzenden Tripel aufsteigend. Je Muster die Zellen zeilenweise als sechste Zelle. Der Schritt nennt als Häuser die beiden Linien und die drei kreuzenden, als Zellen die fünf, dann die sechste.

Das Muster ist selten. Unter 20.000 zufälligen minimalen Rätseln brauchten es 13.

## Lösungshilfe

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Extended Unique Rectangle“ | keine |
| 2a | „Suche in Spalte A und Spalte E sechs Zellen in drei Zeilen, von denen fünf zusammen nur drei Ziffern enthalten.“ | die beiden Linien |
| 2b | „A7, E7, A8, E8 und E9 enthalten nur 1, 3 und 6. Stünde auch in A9 eine davon, ließen sich Spalte A und Spalte E in den sechs Zellen vertauschen, und das Rätsel hätte zwei Lösungen. 1 und 6 entfallen in A9.“ | zusätzlich die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Der Testfall gibt die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Muster in zwei Spalten

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| A7, E7, A8, E8 | 1, 3, 6 | Teil des Musters |
| E9 | 1, 6 | Teil des Musters |
| A9 | 1, 5, 6 | sechste Zelle |

Spalte A und Spalte E liegen in verschiedenen Türmen, Zeile 7–9 in einer Etage. Entfernt: 1 und 6 in A9.

Ausgangsstand, erwarteter Schritt in [23-extended-unique-rectangle.json](../../../testdaten/strategien/23-extended-unique-rectangle.json):

```
2..6581..4..9238.6...1472.....296537723584...956371428.8.4.5..2..28.9..5.9.7.238.
```

### Muster in zwei Zeilen

B8, F8, B9, F9 und H9 enthalten nur 2, 3 und 6. Stünde auch in H8 eine davon, ließen sich Zeile 8 und Zeile 9 in den sechs Zellen vertauschen, und das Rätsel hätte zwei Lösungen. 3 und 6 entfallen in H8. Entfernt: 3 in H8 und 6 in H8.

Der Testfall gibt die Kandidaten des Ausgangsstands an. Ausgangsstand, erwarteter Schritt in [23-extended-unique-rectangle-zeilen.json](../../../testdaten/strategien/23-extended-unique-rectangle-zeilen.json):

```
675198..3.92354...34.267.9.2567.1...7134.9..69846.5....3..46..25.987...44.7.1.8..
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Unique Rectangles 1](unique-rectangles-1.md)
- [Unique Rectangles 2+](unique-rectangles-2.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Extended Unique Rectangles](https://www.sudokuwiki.org/Extended_Unique_Rectangles)
- Sudopedia: [BUG Lite](https://www.sudopedia.org/wiki/BUG_Lite)
