---
titel: Chute Remote Pairs
typ: strategie
tags: [strategie, mittel, paar]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Chute Remote Pairs

Strategie Nr. 9, Grad [Mittel](schwierigkeitsgrade.md). Zwei Zellen mit denselben zwei [Kandidaten](kandidat.md) sehen sich nicht, liegen aber in derselben Etage oder demselben Turm ([Spielfeld](spielfeld.md)). Der dritte Block verrät, ob sie verschieden sein müssen. „Chute“ ist der englische Oberbegriff für Etage und Turm.

## Muster

Zwei Zellen haben genau die Kandidaten a und b. Sie liegen in verschiedenen Blöcken derselben Etage (oder desselben Turms) und in verschiedenen Zeilen (bzw. Spalten). Im dritten Block gibt es dann genau drei Zellen, die in keiner der beiden Zeilen (bzw. Spalten) liegen. In diesen drei Zellen fehlt a, b oder beides, sowohl als Kandidat als auch als gesetzte Ziffer.

Zwei Zellen „sehen“ sich, wenn sie ein [Haus](haus.md) teilen.

## Begründung

Wären beide Zellen a, müsste a im dritten Block auf der dritten Linie stehen, also in einer der drei Zellen. Fehlt a dort, ist mindestens eine der beiden Zellen b. Fehlt auch b, ist eine Zelle a und die andere b.

## Eliminierung

- Fehlt a in den drei Zellen, wird b aus allen Zellen entfernt, die beide Zellen des Paars sehen.
- Fehlt b, wird ebenso a entfernt.
- Fehlen beide, werden beide Ziffern entfernt.

Fehlen beide Ziffern, nennt SudokuWiki weitere Eliminierungen in Zellen, die nur eine der beiden Zellen sehen. Sie sind hier nicht enthalten (Entscheidung aus [OPL-0049](../../ingest/3_processed/opl/opl-0049-umfang-der-schwierigen-strategien.md)).

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Ziffernpaare aufsteigend, je Paar die beiden Zellen zeilenweise.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Chute Remote Pair“ | keine |
| 2a | „Suche in Block 7, Block 8 und Block 9 zwei Zellen mit denselben zwei Kandidaten, die sich nicht sehen.“ | die drei Blöcke |
| 2b | „C7 und F9 enthalten nur 5 und 9. Die 5 fehlt in G8, H8 und I8, deshalb können nicht beide 5 sein, und eine ist 9. Die 9 entfällt in allen Zellen, die C7 und F9 sehen.“ | zusätzlich die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Eine Ziffer fehlt

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| C7 | 5, 9 | Zelle des Paars |
| F9 | 5, 9 | Zelle des Paars |
| G8 | **6** | dritte Linie im dritten Block |
| H8 | **8** | dritte Linie im dritten Block |
| I8 | 2, 9 | dritte Linie im dritten Block |

C7 und F9 enthalten nur 5 und 9. Die 5 fehlt in G8, H8 und I8, deshalb können nicht beide 5 sein, und eine ist 9. Die 9 entfällt in allen Zellen, die C7 und F9 sehen. Entfernt: 9 in F7.

Ausgangsstand, erwarteter Schritt in [09-chute-eine-ziffer.json](../../../testdaten/strategien/09-chute-eine-ziffer.json):

```
.47286.3.38259147616.7432.847192836525863791469315482773.86..4..1437.68.82641.7.3
```

### Beide Ziffern fehlen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| C6 | 4, 8 | Zelle des Paars |
| B9 | 4, 8 | Zelle des Paars |
| A1 | **9** | dritte Linie im dritten Block |
| A2 | 3, 5 | dritte Linie im dritten Block |
| A3 | **1** | dritte Linie im dritten Block |

C6 und B9 enthalten nur 4 und 8. Beide Ziffern fehlen in A1, A2 und A3, deshalb sind C6 und B9 verschieden. Beide Ziffern entfallen in allen Zellen, die C6 und B9 sehen. Entfernt: 4, 8 in C7; 4, 8 in C9.

Ausgangsstand, erwarteter Schritt in [09-chute-beide-ziffern.json](../../../testdaten/strategien/09-chute-beide-ziffern.json):

```
9..2..175.6719.28412.78.396752439618691872453.3.65192727.31.5.9.195.78.2...92.7.1
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [W-Wing](w-wing.md)
- [Naked Pairs und Hidden Pairs](naked-und-hidden-pairs.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Chute Remote Pairs](https://www.sudokuwiki.org/Chute_Remote_Pairs)
- Sudopedia: [W-Wing](https://www.sudopedia.org/wiki/W-Wing) (verwandt)
