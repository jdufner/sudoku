---
id: OPL-0031
titel: Ziffernblock bei Eingabe „Zelle → Ziffer“
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0022-eingabereihenfolge-waehlen.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0031: Ziffernblock bei Eingabe „Zelle → Ziffer“

## Frage

Wie zeigt der Ziffernblock bei der Eingabereihenfolge „Zelle → Ziffer“ die gewählte Ziffer an?

## Kontext

Im Prototyp bleibt die zuletzt gewählte Ziffer im Ziffernblock eingeschaltet (blau), auch bei „Zelle → Ziffer“. Dort ist die Ziffer aber keine bleibende Wahl, sie wird sofort in die markierten Zellen gesetzt. Nur bei „Ziffer → Zelle“ bleibt die Wahl aktiv ([REQ-0022](../../../wiki/requirements/req-0022-eingabereihenfolge-waehlen.md)).

Herkunft: Rückmeldung des Menschen zum Prototyp (2026-12-11).

## Optionen

1. Die Ziffer bleibt eingeschaltet wie im Prototyp.
2. Die Ziffer wird beim Drücken kurz blau und kehrt danach in den Normalzustand zurück.

**Empfehlung:** Option 2. Der Ziffernblock zeigt dann nur bei „Ziffer → Zelle“ eine bleibende Wahl an.

## Entscheidung

Option 2. Bei „Zelle → Ziffer“ wird die gedrückte Ziffer im Ziffernblock kurz blau und danach wieder normal, egal ob sie angetippt oder über die Tastatur gewählt wird.
