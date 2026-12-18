---
titel: XYZ-Wing
typ: strategie
tags: [strategie, mittel, fluegel]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# XYZ-Wing

Strategie Nr. 16, Grad [Mittel](schwierigkeitsgrade.md). Der XYZ-Wing erweitert den [Y-Wing](y-wing.md): Auch die mittlere Zelle kann die gesuchte Ziffer enthalten.

## Muster

Eine Zelle, die Angel, hat die [Kandidaten](kandidat.md) a, b und c. Sie sieht zwei weitere Zellen, die Flügel, mit den Kandidaten a, c und b, c.

Zwei Zellen „sehen“ sich, wenn sie ein [Haus](haus.md) teilen.

## Begründung

Ist die Angel a, ist der erste Flügel c. Ist sie b, ist der zweite Flügel c. Sonst ist sie selbst c. In jedem Fall ist eine der drei Zellen c.

## Eliminierung

c wird aus allen Zellen entfernt, die alle drei Zellen sehen.

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Zifferntripel aufsteigend, je Tripel die Angel, dann die Flügel zeilenweise.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „XYZ-Wing“ | keine |
| 2a | „Suche in Spalte A und Block 7 eine Zelle mit drei Kandidaten und zwei Zellen mit je zwei davon.“ | die Häuser, über die die Angel die Flügel sieht |
| 2b | „Welche Ziffer auch in A9 steht: A9, A3 oder B8 ist eine 7. Die 7 entfällt in allen Zellen, die alle drei sehen.“ | die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### XYZ-Wing

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| A9 | 1, 7, 9 | Angel |
| A3 | 1, 7 | Flügel |
| B8 | 7, 9 | Flügel |

Welche Ziffer auch in A9 steht: A9, A3 oder B8 ist eine 7. Die 7 entfällt in allen Zellen, die alle drei sehen. Entfernt: 7 in A7.

Ausgangsstand, erwarteter Schritt in [16-xyz-wing.json](../../../testdaten/strategien/16-xyz-wing.json):

```
423167958689345271..5289463...538647367412895854976312.3...1.845.8.2413..4.8.3.2.
```

### Zweites Beispiel

Welche Ziffer auch in E7 steht: E7, A7 oder D8 ist eine 5. Die 5 entfällt in allen Zellen, die alle drei sehen. Entfernt: 5 in F7.

Ausgangsstand, erwarteter Schritt in [16-xyz-wing-2.json](../../../testdaten/strategien/16-xyz-wing-2.json):

```
..84319721297..3463746921859..876421286914537417...869.4.1..7.889..476137.1...2.4
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Y-Wing](y-wing.md)
- [WXYZ-Wing](wxyz-wing.md) erweitert den XYZ-Wing auf vier Zellen.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [XYZ-Wing](https://www.sudokuwiki.org/XYZ_Wing)
- Sudopedia: [XYZ-Wing](https://www.sudopedia.org/wiki/XYZ-Wing)
