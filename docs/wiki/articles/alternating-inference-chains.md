---
titel: Alternating Inference Chains
typ: strategie
tags: [strategie, extrem, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Alternating Inference Chains

Strategie Nr. 32, Grad [Extrem](schwierigkeitsgrade.md), kurz AIC. Die Kette verläuft wie bei den [X-Cycles](x-cycles.md), kann aber innerhalb einer Zelle von einer Ziffer zu einer anderen wechseln. Umgesetzt sind Ketten aus einzelnen Zellen, ohne Gruppen und Almost Locked Sets ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md)).

## Muster

Ein Glied der Kette ist ein [Kandidat](kandidat.md), also eine Ziffer in einer Zelle. Zwischen Kandidaten gibt es zwei Arten von Verbindungen:

- **Stark:** Einer der beiden muss stimmen. Das gilt, wenn ein [Haus](haus.md) die Ziffer nur in diesen beiden Zellen hat oder wenn die Zelle nur diese beiden Kandidaten hat.
- **Schwach:** Die beiden können nicht zugleich stimmen. Das gilt für dieselbe Ziffer in zwei Zellen, die sich sehen, und für zwei Ziffern derselben Zelle.

Die Kette führt abwechselnd über starke und schwache Verbindungen zum Start zurück. Jeder Kandidat kommt nur einmal vor, eine Zelle aber auch mit mehreren Ziffern.

## Begründung

Wie bei den X-Cycles wechseln sich „steht“ und „fehlt“ entlang der Kette ab:

- Regel 1, geschlossene Schleife: Von zwei benachbarten Gliedern stimmt genau eines.
- Regel 2, zwei starke Verbindungen am Start: Fehlte der Kandidat, stünde er am Ende der Kette doch da.
- Regel 3, zwei schwache Verbindungen am Start: Stünde der Kandidat da, fehlte er am Ende der Kette.

## Wirkung

- Regel 1: Für je zwei benachbarte Glieder entfällt, was sich mit beiden nicht verträgt. Bei derselben Ziffer in zwei Zellen entfällt sie in allen Zellen, die beide sehen. Bei zwei Ziffern in einer Zelle entfallen dort alle anderen Kandidaten.
- Regel 2: Die Ziffer des Starts wird gesetzt.
- Regel 3: Der Kandidat am Start wird entfernt.

## Suchreihenfolge

Es gilt die kürzeste Kette über alle Ziffern, gemessen an der Zahl der Glieder. Bei gleicher Länge gilt der erste Startkandidat (nach Ziffer, dann zeilenweise nach Zelle), dort Regel 1 vor 2 vor 3. Anders als bei den [X-Cycles](x-cycles.md) wird nicht je Ziffer gesucht, weil die Kette mehrere Ziffern verbindet; so bleibt der Tipp möglichst kurz. Die Breitensuche prüft die Nachbarn in derselben Reihenfolge.

Unter 76.287 zufälligen minimalen Rätseln kamen Alternating Inference Chains in 5.444 vor; 3.998 davon ließen sich lösen. Die Kette hatte meist 7 bis 11 Glieder, höchstens 19.

## Lösungshilfe

Beispiel aus dem Testfall zu Regel 3:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Alternating Inference Chain“ | keine |
| 2a | „Suche eine geschlossene Kette aus Kandidaten, auch mit verschiedenen Ziffern. Sie führt abwechselnd über zwei Kandidaten, von denen einer stimmen muss, und zwei, die nicht beide stimmen können.“ | die Zellen der Kette |
| 2b | „Stünde die 1 in H4, fehlte die 1 in H1, stünde die 7 in H1, fehlte die 7 in G1, stünde die 7 in G4, fehlte die 9 in G4, stünde die 9 in H4 und fehlte damit auch die 1 in H4. Die 1 entfällt in H4.“ | zusätzlich die Glieder der Kette, abwechselnd in zwei Farben |
| 3 | Kandidaten entfernen | die geänderte Zelle |

Bei Regel 2 lautet Stufe 2b entsprechend „Fehlte die 9 in C5, stünde die 9 in G5, … und stünde damit doch die 9 in C5. C5 ist also 9.“, bei Regel 1 „Die Kette 9 in I1, 9 in I6, 9 in H5, 3 in H5, 3 in H1 und 3 in I1 schließt sich. Von zwei benachbarten Gliedern stimmt also genau eines. Was sich mit beiden nicht verträgt, entfällt: 2 in I1, 9 in G6 und 9 in H6.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Die ersten beiden Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben.

### Regel 1, geschlossene Schleife

| Glied | Verbindung zum nächsten |
|---|---|
| 9 in I1 | stark in Spalte I |
| 9 in I6 | schwach in Block 6 |
| 9 in H5 | stark in der Zelle H5 |
| 3 in H5 | schwach in Spalte H |
| 3 in H1 | stark in Zeile 1 |
| 3 in I1 | schwach in der Zelle I1, zurück zum Start |

Entfernt: 2 in I1; 9 in G6; 9 in H6.

Ausgangsstand, erwarteter Schritt in [32-aic-schleife.json](../../../testdaten/strategien/32-aic-schleife.json):

```
654871...189.23.7.237.6..1.97.61..5.46.25.7.1521.37...7963.51..3127.6..5845192367
```

### Regel 2, Ziffer setzen

| Glied | Verbindung zum nächsten |
|---|---|
| 9 in C5 | stark in Zeile 5 |
| 9 in G5 | schwach in der Zelle G5 |
| 1 in G5 | stark in Spalte G |
| 1 in G8 | schwach in Zeile 8 |
| 1 in B8 | stark in der Zelle B8 |
| 9 in B8 | schwach in Spalte B |
| 9 in B6 | stark in Block 4, zurück zum Start |

Gesetzt: 9 in C5.

Ausgangsstand, erwarteter Schritt in [32-aic-ziffer-setzen.json](../../../testdaten/strategien/32-aic-ziffer-setzen.json):

```
834975612651..2..897261853412759684334..2..565.6..42..76.....2.4..263.8.2...5..6.
```

### Regel 3, Kandidat entfernen

| Glied | Verbindung zum nächsten |
|---|---|
| 1 in H4 | schwach in Spalte H |
| 1 in H1 | stark in der Zelle H1 |
| 7 in H1 | schwach in Zeile 1 |
| 7 in G1 | stark in Spalte G |
| 7 in G4 | schwach in der Zelle G4 |
| 9 in G4 | stark in Zeile 4 |
| 9 in H4 | schwach in der Zelle H4, zurück zum Start |

Entfernt: 1 in H4.

Ausgangsstand, erwarteter Schritt in [32-aic-kandidat-entfernen.json](../../../testdaten/strategien/32-aic-kandidat-entfernen.json):

```
58.3.4...61.7.....47......9.2...3...9.6.27..8.319..2..1..639827298475163367281...
```

## Digit und Nishio Forcing Chains

Nr. 36 und 37 werden nicht eigens gesucht, weil Regel 2 und 3 alles finden, was sie finden ([OPL-0080](../../ingest/3_processed/opl/opl-0080-digit-und-nishio-forcing-chains.md)). Grund: Jede Kette gilt auch rückwärts. Folgt aus A, dass B gilt, dann folgt aus „B gilt nicht“, dass A nicht gilt.

- **Digit Forcing Chains (Nr. 36):** Ob A stimmt oder nicht, beide Male folgt B. Rückwärts gelesen: Gilt B nicht, stimmt A nicht, und daraus folgt B. Das ist eine Kette von „B gilt nicht“ zu „B gilt“, also Regel 2, wenn B eine Ziffer setzt, und Regel 3, wenn B einen Kandidaten ausschließt.
- **Nishio Forcing Chains (Nr. 37):** Aus A folgt B und über eine andere Kette „B gilt nicht“. Rückwärts gelesen: Gilt B, stimmt A nicht. Das ist eine Kette von „A stimmt“ zu „A stimmt nicht“, also Regel 3.

Das gilt für unverzweigte Ketten aus einzelnen Zellen. Ketten mit Gruppen oder Almost Locked Sets, wie SudokuWiki sie zulässt, sind nicht abgedeckt. Verzweigte Widersprüche finden [Forcing Nets](forcing-nets.md).

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Cycles](x-cycles.md) sind Ketten mit einer einzigen Ziffer.
- [XY-Chain](xy-chain.md) ist eine Kette, die nur durch Zellen mit zwei Kandidaten führt.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Alternating Inference Chains](https://www.sudokuwiki.org/Alternating_Inference_Chains)
- Sudopedia: [Alternating Inference Chain](https://www.sudopedia.org/wiki/Alternating_Inference_Chain), [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain)
