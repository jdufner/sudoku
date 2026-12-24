---
id: REQ-0027
titel: Tagesrätsel auswählen
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [handy-prototyp]
aktualisiert: 2026-12-24
---

# REQ-0027: Tagesrätsel auswählen

Der Spieler wählt die Rätsel aus dem monatlichen Release nach Tag und Schwierigkeitsgrad aus.

## Akzeptanzkriterien

- Die Liste der Tagesrätsel zeigt höchstens 5 Tage mit der Anzahl gelöster Rätsel je Tag
- Die Detailansicht zeigt alle Tage des Monats bis heute, künftige Tage weder dort noch in der Liste ([OPL-0059](../../ingest/3_processed/opl/opl-0059-tagesraetsel-bis-heute-und-start-mit-leicht.md)); sie öffnet sich über „Alle … anzeigen ›“ unter der Liste ([OPL-0083](../../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md))
- Die Detailansicht zeigt je Tag und Schwierigkeitsgrad den Status: gelöst mit Tag der Lösung und Dauer, z. B. „gelöst am 19.12. in 12:34 min“, begonnen mit bisheriger Dauer oder offen ([OPL-0081](../../ingest/3_processed/opl/opl-0081-dauer-bei-geloesten-tagesraetseln.md)); bei mehreren Lösungen die beste ([OPL-0092](../../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md))
- Ein Tipp auf einen Schwierigkeitsgrad startet bzw. öffnet das Rätsel
- „‹ Kurze Liste“ unter der Liste, auf dem Handy auch „‹ Titel“, führt zurück zur Liste
- Beim Start öffnet sich das zuletzt gespielte begonnene Spiel, sonst das neueste ungelöste leichte Tagesrätsel bis heute, sonst das neueste leichte bis heute, sonst das zuletzt gespielte Spiel; mittlere, schwierige und extreme Rätsel öffnet nur der Spieler ([OPL-0059](../../ingest/3_processed/opl/opl-0059-tagesraetsel-bis-heute-und-start-mit-leicht.md))
- Fehlen die Rätsel des aktuellen Monats, gelten die letzten vorhandenen der 11 Monate davor
- Werden keine Rätsel gefunden und ist kein Spiel geöffnet, verweist eine Meldung unter dem Spielfeld auf den Import ([REQ-0008](req-0008-import-export.md))

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0020 Monatliches Release mit Tagesrätseln](req-0020-monatliches-release.md)
- [REQ-0007 Bisherige Spiele](req-0007-bisherige-spiele.md)
- [Schwierigkeitsgrade](../articles/schwierigkeitsgrade.md)
- [OPL-0015](../../ingest/3_processed/opl/opl-0015-listen-unter-spiele.md) Listen unter Spiele
- [OPL-0042](../../ingest/3_processed/opl/opl-0042-detailansicht-auf-dem-desktop.md) Detailansicht auf dem Desktop
- [OPL-0043](../../ingest/3_processed/opl/opl-0043-esc-start-und-zwischenablage.md) Esc, Rätsel beim Start und Zwischenablage
- [OPL-0059](../../ingest/3_processed/opl/opl-0059-tagesraetsel-bis-heute-und-start-mit-leicht.md) Tagesrätsel bis heute und Start mit leicht (ändert OPL-0043)
- [OPL-0052](../../ingest/3_processed/opl/opl-0052-verhalten-ohne-anforderung.md) Verhalten des solver ohne Anforderung
- [OPL-0081](../../ingest/3_processed/opl/opl-0081-dauer-bei-geloesten-tagesraetseln.md) Dauer bei gelösten Tagesrätseln
- [OPL-0092](../../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md) Beste Zeit bei wiederholt gelösten Rätseln
- [OPL-0082](../../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md) Gelöste Tagesrätsel erneut spielen

## Quellen

- [Handy-Prototyp](../articles/handy-prototyp.md)
