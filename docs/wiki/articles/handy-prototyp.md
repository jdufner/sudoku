---
titel: Handy-Prototyp
typ: quelle
tags: [gui, solver, prototyp, handy, anforderungen]
quellen: [handy-prototyp]
aktualisiert: 2026-12-10
---

# Handy-Prototyp

Wegwerf-Prototyp der Spieloberfläche des `solver` im Hochformat als einzelne HTML-Datei. Er beantwortet [OPL-0012](../../ingest/2_in-process/opl/opl-0012-oberflaeche-auf-dem-handy.md): Wie sieht die für den Desktop gewählte Variante A des [GUI-Prototyps](gui-prototyp.md) auf dem Handy aus? Alle Varianten enthalten die beschlossenen Funktionen aus Variante A, dazu die dritte Reset-Funktion „Alle Farben löschen“. Umschaltbar über `?variant=H1|H2|H3`; auf dem Desktop erscheint er im Handy-Rahmen. Er wurde auf einem echten Handy getestet.

**Rohquelle:** [handy-prototyp.html](../../ingest/3_processed/handy-prototyp.html) (im Browser öffnen). Die Entstehung ist auf dem Branch `prototype/gui-handy` nachvollziehbar.

## Varianten

| Variante | Aufbau | Stärke | Schwäche |
|---|---|---|---|
| H1 Variante A gestapelt | Spielfeld, Eingabe wie auf dem Desktop, einklappbare Bereiche untereinander | Gleiche Bedienung wie auf dem Desktop | Seite scrollt, Spielfeld verschwindet |
| H2 Kompakt mit Schublade | Spielfeld, Modus, Symbolleiste, Ziffernzeile 1–9; Einstellungen in einer Schublade | Alles zum Spielen ohne Scrollen | Einstellungen einen Schritt entfernt |
| H3 Reiter unten | Spielfeld oben, Bereich darunter wechselt per Reiter: Eingabe, Hilfe, Ansicht, Spiele | Spielfeld sichtbar, alles mit einem Tipp erreichbar | Reiterleiste kostet Platz |

## Entscheidungen

- Variante H3 Reiter unten, Ziffernblock ohne Anzahl der verbleibenden Positionen ([OPL-0012](../../ingest/2_in-process/opl/opl-0012-oberflaeche-auf-dem-handy.md))
- Bei Ansicht und Spiele ist das Spielfeld ausgeblendet und der Timer pausiert ([OPL-0014](../../ingest/2_in-process/opl/opl-0014-pause-bei-ansicht-und-spiele.md))
- Tagesrätsel und Bisherige Spiele zeigen höchstens 5 Einträge, der Titel öffnet die Detailansicht ([OPL-0015](../../ingest/2_in-process/opl/opl-0015-listen-unter-spiele.md))

## Abgeleitete Seiten

- Neu: [REQ-0027](../requirements/req-0027-tagesraetsel-auswaehlen.md)
- Ergänzt: [REQ-0001](../requirements/req-0001-desktop-und-handy.md), [REQ-0004](../requirements/req-0004-timer.md), [REQ-0007](../requirements/req-0007-bisherige-spiele.md), [REQ-0020](../requirements/req-0020-monatliches-release.md), [REQ-0026](../requirements/req-0026-aufbau-der-spieloberflaeche.md), [EPIC-01](../requirements/epics/epic-01-spielen.md), [GUI-Prototyp](gui-prototyp.md)

## Siehe auch

- [GUI-Prototyp](gui-prototyp.md)
- [EPIC-01 Spielen](../requirements/epics/epic-01-spielen.md)

## Quellen

- [handy-prototyp.html](../../ingest/3_processed/handy-prototyp.html)
