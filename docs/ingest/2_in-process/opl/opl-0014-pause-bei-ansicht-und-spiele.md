---
id: OPL-0014
titel: Pause bei Ansicht und Spiele
status: geklaert
quelle: handy-prototyp.html
betrifft: [../../../wiki/requirements/req-0004-timer.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0014: Pause bei Ansicht und Spiele

## Frage

Was passiert mit Spielfeld und Timer, wenn auf dem Handy die Reiter „Ansicht“ oder „Spiele“ gewählt werden?

## Kontext

In H3 bleibt das Spielfeld immer sichtbar; für Einstellungen und Listen ist darunter wenig Platz. Quelle: [handy-prototyp.html](../../3_processed/handy-prototyp.html), Variante H3.

## Optionen

1. Spielfeld bleibt sichtbar, Timer läuft weiter
2. Spielfeld ausblenden und Timer pausieren

**Empfehlung:** Option 2.

## Entscheidung

Option 2. Bei „Ansicht“ und „Spiele“ ist das Spielfeld ausgeblendet und der Timer pausiert (Anzeige mit ⏸). Bei „Eingabe“ und „Hilfe“ erscheint das Spielfeld wieder und der Timer läuft nahtlos weiter. Wird aus „Spiele“ ein Rätsel gestartet, wechselt die Ansicht zu „Eingabe“.
