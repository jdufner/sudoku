---
id: REQ-0026
titel: Aufbau der Spieloberfläche
epic: EPIC-01
komponente: solver
status: entwurf
quellen: [gui-prototyp]
aktualisiert: 2026-12-10
---

# REQ-0026: Aufbau der Spieloberfläche

Die Spieloberfläche folgt Variante A des GUI-Prototyps (Desktop mit Seitenleiste) mit den beschlossenen Änderungen.

## Akzeptanzkriterien

- Kopfzeile mit Titel, Rätsel (Tagesrätsel, Schwierigkeitsgrad) und Timer
- Spielfeld mit Koordinaten (Spalten A–I, Zeilen 1–9); Konflikte werden rot angezeigt
- Unter dem Spielfeld der Bereich „Eingabe“: oben Reihenfolge und Modus (Ziffer, Kandidat bzw. Mittig / Rechts oben, Farbe), darunter der 3x3-Ziffernblock, seitlich daneben die Kontrollknöpfe Rückgängig, Löschen und Mehrfachauswahl
- Im Modus Farbe zeigt der Ziffernblock die Farben
- Rechts eine Seitenleiste mit den einklappbaren Bereichen Hilfe, Darstellung, Hervorhebung, Zurücksetzen, Import / Export und Bisherige Spiele
- „Eingabe“ ist nicht einklappbar; der Zustand der übrigen Bereiche bleibt beim Spielen erhalten
- Alle Bereiche haben denselben Überschriftenstil
- Bedienung auch per Tastatur: Pfeiltasten, 1–9, Umschalt+Ziffer für Kandidaten, Entf, Strg+Z
- Aufbau auf dem Handy offen, siehe OPL-0012

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0001 Spielbar auf Desktop und Handy](req-0001-desktop-und-handy.md)
- [OPL-0005](../../ingest/2_in-process/opl/opl-0005-wahl-der-gui-variante.md) Wahl der GUI-Variante
- [OPL-0009](../../ingest/2_in-process/opl/opl-0009-aufbau-der-oberflaeche.md) Aufbau der Oberfläche
- [OPL-0012](../../ingest/2_in-process/opl/opl-0012-oberflaeche-auf-dem-handy.md) Oberfläche auf dem Handy (offen)

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
