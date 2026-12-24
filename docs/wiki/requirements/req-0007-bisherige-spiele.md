---
id: REQ-0007
titel: Bisherige Spiele
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung, handy-prototyp]
aktualisiert: 2026-12-24
---

# REQ-0007: Bisherige Spiele

Der Spieler sieht eine Liste seiner bisherigen Spiele.

## Akzeptanzkriterien

- Gespielte Rätsel sind mit Status (gelöst, gelöst mit Hilfe, begonnen) einsehbar
- Die Liste zeigt höchstens 5 Einträge; die Detailansicht zeigt alle Spiele; sie öffnet sich über „Alle … anzeigen ›“ unter der Liste ([OPL-0083](../../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md))
- Die Detailansicht zeigt Datum, Schwierigkeitsgrad, Status mit Dauer wie in [REQ-0027](req-0027-tagesraetsel-auswaehlen.md), bei begonnenen Spielen den Füllgrad und bietet „Ansehen“ bzw. „Fortsetzen“
- Ein gelöstes Spiel ist gesperrt; „Nochmal spielen“ beginnt es nach einer Rückfrage mit leerem Spielfeld und Zeit 0 ([OPL-0082](../../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md))
- Das beste Ergebnis (Dauer, Tag der Lösung, mit oder ohne Hilfe) bleibt dabei erhalten; das Rätsel gilt weiter als gelöst und steht zusätzlich als „nochmal begonnen“ in der Detailansicht. Eine bessere Lösung ersetzt es: Ohne Hilfe schlägt mit Hilfe, sonst zählt die kürzere Dauer. Wie oft ein Rätsel gelöst wurde, steht nicht da ([OPL-0092](../../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md))
- Gibt es unlesbare Spielstände, nennt ein Hinweis unter der Liste ihre Anzahl

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0027 Tagesrätsel auswählen](req-0027-tagesraetsel-auswaehlen.md)
- [OPL-0015](../../ingest/3_processed/opl/opl-0015-listen-unter-spiele.md) Listen unter Spiele
- [OPL-0038](../../ingest/3_processed/opl/opl-0038-tagesraetsel-export-und-geloeste-spiele.md) Tagesrätsel auf dem Desktop, Export und gelöste Spiele
- [OPL-0042](../../ingest/3_processed/opl/opl-0042-detailansicht-auf-dem-desktop.md) Detailansicht auf dem Desktop
- [OPL-0045](../../ingest/3_processed/opl/opl-0045-version-des-spielstands.md) Version des Spielstands und unlesbare Stände
- [OPL-0051](../../ingest/3_processed/opl/opl-0051-mit-hilfe-geloest.md) Mit Hilfe gelöste Rätsel
- [OPL-0081](../../ingest/3_processed/opl/opl-0081-dauer-bei-geloesten-tagesraetseln.md) Dauer bei gelösten Tagesrätseln
- [OPL-0082](../../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md) Gelöste Tagesrätsel erneut spielen
- [OPL-0092](../../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md) Beste Zeit bei wiederholt gelösten Rätseln

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- [Handy-Prototyp](../articles/handy-prototyp.md)
