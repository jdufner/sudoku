---
id: OPL-0008
titel: Mehrere Zellen markieren und gleichzeitig bearbeiten
status: geklaert
quelle: gui-prototyp.html
betrifft: [../../../wiki/requirements/req-0023-mehrere-zellen-markieren.md, ../../../wiki/requirements/req-0005-rueckgaengig.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0008: Mehrere Zellen markieren und gleichzeitig bearbeiten

## Frage

Wie markiert der Spieler mehrere Zellen, um z. B. eine Farbe oder einen Kandidaten gleichzeitig zu setzen?

## Kontext

Der Spieler wünschte eine Möglichkeit, Zellen zu markieren und gleichzeitig z. B. eine Farbe oder einen Kandidaten zu setzen. Quelle: [gui-prototyp.html](../../3_processed/gui-prototyp.html).

## Optionen

1. Markieren durch Ziehen, Strg+Klick, Umschalt+Pfeil und einen Schalter „Mehrfachauswahl“ für Touch; die Eingabe wirkt auf alle markierten Zellen
2. Nur ein Schalter „Mehrfachauswahl“

**Empfehlung:** Option 1.

## Entscheidung

Option 1. Haben alle markierten Zellen die Eingabe schon, wird sie entfernt, sonst überall gesetzt. Die Änderung ist ein Schritt für „Rückgängig“. Bei „Ziffer → Zelle“ setzt Überstreichen die Eingabe in jede berührte Zelle; ob gesetzt oder entfernt wird, entscheidet die erste Zelle.
