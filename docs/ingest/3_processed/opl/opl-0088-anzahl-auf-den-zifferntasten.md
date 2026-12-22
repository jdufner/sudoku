---
id: OPL-0088
titel: Anzahl gesetzter Ziffern auf den Zifferntasten
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0028-vollstaendige-ziffern-deaktivieren.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-22
geklaert: 2026-12-22
---

# OPL-0088: Anzahl gesetzter Ziffern auf den Zifferntasten

## Frage

1. Was wird gezählt?
2. Wo steht die Anzahl auf der Taste?
3. In welchen Modi erscheint sie?
4. Ist sie ein- und ausschaltbar?

## Kontext

Wunsch des Menschen (2026-12-22): Auf den Zifferntasten soll stehen, wie oft die Ziffer schon gesetzt ist, in der Form „Anzahl/9“.

Heute ist eine Taste abgeblendet, sobald ihre Ziffer 9-mal ohne Regelkonflikt dasteht. Gezählt werden dabei Vorgaben und eigene Ziffern, ohne Abgleich mit der Lösung ([REQ-0028](../../../wiki/requirements/req-0028-vollstaendige-ziffern-deaktivieren.md)). In den Modi Farbe und Kandidatenfarbe zeigen die Tasten Farben.

## Optionen

Zu Frage 1:

- a) Alle Vorkommen auf dem Spielfeld, Vorgaben und eigene Ziffern, auch falsche, wie in REQ-0028.
- b) Nur richtige Ziffern.

Zu Frage 2:

- a) Klein unter der Ziffer, etwa „3/9“.
- b) Klein in der Ecke rechts oben.

Zu Frage 3:

- a) In den Modi Ziffer und Kandidat (auch Mittig), nicht in den Farbmodi.
- b) In allen Modi.

Zu Frage 4:

- a) Nein, immer sichtbar.
- b) Ja, im Bereich „Hervorhebung“, anfangs an.

**Empfehlung:** 1a, 2a, 3a und 4a. 1b verriete, welche Ziffern falsch sind. 2a bleibt auch auf kleinen Tasten lesbar. 3a passt zu REQ-0028, denn in den Farbmodi steht keine Ziffer auf der Taste. 4a ist am einfachsten, ein Schalter lässt sich später ergänzen.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-22): 1a, 2a, 3a und 4a. Klein unter jeder Ziffer steht, wie oft sie auf dem Spielfeld steht, Vorgaben und eigene Ziffern, auch falsche. Das gilt in den Modi Ziffer und Kandidat (auch Mittig), immer sichtbar. Für Screenreader bleibt der Name der Taste die Ziffer.
