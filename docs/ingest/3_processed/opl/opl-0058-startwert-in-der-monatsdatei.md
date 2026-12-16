---
id: OPL-0058
titel: Startwert in der Monatsdatei
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0020-monatliches-release.md, ../../../wiki/requirements/req-0018-generierung-in-rust.md]
erstellt: 2026-12-16
geklaert: 2026-12-16
---

# OPL-0058: Startwert in der Monatsdatei

## Frage

Wo wird der Startwert festgehalten, mit dem der `generator` eine Monatsdatei erzeugt hat?

## Kontext

Der Startwert und das Muster legen die Rätsel eines Monats fest ([OPL-0054](opl-0054-bedienung-und-ausgabe-des-generator.md)). Bisher gab der `generator` den Startwert nur auf der Konsole aus. Ohne ihn lässt sich eine Datei nicht genau so neu erzeugen, etwa um nach einer Änderung am `generator` zu prüfen, ob er noch dieselben Rätsel liefert.

Herkunft: Frage des Menschen nach der ersten Erzeugung von 2026-12 und 2027-01 (2026-12-16).

## Optionen

1. In der Monatsdatei.
2. Im Wiki-Log bei jeder Erzeugung, von Hand.
3. In der Commit-Nachricht.

**Empfehlung:** Option 1. Startwert und Datei bleiben zusammen, und nichts muss von Hand nachgetragen werden.

## Entscheidung

Option 1. Am Anfang der Datei steht `"erzeugung": { "startwert": "…", "muster": "…" }`, der Startwert als Text, weil JavaScript Zahlen über 2^53 nicht genau darstellt. Das Muster steht dabei, weil es zum Neuerzeugen ebenso nötig ist. Der `solver` liest als Tage nur Schlüssel der Form JJJJ-MM-TT.
