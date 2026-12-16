---
id: REQ-0019
titel: Rätsel in Schwierigkeitsgraden
epic: EPIC-04
komponente: generator
status: entwurf
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-16
---

# REQ-0019: Rätsel in Schwierigkeitsgraden

Der generator erzeugt Rätsel in allen Schwierigkeitsgraden.

## Akzeptanzkriterien

- Für jeden Grad können Rätsel erzeugt werden; umgesetzt sind Leicht und Schwierig; Teuflisch wird schon bestimmt, sobald eine seiner Strategien nötig ist, und kommt in die Monatsdatei, wenn Nr. 17–26 vollständig sind ([OPL-0055](../../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md)); die übrigen Grade folgen mit ihren Strategien ([REQ-0015](req-0015-loesungsstrategien-implementieren.md))
- Der Grad eines Rätsels ist der Grad der schwierigsten Strategie, die zur Lösung nötig ist, wenn immer die einfachste anwendbare Strategie zuerst angewendet wird
- Der `generator` bestimmt den Grad eines übergebenen Rätsels in [Kurzschreibweise](../articles/kurzschreibweise.md) und gibt dazu an, wie oft welche Strategie angewendet wurde; die Anzahl beeinflusst den Grad nicht
- Gezählt werden Schritte, bei Singles also jede gesetzte Ziffer
- Führen die vorhandenen Strategien nicht bis zur Lösung, ist der Grad „unbekannt“; gezählt werden die Schritte bis dahin
- Ungültige, unlösbare und mehrdeutige Rätsel werden abgewiesen

## Siehe auch

- [EPIC-04 Rätselgenerierung](epics/epic-04-raetselgenerierung.md)
- [Schwierigkeitsgrade](../articles/schwierigkeitsgrade.md)
- [OPL-0002](../../ingest/3_processed/opl/opl-0002-schwierigkeitsgrad-eines-raetsels.md) Bestimmung des Schwierigkeitsgrads (geklärt)
- [OPL-0054](../../ingest/3_processed/opl/opl-0054-bedienung-und-ausgabe-des-generator.md) Bedienung und Ausgabe des generator

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
