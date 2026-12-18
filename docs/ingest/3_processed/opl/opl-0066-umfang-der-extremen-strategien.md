---
id: OPL-0066
titel: Umfang der extremen Strategien
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/loesungsstrategien.md, ../../../wiki/requirements/req-0015-loesungsstrategien-implementieren.md, ../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md, ../../../wiki/requirements/req-0019-raetsel-in-schwierigkeitsgraden.md]
erstellt: 2026-12-18
geklaert: 2026-12-18
---

# OPL-0066: Umfang der extremen Strategien

## Frage

1. Welche der extremen Strategien Nr. 27–41 werden umgesetzt, und in welchen Varianten?
2. Werden Finned X-Wing und Finned Swordfish (Nr. 30, 31) vor Grouped X-Cycles (Nr. 27) gesucht?

## Kontext

Nr. 1–21 und 23–26 sind umgesetzt; es folgt der Grad „Extrem“ ([Übersicht](../../../wiki/articles/loesungsstrategien.md)). [REQ-0015](../../../wiki/requirements/req-0015-loesungsstrategien-implementieren.md) verlangt alle 42 Strategien. Der Umfang bestimmt, welche Rätsel als „extrem“ gelten; führt keine Strategie zur Lösung, ist der Grad „unbekannt“. Bei den schwierigen und teuflischen Strategien galt nur das Grundmuster ([OPL-0049](opl-0049-umfang-der-schwierigen-strategien.md), [OPL-0055](opl-0055-umfang-der-teuflischen-strategien.md)).

Zur Reihenfolge: Gesucht wird nach der Nummer. Ein Finned X-Wing ist zugleich eine Kette aus zwei starken Verbindungen einer Ziffer, bei der die Finnen mit ihrer Ecke eine Gruppe bilden, also ein Grouped X-Cycle. Nr. 27 fände daher jede seiner Eliminierungen zuerst, und Nr. 30 käme nie als Tipp vor. Für Finned Swordfish gilt das nur in einem Teil der Fälle.

Die Varianten unten sind ein Vorschlag aus Vorwissen; beim Schreiben der Artikel werden sie mit SudokuWiki abgeglichen.

Herkunft: Beginn der extremen Strategien (2026-12-18).

## Optionen

Zu Frage 1:

1. Gut erklärbare Muster zuerst, jeweils nur das Grundmuster:
   - 27 Grouped X-Cycles: Regeln 1–3 wie bei [X-Cycles](../../../wiki/articles/x-cycles.md), mit Gruppen aus 2 oder 3 Zellen in Block und Linie
   - 30 Finned X-Wing und 31 Finned Swordfish: Finnen in einem Block, auch wenn die Ecke bei den Finnen fehlt (Sashimi)
   - 32 Alternating Inference Chains: Ketten über mehrere Ziffern mit einzelnen Zellen, ohne Gruppen und Almost Locked Sets
   - 33 Almost Locked Sets: zwei Mengen mit einer gemeinsamen exklusiven Ziffer (ALS-XZ)
   - 35 Sue-De-Coq: Grundform mit 2 oder 3 Zellen im Schnitt von Block und Linie
   - Zurückgestellt wie Nr. 22: 28 Forcing Nets, 29 Exocet, 34 Death Blossom, 36–39 und 41 Forcing Chains, 40 Pattern Overlay
2. Alle Strategien Nr. 27–41.
3. Nur Nr. 27, 30 und 31, also Muster mit einer einzigen Ziffer.

Zu Frage 2:

- a) Nr. 30 und 31 vor Nr. 27 suchen; die Nummern bleiben.
- b) Streng nach Nummer; Nr. 30 entfällt dann, weil sie nie vorkäme.

**Empfehlung:** Option 1 mit a). Die zurückgestellten Strategien sind aufwendig oder als Tipp kaum nachvollziehbar. Einige Rätsel bleiben dadurch „unbekannt“, und spätere Ergänzungen machen sie erst „extrem“. Mit a) erhält der Spieler das anschaulichere Muster; am Grad ändert die Reihenfolge nichts, weil alle drei „extrem“ sind.

## Entscheidung

Option 1 mit a). Umgesetzt werden Nr. 27, 30, 31, 32, 33 und 35 im Grundmuster; Nr. 28, 29, 34 und 36–41 sind zurückgestellt. Nr. 30 und 31 werden vor Nr. 27 gesucht, die Suchreihenfolge im Grad „Extrem“ ist also 30, 31, 27, 32, 33, 35.
