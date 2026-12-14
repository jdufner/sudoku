---
id: OPL-0046
titel: Suchreihenfolge innerhalb einer Strategie
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md, ../../../wiki/articles/loesungsstrategien.md, ../../../wiki/articles/singles.md, ../../../wiki/articles/naked-und-hidden-pairs.md, ../../../wiki/articles/naked-und-hidden-triples.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0046: Suchreihenfolge innerhalb einer Strategie

## Frage

In welcher Reihenfolge werden die beiden Varianten (Naked, Hidden) einer Strategie und Muster mit mehreren Ziffern gesucht?

## Kontext

[REQ-0016](../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) legt innerhalb einer Strategie fest: Ziffern 1–9, dann Häuser. Das lässt bei [Singles](../../../wiki/articles/singles.md), [Pairs](../../../wiki/articles/naked-und-hidden-pairs.md) und [Triples](../../../wiki/articles/naked-und-hidden-triples.md) offen:

- ob Naked oder Hidden zuerst gesucht wird
- wie Zifferngruppen (Paare, Tripel) geordnet sind
- in welcher Reihenfolge Naked Singles gefunden werden, da sie an kein Haus gebunden sind

Die Reihenfolge bestimmt, welchen Schritt die Lösungshilfe zeigt und ob beide Implementierungen dieselben Schritte liefern. Auf den Schwierigkeitsgrad hat sie keinen Einfluss.

Herkunft: Anlegen der Artikel zu den leichten Strategien (2026-12-14).

## Optionen

1. Immer erst alle Naked-, dann alle Hidden-Muster. Zifferngruppen aufsteigend (1/2, 1/3, …), je Gruppe die Häuser. Naked Singles nach Ziffer, dann Zellen zeilenweise.
2. Wie Option 1, aber bei Singles Hidden vor Naked. Hidden Singles, vor allem in Blöcken, sind für Spieler ohne notierte Kandidaten meist leichter zu sehen.
3. Je Zifferngruppe und Haus erst Naked, dann Hidden.

**Empfehlung:** Option 1. Sie folgt der Reihenfolge in den Namen der Strategien und ist für alle drei gleich. Die Artikel und Testfälle sind danach aufgebaut; bei Option 2 wäre der Testfall zum Naked Single neu zu wählen, weil es in seinem Ausgangsstand auch Hidden Singles gibt (z. B. die 6 in Spalte A).

## Entscheidung

Option 1. Naked vor Hidden, einheitlich für Singles, Pairs und Triples. Zifferngruppen aufsteigend, je Gruppe die Häuser; Naked Singles nach Ziffer, dann Zellen zeilenweise.
