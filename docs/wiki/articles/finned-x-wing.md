---
titel: Finned X-Wing
typ: strategie
tags: [strategie, extrem, fisch]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Finned X-Wing

Strategie Nr. 30, Grad [Extrem](schwierigkeitsgrade.md). Ein [X-Wing](x-wing.md), den einzelne zusätzliche Plätze der Ziffer stören, erlaubt trotzdem noch Eliminierungen. Diese Plätze heißen Flossen (englisch „fins“). Umgesetzt ist das Grundmuster samt Sashimi ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)).

## Muster

Eine Ziffer ist in zwei Zeilen [Kandidat](kandidat.md) in denselben zwei Spalten, wie beim X-Wing. Dazu kommen weitere Plätze in diesen Zeilen, die Flossen. Alle Flossen liegen in einem Block. Ebenso mit vertauschten Zeilen und Spalten.

Eine Ecke des X-Wings darf fehlen. Diese Form heißt Sashimi.

## Begründung

Es gibt zwei Möglichkeiten:

- Die Ziffer steht in keiner Flosse. Dann gilt der X-Wing, und sie entfällt im Rest der beiden Spalten.
- Die Ziffer steht in einer Flosse. Dann entfällt sie im Rest des Blocks.

Was in beiden Fällen entfällt, entfällt sicher.

## Eliminierung

Die Ziffer wird aus den Zellen entfernt, die im Block der Flossen und zugleich in einer der beiden Spalten liegen, aber nicht zum Muster gehören; beim Muster in Spalten entsprechend in einer der beiden Zeilen.

## Suchreihenfolge

Ziffern 1–9, je Ziffer erst Paare aus Zeilen (1/2, 1/3, …), dann aus Spalten. Je Paar werden die kreuzenden Linien, in denen mindestens eine Zelle des Paars die Ziffer enthält, ebenfalls paarweise in ihrer Reihenfolge geprüft. Nr. 30 wird vor Nr. 27 gesucht, weil ein [Grouped X-Cycle](grouped-x-cycles.md) jeden Finned X-Wing mit erfasst.

Unter 8.604 zufälligen minimalen Rätseln kam der Finned X-Wing in 98 vor; 14 davon ließen sich damit lösen.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Finned X-Wing“ | keine |
| 2a | „Suche in Zeile 6 und Zeile 8 nach einer Ziffer, die dort fast nur in zwei Spalten stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.“ | die beiden Zeilen bzw. Spalten des Musters |
| 2b | „Steht die 4 nicht in den Flossen G6 und I6, steht sie in Zeile 6 und Zeile 8 nur in Spalte E und Spalte H und entfällt im Rest von Spalte E und Spalte H. Sonst steht sie in Block 6 in einer Flosse. In beiden Fällen entfällt sie in H4.“ | zusätzlich der Block der Flossen, die Ecken, in einer zweiten Farbe die Flossen, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Der erste und der dritte Testfall geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Muster in Zeilen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| E6 | 3, 4, 5 | Ecke |
| G6 | 4, 5, 8 | Flosse |
| H6 | 3, 4, 8 | Ecke |
| I6 | 3, 4, 5 | Flosse |
| E8 | 4, 7 | Ecke |
| H8 | 2, 4 | Ecke |

Die Flossen liegen in Block 6. Entfernt: 4 in H4.

Ausgangsstand, erwarteter Schritt in [30-finned-x-wing.json](../../../testdaten/strategien/30-finned-x-wing.json):

```
6..21..5....6.....2..4.9.679....16....6.2.9711729.6...364592718...1.83.6..1.6..9.
```

### Muster in Spalten

Die 3 steht in Spalte B und Spalte D bis auf die Flosse B4 nur in Zeile 2 und Zeile 6. Entfernt: 3 in A6. Das Rätsel stammt von SudokuWiki und ist dort mit zwei Finned X-Wings und sonst nur Singles lösbar.

Ausgangsstand, erwarteter Schritt in [30-finned-x-wing-spalten.json](../../../testdaten/strategien/30-finned-x-wing-spalten.json):

```
9...4.38.7.4.8.95..8.9..14...769.824629418735..8...619.7.162.9889.734.61...859.73
```

### Sashimi

Die 9 steht in Zeile 4 in B4 und den Flossen D4 und F4, in Zeile 7 in B7 und E7. Die Ecke E4 fehlt. Entfernt: 9 in E5.

Ausgangsstand, erwarteter Schritt in [30-finned-x-wing-sashimi.json](../../../testdaten/strategien/30-finned-x-wing-sashimi.json):

```
2.9..14...16........52....15.8.1.342123....6..6432815.6.14.2.83..2.83.1.837165..4
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Wing](x-wing.md)
- [Finned Swordfish](finned-swordfish.md) erweitert das Muster auf drei Linien.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Finned X-Wing](https://www.sudokuwiki.org/Finned_X_Wing)
- Sudopedia: [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish)
