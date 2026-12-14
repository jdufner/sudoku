---
id: OPL-0045
titel: Version des Spielstands und unlesbare Stände
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0006-spielstand-speichern.md, ../../../wiki/requirements/req-0007-bisherige-spiele.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0045: Version des Spielstands und unlesbare Stände

## Frage

Wie erkennt der `solver` das Format eines gespeicherten Spiels, und was geschieht mit Ständen, die er nicht lesen kann?

## Kontext

Der Spielstand ([REQ-0006](../../../wiki/requirements/req-0006-spielstand-speichern.md), [OPL-0021](opl-0021-speicherung-im-browser.md)) enthielt keine Version. Unlesbare Stände fehlten ohne Meldung unter „Bisherige Spiele“ ([REQ-0007](../../../wiki/requirements/req-0007-bisherige-spiele.md)) und wurden schon beim Ansehen des Rätsels überschrieben.

Herkunft: [Prüfung der Codestruktur des solver](../../../wiki/articles/pruefung-der-codestruktur.md) (2026-12-14).

## Optionen

1. Versionsnummer im Spielstand; Stände ohne Version gelten als Version 1. Unlesbare Stände werden unter „Bisherige Spiele“ gezählt und erst ersetzt, wenn der Spieler das Rätsel neu beginnt.
2. Wie Option 1, unlesbare Stände werden aber zusätzlich aufbewahrt und lassen sich exportieren oder löschen.
3. Keine Version; das Format nur so erweitern, dass ältere Stände lesbar bleiben.

**Empfehlung:** Option 1. Option 2 lohnt sich erst, wenn unlesbare Stände tatsächlich vorkommen.

## Entscheidung

Option 1. Auch Stände einer neueren Version gelten als unlesbar. Ändert sich das Format so, dass ältere Stände nicht mehr lesbar wären, steigt die Version und die App wandelt ältere Stände beim Lesen um.
