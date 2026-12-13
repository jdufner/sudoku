---
id: OPL-0036
titel: Wirkung gesetzter Ziffern
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0011-kandidaten-anzeigen.md, ../../../wiki/requirements/req-0022-eingabereihenfolge-waehlen.md]
erstellt: 2026-12-13
geklaert: 2026-12-13
---

# OPL-0036: Wirkung gesetzter Ziffern

## Frage

Was geschieht mit den Kandidaten, wenn eine Ziffer gesetzt wird, und was bewirkt die erneute Eingabe derselben Ziffer?

## Kontext

Der GUI-Prototyp entfernt eine gesetzte Ziffer aus den Kandidaten aller Zellen im selben Haus und löscht die Ziffer bei erneuter Eingabe. Die Anforderungen nannten das nicht ausdrücklich; für mehrere markierte Zellen regelt [REQ-0023](../../../wiki/requirements/req-0023-mehrere-zellen-markieren.md) das Entfernen.

Herkunft: Umsetzung von Kandidaten und Eingabemodi im `solver` (2026-12-13).

## Optionen

1. Verhalten des Prototyps übernehmen
2. Kandidaten bleiben stehen, Ziffern werden nur über „Löschen“ entfernt

**Empfehlung:** Option 1. Im Prototyp erprobt, und die Kandidaten bleiben ohne Handarbeit aktuell.

## Entscheidung

Option 1. Eine gesetzte Ziffer entfernt alle Kandidaten ihrer Zelle und sich selbst aus den Kandidaten aller Zellen im selben Haus (Raster bzw. rechts oben und mittig). Wird dieselbe Ziffer erneut eingegeben, wird sie entfernt. Beides ist jeweils ein Schritt für „Rückgängig“.
