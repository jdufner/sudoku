---
id: REQ-0015
titel: Lösungsstrategien implementieren
epic: EPIC-03
komponente: beide
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# REQ-0015: Lösungsstrategien implementieren

Die 42 Lösungsstrategien werden implementiert, bis auf Nr. 22, 40 und 42, die bewusst entfallen.

## Akzeptanzkriterien

- Alle Strategien aus der Übersicht sind implementiert, mit diesen Ausnahmen:
  - Nr. 22 (Various static patterns) entfällt: fünf sehr seltene, schwer erklärbare Muster ([OPL-0056](../../ingest/3_processed/opl/opl-0056-umfang-von-nr-22.md))
  - Nr. 36 und 37 sind durch Nr. 32 abgedeckt ([OPL-0080](../../ingest/3_processed/opl/opl-0080-digit-und-nishio-forcing-chains.md))
  - Nr. 40 (Pattern Overlay) entfällt: von Hand kaum durchführbar und als Lösungshilfe schwer darzustellen ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md))
  - Nr. 42 (Bowman's Bingo) entfällt: Widersprüche aus Annahmen findet schon Nr. 28, und eine Annahme, die das ganze Spielfeld füllt, verrät nur die Lösung. Damit entfällt auch der Grad „Letzter Ausweg“
- Jede Strategie ist ihrem Schwierigkeitsgrad zugeordnet
- Vor der Umsetzung erhält jede Strategie einen Wiki-Artikel mit Muster, Eliminierung, mindestens einem Testfall und den Stufen der Lösungshilfe ([REQ-0014](req-0014-schrittweise-hilfe.md))
- Umsetzung in Ausbaustufen nach Schwierigkeitsgrad, zuerst Leicht (Nr. 1–5)
- Ein Backtracking-Löser liefert von Anfang an die Lösung eines Rätsels

## Siehe auch

- [EPIC-03 Lösungsstrategien](epics/epic-03-loesungsstrategien.md)
- [Lösungsstrategien](../articles/loesungsstrategien.md)
- [Schwierigkeitsgrade](../articles/schwierigkeitsgrade.md)
- [OPL-0019](../../ingest/3_processed/opl/opl-0019-definition-und-reihenfolge-der-strategien.md) Definition und Umsetzungsreihenfolge der Strategien
- [OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md) Umfang der teuflischen Strategien
- [OPL-0056](../../ingest/3_processed/opl/opl-0056-umfang-von-nr-22.md) Umfang von Nr. 22
- [OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md) Umfang der extremen Strategien

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
