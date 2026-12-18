---
id: OPL-0070
titel: Mindestwerte für die Rätsel eines Monats
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0018-generierung-in-rust.md, ../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0070: Mindestwerte für die Rätsel eines Monats

## Frage

1. Wofür gilt `--grad GRAD[,VERSCHIEDENE[,GESAMT]]` beim Befehl `monat`?
2. Was geschieht, wenn sich für einen Tag kein passendes Rätsel findet?
3. Welche Monate werden neu erzeugt?

## Kontext

Der Befehl `raetsel` kennt die Option schon; dort gelten mehrere Angaben zugleich für jedes Rätsel ([OPL-0065](opl-0065-raetsel-mit-mehreren-schwierigen-strategien.md)). Ein Monat enthält dagegen je Tag ein Rätsel jedes Grads. Damit sich die Datei genau so neu erzeugen lässt ([OPL-0058](opl-0058-startwert-in-der-monatsdatei.md)), müssen die Mindestwerte mit unter `erzeugung` stehen.

Gemessen für je 10 symmetrische Rätsel: `mittel,3,5` 4 s, `mittel,4,6` 14 s, `mittel,5,8` über 110 s, `schwierig,2,4` 3 s, `schwierig,3,5` 5 s.

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

Zu Frage 1:

- a) Jede Angabe gilt nur für das Tagesrätsel dieses Grads, z. B. `--grad mittel,4,6 --grad schwierig,2,4`. Grade ohne Angabe entstehen wie bisher.
- b) Zusätzlich Kombinationen, z. B. ein schwieriges Rätsel mit mindestens 3 mittleren Strategien. Dafür ist eine neue Schreibweise nötig.

Zu Frage 2:

- a) Abbruch mit Meldung nach der Höchstzahl der Versuche; es wird keine Datei geschrieben.
- b) Für diesen Tag die Mindestwerte lockern.

Zu Frage 3:

- a) Nur künftige Monate, ab Februar 2027.
- b) Auch Januar 2027; die Werte sind dann festzulegen.

**Empfehlung:** 1a, 2a und 3a. Einfach zu bedienen, und die Datei hält immer, was die Angaben versprechen.

## Entscheidung

1a, 2a und 3a:

- `monat` kennt `--grad` in derselben Schreibweise wie `raetsel`, je Grad höchstens einmal; die Angabe gilt nur für die Rätsel dieses Grads
- Findet sich für einen Tag in 30.000 Versuchen kein Rätsel, bricht das Programm ab, ohne eine Datei zu schreiben
- `erzeugung` nennt die Angaben im Feld `grad`, z. B. `["mittel,4,6", "schwierig,2,4"]`; ohne Angaben fehlt das Feld
- Dezember 2026 und Januar 2027 bleiben, wie sie sind
