---
id: OPL-0040
titel: Timer bei verdecktem Spiel
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0004-timer.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0040: Timer bei verdecktem Spiel

## Frage

Läuft der Timer weiter, wenn das Spiel nicht zu sehen ist, z. B. bei einem anderen Browser-Tab oder gesperrtem Handy?

## Kontext

[REQ-0004](../../../wiki/requirements/req-0004-timer.md) nennt als Pause nur die Reiter „Ansicht“ und „Spiele“ auf dem Handy. Die Implementierung hält den Timer zusätzlich an, sobald der Browser die Seite als verdeckt meldet, auf Desktop und Handy. Diese Pause wird nicht angezeigt.

Herkunft: Abgleich der Implementierung des `solver` mit den Anforderungen (2026-12-14).

## Optionen

1. Verhalten der Implementierung übernehmen: Der Timer steht, solange das Spiel verdeckt ist.
2. Der Timer läuft weiter und steht nur bei „Ansicht“ und „Spiele“.

**Empfehlung:** Option 1. Die Spielzeit misst so nur die Zeit, in der das Rätsel zu sehen ist.

## Entscheidung

Option 1. Der Timer steht, solange das Spiel verdeckt ist, auf Desktop und Handy.
