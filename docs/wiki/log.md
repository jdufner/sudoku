# Log

Chronologisches Protokoll des LLM-Wikis. Nur anhängen.

## [2026-12-10] ingest | Sudoku-Projektbeschreibung

- Quelle: [Sudoku.md](../ingest/3_processed/Sudoku.md), verbleibt in `2_in-process` (offene Punkte)
- Neu: [Sudoku-Projektbeschreibung](articles/sudoku-projektbeschreibung.md), [Spielregeln](articles/spielregeln.md), [Spielfeld](articles/spielfeld.md), [Haus](articles/haus.md), [Kandidat](articles/kandidat.md), [Kurzschreibweise](articles/kurzschreibweise.md), [Schwierigkeitsgrade](articles/schwierigkeitsgrade.md), [Lösungsstrategien](articles/loesungsstrategien.md)
- Neu: EPIC-01 bis EPIC-04, REQ-0001 bis REQ-0020 (Status `entwurf`)
- Offene Punkte: OPL-0001, OPL-0002, OPL-0003, OPL-0004

## [2026-12-10] opl | Sudoku-Projektbeschreibung

- Geklärt: OPL-0001 (Center- und Corner-Notation), OPL-0002 (Grad = schwierigste nötige Strategie), OPL-0003 (Links korrigiert, Nr. 41 bleibt), OPL-0004 (GUI = `solver`, Backend = `generator`, Release = beide)
- Geändert: [Schwierigkeitsgrade](articles/schwierigkeitsgrade.md), [Lösungsstrategien](articles/loesungsstrategien.md), [Sudoku-Projektbeschreibung](articles/sudoku-projektbeschreibung.md), [REQ-0011](requirements/req-0011-kandidaten-anzeigen.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md), [EPIC-01](requirements/epics/epic-01-spielen.md), [EPIC-04](requirements/epics/epic-04-raetselgenerierung.md)
- Quelle abgeschlossen: [Sudoku.md](../ingest/3_processed/Sudoku.md)

## [2026-12-10] ingest | GUI-Prototyp

- Quelle: [gui-prototyp.html](../ingest/3_processed/gui-prototyp.html), verbleibt in `2_in-process` (offene Punkte); Entstehung auf Branch `prototype/gui-varianten`
- Neu: [GUI-Prototyp](articles/gui-prototyp.md), REQ-0021 bis REQ-0026 (Status `entwurf`)
- Geändert: [Kandidat](articles/kandidat.md), [REQ-0001](requirements/req-0001-desktop-und-handy.md), [REQ-0005](requirements/req-0005-rueckgaengig.md), [REQ-0009](requirements/req-0009-gleiche-ziffern-hervorheben.md), [REQ-0010](requirements/req-0010-gesperrte-bereiche-hervorheben.md), [REQ-0011](requirements/req-0011-kandidaten-anzeigen.md), [EPIC-01](requirements/epics/epic-01-spielen.md), [EPIC-02](requirements/epics/epic-02-hilfsmittel.md), [Index](index.md)
- Offene Punkte: OPL-0005 bis OPL-0011 (geklärt), OPL-0012, OPL-0013 (offen)

## [2026-12-10] opl | GUI-Prototyp

- Geklärt: OPL-0013 (dritte Reset-Funktion „Alle Farben löschen“)
- Zwischenstand: OPL-0012 bleibt offen, zuerst wird ein Prototyp für das Handy gebaut
- Geändert: [REQ-0024](requirements/req-0024-zuruecksetzen.md), [GUI-Prototyp](articles/gui-prototyp.md)
- Quelle verbleibt in `2_in-process` (OPL-0012 offen)

## [2026-12-10] ingest | Handy-Prototyp

- Quelle: [handy-prototyp.html](../ingest/3_processed/handy-prototyp.html); Entstehung auf Branch `prototype/gui-handy`
- Neu: [Handy-Prototyp](articles/handy-prototyp.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md) (Status `entwurf`)
- Geändert: [REQ-0001](requirements/req-0001-desktop-und-handy.md), [REQ-0004](requirements/req-0004-timer.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [REQ-0020](requirements/req-0020-monatliches-release.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [EPIC-01](requirements/epics/epic-01-spielen.md), [GUI-Prototyp](articles/gui-prototyp.md), [Index](index.md)
- Offene Punkte: OPL-0014, OPL-0015 (geklärt)

## [2026-12-10] opl | GUI-Prototyp

- Geklärt: OPL-0012 (Handy: Variante H3 Reiter unten, ohne Anzahl der verbleibenden Positionen)
- Quellen abgeschlossen: [gui-prototyp.html](../ingest/3_processed/gui-prototyp.html) und [handy-prototyp.html](../ingest/3_processed/handy-prototyp.html) liegen in `3_processed`

## [2026-12-10] opl | Geklärte Punkte verschoben

- Prozess geändert: Geklärte offene Punkte werden nach `docs/ingest/3_processed/opl` verschoben und erscheinen nicht mehr in `_OPL_.md` ([SCHEMA.md](../SCHEMA.md))
- Verschoben: OPL-0001 bis OPL-0015 nach `3_processed/opl`, Links umgestellt

## [2026-12-11] lint | Anforderungen vor der Implementierung des solver

- Geprüft: alle Anforderungen auf Vollständigkeit für den Beginn der Implementierung
- Befunde: 12 Lücken (Technik, Lösungsschritt, Lösungshilfe, Strategien, Rätsel-Daten, Speicherung, Offline, Prüfungen, Farben, Tastenkürzel, Zielgeräte)
- Offene Punkte: OPL-0016 bis OPL-0027 (`quelle: "-"`, Regel in [SCHEMA.md](../SCHEMA.md) ergänzt)

## [2026-12-11] opl | Anforderungen vor der Implementierung des solver

- Geklärt: OPL-0016 bis OPL-0027 (Technik, Lösungsschritt, mehrstufige Lösungshilfe, Strategie-Artikel und Ausbaustufen, Rätsel-Daten, localStorage, PWA mit späterem Hosting, nur Regelkonflikte, Import mit Eindeutigkeitsprüfung, 9 Farben, Tastenkürzel des Prototyps, Zielgeräte)
- Geändert: [REQ-0001](requirements/req-0001-desktop-und-handy.md), [REQ-0003](requirements/req-0003-offline-faehigkeit.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0008](requirements/req-0008-import-export.md), [REQ-0012](requirements/req-0012-zellen-einfaerben.md), [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [REQ-0015](requirements/req-0015-loesungsstrategien-implementieren.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0017](requirements/req-0017-strategien-ausserhalb-browser-testbar.md), [REQ-0020](requirements/req-0020-monatliches-release.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [Lösungsstrategien](articles/loesungsstrategien.md)
- Verschoben: OPL-0016 bis OPL-0027 nach `3_processed/opl`

## [2026-12-11] opl | Hoster des solver

- Geklärt: OPL-0028 (GitHub Pages, Repository öffentlich auf GitHub gespiegelt, Build per GitHub Actions)
- Geändert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md)

## [2026-12-11] opl | Rückmeldungen zur Darstellung des Spielfelds

- Geklärt: OPL-0029 (Ränder eingefärbter Zellen bleiben sichtbar), OPL-0031 (Ziffernblock bei „Zelle → Ziffer“ nur kurz blau), OPL-0032 (Blöcke D1:F3, A4:C6, G4:I6, D7:F9 sehr hellgrau)
- Geändert: [REQ-0010](requirements/req-0010-gesperrte-bereiche-hervorheben.md) (Farbe einstellbar, heller als die Farben zum Einfärben), [REQ-0012](requirements/req-0012-zellen-einfaerben.md), [REQ-0022](requirements/req-0022-eingabereihenfolge-waehlen.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)
- Offene Punkte: OPL-0030 (gesperrte Bereiche als Farbe oder X)

## [2026-12-11] opl | Darstellung gesperrter Bereiche

- Geklärt: OPL-0030 (gesperrte Zellen werden durch ein dünnes, helles X markiert, nur in leeren Zellen; die einstellbare Hintergrundfarbe entfällt)
- Geändert: [REQ-0010](requirements/req-0010-gesperrte-bereiche-hervorheben.md)
- Verschoben: OPL-0030 nach `3_processed/opl`

## [2026-12-13] opl | Neue Anforderungen des Menschen

- Neu: [REQ-0028](requirements/req-0028-vollstaendige-ziffern-deaktivieren.md) (Tasten vollständiger Ziffern deaktivieren), [REQ-0029](requirements/req-0029-kandidaten-einfaerben.md) (Kandidaten einfärben), Status `entwurf`
- Präzisiert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md) (Manifest, Start als eigene App auf dem Handy)
- Geklärt: OPL-0033 (9-mal ohne Regelkonflikt, Modi Ziffer und Kandidat), OPL-0034 (Modus „Kandidatenfarbe“, eine Farbe je Kandidat)
- Geändert: [REQ-0001](requirements/req-0001-desktop-und-handy.md), [REQ-0005](requirements/req-0005-rueckgaengig.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0011](requirements/req-0011-kandidaten-anzeigen.md), [REQ-0012](requirements/req-0012-zellen-einfaerben.md), [REQ-0022](requirements/req-0022-eingabereihenfolge-waehlen.md), [REQ-0023](requirements/req-0023-mehrere-zellen-markieren.md), [REQ-0024](requirements/req-0024-zuruecksetzen.md), [REQ-0025](requirements/req-0025-zellen-leeren.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [EPIC-02](requirements/epics/epic-02-hilfsmittel.md), [Kandidat](articles/kandidat.md), [Index](index.md)
- Offene Punkte: OPL-0035 (Tastenkürzel für den Modus „Kandidatenfarbe“)

## [2026-12-13] opl | Tastenkürzel für den Modus „Kandidatenfarbe“

- Geklärt: OPL-0035 (Taste K)
- Geändert: [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [REQ-0029](requirements/req-0029-kandidaten-einfaerben.md)
- Verschoben: OPL-0035 nach `3_processed/opl`

## [2026-12-13] opl | Wirkung gesetzter Ziffern

- Geklärt: OPL-0036 (gesetzte Ziffer entfernt sich aus den Kandidaten im selben Haus, erneute Eingabe entfernt sie)
- Geändert: [REQ-0011](requirements/req-0011-kandidaten-anzeigen.md), [REQ-0022](requirements/req-0022-eingabereihenfolge-waehlen.md)

## [2026-12-13] opl | Kandidaten ermitteln und dritte Farbe

- Geklärt: OPL-0037 (Ermitteln ersetzt die Kandidaten, mittige bleiben; eine dritte Farbe ersetzt die älteste)
- Geändert: [REQ-0012](requirements/req-0012-zellen-einfaerben.md), [REQ-0013](requirements/req-0013-kandidaten-automatisch-ermitteln.md)

## [2026-12-13] opl | Tagesrätsel auf dem Desktop, Export und gelöste Spiele

- Geklärt: OPL-0038 (Tagesrätsel auch in der Seitenleiste, Export nur mit Vorgaben, gelöste Spiele bleiben änderbar)
- Geändert: [REQ-0007](requirements/req-0007-bisherige-spiele.md), [REQ-0008](requirements/req-0008-import-export.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)

## [2026-12-13] opl | Aktualisierung der installierten App

- Geklärt: OPL-0039 (neue Version gilt beim nächsten Start)
- Geändert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md)

## [2026-12-14] lint | Abgleich der Implementierung des solver mit den Anforderungen

- Geprüft: alle Anforderungen gegen den Stand der Implementierung
- Befunde: 4 Fehler im `solver` (behoben: [REQ-0006](requirements/req-0006-spielstand-speichern.md) importierte Rätsel sofort speichern, [REQ-0009](requirements/req-0009-gleiche-ziffern-hervorheben.md) und [REQ-0021](requirements/req-0021-auswahl-hervorheben.md) Hervorhebung in eingefärbten Zellen, [REQ-0023](requirements/req-0023-mehrere-zellen-markieren.md) schnelles Ziehen, Start ohne Rätseldatei), 6 Abweichungen ohne Regelung in den Anforderungen
- Offene Punkte: OPL-0040 bis OPL-0043

## [2026-12-14] opl | Abweichungen der Implementierung des solver

- Geklärt: OPL-0040 (Timer steht bei verdecktem Spiel), OPL-0041 (nur sichtbare Kandidaten einfärben), OPL-0042 (Detailansicht auf dem Desktop per Knopf), OPL-0043 (Esc, Rätsel beim Start, Zwischenablage); jeweils das Verhalten der Implementierung übernommen
- Geändert: [REQ-0004](requirements/req-0004-timer.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [REQ-0008](requirements/req-0008-import-export.md), [REQ-0011](requirements/req-0011-kandidaten-anzeigen.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md), [REQ-0029](requirements/req-0029-kandidaten-einfaerben.md)
- Verschoben: OPL-0040 bis OPL-0043 nach `3_processed/opl`

## [2026-12-14] query | Prüfung der Codestruktur des solver

- Frage: Ist die Struktur nachvollziehbar, konfigurierbar und wartungsfreundlich?
- Neu: [Prüfung der Codestruktur des solver](articles/pruefung-der-codestruktur.md)
- Geändert: [REQ-0017](requirements/req-0017-strategien-ausserhalb-browser-testbar.md) (Querverweis), [Index](index.md)

## [2026-12-14] opl | Suchgrenze beim Import

- Geklärt: OPL-0044 (Abbruch nach 200.000 Suchschritten mit eigener Meldung), direkt in `3_processed/opl` angelegt
- Geändert: [REQ-0008](requirements/req-0008-import-export.md)

## [2026-12-14] opl | Version des Spielstands und unlesbare Stände

- Geklärt: OPL-0045 (Versionsnummer, Hinweis auf unlesbare Stände, Überschreiben erst mit dem ersten Zug), direkt in `3_processed/opl` angelegt
- Geändert: [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [Prüfung der Codestruktur des solver](articles/pruefung-der-codestruktur.md)

## [2026-12-14] ingest | Artikel zu den leichten Strategien (Nr. 1–5)

- Ohne neue Rohquelle; Definitionen mit den verlinkten Seiten von SudokuWiki abgeglichen, Testfälle selbst erzeugt
- Neu: [Singles](articles/singles.md), [Naked Pairs und Hidden Pairs](articles/naked-und-hidden-pairs.md), [Pointing Pairs](articles/pointing-pairs.md), [Box/Line Reduction](articles/box-line-reduction.md), [Naked Triples und Hidden Triples](articles/naked-und-hidden-triples.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md) (Aufbau der Strategie-Artikel), [Haus](articles/haus.md), [Sudoku-Projektbeschreibung](articles/sudoku-projektbeschreibung.md), [Index](index.md)
- Offene Punkte: OPL-0046 (Suchreihenfolge innerhalb einer Strategie), OPL-0047 (JSON-Felder eines Lösungsschritts)

## [2026-12-14] opl | JSON-Felder eines Lösungsschritts und Schnittstelle der Strategien

- Geklärt: OPL-0047 (deutsche Feldnamen mit `variante`; einheitliche Schnittstelle: Stand hinein, ein Schritt oder keiner heraus)
- Geändert: [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) (Schnittstelle, Ablauf, JSON-Felder), [Lösungsstrategien](articles/loesungsstrategien.md)
- Verschoben: OPL-0047 nach `3_processed/opl`

## [2026-12-14] opl | Suchreihenfolge innerhalb einer Strategie

- Geklärt: OPL-0046 (Naked vor Hidden, Zifferngruppen aufsteigend)
- Geändert: [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Lösungsstrategien](articles/loesungsstrategien.md), [Singles](articles/singles.md), [Naked Pairs und Hidden Pairs](articles/naked-und-hidden-pairs.md), [Naked Triples und Hidden Triples](articles/naked-und-hidden-triples.md)
- Verschoben: OPL-0046 nach `3_processed/opl`

## [2026-12-14] opl | Kandidaten der Lösungshilfe und Notizen des Spielers

- Geklärt: OPL-0048 (eigene Liste der Hilfe, bekannte Schritte überspringen; ändert OPL-0018), direkt in `3_processed/opl` angelegt
- Geändert: [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0011](requirements/req-0011-kandidaten-anzeigen.md), [REQ-0013](requirements/req-0013-kandidaten-automatisch-ermitteln.md), [REQ-0024](requirements/req-0024-zuruecksetzen.md), [Kandidat](articles/kandidat.md)

## [2026-12-14] ingest | Artikel zu den schwierigen Strategien (Nr. 6–16)

- Ohne neue Rohquelle; Definitionen mit den verlinkten Seiten von SudokuWiki abgeglichen, Testfälle selbst erzeugt
- Neu: [BUG+1](articles/bug-plus-1.md), [X-Wing](articles/x-wing.md), [Unique Rectangles 1](articles/unique-rectangles-1.md), [Chute Remote Pairs](articles/chute-remote-pairs.md), [Y-Wing](articles/y-wing.md), [W-Wing](articles/w-wing.md), [Rectangle Elimination](articles/rectangle-elimination.md), [Simple Colouring](articles/simple-colouring.md), [Naked Quads und Hidden Quads](articles/naked-und-hidden-quads.md), [Swordfish](articles/swordfish.md), [XYZ-Wing](articles/xyz-wing.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) (Reihenfolge der Häuser und Zellen, Feld `farben`), [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [Naked Triples und Hidden Triples](articles/naked-und-hidden-triples.md), [Prüfung der Codestruktur des solver](articles/pruefung-der-codestruktur.md), [Sudoku-Projektbeschreibung](articles/sudoku-projektbeschreibung.md), [Index](index.md)
- Offene Punkte: OPL-0049 (Umfang der schwierigen Strategien), OPL-0050 (Suchreihenfolge und JSON-Felder ab Nr. 6)

## [2026-12-14] opl | Mit Hilfe gelöste Rätsel

- Geklärt: OPL-0051 (zählt ab Nennung eines Kandidaten; gespeichert wird die höchste gesehene Stufe), direkt in `3_processed/opl` angelegt
- Geändert: [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [Simple Colouring](articles/simple-colouring.md) (Stufe 2a nennt die Ziffer nicht mehr)

## [2026-12-14] query | Rückmeldungen nach dem manuellen Test

- Umgesetzt ohne offenen Punkt: Import mit Enter, Schwierigkeitsgrad importierter Rätsel, Beschriftung und Lage der Lösungshilfe, Hervorhebung bei BUG+1, Kopieren ohne HTTPS
- Geändert: [REQ-0008](requirements/req-0008-import-export.md), [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [BUG+1](articles/bug-plus-1.md)

## [2026-12-14] opl | Umfang, Suchreihenfolge und JSON-Felder der schwierigen Strategien

- Geklärt: OPL-0049 (nur die Grundmuster), OPL-0050 (Zellen in der Reihenfolge ihrer Aufgaben, Feld `farben`)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) und die betroffenen Strategie-Artikel (Verweise)

## [2026-12-14] opl | Abgleich der Implementierung mit den Anforderungen

- Ohne offenen Punkt behoben: Lösungshilfe und Import überschrieben unlesbare Spielstände schon vor dem ersten Zug ([REQ-0006](requirements/req-0006-spielstand-speichern.md))
- Offene Punkte: OPL-0052 (Verhalten des solver ohne Anforderung), OPL-0053 (Lösung in den Rätsel-Daten)

## [2026-12-14] opl | Verhalten ohne Anforderung und Lösung in den Rätsel-Daten

- Geklärt: OPL-0052 (bestehendes Verhalten gilt), OPL-0053 (Monatsdatei ohne Lösung; ändert OPL-0020)
- Geändert: [REQ-0004](requirements/req-0004-timer.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0008](requirements/req-0008-import-export.md), [REQ-0020](requirements/req-0020-monatliches-release.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)
- Verschoben: OPL-0052 und OPL-0053 nach `3_processed/opl`

## [2026-12-14] opl | Hilfestufen sofort speichern

- Ohne offenen Punkt behoben: Die Stufen „Strategie“ und „Ort“ der Lösungshilfe wurden erst mit dem nächsten Zug gespeichert
- Geändert: [REQ-0014](requirements/req-0014-schrittweise-hilfe.md)

## [2026-12-14] query | Status „umgesetzt“ für Anforderungen

- Auf Anweisung des Menschen: neuer Status `umgesetzt` in `docs/SCHEMA.md`
- Geändert: REQ-0001, REQ-0002, REQ-0004 bis REQ-0014, REQ-0017 und REQ-0021 bis REQ-0029 auf `umgesetzt`, [Index](index.md)
- Weiter `entwurf`: REQ-0003 (Hosting fehlt), REQ-0015 und REQ-0016 (Strategien ab Nr. 17 und `generator` fehlen), REQ-0018 bis REQ-0020 (`generator` fehlt)

## [2026-12-14] opl | Bedienung und Ausgabe des generator

- Geklärt: OPL-0054 (Kommandozeile, Ablage im `solver`, Grade Leicht und Schwierig, wählbare Verteilung der Vorgaben), direkt in `3_processed/opl` angelegt
- Geändert: [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-14] query | Grad eines übergebenen Rätsels im generator

- Anforderung des Menschen: Der `generator` bestimmt den Grad eines Rätsels und nennt die Anzahl der Schritte je Strategie; der Aufruf ist dazu in die Befehle `monat` und `grad` geteilt
- Geändert: [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-14] query | Lösungsstrategien in der Monatsdatei

- Anforderung des Menschen: Die Monatsdatei nennt je Rätsel die nötigen Strategien mit Anzahl (Feld `strategien`); ergänzt insoweit OPL-0053
- Geändert: [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-16] opl | Umfang der teuflischen Strategien und Suche nach Ketten

- Geklärt: OPL-0055 (Grundmuster, Strategie für Strategie), OPL-0056 (Nr. 22 vorerst leer), OPL-0057 (kürzeste Kette zuerst), direkt in `3_processed/opl` angelegt
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0015](requirements/req-0015-loesungsstrategien-implementieren.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-16] ingest | Artikel zu X-Cycles (Nr. 17)

- Ohne neue Rohquelle; Definition mit den verlinkten Seiten von SudokuWiki abgeglichen, Testfälle mit dem `generator` gesucht
- Neu: [X-Cycles](articles/x-cycles.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu XY-Chain (Nr. 18)

- Ohne neue Rohquelle; Definition mit der verlinkten Seite von SudokuWiki abgeglichen, Testfall mit dem `generator` gesucht
- Neu: [XY-Chain](articles/xy-chain.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Y-Wing](articles/y-wing.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu 3D Medusa (Nr. 19)

- Ohne neue Rohquelle; Regeln 1–6 mit der verlinkten Seite von SudokuWiki abgeglichen, Testfälle mit dem `generator` gesucht
- Neu: [3D Medusa](articles/3d-medusa.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Simple Colouring](articles/simple-colouring.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu Jellyfish (Nr. 20)

- Ohne neue Rohquelle; Grundform wie Swordfish mit vier Linien, Testfall mit dem `generator` unter 100.000 Rätseln gesucht
- Neu: [Jellyfish](articles/jellyfish.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Swordfish](articles/swordfish.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu Unique Rectangles 2+ (Nr. 21)

- Ohne neue Rohquelle; Typen 2, 3 und 4 mit ihren Lagen mit der verlinkten Seite von SudokuWiki abgeglichen, Testfälle mit dem `generator` gesucht
- Neu: [Unique Rectangles 2+](articles/unique-rectangles-2.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Unique Rectangles 1](articles/unique-rectangles-1.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu Extended Unique Rectangles (Nr. 23)

- Ohne neue Rohquelle; SudokuWiki beschreibt Typ 1 nur an Beispielen, die Bedingung für die Lage ist im Artikel aus der Begründung hergeleitet; Testfall mit dem `generator` gesucht
- Neu: [Extended Unique Rectangles](articles/extended-unique-rectangles.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Unique Rectangles 2+](articles/unique-rectangles-2.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu Hidden Unique Rectangles (Nr. 24)

- Ohne neue Rohquelle; SudokuWiki beschreibt Typ 1, 2 und 2b nur an Beispielen, die Bedingungen sind im Artikel aus der Begründung hergeleitet; Testfälle mit dem `generator` gesucht
- Neu: [Hidden Unique Rectangles](articles/hidden-unique-rectangles.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [Unique Rectangles 2+](articles/unique-rectangles-2.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu WXYZ-Wing (Nr. 25)

- Ohne neue Rohquelle; allgemeine Form nach der verlinkten Seite von SudokuWiki (vier Zellen, vier Ziffern, zwei Häuser, eine nicht eingeschränkte Ziffer), Testfälle mit dem `generator` gesucht
- Neu: [WXYZ-Wing](articles/wxyz-wing.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [XYZ-Wing](articles/xyz-wing.md), [Index](index.md)

## [2026-12-16] ingest | Artikel zu Aligned Pair Exclusion (Nr. 26)

- Ohne neue Rohquelle; Typ 1 nach der verlinkten Seite von SudokuWiki, mit etwas weiterer, gleich begründeter Bedingung für die Gruppen; Testfälle mit dem `generator` gesucht
- Neu: [Aligned Pair Exclusion](articles/aligned-pair-exclusion.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [WXYZ-Wing](articles/wxyz-wing.md), [Index](index.md)

## [2026-12-16] update | Teuflisch in der Monatsdatei

- Nr. 17–26 sind vollständig (ohne Nr. 22, [OPL-0056](../ingest/3_processed/opl/opl-0056-umfang-von-nr-22.md)); der `generator` erzeugt je Tag auch ein teuflisches Rätsel ([OPL-0055](../ingest/3_processed/opl/opl-0055-umfang-der-teuflischen-strategien.md))
- Geändert: [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [Lösungsstrategien](articles/loesungsstrategien.md)

## [2026-12-16] update | Erste erzeugte Monatsdateien

- Der `generator` hat `raetsel/2026-12.json` (ersetzt die Beispieldatei) und `raetsel/2027-01.json` erzeugt, je Tag leicht, schwierig und teuflisch, Muster symmetrisch
- Geändert: [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-16] update | Startwert in der Monatsdatei

- Neu: [OPL-0058](../ingest/3_processed/opl/opl-0058-startwert-in-der-monatsdatei.md); die Monatsdatei nennt unter `erzeugung` Startwert und Muster, 2026-12 und 2027-01 mit ihren Startwerten neu geschrieben (Rätsel unverändert)
- Geändert: [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-16] update | Tagesrätsel bis heute, Start mit leicht

- Neu: [OPL-0059](../ingest/3_processed/opl/opl-0059-tagesraetsel-bis-heute-und-start-mit-leicht.md) auf Anweisung des Menschen; ändert die Startregel aus OPL-0043
- Geändert: [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)

## [2026-12-16] update | Erklärungsseiten der Lösungsstrategien

- Neu: [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md) und [OPL-0060](../ingest/3_processed/opl/opl-0060-erklaerungsseiten-der-loesungsstrategien.md) auf Anweisung des Menschen
- Zweites Beispiel ergänzt in [BUG+1](articles/bug-plus-1.md), [Unique Rectangles](articles/unique-rectangles-1.md), [Y-Wing](articles/y-wing.md), [W-Wing](articles/w-wing.md), [Swordfish](articles/swordfish.md) (Muster in Spalten), [XYZ-Wing](articles/xyz-wing.md), [XY-Chain](articles/xy-chain.md), [Jellyfish](articles/jellyfish.md) und [Extended Unique Rectangles](articles/extended-unique-rectangles.md) (Muster in Zeilen)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [EPIC-02](requirements/epics/epic-02-hilfsmittel.md), [Index](index.md)

## [2026-12-16] update | Link nur auf dem Namen der Strategie

- Neu: [OPL-0061](../ingest/3_processed/opl/opl-0061-link-nur-auf-dem-namen-der-strategie.md) auf Anweisung des Menschen; ändert OPL-0060
- Geändert: [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)

## [2026-12-17] update | Veröffentlichung unter sudoku.jdufner.de

- Neu: [OPL-0062](../ingest/3_processed/opl/opl-0062-adresse-und-veroeffentlichung.md) auf Anweisung des Menschen
- Geändert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md)

## [2026-12-17] update | GitHub Pages ohne eigene Domain

- Neu: [OPL-0063](../ingest/3_processed/opl/opl-0063-github-pages-ohne-eigene-domain.md) auf Anweisung des Menschen; ändert die Adresse aus OPL-0062
- Geändert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md)

## [2026-12-18] update | Symbole und volle Breite auf dem Handy

- Neu: [OPL-0064](../ingest/3_processed/opl/opl-0064-symbole-und-volle-breite-auf-dem-handy.md) auf Anweisung des Menschen
- Geändert: [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)

## [2026-12-18] update | Rätsel mit mehreren schwierigen Strategien

- Neu: [OPL-0065](../ingest/3_processed/opl/opl-0065-raetsel-mit-mehreren-schwierigen-strategien.md) auf Vorschlag des Menschen
- Geändert: [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] opl | Umfang der extremen Strategien

- Geklärt: [OPL-0066](../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md) (zunächst Nr. 27, 30–33 und 35 im Grundmuster; Nr. 30 und 31 vor Nr. 27)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0015](requirements/req-0015-loesungsstrategien-implementieren.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] update | Umbenennung der Schwierigkeitsgrade

- Neu: [OPL-0067](../ingest/3_processed/opl/opl-0067-umbenennung-der-schwierigkeitsgrade.md) auf Anweisung des Menschen: Schwierig heißt jetzt Mittel, Teuflisch heißt Schwierig
- Geändert: [Schwierigkeitsgrade](articles/schwierigkeitsgrade.md), [Lösungsstrategien](articles/loesungsstrategien.md), die Artikel zu Nr. 6–21 und 23–26, [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)

## [2026-12-18] update | Gemeinsame Version nach Datum

- Neu: [OPL-0068](../ingest/3_processed/opl/opl-0068-gemeinsame-version-nach-datum.md) auf Anweisung des Menschen
- Geändert: [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0020](requirements/req-0020-monatliches-release.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)

## [2026-12-18] opl | Gelbe Hervorhebung, Mindestwerte je Monat, Anzeige der Strategien, Hilfe-Seiten

- Offene Punkte: [OPL-0069](../ingest/3_processed/opl/opl-0069-hervorhebung-in-gelb.md), [OPL-0070](../ingest/3_processed/opl/opl-0070-mindestwerte-fuer-die-raetsel-eines-monats.md), [OPL-0071](../ingest/3_processed/opl/opl-0071-anzeige-der-noetigen-loesungsstrategien.md), [OPL-0072](../ingest/3_processed/opl/opl-0072-hilfe-seiten-mit-eigener-adresse.md), [OPL-0073](../ingest/3_processed/opl/opl-0073-weg-der-veroeffentlichung-auf-github.md)

## [2026-12-18] opl | Hervorhebung in Gelb

- Geklärt: [OPL-0069](../ingest/3_processed/opl/opl-0069-hervorhebung-in-gelb.md)
- Geändert: [REQ-0009](requirements/req-0009-gleiche-ziffern-hervorheben.md), [REQ-0021](requirements/req-0021-auswahl-hervorheben.md)

## [2026-12-18] opl | Mindestwerte für die Rätsel eines Monats

- Geklärt: [OPL-0070](../ingest/3_processed/opl/opl-0070-mindestwerte-fuer-die-raetsel-eines-monats.md)
- Geändert: [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-18] opl | Anzeige der nötigen Lösungsstrategien

- Geklärt: [OPL-0071](../ingest/3_processed/opl/opl-0071-anzeige-der-noetigen-loesungsstrategien.md)
- Geändert: [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md) (Rätsel für Februar 2027), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)

## [2026-12-18] opl | Hilfe-Seiten mit eigener Adresse

- Geklärt: [OPL-0072](../ingest/3_processed/opl/opl-0072-hilfe-seiten-mit-eigener-adresse.md)
- Geändert: [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)

## [2026-12-18] opl | Weg der Veröffentlichung auf GitHub

- Geklärt: [OPL-0073](../ingest/3_processed/opl/opl-0073-weg-der-veroeffentlichung-auf-github.md)
- Geändert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md)

## [2026-12-18] update | Finned X-Wing (Nr. 30)

- Neu: [Finned X-Wing](articles/finned-x-wing.md), die erste extreme Strategie
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [X-Wing](articles/x-wing.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] update | Finned Swordfish (Nr. 31)

- Neu: [Finned Swordfish](articles/finned-swordfish.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [Finned X-Wing](articles/finned-x-wing.md), [Swordfish](articles/swordfish.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] update | Grouped X-Cycles (Nr. 27)

- Neu: [Grouped X-Cycles](articles/grouped-x-cycles.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [X-Cycles](articles/x-cycles.md), [Finned X-Wing](articles/finned-x-wing.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] update | Alternating Inference Chains (Nr. 32)

- Neu: [Alternating Inference Chains](articles/alternating-inference-chains.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] update | Almost Locked Sets (Nr. 33)

- Neu: [Almost Locked Sets](articles/almost-locked-sets.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-18] update | Sue-De-Coq (Nr. 35)

- Neu: [Sue-De-Coq](articles/sue-de-coq.md); damit sind alle vorgesehenen extremen Strategien umgesetzt
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)

## [2026-12-19] update | Extreme Rätsel in der Monatsdatei

- Geklärt: [OPL-0074](../ingest/3_processed/opl/opl-0074-extreme-raetsel-in-der-monatsdatei.md)
- Geändert: [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)

## [2026-12-19] update | Spiegel von Forgejo nach GitHub

- Geklärt: [OPL-0075](../ingest/3_processed/opl/opl-0075-spiegel-von-forgejo-nach-github.md), ändert [OPL-0073](../ingest/3_processed/opl/opl-0073-weg-der-veroeffentlichung-auf-github.md)

## [2026-12-19] query | Strategien bei SudokuWiki und Sudopedia

- Neu: [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md)

## [2026-12-19] update | Links zur Sudopedia

- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md) mit Spalte „Sudopedia“ und die Artikel aller 31 umgesetzten Strategien

## [2026-12-19] update | Zuordnung und Verweise auf den Hilfe-Seiten

- Geändert: [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)

## [2026-12-19] update | Cell und Unit Forcing Chains (Nr. 38, 39)

- Geklärt: [OPL-0076](../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md)
- Neu: [Cell Forcing Chains](articles/cell-forcing-chains.md), [Unit Forcing Chains](articles/unit-forcing-chains.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] update | Quad Forcing Chains (Nr. 41)

- Neu: [Quad Forcing Chains](articles/quad-forcing-chains.md)
- Geändert: [Cell Forcing Chains](articles/cell-forcing-chains.md), [Unit Forcing Chains](articles/unit-forcing-chains.md), [Lösungsstrategien](articles/loesungsstrategien.md), [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] update | Death Blossom (Nr. 34)

- Geklärt: [OPL-0077](../ingest/3_processed/opl/opl-0077-umfang-von-death-blossom.md)
- Neu: [Death Blossom](articles/death-blossom.md)
- Geändert: [Almost Locked Sets](articles/almost-locked-sets.md), [Cell Forcing Chains](articles/cell-forcing-chains.md), [Unit Forcing Chains](articles/unit-forcing-chains.md), [Quad Forcing Chains](articles/quad-forcing-chains.md), [Lösungsstrategien](articles/loesungsstrategien.md), [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] update | Forcing Nets (Nr. 28)

- Geklärt: [OPL-0078](../ingest/3_processed/opl/opl-0078-umfang-von-forcing-nets.md)
- Neu: [Forcing Nets](articles/forcing-nets.md)
- Geändert: [Quad Forcing Chains](articles/quad-forcing-chains.md), [Lösungsstrategien](articles/loesungsstrategien.md), [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] update | Exocet (Nr. 29)

- Geklärt: [OPL-0079](../ingest/3_processed/opl/opl-0079-umfang-von-exocet.md)
- Neu: [Exocet](articles/exocet.md)
- Geändert: [Lösungsstrategien](articles/loesungsstrategien.md), [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] update | Digit und Nishio Forcing Chains (Nr. 36, 37) durch Nr. 32 abgedeckt

- Geklärt: [OPL-0080](../ingest/3_processed/opl/opl-0080-digit-und-nishio-forcing-chains.md)
- Geändert: [Alternating Inference Chains](articles/alternating-inference-chains.md), [Lösungsstrategien](articles/loesungsstrategien.md), [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md)

## [2026-12-19] query | Zusammenspiel von generator und solver

- Neu: [Zusammenspiel von generator und solver](articles/zusammenspiel-von-generator-und-solver.md)
- Geändert: [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) (Ausnahmen der Suchreihenfolge nachgetragen), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] opl | Dauer und erneutes Spielen bei Tagesrätseln

- Offene Punkte: [OPL-0081](../ingest/3_processed/opl/opl-0081-dauer-bei-geloesten-tagesraetseln.md), [OPL-0082](../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md)

## [2026-12-19] opl | Dauer und erneutes Spielen bei Tagesrätseln geklärt und umgesetzt

- Geklärt: [OPL-0081](../ingest/3_processed/opl/opl-0081-dauer-bei-geloesten-tagesraetseln.md), [OPL-0082](../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md) (ändert [OPL-0038](../ingest/3_processed/opl/opl-0038-tagesraetsel-export-und-geloeste-spiele.md))
- Geändert: [REQ-0004](requirements/req-0004-timer.md), [REQ-0005](requirements/req-0005-rueckgaengig.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)

## [2026-12-19] opl | Eingeklappte Bereiche und Umschalten des Aufbaus

- Offene Punkte: [OPL-0083](../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md), [OPL-0084](../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md)

## [2026-12-19] opl | Eingeklappte Bereiche und Umschalten des Aufbaus geklärt und umgesetzt

- Geklärt: [OPL-0083](../ingest/3_processed/opl/opl-0083-bereiche-anfangs-eingeklappt.md) (ändert [OPL-0071](../ingest/3_processed/opl/opl-0071-anzeige-der-noetigen-loesungsstrategien.md) und [OPL-0042](../ingest/3_processed/opl/opl-0042-detailansicht-auf-dem-desktop.md)), [OPL-0084](../ingest/3_processed/opl/opl-0084-umschalten-zwischen-desktop-und-handy.md) (ergänzt [OPL-0027](../ingest/3_processed/opl/opl-0027-zielgeraete-und-browser.md))
- Geändert: [REQ-0001](requirements/req-0001-desktop-und-handy.md), [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)

## [2026-12-19] opl | Größe von Spielfeld und Eingabe umgesetzt

- Geklärt: [OPL-0085](../ingest/3_processed/opl/opl-0085-groesse-von-spielfeld-und-eingabe.md)
- Geändert: [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md); der Bereich „Darstellung“ heißt jetzt „Kandidaten“

## [2026-12-19] update | Größe auch im Handy-Aufbau einstellbar

- Ergänzt: [OPL-0085](../ingest/3_processed/opl/opl-0085-groesse-von-spielfeld-und-eingabe.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)

## [2026-12-19] update | Bereich „Darstellung“ mit Größe, Aufbau und Version

- Ergänzt: [OPL-0085](../ingest/3_processed/opl/opl-0085-groesse-von-spielfeld-und-eingabe.md), [REQ-0026](requirements/req-0026-aufbau-der-spieloberflaeche.md)

## [2026-12-19] query | Phistomefel-Ring und sein Nutzen als Lösungsstrategie

- Neuer Artikel: [Phistomefel-Ring](articles/phistomefel-ring.md) mit Messung an 96.000 Rätseln; als Strategie nicht empfohlen
- Ergänzt: [Lösungsstrategien](articles/loesungsstrategien.md), [Index](index.md)

## [2026-12-19] update | Fünf Anforderungen umgesetzt

- Auf Anweisung des Menschen auf `umgesetzt` gesetzt: [REQ-0003](requirements/req-0003-offline-faehigkeit.md), [REQ-0016](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md), [REQ-0018](requirements/req-0018-generierung-in-rust.md), [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)
- Weiter im Entwurf: [REQ-0015](requirements/req-0015-loesungsstrategien-implementieren.md), [REQ-0020](requirements/req-0020-monatliches-release.md)

## [2026-12-19] update | Nr. 22, 40 und 42 entfallen, Rätsel bis Mai 2027

- Auf Anweisung des Menschen: [REQ-0015](requirements/req-0015-loesungsstrategien-implementieren.md) nimmt Nr. 22, 40 und 42 aus und ist `umgesetzt`
- Angepasst: [REQ-0019](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md), [REQ-0020](requirements/req-0020-monatliches-release.md) (Monatsdateien für März bis Mai 2027), [Lösungsstrategien](articles/loesungsstrategien.md), [Schwierigkeitsgrade](articles/schwierigkeitsgrade.md), [Index](index.md)

## [2026-12-22] opl | Vier Wünsche zum solver als offene Punkte

- Neu: [OPL-0086](../ingest/3_processed/opl/opl-0086-richtig-oder-falsch-anzeigen.md), [OPL-0087](../ingest/3_processed/opl/opl-0087-link-zur-strategie-in-allen-stufen.md), [OPL-0088](../ingest/3_processed/opl/opl-0088-anzahl-auf-den-zifferntasten.md), [OPL-0089](../ingest/3_processed/opl/opl-0089-hervorhebung-nur-bei-gesetzten-ziffern.md)

## [2026-12-22] opl | Vier Wünsche zum solver geklärt und umgesetzt

- Geklärt: [OPL-0086](../ingest/3_processed/opl/opl-0086-richtig-oder-falsch-anzeigen.md), [OPL-0087](../ingest/3_processed/opl/opl-0087-link-zur-strategie-in-allen-stufen.md) (ändert [OPL-0061](../ingest/3_processed/opl/opl-0061-link-nur-auf-dem-namen-der-strategie.md)), [OPL-0088](../ingest/3_processed/opl/opl-0088-anzahl-auf-den-zifferntasten.md), [OPL-0089](../ingest/3_processed/opl/opl-0089-hervorhebung-nur-bei-gesetzten-ziffern.md)
- Geändert: [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0014](requirements/req-0014-schrittweise-hilfe.md), [REQ-0021](requirements/req-0021-auswahl-hervorheben.md), [REQ-0028](requirements/req-0028-vollstaendige-ziffern-deaktivieren.md), [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)

## [2026-12-22] opl | Zwei offene Punkte aus der Sicherheitsprüfung

- Neu: [OPL-0090](../ingest/3_processed/opl/opl-0090-github-actions-mit-festen-commit-hashes.md), [OPL-0091](../ingest/3_processed/opl/opl-0091-content-security-policy.md)

## [2026-12-22] opl | Feste Commit-Hashes und Content-Security-Policy umgesetzt

- Geklärt: [OPL-0090](../ingest/3_processed/opl/opl-0090-github-actions-mit-festen-commit-hashes.md), [OPL-0091](../ingest/3_processed/opl/opl-0091-content-security-policy.md)
- Geändert: [REQ-0003](requirements/req-0003-offline-faehigkeit.md), [REQ-0030](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)

## [2026-12-24] opl | Beste Zeit bei wiederholt gelösten Rätseln

- Neu: [OPL-0092](../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md)

## [2026-12-24] opl | Beste Zeit bei wiederholt gelösten Rätseln geklärt und umgesetzt

- Geklärt: [OPL-0092](../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md) (ändert [OPL-0082](../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md))
- Geändert: [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md)

## [2026-12-24] opl | Jede Lösung eines Rätsels in „Bisherige Spiele“

- Neu: [OPL-0093](../ingest/3_processed/opl/opl-0093-jede-loesung-in-bisherige-spiele.md)

## [2026-12-24] opl | Jede Lösung in „Bisherige Spiele“ geklärt und umgesetzt

- Geklärt: [OPL-0093](../ingest/3_processed/opl/opl-0093-jede-loesung-in-bisherige-spiele.md) (ändert [OPL-0092](../ingest/3_processed/opl/opl-0092-beste-zeit-bei-wiederholten-loesungen.md))
- Geändert: [REQ-0006](requirements/req-0006-spielstand-speichern.md), [REQ-0007](requirements/req-0007-bisherige-spiele.md), [REQ-0027](requirements/req-0027-tagesraetsel-auswaehlen.md)
