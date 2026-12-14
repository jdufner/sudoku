---
titel: Prüfung der Codestruktur des solver
typ: analyse
tags: [solver, architektur, wartung]
quellen: []
aktualisiert: 2026-12-14
---

# Prüfung der Codestruktur des solver

Prüfung vom 2026-12-14 (Stand Commit `6540d14`): Ist die Struktur nachvollziehbar, haben Änderungen einen geringen Blastradius, ist das Spiel konfigurierbar und wartungsfreundlich?

**Ergebnis:** Der Kern (`solver/src/core`) ist gut strukturiert und sicher änderbar. Schwachstelle war `solver/src/ui/main.ts` mit 630 Zeilen, rund 20 veränderlichen Modulvariablen und ohne Tests. Zusätzlich fand die Prüfung einen Fehler: Der Import konnte die App einfrieren.

## Stand der Empfehlungen

| Nr. | Empfehlung | Stand |
|-----|------------|-------|
| 1 | Suchgrenze beim Import ([OPL-0044](../../ingest/3_processed/opl/opl-0044-suchgrenze-beim-import.md)) | umgesetzt 2026-12-14 |
| 2 | Browsertests für die Hauptabläufe | umgesetzt 2026-12-14 |
| 3 | `main.ts` aufteilen, ohne das Verhalten zu ändern | umgesetzt 2026-12-14 |
| 4 | Versionsnummer im Spielstand, unlesbare Stände melden ([OPL-0045](../../ingest/3_processed/opl/opl-0045-version-des-spielstands.md)) | umgesetzt 2026-12-14 |
| 5 | Lösungsstrategien als eine Datei je Strategie mit geordneter Liste und gemeinsamen `testdaten/` ([REQ-0016](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md)) | 2026-12-14 für Nr. 1–16 umgesetzt: geordnete Liste und `testdaten/`, eine Datei je Gruppe verwandter Strategien in `core/strategien/`, da diese sich Funktionen teilen |

## Struktur

- Der Kern kennt weder DOM noch Speicher. Spielstände werden ersetzt statt verändert, was „Rückgängig“ einfach macht.
- `main.ts` enthielt Timer, Zeigereingabe, Tastatur, Einstellungen, Import/Export, Laden, Zeichnen und Hinweistexte. Regeln wie das Verwerfen der Wahl standen an mehreren Stellen.
- Seit der Aufteilung liegen Eingabezustand, Einstellungen, Timer und Zeichnen des Spielfelds in eigenen Modulen. Eingabezustand, Einstellungen und Timer sind ohne Browser getestet. `main.ts` (435 Zeilen) verbindet sie und behält Ereignisse, Import/Export und Laden.

## Blastradius typischer Änderungen

| Änderung | Betroffen | Meldet der Compiler die Stellen? |
|----------|-----------|----------------------------------|
| Neuer Schwierigkeitsgrad | `raetsel.ts`, `spiele.ts` | ja |
| Neue Hervorhebung | `einstellungen.ts`, `feld.ts`, evtl. CSS | überwiegend |
| Neuer Eingabemodus | `spiel.ts`, Tabelle `MODI` in `eingabe.ts` | ja; vor der Aufteilung nur im Kern |
| Neues Feld im Spielstand | `spiel.ts`, `spielstand.ts` | beim Laden ja, beim Speichern nein |
| Neuer Reiter (Handy) | `main.ts`, `index.html`, `style.css` | nein |

## Konfigurierbarkeit

- Für Spieler einstellbar und gespeichert: Darstellung der Kandidaten, Eingabereihenfolge, Hervorhebungen, zugeklappte Bereiche.
- Für Entwickler: Texte, Tasten und Modi stehen in Tabellen. Die Hauptfarbe `#1e3a8a` steht 11-mal fest im CSS; die Grenze zum Handy-Aufbau (767 px) ist in CSS und TypeScript doppelt gepflegt.
- Eine zentrale Konfigurationsdatei ist nicht nötig. Feste Werte wie das 9×9-Feld sind in Ordnung.

## Verbleibende Risiken

- **Korrigierte Tagesrätsel** ([REQ-0020](../requirements/req-0020-monatliches-release.md)): Wird ein Rätsel bei gleichem Tag und Grad ersetzt, ersetzt der erste Zug im neuen Rätsel den alten Spielstand ([REQ-0006](../requirements/req-0006-spielstand-speichern.md)). Bis zur Umsetzung von Empfehlung 4 genügte schon das Öffnen.
- **Keine automatische Prüfung:** Es gibt weder CI noch Linter; die Tests laufen nur von Hand.

## Siehe auch

- [REQ-0008 Import und Export](../requirements/req-0008-import-export.md)
- [REQ-0014 Schrittweise Lösungshilfe](../requirements/req-0014-schrittweise-hilfe.md)
- [REQ-0017 Strategien außerhalb des Browsers testbar](../requirements/req-0017-strategien-ausserhalb-browser-testbar.md)
- [OPL-0016](../../ingest/3_processed/opl/opl-0016-technologie-des-solver.md) Technologie und Projektstruktur des solver

## Quellen

- Prüfung des Quellcodes im Auftrag des Menschen vom 2026-12-14
- [README des solver](../../../solver/README.md)
