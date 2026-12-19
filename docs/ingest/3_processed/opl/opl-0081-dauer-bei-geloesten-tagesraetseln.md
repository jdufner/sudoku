---
id: OPL-0081
titel: Dauer bei gelösten Tagesrätseln
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0007-bisherige-spiele.md, ../../../wiki/requirements/req-0004-timer.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0081: Dauer bei gelösten Tagesrätseln

## Frage

1. Wie zeigt die Detailansicht der Tagesrätsel, wie lange ein gelöstes Rätsel gedauert hat?
2. Soll dort auch stehen, wann es gelöst wurde?
3. Wo soll die Dauer noch erscheinen?

## Kontext

Der Mensch wünscht, dass bei gelösten Tagesrätseln nicht nur steht, wann, sondern auch wie lange es gedauert hat.

Die Detailansicht zeigt heute zum Beispiel „✓ gelöst 12:34“. Das ist bereits die Dauer (12 Minuten, 34 Sekunden, [REQ-0027](../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md)), liest sich aber wie eine Uhrzeit. Der Zeitpunkt der Lösung steht nirgends. Gespeichert ist nur der Zeitpunkt der letzten Änderung; er verschiebt sich, wenn ein gelöstes Spiel noch geändert wird ([OPL-0082](opl-0082-geloeste-tagesraetsel-erneut-spielen.md)). Die kurze Liste nennt je Tag nur „2 von 3 gelöst“, und unter dem Spielfeld steht nach der Lösung nur „Gelöst!“ oder „Mit Hilfe gelöst!“.

Herkunft: Wunsch des Menschen (2026-12-19).

## Optionen

Zu Frage 1:

- a) „✓ gelöst in 12:34 min“, ab einer Stunde „in 1:02:34 h“; bei begonnenen Spielen „… begonnen, bisher 05:10 min“.
- b) „✓ gelöst · Dauer 12:34“.

Zu Frage 2:

- a) Ja, mit Datum: „✓ gelöst am 19.12. in 12:34 min“.
- b) Nein, nur die Dauer.

Zu Frage 3:

- a) Auch in der Meldung nach der Lösung („Gelöst in 12:34 min!“) und in der Detailansicht der bisherigen Spiele in derselben Schreibweise.
- b) Nur bei den Tagesrätseln.

**Empfehlung:** 1a, 2a und 3a. Mit „in … min“ ist die Dauer nicht mehr mit einer Uhrzeit zu verwechseln. Das Datum ist nützlich, weil ältere Tagesrätsel oft später gelöst werden; auf dem Handy braucht der Eintrag dafür eventuell eine zweite Zeile.

## Entscheidung

1a, 2a und 3a. Die Detailansicht zeigt zum Beispiel „✓ gelöst am 19.12. in 12:34 min“ und „… begonnen, bisher 05:10 min“; die Detailansicht der bisherigen Spiele schreibt es genauso. Die Meldung lautet „Gelöst in 12:34 min!“ oder „Mit Hilfe gelöst in 12:34 min!“.
