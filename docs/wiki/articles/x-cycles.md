---
titel: X-Cycles
typ: strategie
tags: [strategie, schwierig, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# X-Cycles

Strategie Nr. 17, Grad [Schwierig](schwierigkeitsgrade.md). Eine Kette verbindet Plätze einer einzigen Ziffer abwechselnd über zwei Arten von Verbindungen. Schließt sie sich, folgt daraus eine Ziffer oder eine Eliminierung. Die Regeln heißen bei SudokuWiki „Nice Loops“.

## Muster

Für eine Ziffer gibt es zwei Arten von Verbindungen zwischen Zellen, in denen sie [Kandidat](kandidat.md) ist:

- **Stark:** Ein [Haus](haus.md) hat die Ziffer nur in diesen beiden Zellen. Fehlt sie in der einen, steht sie in der anderen.
- **Schwach:** Die beiden Zellen sehen sich. Steht die Ziffer in der einen, fehlt sie in der anderen. Auch eine starke Verbindung lässt sich so lesen.

Eine Kette führt abwechselnd über starke und schwache Verbindungen und kehrt zu ihrer Startzelle zurück. Jede Zelle kommt nur einmal vor. Drei Fälle ergeben einen Schritt:

- **Regel 1, geschlossene Schleife:** Die Verbindungen wechseln auch an der Startzelle ab. Die Kette hat eine gerade Zahl von Zellen.
- **Regel 2, zwei starke Verbindungen an der Startzelle:** Die Kette beginnt und endet mit einer starken Verbindung.
- **Regel 3, zwei schwache Verbindungen an der Startzelle:** Die Kette beginnt und endet mit einer schwachen Verbindung.

## Begründung

- Regel 1: Steht die Ziffer in einer Zelle der Schleife, fehlt sie in der nächsten, steht in der übernächsten und so fort. Fehlt sie, gilt dasselbe umgekehrt. Sie steht also entweder in jeder ungeraden oder in jeder geraden Zelle, und von zwei benachbarten Zellen ist genau eine richtig.
- Regel 2: Fehlte die Ziffer in der Startzelle, stünde sie entlang der Kette abwechselnd in den Zellen und am Ende doch in der Startzelle. Das ist ein Widerspruch.
- Regel 3: Stünde die Ziffer in der Startzelle, fehlte sie entlang der Kette abwechselnd und am Ende auch in der Startzelle. Das ist ein Widerspruch.

## Wirkung

- Regel 1: Die Ziffer wird aus allen Zellen außerhalb der Schleife entfernt, die zwei benachbarte Zellen der Schleife sehen.
- Regel 2: Die Ziffer wird in der Startzelle gesetzt.
- Regel 3: Die Ziffer wird aus der Startzelle entfernt.

Gruppierte Zellen gehören nicht dazu; sie sind Teil von Nr. 27 [Grouped X-Cycles](grouped-x-cycles.md) ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)).

## Suchreihenfolge

Festgelegt in [OPL-0057](../../ingest/3_processed/opl/opl-0057-suche-nach-ketten.md): Ziffern 1–9. Je Ziffer gilt die kürzeste Kette; bei gleicher Länge die mit der ersten Startzelle (zeilenweise), dort Regel 1 vor 2 vor 3. Bei Regel 1 sind die Ketten ab einer Startzelle nach der Zelle am Ende der ersten, starken Verbindung geordnet. Eine Schleife nach Regel 1 zählt nur, wenn sie etwas entfernt.

Die Kette ergibt eine Breitensuche über die Zustände „Ziffer steht in der Zelle“ und „Ziffer fehlt“: von „fehlt“ über eine starke Verbindung zu „steht“, von „steht“ über eine schwache zu „fehlt“, Nachbarn in zeilenweiser Reihenfolge. Die kürzeste Kette einer Ziffer nutzt jede Zelle nur einmal; sonst gäbe es eine kürzere.

## Lösungshilfe

Beispiel aus dem Testfall zu Regel 2:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „X-Cycle“ | keine |
| 2a | „Suche eine geschlossene Kette für eine Ziffer. Sie führt abwechselnd durch ein Haus, in dem die Ziffer nur zwei Plätze hat, und eines, in dem sich zwei ihrer Plätze sehen.“ | die Zellen der Kette |
| 2b | „Fehlte die 9 in D4, stünde sie in E6, fehlte in E1, stünde in C1, fehlte in B2, stünde in B8, fehlte in D8 und stünde damit doch in D4. D4 ist also 9.“ | zusätzlich die Kandidaten der Kette |
| 3 | Ziffer setzen | die geänderte Zelle |

Bei Regel 3 lautet Stufe 2b entsprechend „Stünde die 1 in B7, fehlte sie in D7, … und fehlte damit auch in B7. Sie entfällt in B7.“, bei Regel 1 „Die Kette B2, A3, E3, D1, D5 und B5 schließt sich. Die 3 steht deshalb entweder in B2, E3 und D5 oder in A3, D1 und B5. Sie entfällt in allen anderen Zellen, die zwei benachbarte Zellen der Kette sehen.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). In allen drei Testfällen haben frühere Schritte schon Kandidaten entfernt; die Dateien nennen die verbliebenen. In der App lassen sich diese Stände deshalb nicht durch Import herstellen.

### Regel 1, geschlossene Schleife

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| B2 | 3, 7, 8 | Start, stark in Block 1 nach A3 |
| A3 | 3, 7, 8 | schwach in Zeile 3 nach E3 |
| E3 | 3, 8 | stark in Block 2 nach D1 |
| D1 | 3, 5, 7, 8 | schwach in Spalte D nach D5 |
| D5 | 3, 8 | stark in Zeile 5 nach B5 |
| B5 | 3, 8 | schwach in Spalte B zurück nach B2 |

Die 3 steht entweder in B2, E3 und D5 oder in A3, D1 und B5. Entfernt: 3 in H3; 3 in I3; 3 in B8.

Ausgangsstand, erwarteter Schritt in [17-x-cycles-schleife.json](../../../testdaten/strategien/17-x-cycles-schleife.json):

```
.24.1..961.569.2...694.25..5172.69..9.6.5412724.179.65.5.96.4.24...2.6..6.2.43...
```

### Regel 2, Ziffer setzen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| D4 | 6, 9 | Start, stark in Block 5 nach E6 |
| E6 | 6, 9 | schwach in Spalte E nach E1 |
| E1 | 4, 9 | stark in Zeile 1 nach C1 |
| C1 | 4, 9 | schwach in Block 1 nach B2 |
| B2 | 4, 6, 9 | stark in Spalte B nach B8 |
| B8 | 4, 5, 6, 9 | schwach in Zeile 8 nach D8 |
| D8 | 6, 9 | stark in Spalte D zurück nach D4 |

Fehlte die 9 in D4, stünde sie am Ende der Kette doch dort. Gesetzt: 9 in D4.

Ausgangsstand, erwarteter Schritt in [17-x-cycles-ziffer-setzen.json](../../../testdaten/strategien/17-x-cycles-ziffer-setzen.json):

```
53.1.8276..275.831781236594....83...928417365...5.2.8..1.3.5..88.......3.7.8.....
```

### Regel 3, Kandidat entfernen

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| B7 | 1, 5 | Start, schwach in Zeile 7 nach D7 |
| D7 | 1, 3 | stark in Spalte D nach D1 |
| D1 | 1, 3 | schwach in Zeile 1 nach C1 |
| C1 | 1, 2 | stark in Spalte C nach C9 |
| C9 | 1, 2 | schwach in Block 7 zurück nach B7 |

Stünde die 1 in B7, fehlte sie am Ende der Kette auch dort. Entfernt: 1 in B7.

Ausgangsstand, erwarteter Schritt in [17-x-cycles-kandidat-entfernen.json](../../../testdaten/strategien/17-x-cycles-kandidat-entfernen.json):

```
57...64...985.4763463897251.462531.7..764..25.257..6347.9..2.46684975312...46..7.
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Simple Colouring](simple-colouring.md)
- [X-Wing](x-wing.md) ist eine geschlossene Schleife aus vier Zellen.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [X-Cycles](https://www.sudokuwiki.org/X_Cycles), [X-Cycles Teil 2](https://www.sudokuwiki.org/X_Cycles_Part_2)
- Sudopedia: [Fishy Cycle](https://www.sudopedia.org/wiki/Fishy_Cycle), [X-Chain](https://www.sudopedia.org/wiki/X-Chain), [Skyscraper](https://www.sudopedia.org/wiki/Skyscraper), [2-String Kite](https://www.sudopedia.org/wiki/2-String_Kite)
