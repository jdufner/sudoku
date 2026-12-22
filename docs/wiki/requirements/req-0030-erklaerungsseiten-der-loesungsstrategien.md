---
id: REQ-0030
titel: Erklärungsseiten der Lösungsstrategien
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: []
aktualisiert: 2026-12-22
---

# REQ-0030: Erklärungsseiten der Lösungsstrategien

Jede umgesetzte Lösungsstrategie hat in der App eine Erklärungsseite mit Beispielen. Der Tipp der Lösungshilfe verweist darauf.

## Akzeptanzkriterien

- Jede umgesetzte Strategie ([Lösungsstrategien](../articles/loesungsstrategien.md)) hat eine Erklärungsseite in der App; sie wird mit der App ausgeliefert und ist offline nutzbar ([REQ-0003](req-0003-offline-faehigkeit.md))
- Der Text kommt beim Build aus dem Wiki-Artikel der Strategie: Muster, Begründung, Wirkung und Voraussetzung; ohne Suchreihenfolge, Lösungshilfe, Testfälle, Siehe auch und Quellen, ohne Verweise auf Anforderungen und offene Punkte
- Verweise auf andere Strategien führen zu deren Erklärungsseite
- Jede Erklärungsseite verweist am Ende unter „Mehr dazu“ auf die passenden Seiten von SudokuWiki und Sudopedia; sie stammen aus den Quellen des Artikels, öffnen einen neuen Tab und brauchen eine Internetverbindung
- Je Strategie mindestens 2 Beispiele, bei mehreren Varianten mindestens eines je Variante; die Beispiele sind die Testfälle aus dem Artikel, in dessen Reihenfolge
- Ein Beispiel zeigt das Spielfeld mit allen Kandidaten und die Hervorhebung wie in Stufe 2b der Lösungshilfe ([REQ-0014](req-0014-schrittweise-hilfe.md)), dazu deren Text und das Ergebnis
- In jeder Stufe des Tipps ist der Name der Strategie ein Link auf ihre Erklärungsseite, in der ersten („Strategie: …“) ebenso wie am Anfang der späteren („X-Wing: …“) ([OPL-0061](../../ingest/3_processed/opl/opl-0061-link-nur-auf-dem-namen-der-strategie.md), geändert durch [OPL-0087](../../ingest/3_processed/opl/opl-0087-link-zur-strategie-in-allen-stufen.md))
- Die Erklärungsseite legt sich über das Spiel; zurück führt ein Knopf oder die Zurück-Funktion des Browsers. Das Spiel bleibt unverändert, die Spielzeit läuft währenddessen nicht
- Dieselben Erklärungen stehen als eigene Seiten unter `https://jdufner.github.io/sudoku/strategien/`, mit einer Indexseite nach Schwierigkeitsgrad; Links darauf stehen im Bereich „Lösungsstrategien“ und in der README; sie haben dieselbe Content-Security-Policy wie die App ([OPL-0091](../../ingest/3_processed/opl/opl-0091-content-security-policy.md)); die Indexseite verweist auf eine Seite mit der Zuordnung der [Strategien bei SudokuWiki und Sudopedia](../articles/strategien-sudokuwiki-und-sudopedia.md) ([OPL-0072](../../ingest/3_processed/opl/opl-0072-hilfe-seiten-mit-eigener-adresse.md))

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [REQ-0014 Schrittweise Lösungshilfe](req-0014-schrittweise-hilfe.md)
- [REQ-0015 Lösungsstrategien implementieren](req-0015-loesungsstrategien-implementieren.md)
- [OPL-0060](../../ingest/3_processed/opl/opl-0060-erklaerungsseiten-der-loesungsstrategien.md) Erklärungsseiten der Lösungsstrategien
- [OPL-0061](../../ingest/3_processed/opl/opl-0061-link-nur-auf-dem-namen-der-strategie.md) Link nur auf dem Namen der Strategie
- [OPL-0087](../../ingest/3_processed/opl/opl-0087-link-zur-strategie-in-allen-stufen.md) Verweis auf die Strategie in allen Stufen der Hilfe

## Quellen

- Anweisung des Menschen vom 2026-12-19: Zuordnung als eigene Seite, Verweise auf SudokuWiki und Sudopedia
- Anforderung des Menschen vom 2026-12-16, siehe [OPL-0060](../../ingest/3_processed/opl/opl-0060-erklaerungsseiten-der-loesungsstrategien.md)
