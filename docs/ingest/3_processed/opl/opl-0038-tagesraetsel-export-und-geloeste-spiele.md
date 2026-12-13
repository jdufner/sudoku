---
id: OPL-0038
titel: Tagesrätsel auf dem Desktop, Export und gelöste Spiele
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0008-import-export.md, ../../../wiki/requirements/req-0007-bisherige-spiele.md]
erstellt: 2026-12-13
geklaert: 2026-12-13
---

# OPL-0038: Tagesrätsel auf dem Desktop, Export und gelöste Spiele

## Frage

1. Wo wählt der Spieler auf dem Desktop ein Tagesrätsel aus?
2. Enthält der Export die vom Spieler gesetzten Ziffern?
3. Kann ein gelöstes Spiel nach „Ansehen“ noch geändert werden?

## Kontext

[REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md) nennt den Bereich Tagesrätsel nur für das Handy. [REQ-0008](../../../wiki/requirements/req-0008-import-export.md) sagt nicht, ob der Export das Rätsel oder den aktuellen Stand meint; der GUI-Prototyp exportierte den aktuellen Stand. [REQ-0007](../../../wiki/requirements/req-0007-bisherige-spiele.md) bietet für gelöste Spiele „Ansehen“ an, ohne das Ändern zu regeln.

Herkunft: Umsetzung von Timer und „Spiele“ im `solver` (2026-12-13).

## Optionen

1. Tagesrätsel: eigener Bereich in der Seitenleiste, oder Auswahl nur auf dem Handy
2. Export: nur die Vorgaben, oder der aktuelle Stand mit den gesetzten Ziffern
3. Gelöste Spiele: änderbar, oder gesperrt

**Empfehlung:** Jeweils die erste Möglichkeit. Ohne den Bereich wäre auf dem Desktop kein Rätsel wählbar; gesetzte Ziffern würden beim Import zu Vorgaben; eine Sperre bräuchte zusätzlich einen Weg, das Rätsel neu zu beginnen.

## Entscheidung

Jeweils die erste Möglichkeit. Die Seitenleiste auf dem Desktop enthält zusätzlich den Bereich Tagesrätsel. Der Export gibt nur die Vorgaben aus. Ein gelöstes Spiel bleibt änderbar; nach einer Änderung, durch die es nicht mehr gelöst ist, gilt es wieder als begonnen.
