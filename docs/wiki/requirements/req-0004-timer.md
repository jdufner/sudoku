---
id: REQ-0004
titel: Timer
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung, handy-prototyp]
aktualisiert: 2026-12-19
---

# REQ-0004: Timer

Das Spiel misst die Zeit, die der Spieler für ein Rätsel benötigt.

## Akzeptanzkriterien

- Die Spielzeit wird angezeigt
- Die Spielzeit wird mit dem Spielstand gespeichert
- Nach der Lösung nennt die Meldung unter dem Spielfeld die Dauer, z. B. „Gelöst in 12:34 min!“ ([OPL-0081](../../ingest/3_processed/opl/opl-0081-dauer-bei-geloesten-tagesraetseln.md))
- Auf dem Handy pausiert der Timer, solange die Reiter „Ansicht“ oder „Spiele“ offen sind; die Pause wird angezeigt
- Auf Desktop und Handy steht der Timer auch, solange das Spiel nicht zu sehen ist (z. B. anderer Browser-Tab, gesperrtes Handy)
- Ein Ruhezustand des Geräts zählt nicht zur Spielzeit

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0026 Aufbau der Spieloberfläche](req-0026-aufbau-der-spieloberflaeche.md)
- [OPL-0014](../../ingest/3_processed/opl/opl-0014-pause-bei-ansicht-und-spiele.md) Pause bei Ansicht und Spiele
- [OPL-0040](../../ingest/3_processed/opl/opl-0040-timer-bei-verdecktem-spiel.md) Timer bei verdecktem Spiel
- [OPL-0052](../../ingest/3_processed/opl/opl-0052-verhalten-ohne-anforderung.md) Verhalten des solver ohne Anforderung

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- [Handy-Prototyp](../articles/handy-prototyp.md)
