---
id: REQ-0014
titel: Schrittweise Lösungshilfe
epic: EPIC-02
komponente: solver
status: entwurf
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-14
---

# REQ-0014: Schrittweise Lösungshilfe

Das Spiel hilft schrittweise beim nächsten Lösungsschritt: dem Eliminieren von Kandidaten oder dem Setzen eines Werts.

## Akzeptanzkriterien

- Die Hilfe ist mehrstufig: 1. Nennung der Lösungsstrategie; 2. Nennung der betroffenen Häuser und des Kandidaten bzw. Werts (diese Stufe kann noch geteilt werden); 3. Eliminieren der Kandidaten bzw. Setzen des Werts
- Stufen und Darstellung werden je Strategie im Strategie-Artikel festgelegt ([REQ-0015](req-0015-loesungsstrategien-implementieren.md))
- Weicht eine gesetzte Ziffer von der Lösung ab, meldet die Hilfe zuerst diesen Fehler; fehlende Notizen sind kein Fehler
- Die Hilfe rechnet mit einer eigenen Liste und nicht mit den Notizen des Spielers (siehe unten)

## Bedienung

- Ein Knopf „Nächster Schritt“ (Taste H) im Bereich Hilfe führt durch die Stufen; seine Beschriftung nennt, was als Nächstes geschieht („Mehr Hilfe“, „Ziffer setzen“, „Kandidaten entfernen“)
- Danach nennt die Hilfe, was sich geändert hat, und hebt die Zellen hervor
- „Hilfe schließen“, Esc und jeder Zug beenden die Hilfe
- Ab Stufe 2 ersetzen die Hervorhebungen der Hilfe die übrigen: Häuser violett hinterlegt, Kandidaten des Musters gefüllt, zu entfernende rot umrandet. Die Kandidaten der Hilfe erscheinen in allen leeren Zellen der hervorgehobenen Häuser, immer im 3x3-Raster.
- Greift keine Strategie, sagt die Hilfe das; bei gelöstem Rätsel ist der Knopf deaktiviert

## Kandidaten der Hilfe

Die Notizen des Spielers ([REQ-0011](req-0011-kandidaten-anzeigen.md)) dürfen unvollständig sein. Die Liste der Hilfe ist immer vollständig und unsichtbar: die nach den [Spielregeln](../articles/spielregeln.md) möglichen Kandidaten ohne die **ausgeschlossenen**. Ausgeschlossen sind Kandidaten, die ein Schritt der Hilfe entfernt hat.

- Als notiert gilt ein Kandidat in einer der beiden Gruppen (Raster bzw. rechts oben oder mittig)
- **Bekannte Schritte:** Haben alle Zellen, aus denen ein Schritt Kandidaten entfernt, Notizen und ist der Kandidat in keiner davon notiert, überspringt die Hilfe den Schritt. Sie schließt die Kandidaten aus und sucht weiter. Schritte, die eine Ziffer setzen, werden nie übersprungen.
- **Darstellung:** In Stufe 2 zeigen die beteiligten Zellen vorübergehend die Kandidaten der Hilfe, von den Notizen unterscheidbar
- **Anwenden:** Stufe 3 setzt die Ziffer oder schließt die Kandidaten aus. Aus den Notizen werden sie entfernt, falls sie dort stehen; ergänzt wird nichts.
- **Neu notieren:** Notiert der Spieler einen ausgeschlossenen Kandidaten, ist er nicht mehr ausgeschlossen. „Kandidaten ermitteln“ hebt so alle Ausschlüsse auf ([REQ-0013](req-0013-kandidaten-automatisch-ermitteln.md)).
- **Zurücksetzen:** Werden alle Kandidaten gelöscht, entfallen auch die Ausschlüsse ([REQ-0024](req-0024-zuruecksetzen.md))
- Die Ausschlüsse gehören zum Spielstand ([REQ-0006](req-0006-spielstand-speichern.md)) und zu „Rückgängig“ ([REQ-0005](req-0005-rueckgaengig.md))

Ändert [OPL-0018](../../ingest/3_processed/opl/opl-0018-umfang-der-loesungshilfe.md) durch [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md): Dort rechnete die Hilfe mit den Kandidaten des Spielers und meldete fehlende richtige Kandidaten als Fehler.

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [Lösungsstrategien](../articles/loesungsstrategien.md)
- [Haus](../articles/haus.md)
- [OPL-0018](../../ingest/3_processed/opl/opl-0018-umfang-der-loesungshilfe.md) Umfang der schrittweisen Lösungshilfe
- [OPL-0048](../../ingest/3_processed/opl/opl-0048-kandidaten-der-loesungshilfe.md) Kandidaten der Lösungshilfe und Notizen des Spielers

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
