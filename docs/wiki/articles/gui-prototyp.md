---
titel: GUI-Prototyp
typ: quelle
tags: [gui, solver, prototyp, anforderungen]
quellen: [gui-prototyp]
aktualisiert: 2026-12-10
---

# GUI-Prototyp

Wegwerf-Prototyp der Spieloberfläche des `solver` als einzelne HTML-Datei. Er beantwortet die Frage, wie die Oberfläche aussehen soll, und enthält drei grundverschiedene Varianten, umschaltbar über `?variant=A|B|C`. Hinweise auf den nächsten Schritt kennt er nur für Naked und Hidden Single; nichts wird gespeichert.

**Rohquelle:** [gui-prototyp.html](../../ingest/3_processed/gui-prototyp.html) (im Browser öffnen). Die Entstehung ist auf dem Branch `prototype/gui-varianten` nachvollziehbar.

## Varianten

| Variante | Aufbau | Eingabe | Hinweise |
|---|---|---|---|
| A Desktop mit Seitenleiste | Spielfeld mit Koordinaten, Werkzeuge in einer Seitenleiste | Zelle zuerst | Strategie, Haus und Wert auf einmal |
| B Handy, Ziffer zuerst | Hochformat, Ziffernzeile mit Restanzahl, Reiter unten | Ziffer zuerst | Fenster von unten |
| C Fokus mit Lösungsweg | Dunkel, Monatskalender links, Zugliste rechts | Tastatur | In Stufen: Strategie, Haus, Wert |

## Entscheidungen

Gewählt wurde Variante A ([OPL-0005](../../ingest/2_in-process/opl/opl-0005-wahl-der-gui-variante.md)) mit diesen Änderungen:

- Hervorhebungen einzeln schaltbar ([OPL-0006](../../ingest/2_in-process/opl/opl-0006-hervorhebungen-schaltbar.md))
- Eingabereihenfolge „Zelle → Ziffer“ oder „Ziffer → Zelle“ einstellbar ([OPL-0007](../../ingest/2_in-process/opl/opl-0007-eingabereihenfolge.md))
- Mehrere Zellen markieren und gleichzeitig bearbeiten ([OPL-0008](../../ingest/2_in-process/opl/opl-0008-mehrfachauswahl.md))
- Eingabe unter dem Spielfeld, Kontrollknöpfe seitlich, übrige Bereiche einklappbar mit einheitlichen Überschriften ([OPL-0009](../../ingest/2_in-process/opl/opl-0009-aufbau-der-oberflaeche.md))
- Löschen leert markierte Zellen; zwei Reset-Funktionen für Kandidaten und Ziffern ([OPL-0010](../../ingest/2_in-process/opl/opl-0010-loeschen-und-zuruecksetzen.md))
- Dritte Reset-Funktion „Alle Farben löschen“; die anderen lassen Farben stehen ([OPL-0013](../../ingest/2_in-process/opl/opl-0013-farben-beim-zuruecksetzen.md)). Im Prototyp noch nicht enthalten.
- Kandidaten im 3x3-Raster oder mittig und rechts oben gleichzeitig; Raster und rechts oben sind dieselben Kandidaten ([OPL-0011](../../ingest/2_in-process/opl/opl-0011-darstellung-der-kandidaten.md))

## Geklärte Punkte

- [OPL-0012](../../ingest/2_in-process/opl/opl-0012-oberflaeche-auf-dem-handy.md) Aufbau der Oberfläche auf dem Handy: entschieden mit dem [Handy-Prototyp](handy-prototyp.md) (Variante H3)

## Abgeleitete Seiten

- Neu: [REQ-0021](../requirements/req-0021-auswahl-hervorheben.md), [REQ-0022](../requirements/req-0022-eingabereihenfolge-waehlen.md), [REQ-0023](../requirements/req-0023-mehrere-zellen-markieren.md), [REQ-0024](../requirements/req-0024-zuruecksetzen.md), [REQ-0025](../requirements/req-0025-zellen-leeren.md), [REQ-0026](../requirements/req-0026-aufbau-der-spieloberflaeche.md)
- Ergänzt: [REQ-0001](../requirements/req-0001-desktop-und-handy.md), [REQ-0005](../requirements/req-0005-rueckgaengig.md), [REQ-0009](../requirements/req-0009-gleiche-ziffern-hervorheben.md), [REQ-0010](../requirements/req-0010-gesperrte-bereiche-hervorheben.md), [REQ-0011](../requirements/req-0011-kandidaten-anzeigen.md), [Kandidat](kandidat.md), [EPIC-01](../requirements/epics/epic-01-spielen.md), [EPIC-02](../requirements/epics/epic-02-hilfsmittel.md)

## Siehe auch

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- [Handy-Prototyp](handy-prototyp.md)
- [EPIC-01 Spielen](../requirements/epics/epic-01-spielen.md)
- [EPIC-02 Hilfsmittel](../requirements/epics/epic-02-hilfsmittel.md)

## Quellen

- [gui-prototyp.html](../../ingest/3_processed/gui-prototyp.html)
