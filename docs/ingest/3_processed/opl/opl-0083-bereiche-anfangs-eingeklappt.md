---
id: OPL-0083
titel: Bereiche anfangs eingeklappt
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0083: Bereiche anfangs eingeklappt

## Frage

1. Was gilt auf Geräten, auf denen schon ein Zustand der Bereiche gespeichert ist?
2. Soll auch der Bereich „Lösungsstrategien“ offen bleiben, wenn der Spieler ihn geöffnet hat?
3. Sollen die Bereiche auch auf dem Handy einklappbar sein?

## Kontext

Wunsch des Menschen (2026-12-19): Alle ein- und ausklappbaren Bereiche sollen anfangs eingeklappt sein. Klappt der Spieler einen auf, soll das gespeichert werden, damit der Zustand beim nächsten Mal derselbe ist.

Heute ist anfangs nur „Zurücksetzen“ zu, dazu „Lösungsstrategien“. Der Zustand der übrigen Bereiche wird schon gespeichert, und zwar als Liste der zugeklappten. Sie steht auf jedem Gerät, auf dem je eine Einstellung geändert wurde; neue Vorgaben wirken dort deshalb nicht von selbst.

„Lösungsstrategien“ ist nach jedem Laden zu, damit der Bereich nichts ungefragt über den Lösungsweg verrät ([OPL-0071](opl-0071-anzeige-der-noetigen-loesungsstrategien.md)).

Auf dem Handy verteilen sich die Bereiche auf die Reiter Hilfe, Ansicht und Spiele; dort sind die Titel nur Überschriften, einklappbar ist allein „Lösungsstrategien“.

## Optionen

Zu Frage 1:

- a) Einmalig alle Bereiche zuklappen; ab dann gilt, was der Spieler aufklappt.
- b) Den gespeicherten Zustand behalten; die neue Vorgabe gilt nur für neue Geräte.

Zu Frage 2:

- a) Ja, wie alle anderen Bereiche.
- b) Nein, der Bereich bleibt nach jedem Laden zu wie in OPL-0071.

Zu Frage 3:

- a) Nein, auf dem Handy bleiben die Bereiche offen wie bisher.
- b) Ja, auch dort einklappbar und anfangs zu, mit demselben gespeicherten Zustand.

**Empfehlung:** 1a, 2a und 3a. Mit 1b änderte sich auf den vorhandenen Geräten nichts. 2a folgt dem Wunsch; wer den Bereich offen lässt, sieht die Strategien dann allerdings bei jedem neuen Rätsel sofort. Für 3a spricht, dass die Reiter auf dem Handy schon für Übersicht sorgen; mit 3b bräuchten „Tipp anzeigen“ und die Liste der Tagesrätsel einen zusätzlichen Tipp.

## Entscheidung

1a, 2a und 3b:

- Alle Bereiche sind anfangs zu, auch einmalig auf Geräten mit gespeichertem Zustand. Gespeichert werden jetzt die aufgeklappten Bereiche.
- Das gilt auch für „Lösungsstrategien“; damit ist [OPL-0071](opl-0071-anzeige-der-noetigen-loesungsstrategien.md) in diesem Punkt geändert.
- Auf dem Handy sind die Bereiche ebenso einklappbar, mit demselben gespeicherten Zustand, auch „Eingabe“ (Eingabereihenfolge) unter „Ansicht“. Weil der Titel dort jetzt klappt, öffnet wie auf dem Desktop der Knopf unter der Liste die Detailansicht; das ändert [OPL-0042](opl-0042-detailansicht-auf-dem-desktop.md).
