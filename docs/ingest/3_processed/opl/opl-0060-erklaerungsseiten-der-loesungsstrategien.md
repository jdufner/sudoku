---
id: OPL-0060
titel: Erklärungsseiten der Lösungsstrategien
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md]
erstellt: 2026-12-16
geklaert: 2026-12-16
---

# OPL-0060: Erklärungsseiten der Lösungsstrategien

## Frage

Der Mensch verlangt vor der Veröffentlichung für jede Lösungsstrategie eine Erklärungsseite mit mindestens 2 Beispielen; zeigt ein Tipp eine Strategie, soll ein Link darauf verweisen. Wo liegen die Seiten, woher kommt der Text, wie werden die Beispiele gezeigt, und wie viele gibt es bei Strategien mit Varianten?

## Kontext

Jede umgesetzte Strategie hat einen Wiki-Artikel mit Muster, Begründung, Wirkung und Testfällen. Die Artikel enthalten auch Abschnitte für Entwickler (Suchreihenfolge, JSON-Testfälle). Viele Strategien haben nur einen Testfall.

Herkunft: Anweisung des Menschen vor der Veröffentlichung auf GitHub Pages (2026-12-16).

## Optionen

1. Ort: Seiten in der App, offline nutzbar — oder Link auf den Wiki-Artikel auf GitHub.
2. Text: beim Build aus den Wiki-Artikeln übernommen, ohne Abschnitte für Entwickler — oder eigene Texte für Spieler.
3. Beispiele: Spielfeld als Bild mit der Hervorhebung der Lösungshilfe — oder zusätzlich ein Knopf zum Ausprobieren.
4. Anzahl: eins je Variante, mindestens 2 — oder 2 insgesamt.

**Empfehlung:** Jeweils die erste Möglichkeit.

## Entscheidung

Jeweils die erste Möglichkeit: Seiten in der App, Text aus den Wiki-Artikeln, Spielfeld als Bild, ein Beispiel je Variante und mindestens 2. Die Beispiele sind die Testfälle der Artikel; fehlende werden mit dem `generator` gesucht. Festgehalten in [REQ-0030](../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md).
