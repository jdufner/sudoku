---
id: REQ-0027
titel: Tagesrätsel auswählen
epic: EPIC-01
komponente: solver
status: entwurf
quellen: [handy-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0027: Tagesrätsel auswählen

Der Spieler wählt die Rätsel aus dem monatlichen Release nach Tag und Schwierigkeitsgrad aus.

## Akzeptanzkriterien

- Die Liste der Tagesrätsel zeigt höchstens 5 Tage mit der Anzahl gelöster Rätsel je Tag
- Die Detailansicht zeigt alle Tage des Monats; sie öffnet sich auf dem Handy per Tipp auf den Titel, auf dem Desktop über „Alle … anzeigen ›“ unter der Liste
- Die Detailansicht zeigt je Tag und Schwierigkeitsgrad den Status: gelöst (mit Zeit), begonnen (mit bisheriger Zeit) oder offen
- Ein Tipp auf einen Schwierigkeitsgrad startet bzw. öffnet das Rätsel
- „‹ Titel“ (Handy) bzw. „‹ Kurze Liste“ (Desktop) führt zurück zur Liste
- Beim Start öffnet sich das zuletzt gespielte begonnene Spiel, sonst das neueste ungelöste Tagesrätsel bis heute, sonst das zuletzt gespielte Spiel

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0020 Monatliches Release mit Tagesrätseln](req-0020-monatliches-release.md)
- [REQ-0007 Bisherige Spiele](req-0007-bisherige-spiele.md)
- [Schwierigkeitsgrade](../articles/schwierigkeitsgrade.md)
- [OPL-0015](../../ingest/3_processed/opl/opl-0015-listen-unter-spiele.md) Listen unter Spiele
- [OPL-0042](../../ingest/3_processed/opl/opl-0042-detailansicht-auf-dem-desktop.md) Detailansicht auf dem Desktop
- [OPL-0043](../../ingest/3_processed/opl/opl-0043-esc-start-und-zwischenablage.md) Esc, Rätsel beim Start und Zwischenablage

## Quellen

- [Handy-Prototyp](../articles/handy-prototyp.md)
