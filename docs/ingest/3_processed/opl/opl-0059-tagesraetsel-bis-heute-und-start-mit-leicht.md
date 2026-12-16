---
id: OPL-0059
titel: Tagesrätsel bis heute und Start mit leicht
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md]
erstellt: 2026-12-16
geklaert: 2026-12-16
---

# OPL-0059: Tagesrätsel bis heute und Start mit leicht

## Frage

Welches Rätsel öffnet die App beim Start, seit es je Tag drei Grade gibt? Und sollen künftige Tage in der Detailansicht stehen?

## Kontext

Der Mensch verlangt: Keine Tagesrätsel der Zukunft anzeigen, nur die von heute und davor, und immer das leichte Rätsel anzeigen. Bisher zeigte die Detailansicht alle Tage des Monats, und beim Start öffnete sich nach [OPL-0043](opl-0043-esc-start-und-zwischenablage.md) das zuletzt begonnene Spiel, sonst das neueste ungelöste Tagesrätsel bis heute in jedem Grad. Waren die leichten gelöst, öffnete die App also von sich aus ein schwieriges.

Herkunft: Anweisung des Menschen nach der ersten Erzeugung der Monatsdateien mit drei Graden (2026-12-16).

## Optionen

1. Ein begonnenes Spiel geht vor; sonst das neueste ungelöste leichte Tagesrätsel bis heute; sind alle gelöst, das neueste leichte bis heute.
2. Immer das leichte Rätsel von heute, auch wenn ein anderes begonnen oder es schon gelöst ist.
3. Ein begonnenes Spiel geht vor; sonst immer das leichte Rätsel von heute.

**Empfehlung:** Option 1. Ein begonnenes Spiel geht nicht verloren, und schwierige und teuflische Rätsel wählt der Spieler selbst.

## Entscheidung

Option 1, ändert die Startregel aus OPL-0043. Gibt es kein leichtes Tagesrätsel bis heute, öffnet sich wie bisher das zuletzt gespielte Spiel. Die Detailansicht der Tagesrätsel zeigt nur noch Tage bis heute, wie schon die Liste.
