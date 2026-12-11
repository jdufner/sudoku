---
id: OPL-0020
titel: Format und Auslieferung der Rätsel-Daten
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0020-monatliches-release.md, ../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md, ../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0020: Format und Auslieferung der Rätsel-Daten

## Frage

In welchem Format kommen die Rätsel eines monatlichen Releases zum `solver`, und wie gelangen sie auf das Gerät?

## Kontext

[REQ-0020](../../../wiki/requirements/req-0020-monatliches-release.md) sieht je Monat ein Release mit Rätseln je Tag und Schwierigkeitsgrad vor, [REQ-0027](../../../wiki/requirements/req-0027-tagesraetsel-auswaehlen.md) die Auswahl nach Tag und Grad, [REQ-0003](../../../wiki/requirements/req-0003-offline-faehigkeit.md) das Spielen ohne Netz. Der `generator` existiert noch nicht; bis dahin braucht der `solver` Beispieldaten.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Eine JSON-Datei je Monat (z. B. `raetsel/2026-12.json`) mit je Tag und Grad: Rätsel in Kurzschreibweise und Lösung. Die Datei wird mit dem Release der App ausgeliefert und offline vorgehalten. Bis zum `generator` eine von Hand erstellte Beispieldatei.
2. Wie Option 1, aber die App lädt die Monatsdatei getrennt nach; neue Rätsel ohne neues App-Release.
3. Rätsel fest im Code der App.

**Empfehlung:** Option 1. Sie entspricht REQ-0020 (ein Release je Monat) und ist am einfachsten offline verfügbar.

## Entscheidung

Option 1. Eine JSON-Datei je Monat mit je Tag und Grad Rätsel (Kurzschreibweise) und Lösung, mit dem App-Release ausgeliefert. Bis zum `generator` eine Beispieldatei.
