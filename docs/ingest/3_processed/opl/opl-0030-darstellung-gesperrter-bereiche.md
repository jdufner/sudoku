---
id: OPL-0030
titel: Darstellung gesperrter Bereiche
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0010-gesperrte-bereiche-hervorheben.md, ../../../wiki/requirements/req-0012-zellen-einfaerben.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0030: Darstellung gesperrter Bereiche

## Frage

Werden gesperrte Zellen durch eine Hintergrundfarbe oder durch ein X markiert?

## Kontext

[REQ-0010](../../../wiki/requirements/req-0010-gesperrte-bereiche-hervorheben.md): Im Prototyp sind gesperrte Bereiche hellrot bzw. rosa hinterlegt. Entschieden ist bereits (2026-12-11): Die Farbe ist einstellbar und standardmäßig etwas heller als die Farben zum Einfärben von Zellen ([REQ-0012](../../../wiki/requirements/req-0012-zellen-einfaerben.md)). Als Idee kam auf, gesperrte Zellen stattdessen mit einem X zu markieren.

Eine Hintergrundfarbe konkurriert mit den Farben, die der Spieler selbst vergibt (bis zu 2 je Zelle), mit der Hervorhebung von Zeile, Spalte und Block sowie mit dem hellgrauen Hintergrund jedes zweiten Blocks: Ist eine Zelle eingefärbt und gesperrt, verdeckt eine Markierung die andere. Ein X liegt über dem Inhalt und ist auf jedem Hintergrund erkennbar, überlagert aber Ziffern und Kandidaten und macht das Spielfeld unruhiger.

Herkunft: Rückmeldung des Menschen zum Prototyp (2026-12-11).

## Optionen

1. Hintergrundfarbe, einstellbar, heller als die Farben zum Einfärben.
2. Dünnes, helles X über leeren Zellen. Zellen mit Ziffer brauchen keine Markierung, weil dort ohnehin keine Ziffer mehr gesetzt werden kann.
3. Beides, wählbar unter Darstellung.

**Empfehlung:** Option 2 testen. Ein X hat keinen Konflikt mit den Farben des Spielers. Da es nur auf leeren Zellen liegt, verdeckt es keine Ziffern. Trägt die Zelle Kandidaten, muss das X dezent genug bleiben, dass sie lesbar sind. Hält das im Test nicht, bleibt es bei Option 1.

## Entscheidung

Option 2. Gesperrte Zellen werden durch ein dünnes, helles X markiert, nur in leeren Zellen. Kandidaten unter dem X bleiben lesbar. Die zuvor beschlossene einstellbare Hintergrundfarbe entfällt.
