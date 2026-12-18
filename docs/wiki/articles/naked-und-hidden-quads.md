---
titel: Naked Quads und Hidden Quads
typ: strategie
tags: [strategie, mittel, quad]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Naked Quads und Hidden Quads

Strategie Nr. 14, Grad [Mittel](schwierigkeitsgrade.md). Vier Ziffern belegen gemeinsam vier Zellen eines [Hauses](haus.md). Die Strategie erweitert [Naked Triples und Hidden Triples](naked-und-hidden-triples.md) um eine Ziffer und eine Zelle.

## Muster

- **Naked Quad:** Vier Zellen eines Hauses haben zusammen nur vier verschiedene [Kandidaten](kandidat.md).
- **Hidden Quad:** Vier Ziffern sind in einem Haus nur noch in denselben vier Zellen Kandidat.

Nicht jede der vier Zellen muss alle vier Ziffern enthalten.

## Begründung

Die vier Ziffern teilen sich die vier Zellen. Beim Naked Quad ist in den Zellen nichts anderes möglich, beim Hidden Quad haben die Ziffern im Haus keinen anderen Platz.

Größere Gruppen sind nicht nötig: Zu einer verdeckten Gruppe aus fünf Ziffern gehört in einem Haus mit neun Zellen immer eine offene aus höchstens vier, und umgekehrt.

## Eliminierung

- **Naked Quad:** Die vier Ziffern werden aus allen anderen Zellen des Hauses entfernt. Teilen sich die vier Zellen zwei Häuser, gilt das für beide.
- **Hidden Quad:** Aus den vier Zellen werden alle anderen Kandidaten entfernt.

## Suchreihenfolge

Naked vor Hidden ([OPL-0046](../../ingest/3_processed/opl/opl-0046-suchreihenfolge-innerhalb-einer-strategie.md)): Zifferngruppen aufsteigend (1/2/3/4, 1/2/3/5, …), je Gruppe die Häuser (Zeilen, Spalten, Blöcke).

## Lösungshilfe

Beispiel aus dem ersten Testfall:

| Stufe | Hinweis | Hervorhebung |
|---|---|---|
| 1 | „Naked Quad“ | keine |
| 2a | „Suche in Spalte D.“ | das Haus |
| 2b | „D1, D3, D8 und D9 enthalten nur 1, 3, 7 und 9. Diese Ziffern entfallen im Rest von Spalte D.“ | die Zellen und Kandidaten des Musters, die zu entfernenden Kandidaten |
| 3 | Kandidaten entfernen | die geänderten Zellen |

## Testfälle

Format und Regeln: [Lösungsstrategien](loesungsstrategien.md#aufbau-der-strategie-artikel). Wenn nicht anders angegeben, ergeben sich die Kandidaten des Ausgangsstands aus den Spielregeln.

### Naked Quad

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| D1 | 3, 7 | Zelle des Quads |
| D3 | 1, 9 | Zelle des Quads |
| D8 | 7, 9 | Zelle des Quads |
| D9 | 1, 3 | Zelle des Quads |

D1, D3, D8 und D9 enthalten nur 1, 3, 7 und 9. Diese Ziffern entfallen im Rest von Spalte D. Entfernt: 3, 7, 9 in D4; 9 in D5.

Ausgangsstand, erwarteter Schritt in [14-naked-quad.json](../../../testdaten/strategien/14-naked-quad.json):

```
826..5491179.4.253534..2678.51....64.87.6.3156435...29312.5.987465.8.132798.2.546
```

### Hidden Quad

| Zelle | Kandidaten | Aufgabe |
|---|---|---|
| G7 | 1, 2, 5, 6, 8 | Zelle des Quads |
| H7 | 2, 5, 6, 8, 9 | Zelle des Quads |
| G9 | 1, 2, 5, 8 | Zelle des Quads |
| H9 | 2, 3, 5, 8, 9 | Zelle des Quads |

2, 6, 8 und 9 können in Block 9 nur in G7, H7, G9 und H9 stehen. Alle anderen Kandidaten dort entfallen. Entfernt: 1, 5 in G7; 5 in H7; 1, 5 in G9; 3, 5 in H9.

Frühere Schritte haben schon Kandidaten entfernt; die Datei nennt die verbliebenen. In der App lässt sich dieser Stand deshalb nicht durch Import herstellen.

Ausgangsstand, erwarteter Schritt in [14-hidden-quad.json](../../../testdaten/strategien/14-hidden-quad.json):

```
7.2.49.1896418537218...2..98.6..19.5...964....91..8..6.....3....298.6...6....7...
```

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Naked Triples und Hidden Triples](naked-und-hidden-triples.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- SudokuWiki: [Naked Candidates](https://www.sudokuwiki.org/Naked_Candidates#NQ)
- SudokuWiki: [Hidden Candidates](https://www.sudokuwiki.org/Hidden_Candidates#HQ)
- Sudopedia: [Naked Quad](https://www.sudopedia.org/wiki/Naked_Quad), [Hidden Quad](https://www.sudopedia.org/wiki/Hidden_Quad)
