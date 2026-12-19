---
id: REQ-0005
titel: Rückgängig
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung, gui-prototyp]
aktualisiert: 2026-12-19
---

# REQ-0005: Rückgängig

Der Spieler kann Spielzüge rückgängig machen.

## Akzeptanzkriterien

- Eingaben von Ziffern, Kandidaten und Einfärbungen (Zellen und Kandidaten) sind rückgängig machbar
- Mehrere Schritte nacheinander sind rückgängig machbar
- Nach der Lösung ist „Rückgängig“ gesperrt ([OPL-0082](../../ingest/3_processed/opl/opl-0082-geloeste-tagesraetsel-erneut-spielen.md))
- Eine Eingabe auf mehrere markierte Zellen ist ein Schritt ([REQ-0023](req-0023-mehrere-zellen-markieren.md))
- Leeren und Zurücksetzen sind rückgängig machbar ([REQ-0024](req-0024-zuruecksetzen.md), [REQ-0025](req-0025-zellen-leeren.md))

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0025 Zellen leeren](req-0025-zellen-leeren.md)
- [REQ-0029 Kandidaten einfärben](req-0029-kandidaten-einfaerben.md)

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- [GUI-Prototyp](../articles/gui-prototyp.md)
