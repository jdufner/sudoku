---
titel: Sue-De-Coq
typ: strategie
tags: [strategie, extrem]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Sue-De-Coq

Strategie Nr. 35, Grad [Extrem](schwierigkeitsgrade.md). Zellen aus einer Linie und einem Block, die sich schneiden, enthalten zusammen genau so viele Ziffern wie Zellen. Umgesetzt ist die Grundform mit zwei oder drei Zellen im Schnitt ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)).

## Muster

Das Muster besteht aus drei Teilen:

- **Schnitt:** zwei oder drei freie Zellen, die in einer Zeile oder Spalte und zugleich in einem Block liegen. Zusammen haben sie mindestens zwei [Kandidaten](kandidat.md) mehr als Zellen.
- **Linie:** ein [Almost Locked Set](almost-locked-sets.md) aus den übrigen Zellen der Zeile oder Spalte, im einfachsten Fall eine Zelle mit zwei Kandidaten.
- **Block:** ebenso ein Almost Locked Set aus den übrigen Zellen des Blocks.

Alle Ziffern der Teile Linie und Block kommen auch im Schnitt vor, und die beiden Teile haben keine Ziffer gemeinsam. Insgesamt enthält das Muster genau so viele verschiedene Ziffern wie Zellen.

## Begründung

Keine Ziffer kann im Muster doppelt stehen: Ihre Plätze liegen alle in der Linie, alle im Block oder nur im Schnitt. Weil es so viele Ziffern wie Zellen gibt, steht jede genau einmal darin.

## Eliminierung

- Die Ziffern des Teils Linie entfallen im Rest der Zeile oder Spalte.
- Die Ziffern des Teils Block entfallen im Rest des Blocks.
- Ziffern, die nur im Schnitt vorkommen, entfallen in beiden. Diesen Fall nennt SudokuWiki nicht; er folgt aus derselben Begründung.

## Suchreihenfolge

Es gilt das Muster mit den wenigsten Zellen. Bei gleicher Zahl gilt das erste in dieser Reihenfolge: Zeilen 1–9, dann Spalten A–I, je Linie die Blöcke 1–9, im Schnitt erst zwei, dann drei Zellen, dann der Teil Linie und der Teil Block, jeweils nach Größe. Ein Muster zählt nur, wenn es etwas entfernt.

Sue-De-Coq ist sehr selten, auch weil vorher schon die anderen extremen Strategien gesucht werden: Unter 261.848 zufälligen minimalen Rätseln kam es in 39 vor; 10 davon ließen sich lösen.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Sue-De-Coq“ | keine |
| 2a | „Suche in Spalte B und Block 7 Zellen, die zusammen genau so viele Ziffern wie Zellen enthalten: zwei oder drei im Schnitt von Spalte B und Block 7, dazu weitere nur in Spalte B und nur in Block 7.“ | die Linie und der Block |
| 2b | „B7, B9, B6, A8 und C8 sind 5 Zellen mit genau 5 Ziffern. Keine Ziffer kann darin doppelt stehen: 6 und 7 liegen alle in Spalte B; 2, 4 und 8 liegen alle in Block 7. Jede steht also genau einmal darin. Deshalb entfallen 6 und 7 im Rest von Spalte B sowie 2, 4 und 8 im Rest von Block 7.“ | zusätzlich die Kandidaten des Musters, die des Teils Block in einer zweiten Farbe |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Beide Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Zwei Zellen im Schnitt

| Zelle | Kandidaten | Teil |
|---|---|---|
| B7 | 2, 4, 6, 7 | Schnitt von Spalte B und Block 7 |
| B9 | 6, 7, 8 | Schnitt |
| B6 | 6, 7 | Linie |
| A8 | 2, 8 | Block |
| C8 | 2, 4 | Block |

Fünf Zellen, fünf Ziffern: 2, 4, 6, 7 und 8. Entfernt: 2 in A7.

Ausgangsstand, erwarteter Schritt in [35-sue-de-coq.json](../../../testdaten/strategien/35-sue-de-coq.json):

```
....3.568...2..317537681924.58.4.13.41....75.9.....482..5...893.9...36713.....245
```

### Drei Zellen im Schnitt

| Zelle | Kandidaten | Teil |
|---|---|---|
| A9 | 1, 6, 8 | Schnitt von Zeile 9 und Block 7 |
| B9 | 1, 5, 6 | Schnitt |
| C9 | 1, 5, 6, 7, 8 | Schnitt |
| E9 | 1, 8 | Linie |
| C8 | 6, 7 | Block |

Fünf Zellen, fünf Ziffern: 1, 5, 6, 7 und 8. Die 5 kommt nur im Schnitt vor. Entfernt: 5 in C7; 5 in G9.

Ausgangsstand, erwarteter Schritt in [35-sue-de-coq-drei-zellen-im-schnitt.json](../../../testdaten/strategien/35-sue-de-coq-drei-zellen-im-schnitt.json):

```
5.....967..4...158.79.5.4327......144..56.873.8..7429.93.....2.24..95381...2.3.49
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Almost Locked Sets](almost-locked-sets.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Sue-De-Coq](https://www.sudokuwiki.org/Sue_De_Coq)
- Sudopedia: [Sue de Coq](https://www.sudopedia.org/wiki/Sue_de_Coq), [Subset Counting](https://www.sudopedia.org/wiki/Subset_Counting)
