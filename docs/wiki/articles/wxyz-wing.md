---
titel: WXYZ-Wing
typ: strategie
tags: [strategie, schwierig, fluegel]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# WXYZ-Wing

Strategie Nr. 25, Grad [Schwierig](schwierigkeitsgrade.md). Erweitert den [XYZ-Wing](xyz-wing.md) von drei auf vier Zellen und Ziffern. Umgesetzt ist Typ 1 in der allgemeinen Form ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)); nicht Typ 2.

## Muster

Vier leere Zellen mit je zwei bis vier [Kandidaten](kandidat.md):

- Sie liegen in zwei sich schneidenden [Häusern](haus.md): Zeile und Spalte, Zeile und Block oder Spalte und Block. Nicht alle liegen im selben Haus.
- Zusammen enthalten sie genau vier Ziffern.
- Bei genau einer Ziffer Z sehen sich nicht alle ihre Plätze im Muster. Bei den drei anderen sehen sich alle Plätze. SudokuWiki nennt diese Ziffern „restricted“.

## Begründung

Jede der drei anderen Ziffern kann im Muster höchstens einmal stehen, weil sich ihre Plätze sehen. Sie füllen also höchstens drei der vier Zellen, und in mindestens einer steht Z.

## Eliminierung

Z wird aus allen Zellen außerhalb des Musters entfernt, die jede Zelle des Musters mit Z sehen.

## Suchreihenfolge

Hauspaare in der Reihenfolge der Häuser (Zeilen, Spalten, Blöcke; je Paar das erste Haus zuerst), je Paar die Auswahlen aus vier Zellen in zeilenweiser Reihenfolge. Der Schritt nennt als Häuser das Paar, als Zellen die vier zeilenweise, als Ziffern alle vier.

## Lösungshilfe

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „WXYZ-Wing“ | keine |
| 2a | „Suche in Zeile 9 und Spalte B vier Zellen, die zusammen nur vier Ziffern enthalten.“ | die beiden Häuser |
| 2b | „B6, B9, C9 und D9 enthalten zusammen nur 3, 4, 5 und 6. 4, 5 und 6 können darin je nur einmal stehen, weil sich ihre Plätze sehen. Also steht die 3 in mindestens einer der vier Zellen und entfällt in allen Zellen, die jede 3 des Musters sehen.“ | zusätzlich die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel).

### Zeile und Spalte

| Zelle | Kandidaten |
|---|---|
| B6 | 3, 4 |
| B9 | 3, 4, 6 |
| C9 | 3, 5 |
| D9 | 5, 6 |

Die 3 steht in B6, B9 und C9; B6 sieht C9 nicht. Entfernt: 3 in B7. Die Kandidaten ergeben sich aus den Spielregeln. Ausgangsstand, erwarteter Schritt in [25-wxyz-wing-zeile-und-spalte.json](../../../testdaten/strategien/25-wxyz-wing-zeile-und-spalte.json):

```
6849521..759831624312467859197245368826793541...186.....8..9.1...13.........1.7..
```

### Spalte und Block

| Zelle | Kandidaten |
|---|---|
| F1 | 1, 5, 8 |
| E2 | 1, 6, 8 |
| E3 | 1, 6, 8 |
| F7 | 5, 8 |

Die 8 steht in allen vier Zellen; E2 sieht F7 nicht. Entfernt: 8 in F2. Der Testfall gibt die Kandidaten des Ausgangsstands an. Ausgangsstand, erwarteter Schritt in [25-wxyz-wing-linie-und-block.json](../../../testdaten/strategien/25-wxyz-wing-linie-und-block.json):

```
67.93.24.4.32.....2.9..4...9...23..7..7.5942.5.2.4.3.9126.....4.9.47...27....2.8.
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [XYZ-Wing](xyz-wing.md)
- [Naked und Hidden Quads](naked-und-hidden-quads.md)
- [Aligned Pair Exclusion](aligned-pair-exclusion.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [WXYZ-Wing](https://www.sudokuwiki.org/WXYZ_Wing)
- Sudopedia: [WXYZ-Wing](https://www.sudopedia.org/wiki/WXYZ-Wing)
