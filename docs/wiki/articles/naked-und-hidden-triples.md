---
titel: Naked Triples und Hidden Triples
typ: strategie
tags: [strategie, leicht, tripel]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Naked Triples und Hidden Triples

Strategie Nr. 5, Grad [Leicht](schwierigkeitsgrade.md). Drei Ziffern belegen gemeinsam drei Zellen eines [Hauses](haus.md). Die Strategie erweitert [Naked Pairs und Hidden Pairs](naked-und-hidden-pairs.md) um eine Ziffer und eine Zelle.

## Muster

- **Naked Triple:** Drei Zellen eines Hauses haben zusammen nur drei verschiedene [Kandidaten](kandidat.md).
- **Hidden Triple:** Drei Ziffern sind in einem Haus nur noch in denselben drei Zellen Kandidat. Weitere Kandidaten in diesen Zellen verdecken das Tripel.

Nicht jede der drei Zellen muss alle drei Ziffern enthalten. Auch 1/2, 2/3 und 1/3 bilden ein Naked Triple.

## Begründung

In beiden Fällen teilen sich die drei Ziffern die drei Zellen. Beim Naked Triple ist in den Zellen nichts anderes möglich, beim Hidden Triple haben die Ziffern im Haus keinen anderen Platz.

## Eliminierung

- **Naked Triple:** Die drei Ziffern werden aus allen anderen Zellen des Hauses entfernt. Teilen sich die drei Zellen zwei Häuser (eine Zeile oder Spalte und einen Block), gilt das für beide.
- **Hidden Triple:** Aus den drei Zellen werden alle anderen Kandidaten entfernt. Danach bilden sie ein Naked Triple.

## Suchreihenfolge

Naked vor Hidden ([OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md)):

1. Naked Triples: Zifferntripel aufsteigend (1/2/3, 1/2/4, …, 7/8/9), je Tripel die Häuser (Zeilen, Spalten, Blöcke)
2. Hidden Triples: ebenso

## Lösungshilfe

Beispiele aus den Testfällen:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Naked Triple“ bzw. „Hidden Triple“ | keine |
| 2a | Naked: „Suche in Block 7.“ Hidden: „Suche in Spalte E.“ | das Haus |
| 2b | Naked: „A7, B7 und C9 enthalten nur 3, 8 und 9. Diese Ziffern entfallen im Rest von Block 7.“ Hidden: „4, 5 und 6 können in Spalte E nur in E1, E5 und E9 stehen. Alle anderen Kandidaten dort entfallen.“ | zusätzlich die drei Zellen, die Kandidaten des Tripels und die zu entfernenden Kandidaten, unterscheidbar |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Kandidaten des Ausgangsstands ergeben sich aus den Spielregeln.

### Naked Triple

Kandidaten in Block 7 (A7:C9), gesetzte Ziffern **fett**:

| A7 | B7 | C7 | A8 | B8 | C8 | A9 | B9 | C9 |
|---|---|---|---|---|---|---|---|---|
| 3, 8 | 8, 9 | **6** | 1, 2, 3 | **7** | **4** | 1, 2, 3, 5 | 2, 5, 9 | 3, 9 |

A7, B7 und C9 enthalten nur 3, 8 und 9. Die 3 entfällt in A8 und A9, die 9 in B9.

Ausgangsstand, erwarteter Schritt in [05-naked-triple.json](../../../testdaten/strategien/05-naked-triple.json):

```
...815764..1647293647293185412978536935426871768531429..6754.12.74.6..58....8.647
```

### Hidden Triple

Kandidaten in Spalte E (E1:E9), gesetzte Ziffern **fett**:

| E1 | E2 | E3 | E4 | E5 | E6 | E7 | E8 | E9 |
|---|---|---|---|---|---|---|---|---|
| 3, 4, 5 | **7** | **2** | 3, 8 | 1, 3, 4, 6 | 1, 9 | 1, 8 | 1, 3, 9 | 4, 5, 6 |

4, 5 und 6 sind in Spalte E nur in E1, E5 und E9 Kandidat. Die 3 entfällt in E1, 1 und 3 entfallen in E5.

Ausgangsstand, erwarteter Schritt in [05-hidden-triple.json](../../../testdaten/strategien/05-hidden-triple.json):

```
162...897485976132793.2.6545.6..29412.9...5788.45..32635.2..46964....285928...713
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Naked Pairs und Hidden Pairs](naked-und-hidden-pairs.md)
- [Naked Quads und Hidden Quads](naked-und-hidden-quads.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Naked Candidates](https://www.sudokuwiki.org/Naked_Candidates#NT)
- SudokuWiki: [Hidden Candidates](https://www.sudokuwiki.org/Hidden_Candidates#HT)
- Sudopedia: [Naked Triple](https://www.sudopedia.org/wiki/Naked_Triple), [Hidden Triple](https://www.sudopedia.org/wiki/Hidden_Triple), [Locked Triple](https://www.sudopedia.org/wiki/Locked_Triple)
