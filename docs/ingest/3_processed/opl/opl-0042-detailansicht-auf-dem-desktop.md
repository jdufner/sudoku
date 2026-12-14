---
id: OPL-0042
titel: Detailansicht auf dem Desktop
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0007-bisherige-spiele.md, ../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0042: Detailansicht auf dem Desktop

## Frage

Wie öffnet der Spieler auf dem Desktop die Detailansicht von „Tagesrätsel“ und „Bisherige Spiele“?

## Kontext

Nach [REQ-0007](../../../wiki/requirements/req-0007-bisherige-spiele.md) und [REQ-0027](../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md) öffnet ein Tipp auf den Titel die Detailansicht, „‹ Titel“ führt zurück. Nach [REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md) sind die Bereiche der Seitenleiste auf dem Desktop einklappbar; dort klappt der Titel den Bereich ein und aus. In der Implementierung öffnet deshalb auf dem Desktop ein Knopf unter der Liste („Alle … anzeigen ›“) die Detailansicht, „‹ Kurze Liste“ führt zurück. Auf dem Handy gilt der Titel wie gefordert.

Herkunft: Abgleich der Implementierung des `solver` mit den Anforderungen (2026-12-14).

## Optionen

1. Verhalten der Implementierung übernehmen: Knopf unter der Liste auf dem Desktop, Titel auf dem Handy.
2. Der Titel öffnet auch auf dem Desktop die Detailansicht; eingeklappt wird nur über den Pfeil daneben.

**Empfehlung:** Option 1. Alle Titel der Seitenleiste verhalten sich gleich.

## Entscheidung

Option 1. Auf dem Desktop öffnet der Knopf „Alle … anzeigen ›“ unter der Liste die Detailansicht, „‹ Kurze Liste“ führt zurück; der Titel klappt den Bereich ein und aus. Auf dem Handy öffnet der Titel die Detailansicht.
