---
id: OPL-0026
titel: Umfang der Tastenkürzel
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0022-eingabereihenfolge-waehlen.md, ../../../wiki/requirements/req-0023-mehrere-zellen-markieren.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0026: Umfang der Tastenkürzel

## Frage

Welche Tastenkürzel gehören zum Umfang des `solver`?

## Kontext

Festgelegt sind Pfeiltasten, 1–9, Umschalt+Ziffer für Kandidaten, Entf, Strg+Z ([REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md)), Leertaste und Enter ([REQ-0022](../../../wiki/requirements/req-0022-eingabereihenfolge-waehlen.md)), Strg+Klick und Umschalt+Pfeil ([REQ-0023](../../../wiki/requirements/req-0023-mehrere-zellen-markieren.md)). Der GUI-Prototyp hat zusätzlich: Rücktaste und 0 (wie Entf), Esc (Hinweis und Wahl verwerfen), W/N/F/M (Modus Ziffer, Kandidat, Farbe, Mittig), A (Kandidaten ermitteln), D (Darstellung umschalten), H (Nächster Schritt).

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Alle Kürzel des Prototyps übernehmen.
2. Nur die festgelegten Kürzel; weitere später.

**Empfehlung:** Option 1. Im Prototyp erprobt und ohne Mehraufwand im Ablauf.

## Entscheidung

Option 1. Alle Kürzel des Prototyps werden übernommen.
