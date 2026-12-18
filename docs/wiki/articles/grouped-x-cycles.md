---
titel: Grouped X-Cycles
typ: strategie
tags: [strategie, extrem, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Grouped X-Cycles

Strategie Nr. 27, Grad [Extrem](schwierigkeitsgrade.md). Wie bei den [X-Cycles](x-cycles.md) verbindet eine Kette die Plätze einer Ziffer. Hier darf ein Glied der Kette auch aus zwei oder drei Zellen bestehen. Umgesetzt sind die Regeln 1–3 der X-Cycles ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)).

## Muster

Ein Glied der Kette ist eine einzelne Zelle oder eine Gruppe: zwei oder drei Zellen, die in einer Zeile oder Spalte und zugleich in einem Block liegen und die Ziffer als [Kandidat](kandidat.md) haben. „Die Ziffer steht in der Gruppe“ heißt, dass sie in einer der Zellen steht; „sie fehlt“, dass sie in keiner steht. Geschrieben wird eine Gruppe mit Schrägstrich, zum Beispiel E4/E5.

Zwischen Gliedern gibt es dieselben Verbindungen wie bei den X-Cycles:

- **Stark:** Ein [Haus](haus.md) hat die Ziffer nur in diesen beiden Gliedern. Fehlt sie im einen, steht sie im anderen.
- **Schwach:** Jede Zelle des einen Glieds sieht jede Zelle des anderen. Steht die Ziffer im einen, fehlt sie im anderen.

Die Kette führt abwechselnd über starke und schwache Verbindungen zum Start zurück. Eine Zelle darf in zwei verschiedenen Gliedern vorkommen, etwa einzeln und in einer Gruppe; die Begründung gilt auch dann.

## Begründung

Sie ist dieselbe wie bei den X-Cycles, denn „steht“ und „fehlt“ wechseln sich auch bei Gruppen ab:

- Regel 1, geschlossene Schleife: Von zwei benachbarten Gliedern enthält genau eines die Ziffer.
- Regel 2, zwei starke Verbindungen am Start: Fehlte die Ziffer dort, stünde sie am Ende der Kette doch dort.
- Regel 3, zwei schwache Verbindungen am Start: Stünde die Ziffer dort, fehlte sie am Ende der Kette auch dort.

## Wirkung

- Regel 1: Die Ziffer wird aus allen Zellen entfernt, die jede Zelle zweier benachbarter Glieder sehen. Das kann auch eine Zelle einer Gruppe treffen.
- Regel 2: Die Ziffer wird in der Startzelle gesetzt.
- Regel 3: Die Ziffer wird aus der Startzelle entfernt.

Bei Regel 2 und 3 ist der Start immer eine einzelne Zelle. Ketten ab einer Gruppe brächten nichts Neues: Was bei Regel 3 für die Gruppe gilt, gilt für jede ihrer Zellen. Bei Regel 2 ergäbe eine gleich lange Kette ab einer Nachbarzelle dieselbe Eliminierung.

## Suchreihenfolge

Wie bei den X-Cycles ([OPL-0057](../../ingest/3_processed/opl/opl-0057-suche-nach-ketten.md)): Ziffern 1–9, je Ziffer die Kette mit den wenigsten Gliedern, bei gleicher Länge das erste Startglied, dort Regel 1 vor 2 vor 3. Erst kommen die einzelnen Zellen zeilenweise, dann die Gruppen nach ihrer ersten, zweiten und dritten Zelle. In dieser Reihenfolge prüft die Breitensuche auch die Nachbarn.

Nr. 27 wird erst nach [Finned X-Wing](finned-x-wing.md) (Nr. 30) und [Finned Swordfish](finned-swordfish.md) (Nr. 31) gesucht, weil sie sonst jeden Finned X-Wing vorwegnähme.

Unter 417.652 zufälligen minimalen Rätseln kamen Grouped X-Cycles in 3.046 vor; 701 davon ließen sich lösen. Am häufigsten ist Regel 3, sehr selten Regel 2.

## Lösungshilfe

Beispiel aus dem Testfall zu Regel 3:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Grouped X-Cycle“ | keine |
| 2a | „Suche eine geschlossene Kette für eine Ziffer wie beim X-Cycle. Als ein Glied zählen auch zwei oder drei Zellen, die in einer Linie und im selben Block liegen.“ | die Zellen der Kette |
| 2b | „Stünde die 6 in F3, fehlte sie in F7, stünde in E8, fehlte in B8, stünde in B1/B3, fehlte in A2, stünde in E2/F2 und fehlte damit auch in F3. Sie entfällt in F3.“ | zusätzlich die Kandidaten der Kette |
| 3 | Kandidaten entfernen | die geänderte Zelle |

Bei Regel 2 lautet Stufe 2b entsprechend „Fehlte die 7 in C2, stünde sie in H2, … und stünde damit doch in C2. C2 ist also 7.“, bei Regel 1 „Die Kette B6, F6, E4/E5, E7, A7 und A5 schließt sich. Die 4 steht deshalb entweder in B6, E4/E5 und A7 oder in F6, E7 und A5. Sie entfällt in allen Zellen, die zwei benachbarte Glieder der Kette ganz sehen.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die ersten beiden Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Regel 1, geschlossene Schleife

| Glied | Aufgabe |
|---|---|
| B6 | Start, stark in Zeile 6 nach F6 |
| F6 | schwach in Block 5 nach E4/E5 |
| E4/E5 | stark in Spalte E nach E7 |
| E7 | schwach in Zeile 7 nach A7 |
| A7 | stark in Spalte A nach A5 |
| A5 | schwach in Block 4 zurück nach B6 |

Die 4 steht entweder in B6, E4/E5 und A7 oder in F6, E7 und A5. Entfernt: 4 in B5, das A5 und B6 sieht.

Ausgangsstand, erwarteter Schritt in [27-grouped-x-cycles-schleife.json](../../../testdaten/strategien/27-grouped-x-cycles-schleife.json):

```
..4896753936457..18751324693692.517...7...5..5.271..36..3.....76.897.3..791.2.6..
```

### Regel 2, Ziffer setzen

| Glied | Aufgabe |
|---|---|
| C2 | Start, stark in Zeile 2 nach H2 |
| H2 | schwach in Block 3 nach G3 |
| G3 | stark in Spalte G nach G4 |
| G4 | schwach in Zeile 4 nach E4/F4 |
| E4/F4 | stark in Block 5 nach E6 |
| E6 | schwach in Zeile 6 nach C6 |
| C6 | stark in Spalte C zurück nach C2 |

Gesetzt: 7 in C2.

Ausgangsstand, erwarteter Schritt in [27-grouped-x-cycles-ziffer-setzen.json](../../../testdaten/strategien/27-grouped-x-cycles-ziffer-setzen.json):

```
29.8..14384.3192.53.1.42.98624....89...2684.....9.4.264..793..2....2.8.4.6248.93.
```

### Regel 3, Kandidat entfernen

| Glied | Aufgabe |
|---|---|
| F3 | Start, schwach in Spalte F nach F7 |
| F7 | stark in Block 8 nach E8 |
| E8 | schwach in Zeile 8 nach B8 |
| B8 | stark in Spalte B nach B1/B3 |
| B1/B3 | schwach in Block 1 nach A2 |
| A2 | stark in Zeile 2 nach E2/F2 |
| E2/F2 | schwach in Block 2 zurück nach F3 |

Entfernt: 6 in F3.

Ausgangsstand, erwarteter Schritt in [27-grouped-x-cycles-kandidat-entfernen.json](../../../testdaten/strategien/27-grouped-x-cycles-kandidat-entfernen.json):

```
7..2.358..835..9725.278.3.1329648715.1.3758298751...3..5843..979..8.7.53.37951..8
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Cycles](x-cycles.md)
- [Finned X-Wing](finned-x-wing.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Grouped X-Cycles](https://www.sudokuwiki.org/Grouped_X_Cycles)
- Sudopedia: [Empty Rectangle](https://www.sudopedia.org/wiki/Empty_Rectangle)
