---
titel: Phistomefel-Ring
typ: analyse
tags: [analyse, strategie, mengenvergleich]
quellen: []
aktualisiert: 2026-12-19
---

# Phistomefel-Ring

In jedem gelösten Sudoku enthalten die 16 Zellen rund um den mittleren Block dieselben Ziffern wie die vier 2×2-Ecken des Spielfelds, und zwar jede gleich oft. Der Zusammenhang gilt immer, hilft bei gewöhnlichen Sudokus aber kaum weiter. Als eigene [Lösungsstrategie](loesungsstrategien.md) lohnt er sich nicht.

Benannt ist er nach dem Rätselautor Phistomefel, der ihn 2020 im Forum von Logic Masters Deutschland beschrieb.

## Muster

- **Ring (R):** der Rand des Quadrats C3 bis G7
- **Ecken (E):** A1 bis B2, H1 bis I2, A8 bis B9 und H8 bis I9

```
   A B C  D E F  G H I
1  E E .  . . .  . E E
2  E E .  . . .  . E E
3  . . R  R R R  R . .
4  . . R  . . .  R . .
5  . . R  . . .  R . .
6  . . R  . . .  R . .
7  . . R  R R R  R . .
8  E E .  . . .  . E E
9  E E .  . . .  . E E
```

## Begründung

1. Die Spalten A, B, H und I enthalten zusammen jede Ziffer genau viermal.
2. Die Zeilen 3 und 7 sowie die Blöcke 4 und 6 überschneiden sich nicht und enthalten zusammen ebenfalls jede Ziffer genau viermal.
3. Beide Mengen haben Zellen gemeinsam. Streicht man diese auf beiden Seiten, verschwinden dort dieselben Ziffern.
4. Von den Spalten bleiben die vier Ecken übrig, von den Zeilen und Blöcken der Ring. Also enthalten beide dieselben Ziffern gleich oft.

Das Verfahren heißt auf Englisch „Set Equivalence Theory“ (SET): Man vergleicht zwei gleich große Gruppen von [Häusern](haus.md) und streicht die gemeinsamen Zellen.

## Weitere Lagen

Der Ring ist nur eine von vielen Möglichkeiten. Vertauscht man Zeilen innerhalb einer Etage, Spalten innerhalb eines Turms oder ganze Etagen und Türme, bleibt ein gelöstes Sudoku gültig. Damit gilt die Gleichheit in 729 Lagen. Nimmt man andere Gruppen von Häusern, gibt es noch viel mehr; SudokuWiki gibt aus dem Forum 15.876 Zerlegungen allein mit vier Zeilen und vier Spalten an.

## Anwendung

Für jede Ziffer zählt man, wie oft sie im Ring und in den Ecken stehen kann und muss. Nur gemeinsame Anzahlen sind möglich. Daraus kann folgen, dass eine Ziffer an einer Stelle entfällt oder dort stehen muss.

Beispiel mit der Ziffer 6:

```
7.169...8...81....89.5..1....9.65.81675.81...318.29.6598.14.52.1.2958.475..2.6819
```

- **Ring:** Die 6 ist nur noch in C3 und C7 möglich. Beide liegen in Spalte C, also steht sie höchstens einmal im Ring.
- **Ecken:** Die 6 ist nur noch in B2, I2 und B8 möglich. In Spalte B hat sie nur die Plätze B2 und B8, also steht sie dort genau einmal.
- **Folge:** Die Ecken enthalten die 6 mindestens einmal, der Ring höchstens einmal. Also steht sie in beiden genau einmal, in den Ecken in B2 oder B8. Die 6 in I2 entfällt.

Ein [X-Wing](x-wing.md) zeigt hier dasselbe und mehr: In den Zeilen 3 und 7 ist die 6 nur in den Spalten C und I möglich. Damit entfällt sie in I2 und auch in C2.

## Nutzen als Lösungsstrategie

### Grundsätzliche Grenze

Die Gleichheit ist keine zusätzliche Regel. Sie folgt aus den Regeln für Zeilen, Spalten und Blöcke. Verglichen wird außerdem jede Ziffer für sich. Alles, was sich so ergibt, findet deshalb auch Pattern Overlay (Nr. 40), das alle möglichen Verteilungen einer Ziffer betrachtet. Viele Funde lassen sich auch einfacher zeigen, etwa mit einem X-Wing.

### Messung

Untersucht wurden 96.000 zufällige minimale Rätsel. Geprüft wurde an jedem Stand, an dem die leichten Strategien nicht mehr weiterkamen, ob der Vergleich etwas setzt oder entfernt. Die Suche zählt alle möglichen Belegungen aus und findet damit mehr als ein Mensch, der nur abzählt. Keiner der Schlüsse war falsch.

| Grad des nächsten Schritts | Stände | Fund im Ring | Fund in einer der 729 Lagen |
|---|---|---|---|
| Mittel | 95.087 | 956 (1,0 %) | 56.676 (60 %) |
| Schwierig | 84.106 | 68 (0,1 %) | 10.984 (13 %) |
| Extrem ohne Forcing Nets | 38.972 | 18 (0,05 %) | 2.337 (6 %) |
| [Forcing Nets](forcing-nets.md) | 1.245 | 0 | 3 (0,2 %) |

Setzt man den Vergleich vor den schwierigen Strategien ein, ergibt sich:

| Grad des Rätsels | Rätsel | leichter durch den Ring | leichter durch eine der 729 Lagen |
|---|---|---|---|
| Schwierig | 13.251 | 2 | 642 (4,8 %) |
| Extrem ohne Forcing Nets | 7.596 | 2 | 306 (4,0 %) |
| Extrem mit Forcing Nets | 276 | 0 | 0 |

„Leichter“ heißt, dass die übrigen nötigen Strategien einen niedrigeren Grad haben; der Vergleich selbst ist dabei nicht mitgerechnet.

Nicht gemessen ist, ob Rätsel, die eigens für den Ring gebaut wurden, ohne ihn schwerer wären, und ob Zerlegungen außerhalb der 729 Lagen mehr bringen.

### Bewertung

- **Der Ring selbst** hilft fast nie und erspart bei keinem der schwersten Rätsel die Forcing Nets.
- **Alle 729 Lagen** bringen öfter etwas, sind für Menschen aber kaum zu durchsuchen. Wo es am schwersten wird, helfen sie auch nicht.
- **Empfehlung:** nicht als Strategie in `solver` und `generator` aufnehmen. Alle vorhandenen Strategien lösen die zufälligen Rätsel bereits, und ein Tipp mit 32 Zellen wäre schwer zu verstehen.

Wertvoll ist der Ring vor allem bei Sudoku-Varianten mit zusätzlichen Regeln, zum Beispiel mit Summen. Dort lassen sich Aussagen über die Ecken auf den Ring übertragen und umgekehrt.

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [X-Wing](x-wing.md), [Swordfish](swordfish.md) und [Jellyfish](jellyfish.md) vergleichen ebenfalls gleich viele Zeilen und Spalten.
- [Sue-De-Coq](sue-de-coq.md) zählt Ziffern in Zellen aus einer Linie und einem Block.
- [Spielregeln](spielregeln.md)

## Quellen

- Phistomefel: [Neuer (?) Fund über Sudoku-Geometrie](https://forum.logic-masters.de/showthread.php?tid=1811), Logic Masters Forum, 2020 (Ursprung, genannt bei MathWorld; hier nicht selbst ausgewertet)
- MathWorld: [Phistomefel Ring](https://mathworld.wolfram.com/PhistomefelRing.html)
- SudokuWiki: [Sudoku's Invariant Regions](https://www.sudokuwiki.org/Sudokus_Invariant_Regions)
- Eigene Messung mit den Strategien des `generator` (2026-12-19)
