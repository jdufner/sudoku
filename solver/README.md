# solver

Sudokuspiel im Browser: TypeScript ohne UI-Framework, Vite, Vitest ([OPL-0016](../docs/ingest/3_processed/opl/opl-0016-technologie-des-solver.md)).

## Befehle

```
npm install       # Abhängigkeiten installieren
npm run dev       # Entwicklungsserver
npm test          # Tests ohne Browser
npm run test:browser  # Browsertests gegen den Build (Playwright)
npm run build     # Typprüfung und Build nach dist/
```

## Aufbau

- `src/core` – Spiellogik ohne DOM: Spielfeld und Kurzschreibweise, Regelkonflikte, Kandidaten, gesperrte Zellen, Backtracking-Löser, [Lösungsstrategien](../docs/wiki/articles/loesungsstrategien.md) (`strategien/`, bisher Nr. 1–21, 23–27, 30–33, 35, 38, 39 und 41; Reihenfolge in `index.ts`), Lösungshilfe mit eigener Kandidatenliste (`hilfe.ts`), Schwierigkeitsgrad (`grad.ts`), Rätsel-Daten und Import, Eingaben mit „Rückgängig“, Format des Spielstands
- `src/ui` – Oberfläche:
  - `main.ts` – Einstieg: verbindet die Module, Ereignisse von Zeiger und Tastatur, Import/Export, Laden der Rätsel
  - `eingabe.ts` – Zustand der Eingabe (Markierung, Modus, Wahl) und Hinweistexte, ohne DOM; neue Modi kommen in die Tabelle `MODI`
  - `einstellungen.ts` – Einstellungen des Spielers mit Vorgaben, Lesen und Speichern
  - `hilfe.ts` – Stufen, Texte und Hervorhebungen der Lösungshilfe, ohne DOM; neue Strategien brauchen hier ihre Texte
  - `erklaerung.ts` – Erklärungsseiten der Strategien ([REQ-0030](../docs/wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md)): Text aus den Wiki-Artikeln ohne Abschnitte für Entwickler, Beispiele aus den dort genannten Testfällen; eigener Chunk, geladen beim ersten Öffnen über `#strategie-N`
  - `grad.ts` und `grad.worker.ts` – Ermitteln der nötigen Strategien und des Schwierigkeitsgrads in einem eigenen Thread, höchstens 5 Sekunden
  - `feld.ts` – Zeichnen des Spielfelds
  - `timer.ts` – Spielzeit
  - `spiele.ts` – Listen Tagesrätsel und bisherige Spiele
  - `speicher.ts` – localStorage, Schlüssel `sudoku.…`
  - `dom.ts` – Hilfen zum Erzeugen von Elementen
- `src/seiten` und `strategieseiten.plugin.ts` – Hilfe-Seiten unter `strategien/` mit Indexseite und Zuordnung zu SudokuWiki und Sudopedia, beim Build aus den Erklärungsseiten und dem Wiki erzeugt ([OPL-0072](../docs/ingest/3_processed/opl/opl-0072-hilfe-seiten-mit-eigener-adresse.md))
- `../testdaten/strategien` – gemeinsame Testfälle mit dem `generator` ([REQ-0016](../docs/wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md)); neue Dateien laufen in `npm test` automatisch mit
- `browsertests` – Hauptabläufe auf Desktop und Handy; nutzen `/usr/bin/chromium`, sonst einmalig `npx playwright install chromium`
- `public/raetsel/JJJJ-MM.json` – Rätsel je Tag und Schwierigkeitsgrad; erzeugt vom [`generator`](../generator/README.md), bisher für Dezember 2026 bis Februar 2027 ([OPL-0020](../docs/ingest/3_processed/opl/opl-0020-format-der-raetsel-daten.md))
- `public/manifest.webmanifest` und `public/symbole` – Installation als eigene App ([REQ-0003](../docs/wiki/requirements/req-0003-offline-faehigkeit.md)); die PNG-Symbole entstehen aus `symbol.svg`: `rsvg-convert -w 512 -h 512 symbol.svg -o symbol-512.png` (ebenso 192 und 180)

## Offline-Betrieb

`npm run build` erzeugt mit `vite-plugin-pwa` einen Service Worker, der alle Dateien der App vorhält. Er läuft nur über HTTPS oder auf `localhost` und nicht im Entwicklungsserver; zum Ausprobieren `npm run build && npm run preview`. Eine neue Version gilt erst, wenn die App ganz geschlossen und neu geöffnet wurde ([OPL-0039](../docs/ingest/3_processed/opl/opl-0039-aktualisierung-der-app.md)).

## Veröffentlichung

Jeder Push auf `main` im öffentlichen Spiegel auf GitHub startet `.github/workflows/pages.yml`: Unit- und Browsertests, Build und Veröffentlichung auf GitHub Pages unter `https://jdufner.github.io/sudoku/` ([OPL-0063](../docs/ingest/3_processed/opl/opl-0063-github-pages-ohne-eigene-domain.md)). `main` folgt dem Remote `raspi`; Forgejo auf dem Raspi spiegelt ihn nach GitHub, also veröffentlicht jeder Push auf `main` ([OPL-0075](../docs/ingest/3_processed/opl/opl-0075-spiegel-von-forgejo-nach-github.md)). Schlägt ein Schritt fehl, bleibt die bisherige Version online.

`solver` und `generator` tragen dieselbe Version nach Datum, `JJJJ.M.N` mit laufender Nummer im Monat ab 0 ([OPL-0068](../docs/ingest/3_processed/opl/opl-0068-gemeinsame-version-nach-datum.md)). Vor jeder Veröffentlichung:

1. `npm version 2027.1.0 --no-git-tag-version` im Verzeichnis `solver`
2. Dieselbe Version in `../generator/Cargo.toml` eintragen und dort `cargo test` ausführen; das aktualisiert `Cargo.lock`
3. `npm test` prüft, dass beide übereinstimmen
4. Committen, mit `git tag v2027.1.0` markieren und veröffentlichen: `git push raspi main v2027.1.0`
