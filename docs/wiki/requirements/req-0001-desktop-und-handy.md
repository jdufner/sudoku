---
id: REQ-0001
titel: Spielbar auf Desktop und Handy
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung, gui-prototyp, handy-prototyp]
aktualisiert: 2026-12-19
---

# REQ-0001: Spielbar auf Desktop und Handy

Das Spiel ist im Browser auf Desktop und Handy spielbar.

## Akzeptanzkriterien

- Bedienung mit Maus und Tastatur auf dem Desktop
- Bedienung per Touch auf dem Handy
- Darstellung passt sich der Bildschirmgröße an
- Aufbau auf Desktop und Handy: [REQ-0026](req-0026-aufbau-der-spieloberflaeche.md)
- Unter 768 px Breite gilt der Handy-Aufbau, darüber der Desktop-Aufbau; das Handy im Querformat hat keinen eigenen Aufbau
- Ein Knopf schaltet zwischen beiden um; die Wahl wird je Gerät gespeichert, und beim Zurückschalten auf den zur Breite passenden Aufbau gilt wieder die Breite ([OPL-0084](../../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md))
- Unterstützt werden aktuelle Versionen von Chrome, Edge, Firefox und Safari (auch iOS)

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0003 Offline-Fähigkeit](req-0003-offline-faehigkeit.md) Installation als eigene App
- [OPL-0027](../../ingest/3_processed/opl/opl-0027-zielgeraete-und-browser.md) Zielgeräte, Bildschirmformate und Browser
- [OPL-0084](../../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md) Umschalten zwischen Desktop- und Handy-Aufbau

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- [GUI-Prototyp](../articles/gui-prototyp.md)
- [Handy-Prototyp](../articles/handy-prototyp.md)
