---
titel: Naked Pairs und Hidden Pairs
typ: strategie
tags: [strategie, leicht, paar]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Naked Pairs und Hidden Pairs

Strategie Nr. 2, Grad [Leicht](schwierigkeitsgrade.md). Zwei Ziffern belegen gemeinsam zwei Zellen eines [Hauses](haus.md). Daraus lassen sich [Kandidaten](kandidat.md) entfernen, obwohl noch offen ist, welche Ziffer in welcher Zelle steht.

## Muster

- **Naked Pair:** Zwei Zellen eines Hauses haben genau dieselben zwei Kandidaten.
- **Hidden Pair:** Zwei Ziffern sind in einem Haus nur noch in denselben zwei Zellen Kandidat. Weitere Kandidaten in diesen Zellen verdecken das Paar.

## Begründung

In beiden Fällen teilen sich die zwei Ziffern die zwei Zellen. Beim Naked Pair ist in den Zellen nichts anderes möglich, beim Hidden Pair haben die Ziffern im Haus keinen anderen Platz.

## Eliminierung

- **Naked Pair:** Beide Ziffern werden aus allen anderen Zellen des Hauses entfernt. Teilen sich die zwei Zellen zwei Häuser (eine Zeile oder Spalte und einen Block), gilt das für beide.
- **Hidden Pair:** Aus den beiden Zellen werden alle anderen Kandidaten entfernt. Danach bilden sie ein Naked Pair.

## Suchreihenfolge

Naked vor Hidden ([OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md)):

1. Naked Pairs: Ziffernpaare aufsteigend (1/2, 1/3, …, 8/9), je Paar die Häuser (Zeilen, Spalten, Blöcke)
2. Hidden Pairs: ebenso

## Lösungshilfe

Beispiele aus den Testfällen:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Naked Pair“ bzw. „Hidden Pair“ | keine |
| 2a | Naked: „Suche in Zeile 9.“ Hidden: „Suche in Block 3.“ | das Haus |
| 2b | Naked: „D9 und I9 enthalten nur 6 und 8. Diese Ziffern entfallen im Rest von Zeile 9.“ Hidden: „2 und 3 können in Block 3 nur in I2 und H3 stehen. Alle anderen Kandidaten dort entfallen.“ | zusätzlich die zwei Zellen, die Kandidaten des Paars und die zu entfernenden Kandidaten, unterscheidbar |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Kandidaten des Ausgangsstands ergeben sich aus den Spielregeln.

### Naked Pair

Kandidaten in Zeile 9 (A9:I9), gesetzte Ziffern **fett**:

| A9 | B9 | C9 | D9 | E9 | F9 | G9 | H9 | I9 |
|---|---|---|---|---|---|---|---|---|
| **5** | **7** | **2** | 6, 8 | **3** | **1** | 4, 6, 9 | 4, 8, 9 | 6, 8 |

D9 und I9 enthalten nur 6 und 8. Die 6 entfällt in G9, die 8 in H9.

Ausgangsstand, erwarteter Schritt in [02-naked-pair.json](../../../testdaten/strategien/02-naked-pair.json):

```
314..52.798674253172531....1539..7248472531692691748536984273154315...72572.31...
```

### Hidden Pair

Kandidaten in Block 3 (G1:I3), gesetzte Ziffern **fett**:

| G1 | H1 | I1 | G2 | H2 | I2 | G3 | H3 | I3 |
|---|---|---|---|---|---|---|---|---|
| **7** | 1, 4 | 1, 5 | 4, 5 | **6** | 2, 3, 5 | **8** | 2, 3, 4 | **9** |

2 und 3 sind in Block 3 nur in I2 und H3 Kandidat. Die 5 entfällt in I2, die 4 in H3.

Ausgangsstand, erwarteter Schritt in [02-hidden-pair.json](../../../testdaten/strategien/02-hidden-pair.json):

```
93826.7..17.89..6.56.71.8.9617928...4893562..3251479862534716988465391..791682354
```

### Naked Pair in zwei Häusern

G7 und G8 enthalten nur 1 und 2 und teilen sich Spalte G und Block 9. Die 1 entfällt in G3, G9 und I9, die 2 in G9.

Ausgangsstand, erwarteter Schritt in [02-naked-pair-zwei-haeuser.json](../../../testdaten/strategien/02-naked-pair-zwei-haeuser.json):

```
349618725128.576.4675.4....452731869861.2.473793486512..6.93.47934.7...6..7.64...
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Singles](singles.md)
- [Naked Triples und Hidden Triples](naked-und-hidden-triples.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Naked Candidates](https://www.sudokuwiki.org/Naked_Candidates#NP)
- SudokuWiki: [Hidden Candidates](https://www.sudokuwiki.org/Hidden_Candidates)
- Sudopedia: [Naked Pair](https://www.sudopedia.org/wiki/Naked_Pair), [Hidden Pair](https://www.sudopedia.org/wiki/Hidden_Pair), [Locked Pair](https://www.sudopedia.org/wiki/Locked_Pair)
