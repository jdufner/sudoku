---
id: REQ-0014
titel: Schrittweise Lösungshilfe
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-22
---

# REQ-0014: Schrittweise Lösungshilfe

Das Spiel hilft schrittweise beim nächsten Lösungsschritt: dem Eliminieren von Kandidaten oder dem Setzen eines Werts.

## Akzeptanzkriterien

- Die Hilfe ist mehrstufig: 1. Nennung der Lösungsstrategie; 2. Nennung der betroffenen Häuser und des Kandidaten bzw. Werts (diese Stufe kann noch geteilt werden); 3. Eliminieren der Kandidaten bzw. Setzen des Werts
- Stufen und Darstellung werden je Strategie im Strategie-Artikel festgelegt ([REQ-0015](req-0015-loesungsstrategien-implementieren.md))
- Weicht eine gesetzte Ziffer von der Lösung ab, meldet die Hilfe zuerst diesen Fehler; fehlende Notizen sind kein Fehler
- Die Hilfe rechnet mit einer eigenen Liste und nicht mit den Notizen des Spielers (siehe unten)
- Der Schalter „Falsche Ziffern sofort zeigen (zählt als Hilfe)“ im Bereich Hervorhebung färbt selbst gesetzte Ziffern rot, die von der Lösung abweichen, solange sie dastehen; richtige Ziffern und Kandidaten bleiben unmarkiert. Er ist anfangs aus und wird je Gerät gespeichert ([OPL-0086](../../ingest/3_processed/opl/opl-0086-richtig-oder-falsch-anzeigen.md))

## Bedienung

- Ein Knopf (Taste H) im Bereich Hilfe führt durch die Stufen; seine Beschriftung nennt, was als Nächstes geschieht: „Tipp anzeigen“, „Mehr Hilfe“, „Ziffer setzen“ bzw. „Kandidaten entfernen“, danach „Nächster Tipp“
- Der Hilfetext steht unter dem Knopf, damit dieser beim Durchklicken an seiner Stelle bleibt
- Danach nennt die Hilfe, was sich geändert hat, und hebt die Zellen hervor
- „Hilfe schließen“, Esc und jeder Zug beenden die Hilfe
- Ab Stufe 2 ersetzen die Hervorhebungen der Hilfe die übrigen: Häuser violett hinterlegt, Kandidaten des Musters gefüllt, bei Simple Colouring in zwei Farben, zu entfernende rot umrandet. Die Kandidaten der Hilfe erscheinen in allen leeren Zellen der hervorgehobenen Häuser, immer im 3x3-Raster.
- Greift keine Strategie, sagt die Hilfe das; bei gelöstem Rätsel ist der Knopf deaktiviert

## Mit Hilfe gelöst

- Ein Rätsel gilt als mit Hilfe gelöst, sobald die Hilfe einen Kandidaten oder Wert genannt hat (Stufe 2b der Strategie-Artikel). Die Strategie (Stufe 1) und der Ort (Stufe 2a) zählen nicht, ebenso wenig der Hinweis der Hilfe auf eine falsche Ziffer und „Kandidaten ermitteln“. Markiert dagegen „Falsche Ziffern sofort zeigen“ eine Ziffer, zählt das wie Stufe 2b ([OPL-0086](../../ingest/3_processed/opl/opl-0086-richtig-oder-falsch-anzeigen.md)).
- Gespeichert wird die höchste gesehene Stufe ([REQ-0006](req-0006-spielstand-speichern.md)), nicht das Ergebnis, und zwar sofort und nicht erst mit dem nächsten Zug. Ein noch nicht begonnenes Rätsel gilt damit ab dem ersten Tipp als begonnen; Ausnahme sind unlesbare und ersetzte Stände ([REQ-0006](req-0006-spielstand-speichern.md)). Eine andere Grenze gilt deshalb auch für schon gespeicherte Spiele.
- „Rückgängig“ und „Zurücksetzen“ ändern den Vermerk nicht
- Der Vermerk erscheint in der Meldung, z. B. „Mit Hilfe gelöst in 12:34 min!“, und in den Listen ([REQ-0007](req-0007-bisherige-spiele.md), [REQ-0027](req-0027-tagesraetsel-auswaehlen.md))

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
- [OPL-0051](../../ingest/3_processed/opl/opl-0051-mit-hilfe-geloest.md) Mit Hilfe gelöste Rätsel
- [OPL-0086](../../ingest/3_processed/opl/opl-0086-richtig-oder-falsch-anzeigen.md) Anzeigen, ob eine gesetzte Ziffer richtig ist

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
