---
id: OPL-0087
titel: Verweis auf die Strategie in allen Stufen der Hilfe
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md, ../../../wiki/requirements/req-0014-schrittweise-hilfe.md]
erstellt: 2026-12-22
geklaert: 2026-12-22
---

# OPL-0087: Verweis auf die Strategie in allen Stufen der Hilfe

## Frage

In welcher Form soll der Verweis auf die Erklärungsseite in den späteren Stufen erscheinen?

## Kontext

Wunsch des Menschen (2026-12-22): Bei den Tipps wird nur am Anfang ein Verweis auf die Seite der Lösungsstrategie angezeigt; er soll auch später noch angezeigt werden.

Heute ist nur in der ersten Stufe („Strategie: X-Wing“) der Name ein Verweis ([REQ-0030](../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)). In den Stufen „Ort“, „Muster“ und „Fertig“ beginnt der Text ebenfalls mit dem Namen, zum Beispiel „X-Wing: …“, jedoch ohne Verweis. Die Meldungen „falsche Ziffer“ und „keine Strategie“ nennen keine Strategie.

## Optionen

- a) Der Name am Anfang des Hilfetexts ist in jeder Stufe ein Verweis, auch nach „Ziffer setzen“ oder „Kandidaten entfernen“.
- b) Ab der zweiten Stufe steht am Ende des Texts ein eigener Verweis „Erklärung“.

**Empfehlung:** a), weil es wie in der ersten Stufe aussieht und keinen Platz kostet.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-22): a). Der Name am Anfang des Hilfetexts ist in jeder Stufe ein Verweis auf die Erklärungsseite, auch nach „Ziffer setzen“ oder „Kandidaten entfernen“. Das ändert die Entscheidung aus [OPL-0061](opl-0061-link-nur-auf-dem-namen-der-strategie.md), nach der die späteren Stufen keinen Verweis zeigten.
