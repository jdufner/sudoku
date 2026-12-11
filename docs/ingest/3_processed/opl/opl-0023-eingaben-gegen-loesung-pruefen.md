---
id: OPL-0023
titel: Prüfung von Eingaben gegen die Lösung
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0014-schrittweise-hilfe.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0023: Prüfung von Eingaben gegen die Lösung

## Frage

Zeigt das Spiel nur Regelkonflikte an oder prüft es gesetzte Ziffern auch gegen die Lösung?

## Kontext

[REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md) verlangt, Konflikte rot anzuzeigen; der Prototyp prüft nur die Regeln (gleiche Ziffer im selben Haus). Eine regelkonforme, aber falsche Ziffer fällt so erst spät auf.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Nur Regelkonflikte anzeigen; Abweichungen von der Lösung meldet nur die Lösungshilfe (OPL-0018).
2. Zusätzlich eine schaltbare Option „Fehler sofort anzeigen“ gegen die Lösung, standardmäßig aus.
3. Immer gegen die Lösung prüfen.

**Empfehlung:** Option 1. Sie entspricht dem Prototyp; Option 2 lässt sich später ergänzen.

## Entscheidung

Option 1. Nur Regelkonflikte; Abweichungen von der Lösung meldet die Lösungshilfe.
