---
titel: 3D Medusa
typ: strategie
tags: [strategie, schwierig, faerbung]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# 3D Medusa

Strategie Nr. 19, Grad [Schwierig](schwierigkeitsgrade.md). Erweitert [Simple Colouring](simple-colouring.md) von einer Ziffer auf alle: Ein Netz aus [Kandidaten](kandidat.md) wird in zwei Farben gefärbt. Eine Farbe ist ganz richtig, die andere ganz falsch.

## Muster

Zwei Kandidaten sind stark verbunden, wenn genau einer von ihnen richtig ist:

- die beiden Kandidaten einer Zelle mit genau zwei Kandidaten,
- die beiden einzigen Plätze einer Ziffer in einem [Haus](haus.md).

Ab einem Kandidaten erhalten stark verbundene Kandidaten abwechselnd die beiden Farben. Alle so erreichten Kandidaten bilden das Netz.

## Begründung und Wirkung

Ist ein Kandidat des Netzes richtig, sind alle seiner Farbe richtig und alle der anderen falsch. Daraus folgen sechs Regeln:

| Regel | Befund | Wirkung |
|---|---|---|
| 1 | Eine Zelle enthält zwei Kandidaten derselben Farbe. | Diese Farbe ist falsch, alle ihre Kandidaten entfallen. |
| 2 | Ein Haus enthält dieselbe Ziffer zweimal in derselben Farbe. | Diese Farbe ist falsch, alle ihre Kandidaten entfallen. |
| 3 | Eine Zelle enthält beide Farben. | Ihre ungefärbten Kandidaten entfallen. |
| 4 | Ein ungefärbter Kandidat sieht dieselbe Ziffer in beiden Farben. | Er entfällt. |
| 5 | Ein ungefärbter Kandidat sieht dieselbe Ziffer in einer Farbe, und seine Zelle enthält die andere Farbe. | Er entfällt. |
| 6 | In einer Zelle ohne gefärbte Kandidaten sieht jeder Kandidat dieselbe Ziffer in derselben Farbe. | Diese Farbe ist falsch, alle ihre Kandidaten entfallen. |

Bei Regel 1, 2 und 6 werden nur die Kandidaten der falschen Farbe entfernt. Die richtige Farbe setzt der nächste Schritt, meist als [Single](singles.md).

## Suchreihenfolge

Die Netze in der Reihenfolge ihres ersten Kandidaten: Zellen zeilenweise, je Zelle Ziffern 1–9. Kandidaten, die schon zu einem Netz gehören, beginnen kein neues; die Farbe 1 hat stets der erste Kandidat. Je Netz gelten die Regeln 1–6 der Reihe nach, die erste mit Wirkung zählt. Regel 3, 4 und 5 entfernen alle betroffenen Kandidaten auf einmal.

Der Schritt nennt neben der Regel die gefärbten Kandidaten je Farbe (`kandidatenfarben`), bei Regel 1 und 6 die Zelle, bei Regel 3 die Zellen, bei Regel 2 das Haus.

## Lösungshilfe

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „3D Medusa“ | keine |
| 2a | „Färbe Kandidaten in zwei Farben: die beiden einer Zelle mit nur zwei Kandidaten verschieden, ebenso die beiden einzigen Plätze einer Ziffer in einem Haus.“ | die Zellen des Netzes |
| 2b | „Von den beiden Farben ist eine ganz richtig und die andere ganz falsch.“ und die Regel, z. B. „In D6 hat eine Farbe zwei Kandidaten, sie ist also falsch. Alle Kandidaten dieser Farbe entfallen.“ | zusätzlich die Kandidaten in zwei Farben, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Alle Testfälle geben die Kandidaten des Ausgangsstands an, weil frühere Strategien schon welche entfernt haben. Ein Testfall je Regel, jeweils das kleinste gefundene Netz:

| Regel | Datei | Ergebnis |
|---|---|---|
| 1 | [19-medusa-zelle-doppelt.json](../../../testdaten/strategien/19-medusa-zelle-doppelt.json) | Eine Farbe hat 1 und 9 in D6. Entfernt: 1 in D6, F8, 4 in D3, E8 und 9 in E3, D6. |
| 2 | [19-medusa-haus-doppelt.json](../../../testdaten/strategien/19-medusa-haus-doppelt.json) | Eine Farbe hat die 8 in H1 und H8. Entfernt: 3 in A1, D2, B8, G9, 6 in D1, 7 in G8 und 8 in H1, H8. |
| 3 | [19-medusa-beide-farben-in-zelle.json](../../../testdaten/strategien/19-medusa-beide-farben-in-zelle.json) | G4 hat 5 und 3 in verschiedenen Farben. Entfernt: 7 in G4. |
| 4 | [19-medusa-beide-farben-gesehen.json](../../../testdaten/strategien/19-medusa-beide-farben-gesehen.json) | B8 sieht die 2 in B1 und in I8, verschieden gefärbt. Entfernt: 2 in B8. |
| 5 | [19-medusa-farbe-und-zelle.json](../../../testdaten/strategien/19-medusa-farbe-und-zelle.json) | D4 sieht die 1 in F4, und die 4 in D4 hat die andere Farbe. Entfernt: 1 in D4. |
| 6 | [19-medusa-zelle-geleert.json](../../../testdaten/strategien/19-medusa-zelle-geleert.json) | Jeder Kandidat von A8 sieht seine Ziffer in derselben Farbe. Entfernt: 3 in A1, D2, F7, 4 in A9, 5 in A7, F9, 7 in F5, D9 und 8 in F1. |

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Simple Colouring](simple-colouring.md)
- [X-Cycles](x-cycles.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [3D Medusa](https://www.sudokuwiki.org/3D_Medusa)
- Sudopedia: [3D Medusa](https://www.sudopedia.org/wiki/3D_Medusa)
