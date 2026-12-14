---
id: OPL-0043
titel: Esc, Rätsel beim Start und Zwischenablage
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0008-import-export.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0043: Esc, Rätsel beim Start und Zwischenablage

## Frage

1. Hebt Esc auch die Markierung mehrerer Zellen auf?
2. Welches Rätsel ist beim Start der App geöffnet?
3. Kopiert der Export das Rätsel in die Zwischenablage?

## Kontext

Die Implementierung legt drei Dinge fest, die die Anforderungen nicht regeln:

- Esc verwirft nach [REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md) Hinweis und Wahl. Die Implementierung verkleinert zusätzlich die Markierung auf die zuletzt ausgewählte Zelle.
- [REQ-0027](../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md) regelt nur die Auswahl von Hand. Die Implementierung öffnet beim Start das zuletzt gespielte begonnene Spiel, sonst das neueste ungelöste Tagesrätsel bis heute, sonst das zuletzt gespielte Spiel.
- [REQ-0008](../../../wiki/requirements/req-0008-import-export.md) nennt nur das Format des Exports. Die Implementierung zeigt das Rätsel im Textfeld und kopiert es in die Zwischenablage, wenn der Browser das erlaubt.

Herkunft: Abgleich der Implementierung des `solver` mit den Anforderungen (2026-12-14).

## Optionen

1. Esc: Markierung aufheben, oder nur Hinweis und Wahl verwerfen
2. Start: wie implementiert, oder immer das neueste Tagesrätsel
3. Export: mit Kopie in die Zwischenablage, oder nur im Textfeld

**Empfehlung:** Jeweils die erste Möglichkeit. Esc führt so immer zum Grundzustand zurück, ein begonnenes Spiel geht ohne Suche weiter, und der Export braucht keinen weiteren Handgriff.

## Entscheidung

Jeweils die erste Möglichkeit. Esc hebt auch die Markierung mehrerer Zellen auf, die zuletzt ausgewählte bleibt. Beim Start öffnet sich das zuletzt gespielte begonnene Spiel, sonst das neueste ungelöste Tagesrätsel bis heute, sonst das zuletzt gespielte Spiel. Der Export zeigt das Rätsel im Textfeld und kopiert es in die Zwischenablage, wenn der Browser das erlaubt.
