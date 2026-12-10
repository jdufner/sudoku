---
id: OPL-0013
titel: Farben beim Zurücksetzen
status: geklaert
quelle: gui-prototyp.html
betrifft: [../../../wiki/requirements/req-0024-zuruecksetzen.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0013: Farben beim Zurücksetzen

## Frage

Sollen die Reset-Funktionen auch die Einfärbungen der Zellen löschen?

## Kontext

Im Prototyp bleiben Farben bei beiden Reset-Funktionen erhalten. Das wurde nicht ausdrücklich entschieden. Quelle: [gui-prototyp.html](../../3_processed/gui-prototyp.html).

## Optionen

1. Farben bleiben
2. Farben werden bei Reset 2 mitgelöscht
3. Eigene dritte Reset-Funktion für Farben

**Empfehlung:** Option 3, weil Farben oft unabhängig von Ziffern genutzt werden.

## Entscheidung

Option 3. Die beiden bestehenden Reset-Funktionen lassen Farben stehen. Eine dritte Funktion „Alle Farben löschen“ entfernt alle Einfärbungen. Sie ist wie die anderen ein Schritt für „Rückgängig“.
