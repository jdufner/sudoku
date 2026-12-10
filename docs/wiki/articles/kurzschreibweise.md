---
titel: Kurzschreibweise
typ: regel
tags: [notation, import-export]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-10
---

# Kurzschreibweise

Format zum Im- und Export eines vollständigen Spielfelds. Alle 81 Zellen werden zeilenweise (A1…I1, A2…I2, …, A9…I9) hintereinander geschrieben. Vorgegebene Zellen enthalten ihre Ziffer, leere Zellen ein `.` oder eine `0`. Der Punkt wird bevorzugt.

Schreibweise mit `.`:

```
3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4
```

Dasselbe Rätsel mit `0`:

```
300967001040302080020000070070000090000873000500010003004705100905000207800621004
```

Anforderung: [REQ-0008](../requirements/req-0008-import-export.md).

## Siehe auch

- [Spielfeld](spielfeld.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
