---
titel: Simple Colouring
typ: strategie
tags: [strategie, mittel, faerbung, kette]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Simple Colouring

Strategie Nr. 13, Grad [Mittel](schwierigkeitsgrade.md). Hat eine Ziffer in einem [Haus](haus.md) nur zwei Plätze, ist genau einer davon richtig. Aus solchen Paaren entsteht eine Kette, die man abwechselnd in zwei Farben färbt.

## Muster

Alle Zellen, die für eine Ziffer über Häuser mit genau zwei Plätzen zusammenhängen, bilden eine Kette. Benachbarte Zellen der Kette erhalten verschiedene Farben. Ein Schritt ergibt sich in zwei Fällen:

- **Regel 2, Farbe doppelt:** In einem Haus kommt eine Farbe zweimal vor.
- **Regel 4, beide Farben:** Eine Zelle außerhalb der Kette sieht Zellen beider Farben.

Die Nummern der Regeln folgen SudokuWiki. Zwei Zellen „sehen“ sich, wenn sie ein [Haus](haus.md) teilen.

## Begründung

Von zwei benachbarten Zellen der Kette ist genau eine richtig. Deshalb sind entweder alle Zellen der einen Farbe richtig oder alle der anderen.

- Regel 2: Eine Farbe, die in einem Haus doppelt vorkommt, kann nicht richtig sein.
- Regel 4: Eine der beiden Farben ist richtig, und die Zelle sieht beide.

## Eliminierung

- Regel 2: Die Ziffer wird aus allen Zellen der doppelten Farbe entfernt.
- Regel 4: Die Ziffer wird aus allen Zellen entfernt, die beide Farben sehen.

SudokuWiki führt noch eine Regel 7: Eine Farbe ist falsch, wenn sie einer Ziffer in einem Haus jeden Platz nimmt. Sie ist hier nicht enthalten (Entscheidung aus [OPL-0049](../../ingest/3_processed/opl/opl-0049-umfang-der-schwierigen-strategien.md)).

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Ziffern 1–9, je Ziffer die Ketten nach ihrer ersten Zelle (zeilenweise), je Kette Regel 2 vor Regel 4. Die erste Farbe ist die der ersten Zelle.

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Simple Colouring“ | keine |
| 2a | „Hat eine Ziffer in einem Haus nur zwei Plätze, färbe beide verschieden. Daraus entsteht eine Kette.“ | die Zellen der Kette |
| 2b | „Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. In Spalte A kommt eine Farbe doppelt vor, sie ist also falsch. Die 8 entfällt in allen Zellen dieser Farbe.“ | zusätzlich die Kandidaten in zwei Farben, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Farbe doppelt

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| B1 | 8, 9 | erste Farbe |
| E1 | 8, 9 | zweite Farbe |
| C2 | 8, 9 | zweite Farbe |
| D2 | 6, 8 | erste Farbe |
| A4 | 8, 9 | erste Farbe |
| B4 | 8, 9 | zweite Farbe |
| A7 | 6, 8, 9 | erste Farbe |
| D7 | 6, 8 | zweite Farbe |

Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. In Spalte A kommt eine Farbe doppelt vor, sie ist also falsch. Die 8 entfällt in allen Zellen dieser Farbe. Entfernt: 8 in B1; 8 in D2; 8 in A4; 8 in A7.

Ausgangsstand, erwarteter Schritt in [13-colouring-farbe-doppelt.json](../../../testdaten/strategien/13-colouring-farbe-doppelt.json):

```
4.57.321612..4.537376215498..3467125754921863261358749.32.74.5154.1....2.1.5.2..4
```

### Beide Farben

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| B1 | 2, 9 | erste Farbe |
| A2 | 2, 9 | zweite Farbe |
| G2 | 2, 9 | erste Farbe |
| G4 | 2, 9 | zweite Farbe |
| B7 | 2, 9 | zweite Farbe |
| A8 | 2, 9 | erste Farbe |
| I8 | 1, 2, 9 | zweite Farbe |

Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. Die 9 entfällt in allen Zellen, die beide Farben sehen. Entfernt: 9 in I3.

Frühere Schritte haben schon Kandidaten entfernt; die Datei nennt die verbliebenen. In der App lässt sich dieser Stand deshalb nicht durch Import herstellen.

Ausgangsstand, erwarteter Schritt in [13-colouring-beide-farben.json](../../../testdaten/strategien/13-colouring-beide-farben.json):

```
6.4.751.3.83....7515723.46.536187...712.5.8368493265174.5..37...6874.35.37159.6..
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Rectangle Elimination](rectangle-elimination.md)
- [X-Wing](x-wing.md)
- [3D Medusa](3d-medusa.md) färbt Kandidaten aller Ziffern.

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Simple Colouring](https://www.sudokuwiki.org/Simple_Colouring)
- Sudopedia: [Simple Colors](https://www.sudopedia.org/wiki/Simple_Colors), [Color Trap](https://www.sudopedia.org/wiki/Color_Trap), [Color Wrap](https://www.sudopedia.org/wiki/Color_Wrap)
