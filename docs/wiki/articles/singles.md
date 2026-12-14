---
titel: Singles
typ: strategie
tags: [strategie, leicht, single]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# Singles

Strategie Nr. 1, Grad [Leicht](schwierigkeitsgrade.md). Ein Single ist eine Ziffer, für die es nur noch eine Möglichkeit gibt. Es ist die einzige der leichten Strategien, die eine Ziffer setzt; die übrigen entfernen nur [Kandidaten](kandidat.md).

## Muster

- **Naked Single:** Eine leere Zelle hat nur noch einen Kandidaten.
- **Hidden Single:** Eine Ziffer ist in einem [Haus](haus.md) nur noch in einer Zelle Kandidat. Die Zelle kann weitere Kandidaten haben; sie verdecken das Single.

## Begründung

- Naked Single: Jede Zelle enthält eine Ziffer, und alle anderen sind ausgeschlossen.
- Hidden Single: Jede Ziffer kommt in jedem Haus genau einmal vor, und alle anderen Zellen des Hauses sind ausgeschlossen.

## Wirkung

Die Ziffer wird in die Zelle gesetzt. Damit entfallen alle anderen Kandidaten der Zelle und die Ziffer als Kandidat in allen Zellen, die mit ihr ein Haus teilen.

## Suchreihenfolge

Naked vor Hidden ([OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md)):

1. Naked Singles: Ziffern 1–9, je Ziffer die Zellen zeilenweise (A1, B1, …, I9)
2. Hidden Singles: Ziffern 1–9, je Ziffer die Häuser (Zeilen, Spalten, Blöcke)

## Lösungshilfe

Beispiele aus den Testfällen:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Naked Single“ bzw. „Hidden Single“ | keine |
| 2a | Naked: „Eine Zelle in Block 9 hat nur noch einen Kandidaten.“ Hidden: „In Zeile 4 hat eine Ziffer nur noch einen Platz.“ | Naked: der Block der Zelle; Hidden: das Haus |
| 2b | Naked: „In I7 ist nur noch die 4 möglich.“ Hidden: „Die 5 kann in Zeile 4 nur in B4 stehen.“ | zusätzlich die Zelle und der Kandidat |
| 3 | Ziffer setzen | die gesetzte Ziffer |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Kandidaten des Ausgangsstands ergeben sich aus den Spielregeln.

### Naked Single

Kandidaten in Block 9 (G7:I9), gesetzte Ziffern **fett**:

| G7 | H7 | I7 | G8 | H8 | I8 | G9 | H9 | I9 |
|---|---|---|---|---|---|---|---|---|
| **8** | 1, 3, 7, 9 | 4 | 3, 4, 6, 7, 9 | 2, 3, 6, 7, 9 | 2, 4, 6 | 1, 3, 4, 5, 6, 9 | 1, 2, 3, 5, 6, 9 | 2, 4, 5, 6 |

I7 hat nur den Kandidaten 4. Das Muster ist an kein Haus gebunden, `haeuser` bleibt deshalb leer.

```json
{
  "ausgangsstand": {
    "ziffern": "..59.......1.5.2.9.6...1.......15..31.3..9..7526873.41.5..628...1.5.....7........"
  },
  "schritt": {
    "strategie": 1, "variante": "naked",
    "haeuser": [],
    "zellen": ["I7"],
    "ziffern": [4],
    "gesetzt": [{ "zelle": "I7", "ziffer": 4 }],
    "entfernt": []
  }
}
```

### Hidden Single

Kandidaten in Zeile 4 (A4:I4), gesetzte Ziffern **fett**:

| A4 | B4 | C4 | D4 | E4 | F4 | G4 | H4 | I4 |
|---|---|---|---|---|---|---|---|---|
| **8** | 4, 5, 6, 9 | **2** | 1, 7, 9 | 4, 6, 7, 9 | 1, 4, 6, 7, 9 | 4, 6, 7 | **3** | 1, 7 |

Die 5 ist in Zeile 4 nur in B4 Kandidat. Naked Singles gibt es in diesem Stand nicht.

```json
{
  "ausgangsstand": {
    "ziffern": "....2.....235..1.4......2.98.2....3.3..2.59...1.....5227.61...81.9..8.26...4.2..."
  },
  "schritt": {
    "strategie": 1, "variante": "hidden",
    "haeuser": ["Zeile 4"],
    "zellen": ["B4"],
    "ziffern": [5],
    "gesetzt": [{ "zelle": "B4", "ziffer": 5 }],
    "entfernt": []
  }
}
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Naked Pairs und Hidden Pairs](naked-und-hidden-pairs.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Getting Started](https://www.sudokuwiki.org/Getting_Started)
