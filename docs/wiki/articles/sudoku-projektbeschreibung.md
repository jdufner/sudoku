---
titel: Sudoku-Projektbeschreibung
typ: quelle
tags: [projekt, anforderungen]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# Sudoku-Projektbeschreibung

Projektbeschreibung des Sudoku-Projekts: Ziel, Spielregeln, Spielfeld, Im-/Export-Format, Liste der Lösungsstrategien, Anforderungen an GUI und Backend.

**Rohquelle:** [Sudoku.md](../../ingest/3_processed/Sudoku.md)

## Zusammenfassung

- **Ziel:** Werbefreies Sudoku für Desktop und Handy mit Rätseln in verschiedenen Schwierigkeitsgraden und Hilfsmitteln zur Lösung.
- **Spielfeld:** 81 Zellen, Spalten A–I, Zeilen 1–9, Unterteilung in Zeilen, Spalten, Blöcke, Türme und Etagen; Oberbegriff „Haus“; jede Zelle hat Kandidaten 1–9.
- **Im-/Export:** Kurzschreibweise mit 81 Zeichen, leere Zellen als `.` (bevorzugt) oder `0`.
- **Lösungsstrategien:** 42 Strategien nach sudokuwiki.org, fünf Schwierigkeitsgraden zugeordnet.
- **GUI** (HTML, CSS, TypeScript): Timer, Rückgängig, Spielstand, bisherige Spiele, Offline-Fähigkeit, Hilfsmittel, monatliches Release mit Tagesrätseln, Strategien außerhalb des Browsers testbar.
- **Backend** (Rust): Generierung von Rätseln, da TypeScript dafür zu langsam ist; implementiert dieselben Strategien wie das GUI.

## Korrekturen gegenüber der Quelle

- Die Spielregel lautet in der Quelle „in jeder Zeile, Spalte **oder** Block“; gemeint ist „und“ (siehe [Spielregeln](spielregeln.md)).
- Bei der schrittweisen Hilfe nennt die Quelle „Zeile, Spalte oder Haus“; „Haus“ ist aber der Oberbegriff (siehe [Haus](haus.md)).
- In der Strategieliste verweisen Hidden Pairs, Hidden Quads und Quad Forcing Chains auf falsche Seiten oder Anker; korrigiert in [Lösungsstrategien](loesungsstrategien.md).

## Geklärte Punkte

- [OPL-0001](../../ingest/3_processed/opl/opl-0001-kandidaten-anzeige.md) Kandidaten-Anzeige „mittig und rechts oben“: Center- und Corner-Notation (geklärt)
- [OPL-0002](../../ingest/3_processed/opl/opl-0002-schwierigkeitsgrad-eines-raetsels.md) Schwierigkeitsgrad eines Rätsels: schwierigste nötige Strategie (geklärt)
- [OPL-0003](../../ingest/3_processed/opl/opl-0003-links-in-strategieliste.md) Fehlerhafte Links in der Strategieliste: korrigiert, Nr. 41 bleibt (geklärt)
- [OPL-0004](../../ingest/3_processed/opl/opl-0004-komponenten-zuordnung.md) Zuordnung GUI/Backend zu solver/generator: GUI = `solver`, Backend = `generator` (geklärt)

## Externe Referenzen der Quelle

- [SudokuWiki.org](https://www.sudokuwiki.org/Sudoku.htm)
- [Sudopedia](https://www.sudopedia.org/)
- [Every Sudoku Technique Explained! (Easiest to Hardest)](https://www.youtube.com/watch?v=5WG__A1h3WA)
- [Every Advanced Sudoku Techniques Explained! (Easiest to Hardest)](https://www.youtube.com/watch?v=IhDRyhK6gCw)

## Abgeleitete Seiten

- [Spielregeln](spielregeln.md), [Spielfeld](spielfeld.md), [Haus](haus.md), [Kandidat](kandidat.md), [Kurzschreibweise](kurzschreibweise.md), [Schwierigkeitsgrade](schwierigkeitsgrade.md), [Lösungsstrategien](loesungsstrategien.md)
- [Singles](singles.md), [Naked Pairs und Hidden Pairs](naked-und-hidden-pairs.md), [Pointing Pairs](pointing-pairs.md), [Box/Line Reduction](box-line-reduction.md), [Naked Triples und Hidden Triples](naked-und-hidden-triples.md)
- [BUG+1](bug-plus-1.md), [X-Wing](x-wing.md), [Unique Rectangles 1](unique-rectangles-1.md), [Chute Remote Pairs](chute-remote-pairs.md), [Y-Wing](y-wing.md), [W-Wing](w-wing.md), [Rectangle Elimination](rectangle-elimination.md), [Simple Colouring](simple-colouring.md), [Naked Quads und Hidden Quads](naked-und-hidden-quads.md), [Swordfish](swordfish.md), [XYZ-Wing](xyz-wing.md)
- [EPIC-01 Spielen](../requirements/epics/epic-01-spielen.md), [EPIC-02 Hilfsmittel](../requirements/epics/epic-02-hilfsmittel.md), [EPIC-03 Lösungsstrategien](../requirements/epics/epic-03-loesungsstrategien.md), [EPIC-04 Rätselgenerierung](../requirements/epics/epic-04-raetselgenerierung.md) mit REQ-0001 bis REQ-0020
