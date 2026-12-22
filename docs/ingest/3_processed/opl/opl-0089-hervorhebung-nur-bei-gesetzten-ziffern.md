---
id: OPL-0089
titel: Hervorhebung von Zeile, Spalte und Block nur bei gesetzten Ziffern
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0021-auswahl-hervorheben.md, ../../../wiki/requirements/req-0009-gleiche-ziffern-hervorheben.md]
erstellt: 2026-12-22
geklaert: 2026-12-22
---

# OPL-0089: Hervorhebung von Zeile, Spalte und Block nur bei gesetzten Ziffern

## Frage

1. Was zählt als gesetzte Ziffer?
2. Was ist hervorgehoben, bevor eine Zelle mit Ziffer gewählt wurde?
3. Bleiben auch die gleichen Ziffern und die gesperrten Bereiche stehen?

## Kontext

Wunsch des Menschen (2026-12-22): Die Hervorhebung von Zeile, Spalte und Block soll eine Unteroption erhalten. Mit ihr wird die Hervorhebung nur angepasst, wenn eine Zelle mit einer schon gesetzten Ziffer ausgewählt wird. Bei der Wahl einer leeren Zelle bleibt sie, wo sie war.

Heute folgt die Hervorhebung immer der gewählten Zelle ([REQ-0021](../../../wiki/requirements/req-0021-auswahl-hervorheben.md)). Gleiche Ziffern und gesperrte Bereiche richten sich nach der Ziffer der gewählten Zelle oder nach der aktiven Wahl bei „Ziffer → Zelle“; bei einer leeren Zelle verschwinden sie ([REQ-0009](../../../wiki/requirements/req-0009-gleiche-ziffern-hervorheben.md)). Die Unteroption stünde eingerückt unter „Zeile, Spalte und Block der Auswahl“, wie „… auch in den Kandidaten“ unter „Gleiche Ziffern“, und wäre anfangs aus. Der blaue Rahmen der gewählten Zelle wandert weiterhin mit.

## Optionen

Zu Frage 1:

- a) Vorgaben und eigene Ziffern.
- b) Nur Vorgaben.

Zu Frage 2:

- a) Nichts.
- b) Bis dahin folgt die Hervorhebung der gewählten Zelle.

Zu Frage 3:

- a) Nein, nur Zeile, Spalte und Block bleiben stehen; gleiche Ziffern und gesperrte Bereiche verhalten sich wie bisher.
- b) Ja, auch sie bleiben bei der zuletzt gewählten Ziffer; die aktive Wahl bei „Ziffer → Zelle“ geht vor.

**Empfehlung:** 1a, 2a und 3b. 1a deckt sich mit „bereits gesetzte Ziffer“. 2a ist am leichtesten zu verstehen. Mit 3b bleibt das Bild stimmig: Wer eine 5 antippt, sieht deren Haus und alle anderen 5en, auch während er danach leere Zellen bearbeitet. Mit 3a stünde das Haus der 5 da, die 5en aber verschwänden.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-22): 1a, 2a und 3b.

- Die Unteroption „… nur bei gesetzten Ziffern“ steht eingerückt unter „Zeile, Spalte und Block der Auswahl“, ist anfangs aus und nur bei eingeschalteter Hervorhebung wählbar.
- Die Hervorhebung wandert nur, wenn der Spieler eine Zelle mit Ziffer auswählt (Antippen, Ziehen, Pfeiltasten). Setzt er selbst eine Ziffer, wandert sie nicht. Nach dem Öffnen eines Rätsels ist zunächst nichts hervorgehoben.
- Gleiche Ziffern und gesperrte Bereiche richten sich nach derselben Zelle; die aktive Wahl bei „Ziffer → Zelle“ geht vor.
