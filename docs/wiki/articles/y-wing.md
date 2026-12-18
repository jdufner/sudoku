---
titel: Y-Wing
typ: strategie
tags: [strategie, mittel, fluegel]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Y-Wing

Strategie Nr. 10, Grad [Mittel](schwierigkeitsgrade.md). Drei Zellen mit je zwei [Kandidaten](kandidat.md) aus drei Ziffern. Von einer mittleren Zelle aus führt jede Möglichkeit zur selben Ziffer. Die Strategie heißt auch XY-Wing.

## Muster

Eine Zelle, die Angel, hat die Kandidaten a und b. Sie sieht zwei weitere Zellen, die Flügel, mit den Kandidaten a, c und b, c.

Zwei Zellen „sehen“ sich, wenn sie ein [Haus](haus.md) teilen.

## Begründung

Ist die Angel a, bleibt im ersten Flügel nur c. Ist sie b, bleibt im zweiten Flügel nur c. In jedem Fall ist einer der beiden Flügel c.

## Eliminierung

c wird aus allen Zellen entfernt, die beide Flügel sehen.

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Zifferntripel aufsteigend (1/2/3, 1/2/4, …), je Tripel die Angel, dann die Flügel zeilenweise.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Y-Wing“ | keine |
| 2a | „Suche in Zeile 8 und Block 7 drei Zellen mit je zwei von drei Ziffern.“ | die Häuser, über die die Angel die Flügel sieht |
| 2b | „C8 ist 3 oder 5. In beiden Fällen ist I8 oder B9 eine 4. Die 4 entfällt in allen Zellen, die I8 und B9 sehen.“ | die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Y-Wing

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| C8 | 3, 5 | Angel |
| I8 | 3, 4 | Flügel |
| B9 | 4, 5 | Flügel |

C8 ist 3 oder 5. In beiden Fällen ist I8 oder B9 eine 4. Die 4 entfällt in allen Zellen, die I8 und B9 sehen. Entfernt: 4 in A8; 4 in I9.

Ausgangsstand, erwarteter Schritt in [10-y-wing.json](../../../testdaten/strategien/10-y-wing.json):

```
968324175732159846...768239597842361316597428284631597.7.483..2.2.91.78.8..27....
```

### Zweites Beispiel

D5 ist 1 oder 7. In beiden Fällen ist B5 oder F6 eine 4. Die 4 entfällt in allen Zellen, die B5 und F6 sehen. Entfernt: 4 in B6.

Ausgangsstand, erwarteter Schritt in [10-y-wing-2.json](../../../testdaten/strategien/10-y-wing-2.json):

```
.86.2.5495798..62..246597.88573.29..6.3.9825.9.25..8..7954361822319854..468271395
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [XYZ-Wing](xyz-wing.md)
- [W-Wing](w-wing.md)
- [XY-Chain](xy-chain.md) verlängert den Y-Wing zu einer Kette.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Y-Wing](https://www.sudokuwiki.org/Y_Wing_Strategy)
- Sudopedia: [XY-Wing](https://www.sudopedia.org/wiki/XY-Wing)
