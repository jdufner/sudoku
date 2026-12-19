---
id: REQ-0016
titel: Gleiche Strategien in solver und generator
epic: EPIC-03
komponente: beide
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# REQ-0016: Gleiche Strategien in solver und generator

solver (TypeScript) und generator (Rust) implementieren dieselben Lösungsstrategien mit gleichem Ergebnis.

## Akzeptanzkriterien

- Für dasselbe Rätsel liefern beide Implementierungen dieselben Lösungsschritte
- Ein Lösungsschritt ist als JSON beschrieben: Strategie (Nr. der Übersicht), gesetzte Werte (Zelle, Ziffer), entfernte Kandidaten (Zelle, Ziffer), beteiligte Häuser und Zellen
- Feste Suchreihenfolge: Strategien in der Reihenfolge der Übersicht, nur Nr. 30 und 31 vor Nr. 27, Nr. 35 vor Nr. 34 und Nr. 28 nach Nr. 41 ([OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md), [OPL-0077](../../ingest/3_processed/opl/opl-0077-umfang-von-death-blossom.md), [OPL-0078](../../ingest/3_processed/opl/opl-0078-umfang-von-forcing-nets.md)); innerhalb einer Strategie Ziffern 1–9, Häuser in der Reihenfolge Zeilen 1–9, Spalten A–I, Blöcke 1–9; der erste Fund ist der Schritt und umfasst alle Eliminierungen dieses Musters
- Hat eine Strategie die Varianten Naked und Hidden, kommt Naked zuerst; Zifferngruppen werden aufsteigend durchsucht (1/2, 1/3, …), Naked Singles nach Ziffer und dann zeilenweise nach Zelle
- Gemeinsame Testfälle (Ausgangsstand und erwarteter Schritt) liegen in `testdaten/strategien/`, je Testfall eine JSON-Datei, und werden von beiden Test-Suites gelesen
- Testfälle und Lösungsschritte verwenden die unten beschriebenen JSON-Felder
- Alle Strategien haben dieselbe Schnittstelle und werden im unten beschriebenen Ablauf angewendet

## Schnittstelle der Strategien

- **Eingabe:** der Stand, also alle gesetzten Ziffern und die Kandidaten jeder Zelle. Kandidaten können schon entfernt sein und werden deshalb nicht neu aus den Ziffern ermittelt.
- **Ausgabe:** ein Schritt oder keiner, wenn die Strategie nichts findet.
- Ein Schritt beschreibt genau ein Muster und setzt eine Ziffer oder entfernt mindestens einen Kandidaten.
- Strategien ändern den Stand nicht. Das übernimmt eine gemeinsame Funktion, die einen Schritt anwendet; beim Setzen einer Ziffer entfernt sie diese auch aus den Kandidaten aller Zellen im selben Haus.
- Strategien setzen einen fehlerfreien Stand voraus. Im `solver` prüft die Lösungshilfe vorher die Ziffern und übergibt ihre eigene Kandidatenliste, nicht die Notizen des Spielers ([REQ-0014](req-0014-schrittweise-hilfe.md)).

## Ablauf

1. Die Strategien in der festen Suchreihenfolge aufrufen, bis eine einen Schritt liefert.
2. Den Schritt anwenden.
3. Wieder bei der ersten Strategie beginnen, bis das Rätsel gelöst ist oder keine Strategie einen Schritt liefert.

Da Singles an erster Stelle stehen, wird nach jedem Schritt zuerst geprüft, ob eine Ziffer gesetzt werden kann. Die Lösungshilfe ruft jeweils nur einen Schritt ab; der `generator` durchläuft den ganzen Ablauf und bestimmt daraus den [Schwierigkeitsgrad](../articles/schwierigkeitsgrade.md).

## JSON-Felder

| Feld | Inhalt |
|---|---|
| `ausgangsstand.ziffern` | Spielfeld in [Kurzschreibweise](../articles/kurzschreibweise.md) |
| `ausgangsstand.kandidaten` | optional, z. B. `{ "A1": [1, 2] }`; fehlt das Feld, gelten die Kandidaten nach den Spielregeln |
| `schritt.strategie` | Nummer der [Übersicht](../articles/loesungsstrategien.md) |
| `schritt.variante` | `naked` oder `hidden`; entfällt bei Strategien ohne Varianten |
| `schritt.haeuser` | beteiligte Häuser, z. B. `Zeile 4`, `Spalte C`, `Block 1`. Bei Nr. 3 und 4 zuerst das Haus, in dem die Ziffer festliegt, dann das der Eliminierung. Bei Naked Pairs, Triples und Quads alle gemeinsamen Häuser der Zellen. Leer bei Naked Singles |
| `schritt.zellen` | Zellen des Musters, zeilenweise sortiert; haben sie verschiedene Aufgaben, in der Reihenfolge der Tabelle unten |
| `schritt.farben` | nur bei Simple Colouring: die Zellen je Farbe, zuerst die Farbe der ersten Zelle |
| `schritt.ziffern` | Ziffern des Musters, aufsteigend |
| `schritt.gesetzt` | gesetzte Werte als Liste von `{ "zelle": "B4", "ziffer": 5 }` |
| `schritt.entfernt` | entfernte Kandidaten im selben Format, sortiert nach Zelle (zeilenweise), dann Ziffer |

Kandidaten, die durch eine gesetzte Ziffer entfallen, stehen nicht in `entfernt`.

Reihenfolge der Häuser und Zellen ab Nr. 6 (festgelegt in [OPL-0050](../../ingest/3_processed/opl/opl-0050-suchreihenfolge-und-json-ab-nr-6.md)):

| Nr. | Strategie | `haeuser` | `zellen` |
|---|---|---|---|
| 6 | BUG+1 | Zeile, Spalte, Block der Zelle | die Zelle |
| 7, 15, 20 | X-Wing, Swordfish, Jellyfish | Linien des Musters, dann kreuzende Linien | zeilenweise |
| 8 | Unique Rectangles 1 | die beiden Blöcke | drei Zellen mit zwei Kandidaten, dann die vierte |
| 9 | Chute Remote Pairs | Blöcke der beiden Zellen, dann der dritte | die beiden Zellen, dann die drei im dritten Block |
| 10, 16 | Y-Wing, XYZ-Wing | Haus von Angel und erstem Flügel, dann mit dem zweiten; bei mehreren das erste | Angel, Flügel |
| 11 | W-Wing | das verbindende Haus | erste Zelle, ihr Platz im Haus, Platz der zweiten, zweite Zelle |
| 12 | Rectangle Elimination | Linie mit zwei Plätzen, Linie der Angel, Block der vierten Ecke | Partner, Angel, Zielzelle |
| 13 | Simple Colouring | Regel 2: Haus mit doppelter Farbe; Regel 4: leer | alle Zellen der Kette, zeilenweise |
| 14 | Naked und Hidden Quads | wie Nr. 2 und 5 | zeilenweise |
| 17 | X-Cycles | je Verbindung ein Haus in der Reihenfolge der Kette, zuletzt das der schließenden; bei einer starken das Haus mit nur zwei Plätzen, sonst das erste gemeinsame | die Kette ab der Startzelle |
| 18 | XY-Chain | je Verbindung das erste gemeinsame Haus, in der Reihenfolge der Kette | die Kette ab der Startzelle |
| 19 | 3D Medusa | Regel 2: Haus mit doppelter Farbe; sonst leer | Regel 1 und 6: die Zelle; Regel 3: die Zellen, zeilenweise; sonst leer. Zusätzlich `regel` und `kandidatenfarben` |
| 21 | Unique Rectangles 2+ | die beiden Blöcke; bei Typ 3 und 4 dazu das geteilte Haus | Boden, Dach, bei Typ 3 die Zelle mit dem Paar. Zusätzlich `regel` mit dem Typ |
| 23 | Extended Unique Rectangles | die beiden Linien, dann die drei kreuzenden | die fünf Zellen zeilenweise, dann die sechste |
| 24 | Hidden Unique Rectangles | die beiden Blöcke, dann die Häuser der starken Verbindungen | Typ 1: Ecke mit zwei Kandidaten, ihre Nachbarecken, Zielzelle; Typ 2: Boden, Dach neben der verbundenen Bodenzelle, Zielzelle. Zusätzlich `regel` mit dem Typ |
| 25 | WXYZ-Wing | die beiden sich schneidenden Häuser | die vier Zellen, zeilenweise |
| 26 | Aligned Pair Exclusion | das Haus des Paars | die beiden Zellen. Zusätzlich `gruppen` mit den ausschließenden Gruppen |
| 27 | Grouped X-Cycles | wie bei Nr. 17, je Verbindung zweier Glieder | alle Zellen der Kette ab der Startzelle, jede einmal. Zusätzlich `kette` mit den Zellen je Glied |
| 28 | Forcing Nets | das Haus ohne Platz für eine Ziffer; leer, wenn eine Zelle ohne Kandidaten bliebe | die Zelle der Annahme, dann die der Folgen, dann die Zelle ohne Kandidaten; jede einmal. Zusätzlich `folgen` mit den Kandidaten, die der Reihe nach stünden (mit `haus`, wenn es dort der einzige Platz ist, sonst ist es der einzige Kandidat der Zelle), und `widerspruch` mit `zelle` oder mit `haus` und `ziffer` |
| 29 | Exocet | die drei Querlinien: durch die freie Zelle neben der Basis, dann durch die Zielzellen | die beiden Basiszellen, dann die beiden Zielzellen |
| 30, 31 | Finned X-Wing, Finned Swordfish | Linien des Musters, kreuzende Linien, Block der Flossen | Ecken und Flossen, zeilenweise. Zusätzlich `flossen` |
| 32 | Alternating Inference Chains | wie bei Nr. 17, aber nur für Verbindungen zwischen zwei Zellen | die Zellen der Kette ab der Startzelle, jede einmal. Zusätzlich `kandidatenkette` mit den Kandidaten der Kette |
| 33 | Almost Locked Sets | je Gruppe mit mehr als einer Zelle ihr Haus | die Zellen der ersten, dann der zweiten Gruppe. Zusätzlich `gruppen` mit beiden Gruppen |
| 34 | Death Blossom | je Blatt mit mehr als einer Zelle sein Haus | die Stammzelle, dann die Zellen der Blätter. Zusätzlich `gruppen` mit den Blättern in der Reihenfolge der Kandidaten der Stammzelle |
| 35 | Sue-De-Coq | die Linie, der Block | die Zellen im Schnitt, dann nur in der Linie, dann nur im Block. Zusätzlich `gruppen` mit den drei Teilen |
| 38 | Cell Forcing Chains | keine | die Zellen aller Ketten in ihrer Reihenfolge, jede einmal, zuerst die Startzelle. Zusätzlich `ketten` mit den Kandidaten je Kette, vom Startkandidaten bis zur gemeinsamen Folge |
| 39 | Unit Forcing Chains | das Haus der drei Plätze | wie bei Nr. 38, zuerst der erste Platz. Zusätzlich `ketten` |
| 41 | Quad Forcing Chains | wie bei Nr. 38, wenn die Ketten in einer Zelle beginnen, sonst wie bei Nr. 39 | wie bei Nr. 38 oder 39. Zusätzlich `ketten` |

## Siehe auch

- [EPIC-03 Lösungsstrategien](epics/epic-03-loesungsstrategien.md)
- [Lösungsstrategien](../articles/loesungsstrategien.md)
- [Zusammenspiel von generator und solver](../articles/zusammenspiel-von-generator-und-solver.md)
- [OPL-0017](../../ingest/3_processed/opl/opl-0017-format-eines-loesungsschritts.md) Format und Reihenfolge eines Lösungsschritts
- [OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md) Suchreihenfolge innerhalb einer Strategie
- [OPL-0047](../../ingest/3_processed/opl/opl-0047-json-felder-eines-loesungsschritts.md) JSON-Felder eines Lösungsschritts
- [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md) Kandidaten der Lösungshilfe und Notizen des Spielers
- [OPL-0057](../../ingest/3_processed/opl/opl-0057-suche-nach-ketten.md) Suche nach Ketten
- [OPL-0066](../../ingest/3_processed/opl/opl-0066-umfang-der-extremen-strategien.md) Umfang der extremen Strategien und Suchreihenfolge

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
