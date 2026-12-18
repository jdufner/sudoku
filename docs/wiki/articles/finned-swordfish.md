---
titel: Finned Swordfish
typ: strategie
tags: [strategie, extrem, fisch]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Finned Swordfish

Strategie Nr. 31, Grad [Extrem](schwierigkeitsgrade.md). Der Finned Swordfish überträgt den [Finned X-Wing](finned-x-wing.md) auf drei Linien: ein [Swordfish](swordfish.md) mit zusätzlichen Plätzen der Ziffer, den Flossen. Umgesetzt ist das Grundmuster samt Sashimi ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)).

## Muster

Eine Ziffer ist in drei Zeilen [Kandidat](kandidat.md) und steht dort bis auf die Flossen nur in denselben drei Spalten. Alle Flossen liegen in einem Block. Ebenso mit vertauschten Zeilen und Spalten.

Wie beim Swordfish muss die Ziffer nicht an allen neun Kreuzungen möglich sein. Fehlt sie gerade an den Kreuzungen der Flossenzeile im Block der Flossen, heißt die Form Sashimi.

## Begründung

Es gibt zwei Möglichkeiten:

- Die Ziffer steht in keiner Flosse. Dann gilt der Swordfish, und sie entfällt im Rest der drei Spalten.
- Die Ziffer steht in einer Flosse. Dann entfällt sie im Rest des Blocks.

Was in beiden Fällen entfällt, entfällt sicher.

## Eliminierung

Die Ziffer wird aus den Zellen entfernt, die im Block der Flossen und zugleich in einer der drei Spalten liegen, aber nicht zum Muster gehören; beim Muster in Spalten entsprechend in einer der drei Zeilen.

## Suchreihenfolge

Ziffern 1–9, je Ziffer erst drei Zeilen (1/2/3, 1/2/4, …), dann drei Spalten. Je Auswahl werden die kreuzenden Linien, in denen mindestens eine Zelle der Auswahl die Ziffer enthält, ebenfalls zu dritt in ihrer Reihenfolge geprüft. Nr. 31 wird wie Nr. 30 vor Nr. 27 gesucht.

Unter 21.344 zufälligen minimalen Rätseln kam der Finned Swordfish in 145 vor; 32 davon ließen sich lösen.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Finned Swordfish“ | keine |
| 2a | „Suche in Zeile 2, Zeile 6 und Zeile 8 nach einer Ziffer, die dort fast nur in drei Spalten stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.“ | die drei Zeilen bzw. Spalten des Musters |
| 2b | „Steht die 7 nicht in der Flosse I6, steht sie in Zeile 2, Zeile 6 und Zeile 8 nur in Spalte E, Spalte F und Spalte G und entfällt im Rest von Spalte E, Spalte F und Spalte G. Sonst steht sie in Block 6 in einer Flosse. In beiden Fällen entfällt sie in G4.“ | zusätzlich der Block der Flossen, die Ecken, in einer zweiten Farbe die Flossen, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Alle Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Muster in Zeilen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| E2 | 1, 7, 9 | Ecke |
| F2 | 7, 9 | Ecke |
| F6 | 6, 7 | Ecke |
| G6 | 3, 6, 7 | Ecke |
| I6 | 3, 7 | Flosse |
| E8 | 7, 8 | Ecke |
| G8 | 7, 8 | Ecke |

Die Flosse liegt in Block 6. Entfernt: 7 in G4.

Ausgangsstand, erwarteter Schritt in [31-finned-swordfish.json](../../../testdaten/strategien/31-finned-swordfish.json):

```
2465...7.5836........342586.5.83..4..3...4.588.425....925.6..3.4619.3.25378425961
```

### Muster in Spalten

Die 3 steht in Spalte A, Spalte E und Spalte I bis auf die Flosse E9 nur in Zeile 3, Zeile 5 und Zeile 7. Entfernt: 3 in D7. Das ist das erste Beispiel von SudokuWiki, mit derselben Flosse und derselben Eliminierung.

Ausgangsstand, erwarteter Schritt in [31-finned-swordfish-spalten.json](../../../testdaten/strategien/31-finned-swordfish-spalten.json):

```
6.5418..28...72..121.....8.9.8265..4.5.18.2..1..7.38.5.8.....2.5...2...87..8.16.9
```

### Sashimi

Die 7 steht in Zeile 1, Zeile 6 und Zeile 7 bis auf die Flosse H6 nur in Spalte B, Spalte E und Spalte G. In Zeile 6 steht sie außer in der Flosse nur in B6; die Ecke G6 im Block der Flosse fehlt. Entfernt: 7 in G5.

Ausgangsstand, erwarteter Schritt in [31-finned-swordfish-sashimi.json](../../../testdaten/strategien/31-finned-swordfish-sashimi.json):

```
2.31.4.5.58.6.342.9.4..5.3.849..7.1535...9..86.2..89.3.359.6.82726..1594.98..23..
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Finned X-Wing](finned-x-wing.md)
- [Swordfish](swordfish.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Finned Swordfish](https://www.sudokuwiki.org/Finned_Swordfish)
- Sudopedia: [Finned Fish](https://www.sudopedia.org/wiki/Finned_Fish)
