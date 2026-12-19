---
titel: Unit Forcing Chains
typ: strategie
tags: [strategie, extrem, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Unit Forcing Chains

Strategie Nr. 39, Grad [Extrem](schwierigkeitsgrade.md). Eine Ziffer hat in einem Haus drei Plätze, und jeder davon führt über eine Kette zur selben Folge.

## Muster

Die Ketten beginnen bei einer Ziffer, die in einem Haus genau drei Plätze hat, je eine bei jedem.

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

Es gilt die Folge mit den wenigsten Gliedern in allen drei Ketten zusammen. Bei gleicher Zahl die erste Startziffer, dort das erste Haus, dort das erste Ziel (nach Ziffer, dann zeilenweise nach Zelle), „steht“ vor „fehlt“. Je Kette gilt der kürzeste Weg; die Breitensuche prüft die Nachbarn nach Ziffer, dann Zelle.

Unter 32.000 zufälligen minimalen Rätseln kamen Nr. 38 und 39 in 674 vor; 581 davon ließen sich lösen. Ungelöst blieben insgesamt 116 Rätsel (0,36 %). Die drei Ketten hatten zusammen meist 14 bis 20 Glieder, höchstens 30.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Unit Forcing Chain“ | keine |
| 2a | „Die 6 hat in Spalte C drei Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.“ | das Haus |
| 2b | „Die 6 steht in Spalte C in C2, C4 oder C9. Stünde die 6 in C2, fehlte die 6 in E2, stünde die 6 in E5 und fehlte damit die 6 in D4. Stünde die 6 in C4, fehlte damit die 6 in D4. Stünde die 6 in C9, fehlte die 6 in F9, stünde die 6 in D8 und fehlte damit die 6 in D4. Die 6 entfällt in D4 also in jedem Fall.“ | zusätzlich die Zellen der Ketten, in einer Farbe die Kandidaten, die in einer Kette stünden, in der anderen die, die nur fehlten, dazu der zu entfernende Kandidat |
| 3 | Kandidaten entfernen | die geänderte Zelle |

Beim Setzen einer Ziffer endet Stufe 2b mit „In jedem Fall ist C5 also 5.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Kandidat entfernen

| Start | Kette |
|---|---|
| 6 in C2 steht | 6 in E2 fehlt, 6 in E5 steht, 6 in D4 fehlt |
| 6 in C4 steht | 6 in D4 fehlt |
| 6 in C9 steht | 6 in F9 fehlt, 6 in D8 steht, 6 in D4 fehlt |

Entfernt: 6 in D4. Die Kandidaten des Ausgangsstands sind angegeben, weil frühere Strategien schon welche entfernt haben.

Ausgangsstand, erwarteter Schritt in [39-unit-forcing-chain-kandidat-entfernen.json](../../../testdaten/strategien/39-unit-forcing-chain-kandidat-entfernen.json):

```
..738.5414..1..7985817943621...4.82...82..41....87195.21..37689..9.182..8..92.1..
```

### Ziffer setzen

| Start | Kette |
|---|---|
| 5 in D2 steht | 5 in C2 fehlt, 5 in C5 steht |
| 5 in D4 steht | 5 in B4 fehlt, 5 in C5 steht |
| 5 in D8 steht | 5 in H8 fehlt, 5 in I9 steht, 5 in I1 fehlt, 5 in G1 steht, 5 in G5 fehlt, 5 in C5 steht |

Gesetzt: 5 in C5. Die Kandidaten des Ausgangsstands sind angegeben, weil frühere Strategien schon welche entfernt haben.

Ausgangsstand, erwarteter Schritt in [39-unit-forcing-chain-ziffer-setzen.json](../../../testdaten/strategien/39-unit-forcing-chain-ziffer-setzen.json):

```
.3..84.9.......4284.89.2163..4..18.6.2.86..141864..9.25.9..6381..3..8..98..3...4.
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Cell Forcing Chains](cell-forcing-chains.md) beginnen bei den drei Kandidaten einer Zelle.
- [Quad Forcing Chains](quad-forcing-chains.md) beginnen bei vier Möglichkeiten.
- [Alternating Inference Chains](alternating-inference-chains.md) decken den Fall mit zwei Möglichkeiten ab.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Unit Forcing Chains](https://www.sudokuwiki.org/Unit_Forcing_Chains)
- Sudopedia: [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) (verwandt), [Double Implication Chain](https://www.sudopedia.org/wiki/Double_Implication_Chain) (verwandt)
