---
id: REQ-0030
titel: Erklärungsseiten der Lösungsstrategien
epic: EPIC-02
komponente: solver
status: entwurf
quellen: []
aktualisiert: 2026-12-18
---

# REQ-0030: Erklärungsseiten der Lösungsstrategien

Jede umgesetzte Lösungsstrategie hat in der App eine Erklärungsseite mit Beispielen. Der Tipp der Lösungshilfe verweist darauf.

## Akzeptanzkriterien

- Jede umgesetzte Strategie ([Lösungsstrategien](../articles/loesungsstrategien.md)) hat eine Erklärungsseite in der App; sie wird mit der App ausgeliefert und ist offline nutzbar ([REQ-0003](req-0003-offline-faehigkeit.md))
- Der Text kommt beim Build aus dem Wiki-Artikel der Strategie: Muster, Begründung, Wirkung und Voraussetzung; ohne Suchreihenfolge, Lösungshilfe, Testfälle, Siehe auch und Quellen, ohne Verweise auf Anforderungen und offene Punkte
- Verweise auf andere Strategien führen zu deren Erklärungsseite
- Je Strategie mindestens 2 Beispiele, bei mehreren Varianten mindestens eines je Variante; die Beispiele sind die Testfälle aus dem Artikel, in dessen Reihenfolge
- Ein Beispiel zeigt das Spielfeld mit allen Kandidaten und die Hervorhebung wie in Stufe 2b der Lösungshilfe ([REQ-0014](req-0014-schrittweise-hilfe.md)), dazu deren Text und das Ergebnis
- In der ersten Stufe des Tipps („Strategie: …“) ist der Name der Strategie ein Link auf ihre Erklärungsseite; die späteren Stufen zeigen keinen Link ([OPL-0061](../../ingest/3_processed/opl/opl-0061-link-nur-auf-dem-namen-der-strategie.md))
- Die Erklärungsseite legt sich über das Spiel; zurück führt ein Knopf oder die Zurück-Funktion des Browsers. Das Spiel bleibt unverändert, die Spielzeit läuft währenddessen nicht
- Dieselben Erklärungen stehen als eigene Seiten unter `https://jdufner.github.io/sudoku/strategien/`, mit einer Indexseite nach Schwierigkeitsgrad; Links darauf stehen im Bereich „Lösungsstrategien“ und in der README ([OPL-0072](../../ingest/3_processed/opl/opl-0072-hilfe-seiten-mit-eigener-adresse.md))

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [REQ-0014 Schrittweise Lösungshilfe](req-0014-schrittweise-hilfe.md)
- [REQ-0015 Lösungsstrategien implementieren](req-0015-loesungsstrategien-implementieren.md)
- [OPL-0060](../../ingest/3_processed/opl/opl-0060-erklaerungsseiten-der-loesungsstrategien.md) Erklärungsseiten der Lösungsstrategien
- [OPL-0061](../../ingest/3_processed/opl/opl-0061-link-nur-auf-dem-namen-der-strategie.md) Link nur auf dem Namen der Strategie

## Quellen

- Anforderung des Menschen vom 2026-12-16, siehe [OPL-0060](../../ingest/3_processed/opl/opl-0060-erklaerungsseiten-der-loesungsstrategien.md)
