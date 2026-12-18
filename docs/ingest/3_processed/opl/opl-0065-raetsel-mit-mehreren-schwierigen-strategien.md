---
id: OPL-0065
titel: Rätsel mit mehreren schwierigen Strategien
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0018-generierung-in-rust.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0065: Rätsel mit mehreren schwierigen Strategien

## Frage

Wie erzeugt der `generator` Rätsel, die mehrere schwierige Strategien nutzen?

## Kontext

Der Grad richtet sich nur nach der schwierigsten Strategie ([OPL-0002](opl-0002-schwierigkeitsgrad-eines-raetsels.md)). In einer Stichprobe von 730 symmetrischen schwierigen Rätseln nutzten 52 % nur eine einzige Strategie ab Nr. 6, 21 % mindestens drei verschiedene.

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

1. Nur die Anzahl verschiedener Strategien vorgeben.
2. Je Grad die Anzahl verschiedener Strategien und die Anzahl aller Anwendungen vorgeben, mehrere Grade kombinierbar (Vorschlag des Menschen).

**Empfehlung:** Option 2; sie trennt Vielfalt von Länge.

## Entscheidung

Option 2 als neuer Befehl `raetsel` mit `--grad GRAD[,VERSCHIEDENE[,GESAMT]]` und `--anzahl`:

- Beide Zahlen sind Mindestwerte; `GESAMT` zählt jede Anwendung, auch mehrfach dieselbe Strategie
- Ohne Zahlen genügt eine Strategie des Grads, ohne `GESAMT` gilt die Zahl der verschiedenen
- Mehrere `--grad` gelten zugleich für jedes Rätsel; der höchste genannte Grad ist der des Rätsels
- `GESAMT` kleiner als `VERSCHIEDENE` wird abgewiesen; findet sich lange kein passendes Rätsel, bricht das Programm ab
- Die Tagesrätsel (`monat`) bleiben vorerst unverändert
