---
id: OPL-0092
titel: Beste Zeit bei wiederholt gelösten Rätseln
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0007-bisherige-spiele.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md]
erstellt: 2026-12-24
geklaert: 2026-12-24
---

# OPL-0092: Beste Zeit bei wiederholt gelösten Rätseln

## Frage

1. Welches Ergebnis ist das beste, wenn Lösungen mit und ohne Hilfe vorkommen?
2. Soll erkennbar sein, dass ein Rätsel mehrmals gelöst wurde?

## Kontext

Wunsch des Menschen (2026-12-24): Wird ein Rätsel wiederholt gelöst, soll im Bereich „Bisherige Spiele“ die kürzeste Dauer mit dem passenden Datum stehen.

Heute bleibt das erste Ergebnis gespeichert (Dauer, Zeitpunkt, mit oder ohne Hilfe). Ein erneutes Spiel über „Nochmal spielen“ meldet sein Ergebnis zwar, ersetzt das erste aber nicht ([OPL-0082](opl-0082-geloeste-tagesraetsel-erneut-spielen.md)). Diese Entscheidung würde geändert.

Die Detailansicht zeigt das Ergebnis als „gelöst am 3.12. in 04:12 min“ bzw. „gelöst mit Hilfe am …“, die kurze Liste nur „gelöst“ oder „gelöst mit Hilfe“. Schon gespeicherte Stände kennen nur ihr erstes Ergebnis; frühere Wiederholungen lassen sich nicht mehr nachtragen.

## Optionen

Zu Frage 1:

- a) Eine Lösung ohne Hilfe schlägt jede mit Hilfe; unter gleichen gilt die kürzere Dauer.
- b) Allein die kürzeste Dauer zählt, samt ihrem Vermerk „mit Hilfe“. Eine schnellere Lösung mit Hilfe würde dann eine langsamere ohne Hilfe verdrängen.

Zu Frage 2:

- a) Nein, es steht nur das beste Ergebnis da, in der bisherigen Form.
- b) Ja, die Detailansicht nennt zusätzlich die Anzahl, z. B. „3× gelöst, am schnellsten am 3.12. in 04:12 min“. Dafür kommt ein Zähler in den Spielstand.

**Empfehlung:** 1a und 2a. Mit 1b könnte ein Tipp ein ehrliches Ergebnis verdrängen. 2a erfüllt den Wunsch ohne zusätzliches Feld; nur der Wert im vorhandenen Feld `ergebnis` wird bei einer besseren Lösung ersetzt.

## Entscheidung

1a und 2a; ändert Frage 2 aus [OPL-0082](opl-0082-geloeste-tagesraetsel-erneut-spielen.md). Das Feld `ergebnis` im Spielstand hält jetzt das beste Ergebnis: Eine Lösung ohne Hilfe schlägt jede mit Hilfe, unter gleichen ersetzt nur eine echt kürzere Dauer das gespeicherte Ergebnis, samt ihrem Zeitpunkt. Die Listen zeigen es in der bisherigen Form. Die Rückfrage bei „Nochmal spielen“ sagt jetzt, dass das beste Ergebnis stehen bleibt.

Zu 2a hat der Mensch klargestellt, dass „Bisherige Spiele“ jede Lösung zeigen soll; geändert durch [OPL-0093](opl-0093-jede-loesung-in-bisherige-spiele.md).
