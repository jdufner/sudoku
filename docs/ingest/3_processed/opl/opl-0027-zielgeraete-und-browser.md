---
id: OPL-0027
titel: Zielgeräte, Bildschirmformate und Browser
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0001-desktop-und-handy.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0027: Zielgeräte, Bildschirmformate und Browser

## Frage

Ab welcher Breite gilt der Desktop-Aufbau, wie werden Tablet und Querformat behandelt, und welche Browser werden unterstützt?

## Kontext

[REQ-0001](../../../wiki/requirements/req-0001-desktop-und-handy.md) und [REQ-0026](../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md) legen den Aufbau für Desktop (Variante A) und Handy im Hochformat (Variante H3) fest. Offen sind die Umschaltgrenze, Tablets, das Handy im Querformat und die Browser.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Unter 768 px Breite Handy-Aufbau, darüber Desktop-Aufbau (Tablet hoch: Handy, Tablet quer: Desktop). Handy quer ohne eigenen Aufbau. Unterstützt: aktuelle Versionen von Chrome, Edge, Firefox und Safari (auch iOS).
2. Wie Option 1, aber mit eigenem Aufbau für das Handy im Querformat (Spielfeld links, Bereich rechts).

**Empfehlung:** Option 1. Deckt die Prototypen ab; ein Querformat-Aufbau lässt sich später ergänzen.

## Entscheidung

Option 1. Unter 768 px Breite Handy-Aufbau, darüber Desktop-Aufbau; Handy im Querformat ohne eigenen Aufbau; aktuelle Chrome, Edge, Firefox und Safari (auch iOS).
