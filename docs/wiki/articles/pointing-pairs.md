---
titel: Pointing Pairs
typ: strategie
tags: [strategie, leicht, schnittmenge]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Pointing Pairs

Strategie Nr. 3, Grad [Leicht](schwierigkeitsgrade.md). Liegt eine Ziffer innerhalb eines Blocks auf einer Linie fest, entfällt sie auf dieser Linie außerhalb des Blocks. Sie „zeigt“ aus dem Block heraus.

## Muster

Eine Ziffer ist in einem Block nur noch in zwei oder drei Zellen [Kandidat](kandidat.md), und alle diese Zellen liegen in derselben Zeile oder Spalte. Bei drei Zellen heißt das Muster auch Pointing Triple; es gehört ebenfalls zu dieser Strategie.

## Begründung

Die Ziffer muss im Block in einer dieser Zellen stehen und damit auf der gemeinsamen Linie. Dort kommt sie nur einmal vor.

## Eliminierung

Die Ziffer wird aus allen Zellen der Zeile oder Spalte entfernt, die außerhalb des Blocks liegen.

Die Umkehrung, bei der eine Linie auf einen Block wirkt, ist [Box/Line Reduction](box-line-reduction.md).

## Suchreihenfolge

Ziffern 1–9, je Ziffer die Blöcke 1–9. Zwei oder mehr Zellen eines Blocks haben höchstens eine Linie gemeinsam, der Fund ist also eindeutig.

## Lösungshilfe

Beispiele aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Pointing Pair“ bzw. „Pointing Triple“ | keine |
| 2a | „Suche in Block 4 nach einer Ziffer, die nur noch in einer Zeile oder Spalte stehen kann.“ | der Block |
| 2b | „Die 4 kann in Block 4 nur in A5 und B5 stehen. Sie entfällt im Rest von Zeile 5.“ | zusätzlich die Linie, die Kandidaten im Block und die zu entfernenden Kandidaten, unterscheidbar |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Pointing Pair

Kandidaten in Block 4 (A4:C6), gesetzte Ziffern **fett**:

| A4 | B4 | C4 | A5 | B5 | C5 | A6 | B6 | C6 |
|---|---|---|---|---|---|---|---|---|
| **1** | **7** | **3** | 4, 5 | 4, 9 | **6** | **8** | **2** | 5, 9 |

Kandidaten in Zeile 5 (A5:I5), gesetzte Ziffern **fett**:

| A5 | B5 | C5 | D5 | E5 | F5 | G5 | H5 | I5 |
|---|---|---|---|---|---|---|---|---|
| 4, 5 | 4, 9 | **6** | **2** | 4, 5, 9 | **3** | **1** | **7** | **8** |

Die 4 ist in Block 4 nur in A5 und B5 Kandidat. Sie entfällt in E5.

Ausgangsstand, erwarteter Schritt in [03-pointing-pair.json](../../../testdaten/strategien/03-pointing-pair.json):

```
9625374817149682353584217691738.69.2..62.317882.71.3.6681372594..718.62323.6..817
```

### Pointing Triple

Kandidaten in Block 1 (A1:C3), gesetzte Ziffern **fett**:

| A1 | B1 | C1 | A2 | B2 | C2 | A3 | B3 | C3 |
|---|---|---|---|---|---|---|---|---|
| **7** | **5** | 1, 2, 9 | **8** | 4, 9 | 1, 2, 4, 9 | **3** | **6** | 1, 9 |

Kandidaten in Spalte C (C1:C9), gesetzte Ziffern **fett**:

| C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 |
|---|---|---|---|---|---|---|---|---|
| 1, 2, 9 | 1, 2, 4, 9 | 1, 9 | 5, 9 | **7** | **8** | **6** | 1, 4, 5, 9 | **3** |

Die 1 ist in Block 1 nur in C1, C2 und C3 Kandidat. Sie entfällt in C8.

Ausgangsstand, erwarteter Schritt in [03-pointing-triple.json](../../../testdaten/strategien/03-pointing-triple.json):

```
75..84.368..5367..36..27548.3.812467617495382428673915.76358..4...26.87328374.65.
```

### Bereits entfernte Kandidaten

Frühere Schritte haben schon Kandidaten entfernt; die Datei nennt die verbliebenen. Die 5 ist in Block 8 nur in D8 und D9 Kandidat. Sie entfällt in D6. Mit neu ermittelten Kandidaten wäre der erste Schritt ein anderer: Die 5 in A8 und A9 entfiele in A5, wo sie hier schon entfernt ist.

Ausgangsstand, erwarteter Schritt in [03-reduzierte-kandidaten.json](../../../testdaten/strategien/03-reduzierte-kandidaten.json):

```
3759824616..374529924651873436297158..24..3977.9.3.24624.7..935.63.29784.97.43612
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Box/Line Reduction](box-line-reduction.md)
- [Haus](haus.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Intersection Removal](https://www.sudokuwiki.org/Intersection_Removal)
- Sudopedia: [Locked Candidates](https://www.sudopedia.org/wiki/Locked_Candidates)
