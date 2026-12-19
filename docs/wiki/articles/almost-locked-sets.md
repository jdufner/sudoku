---
titel: Almost Locked Sets
typ: strategie
tags: [strategie, extrem]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Almost Locked Sets

Strategie Nr. 33, Grad [Extrem](schwierigkeitsgrade.md), kurz ALS. Zwei Gruppen von Zellen, denen je nur ein Kandidat zur festen Gruppe fehlt, sind über eine gemeinsame Ziffer verbunden. Umgesetzt ist die Regel ALS-XZ ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)).

## Muster

Ein Almost Locked Set ist eine Gruppe aus n Zellen eines [Hauses](haus.md), die zusammen genau n+1 [Kandidaten](kandidat.md) enthalten. Auch eine einzelne Zelle mit zwei Kandidaten zählt. Fehlt der Gruppe eine ihrer Ziffern, stehen alle übrigen darin.

Gesucht sind zwei solche Gruppen ohne gemeinsame Zelle und zwei Ziffern X und Z, die in beiden vorkommen:

- **X** ist die verbindende Ziffer: Jeder ihrer Plätze in der einen Gruppe sieht jeden in der anderen.
- **Z** ist jede andere gemeinsame Ziffer.

## Begründung

X kann nicht in beiden Gruppen stehen, weil sich alle ihre Plätze sehen. Mindestens einer Gruppe fehlt X also. In dieser Gruppe stehen dann alle übrigen Ziffern, auch Z. Damit steht Z in mindestens einer der beiden Gruppen.

## Eliminierung

Z wird aus allen Zellen entfernt, die jeden Platz von Z in beiden Gruppen sehen. Gibt es mehrere Ziffern Z, gilt das für jede.

Sind zwei gemeinsame Ziffern verbindend, erlaubt SudokuWiki weitere Eliminierungen („Double Linked“). Sie gehören nicht zum Grundmuster und sind nicht umgesetzt. Die einfache Regel gilt dann für jede der beiden als X.

## Suchreihenfolge

Es gilt das Paar mit den wenigsten Zellen. Bei gleicher Zahl entscheidet die Reihenfolge der Gruppen: erst nach Größe, dann nach ihren Zellen zeilenweise; verglichen wird die erste Gruppe, dann die zweite. Danach gilt die kleinste Ziffer X, die etwas entfernt. Liegt eine Gruppe in zwei Häusern, zählt das erste in der Reihenfolge Zeilen, Spalten, Blöcke.

Unter 116.380 zufälligen minimalen Rätseln kamen Almost Locked Sets in 1.243 vor; 435 davon ließen sich lösen. Die beiden Gruppen hatten zusammen meist 5 bis 9 Zellen.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Almost Locked Sets“ | keine |
| 2a | „Suche zwei Gruppen von Zellen, jede in einem Haus und mit genau einem Kandidaten mehr als Zellen. Eine gemeinsame Ziffer darf nur in einer der beiden Gruppen stehen können.“ | die Zellen beider Gruppen |
| 2b | „C4 und C8 enthalten nur 1, 2 und 4; A2, A6, A7, A8 und A9 enthalten nur 1, 2, 4, 5, 8 und 9. Die 1 kann nur in einer der beiden Gruppen stehen, weil sich ihre Plätze sehen. In der anderen stehen dann alle übrigen Ziffern. Also steht die 4 in mindestens einer der Gruppen und entfällt in allen Zellen, die alle ihre Plätze in beiden Gruppen sehen.“ | zusätzlich X und Z in beiden Gruppen, je Gruppe in einer Farbe |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Der zweite und der dritte Testfall geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Zwei Gruppen in Spalten

| Zelle | Kandidaten | Gruppe |
|---|---|---|
| C4 | 2, 4 | 1 |
| C8 | 1, 2, 4 | 1 |
| A2 | 2, 5, 9 | 2 |
| A6 | 2, 5, 8 | 2 |
| A7 | 2, 4, 9 | 2 |
| A8 | 1, 2, 4 | 2 |
| A9 | 4, 8, 9 | 2 |

X ist 1 (C8 und A8 sehen sich in Zeile 8), Z ist 4. Entfernt: 4 in C9.

Ausgangsstand, erwarteter Schritt in [33-almost-locked-sets.json](../../../testdaten/strategien/33-almost-locked-sets.json):

```
348926157...14736861735842979..31685.......32.......14..5...8.1.6.87.593...51.2.6
```

### Eine Gruppe aus einer Zelle

Die erste Gruppe ist H1 mit 6 und 7, die zweite B2, G2, H2 und I2 mit 1, 2, 3, 6 und 7. X ist 6, Z ist 7. Entfernt: 7 in I1.

Ausgangsstand, erwarteter Schritt in [33-almost-locked-sets-eine-zelle.json](../../../testdaten/strategien/33-almost-locked-sets-eine-zelle.json):

```
145...9..9.845....7.69..5486145..8.989...4.5.35.89...44612.9.85283.45.9.5796..42.
```

### Zwei Ziffern Z

Die erste Gruppe ist I3 und I8 mit 4, 5 und 8, die zweite D9, E9, F9, G9 und H9 mit 2, 3, 4, 5, 7 und 8. X ist 8, Z sind 4 und 5. Entfernt: 4 in I9; 5 in I9.

Ausgangsstand, erwarteter Schritt in [33-almost-locked-sets-zwei-ziffern.json](../../../testdaten/strategien/33-almost-locked-sets-zwei-ziffern.json):

```
3927.6.81.5.193267167.8.39.241678953583.197.6976....1..3.86.1...2.9.16..61.......
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [WXYZ-Wing](wxyz-wing.md)
- [Death Blossom](death-blossom.md) verbindet zwei oder drei solche Gruppen über eine Zelle.
- [Aligned Pair Exclusion](aligned-pair-exclusion.md) nutzt ebenfalls Gruppen aus n Zellen mit n+1 Kandidaten.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Almost Locked Sets](https://www.sudokuwiki.org/Almost_Locked_Sets)
- Sudopedia: [ALS-XZ](https://www.sudopedia.org/wiki/ALS-XZ)
