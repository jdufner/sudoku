---
id: OPL-0093
titel: Jede Lösung eines Rätsels in „Bisherige Spiele“
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0007-bisherige-spiele.md, ../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md]
erstellt: 2026-12-24
geklaert: 2026-12-24
---

# OPL-0093: Jede Lösung eines Rätsels in „Bisherige Spiele“

## Frage

1. Wie erscheinen mehrere Lösungen desselben Rätsels in „Bisherige Spiele“?
2. Wird die beste Lösung dort gekennzeichnet?

## Kontext

Klarstellung des Menschen zu [OPL-0092](opl-0092-beste-zeit-bei-wiederholten-loesungen.md) (2026-12-24): Unter „Tagesrätsel“ soll das beste Ergebnis stehen (Tag der Lösung und Dauer). Wird ein Rätsel mehrfach gelöst, soll in „Bisherige Spiele“ jede Lösung mit ihrer Zeit erscheinen.

Seit OPL-0092 hält der Spielstand im Feld `ergebnis` nur das beste Ergebnis; „Tagesrätsel“ zeigt es schon. „Bisherige Spiele“ hat heute einen Eintrag je Rätsel: die kurze Liste mit „gelöst“ bzw. „gelöst mit Hilfe“, die Detailansicht mit Tag und Dauer, bei einem neuen Versuch zusätzlich „nochmal begonnen, bisher …“. Einzelne Lösungen werden nicht gespeichert. Dafür käme eine Liste aller Lösungen (Dauer, Zeitpunkt, mit oder ohne Hilfe) in den Spielstand; das beste Ergebnis ergibt sich daraus. Schon gespeicherte Stände kennen nur ein Ergebnis, frühere Wiederholungen fehlen also.

## Optionen

Zu Frage 1:

- a) Jede Lösung ist ein eigener Eintrag, neueste zuerst, z. B. „13.12.2026 · Leicht — gelöst am 20.12. in 04:12 min“; ein laufender neuer Versuch ist ein weiterer Eintrag „begonnen“. Die kurze Liste zeigt die fünf neuesten Einträge.
- b) Ein Eintrag je Rätsel wie bisher; die Detailansicht nennt darunter alle Lösungen mit Tag und Dauer.

Zu Frage 2:

- a) Nein.
- b) Ja, die beste trägt in der Detailansicht den Zusatz „beste Zeit“.

**Empfehlung:** 1a und 2b. 1a liest „Bisherige Spiele“ als Verlauf: Jedes Spiel steht mit seiner Zeit da, so wie es der Wunsch nennt. Mit 1b bliebe die kurze Liste unverändert, die Zeiten stünden nur in der Detailansicht. 2b verbindet beide Listen: Man sieht, welche Lösung unter „Tagesrätsel“ steht.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-24): 1a und 2b. Das ändert Frage 2 aus [OPL-0092](opl-0092-beste-zeit-bei-wiederholten-loesungen.md); die Regel für die beste Lösung bleibt.

- Der Spielstand hält im Feld `loesungen` jede Lösung, älteste zuerst; das beste Ergebnis wird daraus berechnet und nicht mehr gespeichert. Ältere Stände mit `ergebnis` werden beim Laden zu einer Liste mit dieser einen Lösung.
- Eine Lösung kommt hinzu, wenn ein Stand gelöst gespeichert wird, der vorher nicht gelöst war.
- „Bisherige Spiele“ hat je Lösung und je laufendem Spiel einen Eintrag, neueste zuerst. Ein laufendes Spiel nach früheren Lösungen heißt „nochmal begonnen“.
- „Tagesrätsel“ zeigt weiter die beste Lösung, bei einem neuen Versuch zusätzlich „nochmal begonnen“.
