---
id: OPL-0010
titel: Löschen, Rückgängig und Zurücksetzen
status: geklaert
quelle: gui-prototyp.html
betrifft: [../../../wiki/requirements/req-0024-zuruecksetzen.md, ../../../wiki/requirements/req-0025-zellen-leeren.md, ../../../wiki/requirements/req-0005-rueckgaengig.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0010: Löschen, Rückgängig und Zurücksetzen

## Frage

Was unterscheidet Löschen von Rückgängig, und welche Funktionen zum Zurücksetzen gibt es?

## Kontext

Der Spieler fragte nach dem Unterschied zwischen Rückgängig und Löschen und forderte zwei Reset-Funktionen. Quelle: [gui-prototyp.html](../../3_processed/gui-prototyp.html).

## Optionen

1. Rückgängig nimmt den letzten Zug zurück; Löschen leert die markierten Zellen; zwei Reset-Funktionen, beide rückgängig machbar

**Empfehlung:** Option 1.

## Entscheidung

Option 1. Reset 1 löscht alle Kandidaten, Reset 2 alle Kandidaten und alle selbst gesetzten Ziffern. Vorgegebene Ziffern bleiben. Beide sind ein Schritt für „Rückgängig“, daher ohne Sicherheitsabfrage. Farben bleiben dabei erhalten; für sie gibt es eine dritte Funktion (OPL-0013).
