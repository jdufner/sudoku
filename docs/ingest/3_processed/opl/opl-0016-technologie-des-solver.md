---
id: OPL-0016
titel: Technologie und Projektstruktur des solver
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0017-strategien-ausserhalb-browser-testbar.md, ../../../wiki/requirements/req-0001-desktop-und-handy.md, ../../../wiki/articles/sudoku-projektbeschreibung.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0016: Technologie und Projektstruktur des solver

## Frage

Mit welchen Werkzeugen und in welcher Struktur wird der `solver` gebaut?

## Kontext

Festgelegt sind nur HTML, CSS und TypeScript ([Projektbeschreibung](../../../wiki/articles/sudoku-projektbeschreibung.md)). [REQ-0017](../../../wiki/requirements/req-0017-strategien-ausserhalb-browser-testbar.md) verlangt Strategien ohne DOM-Abhängigkeit und Tests auf der Kommandozeile. Die Prototypen kommen ohne Framework in einer Datei aus. Offen sind UI-Framework, Build- und Test-Werkzeug, Paketmanager, Node-Version und die Ordnerstruktur unter `solver/`.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Ohne UI-Framework: Vite (Build, Dev-Server), Vitest (Tests), npm, aktuelle Node-LTS. Struktur: `solver/src/core` (Spielfeld, Regeln, Kandidaten, Strategien, ohne DOM) und `solver/src/ui` (Oberfläche).
2. Mit kleinem UI-Framework (Preact oder Lit), sonst wie Option 1.
3. Ohne Bundler: nur `tsc`, Tests mit `node:test`.

**Empfehlung:** Option 1. Die Prototypen zeigen, dass der Zustand ohne Framework beherrschbar ist. Vite liefert einen Dev-Server für Tests am Handy und ein Plugin für die Offline-Fähigkeit (OPL-0022); Vitest läuft auf der Kommandozeile.

## Entscheidung

Option 1. TypeScript ohne UI-Framework, Vite, Vitest, npm, aktuelle Node-LTS. Struktur: `solver/src/core` (ohne DOM) und `solver/src/ui`.
