---
id: OPL-0055
titel: Umfang der teuflischen Strategien
status: geklaert
quelle: "-"
betrifft: [../../../wiki/articles/loesungsstrategien.md, ../../../wiki/articles/x-cycles.md, ../../../wiki/requirements/req-0015-loesungsstrategien-implementieren.md]
erstellt: 2026-12-16
geklaert: 2026-12-16
---

# OPL-0055: Umfang der teuflischen Strategien

## Frage

Welche Varianten gehören zu den teuflischen Strategien Nr. 17–26 (ohne Nr. 22, siehe [OPL-0056](opl-0056-umfang-von-nr-22.md))?

## Kontext

Die [Übersicht](../../../wiki/articles/loesungsstrategien.md) verlinkt je Strategie eine Seite bei SudokuWiki. Dort stehen neben dem Grundmuster weitere, teils erst 2024–2026 ergänzte Varianten. Der Umfang bestimmt, welche Rätsel als „teuflisch“ gelten. Für die schwierigen Strategien galt nur das Grundmuster ([OPL-0049](opl-0049-umfang-der-schwierigen-strategien.md)).

Herkunft: Beginn der teuflischen Strategien (2026-12-16).

## Optionen

1. Grundmuster:
   - 17 X-Cycles: Nice-Loop-Regeln 1–3, ohne gruppierte Zellen
   - 18 XY-Chain: offene Ketten, ohne geschlossene
   - 19 3D Medusa: Regeln 1–6, ohne Regel 7
   - 20 Jellyfish: Grundform
   - 21 Unique Rectangles 2+: Typ 2, 3 (mit Paar) und 4, jeweils auch die Lagen 2b, 3b und 4B; ohne 2C, 2D, Typ 3 mit Tripeln und Typ 5
   - 23 Extended Unique Rectangles: Typ 1
   - 24 Hidden Unique Rectangles: Typ 1, 2 und 2b
   - 25 WXYZ-Wing: Typ 1 in der allgemeinen Form
   - 26 Aligned Pair Exclusion: Typ 1, Zellpaar im selben Haus, ausgeschlossen durch Zellen mit zwei Kandidaten und Almost Locked Sets bis 3 Zellen
2. Alle Varianten, die SudokuWiki beschreibt.
3. Noch kleiner: je Strategie nur die häufigste Form.

**Empfehlung:** Option 1, wie bei den schwierigen Strategien. Weitere Varianten lassen sich später ergänzen, ändern dann aber den Grad einzelner Rätsel.

## Entscheidung

Option 1. Umgesetzt wird Strategie für Strategie: je Strategie Artikel mit Testfällen, `solver`, `generator` und Texte der Lösungshilfe, dann ein Commit. Die Monatsdatei erhält den Grad „teuflisch“, sobald Nr. 17–26 vollständig sind.
