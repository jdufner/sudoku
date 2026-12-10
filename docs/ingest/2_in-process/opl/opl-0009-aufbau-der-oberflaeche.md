---
id: OPL-0009
titel: Aufbau der Oberfläche
status: geklaert
quelle: gui-prototyp.html
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md]
erstellt: 2026-12-10
geklaert: 2026-12-10
---

# OPL-0009: Aufbau der Oberfläche

## Frage

Wie sind Spielfeld, Eingabe und weitere Funktionen angeordnet?

## Kontext

In Variante A standen alle Bereiche in einer Seitenleiste rechts. Der Spieler wünschte Änderungen: Eingabe und Ziffernblock zusammenfassen, alle Bereiche außer dem Ziffernblock einklappbar, einheitliche Überschriften, Eingabe unter das Spielfeld, Kontrollknöpfe zur Seite. Quelle: [gui-prototyp.html](../../3_processed/gui-prototyp.html).

## Optionen

1. Alles in der Seitenleiste
2. Eingabe unter dem Spielfeld, übrige Bereiche einklappbar in der Seitenleiste

**Empfehlung:** Option 2.

## Entscheidung

Option 2. Unter dem Spielfeld liegt der Bereich „Eingabe“ mit Reihenfolge und Modus, darunter dem 3x3-Ziffernblock und seitlich daneben den Kontrollknöpfen Rückgängig, Löschen und Mehrfachauswahl. Die Seitenleiste enthält die einklappbaren Bereiche Hilfe, Darstellung, Hervorhebung, Zurücksetzen, Import / Export und Bisherige Spiele. Alle Bereiche haben denselben Überschriftenstil; nur „Eingabe“ ist nicht einklappbar.
