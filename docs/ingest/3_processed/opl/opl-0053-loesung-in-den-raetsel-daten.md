---
id: OPL-0053
titel: Lösung in den Rätsel-Daten
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0053: Lösung in den Rätsel-Daten

## Frage

Enthält die Monatsdatei weiterhin die Lösung jedes Rätsels?

## Kontext

[REQ-0020](../../../wiki/requirements/req-0020-monatliches-release.md) und [OPL-0020](opl-0020-format-der-raetsel-daten.md) sehen je Tag und Grad Rätsel und Lösung vor. Der `solver` liest das Feld `loesung` nicht: Die Lösungshilfe berechnet die Lösung mit dem Backtracking-Löser, den sie für importierte Rätsel ohnehin braucht. Die Frage sollte vor dem Bau des `generator` geklärt sein, weil er diese Datei erzeugt.

Herkunft: Abgleich der Implementierung des `solver` mit den Anforderungen (2026-12-14).

## Optionen

1. Feld `loesung` streichen; der `solver` berechnet die Lösung wie bisher.
2. Feld behalten und im `solver` statt der Berechnung verwenden; für importierte Rätsel bleibt die Berechnung.
3. Feld behalten, aber nur zur Prüfung der Monatsdatei in einem Test verwenden.

**Empfehlung:** Option 1. Die Datei wird kleiner, eine falsche Lösung in den Daten ist ausgeschlossen, und es bleibt bei einem Weg für alle Rätsel.

## Entscheidung

Option 1. Die Monatsdatei enthält je Tag und Grad nur noch das Rätsel (Feld `raetsel`). Ändert insoweit [OPL-0020](opl-0020-format-der-raetsel-daten.md).
