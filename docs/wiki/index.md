# Index

Katalog aller Seiten des LLM-Wikis. Regeln: [SCHEMA.md](../SCHEMA.md)

## Begriffe

- [Haus](articles/haus.md) — Ein Haus ist der Oberbegriff für eine Zeile, eine Spalte oder einen Block.
- [Kandidat](articles/kandidat.md) — Ein Kandidat ist eine Ziffer, die in einer leeren Zelle noch stehen kann.
- [Schwierigkeitsgrade](articles/schwierigkeitsgrade.md) — Rätsel werden in vier Schwierigkeitsgraden angeboten.
- [Spielfeld](articles/spielfeld.md) — Das Spielfeld ist ein Raster aus 81 Zellen in 9 Zeilen und 9 Spalten.

## Regeln

- [Kurzschreibweise](articles/kurzschreibweise.md) — Format zum Im- und Export eines vollständigen Spielfelds.
- [Spielregeln](articles/spielregeln.md) — Ein Sudoku ist ein Rätsel, bei dem in jeder Zeile, Spalte und jedem Block jede Ziffer von 1 bis 9 genau einmal vorkommt.

## Strategien

- [Lösungsstrategien](articles/loesungsstrategien.md) — Übersicht der 42 Lösungsstrategien, die `solver` und `generator` implementieren sollen, sortiert nach Schwierigkeit.
- [Singles](articles/singles.md) — Eine Zelle hat nur noch einen Kandidaten, oder eine Ziffer hat in einem Haus nur noch einen Platz.
- [Naked Pairs und Hidden Pairs](articles/naked-und-hidden-pairs.md) — Zwei Ziffern belegen gemeinsam zwei Zellen eines Hauses.
- [Pointing Pairs](articles/pointing-pairs.md) — Eine Ziffer liegt in einem Block auf einer Linie fest und entfällt auf dem Rest der Linie.
- [Box/Line Reduction](articles/box-line-reduction.md) — Eine Ziffer liegt auf einer Linie in einem Block fest und entfällt im Rest des Blocks.
- [Naked Triples und Hidden Triples](articles/naked-und-hidden-triples.md) — Drei Ziffern belegen gemeinsam drei Zellen eines Hauses.
- [BUG+1](articles/bug-plus-1.md) — Nur eine Zelle hat drei Kandidaten, alle anderen zwei; die überzählige Ziffer ist richtig.
- [X-Wing](articles/x-wing.md) — Eine Ziffer steht in zwei Linien nur an denselben zwei Stellen.
- [Unique Rectangles 1](articles/unique-rectangles-1.md) — Vier Zellen im Rechteck mit denselben zwei Kandidaten ergäben zwei Lösungen.
- [Unique Rectangles 2+](articles/unique-rectangles-2.md) — Typ 2–4: Zwei Ecken des Rechtecks haben weitere Kandidaten, eine davon muss dort stehen.
- [Extended Unique Rectangles](articles/extended-unique-rectangles.md) — Sechs Zellen in 2×3 mit drei Ziffern ergäben zwei Lösungen.
- [Hidden Unique Rectangles](articles/hidden-unique-rectangles.md) — Starke Verbindungen zeigen, dass eine Ziffer ein Rechteck mit zwei Lösungen schließen würde.
- [Chute Remote Pairs](articles/chute-remote-pairs.md) — Zwei gleiche Paare in einer Etage oder einem Turm; der dritte Block verrät, ob sie verschieden sind.
- [Y-Wing](articles/y-wing.md) — Drei Zellen mit je zwei Kandidaten; jede Möglichkeit der mittleren führt zur selben Ziffer.
- [W-Wing](articles/w-wing.md) — Zwei gleiche Paare, über ein Haus mit nur zwei Plätzen einer Ziffer verbunden.
- [Rectangle Elimination](articles/rectangle-elimination.md) — Eine Ziffer ließe an einer Stelle einem ganzen Block keinen Platz mehr.
- [Simple Colouring](articles/simple-colouring.md) — Plätze einer Ziffer werden als Kette in zwei Farben gefärbt; eine Farbe ist richtig.
- [Naked Quads und Hidden Quads](articles/naked-und-hidden-quads.md) — Vier Ziffern belegen gemeinsam vier Zellen eines Hauses.
- [Swordfish](articles/swordfish.md) — Eine Ziffer steht in drei Linien nur in denselben drei kreuzenden Linien.
- [XYZ-Wing](articles/xyz-wing.md) — Wie der Y-Wing, aber die mittlere Zelle hat alle drei Kandidaten.
- [Aligned Pair Exclusion](articles/aligned-pair-exclusion.md) — Ein Kandidat einer Zelle, der zu keinem Kandidaten einer zweiten Zelle im Haus passt, entfällt.
- [Grouped X-Cycles](articles/grouped-x-cycles.md) — X-Cycles, in denen auch zwei oder drei Zellen einer Linie und eines Blocks ein Glied bilden.
- [Forcing Nets](articles/forcing-nets.md) — Eine Annahme führt über verzweigte Folgen zu einem Widerspruch.
- [Exocet](articles/exocet.md) — Die Ziffern zweier Basiszellen müssen in zwei Zielzellen noch einmal stehen.
- [Finned X-Wing](articles/finned-x-wing.md) — X-Wing mit zusätzlichen Plätzen in einem Block; entfernt wird nur dort.
- [Finned Swordfish](articles/finned-swordfish.md) — Wie der Finned X-Wing, aber mit drei Linien.
- [Alternating Inference Chains](articles/alternating-inference-chains.md) — Geschlossene Kette aus Kandidaten verschiedener Ziffern.
- [Almost Locked Sets](articles/almost-locked-sets.md) — Zwei Gruppen mit je einem Kandidaten zu viel, verbunden über eine gemeinsame Ziffer.
- [Death Blossom](articles/death-blossom.md) — Jeder Kandidat einer Zelle hängt an einer Gruppe, der ein Kandidat zur festen Gruppe fehlt.
- [Sue-De-Coq](articles/sue-de-coq.md) — Zellen aus einer Linie und einem Block mit genau so vielen Ziffern wie Zellen.
- [Cell Forcing Chains](articles/cell-forcing-chains.md) — Drei Kandidaten einer Zelle führen über Ketten zur selben Folge.
- [Unit Forcing Chains](articles/unit-forcing-chains.md) — Drei Plätze einer Ziffer in einem Haus führen über Ketten zur selben Folge.
- [Quad Forcing Chains](articles/quad-forcing-chains.md) — Wie Cell und Unit Forcing Chains, aber mit vier Möglichkeiten.
- [WXYZ-Wing](articles/wxyz-wing.md) — Vier Zellen mit vier Ziffern; nur eine Ziffer kann mehrfach stehen und muss darin vorkommen.
- [X-Cycles](articles/x-cycles.md) — Eine Kette über die Plätze einer Ziffer schließt sich und setzt oder entfernt sie.
- [Jellyfish](articles/jellyfish.md) — Eine Ziffer steht in vier Linien nur in vier kreuzenden Linien.
- [3D Medusa](articles/3d-medusa.md) — Färbt Kandidaten aller Ziffern in zwei Farben; eine ist ganz falsch.
- [XY-Chain](articles/xy-chain.md) — Eine Kette aus Zellen mit je zwei Kandidaten; eines ihrer Enden hat die Ziffer.

## Analysen

- [Strategien bei SudokuWiki und Sudopedia](articles/strategien-sudokuwiki-und-sudopedia.md) — Zuordnung der Lösungsstrategien beider Seiten in beide Richtungen.
- [Phistomefel-Ring](articles/phistomefel-ring.md) — 16 Zellen um den mittleren Block enthalten dieselben Ziffern wie die vier Ecken; als Lösungsstrategie kaum nützlich.
- [Zusammenspiel von generator und solver](articles/zusammenspiel-von-generator-und-solver.md) — Wie Rätsel vom `generator` ins Spiel kommen und was beide Programme gleich halten.
- [Prüfung der Codestruktur des solver](articles/pruefung-der-codestruktur.md) — Struktur, Blastradius, Konfigurierbarkeit und Wartbarkeit des `solver` mit Stand der Empfehlungen.

## Quellen

- [Sudoku-Projektbeschreibung](articles/sudoku-projektbeschreibung.md) — Projektbeschreibung des Sudoku-Projekts: Ziel, Spielregeln, Spielfeld, Im-/Export-Format, Liste der Lösungsstrategien, Anforderungen an GUI und Backend.

- [GUI-Prototyp](articles/gui-prototyp.md) — Wegwerf-Prototyp der Spieloberfläche mit drei Varianten; Variante A wurde gewählt.
- [Handy-Prototyp](articles/handy-prototyp.md) — Wegwerf-Prototyp der Spieloberfläche im Hochformat mit drei Varianten; Variante H3 wurde gewählt.

## Epics

- [EPIC-01 Spielen](requirements/epics/epic-01-spielen.md) — solver
- [EPIC-02 Hilfsmittel](requirements/epics/epic-02-hilfsmittel.md) — solver
- [EPIC-03 Lösungsstrategien](requirements/epics/epic-03-loesungsstrategien.md) — beide
- [EPIC-04 Rätselgenerierung](requirements/epics/epic-04-raetselgenerierung.md) — generator

## Anforderungen

- [REQ-0001 Spielbar auf Desktop und Handy](requirements/req-0001-desktop-und-handy.md) — EPIC-01, solver, umgesetzt
- [REQ-0002 Werbefreiheit](requirements/req-0002-werbefrei.md) — EPIC-01, solver, umgesetzt
- [REQ-0003 Offline-Fähigkeit](requirements/req-0003-offline-faehigkeit.md) — EPIC-01, solver, umgesetzt
- [REQ-0004 Timer](requirements/req-0004-timer.md) — EPIC-01, solver, umgesetzt
- [REQ-0005 Rückgängig](requirements/req-0005-rueckgaengig.md) — EPIC-01, solver, umgesetzt
- [REQ-0006 Spielstand speichern](requirements/req-0006-spielstand-speichern.md) — EPIC-01, solver, umgesetzt
- [REQ-0007 Bisherige Spiele](requirements/req-0007-bisherige-spiele.md) — EPIC-01, solver, umgesetzt
- [REQ-0008 Import und Export](requirements/req-0008-import-export.md) — EPIC-01, solver, umgesetzt
- [REQ-0009 Gleiche Ziffern hervorheben](requirements/req-0009-gleiche-ziffern-hervorheben.md) — EPIC-02, solver, umgesetzt
- [REQ-0010 Gesperrte Bereiche hervorheben](requirements/req-0010-gesperrte-bereiche-hervorheben.md) — EPIC-02, solver, umgesetzt
- [REQ-0011 Kandidaten anzeigen](requirements/req-0011-kandidaten-anzeigen.md) — EPIC-02, solver, umgesetzt
- [REQ-0012 Zellen einfärben](requirements/req-0012-zellen-einfaerben.md) — EPIC-02, solver, umgesetzt
- [REQ-0013 Kandidaten automatisch ermitteln](requirements/req-0013-kandidaten-automatisch-ermitteln.md) — EPIC-02, solver, umgesetzt
- [REQ-0014 Schrittweise Lösungshilfe](requirements/req-0014-schrittweise-hilfe.md) — EPIC-02, solver, umgesetzt
- [REQ-0015 Lösungsstrategien implementieren](requirements/req-0015-loesungsstrategien-implementieren.md) — EPIC-03, beide, umgesetzt
- [REQ-0016 Gleiche Strategien in solver und generator](requirements/req-0016-gleiche-strategien-in-solver-und-generator.md) — EPIC-03, beide, umgesetzt
- [REQ-0017 Strategien außerhalb des Browsers testbar](requirements/req-0017-strategien-ausserhalb-browser-testbar.md) — EPIC-03, solver, umgesetzt
- [REQ-0018 Rätselgenerierung in Rust](requirements/req-0018-generierung-in-rust.md) — EPIC-04, generator, umgesetzt
- [REQ-0019 Rätsel in Schwierigkeitsgraden](requirements/req-0019-raetsel-in-schwierigkeitsgraden.md) — EPIC-04, generator, umgesetzt
- [REQ-0020 Monatliches Release mit Tagesrätseln](requirements/req-0020-monatliches-release.md) — EPIC-04, beide, entwurf
- [REQ-0021 Auswahl hervorheben](requirements/req-0021-auswahl-hervorheben.md) — EPIC-02, solver, umgesetzt
- [REQ-0022 Eingabereihenfolge wählen](requirements/req-0022-eingabereihenfolge-waehlen.md) — EPIC-01, solver, umgesetzt
- [REQ-0023 Mehrere Zellen markieren](requirements/req-0023-mehrere-zellen-markieren.md) — EPIC-01, solver, umgesetzt
- [REQ-0024 Zurücksetzen](requirements/req-0024-zuruecksetzen.md) — EPIC-01, solver, umgesetzt
- [REQ-0025 Zellen leeren](requirements/req-0025-zellen-leeren.md) — EPIC-01, solver, umgesetzt
- [REQ-0026 Aufbau der Spieloberfläche](requirements/req-0026-aufbau-der-spieloberflaeche.md) — EPIC-01, solver, umgesetzt
- [REQ-0027 Tagesrätsel auswählen](requirements/req-0027-tagesraetsel-auswaehlen.md) — EPIC-01, solver, umgesetzt
- [REQ-0028 Vollständige Ziffern deaktivieren](requirements/req-0028-vollstaendige-ziffern-deaktivieren.md) — EPIC-02, solver, umgesetzt
- [REQ-0029 Kandidaten einfärben](requirements/req-0029-kandidaten-einfaerben.md) — EPIC-02, solver, umgesetzt
- [REQ-0030 Erklärungsseiten der Lösungsstrategien](requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md) — EPIC-02, solver, umgesetzt
