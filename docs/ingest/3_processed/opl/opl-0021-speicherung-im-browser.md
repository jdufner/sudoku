---
id: OPL-0021
titel: Speicherung von Spielstand und Einstellungen
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0006-spielstand-speichern.md, ../../../wiki/requirements/req-0007-bisherige-spiele.md, ../../../wiki/requirements/req-0004-timer.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0021: Speicherung von Spielstand und Einstellungen

## Frage

Wo und was speichert der `solver` im Browser?

## Kontext

[REQ-0006](../../../wiki/requirements/req-0006-spielstand-speichern.md) verlangt das Fortsetzen nach dem Schließen, [REQ-0004](../../../wiki/requirements/req-0004-timer.md) die Speicherung der Zeit, [REQ-0007](../../../wiki/requirements/req-0007-bisherige-spiele.md) eine Liste der bisherigen Spiele, [REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md) den Erhalt der eingeklappten Bereiche. Offen sind der Speicherort, ob der Verlauf für „Rückgängig“ einen Neustart überlebt und ob importierte Rätsel unter „Bisherige Spiele“ erscheinen. Ein Spielstand ist kompakt kodiert unter 1 KB; selbst 2000 Spiele bleiben weit unter der Grenze von localStorage (etwa 5 MB).

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. localStorage mit JSON: Einstellungen und je Spiel ein Eintrag (Rätsel, Herkunft Tagesrätsel oder Import, Ziffern, Kandidaten, Farben, Zeit, Status, Datum). Der Verlauf für „Rückgängig“ wird nicht gespeichert. Importierte Rätsel erscheinen unter „Bisherige Spiele“, als Import gekennzeichnet.
2. Wie Option 1, aber mit IndexedDB: mehr Platz, asynchron, aufwändiger.
3. Wie Option 1, zusätzlich mit gespeichertem Verlauf für „Rückgängig“.

**Empfehlung:** Option 1. Einfach und ausreichend groß; ein Wechsel zu IndexedDB bleibt möglich.

## Entscheidung

Option 1. localStorage mit JSON; Verlauf für „Rückgängig“ wird nicht gespeichert; importierte Rätsel erscheinen gekennzeichnet unter „Bisherige Spiele“.
