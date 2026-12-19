---
titel: Forcing Nets
typ: strategie
tags: [strategie, extrem]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Forcing Nets

Strategie Nr. 28, Grad [Extrem](schwierigkeitsgrade.md). Ein [Kandidat](kandidat.md) wird probeweise angenommen. Führt alles, was daraus folgt, zu einem Widerspruch, war die Annahme falsch. Anders als bei einer Kette dürfen mehrere Folgen zusammenwirken und sich verzweigen.

## Muster

- **Annahme:** Ein Kandidat stimmt. Dann entfallen die anderen Kandidaten seiner Zelle und dieselbe Ziffer in allen Zellen, die er sieht.
- **Folge:** Bleibt dadurch in einer Zelle nur ein Kandidat übrig oder für eine Ziffer in einem [Haus](haus.md) nur ein Platz, stünde auch dieser Kandidat und schließt seinerseits andere aus. Was wegfällt, darf auf verschiedene frühere Folgen zurückgehen.
- **Widerspruch:** Für eine Zelle bleibt kein Kandidat oder für eine Ziffer in einem Haus kein Platz.

Gesucht werden nur Widersprüche, keine gemeinsamen Folgen mehrerer Annahmen, und keine Muster wie Almost Locked Sets innerhalb des Netzes ([OPL-0078](../../ingest/3_processed/opl/opl-0078-umfang-von-forcing-nets.md)).

## Begründung

In der Lösung hat jede Zelle eine Ziffer und jede Ziffer in jedem Haus einen Platz. Eine Annahme, die das unmöglich macht, kann nicht stimmen.

## Eliminierung

Der angenommene Kandidat wird entfernt.

## Suchreihenfolge

Forcing Nets werden nach allen anderen extremen Strategien gesucht, weil sie sonst viele davon verdrängen würden.

Es gilt der Widerspruch mit den wenigsten Folgen; gezählt werden nur die, die er braucht. Bei gleicher Zahl gilt der erste Kandidat (nach Ziffer, dann zeilenweise nach Zelle). Die Folgen ergeben sich der Reihe nach: Für jede Annahme oder Folge fallen zuerst die anderen Kandidaten ihrer Zelle weg (aufsteigend), dann die Ziffer in den Zellen, die sie sieht (zeilenweise). Nach jedem Wegfall werden die Zelle, dann ihre Zeile, ihre Spalte und ihr Block geprüft. Bei mehreren Widersprüchen mit gleich vielen Folgen zählt der erste.

Die Annahme, dass ein Kandidat fehlt, wird nicht geprüft: Führt sie zum Widerspruch, stünde zuerst ein anderer Kandidat, und ihn gleich anzunehmen, ist immer kürzer.

Unter 96.000 zufälligen minimalen Rätseln kamen Forcing Nets in 284 (0,30 %) vor. Das sind genau die, die vorher ungelöst blieben; alle ließen sich damit lösen. Der längste Schritt eines Rätsels hatte im Median 5 Folgen, in 90 % der Rätsel höchstens 7, insgesamt höchstens 11.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Forcing Net“ | keine |
| 2a | „Ein Kandidat in C4 führt zu einem Widerspruch. Nimm an, er stimmt, und verfolge alles, was daraus folgt.“ | die Zelle der Annahme |
| 2b | „Stünde die 2 in C4, folgte der Reihe nach: 6 in D4 (einziger Platz in Zeile 4), 2 in D5 (einziger Platz in Zeile 5), 8 in E4 (einziger Platz in Zeile 4). Dann bliebe für D6 kein Kandidat. Deshalb entfällt die 2 in C4.“ | die Zellen des Netzes und das Haus des Widerspruchs, in einer Farbe die Folgen, in der anderen die Kandidaten, von denen keiner übrig bliebe, dazu der zu entfernende Kandidat |
| 3 | Kandidat entfernen | die geänderte Zelle |

Hat eine Ziffer keinen Platz mehr, lautet das Ende von Stufe 2b zum Beispiel „Dann hätte die 7 in Spalte A keinen Platz mehr. Deshalb entfällt die 7 in G5.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Zelle ohne Kandidaten

| Kandidat | Warum er stünde |
|---|---|
| 2 in C4 | Annahme |
| 6 in D4 | einziger Platz in Zeile 4 |
| 2 in D5 | einziger Platz in Zeile 5 |
| 8 in E4 | einziger Platz in Zeile 4 |

Widerspruch: kein Kandidat für D6. Entfernt: 2 in C4.

Ausgangsstand, erwarteter Schritt in [28-forcing-net-zelle.json](../../../testdaten/strategien/28-forcing-net-zelle.json):

```
6759421831293687548437..269.9...74.......48964...9.5.....4..9.59..1..64...4.793..
```

### Ziffer ohne Platz

| Kandidat | Warum er stünde |
|---|---|
| 7 in G5 | Annahme |
| 7 in I2 | einziger Platz in Spalte I |
| 7 in H9 | einziger Platz in Block 9 |

Widerspruch: kein Platz für die 7 in Spalte A. Entfernt: 7 in G5.

Ausgangsstand, erwarteter Schritt in [28-forcing-net-haus.json](../../../testdaten/strategien/28-forcing-net-haus.json):

```
9.416.8.2.812.9.6.62...89.186...421..4.621.8.1.289.6.42..48.196.98.16.23.169.25.8
```

### Fünf Folgen

| Kandidat | Warum er stünde |
|---|---|
| 1 in H6 | Annahme |
| 2 in H7 | einziger Platz in Spalte H |
| 5 in H3 | einziger Kandidat der Zelle |
| 4 in G4 | einziger Kandidat der Zelle |
| 2 in B8 | einziger Platz in Spalte B |
| 5 in I5 | einziger Kandidat der Zelle |

Widerspruch: kein Platz für die 5 in Spalte B. Entfernt: 1 in H6.

Ausgangsstand, erwarteter Schritt in [28-forcing-net-fuenf-folgen.json](../../../testdaten/strategien/28-forcing-net-fuenf-folgen.json):

```
9.6..5.82.8...9.6.7.2.689.3297..6.38..873269.36.98.......6978..8.9...37667.8.3.49
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Alternating Inference Chains](alternating-inference-chains.md) folgen nur einer unverzweigten Kette.
- [Cell Forcing Chains](cell-forcing-chains.md) gehen alle Kandidaten einer Zelle durch.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Forcing Nets](https://www.sudokuwiki.org/Forcing_Nets)
- Sudopedia: [Forcing Net](https://www.sudopedia.org/wiki/Forcing_Net)
