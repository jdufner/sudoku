---
id: OPL-0074
titel: Extreme Rätsel in der Monatsdatei
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md, ../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0074: Extreme Rätsel in der Monatsdatei

## Frage

1. Ab welchem Monat enthält die Monatsdatei extreme Rätsel?
2. Wie bleiben die schon erzeugten Rätsel dabei unverändert?

## Kontext

Alle vorgesehenen extremen Strategien sind umgesetzt ([OPL-0066](opl-0066-umfang-der-extremen-strategien.md)). Dezember 2026 bis Februar 2027 sind schon veröffentlicht, aber ohne extreme Rätsel. Der `generator` zieht alle Zufallszahlen eines Monats aus einer Folge; ein zusätzliches Rätsel je Tag würde deshalb alle folgenden Rätsel ändern und Spielstände ihrem Rätsel entziehen.

Der `solver` zeigt je Tag die Grade, die die Datei enthält.

Herkunft: Abschluss der extremen Strategien (2026-12-19).

## Optionen

Zu Frage 1:

- a) Ab Januar 2027; Januar und Februar werden ergänzt, der laufende Dezember bleibt.
- b) Auch Dezember 2026 ergänzen.
- c) Erst ab März 2027.

Zu Frage 2:

- a) Die extremen Rätsel entstehen erst, wenn alle anderen des Monats fertig sind.
- b) Eigener Startwert für die extremen Rätsel.

**Empfehlung:** 1a und 2a. Beides kommt ohne neue Angaben unter `erzeugung` aus.

## Entscheidung

1a und 2a. Die Dateien lassen sich weiter mit ihren Angaben neu erzeugen; bei Dezember 2026 kämen dabei extreme Rätsel hinzu, die übrigen blieben gleich.
