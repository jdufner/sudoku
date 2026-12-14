---
id: REQ-0008
titel: Import und Export
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# REQ-0008: Import und Export

Rätsel können in der Kurzschreibweise importiert und exportiert werden.

## Akzeptanzkriterien

- Import einer Zeichenkette mit 81 Zeichen, leere Zellen als `.` oder `0`; Enter im Textfeld startet den Import, Umschalt+Enter fügt einen Umbruch ein
- Leerzeichen und Zeilenumbrüche werden beim Import ignoriert
- Export verwendet `.` für leere Zellen und enthält nur die Vorgaben, nicht die vom Spieler gesetzten Ziffern
- Der Export zeigt das Rätsel im Textfeld und kopiert es in die Zwischenablage, auch ohne HTTPS; verweigert der Browser das, bleibt es im Textfeld markiert
- Ungültige Eingaben werden abgewiesen: falsches Format, Regelkonflikte der Vorgaben, unlösbare oder mehrdeutige Rätsel
- Die Prüfung blockiert die Oberfläche nicht dauerhaft: Nach 200.000 Suchschritten wird das Rätsel mit eigener Meldung abgewiesen
- Der [Schwierigkeitsgrad](../articles/schwierigkeitsgrade.md) wird im Hintergrund mit den implementierten Strategien bestimmt, angezeigt und gespeichert; das Spiel ist währenddessen bedienbar
- Reichen die Strategien nicht oder dauert es länger als 5 Sekunden, ist der Grad „unbekannt“; beim nächsten Öffnen des Rätsels wird er erneut bestimmt

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [Kurzschreibweise](../articles/kurzschreibweise.md)
- [OPL-0024](../../ingest/3_processed/opl/opl-0024-pruefung-beim-import.md) Prüfung beim Import
- [OPL-0038](../../ingest/3_processed/opl/opl-0038-tagesraetsel-export-und-geloeste-spiele.md) Tagesrätsel auf dem Desktop, Export und gelöste Spiele
- [OPL-0043](../../ingest/3_processed/opl/opl-0043-esc-start-und-zwischenablage.md) Esc, Rätsel beim Start und Zwischenablage
- [OPL-0044](../../ingest/3_processed/opl/opl-0044-suchgrenze-beim-import.md) Suchgrenze beim Import
- [Prüfung der Codestruktur des solver](../articles/pruefung-der-codestruktur.md)
- [OPL-0052](../../ingest/3_processed/opl/opl-0052-verhalten-ohne-anforderung.md) Verhalten des solver ohne Anforderung

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
