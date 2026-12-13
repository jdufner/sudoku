---
id: OPL-0037
titel: Kandidaten ermitteln und dritte Farbe
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0013-kandidaten-automatisch-ermitteln.md, ../../../wiki/requirements/req-0012-zellen-einfaerben.md]
erstellt: 2026-12-13
geklaert: 2026-12-13
---

# OPL-0037: Kandidaten ermitteln und dritte Farbe

## Frage

Was geschieht beim automatischen Ermitteln mit bereits notierten Kandidaten, und was bewirkt eine dritte Farbe in einer Zelle mit zwei Farben?

## Kontext

Der GUI-Prototyp ersetzt beim Ermitteln die Kandidaten im Raster bzw. rechts oben und lässt die mittigen stehen. Eine dritte Farbe verdrängt dort die älteste. Die Anforderungen nannten beides nicht.

Herkunft: Umsetzung von Ermitteln und Einfärben im `solver` (2026-12-13).

## Optionen

1. Verhalten des Prototyps übernehmen
2. Ermitteln ergänzt nur fehlende Kandidaten; eine dritte Farbe wird abgelehnt

**Empfehlung:** Option 1. Im Prototyp erprobt; nach dem Ermitteln stimmen die Kandidaten sicher mit den Regeln überein, und keine Eingabe bleibt wirkungslos.

## Entscheidung

Option 1. Das Ermitteln ersetzt die Kandidaten im Raster bzw. rechts oben, auch von Hand entfernte; die mittigen bleiben unverändert. Eine dritte Farbe ersetzt die älteste der Zelle. Beides ist jeweils ein Schritt für „Rückgängig“.
