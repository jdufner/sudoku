# Sudoku Solver & Generator

**[jdufner.github.io/sudoku](https://jdufner.github.io/sudoku/)**

Sudoku im Browser, auf Desktop und Handy: tägliche Rätsel in bis zu vier Schwierigkeitsgraden, Kandidaten und Farben zum Markieren und Tipps, die den nächsten Lösungsschritt erklären.
Alle [Lösungsstrategien](https://jdufner.github.io/sudoku/strategien/) sind mit Beispielen erklärt.
Kostenlos, werbefrei und ohne Anmeldung; der Spielstand bleibt im Browser gespeichert.

## Einleitung

Dieses Projekt stellt ein Sudokuspiel mit Lösungshilfe (`solver`) und einen Sudokugenerator (`generator`) bereit.
Das Spiel ist spielbar, der Generator erzeugt Rätsel in den Graden Leicht, Mittel, Schwierig und Extrem.

Das Sudokuspiel bringt je Tag ein leichtes, ein mittleres und ein schwieriges Rätsel mit, ab Januar 2027 auch ein extremes; bisher gibt es sie für Dezember 2026 bis Februar 2027.
Rätsel lassen sich auch importieren.
Das Spiel bietet verschiedene Hilfsmittel wie Kandidaten, Hervorhebungen und Einfärbungen sowie Lösungstipps an.
Die Anwendung ist in HTML, CSS und TypeScript implementiert.
Sie funktioniert auch offline und ist werbefrei.

Der Sudokugenerator erstellt auf der Kommandozeile die Tagesrätsel eines Monats ([Bedienung](generator/README.md)).
Der höchste Grad, Letzter Ausweg, folgt mit seiner Lösungsstrategie.
Er ist in Rust implementiert, um schnell und ressourcenschonend zu arbeiten.

Beide Anwendungen nutzen eine gemeinsame Dokumentation mit einer Beschreibung der Lösungsalgorithmen.

## Anmerkungen

* Projektsprache: Deutsch
* Sprache von Skills: Deutsch oder Englisch
