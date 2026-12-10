---
id: OPL-0004
titel: Zuordnung von GUI und Backend zu solver und generator
status: geklaert
quelle: Sudoku.md
betrifft: [../../../wiki/requirements/epics/epic-01-spielen.md, ../../../wiki/requirements/epics/epic-04-raetselgenerierung.md, ../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0004: Zuordnung von GUI und Backend zu solver und generator

## Frage

Entsprechen GUI und Backend aus der Quelle den Komponenten `solver` und `generator`? Wer erzeugt die Rätsel für das monatliche Release?

## Kontext

[Sudoku.md](../../3_processed/Sudoku.md) spricht von „GUI“ (HTML, CSS, TypeScript) und „Backend in Rust“. Das Repository hat die Verzeichnisse `solver` und `generator`. Das monatliche Release mit Tagesrätseln steht im Abschnitt „GUI“, die Generierung ist aber Aufgabe des Backends.

## Optionen

1. GUI = `solver`, Backend = `generator`; der `generator` erzeugt die Rätsel des Releases, der `solver` liefert sie aus (Release-Anforderung: `beide`).
2. Wie 1, aber das Release ist allein Sache des `generator`.

**Empfehlung:** Option 1.

## Entscheidung

Option 1. GUI entspricht `solver`, Backend entspricht `generator`. Der `generator` erzeugt die Rätsel des monatlichen Releases, der `solver` liefert sie aus; die Release-Anforderung gehört zu beiden Komponenten (`beide`).
