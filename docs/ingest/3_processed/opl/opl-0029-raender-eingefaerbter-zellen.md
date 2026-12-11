---
id: OPL-0029
titel: Ränder eingefärbter Zellen
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0012-zellen-einfaerben.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0029: Ränder eingefärbter Zellen

## Frage

Bleiben die Ränder zwischen den Zellen sichtbar, wenn Zellen mit einer Farbe gefüllt werden?

## Kontext

[REQ-0012](../../../wiki/requirements/req-0012-zellen-einfaerben.md) legt fest, dass Zellen eingefärbt werden können, sagt aber nichts über die Ränder. Grenzen mehrere eingefärbte Zellen aneinander, verschwimmen sie zu einer Fläche, wenn die Farbe die Ränder überdeckt.

Herkunft: Rückmeldung des Menschen zum Prototyp (2026-12-11).

## Optionen

1. Die Ränder zwischen den Zellen bleiben sichtbar.
2. Die Farbe füllt die Zelle randlos.

**Empfehlung:** Option 1. Benachbarte eingefärbte Zellen bleiben als einzelne Zellen erkennbar.

## Entscheidung

Option 1. Die Ränder zwischen den Zellen bleiben auch bei eingefärbten Zellen sichtbar.
