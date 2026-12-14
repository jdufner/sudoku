---
id: OPL-0052
titel: Verhalten des solver ohne Anforderung
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md, ../../../wiki/requirements/req-0008-import-export.md, ../../../wiki/requirements/req-0004-timer.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0052: Verhalten des solver ohne Anforderung

## Frage

1. Was zeigt die App, wenn die Rätsel des aktuellen Monats fehlen?
2. Welche Meldungen gibt es, wenn gar keine Rätsel gefunden werden oder der Browser nicht speichern kann?
3. Sind beim Import Leerzeichen und Zeilenumbrüche erlaubt?
4. Zählt der Timer weiter, wenn das Gerät in den Ruhezustand geht?

## Kontext

Die Implementierung legt vier Dinge fest, die die Anforderungen nicht regeln:

- [REQ-0027](../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md): Fehlt die Datei des aktuellen Monats, nimmt die App die letzte vorhandene der 11 Monate davor (`ladeMonat` in `solver/src/ui/main.ts`).
- [REQ-0027](../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md), [REQ-0006](../../../wiki/requirements/req-0006-spielstand-speichern.md): Unter dem Spielfeld steht „Es wurden keine Rätsel gefunden. Unter ‚Import / Export‘ kannst du eines importieren.“ bzw. „Der Spielstand kann in diesem Browser nicht gespeichert werden.“
- [REQ-0008](../../../wiki/requirements/req-0008-import-export.md): Der Import entfernt Leerzeichen und Zeilenumbrüche vor der Prüfung auf 81 Zeichen. Die Anforderung erlaubt mit Umschalt+Enter einen Umbruch, sagt aber nicht, dass er ignoriert wird.
- [REQ-0004](../../../wiki/requirements/req-0004-timer.md): Der Timer zählt je Takt (1 Sekunde) höchstens 2 Sekunden, damit ein Ruhezustand des Geräts nicht mitzählt.

Herkunft: Abgleich der Implementierung des `solver` mit den Anforderungen (2026-12-14).

## Optionen

1. Fehlender Monat: letzte vorhandene Datei, oder nur der aktuelle Monat
2. Meldungen: wie implementiert, oder ohne Meldung
3. Import: Leerzeichen und Umbrüche ignorieren, oder abweisen
4. Ruhezustand: nicht mitzählen, oder mitzählen

**Empfehlung:** Jeweils die erste Möglichkeit, also das bestehende Verhalten in die Anforderungen aufnehmen. So bleibt die App auch ohne neues Release spielbar, Fehler bleiben nicht unbemerkt, in Zeilen geschriebene Rätsel lassen sich einfügen, und die Spielzeit bleibt richtig.

## Entscheidung

Jeweils die erste Möglichkeit. Das bestehende Verhalten gilt und steht jetzt in den betroffenen Anforderungen.
