---
titel: Quad Forcing Chains
typ: strategie
tags: [strategie, extrem, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Quad Forcing Chains

Strategie Nr. 41, Grad [Extrem](schwierigkeitsgrade.md). Wie bei [Cell Forcing Chains](cell-forcing-chains.md) und [Unit Forcing Chains](unit-forcing-chains.md) führen alle Möglichkeiten über Ketten zur selben Folge, hier sind es vier statt drei.

## Muster

Die vier Ketten beginnen entweder bei den vier Kandidaten einer Zelle oder bei den vier Plätzen einer Ziffer in einem [Haus](haus.md). Sie führen abwechselnd weiter:

- **Steht ein Kandidat,** fehlt jeder andere Kandidat derselben Zelle und dieselbe Ziffer in jeder Zelle, die er sieht.
- **Fehlt ein Kandidat,** steht der andere, wenn es nur noch einen gibt: den zweiten Kandidaten der Zelle oder den zweiten Platz der Ziffer in einem Haus.

Alle vier Ketten enden bei derselben Folge: Ein bestimmter [Kandidat](kandidat.md) steht oder ein bestimmter Kandidat fehlt. Ihre Glieder sind einzelne Zellen, ohne Gruppen und Almost Locked Sets ([OPL-0076](../../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md)).

## Begründung

Einer der vier Anfänge stimmt, man weiß nur nicht, welcher. Weil alle vier zur selben Folge führen, gilt sie auf jeden Fall.

## Wirkung

- Fehlt der Kandidat am Ende aller vier Ketten, wird er entfernt.
- Steht er am Ende aller vier Ketten, wird die Ziffer gesetzt.

## Suchreihenfolge

Wie bei Nr. 38 und 39 gilt die Folge mit den wenigsten Gliedern in allen Ketten zusammen. Bei gleicher Zahl gelten Zellen (zeilenweise) vor Häusern (nach Ziffer, dann Haus), dort das erste Ziel (nach Ziffer, dann zeilenweise nach Zelle), „steht“ vor „fehlt“.

Unter 96.000 zufälligen minimalen Rätseln kamen Quad Forcing Chains in 137 vor; 58 davon ließen sich lösen. Ungelöst blieben 284 Rätsel (0,30 %), die sich alle mit [Forcing Nets](forcing-nets.md) lösen ließen. Meist begannen die Ketten in einem Haus. Sie hatten zusammen im Median 24 Glieder, höchstens 44.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Quad Forcing Chain“ | keine |
| 2a | „G7 hat vier Kandidaten. Verfolge für jeden, was folgt, wenn er stimmt.“ | die Startzelle |
| 2b | „G7 ist 2, 4, 5 oder 7. Stünde die 2 in G7, fehlte damit die 2 in G8. Stünde die 4 in G7, fehlte die 4 in G3, stünde die 2 in G3 und fehlte damit die 2 in G8. Stünde die 5 in G7, fehlte die 5 in I8, stünde die 2 in I8 und fehlte damit die 2 in G8. Stünde die 7 in G7, fehlte die 7 in G1, stünde die 7 in I2, fehlte die 2 in I2, stünde die 2 in G3 und fehlte damit die 2 in G8. Die 2 entfällt in G8 also in jedem Fall.“ | die Zellen der Ketten, in einer Farbe die Kandidaten, die in einer Kette stünden, in der anderen die, die nur fehlten, dazu der zu entfernende Kandidat |
| 3 | Kandidaten entfernen | die geänderte Zelle |

Beginnen die Ketten in einem Haus, lautet Stufe 2a „Die 3 hat in Spalte G vier Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.“ und das Haus ist hervorgehoben. Beim Setzen einer Ziffer endet Stufe 2b mit „In jedem Fall ist C5 also 1.“

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Vier Kandidaten einer Zelle

| Start | Kette |
|---|---|
| 2 in G7 steht | 2 in G8 fehlt |
| 4 in G7 steht | 4 in G3 fehlt, 2 in G3 steht, 2 in G8 fehlt |
| 5 in G7 steht | 5 in I8 fehlt, 2 in I8 steht, 2 in G8 fehlt |
| 7 in G7 steht | 7 in G1 fehlt, 7 in I2 steht, 2 in I2 fehlt, 2 in G3 steht, 2 in G8 fehlt |

Entfernt: 2 in G8. Die Kandidaten des Ausgangsstands sind angegeben, weil frühere Strategien schon welche entfernt haben.

Ausgangsstand, erwarteter Schritt in [41-quad-forcing-chain-zelle.json](../../../testdaten/strategien/41-quad-forcing-chain-zelle.json):

```
2.5....96369...8....7..9..3.....59.1..194..2.59.17.6......31..99.4..7......59..8.
```

### Vier Plätze in einem Haus

| Start | Kette |
|---|---|
| 3 in G1 steht | 3 in I2 fehlt |
| 3 in G2 steht | 3 in I2 fehlt |
| 3 in G3 steht | 3 in I2 fehlt |
| 3 in G6 steht | 6 in G6 fehlt, 6 in I6 steht, 6 in I7 fehlt, 3 in I7 steht, 3 in I2 fehlt |

Entfernt: 3 in I2. Die Kandidaten des Ausgangsstands sind angegeben, weil frühere Strategien schon welche entfernt haben.

Ausgangsstand, erwarteter Schritt in [41-quad-forcing-chain-haus.json](../../../testdaten/strategien/41-quad-forcing-chain-haus.json):

```
1..7.9..2.9.....8..26.4......1.7..4.97.4.61..54.9.1.7..17.945..453.1.8....9.5..14
```

### Ziffer setzen

| Start | Kette |
|---|---|
| 4 in E2 steht | 9 in E2 fehlt, 9 in C2 steht, 9 in C5 fehlt, 1 in C5 steht |
| 4 in E4 steht | 4 in I4 fehlt, 1 in I4 steht, 1 in A4 fehlt, 1 in C5 steht |
| 4 in E7 steht | 4 in F8 fehlt, 4 in C8 steht, 1 in C8 fehlt, 1 in C5 steht |
| 4 in E9 steht | 4 in F8 fehlt, 4 in C8 steht, 1 in C8 fehlt, 1 in C5 steht |

Gesetzt: 1 in C5. Die Kandidaten des Ausgangsstands sind angegeben, weil frühere Strategien schon welche entfernt haben.

Ausgangsstand, erwarteter Schritt in [41-quad-forcing-chain-ziffer-setzen.json](../../../testdaten/strategien/41-quad-forcing-chain-ziffer-setzen.json):

```
...32...93....1....17...34...8..3...4..6..2.5..6.1...7..3..8....6.93.5.889......3
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Cell Forcing Chains](cell-forcing-chains.md)
- [Unit Forcing Chains](unit-forcing-chains.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Cell Forcing Chains](https://www.sudokuwiki.org/Cell_Forcing_Chains), [Unit Forcing Chains](https://www.sudokuwiki.org/Unit_Forcing_Chains)
- Sudopedia: [Forcing Chain](https://www.sudopedia.org/wiki/Forcing_Chain) (verwandt)
