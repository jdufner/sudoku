---
titel: XY-Chain
typ: strategie
tags: [strategie, schwierig, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# XY-Chain

Strategie Nr. 18, Grad [Schwierig](schwierigkeitsgrade.md). Eine Kette aus Zellen mit je zwei [Kandidaten](kandidat.md) zeigt, dass eine Ziffer an einem ihrer beiden Enden steht. Der [Y-Wing](y-wing.md) ist eine XY-Chain aus drei Zellen.

## Muster

Eine Kette aus mindestens zwei Zellen mit je genau zwei Kandidaten:

- Benachbarte Zellen sehen sich, teilen also ein [Haus](haus.md).
- Die erste Zelle enthält eine Ziffer x und eine Ziffer a. Die zweite Zelle enthält a, ihre andere Ziffer teilt sie mit der dritten, und so fort.
- Die andere Ziffer der letzten Zelle ist wieder x.

## Begründung

Fehlt x in der ersten Zelle, ist sie a. Dann fehlt a in der zweiten, sie ist also ihre andere Ziffer, und so fort bis zur letzten Zelle, die x ist. Entweder die erste Zelle ist x, oder die letzte.

## Eliminierung

Die Ziffer x wird aus allen Zellen entfernt, die die erste und die letzte Zelle der Kette sehen.

Geschlossene Ketten, deren Enden sich sehen, gehören nicht dazu ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Suchreihenfolge

Festgelegt in [OPL-0057](../../ingest/3_processed/opl/opl-0057-suche-nach-ketten.md): Ziffern x von 1–9. Je Ziffer gilt die kürzeste Kette, die etwas entfernt; bei gleicher Länge die mit der ersten Startzelle (zeilenweise).

Die Kette ergibt eine Breitensuche ab der Startzelle über die Zustände „Zelle nimmt Ziffer an“, Nachbarzellen in zeilenweiser Reihenfolge. Eine Kette, die eine Zelle zweimal nutzt, zählt nicht.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „XY-Chain“ | keine |
| 2a | „Suche eine Kette aus Zellen mit je zwei Kandidaten. Benachbarte Zellen sehen sich und teilen eine Ziffer.“ | die Zellen der Kette |
| 2b | „Fehlt die 5 in G6, ist G6 3, D6 8, D7 9 und E9 5. Also ist G6 oder E9 eine 5. Die 5 entfällt in allen Zellen, die G6 und E9 sehen.“ | zusätzlich beide Kandidaten jeder Zelle der Kette, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Kette aus vier Zellen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| G6 | 3, 5 | erste Zelle, teilt 3 mit D6 in Zeile 6 |
| D6 | 3, 8 | teilt 8 mit D7 in Spalte D |
| D7 | 8, 9 | teilt 9 mit E9 in Block 8 |
| E9 | 5, 9 | letzte Zelle |

G6 oder E9 ist eine 5. Entfernt: 5 in G9.

Ausgangsstand, erwarteter Schritt in [18-xy-chain.json](../../../testdaten/strategien/18-xy-chain.json):

```
2346758..815239...967418..33785.1.4..26..71...91..2..7753.246..6491.3...1827.6...
```

### Kette aus fünf Zellen

Fehlt die 2 in F3, ist F3 8, F4 3, I4 7, I6 9 und E6 2. Also ist F3 oder E6 eine 2. Die 2 entfällt in allen Zellen, die F3 und E6 sehen. Entfernt: 2 in E3, F5.

Ausgangsstand, erwarteter Schritt in [18-xy-chain-fuenf-zellen.json](../../../testdaten/strategien/18-xy-chain-fuenf-zellen.json):

```
894537126652941738..76..9549..45.26.5...7.41.4.31.658.285764391.4...56727.....845
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Y-Wing](y-wing.md)
- [X-Cycles](x-cycles.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [XY-Chains](https://www.sudokuwiki.org/XY_Chains)
- Sudopedia: [XY-Chain](https://www.sudopedia.org/wiki/XY-Chain), [Remote Pairs](https://www.sudopedia.org/wiki/Remote_Pairs)
