---
id: OPL-0067
titel: Umbenennung der Schwierigkeitsgrade
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/schwierigkeitsgrade.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0067: Umbenennung der Schwierigkeitsgrade

## Frage

Der Grad „Schwierig“ (Nr. 6–16) soll „Mittel“ heißen, der Grad „Teuflisch“ (Nr. 17–26) „Schwierig“. Wie weit reicht die Umbenennung, und was geschieht mit gespeicherten Spielen?

## Kontext

„Schwierig“ wechselt die Bedeutung. Der Grad gehört zur Kennung eines gespeicherten Tagesrätsels, z. B. `2026-12-05.schwierig` ([REQ-0006](../../../wiki/requirements/req-0006-spielstand-speichern.md)). Ohne Umwandlung gehörte ein altes schwieriges Spiel zum bisher teuflischen Rätsel des Tages, und alte teuflische Spiele wären unlesbar.

Herkunft: Anweisung des Menschen (2026-12-18).

## Optionen

1. Überall umbenennen: Code, Monatsdateien, Anzeige und Wiki; gespeicherte Spiele werden umgewandelt.
2. Nur die Anzeige ändern; intern bleiben `schwierig` und `teuflisch`.

**Empfehlung:** Option 1. Bei Option 2 bedeutet `schwierig` im Code dauerhaft etwas anderes als in der Anzeige.

## Entscheidung

Option 1:

- Grade: Leicht (Nr. 1–5), Mittel (6–16), Schwierig (17–26), Extrem (27–41), Letzter Ausweg (42)
- Der Spielstand erhält Version 2 ([OPL-0045](opl-0045-version-des-spielstands.md)). Beim Start wandelt die App Stände der Version 1 um und legt sie unter der neuen Kennung ab.
- Die Rätsel der Monatsdateien bleiben gleich, nur die Schlüssel ändern sich
- Geklärte offene Punkte, Log und Rohquellen bleiben unverändert. Bis OPL-0065 meint „schwierig“ dort den heutigen Grad „Mittel“ und „teuflisch“ den heutigen Grad „Schwierig“.
