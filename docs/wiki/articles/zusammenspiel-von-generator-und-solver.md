---
titel: Zusammenspiel von generator und solver
typ: analyse
tags: [generator, solver, architektur]
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# Zusammenspiel von generator und solver

Der `generator` (Rust, Kommandozeile) erzeugt Rätsel vorab, der `solver` (TypeScript, Browser) ist das Spiel. Beide laufen nie gleichzeitig und rufen einander nicht auf. Verbunden sind sie durch eine Datei je Monat und durch dieselben Lösungsstrategien, die jedes Programm selbst implementiert.

## Ablauf

1. **Erzeugen:** Der Entwickler startet `monat JJJJ-MM`. Der `generator` füllt ein Spielfeld zufällig und leert es, solange die Lösung eindeutig bleibt. Dann löst er das Rätsel mit den Strategien und bestimmt so den [Grad](schwierigkeitsgrade.md). Passt er nicht, beginnt er neu.
2. **Ablegen:** Je Tag und Grad kommt ein Rätsel in `solver/public/raetsel/JJJJ-MM.json`. Die Datei wird eingecheckt.
3. **Ausliefern:** Der Build des `solver` nimmt die Datei unverändert mit. Ein Push auf `main` veröffentlicht das Spiel. Der `generator` läuft dabei nicht.
4. **Spielen:** Das Spiel lädt die Datei des aktuellen Monats. Fehlt sie, nimmt es die letzte vorhandene aus den elf Monaten davor.
5. **Helfen:** Lösung, Tipps und die Liste der nötigen Strategien berechnet der `solver` im Browser selbst. So funktionieren sie auch bei importierten Rätseln und ohne Netz.

## Wer macht was

| Aufgabe | `generator` | `solver` |
|---|---|---|
| Rätsel erzeugen | ja | nein |
| Eindeutigkeit prüfen | bei jedem erzeugten Rätsel | nur beim Import |
| Grad bestimmen | ja, er entscheidet über die Auswahl | nur bei importierten Rätseln; bei Tagesrätseln gilt der Grad aus der Datei |
| Nötige Strategien zählen | für die Monatsdatei | für die Anzeige, unabhängig von der Datei |
| Nächsten Schritt erklären | nein | ja, mit Text und Hervorhebung |

## Was beide verbindet

### Die Monatsdatei

Sie ist die einzige Übergabe von Daten, und zwar nur vom `generator` zum `solver`:

| Feld | Inhalt | Nutzt der `solver` es? |
|---|---|---|
| `erzeugung` | Startwert, Muster und Mindestwerte | nein, nur zum erneuten Erzeugen |
| Tag, darin Grad | Einordnung des Rätsels | ja |
| `raetsel` | Vorgaben in [Kurzschreibweise](kurzschreibweise.md) | ja |
| `strategien` | nötige Strategien mit Anzahl der Schritte | nein, er zählt selbst |

Eine Lösung steht nicht darin. Das Format beschreibt [REQ-0020](../requirements/req-0020-monatliches-release.md).

Einzelne Rätsel kommen auch von Hand hinüber: Der Befehl `raetsel` gibt sie in Kurzschreibweise aus, das Spiel importiert sie. Umgekehrt nennt der Befehl `grad` zu einem Rätsel aus dem Spiel Grad und Strategien.

### Die Lösungsstrategien

Beide Programme gehen gleich vor: Sie wenden immer die erste Strategie der festen [Suchreihenfolge](loesungsstrategien.md#aufbau-der-strategie-artikel) an, die etwas findet, und beginnen danach von vorn. Nur so passt der versprochene Grad zu den Tipps: Ein mittleres Rätsel darf im Spiel keinen Tipp mit einer schwierigen Strategie brauchen.

Weil der Code doppelt vorhanden ist, sichern gemeinsame Testfälle in `testdaten/strategien/` die Gleichheit. Jeder enthält einen Ausgangsstand und den erwarteten Schritt, und beide Test-Suites lesen dieselben Dateien ([REQ-0016](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md)). Dieselben Testfälle dienen den Erklärungsseiten als Beispiele.

### Die Version

Beide tragen dieselbe Version nach Datum ([OPL-0068](../../ingest/3_processed/opl/opl-0068-gemeinsame-version-nach-datum.md)). Ein Test des `solver` vergleicht sie.

## Was das für Änderungen bedeutet

- **Neue Strategie oder andere Suchreihenfolge:** immer in beiden Programmen, mit gemeinsamen Testfällen. Texte für den Tipp braucht nur der `solver`.
- **Schon veröffentlichte Rätsel:** Sie ändern sich nicht, weil sie fest in der Datei stehen. Der `generator` kann aber zum selben Startwert andere Rätsel wählen, und das Spiel kann andere Strategien anzeigen, als in der Datei stehen.
- **Neuer Monat:** Datei erzeugen, einchecken, veröffentlichen. Sonst zeigt das Spiel weiter den letzten vorhandenen Monat.
- **Tests vor der Veröffentlichung:** Der Ablauf auf GitHub prüft nur den `solver`. `cargo test` für den `generator` muss vorher von Hand laufen.

## Siehe auch

- [Lösungsstrategien](loesungsstrategien.md)
- [Schwierigkeitsgrade](schwierigkeitsgrade.md)
- [REQ-0016 Gleiche Strategien in solver und generator](../requirements/req-0016-gleiche-strategien-in-solver-und-generator.md)
- [REQ-0019 Rätsel in Schwierigkeitsgraden](../requirements/req-0019-raetsel-in-schwierigkeitsgraden.md)
- [REQ-0020 Monatliches Release mit Tagesrätseln](../requirements/req-0020-monatliches-release.md)
- [Bedienung des generator](../../../generator/README.md), [Aufbau und Veröffentlichung des solver](../../../solver/README.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
