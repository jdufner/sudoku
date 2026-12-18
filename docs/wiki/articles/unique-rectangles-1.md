---
titel: Unique Rectangles 1
typ: strategie
tags: [strategie, mittel, eindeutigkeit]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Unique Rectangles 1

Strategie Nr. 8, Grad [Mittel](schwierigkeitsgrade.md). Vier Zellen im Rechteck mit denselben zwei [Kandidaten](kandidat.md) ergäben zwei Lösungen. Deshalb muss mindestens eine davon etwas anderes enthalten. Nr. 8 umfasst nur Typ 1; die weiteren Typen folgen als Nr. 21.

## Muster

Vier leere Zellen liegen in zwei Zeilen, zwei Spalten und genau zwei Blöcken. Drei davon haben genau die Kandidaten a und b. Die vierte hat a, b und mindestens einen weiteren Kandidaten.

## Begründung

Stünde in der vierten Zelle a oder b, wären alle vier Zellen mit a und b über Kreuz besetzt. Beide Ziffern ließen sich vertauschen, ohne ein Haus zu verletzen, und das Rätsel hätte zwei Lösungen. Wären es vier Blöcke, würde das Vertauschen die Blöcke verletzen; deshalb müssen es genau zwei sein.

## Eliminierung

a und b werden aus der vierten Zelle entfernt.

## Voraussetzung

Die Strategie setzt voraus, dass das Rätsel genau eine Lösung hat. Der `solver` prüft das beim Import ([REQ-0008](../requirements/req-0008-import-export.md)).

## Suchreihenfolge

Festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md): Ziffernpaare aufsteigend (1/2, 1/3, …), je Paar die Rechtecke nach oberer Zeile, unterer Zeile, linker und rechter Spalte.

## Lösungshilfe

Beispiel aus dem Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Unique Rectangle“ | keine |
| 2a | „Suche in Block 1 und Block 4 nach einem Rechteck mit denselben zwei Ziffern.“ | die beiden Blöcke |
| 2b | „A3, B3 und B5 enthalten nur 3 und 9. Stünde auch in A5 eine davon, ließen sich beide vertauschen, und das Rätsel hätte zwei Lösungen. 3 und 9 entfallen in A5.“ | die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Unique Rectangle Typ 1

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| A3 | 3, 9 | nur a und b |
| B3 | 3, 9 | nur a und b |
| B5 | 3, 9 | nur a und b |
| A5 | 3, 5, 9 | vierte Ecke |

A3, B3 und B5 enthalten nur 3 und 9. Stünde auch in A5 eine davon, ließen sich beide vertauschen, und das Rätsel hätte zwei Lösungen. 3 und 9 entfallen in A5. Entfernt: 3, 9 in A5.

Ausgangsstand, erwarteter Schritt in [08-unique-rectangle.json](../../../testdaten/strategien/08-unique-rectangle.json):

```
684395127127864593..5721486.16.82379..86.724..72..96.87632.89.4851943762249.7683.
```

### Zweites Beispiel

F4, F5 und G5 enthalten nur 8 und 9. Stünde auch in G4 eine davon, ließen sich beide vertauschen, und das Rätsel hätte zwei Lösungen. 8 und 9 entfallen in G4. Entfernt: 8 in G4 und 9 in G4.

Ausgangsstand, erwarteter Schritt in [08-unique-rectangle-2.json](../../../testdaten/strategien/08-unique-rectangle-2.json):

```
42.93..7..1742.3.9593781624.3524...717256..4394.3175.23516742987891524362648937..
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [BUG+1](bug-plus-1.md)
- [Unique Rectangles 2+](unique-rectangles-2.md) für Rechtecke mit zwei Ecken mit weiteren Kandidaten

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Unique Rectangles](https://www.sudokuwiki.org/Unique_Rectangles)
- Sudopedia: [Uniqueness Test](https://www.sudopedia.org/wiki/Uniqueness_Test)
