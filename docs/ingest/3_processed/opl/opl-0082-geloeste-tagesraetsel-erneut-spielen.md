---
id: OPL-0082
titel: Gelöste Tagesrätsel erneut spielen
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0007-bisherige-spiele.md, ../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0082: Gelöste Tagesrätsel erneut spielen

## Frage

1. Soll ein gelöstes Rätsel noch geändert werden können?
2. Was geschieht mit dem ersten Ergebnis, wenn der Spieler das Rätsel noch einmal spielt?
3. Was gilt, wenn eine Monatsdatei nachträglich ein Rätsel ersetzt, das schon gelöst ist?

## Kontext

Frage des Menschen: Kann es passieren, dass ein Tagesrätsel, obwohl schon gelöst, noch einmal gespielt wird? Ja:

- **Durch eine Änderung:** Ein gelöstes Spiel öffnet sich gelöst, bleibt aber änderbar ([OPL-0038](opl-0038-tagesraetsel-export-und-geloeste-spiele.md)). Wird eine Ziffer gelöscht, der letzte Zug rückgängig gemacht oder das Spielfeld zurückgesetzt, gilt es wieder als begonnen. Das geht auch aus Versehen. Der Status „gelöst“ ist dann weg, und die Zeit läuft ab der alten Zeit weiter.
- **Auf einem anderen Gerät oder in einem anderen Browser:** Spielstände liegen nur im jeweiligen Browser. Dort ist das Rätsel offen, ebenso nach dem Löschen der Browserdaten.
- **Nach dem Ersetzen eines Rätsels:** Enthält eine neue Monatsdatei für denselben Tag und Grad ein anderes Rätsel, öffnet sich das neue leer. Die Liste zeigt trotzdem „gelöst“, weil sie nur Tag und Grad vergleicht.

Beim Start beginnt die App kein gelöstes Rätsel von selbst neu. Sind alle leichten gelöst, zeigt sie das neueste davon gelöst an ([OPL-0059](opl-0059-tagesraetsel-bis-heute-und-start-mit-leicht.md)).

Herkunft: Frage des Menschen (2026-12-19).

## Optionen

Zu Frage 1:

- a) Gelöste Rätsel sind gesperrt. Ein Knopf „Nochmal spielen“ beginnt nach einer Rückfrage mit leerem Spielfeld und Zeit 0.
- b) Wie bisher änderbar.

Zu Frage 2:

- a) Das erste Ergebnis (Dauer, Zeitpunkt, mit oder ohne Hilfe) bleibt erhalten und steht weiter in den Listen; das Rätsel zählt weiter als gelöst.
- b) Mit „Nochmal spielen“ verfällt es, und das neue Ergebnis gilt.

Zu Frage 3:

- a) Die Liste vergleicht auch das Rätsel selbst; ein ersetztes gilt als offen.
- b) Wie bisher; veröffentlichte Rätsel werden ohnehin nicht ersetzt ([OPL-0074](opl-0074-extreme-raetsel-in-der-monatsdatei.md)).

**Empfehlung:** 1a, 2a und 3b. 1a verhindert, dass ein versehentlicher Tipp das Ergebnis löscht, und lässt das bewusste Wiederholen zu. 2a braucht ein zusätzliches Feld im Spielstand, 2b wäre einfacher. Für 3 lohnt sich kein Aufwand, solange veröffentlichte Rätsel gleich bleiben. Spielstände zwischen Geräten abzugleichen bräuchte einen Server und ist hier nicht vorgesehen.

## Entscheidung

1a, 2a und 3b; ändert die Entscheidung zu gelösten Spielen aus [OPL-0038](opl-0038-tagesraetsel-export-und-geloeste-spiele.md). Das gilt für Tagesrätsel und importierte Rätsel. Gesperrt sind auch Kandidaten, Farben und „Rückgängig“. Ein erneutes Spiel steht in den Listen zusätzlich als „nochmal begonnen“; sein Ergebnis wird nach der Lösung gemeldet, ersetzt das erste aber nicht. Bei Rätseln, die vorher gelöst wurden, gelten Zeit und letzter Änderungszeitpunkt des Stands als erstes Ergebnis.
