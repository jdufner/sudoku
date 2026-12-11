---
id: OPL-0025
titel: Anzahl der Farben zum Einfärben
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0012-zellen-einfaerben.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0025: Anzahl der Farben zum Einfärben

## Frage

Wie viele Farben stehen zum Einfärben von Zellen zur Verfügung?

## Kontext

[REQ-0012](../../../wiki/requirements/req-0012-zellen-einfaerben.md) begrenzt auf zwei Farben je Zelle, nennt aber keine Anzahl. Der GUI-Prototyp bietet 6 Farben (Gelb, Grün, Blau, Rosa, Orange, Violett) im 3x3-Ziffernblock ([REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md)).

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. 6 Farben wie im Prototyp.
2. 9 Farben, je eine pro Feld des Ziffernblocks und Taste 1–9.

**Empfehlung:** Option 1. Im Prototyp erprobt; sechs helle Farben bleiben gut unterscheidbar, auch hinter Ziffern und Kandidaten.

## Entscheidung

Option 2. 9 Farben, je eine pro Feld des Ziffernblocks und Taste 1–9 (abweichend von den 6 Farben des Prototyps).
