---
id: OPL-0012
titel: Aufbau der Oberfläche auf dem Handy
status: geklaert
quelle: gui-prototyp.html
betrifft: [../../../wiki/requirements/req-0001-desktop-und-handy.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/articles/handy-prototyp.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0012: Aufbau der Oberfläche auf dem Handy

## Frage

Wie sieht die gewählte Variante A auf dem Handy aus?

## Kontext

REQ-0001 fordert die Bedienung per Touch auf dem Handy. Variante A ist für den Desktop entworfen; Variante B zeigte einen Aufbau für das Handy. Quelle: [gui-prototyp.html](../../3_processed/gui-prototyp.html).

## Optionen

1. Variante A untereinander: Spielfeld, Eingabe, darunter die einklappbaren Bereiche
2. Elemente aus Variante B übernehmen (Ziffernzeile mit Restanzahl, Reiter unten)
3. Eigener Prototyp für das Handy

**Empfehlung:** Option 3, weil das Handy die meisten Spieler betrifft und im Prototyp nicht geprüft wurde.

## Zwischenstand (2026-12-10)

Entschieden ist Option 3: Vor der Festlegung wird ein eigener Prototyp für das Handy (Hochformat, Touch) gebaut. Der Punkt bleibt offen, bis auf dessen Basis entschieden ist.

## Entscheidung

Auf Basis des [Handy-Prototyps](../../3_processed/handy-prototyp.html) (Varianten H1 Variante A gestapelt, H2 Kompakt mit Schublade, H3 Reiter unten) gilt Variante **H3 Reiter unten**, auf dem Handy getestet: Spielfeld oben, darunter ein Bereich, der per Reiterleiste unten zwischen Eingabe, Hilfe, Ansicht und Spiele wechselt. Der Ziffernblock zeigt nicht an, wie oft eine Ziffer noch fehlt. Weitere Anpassungen: [OPL-0014](opl-0014-pause-bei-ansicht-und-spiele.md) und [OPL-0015](opl-0015-listen-unter-spiele.md).
