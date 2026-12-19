# generator

Erzeugt die Tagesrätsel eines Monats für den [`solver`](../solver/README.md) und einzelne Rätsel und bestimmt den Grad einzelner Rätsel: Kommandozeilenprogramm in Rust ([REQ-0018](../docs/wiki/requirements/req-0018-generierung-in-rust.md)).

## Befehle

```
cargo run --release -- monat 2027-01     # Rätsel für Januar 2027 erzeugen
cargo run --release -- monat 2027-02 --grad mittel,4,6 --grad schwierig,2,4  # mit Mindestwerten
cargo run --release -- raetsel --grad mittel,3,5  # einzelne Rätsel erzeugen
cargo run --release -- grad <Rätsel>     # Grad eines Rätsels bestimmen
cargo run --release -- monat --help      # alle Optionen
cargo run --release -- --version         # Version, dieselbe wie die des solver
cargo test                               # Tests
```

### monat

Die Datei landet in `solver/public/raetsel/JJJJ-MM.json` und enthält je Tag ein leichtes, ein mittleres, ein schwieriges und ein extremes Rätsel, jeweils mit der Anzahl der Schritte je nötiger Lösungsstrategie:

```json
{
  "erzeugung": {
    "startwert": "1797453106656657718",
    "muster": "symmetrisch"
  },
  "2027-01-01": {
    "mittel": {
      "raetsel": "..3.1..6....9.....5.1....79.1.28..9...........7..31.5.96....4.2.....3....5..4.9..",
      "strategien": {
        "Singles": 57,
        "X-Wing": 1
      }
    }
  }
}
```

(Beispiel gekürzt.) `erzeugung` nennt Startwert, Muster und die Angaben zu `--grad`; mit denselben Werten entsteht dieselbe Datei noch einmal ([OPL-0058](../docs/ingest/3_processed/opl/opl-0058-startwert-in-der-monatsdatei.md)). Extreme Rätsel gibt es ab Januar 2027 ([OPL-0074](../docs/ingest/3_processed/opl/opl-0074-extreme-raetsel-in-der-monatsdatei.md)).

| Option | Wirkung |
|---|---|
| `--muster symmetrisch` | Standard: Um 180° gedreht sind dieselben Zellen belegt |
| `--muster minimal` | Keine Vorgabe ist überflüssig, im Schnitt die wenigsten Vorgaben |
| `--muster frei` | Weder symmetrisch noch minimal, höchstens 32 Vorgaben |
| `--grad GRAD[,VERSCHIEDENE[,GESAMT]]` | Mindestwerte für die Rätsel dieses Grads, Schreibweise wie bei [`raetsel`](#raetsel); je Grad höchstens einmal ([OPL-0070](../docs/ingest/3_processed/opl/opl-0070-mindestwerte-fuer-die-raetsel-eines-monats.md)) |
| `--startwert ZAHL` | Dieselbe Zahl liefert dieselben Rätsel; ohne Angabe zufällig, das Programm nennt sie am Ende |
| `--ziel VERZEICHNIS` | Anderes Verzeichnis |
| `--force` | Vorhandene Datei überschreiben |

Ein Monat mit `--grad mittel,4,6 --grad schwierig,2,4` dauert gut eine Minute, mit höheren Zahlen deutlich länger. Findet sich für einen Tag in 30.000 Versuchen kein Rätsel, bricht das Programm ab und schreibt keine Datei.

### raetsel

Gibt Rätsel in [Kurzschreibweise](../docs/wiki/articles/kurzschreibweise.md) aus, die sich im Spiel importieren lassen, und darunter ihre Strategien je Grad ([OPL-0065](../docs/ingest/3_processed/opl/opl-0065-raetsel-mit-mehreren-schwierigen-strategien.md)):

```
cargo run --release -- raetsel --grad mittel,3,5 --grad schwierig,2,4 --anzahl 10
```

Jedes der 10 Rätsel braucht mindestens 5 Anwendungen mittlerer Strategien, davon 3 verschiedene, und zugleich mindestens 4 Anwendungen schwieriger Strategien, davon 2 verschiedene.

| Option | Wirkung |
|---|---|
| `--grad GRAD[,VERSCHIEDENE[,GESAMT]]` | Mindestwerte für `leicht`, `mittel`, `schwierig` oder `extrem`; mehrfach möglich, der höchste Grad ist der des Rätsels. Ohne Zahlen genügt eine Strategie |
| `--anzahl ZAHL` | Anzahl der Rätsel, sonst 1 |
| `--muster`, `--startwert` | wie bei `monat` |

Je höher die Zahlen, desto länger dauert es; nach 30.000 Versuchen ohne Treffer (knapp zwei Minuten) bricht das Programm ab.

### grad

Erwartet ein Rätsel in [Kurzschreibweise](../docs/wiki/articles/kurzschreibweise.md) und nennt den Grad und die Anzahl der Schritte je Lösungsstrategie:

```
Grad: mittel

Anzahl  Nr.  Strategie
    20    1  Singles
     1   13  Simple Colouring
```

Führen die vorhandenen Strategien nicht bis zur Lösung, ist der Grad „unbekannt“; gezählt werden dann die Schritte bis dahin. Ungültige, unlösbare und mehrdeutige Rätsel werden abgewiesen.

## Aufbau

- `src/main.rs` – Befehle, Ausgabe und Schreiben der Datei
- `src/monat.rs` – Inhalt der Monatsdatei
- `src/erzeugung.rs` – füllt ein Spielfeld zufällig und leert es, solange die Lösung eindeutig bleibt; passt der Grad nicht, beginnt es neu
- `src/vorgabe.rs` – Mindestzahl der Strategien je Grad für den Befehl `raetsel`
- `src/loeser.rs` – Backtracking-Löser
- `src/grad.rs` – Schwierigkeitsgrad und Anzahl der Schritte je Strategie; ein neuer Grad kommt hier dazu, sobald seine Strategien da sind
- `src/strategien` – [Lösungsstrategien](../docs/wiki/articles/loesungsstrategien.md) Nr. 1–21, 23–27, 30–33, 35, 38, 39 und 41, aufgeteilt wie in `solver/src/core/strategien`
- `tests/testdaten.rs` – gemeinsame Testfälle mit dem `solver` aus `../testdaten/strategien` ([REQ-0016](../docs/wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md))
