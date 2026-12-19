---
titel: Schwierigkeitsgrade
typ: begriff
tags: [schwierigkeit, strategie]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Schwierigkeitsgrade

Rätsel werden in vier Schwierigkeitsgraden angeboten. Je höher der Grad, desto fortgeschrittenere [Lösungsstrategien](loesungsstrategien.md) werden zur Lösung benötigt.

| Grad | Strategien (Nr.) |
|---|---|
| Leicht | 1–5 |
| Mittel | 6–16 |
| Schwierig | 17–26 |
| Extrem | 27–41 |
| Letzter Ausweg | 42 |

Der fünfte Grad, Letzter Ausweg, entfällt mit seiner einzigen Strategie ([REQ-0015](../requirements/req-0015-loesungsstrategien-implementieren.md)).

Bis zum 2026-12-18 hieß Mittel „Schwierig“ und Schwierig „Teuflisch“; ältere offene Punkte, Log und Rohquellen verwenden noch die alten Namen ([OPL-0067](../../ingest/3_processed/opl/opl-0067-umbenennung-der-schwierigkeitsgrade.md)).

## Schwierigkeitsgrad eines Rätsels

Der Grad eines Rätsels ist der Grad der schwierigsten Strategie, die zur Lösung nötig ist. Dabei wird immer die einfachste anwendbare Strategie zuerst angewendet. Wie oft schwierige Strategien angewendet werden, spielt keine Rolle (Entscheidung aus [OPL-0002](../../ingest/3_processed/opl/opl-0002-schwierigkeitsgrad-eines-raetsels.md)).

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [REQ-0019 Rätsel in Schwierigkeitsgraden](../requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
