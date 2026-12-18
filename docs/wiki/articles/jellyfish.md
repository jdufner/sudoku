---
titel: Jellyfish
typ: strategie
tags: [strategie, schwierig, fisch]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Jellyfish

Strategie Nr. 20, Grad [Schwierig](schwierigkeitsgrade.md). Der Jellyfish erweitert den [Swordfish](swordfish.md) von drei auf vier Linien. Umgesetzt ist die Grundform ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Muster

Eine Ziffer ist in vier Zeilen nur noch in je zwei bis vier Zellen [Kandidat](kandidat.md), und alle diese Zellen liegen in denselben vier Spalten. Ebenso mit vertauschten Zeilen und Spalten. Nicht jede Kreuzung muss die Ziffer enthalten.

## Begründung

Die Ziffer steht in jeder der vier Zeilen in einer der vier Spalten, und zwar jedes Mal in einer anderen. Damit hat jede der vier Spalten die Ziffer schon in einer der vier Zeilen.

## Eliminierung

Die Ziffer wird aus allen anderen Zellen der vier Spalten entfernt, beim Muster in Spalten aus allen anderen Zellen der vier Zeilen.

## Suchreihenfolge

Ziffern 1–9, je Ziffer erst Gruppen aus vier Zeilen (1/2/3/4, 1/2/3/5, …), dann aus vier Spalten. Solver und generator nutzen dieselbe Funktion wie für X-Wing und Swordfish.

Der Jellyfish ist selten: Unter 100.000 zufälligen minimalen Rätseln brauchten ihn 7.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Jellyfish“ | keine |
| 2a | „Suche in Zeile 3, Zeile 4, Zeile 7 und Zeile 9 nach einer Ziffer, die dort nur in vier Spalten stehen kann.“ | die vier Zeilen bzw. Spalten des Musters |
| 2b | „Die 6 kann in Zeile 3, Zeile 4, Zeile 7 und Zeile 9 nur in Spalte C, Spalte D, Spalte G und Spalte H stehen. Sie entfällt im Rest von Spalte C, Spalte D, Spalte G und Spalte H.“ | zusätzlich die kreuzenden Linien, die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Der Testfall gibt die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Muster in Zeilen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| C3 | 1, 6, 7 | Platz der Ziffer |
| G3 | 1, 6, 7 | Platz der Ziffer |
| C4 | 1, 6, 7 | Platz der Ziffer |
| G4 | 1, 6, 7 | Platz der Ziffer |
| H4 | 1, 6, 7 | Platz der Ziffer |
| D7 | 4, 6, 8 | Platz der Ziffer |
| G7 | 3, 6, 8, 9 | Platz der Ziffer |
| H7 | 3, 6, 8, 9 | Platz der Ziffer |
| D9 | 6, 8 | Platz der Ziffer |
| G9 | 6, 8 | Platz der Ziffer |

Entfernt: 6 in C1, G1, H1, C2, G2, H2, G5, H5, G6, H6.

Ausgangsstand, erwarteter Schritt in [20-jellyfish.json](../../../testdaten/strategien/20-jellyfish.json):

```
.2.3.....9..7....2.5.298.4334.582..9..8..3..55.2.7......5.27..16...59..7279.31.54
```

### Zweites Beispiel

Die 8 kann in Zeile 1, Zeile 6, Zeile 8 und Zeile 9 nur in Spalte A, Spalte D, Spalte F und Spalte I stehen. Sie entfällt im Rest von Spalte A, Spalte D, Spalte F und Spalte I. Entfernt: 8 in I2, I3, F5, I5.

Der Testfall gibt die Kandidaten des Ausgangsstands an. Ausgangsstand, erwarteter Schritt in [20-jellyfish-2.json](../../../testdaten/strategien/20-jellyfish-2.json):

```
236.15.9.7.4.32...5.1..723.9..2.1.6362.3.....1.376..2.465123879.19.76.42.72.9..1.
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Wing](x-wing.md)
- [Swordfish](swordfish.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Jellyfish](https://www.sudokuwiki.org/Jelly_Fish_Strategy)
- Sudopedia: [Jellyfish](https://www.sudopedia.org/wiki/Jellyfish)
