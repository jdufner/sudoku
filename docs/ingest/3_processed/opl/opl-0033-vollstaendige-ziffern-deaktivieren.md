---
id: OPL-0033
titel: Vollständige Ziffern deaktivieren
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0028-vollstaendige-ziffern-deaktivieren.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-13
geklaert: 2026-12-13
---

# OPL-0033: Vollständige Ziffern deaktivieren

## Frage

Wann genau und in welchen Modi wird die Taste einer Ziffer deaktiviert, die 9-mal auf dem Spielfeld steht?

## Kontext

Neue Anforderung des Menschen (2026-12-13): „Buttons deaktivieren, wenn 9 Zellen gesetzt sind.“ Offen war, ob Ziffern in einem Regelkonflikt mitzählen und ob die Regel auch im Modus Kandidat gilt.

## Optionen

Zählweise:

1. Nur wenn die Ziffer 9-mal und ohne Regelkonflikt steht
2. Immer ab 9 gesetzten Zellen, auch mit Regelkonflikt

Modi:

1. Ziffer und Kandidat
2. Nur Ziffer

**Empfehlung:** Jeweils Option 1. Eine deaktivierte Taste bedeutet dann verlässlich „Ziffer fertig“, und eine fertige Ziffer kann kein Kandidat mehr sein.

## Entscheidung

Jeweils Option 1. Die Taste wird deaktiviert, wenn die Ziffer 9-mal ohne Regelkonflikt steht, in den Modi Ziffer und Kandidat und ebenso für die Tasten 1–9 der Tastatur.
