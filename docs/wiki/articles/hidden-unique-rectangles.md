---
titel: Hidden Unique Rectangles
typ: strategie
tags: [strategie, schwierig, eindeutigkeit]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Hidden Unique Rectangles

Strategie Nr. 24, Grad [Schwierig](schwierigkeitsgrade.md). Wie [Unique Rectangles 1](unique-rectangles-1.md) und [2+](unique-rectangles-2.md), aber die weiteren Kandidaten stören nicht: Starke Verbindungen zeigen, dass eine Ziffer das Rechteck schließen würde. Umgesetzt sind Typ 1, 2 und 2b ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Muster

Vier leere Zellen liegen in zwei Zeilen, zwei Spalten und genau zwei Blöcken, alle mit den Kandidaten a und b. Die Ziffer d (a oder b) heißt in einem Haus stark verbunden, wenn sie dort nur in zwei Zellen steht. e ist die andere Ziffer.

| Typ | Ecken mit nur a und b | Starke Verbindung | Eliminierung |
|---|---|---|---|
| 1 | eine Ecke p | d von der gegenüberliegenden Ecke q zu beiden Nachbarecken r und s, je in einem gemeinsamen Haus | e in q |
| 2 | zwei Ecken f und g auf einer Seite, in einem Block | d von f zur Nachbarecke auf der anderen Seite (Dach) | e in der Ecke gegenüber von f |
| 2b | wie Typ 2, aber f und g in zwei Blöcken | wie Typ 2 | wie Typ 2 |

SudokuWiki beschreibt die Typen nur an Beispielen. Die Bedingungen hier folgen aus der Begründung. Typ 2 und 2b unterscheiden sich nur in der Lage und haben denselben Code.

## Begründung

**Typ 1:** Stünde e in q, stünde d wegen der starken Verbindungen in r und s. p sieht r und s, wäre also e. Dann stünden a und b über Kreuz im Rechteck, beide ließen sich vertauschen, und das Rätsel hätte zwei Lösungen.

**Typ 2:** Stünde e in der Ecke gegenüber von f, wäre g, das diese Ecke sieht, d und f also e. Wegen der starken Verbindung stünde d im Dach neben f. Wieder stünden a und b über Kreuz.

## Voraussetzung

Wie bei [Unique Rectangles 1](unique-rectangles-1.md#voraussetzung): Das Rätsel hat genau eine Lösung.

## Suchreihenfolge

Ziffernpaare aufsteigend, je Paar die Rechtecke wie bei Nr. 8. Je Rechteck erst Typ 1, je Ecke p in zeilenweiser Reihenfolge, dann Typ 2, je Bodenzelle f. Jeweils die Ziffer d aufsteigend, als Haus der Verbindung das erste gemeinsame in der Reihenfolge Zeilen, Spalten, Blöcke.

Der Schritt nennt den Typ (`regel`: 1 oder 2), als Häuser die beiden Blöcke und die Häuser der Verbindungen. Als Zellen nennt er bei Typ 1 p, r, s, q und bei Typ 2 f, g, das Dach neben f und die Zielzelle.

## Lösungshilfe

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Hidden Unique Rectangle“ | keine |
| 2a | „Suche in Block 2 und Block 3 nach einem Rechteck mit denselben zwei Ziffern, in dem eine Ecke nur diese enthält.“ (Typ 2: „zwei Ecken nur diese enthalten“) | die beiden Blöcke |
| 2b | Typ 1: „D3 enthält nur 1 und 9. In Zeile 2 kann die 9 nur in I2 und D2 stehen, in Spalte I nur in I2 und I3. Stünde die 1 in I2, stünde die 9 in D2 und I3, D3 wäre 1, und 1 und 9 ließen sich im Rechteck vertauschen; das Rätsel hätte zwei Lösungen. Die 1 entfällt in I2.“ | zusätzlich die Häuser der Verbindungen, die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| | Typ 2: „I4 und H4 enthalten nur 1 und 2. In Spalte I kann die 1 nur in I4 und I3 stehen. Stünde die 2 in H3, wäre H4 1, I4 also 2 und I3 1, und 1 und 2 ließen sich im Rechteck vertauschen; das Rätsel hätte zwei Lösungen. Die 2 entfällt in H3.“ | |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Kandidaten aller drei Testfälle ergeben sich aus den Spielregeln; sie lassen sich direkt importieren.

| Typ | Datei | Muster | Ergebnis |
|---|---|---|---|
| 1 | [24-hidden-unique-rectangle-typ-1.json](../../../testdaten/strategien/24-hidden-unique-rectangle-typ-1.json) | D3: 1, 9; die 9 hat in Zeile 2 nur I2 und D2, in Spalte I nur I2 und I3 | Entfernt: 1 in I2. |
| 2 | [24-hidden-unique-rectangle-typ-2.json](../../../testdaten/strategien/24-hidden-unique-rectangle-typ-2.json) | I4, H4: 1, 2 in Block 6; die 1 hat in Spalte I nur I4 und I3 | Entfernt: 2 in H3. |
| 2b | [24-hidden-unique-rectangle-typ-2b.json](../../../testdaten/strategien/24-hidden-unique-rectangle-typ-2b.json) | E7, C7: 1, 8 in Block 7 und 8; die 1 hat in Spalte E nur E7 und E8 | Entfernt: 8 in C8. |

```
Typ 1:  .91..2.5..7...524.254....6..4.85639.5392.7.86.8....57..2.364915413598627965721.3.
Typ 2:  42....3.619....4..68..4.5..3684957..579213648241...9357.69..254854.2.1..9.2.5486.
Typ 2b: ..9.5.4328459321673.2..1985.......765271638494......5125.3.6794.....45.3.34.9.6.8
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Unique Rectangles 1](unique-rectangles-1.md)
- [Unique Rectangles 2+](unique-rectangles-2.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Hidden Unique Rectangles](https://www.sudokuwiki.org/Hidden_Unique_Rectangles)
- Sudopedia: [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test)
