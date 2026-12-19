---
id: OPL-0078
titel: Umfang von Forcing Nets
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/forcing-nets.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0078: Umfang von Forcing Nets

## Frage

1. Wonach suchen Forcing Nets: nur nach Widersprüchen oder auch nach gemeinsamen Folgen?
2. An welcher Stelle werden sie gesucht?
3. Gibt es eine Obergrenze für die Länge eines Netzes?

## Kontext

[OPL-0066](opl-0066-umfang-der-extremen-strategien.md) hatte Nr. 28 zurückgestellt, weil sie als Tipp kaum nachvollziehbar schien. SudokuWiki sucht Widersprüche und merkt an, dass Forcing Nets die meisten späteren Strategien verdrängen. Sudopedia lässt auch gemeinsame Folgen mehrerer Annahmen zu.

Gemessen an 96.000 zufälligen minimalen Rätseln: Ohne Nr. 28 blieben 284 ungelöst, mit ihr keines. Mit einer Obergrenze von 6 Folgen je Schritt wären 232 der 284 lösbar, mit 8 sind es 280, mit 10 sind es 282; das längste Netz hatte 11. Das mit „???“ markierte Rätsel der Sammlung bleibt ungelöst, auch ohne Grenze.

Herkunft: Auftrag des Menschen, Nr. 28 zu messen und umzusetzen (2026-12-19).

## Optionen

Zu Frage 1:

- a) Nur Widersprüche aus der Annahme, dass ein Kandidat stimmt.
- b) Auch gemeinsame Folgen mehrerer Annahmen.

Zu Frage 2:

- a) Nach allen anderen extremen Strategien.
- b) Nach der Nummer, also gleich nach Nr. 27.

Zu Frage 3:

- a) Keine Obergrenze; gewählt wird immer das kürzeste Netz.
- b) Höchstens 8 Folgen.

## Entscheidung

1a, 2a und 3a. Das LLM hat es bei der Umsetzung so gewählt: 1a nach dem Grundsatz aus OPL-0066, jeweils nur das Grundmuster umzusetzen; 2a, damit die anschaulicheren Strategien als Tipp erhalten bleiben; 3a, weil lange Netze selten sind und der Spieler sonst gar keinen Tipp bekäme. Die Suchreihenfolge im Grad „Extrem“ ist damit 30, 31, 27, 32, 33, 35, 34, 38, 39, 41, 28.
