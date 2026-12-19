---
titel: Exocet
typ: strategie
tags: [strategie, extrem]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Exocet

Strategie Nr. 29, Grad [Extrem](schwierigkeitsgrade.md). Die Ziffern zweier Zellen müssen in zwei weit entfernten Zellen noch einmal stehen. Dort entfällt alles andere. Das Muster kommt selten vor, hilft aber gerade bei sehr schweren Rätseln mit vielen Kandidaten.

## Muster

Das Muster liegt in drei Blöcken nebeneinander, dem Band. Genauso gilt es um 90 Grad gedreht, mit drei Blöcken untereinander; Zeilen und Spalten sind dann vertauscht.

- **Basis:** Zwei leere Zellen einer Zeile in einem Block haben zusammen drei oder vier [Kandidaten](kandidat.md), die Basisziffern.
- **Zielzellen:** In jedem der beiden anderen Blöcke liegt eine leere Zelle, beide außerhalb der Zeile der Basis und in verschiedenen Zeilen.
- **Querlinien:** Das sind die drei Spalten durch die beiden Zielzellen und durch die dritte Zelle neben der Basis.
- **Begleitzellen:** In der Spalte jeder Zielzelle liegt im Band noch eine Zelle, die weder Zielzelle ist noch in der Zeile der Basis liegt. Dort darf keine Basisziffer stehen oder stehen können.
- **Höchstens zweimal:** Außerhalb des Bands kann jede Basisziffer in den drei Querlinien zusammen höchstens zweimal stehen, zum Beispiel weil alle ihre Plätze in zwei Zeilen liegen. Gesetzte Ziffern zählen mit.

## Begründung

In der Basis stehen zwei der Basisziffern. Jede der beiden steht auch in jeder Querlinie, zusammen also dreimal. Außerhalb des Bands geht das höchstens zweimal, mindestens einmal steht sie also im Band. Dort scheiden alle anderen Zellen der Querlinien aus: Die Zeile und den Block der Basis belegt sie schon in der Basis, und die Begleitzellen enthalten keine Basisziffer. Es bleiben die beiden Zielzellen. Weil beide Ziffern dort Platz brauchen, steht in jeder Zielzelle eine davon.

## Eliminierung

Aus den Zielzellen entfallen alle Kandidaten, die keine Basisziffern sind.

Weitere Regeln, die SudokuWiki nennt, und der Double Exocet werden nicht gesucht ([OPL-0079](../../ingest/3_processed/opl/opl-0079-umfang-von-exocet.md)).

## Suchreihenfolge

Es gilt das erste Muster, das etwas entfernt. Durchsucht werden die Zeilen, dann die Spalten als Linie der Basis. In jeder folgen die Blöcke der Reihe nach, darin die Zellenpaare erste und zweite, erste und dritte, zweite und dritte Zelle. Danach entscheidet die Lage der Zielzellen: zuerst die erste in der vorderen der beiden Linien neben der Basis, dann nach der Querlinie der ersten, dann der zweiten.

Unter 96.000 zufälligen minimalen Rätseln kam Exocet nur in 3 vor. Bei schweren Rätseln, die zu Exocet veröffentlicht wurden, ist er häufiger: Das Rätsel im zweiten Testfall lässt sich erst mit ihm lösen.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Exocet“ | keine |
| 2a | „D5 und F5 enthalten zusammen nur 1, 3 und 6. Suche in den beiden anderen Blöcken daneben je eine Zelle, in der eine ihrer Ziffern stehen muss.“ | die Basis |
| 2b | „In D5 und F5 stehen zwei der Ziffern 1, 3 und 6. Jede der beiden steht auch in Spalte E, Spalte B und Spalte H je einmal. In den drei Blöcken von D5, F5, B4 und H6 ist dort nur in B4 oder H6 Platz dafür, außerhalb kann jede höchstens zweimal stehen. Deshalb stehen die beiden Ziffern in B4 und H6, und dort entfallen 2 in B4 und 4 in B4.“ | Basis, Zielzellen und Querlinien, in einer Farbe die Basisziffern in Basis und Zielzellen, in der anderen ihre Plätze in den Querlinien außerhalb der drei Blöcke, dazu die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Kandidaten des Ausgangsstands ergeben sich aus den Spielregeln.

### Drei Basisziffern

| Rolle | Ort |
|---|---|
| Basis mit 1, 3, 6 | D5, F5 |
| Zielzellen | B4, H6 |
| Querlinien | Spalte E, Spalte B, Spalte H |

Entfernt: 2 in B4; 4 in B4.

Ausgangsstand, erwarteter Schritt in [29-exocet-drei-ziffern.json](../../../testdaten/strategien/29-exocet-drei-ziffern.json):

```
........3..1..56...9..4..7......9.5.7...5...8.5.4.2....8..2..9...35..1..6........
```

### Vier Basisziffern

| Rolle | Ort |
|---|---|
| Basis mit 1, 3, 5, 9 | G4, I4 |
| Zielzellen | B5, E6 |
| Querlinien | Spalte H, Spalte B, Spalte E |

Entfernt: 2 in B5; 8 in B5; 6 in E6.

Ausgangsstand, erwarteter Schritt in [29-exocet-vier-ziffern.json](../../../testdaten/strategien/29-exocet-vier-ziffern.json):

```
1..2..3...4..1..2...2..5...6.4....7.....7.....7....8.2...9..5...6..4..8...1..3..9
```

### Basis in einer Spalte

| Rolle | Ort |
|---|---|
| Basis mit 3, 4, 7, 9 | D2, D3 |
| Zielzellen | E4, F9 |
| Querlinien | Zeile 1, Zeile 4, Zeile 9 |

Entfernt: 5 in E4; 2 in F9.

Ausgangsstand, erwarteter Schritt in [29-exocet-spalte.json](../../../testdaten/strategien/29-exocet-spalte.json):

```
.528....6....2..3..4...6....86..1..2..4.8..7.1........4..1........5..9...15.6...8
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Aligned Pair Exclusion](aligned-pair-exclusion.md) betrachtet ebenfalls die möglichen Ziffern zweier Zellen.
- [Forcing Nets](forcing-nets.md) helfen oft dort weiter, wo ein Exocet nicht reicht.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Exocet](https://www.sudokuwiki.org/Exocet), daher auch die Rätsel der ersten beiden Testfälle
