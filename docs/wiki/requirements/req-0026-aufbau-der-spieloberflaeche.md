---
id: REQ-0026
titel: Aufbau der Spieloberfläche
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [gui-prototyp, handy-prototyp]
aktualisiert: 2026-12-19
---

# REQ-0026: Aufbau der Spieloberfläche

Die Spieloberfläche folgt auf dem Desktop Variante A des GUI-Prototyps (Desktop mit Seitenleiste) und auf dem Handy Variante H3 des Handy-Prototyps (Reiter unten), jeweils mit den beschlossenen Änderungen.

## Akzeptanzkriterien Spielfeld

- Die Zellen der Blöcke D1:F3, A4:C6, G4:I6 und D7:F9 sind sehr hellgrau hinterlegt

## Akzeptanzkriterien Desktop

- Kopfzeile mit Titel, Rätsel (Tagesrätsel, Schwierigkeitsgrad) und Timer
- Spielfeld mit Koordinaten (Spalten A–I, Zeilen 1–9); Regelkonflikte (gleiche Ziffer im selben Haus) werden rot angezeigt, ohne Abgleich mit der Lösung
- Unter dem Spielfeld der Bereich „Eingabe“: oben Reihenfolge und Modus (Ziffer, Kandidat bzw. Mittig / Rechts oben, Farbe, Kandidatenfarbe), darunter der 3x3-Ziffernblock, seitlich daneben die Kontrollknöpfe Rückgängig, Löschen und Mehrfachauswahl
- Im Modus Farbe zeigt der Ziffernblock die Farben, im Modus Kandidatenfarbe zuerst die Ziffern und nach der Wahl des Kandidaten die Farben ([REQ-0029](req-0029-kandidaten-einfaerben.md))
- Tasten vollständiger Ziffern sind deaktiviert ([REQ-0028](req-0028-vollstaendige-ziffern-deaktivieren.md)); beides gilt auch auf dem Handy
- Rechts eine Seitenleiste mit den einklappbaren Bereichen Hilfe, Lösungsstrategien, Kandidaten (3×3-Raster oder Mittig / Rechts oben), Hervorhebung, Zurücksetzen, Tagesrätsel, Bisherige Spiele, Import / Export und Darstellung mit der Größe, dem Knopf „Zum Handy-Aufbau“ und der Version der App ([OPL-0068](../../ingest/3_processed/opl/opl-0068-gemeinsame-version-nach-datum.md))
- „−“ und „+“ ändern die Größe von Spielfeld und Eingabe gemeinsam zwischen 70 % und 200 %, höchstens bis das Fenster ausgefüllt ist; die Wahl wird gespeichert ([OPL-0085](../../ingest/3_processed/opl/opl-0085-groesse-von-spielfeld-und-eingabe.md))
- „Eingabe“ ist nicht einklappbar; die übrigen Bereiche sind anfangs zu, und ihr Zustand bleibt gespeichert ([OPL-0083](../../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md))
- Passt „Eingabe“ nicht ganz unter das Spielfeld (bei normaler Größe unter 930 px Fensterhöhe), steht der Bereich daneben; die Seitenleiste folgt rechts davon oder, unter 1230 px Breite, darunter ([OPL-0084](../../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md))
- Auf einem schmalen Bildschirm stehen alle Bereiche untereinander, das Spielfeld passt sich der Breite an
- Der Titel klappt den Bereich ein und aus; die Detailansicht von Tagesrätsel und Bisherige Spiele öffnet ein Knopf unter der Liste
- Alle Bereiche haben denselben Überschriftenstil
- Bedienung auch per Tastatur: Pfeiltasten, 1–9, Umschalt+Ziffer für Kandidaten, Entf, Rücktaste und 0 (Löschen), Strg+Z, Esc (Hinweis, Wahl und Markierung mehrerer Zellen verwerfen; die zuletzt ausgewählte Zelle bleibt), W/N/F/M/K (Modus Ziffer, Kandidat, Farbe, Mittig, Kandidatenfarbe), A (Kandidaten ermitteln), D (Darstellung umschalten), H (Tipp anzeigen bzw. nächste Stufe)

## Akzeptanzkriterien Handy

- Hochformat: Kopfzeile mit Titel, Rätsel und Timer; darunter das Spielfeld ohne Koordinaten über die volle Breite (höchstens 480 px), auf niedrigen Bildschirmen so groß, dass die Eingabe ohne Scrollen darunter passt
- Unter dem Spielfeld ein Bereich, der per Reiterleiste am unteren Rand wechselt: Eingabe, Hilfe, Ansicht, Spiele
- Eingabe: Modus (Ziffer, Kandidat bzw. Mittig / Rechts oben, Farbe, Kandidatenfarbe), Rückgängig und Mehrfachauswahl in einer Zeile, darunter der Ziffernblock ohne Anzahl der verbleibenden Positionen in zwei Zeilen (1–5 und 6–9 mit Löschen), Hinweis zur Bedienung; außer den Ziffern tragen die Knöpfe Symbole statt Worten
- Hilfe: Kandidaten ermitteln, Tipp anzeigen, Lösungsstrategien, Zurücksetzen
- Ansicht: Eingabereihenfolge, Kandidaten, Hervorhebung, Darstellung mit der Größe, dem Knopf „Zum Desktop-Aufbau“ und der Version der App
- „−“ und „+“ ändern die Größe wie auf dem Desktop, höchstens so weit, dass alles ohne Scrollen passt; füllt das Spielfeld die Breite aus, wächst nur die Eingabe ([OPL-0085](../../ingest/3_processed/opl/opl-0085-groesse-von-spielfeld-und-eingabe.md))
- Spiele: Tagesrätsel, Bisherige Spiele, Import / Export
- Die Bereiche in Hilfe, Ansicht und Spiele sind wie auf dem Desktop einklappbar und anfangs zu; die Detailansicht der Listen öffnet ein Knopf unter der Liste ([OPL-0083](../../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md))
- Bei Ansicht und Spiele ist das Spielfeld ausgeblendet und der Timer pausiert ([REQ-0004](req-0004-timer.md))
- Bedienung per Touch, Markieren mehrerer Zellen durch Ziehen ([REQ-0023](req-0023-mehrere-zellen-markieren.md))

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0001 Spielbar auf Desktop und Handy](req-0001-desktop-und-handy.md)
- [OPL-0005](../../ingest/3_processed/opl/opl-0005-wahl-der-gui-variante.md) Wahl der GUI-Variante
- [OPL-0009](../../ingest/3_processed/opl/opl-0009-aufbau-der-oberflaeche.md) Aufbau der Oberfläche
- [OPL-0012](../../ingest/3_processed/opl/opl-0012-oberflaeche-auf-dem-handy.md) Oberfläche auf dem Handy (geklärt)
- [OPL-0014](../../ingest/3_processed/opl/opl-0014-pause-bei-ansicht-und-spiele.md) Pause bei Ansicht und Spiele
- [OPL-0023](../../ingest/3_processed/opl/opl-0023-eingaben-gegen-loesung-pruefen.md) Prüfung von Eingaben gegen die Lösung
- [OPL-0026](../../ingest/3_processed/opl/opl-0026-tastenkuerzel.md) Umfang der Tastenkürzel
- [OPL-0035](../../ingest/3_processed/opl/opl-0035-tastenkuerzel-kandidatenfarbe.md) Tastenkürzel für den Modus „Kandidatenfarbe“
- [OPL-0032](../../ingest/3_processed/opl/opl-0032-hintergrund-der-bloecke.md) Hintergrund der Blöcke
- [OPL-0038](../../ingest/3_processed/opl/opl-0038-tagesraetsel-export-und-geloeste-spiele.md) Tagesrätsel auf dem Desktop, Export und gelöste Spiele
- [OPL-0042](../../ingest/3_processed/opl/opl-0042-detailansicht-auf-dem-desktop.md) Detailansicht auf dem Desktop
- [OPL-0043](../../ingest/3_processed/opl/opl-0043-esc-start-und-zwischenablage.md) Esc, Rätsel beim Start und Zwischenablage
- [OPL-0064](../../ingest/3_processed/opl/opl-0064-symbole-und-volle-breite-auf-dem-handy.md) Symbole und volle Breite auf dem Handy
- [OPL-0083](../../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md) Bereiche anfangs eingeklappt
- [OPL-0084](../../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md) Umschalten zwischen Desktop- und Handy-Aufbau
- [OPL-0085](../../ingest/3_processed/opl/opl-0085-groesse-von-spielfeld-und-eingabe.md) Größe von Spielfeld und Eingabe

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
- [Handy-Prototyp](../articles/handy-prototyp.md)
