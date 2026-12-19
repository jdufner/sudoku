---
id: REQ-0019
titel: Rätsel in Schwierigkeitsgraden
epic: EPIC-04
komponente: generator
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# REQ-0019: Rätsel in Schwierigkeitsgraden

Der generator erzeugt Rätsel in allen Schwierigkeitsgraden.

## Akzeptanzkriterien

- Für jeden Grad können Rätsel erzeugt werden; umgesetzt sind Leicht, Mittel, Schwierig und Extrem; Schwierig steht in der Monatsdatei, seit Nr. 17–26 vollständig sind, ohne die vorerst leere Nr. 22 ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)); Extrem beruht auf Nr. 27–35, 38, 39 und 41 ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md), [OPL-0076](../../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md), [OPL-0077](../../ingest/3_processed/opl/opl-0077-umfang-von-death-blossom.md), [OPL-0078](../../ingest/3_processed/opl/opl-0078-umfang-von-forcing-nets.md), [OPL-0079](../../ingest/3_processed/opl/opl-0079-umfang-von-exocet.md)) und steht ab Januar 2027 in der Monatsdatei ([OPL-0074](../../ingest/3_processed/opl/opl-0074-extreme-raetsel-in-der-monatsdatei.md)); Letzter Ausweg entfällt mit seiner Strategie Nr. 42 ([REQ-0015](req-0015-loesungsstrategien-implementieren.md))
- Der Grad eines Rätsels ist der Grad der schwierigsten Strategie, die zur Lösung nötig ist, wenn immer die einfachste anwendbare Strategie zuerst angewendet wird
- Der `generator` bestimmt den Grad eines übergebenen Rätsels in [Kurzschreibweise](../articles/kurzschreibweise.md) und gibt dazu an, wie oft welche Strategie angewendet wurde; die Anzahl beeinflusst den Grad nicht
- Gezählt werden Schritte, bei Singles also jede gesetzte Ziffer
- Führen die vorhandenen Strategien nicht bis zur Lösung, ist der Grad „unbekannt“; gezählt werden die Schritte bis dahin
- Für einzelne Rätsel lässt sich je Grad vorgeben, wie viele verschiedene Strategien und wie viele Anwendungen insgesamt mindestens nötig sind; mehrere Grade sind kombinierbar ([OPL-0065](../../ingest/3_processed/opl/opl-0065-raetsel-mit-mehreren-schwierigen-strategien.md))
- Der `solver` zeigt zum geöffneten Rätsel die nötigen Strategien und die Anzahl ihrer Schritte, gezählt wie im `generator` ([OPL-0071](../../ingest/3_processed/opl/opl-0071-anzeige-der-noetigen-loesungsstrategien.md))
- Ungültige, unlösbare und mehrdeutige Rätsel werden abgewiesen

## Siehe auch

- [EPIC-04 Rätselgenerierung](epics/epic-04-raetselgenerierung.md)
- [Schwierigkeitsgrade](../articles/schwierigkeitsgrade.md)
- [OPL-0002](../../ingest/3_processed/opl/opl-0002-schwierigkeitsgrad-eines-raetsels.md) Bestimmung des Schwierigkeitsgrads (geklärt)
- [OPL-0054](../../ingest/3_processed/opl/opl-0054-bedienung-und-ausgabe-des-generator.md) Bedienung und Ausgabe des generator

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
