---
id: REQ-0006
titel: Spielstand speichern
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-24
---

# REQ-0006: Spielstand speichern

Der Spielstand wird gespeichert, sodass ein Rätsel später fortgesetzt werden kann.

## Akzeptanzkriterien

- Nach Schließen und erneutem Öffnen kann das Rätsel fortgesetzt werden
- Speicherung in localStorage als JSON: Einstellungen (auch aufgeklappte Bereiche, gewählter Aufbau, Größe und „Falsche Ziffern sofort zeigen“) und je Spiel Version des Formats, Rätsel, Herkunft (Tagesrätsel oder Import), Ziffern, Kandidaten, von der Lösungshilfe ausgeschlossene Kandidaten ([REQ-0014](req-0014-schrittweise-hilfe.md)), Farben (Zellen und Kandidaten), Zeit, höchste gesehene Stufe der Lösungshilfe, Status, Datum und jede Lösung (Zeit, Stufe der Hilfe, Zeitpunkt der Lösung); ältere Stände mit nur einem Ergebnis werden beim Laden übernommen ([OPL-0082](../../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md), [OPL-0093](../../ingest/3_processed/opl/opl-0093-jede-loesung-in-bisherige-spiele.md))
- Der Verlauf für „Rückgängig“ wird nicht gespeichert
- Stände ohne Version gelten als Version 1; nach einer Änderung des Formats bleiben ältere Stände lesbar
- Stände der Version 1 mit den alten Namen der Grade wandelt die App beim Start in Version 2 um ([OPL-0067](../../ingest/3_processed/opl/opl-0067-umbenennung-der-schwierigkeitsgrade.md))
- Ein unlesbarer Stand und der Stand eines ersetzten Tagesrätsels werden nicht beim Ansehen überschrieben, sondern erst mit dem ersten Zug im neuen Spiel
- Importierte Rätsel erscheinen gekennzeichnet unter „Bisherige Spiele“ ([REQ-0007](req-0007-bisherige-spiele.md))
- Kann der Browser nicht speichern, nennt das eine Meldung unter dem Spielfeld

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0029 Kandidaten einfärben](req-0029-kandidaten-einfaerben.md)
- [OPL-0021](../../ingest/3_processed/opl/opl-0021-speicherung-im-browser.md) Speicherung von Spielstand und Einstellungen
- [OPL-0045](../../ingest/3_processed/opl/opl-0045-version-des-spielstands.md) Version des Spielstands und unlesbare Stände
- [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md) Kandidaten der Lösungshilfe und Notizen des Spielers
- [OPL-0051](../../ingest/3_processed/opl/opl-0051-mit-hilfe-geloest.md) Mit Hilfe gelöste Rätsel
- [OPL-0052](../../ingest/3_processed/opl/opl-0052-verhalten-ohne-anforderung.md) Verhalten des solver ohne Anforderung
- [OPL-0083](../../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md) Bereiche anfangs eingeklappt
- [OPL-0084](../../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md) Umschalten zwischen Desktop- und Handy-Aufbau

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
