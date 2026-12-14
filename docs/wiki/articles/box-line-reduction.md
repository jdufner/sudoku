---
titel: Box/Line Reduction
typ: strategie
tags: [strategie, leicht, schnittmenge]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# Box/Line Reduction

Strategie Nr. 4, Grad [Leicht](schwierigkeitsgrade.md). Liegt eine Ziffer innerhalb einer Zeile oder Spalte in einem Block fest, entfällt sie im Rest dieses Blocks. Die Strategie ist die Umkehrung von [Pointing Pairs](pointing-pairs.md).

## Muster

Eine Ziffer ist in einer Zeile oder Spalte nur noch in zwei oder drei Zellen [Kandidat](kandidat.md), und alle diese Zellen liegen im selben Block.

## Begründung

Die Ziffer muss auf der Linie in einer dieser Zellen stehen und damit in diesem Block. Dort kommt sie nur einmal vor.

## Eliminierung

Die Ziffer wird aus allen Zellen des Blocks entfernt, die nicht auf der Linie liegen.

## Abgrenzung

| Strategie | Ziffer liegt fest in | entfällt in |
|---|---|---|
| [Pointing Pairs](pointing-pairs.md) | Block | Rest der Zeile oder Spalte |
| Box/Line Reduction | Zeile oder Spalte | Rest des Blocks |

## Suchreihenfolge

Ziffern 1–9, je Ziffer die Zeilen 1–9, dann die Spalten A–I.

## Lösungshilfe

Beispiele aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Box/Line Reduction“ | keine |
| 2a | „Suche in Spalte I nach einer Ziffer, die nur noch in einem Block stehen kann.“ | die Zeile oder Spalte |
| 2b | „Die 1 kann in Spalte I nur in I4 und I6 stehen. Sie entfällt im Rest von Block 6.“ | zusätzlich der Block, die Kandidaten auf der Linie und die zu entfernenden Kandidaten, unterscheidbar |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Kandidaten des Ausgangsstands ergeben sich aus den Spielregeln.

### Zwei Zellen in einer Spalte

Kandidaten in Spalte I (I1:I9), gesetzte Ziffern **fett**:

| I1 | I2 | I3 | I4 | I5 | I6 | I7 | I8 | I9 |
|---|---|---|---|---|---|---|---|---|
| **2** | **6** | **9** | 1, 8 | **4** | 1, 3 | **5** | **7** | 3, 8 |

Kandidaten in Block 6 (G4:I6), gesetzte Ziffern **fett**:

| G4 | H4 | I4 | G5 | H5 | I5 | G6 | H6 | I6 |
|---|---|---|---|---|---|---|---|---|
| **2** | 1, 7, 9 | 1, 8 | 1, 8, 9 | **5** | **4** | **6** | 1, 3, 7 | 1, 3 |

Die 1 ist in Spalte I nur in I4 und I6 Kandidat. Sie entfällt in H4, G5 und H6.

```json
{
  "ausgangsstand": {
    "ziffern": "867495..25941327863217865494.365.2..6.237..549.58246..748263..5239518467156947.2."
  },
  "schritt": {
    "strategie": 4,
    "haeuser": ["Spalte I", "Block 6"],
    "zellen": ["I4", "I6"],
    "ziffern": [1],
    "gesetzt": [],
    "entfernt": [{ "zelle": "H4", "ziffer": 1 }, { "zelle": "G5", "ziffer": 1 }, { "zelle": "H6", "ziffer": 1 }]
  }
}
```

### Drei Zellen in einer Zeile

Kandidaten in Zeile 5 (A5:I5), gesetzte Ziffern **fett**:

| A5 | B5 | C5 | D5 | E5 | F5 | G5 | H5 | I5 |
|---|---|---|---|---|---|---|---|---|
| **9** | **7** | **4** | **5** | **6** | 1, 8 | 2, 3, 8 | 1, 3 | 2, 3 |

Kandidaten in Block 6 (G4:I6), gesetzte Ziffern **fett**:

| G4 | H4 | I4 | G5 | H5 | I5 | G6 | H6 | I6 |
|---|---|---|---|---|---|---|---|---|
| 3, 5, 8 | 1, 3, 9 | **4** | 2, 3, 8 | 1, 3 | 2, 3 | **7** | **6** | 3, 5, 9 |

Die 3 ist in Zeile 5 nur in G5, H5 und I5 Kandidat. Sie entfällt in G4, H4 und I6.

```json
{
  "ausgangsstand": {
    "ziffern": "725436981146289.7.3897154266.2.7...497456....8.1.4276..671.4..8498623157.138.764."
  },
  "schritt": {
    "strategie": 4,
    "haeuser": ["Zeile 5", "Block 6"],
    "zellen": ["G5", "H5", "I5"],
    "ziffern": [3],
    "gesetzt": [],
    "entfernt": [{ "zelle": "G4", "ziffer": 3 }, { "zelle": "H4", "ziffer": 3 }, { "zelle": "I6", "ziffer": 3 }]
  }
}
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Pointing Pairs](pointing-pairs.md)
- [Haus](haus.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Intersection Removal, Box/Line Reduction](https://www.sudokuwiki.org/Intersection_Removal#LBR)
