---
titel: Cell Forcing Chains
typ: strategie
tags: [strategie, extrem, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Cell Forcing Chains

Strategie Nr. 38, Grad [Extrem](schwierigkeitsgrade.md). Eine Zelle hat drei Kandidaten, und jeder davon führt über eine Kette zur selben Folge.

## Muster

Die Ketten beginnen in einer Zelle mit genau drei Kandidaten, je eine bei jedem.

Jede Kette führt wie bei den [Alternating Inference Chains](alternating-inference-chains.md) abwechselnd weiter:

- **Steht ein Kandidat,** fehlt jeder andere Kandidat derselben Zelle und dieselbe Ziffer in jeder Zelle, die er sieht.
- **Fehlt ein Kandidat,** steht der andere, wenn es nur noch einen gibt: den zweiten Kandidaten der Zelle oder den zweiten Platz der Ziffer in einem [Haus](haus.md).

Die drei Ketten dürfen verschieden lang sein, müssen aber bei derselben Folge enden: Ein bestimmter [Kandidat](kandidat.md) steht oder ein bestimmter Kandidat fehlt. Ihre Glieder sind einzelne Zellen, ohne Gruppen und Almost Locked Sets ([OPL-0076](../../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md)).

## Begründung

Einer der drei Anfänge stimmt, man weiß nur nicht, welcher. Weil alle drei zur selben Folge führen, gilt sie auf jeden Fall.

## Wirkung

- Fehlt der Kandidat am Ende aller drei Ketten, wird er entfernt.
- Steht er am Ende aller drei Ketten, wird die Ziffer gesetzt.

## Suchreihenfolge

Es gilt die Folge mit den wenigsten Gliedern in allen drei Ketten zusammen. Bei gleicher Zahl die erste Startzelle (zeilenweise), dort das erste Ziel (nach Ziffer, dann zeilenweise nach Zelle), „steht“ vor „fehlt“. Je Kette gilt der kürzeste Weg; die Breitensuche prüft die Nachbarn nach Ziffer, dann Zelle.

Unter 96.000 zufälligen minimalen Rätseln kamen Cell Forcing Chains in 1.614 vor; 1.466 davon ließen sich lösen. Die drei Ketten hatten zusammen meist 14 bis 20 Glieder, höchstens 36.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Cell Forcing Chain“ | keine |
| 2a | „B4 hat drei Kandidaten. Verfolge für jeden, was folgt, wenn er stimmt.“ | die Startzelle |
| 2b | „B4 ist 1, 3 oder 8. Stünde die 1 in B4, fehlte damit die 1 in C4. Stünde die 3 in B4, fehlte die 3 in B9, stünde die 3 in C9, fehlte die 2 in C9, stünde die 2 in C8, fehlte die 7 in C8, stünde die 7 in C4 und fehlte damit die 1 in C4. Stünde die 8 in B4, fehlte die 8 in E4, stünde die 1 in E4 und fehlte damit die 1 in C4. Die 1 entfällt in C4 also in jedem Fall.“ | die Zellen der Ketten, in einer Farbe die Kandidaten, die in einer Kette stünden, in der anderen die, die nur fehlten, dazu der zu entfernende Kandidat |
| 3 | Kandidaten entfernen | die geänderte Zelle |

Beim Setzen einer Ziffer endet Stufe 2b mit „In jedem Fall ist E9 also 4.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Kandidat entfernen

| Start | Kette |
|---|---|
| 1 in B4 steht | 1 in C4 fehlt |
| 3 in B4 steht | 3 in B9 fehlt, 3 in C9 steht, 2 in C9 fehlt, 2 in C8 steht, 7 in C8 fehlt, 7 in C4 steht, 1 in C4 fehlt |
| 8 in B4 steht | 8 in E4 fehlt, 1 in E4 steht, 1 in C4 fehlt |

Entfernt: 1 in C4.

Ausgangsstand, erwarteter Schritt in [38-cell-forcing-chain-kandidat-entfernen.json](../../../testdaten/strategien/38-cell-forcing-chain-kandidat-entfernen.json):

```
178392465.2..6...7.9.7..23....2.9.5424...3.79.59.47...46592.7.3...43....9...76.4.
```

### Ziffer setzen

| Start | Kette |
|---|---|
| 1 in I6 steht | 1 in F6 fehlt, 1 in F7 steht, 4 in F7 fehlt, 4 in E9 steht |
| 4 in I6 steht | 4 in I9 fehlt, 4 in E9 steht |
| 6 in I6 steht | 6 in H6 fehlt, 6 in H9 steht, 6 in E9 fehlt, 4 in E9 steht |

Gesetzt: 4 in E9. Die Kandidaten des Ausgangsstands sind angegeben, weil frühere Strategien schon welche entfernt haben.

Ausgangsstand, erwarteter Schritt in [38-cell-forcing-chain-ziffer-setzen.json](../../../testdaten/strategien/38-cell-forcing-chain-ziffer-setzen.json):

```
84.625.97.7.1..645.5.7..8.2.9.2.7.8..3.4...29.8.93....3298...5.4653.29.87185.92..
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Unit Forcing Chains](unit-forcing-chains.md) beginnen bei den drei Plätzen einer Ziffer in einem Haus.
- [Quad Forcing Chains](quad-forcing-chains.md) beginnen bei vier Möglichkeiten.
- [Alternating Inference Chains](alternating-inference-chains.md) decken den Fall mit zwei Möglichkeiten ab.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Cell Forcing Chains](https://www.sudokuwiki.org/Cell_Forcing_Chains)
- Sudopedia: [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) (verwandt), [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) (verwandt)
