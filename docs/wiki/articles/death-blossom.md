---
titel: Death Blossom
typ: strategie
tags: [strategie, extrem]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Death Blossom

Strategie Nr. 34, Grad [Extrem](schwierigkeitsgrade.md). Jeder Kandidat einer Zelle hängt an einer Gruppe von Zellen, der nur ein Kandidat zur festen Gruppe fehlt. Die Zelle heißt Stammzelle, die Gruppen sind die Blütenblätter.

## Muster

Ein Blatt ist wie bei den [Almost Locked Sets](almost-locked-sets.md) eine Gruppe aus n Zellen eines [Hauses](haus.md), die zusammen genau n+1 [Kandidaten](kandidat.md) enthalten. Auch eine einzelne Zelle mit zwei Kandidaten zählt.

- **Stammzelle:** Sie hat zwei oder drei Kandidaten. Zu jedem davon gehört ein eigenes Blatt, das ihn enthält, und die Stammzelle sieht alle seine Plätze in diesem Blatt.
- **Gemeinsame Ziffer Z:** Alle Blätter enthalten sie, die Stammzelle aber nicht.
- Die Blätter haben keine Zelle gemeinsam und enthalten die Stammzelle nicht ([OPL-0077](../../ingest/3_processed/opl/opl-0077-umfang-von-death-blossom.md)).

## Begründung

Stünde Z in einer Zelle, die alle Plätze von Z in den Blättern sieht, fehlte Z in jedem Blatt. Dann stünden dort alle übrigen Ziffern, also in jedem Blatt auch der Kandidat der Stammzelle, der zu ihm gehört. Die Stammzelle sähe damit jeden ihrer Kandidaten an anderer Stelle, und für sie bliebe keine Ziffer.

## Eliminierung

Z wird aus allen Zellen entfernt, die jeden Platz von Z in allen Blättern sehen. Gibt es mehrere gemeinsame Ziffern, gilt das für jede.

## Suchreihenfolge

Es gilt das Muster mit den wenigsten Zellen. Bei gleicher Zahl gilt die erste Stammzelle (zeilenweise), dann entscheidet die Reihenfolge der Blätter: erst nach Größe, dann nach ihren Zellen zeilenweise; verglichen wird zuerst das Blatt zum kleinsten Kandidaten der Stammzelle. Liegt ein Blatt in zwei Häusern, zählt das erste in der Reihenfolge Zeilen, Spalten, Blöcke.

[Sue-De-Coq](sue-de-coq.md) (Nr. 35) wird vor Death Blossom gesucht, weil es sonst kaum noch vorkäme.

Unter 96.000 zufälligen minimalen Rätseln kam Death Blossom in 803 vor; 745 davon ließen sich lösen. Das Muster hatte samt Stammzelle meist 6 bis 11 Zellen, höchstens 17. Vier Kandidaten in der Stammzelle brachten in einer Stichprobe von 32.000 Rätseln nichts zusätzlich.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Death Blossom“ | keine |
| 2a | „Suche zu jedem Kandidaten von A2 eine Gruppe von Zellen in einem Haus, die genau einen Kandidaten mehr als Zellen hat. A2 muss darin alle Plätze dieses Kandidaten sehen.“ | die Stammzelle |
| 2b | „A2 ist 1 oder 2. Zu jedem Kandidaten gehört eine Gruppe: zur 1 H2 und H7 mit nur 1, 5 und 6; zur 2 C3 und C6 mit nur 2, 6 und 7. Alle Gruppen enthalten die 6. Stünde die 6 in einer Zelle, die alle ihre Plätze in den Gruppen sieht, stünden dort alle übrigen Ziffern, und für A2 bliebe keine. Deshalb entfällt 6 in H6.“ | zusätzlich die Zellen der Blätter, in einer Farbe die Kandidaten der Stammzelle und ihre Plätze im jeweiligen Blatt, in der anderen die gemeinsame Ziffer |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Zwei Blätter

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| A2 | 1, 2 | Stammzelle |
| H2 | 1, 5, 6 | Blatt zur 1 |
| H7 | 5, 6 | Blatt zur 1 |
| C3 | 2, 7 | Blatt zur 2 |
| C6 | 6, 7 | Blatt zur 2 |

Entfernt: 6 in H6.

Ausgangsstand, erwarteter Schritt in [34-death-blossom.json](../../../testdaten/strategien/34-death-blossom.json):

```
359162748.48973....6.5843....4.3..21521.4....83.21.4...8.3971.4.1.428..74..651.8.
```

### Drei Blätter

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| D8 | 2, 3, 7 | Stammzelle |
| C8 | 2, 9 | Blatt zur 2 |
| E6 | 6, 9 | Blatt zur 3 |
| E8 | 3, 6 | Blatt zur 3 |
| D6 | 7, 9 | Blatt zur 7 |

Entfernt: 9 in C6.

Ausgangsstand, erwarteter Schritt in [34-death-blossom-drei-blaetter.json](../../../testdaten/strategien/34-death-blossom-drei-blaetter.json):

```
96..51.3.4..6..1.551..7..6.1.4.2.6.3..61439..38....41..415893.68.....5416...1....
```

### Zwei gemeinsame Ziffern

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| F5 | 4, 8 | Stammzelle |
| D6 | 2, 4, 6 | Blatt zur 4 |
| D7 | 2, 6 | Blatt zur 4 |
| A9 | 2, 4 | Blatt zur 8 |
| C9 | 2, 4, 6 | Blatt zur 8 |
| F9 | 2, 6, 8 | Blatt zur 8 |

Entfernt: 2 in D9; 6 in D9.

Ausgangsstand, erwarteter Schritt in [34-death-blossom-zwei-ziffern.json](../../../testdaten/strategien/34-death-blossom-zwei-ziffern.json):

```
567..398.....9756.9..56...3.5.9......2.75..96.79..18.5735.49..881.375..9.9....357
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Almost Locked Sets](almost-locked-sets.md)
- [Cell Forcing Chains](cell-forcing-chains.md) gehen ebenfalls alle Kandidaten einer Zelle durch, aber über Ketten.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Death Blossom](https://www.sudokuwiki.org/Death_Blossom)
- Sudopedia: [Death Blossom](https://www.sudopedia.org/wiki/Death_Blossom)
