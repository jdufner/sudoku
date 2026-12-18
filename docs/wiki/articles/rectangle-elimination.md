---
titel: Rectangle Elimination
typ: strategie
tags: [strategie, mittel, rechteck]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Rectangle Elimination

Strategie Nr. 12, Grad [Mittel](schwierigkeitsgrade.md). Eine Ziffer würde, an einer Stelle gesetzt, in einem ganzen Block keinen Platz mehr lassen. Die Strategie deckt auch die als „Empty Rectangle“ bekannten Muster ab.

## Muster

Eine Ziffer hat in einer Zeile nur noch zwei Plätze, die Angel und den Partner, in verschiedenen Blöcken. In der Spalte der Angel ist die Ziffer in einem weiteren Block [Kandidat](kandidat.md), in der Zielzelle. Partner und Zielzelle bilden mit der Angel ein Rechteck. Im Block der vierten Ecke liegen alle Kandidaten der Ziffer in der Spalte des Partners oder in der Zeile der Zielzelle. Ebenso mit vertauschten Zeilen und Spalten.

## Begründung

Stünde die Ziffer in der Zielzelle, entfiele sie in der Angel und stünde deshalb im Partner. Zielzelle und Partner schlössen dann alle Plätze im Block der vierten Ecke aus. Dort muss die Ziffer aber stehen.

## Eliminierung

Die Ziffer wird aus der Zielzelle entfernt.

Mehrere Zielzellen zur selben Angel sind eigene Schritte.

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Ziffern 1–9, je Ziffer die Linie mit zwei Plätzen (Zeilen, Spalten), dann die Angel, dann die Zielzelle.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Rectangle Elimination“ | keine |
| 2a | „Suche in Zeile 7 nach einer Ziffer, die nur noch zwei Plätze hat.“ | die Linie mit zwei Plätzen |
| 2b | „Stünde die 6 in E2, müsste sie in Zeile 7 in H7 stehen. Dann bliebe in Block 3 kein Platz für sie. Sie entfällt in E2.“ | zusätzlich die Linie der Angel und der Block der vierten Ecke, die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Zwei Plätze in einer Zeile

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| H7 | 4, 5, 6 | Partner |
| E7 | 6, 7, 8 | Angel |
| E2 | 6, 8 | Zelle der Eliminierung |

Stünde die 6 in E2, müsste sie in Zeile 7 in H7 stehen. Dann bliebe in Block 3 kein Platz für sie. Sie entfällt in E2. Entfernt: 6 in E2.

Ausgangsstand, erwarteter Schritt in [12-rectangle-zeile.json](../../../testdaten/strategien/12-rectangle-zeile.json):

```
28719.3..913..5.2.56432719834165987275623841982974153619...32...7251.983.3.9.2..1
```

### Zwei Plätze in einer Spalte

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| F6 | 4, 9 | Partner |
| F3 | 4, 9 | Angel |
| I3 | 3, 4, 6 | Zelle der Eliminierung |

Stünde die 4 in I3, müsste sie in Spalte F in F6 stehen. Dann bliebe in Block 6 kein Platz für sie. Sie entfällt in I3. Entfernt: 4 in I3.

Ausgangsstand, erwarteter Schritt in [12-rectangle-spalte.json](../../../testdaten/strategien/12-rectangle-spalte.json):

```
5.67.18..481.3597.2.78..15..19.5728..481.25.775238.6.1973516428865..3719124978365
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Wing](x-wing.md)
- [Simple Colouring](simple-colouring.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Rectangle Elimination](https://www.sudokuwiki.org/Rectangle_Elimination)
- Sudopedia: [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle)
