---
id: OPL-0054
titel: Bedienung und Ausgabe des generator
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0018-generierung-in-rust.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md, ../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0054: Bedienung und Ausgabe des generator

## Frage

Wie wird der `generator` bedient, wo legt er die Rätsel ab, wie weit geht die erste Ausbaustufe, und wie sind die Vorgaben verteilt?

## Kontext

[REQ-0018](../../../wiki/requirements/req-0018-generierung-in-rust.md) verlangt nur gültige, eindeutig lösbare Rätsel. Das Format der Monatsdatei steht fest ([OPL-0020](opl-0020-format-der-raetsel-daten.md), [OPL-0053](opl-0053-loesung-in-den-raetsel-daten.md)).

Herkunft: Fragen vor Beginn der Implementierung des `generator` (2026-12-14).

## Optionen

1. Bedienung: Kommandozeile, interaktiv im Terminal oder Weboberfläche.
2. Ablage: direkt in `solver/public/raetsel`, eigener Ausgabeordner oder Standardausgabe.
3. Umfang: nur REQ-0018, zusätzlich die leichten Strategien oder Strategien Nr. 1–16 samt Monatsdatei.
4. Vorgaben: punktsymmetrisch, minimal oder ohne Vorgabe.

**Empfehlung:** Kommandozeile, direkt im `solver`, bis zur Monatsdatei, punktsymmetrisch.

## Entscheidung

- Bedienung auf der Kommandozeile
- Ablage direkt in `solver/public/raetsel`; vorhandene Dateien werden nur mit `--force` überschrieben
- Umfang bis zur Monatsdatei mit den Graden Leicht und Schwierig; die übrigen Grade fehlen in der Datei, bis ihre Strategien umgesetzt sind
- Die Verteilung der Vorgaben ist wählbar: `symmetrisch` (Standard), `minimal` oder `frei`

Bei der Umsetzung ergänzt: Für `frei` gilt eine Höchstzahl von 32 Vorgaben, weil sonst schon ein fast volles Spielfeld als leichtes Rätsel gälte.
