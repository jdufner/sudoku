# generator

Erzeugt die Tagesrätsel eines Monats für den [`solver`](../solver/README.md) und bestimmt den Grad einzelner Rätsel: Kommandozeilenprogramm in Rust ([REQ-0018](../docs/wiki/requirements/req-0018-generierung-in-rust.md)).

## Befehle

```
cargo run --release -- monat 2027-01     # Rätsel für Januar 2027 erzeugen
cargo run --release -- grad <Rätsel>     # Grad eines Rätsels bestimmen
cargo run --release -- monat --help      # alle Optionen
cargo test                               # Tests
```

### monat

Die Datei landet in `solver/public/raetsel/JJJJ-MM.json` und enthält je Tag ein leichtes und ein schwieriges Rätsel.

| Option | Wirkung |
|---|---|
| `--muster symmetrisch` | Standard: Um 180° gedreht sind dieselben Zellen belegt |
| `--muster minimal` | Keine Vorgabe ist überflüssig, im Schnitt die wenigsten Vorgaben |
| `--muster frei` | Weder symmetrisch noch minimal, höchstens 32 Vorgaben |
| `--startwert ZAHL` | Dieselbe Zahl liefert dieselben Rätsel; ohne Angabe zufällig, das Programm nennt sie am Ende |
| `--ziel VERZEICHNIS` | Anderes Verzeichnis |
| `--force` | Vorhandene Datei überschreiben |

### grad

Erwartet ein Rätsel in [Kurzschreibweise](../docs/wiki/articles/kurzschreibweise.md) und nennt den Grad und die Anzahl der Schritte je Lösungsstrategie:

```
Grad: schwierig

Anzahl  Nr.  Strategie
    20    1  Singles
     1   13  Simple Colouring
```

Führen die vorhandenen Strategien nicht bis zur Lösung, ist der Grad „unbekannt“; gezählt werden dann die Schritte bis dahin. Ungültige, unlösbare und mehrdeutige Rätsel werden abgewiesen.

## Aufbau

- `src/main.rs` – Befehle, Ausgabe und Schreiben der Datei
- `src/monat.rs` – Inhalt der Monatsdatei
- `src/erzeugung.rs` – füllt ein Spielfeld zufällig und leert es, solange die Lösung eindeutig bleibt; passt der Grad nicht, beginnt es neu
- `src/loeser.rs` – Backtracking-Löser
- `src/grad.rs` – Schwierigkeitsgrad und Anzahl der Schritte je Strategie; ein neuer Grad kommt hier dazu, sobald seine Strategien da sind
- `src/strategien` – [Lösungsstrategien](../docs/wiki/articles/loesungsstrategien.md) Nr. 1–16, aufgeteilt wie in `solver/src/core/strategien`
- `tests/testdaten.rs` – gemeinsame Testfälle mit dem `solver` aus `../testdaten/strategien` ([REQ-0016](../docs/wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md))
