---
titel: W-Wing
typ: strategie
tags: [strategie, mittel, fluegel]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# W-Wing

Strategie Nr. 11, Grad [Mittel](schwierigkeitsgrade.md). Zwei Zellen mit denselben zwei [Kandidaten](kandidat.md) sehen sich nicht, sind aber über ein drittes [Haus](haus.md) verbunden.

## Muster

Zwei Zellen haben genau die Kandidaten x und y und sehen sich nicht. In einem Haus hat y nur noch zwei Plätze. Den einen sieht die erste Zelle, den anderen die zweite.

Zwei Zellen „sehen“ sich, wenn sie ein [Haus](haus.md) teilen.

## Begründung

Wären beide Zellen y, entfiele y an beiden Plätzen des Hauses. Also ist mindestens eine der beiden Zellen x.

## Eliminierung

x wird aus allen Zellen entfernt, die beide Zellen sehen.

Lässt sich auch y entfernen (Double W-Wing), findet die Suche das als eigenen Schritt. Längere Ketten gleicher Paare gehören nicht dazu (Entscheidung aus [OPL-0049](../../ingest/3_processed/opl/opl-0049-umfang-der-schwierigen-strategien.md)).

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Ziffernpaare aufsteigend, je Paar die beiden Zellen zeilenweise, dann x (kleinere Ziffer zuerst), dann das verbindende Haus.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „W-Wing“ | keine |
| 2a | „Suche in Zeile 5 nach einer Ziffer, die nur noch zwei Plätze hat.“ | das verbindende Haus |
| 2b | „Die 7 steht in Zeile 5 in E5 oder I5. Deshalb können E2 und I3 nicht beide 7 sein, und eine ist 1. Die 1 entfällt in allen Zellen, die E2 und I3 sehen.“ | zusätzlich die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### W-Wing

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| E2 | 1, 7 | erste Zelle (x, y) |
| E5 | 1, 7 | Platz für y |
| I5 | 1, 7 | Platz für y |
| I3 | 1, 7 | zweite Zelle (x, y) |

Die 7 steht in Zeile 5 in E5 oder I5. Deshalb können E2 und I3 nicht beide 7 sein, und eine ist 1. Die 1 entfällt in allen Zellen, die E2 und I3 sehen. Entfernt: 1 in H2; 1 in D3.

Ausgangsstand, erwarteter Schritt in [11-w-wing.json](../../../testdaten/strategien/11-w-wing.json):

```
127598643493..6..5568.43.9.3714695288593.246.642.853.9216837954934651..2785924136
```

### Zweites Beispiel

Die 1 steht in Zeile 2 in E2 oder I2. Deshalb können D1 und I5 nicht beide 1 sein, und eine ist 7. Die 7 entfällt in allen Zellen, die D1 und I5 sehen. Entfernt: 7 in D5.

Ausgangsstand, erwarteter Schritt in [11-w-wing-2.json](../../../testdaten/strategien/11-w-wing-2.json):

```
.86.2.5495798..62..246597.88573.29..643.9825.9125..8..795436182231985476468271395
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Y-Wing](y-wing.md)
- [Chute Remote Pairs](chute-remote-pairs.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [W-Wing](https://www.sudokuwiki.org/W_Wing_Strategy)
- Sudopedia: [W-Wing](https://www.sudopedia.org/wiki/W-Wing)
