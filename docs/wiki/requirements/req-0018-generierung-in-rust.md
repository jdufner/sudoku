---
id: REQ-0018
titel: Rätselgenerierung in Rust
epic: EPIC-04
komponente: generator
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# REQ-0018: Rätselgenerierung in Rust

Rätsel werden in Rust generiert, weil TypeScript für die aufwändige Generierung zu langsam ist.

## Akzeptanzkriterien

- Der generator erzeugt gültige, eindeutig lösbare Rätsel
- Bedienung auf der Kommandozeile: `generator monat JJJJ-MM` erzeugt die Rätsel eines Monats ([REQ-0020](req-0020-monatliches-release.md)), `generator raetsel` einzelne Rätsel in [Kurzschreibweise](../articles/kurzschreibweise.md), `generator grad <Rätsel>` bestimmt den Grad eines Rätsels ([REQ-0019](req-0019-raetsel-in-schwierigkeitsgraden.md))
- Die Verteilung der Vorgaben ist wählbar (`--muster`):
  - `symmetrisch` (Standard): Um 180° gedreht sind dieselben Zellen belegt
  - `minimal`: Keine Vorgabe ist überflüssig; ohne eine davon hätte das Rätsel mehrere Lösungen
  - `frei`: Weder symmetrisch noch minimal; es werden nur so viele Ziffern entfernt, bis der Grad stimmt und höchstens 32 Vorgaben übrig sind
- Derselbe Startwert (`--startwert`) liefert dieselben Rätsel; ohne Angabe ist er zufällig und wird ausgegeben
- `--grad` gibt bei `monat` Mindestwerte für die Strategien der Rätsel eines Grads vor, in derselben Schreibweise wie bei `raetsel`; findet sich kein passendes Rätsel, entsteht keine Datei ([OPL-0070](../../ingest/3_processed/opl/opl-0070-mindestwerte-fuer-die-raetsel-eines-monats.md))
- `generator --version` nennt die Version, dieselbe wie die des `solver` ([OPL-0068](../../ingest/3_processed/opl/opl-0068-gemeinsame-version-nach-datum.md))

## Siehe auch

- [EPIC-04 Rätselgenerierung](epics/epic-04-raetselgenerierung.md)
- [OPL-0054](../../ingest/3_processed/opl/opl-0054-bedienung-und-ausgabe-des-generator.md) Bedienung und Ausgabe des generator
- [OPL-0058](../../ingest/3_processed/opl/opl-0058-startwert-in-der-monatsdatei.md) Startwert in der Monatsdatei
- [OPL-0065](../../ingest/3_processed/opl/opl-0065-raetsel-mit-mehreren-schwierigen-strategien.md) Rätsel mit mehreren schwierigen Strategien

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
