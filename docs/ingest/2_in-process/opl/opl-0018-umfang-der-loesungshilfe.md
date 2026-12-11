---
id: OPL-0018
titel: Umfang der schrittweisen Lösungshilfe
status: offen
quelle: "-"
betrifft: [../../../wiki/requirements/req-0014-schrittweise-hilfe.md, ../../../wiki/requirements/req-0013-kandidaten-automatisch-ermitteln.md, ../../../wiki/articles/gui-prototyp.md]
erstellt: 2026-12-11
---

# OPL-0018: Umfang der schrittweisen Lösungshilfe

## Frage

Was zeigt und tut „Nächster Schritt“, wenn eine Strategie keinen Wert setzt, sondern nur Kandidaten entfernt, und mit welchen Kandidaten rechnet die Hilfe?

## Kontext

[REQ-0014](../../../wiki/requirements/req-0014-schrittweise-hilfe.md) nennt in der Beschreibung „Eliminierung des nächsten Kandidaten“, im Akzeptanzkriterium „Setzen des nächsten Werts“. Ab Pointing Pairs entfernen die meisten Strategien nur Kandidaten, oft über mehrere Häuser (X-Wing: zwei Zeilen und zwei Spalten). Außerdem offen:

- Rechnet die Hilfe mit den Kandidaten des Spielers oder mit berechneten Kandidaten ([REQ-0013](../../../wiki/requirements/req-0013-kandidaten-automatisch-ermitteln.md))?
- Was geschieht, wenn der Spieler eine falsche Ziffer gesetzt oder einen richtigen Kandidaten entfernt hat?

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Zweistufig: Der erste Klick zeigt Strategie, beteiligte Häuser, Ziffer und hebt die Zellen hervor; der zweite wendet den Schritt an (Wert setzen oder Kandidaten entfernen). Grundlage sind die Kandidaten des Spielers; leere Zellen ohne Kandidaten werden vorher automatisch ermittelt. Weicht eine Ziffer von der Lösung ab oder fehlt ein richtiger Kandidat, meldet die Hilfe zuerst diesen Fehler.
2. Die Hilfe rechnet immer mit berechneten Kandidaten und ignoriert die Notizen des Spielers.
3. Die Hilfe zeigt nur den Hinweis und wendet nie selbst an.

**Empfehlung:** Option 1. Sie passt zum Ablauf im GUI-Prototyp und bleibt bei Fehlern des Spielers verlässlich.
