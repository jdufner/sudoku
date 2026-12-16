# Sudoku Solver & Generator

## Einleitung

Dieses Projekt stellt ein Sudokuspiel mit Lösungshilfe (`solver`) und einen Sudokugenerator (`generator`) bereit.
Das Spiel ist spielbar, der Generator erzeugt Rätsel in den Graden Leicht, Schwierig und Teuflisch.

Das Sudokuspiel soll eigene Rätsel in unterschiedlichen Schwierigkeitsgraden mitbringen; bisher enthält es nur ein Beispielrätsel.
Rätsel lassen sich auch importieren.
Das Spiel bietet verschiedene Hilfsmittel wie Kandidaten, Hervorhebungen und Einfärbungen sowie Lösungstipps an.
Die Anwendung ist in HTML, CSS und TypeScript implementiert.
Sie funktioniert auch offline und ist werbefrei.

Der Sudokugenerator erstellt auf der Kommandozeile die Tagesrätsel eines Monats ([Bedienung](generator/README.md)).
Die höheren Schwierigkeitsgrade folgen mit ihren Lösungsstrategien.
Er ist in Rust implementiert, um schnell und ressourcenschonend zu arbeiten.

Beide Anwendungen nutzen eine gemeinsame Dokumentation mit einer Beschreibung der Lösungsalgorithmen.

## Anmerkungen

* Projektsprache: Deutsch
* Sprache von Skills: Deutsch oder Englisch
