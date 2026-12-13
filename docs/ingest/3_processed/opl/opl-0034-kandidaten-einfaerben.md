---
id: OPL-0034
titel: Kandidaten einfärben
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0029-kandidaten-einfaerben.md, ../../../wiki/requirements/req-0024-zuruecksetzen.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-13
geklaert: 2026-12-13
---

# OPL-0034: Kandidaten einfärben

## Frage

Wie färbt der Spieler einen einzelnen Kandidaten ein, und wie viele Farben kann ein Kandidat haben?

## Kontext

Neue Anforderung des Menschen (2026-12-13): „Kandidaten sollen auch eingefärbt werden können.“ Bisher lassen sich nur ganze Zellen einfärben, mit höchstens 2 Farben ([REQ-0012](../../../wiki/requirements/req-0012-zellen-einfaerben.md)). Im 3x3-Raster ist ein Kandidat auf dem Handy nur rund 13 px groß.

## Optionen

Bedienung:

1. Eigener Modus „Kandidatenfarbe“: Zellen markieren, Kandidat wählen, dann Farbe wählen
2. Im Modus Farbe den Kandidaten in der Zelle direkt antippen
3. Beides

Anzahl der Farben:

1. Eine Farbe je Kandidat
2. Bis zu 2 Farben wie bei Zellen

**Empfehlung:** Jeweils Option 1. Der Ablauf funktioniert mit Maus, Touch und Tastatur in jeder Darstellung, und eine einzelne Farbe bleibt auf der kleinen Fläche erkennbar.

## Entscheidung

Jeweils Option 1. Eigener Modus „Kandidatenfarbe“ und genau eine Farbe je Kandidat; eine neue Farbe ersetzt die alte, dieselbe Farbe erneut gewählt entfernt sie.
