---
id: REQ-0020
titel: Monatliches Release mit Tagesrätseln
epic: EPIC-04
komponente: beide
status: entwurf
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# REQ-0020: Monatliches Release mit Tagesrätseln

Einmal pro Monat erscheint ein Release mit Rätseln für jeden Tag des Monats in den verschiedenen Schwierigkeitsgraden.

## Akzeptanzkriterien

- Ein Release je Monat
- `solver` und `generator` tragen dieselbe Version nach Datum, z. B. `2026.12.0` für die erste Veröffentlichung im Dezember 2026 ([OPL-0068](../../ingest/3_processed/opl/opl-0068-gemeinsame-version-nach-datum.md))
- Je Tag Rätsel in jedem Schwierigkeitsgrad; Grade, deren Strategien noch fehlen, fehlen vorerst auch in der Datei; Extrem gibt es ab Januar 2027 ([OPL-0074](../../ingest/3_processed/opl/opl-0074-extreme-raetsel-in-der-monatsdatei.md))
- Der `generator` erzeugt die Rätsel des Releases, der `solver` liefert sie aus
- Die Rätsel eines Monats liegen in einer JSON-Datei (z. B. `raetsel/2026-12.json`) mit je Tag und Grad dem Rätsel in [Kurzschreibweise](../articles/kurzschreibweise.md) (Feld `raetsel`), ohne Lösung; der `solver` berechnet sie selbst
- Das Feld `strategien` nennt je Rätsel die nötigen [Lösungsstrategien](../articles/loesungsstrategien.md) mit der Anzahl ihrer Schritte, gezählt wie in [REQ-0019](req-0019-raetsel-in-schwierigkeitsgraden.md), z. B. `{ "Singles": 57, "X-Wing": 1 }`; Namen und Reihenfolge wie in der Übersicht. Der `solver` wertet es bisher nicht aus.
- Am Anfang der Datei nennt `erzeugung` Startwert (als Text) und Muster, mit denen der `generator` sie erzeugt hat, z. B. `{ "startwert": "1797453104127411010", "muster": "symmetrisch" }`; gab es Mindestwerte, nennt das Feld `grad` sie, z. B. `["mittel,4,6"]` ([OPL-0070](../../ingest/3_processed/opl/opl-0070-mindestwerte-fuer-die-raetsel-eines-monats.md)). Mit diesen Angaben lässt sie sich genau so neu erzeugen, solange der `generator` dieselben Strategien kennt; Ausnahme sind die extremen Rätsel für Januar und Februar 2027, die vor Nr. 28, 29, 34, 38, 39 und 41 entstanden sind ([OPL-0076](../../ingest/3_processed/opl/opl-0076-umfang-von-cell-und-unit-forcing-chains.md)). Der `solver` liest als Tage nur Schlüssel der Form JJJJ-MM-TT ([OPL-0058](../../ingest/3_processed/opl/opl-0058-startwert-in-der-monatsdatei.md))
- Die Datei wird mit dem Release der App ausgeliefert; erzeugt sind bisher `raetsel/2026-12.json`, `raetsel/2027-01.json` und `raetsel/2027-02.json`, Februar mit `mittel,4,6` und `schwierig,2,4`
- Der `generator` schreibt sie nach `solver/public/raetsel`, mit `--ziel` in ein anderes Verzeichnis; eine vorhandene Datei überschreibt er nur mit `--force`

## Siehe auch

- [EPIC-04 Rätselgenerierung](epics/epic-04-raetselgenerierung.md)
- [Schwierigkeitsgrade](../articles/schwierigkeitsgrade.md)
- [Zusammenspiel von generator und solver](../articles/zusammenspiel-von-generator-und-solver.md)
- [REQ-0027 Tagesrätsel auswählen](req-0027-tagesraetsel-auswaehlen.md)
- [OPL-0004](../../ingest/3_processed/opl/opl-0004-komponenten-zuordnung.md) Zuordnung der Komponenten (geklärt)
- [OPL-0020](../../ingest/3_processed/opl/opl-0020-format-der-raetsel-daten.md) Format und Auslieferung der Rätsel-Daten
- [OPL-0053](../../ingest/3_processed/opl/opl-0053-loesung-in-den-raetsel-daten.md) Lösung in den Rätsel-Daten (ändert OPL-0020)
- [OPL-0054](../../ingest/3_processed/opl/opl-0054-bedienung-und-ausgabe-des-generator.md) Bedienung und Ausgabe des generator
- [OPL-0058](../../ingest/3_processed/opl/opl-0058-startwert-in-der-monatsdatei.md) Startwert in der Monatsdatei

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
