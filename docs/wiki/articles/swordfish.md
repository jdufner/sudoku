---
titel: Swordfish
typ: strategie
tags: [strategie, mittel, fisch]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Swordfish

Strategie Nr. 15, Grad [Mittel](schwierigkeitsgrade.md). Der Swordfish erweitert den [X-Wing](x-wing.md) von zwei auf drei Linien.

## Muster

Eine Ziffer ist in drei Zeilen nur noch in je zwei oder drei Zellen [Kandidat](kandidat.md), und alle diese Zellen liegen in denselben drei Spalten. Ebenso mit vertauschten Zeilen und Spalten. Nicht jede Kreuzung muss die Ziffer enthalten.

## Begründung

Die Ziffer steht in jeder der drei Zeilen in einer der drei Spalten, und zwar jedes Mal in einer anderen. Damit hat jede der drei Spalten die Ziffer schon in einer der drei Zeilen.

## Eliminierung

Die Ziffer wird aus allen anderen Zellen der drei Spalten entfernt, beim Muster in Spalten aus allen anderen Zellen der drei Zeilen.

## Suchreihenfolge

Ziffern 1–9, je Ziffer erst Gruppen aus drei Zeilen (1/2/3, 1/2/4, …), dann aus drei Spalten.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Swordfish“ | keine |
| 2a | „Suche in Zeile 1, Zeile 6 und Zeile 8 nach einer Ziffer, die dort nur in drei Spalten stehen kann.“ | die drei Zeilen bzw. Spalten des Musters |
| 2b | „Die 1 kann in Zeile 1, Zeile 6 und Zeile 8 nur in Spalte B, Spalte E und Spalte I stehen. Sie entfällt im Rest von Spalte B, Spalte E und Spalte I.“ | zusätzlich die kreuzenden Linien, die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Muster in Zeilen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| B1 | 1, 5 | Platz der Ziffer |
| I1 | 1, 5, 7 | Platz der Ziffer |
| B6 | 1, 2, 3, 5, 8 | Platz der Ziffer |
| E6 | 1, 3, 6 | Platz der Ziffer |
| E8 | 1, 7 | Platz der Ziffer |
| I8 | 1, 4, 7, 8 | Platz der Ziffer |

Die 1 kann in Zeile 1, Zeile 6 und Zeile 8 nur in Spalte B, Spalte E und Spalte I stehen. Sie entfällt im Rest von Spalte B, Spalte E und Spalte I. Entfernt: 1 in B2; 1 in B4; 1 in E4; 1 in E9; 1 in I9.

Ausgangsstand, erwarteter Schritt in [15-swordfish.json](../../../testdaten/strategien/15-swordfish.json):

```
9.48263.....947.82278351469.....97..746582913..97.4...1...9823....2.569..92..3...
```

### Muster in Spalten

Die 2 kann in Spalte A, Spalte E und Spalte I nur in Zeile 1, Zeile 6 und Zeile 9 stehen. Sie entfällt im Rest von Zeile 1, Zeile 6 und Zeile 9. Entfernt: 2 in C1, G1, G6, C9.

Der Testfall gibt die Kandidaten des Ausgangsstands an. Ausgangsstand, erwarteter Schritt in [15-swordfish-spalten.json](../../../testdaten/strategien/15-swordfish-spalten.json):

```
87.4...3.36.78..141...3.8.79165423785.7863.91.83197...6.1.58743.386..529.5.3..186
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Wing](x-wing.md)
- [Jellyfish](jellyfish.md) erweitert den Swordfish auf vier Linien.
- [Finned Swordfish](finned-swordfish.md) erlaubt zusätzliche Plätze in einem Block.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Swordfish](https://www.sudokuwiki.org/Sword_Fish_Strategy)
- Sudopedia: [Swordfish](https://www.sudopedia.org/wiki/Swordfish)
