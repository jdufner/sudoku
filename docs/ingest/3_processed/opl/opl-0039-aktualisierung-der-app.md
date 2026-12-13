---
id: OPL-0039
titel: Aktualisierung der installierten App
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-13
geklaert: 2026-12-13
---

# OPL-0039: Aktualisierung der installierten App

## Frage

Wann gilt eine neue Version der App, wenn der Service Worker die alte lokal vorhält?

## Kontext

Für den Offline-Betrieb startet die App aus dem lokalen Speicher ([REQ-0003](../../../wiki/requirements/req-0003-offline-faehigkeit.md)). Eine neue Version, auch mit neuen Tagesrätseln, wird im Hintergrund geladen und muss danach aktiv werden.

Herkunft: Umsetzung des Service Workers im `solver` (2026-12-13).

## Optionen

1. Beim nächsten Start: Die neue Version gilt, sobald die App ganz geschlossen und neu geöffnet wurde.
2. Mit Hinweis „Neue Version verfügbar“ und einem Knopf zum Neuladen.

**Empfehlung:** Option 1. Das laufende Spiel wird nie unterbrochen, und die Oberfläche braucht kein weiteres Element.

## Entscheidung

Option 1. Die neue Version wird still geladen und gilt beim nächsten Start.
