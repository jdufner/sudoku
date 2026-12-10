---
titel: Spielfeld
typ: begriff
tags: [grundlagen, notation]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-10
---

# Spielfeld

Das Spielfeld ist ein Raster aus 81 Zellen in 9 Zeilen und 9 Spalten.

## Bezeichnung

Die Spalten heißen A–I, die Zeilen 1–9. Eine Zelle wird durch Spalte und Zeile bezeichnet, z. B. `C7`. Bereiche werden als `Start:Ende` geschrieben, z. B. `A1:C3`.

|   | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| 1 |   |   |   |   |   |   |   |   |   |
| 2 |   |   |   |   |   |   |   |   |   |
| 3 |   |   |   |   |   |   |   |   |   |
| 4 |   |   |   |   |   |   |   |   |   |
| 5 |   |   |   |   |   |   |   |   |   |
| 6 |   |   |   |   |   |   |   |   |   |
| 7 |   |   |   |   |   |   |   |   |   |
| 8 |   |   |   |   |   |   |   |   |   |
| 9 |   |   |   |   |   |   |   |   |   |

## Unterteilung

| Begriff | Anzahl | Zellen je Einheit | Bereiche |
|---|---|---|---|
| Raster | 1 | 81 | A1:I9 |
| Turm | 3 | 27 | A1:C9, D1:F9, G1:I9 |
| Etage | 3 | 27 | A1:I3, A4:I6, A7:I9 |
| Zeile | 9 | 9 | A1:I1, …, A9:I9 |
| Spalte | 9 | 9 | A1:A9, …, I1:I9 |
| Block | 9 | 9 | A1:C3, D1:F3, G1:I3, A4:C6, D4:F6, G4:I6, A7:C9, D7:F9, G7:I9 |
| Zelle | 81 | 1 | A1, A2, …, I9 |

- Ein **Turm** umfasst drei nebeneinanderliegende Spalten, eine **Etage** drei übereinanderliegende Zeilen.
- Zeilen, Spalten und Blöcke heißen zusammen [Haus](haus.md).
- Jede Zelle hat die [Kandidaten](kandidat.md) 1–9.

## Siehe auch

- [Haus](haus.md)
- [Kandidat](kandidat.md)
- [Spielregeln](spielregeln.md)
- [Kurzschreibweise](kurzschreibweise.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
