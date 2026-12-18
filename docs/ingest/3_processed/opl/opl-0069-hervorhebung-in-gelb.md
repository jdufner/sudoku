---
id: OPL-0069
titel: Hervorhebung in Gelb
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0009-gleiche-ziffern-hervorheben.md, ../../../wiki/requirements/req-0021-auswahl-hervorheben.md, ../../../wiki/requirements/req-0012-zellen-einfaerben.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0069: Hervorhebung in Gelb

## Frage

1. Welche Hervorhebungen werden gelb statt blau?
2. Wie unterscheiden sie sich von der gelben Zellfarbe 1?

## Kontext

Blau sind heute Zeile, Spalte und Block der Auswahl (`--haus`, `#e3eaf6`), gleiche Ziffern (`--gleich`, `#c7d2fe`), der Rahmen der gewählten Zelle (`--auswahl`, `#2563eb`) und die vom Spieler gesetzten Ziffern. Beim Einfärben ([REQ-0012](../../../wiki/requirements/req-0012-zellen-einfaerben.md)) ist Farbe 1 schon hellgelb (`#fde68a`).

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

Zu Frage 1:

- a) Zeile, Spalte und Block sehr hell, gleiche Ziffern kräftiger gelb; Rahmen und gesetzte Ziffern bleiben blau.
- b) Wie a), dazu der Rahmen.

Zu Frage 2:

- a) Zellfarbe 1 bleibt; die Hervorhebung erhält ein blasseres Zitronengelb.
- b) Zellfarbe 1 wird durch eine andere Farbe ersetzt.

**Empfehlung:** 1a und 2a. Der blaue Rahmen hebt sich von Gelb gut ab, und bereits eingefärbte Spiele behalten ihre Farben.

## Entscheidung

1a und 2a:

- Zeile, Spalte und Block der Auswahl sehr hellgelb (`#fffcd1`), gleiche Ziffern zitronengelb (`#fff34d`), auch in den Kandidaten
- Rahmen der gewählten Zelle und gesetzte Ziffern bleiben blau
- Zellfarbe 1 bleibt `#fde68a`; sie wirkt daneben orange
- Nach dem ersten Test auf Wunsch des Menschen aufgehellt (vorher `#fdfacd` und `#f5f06a`)
