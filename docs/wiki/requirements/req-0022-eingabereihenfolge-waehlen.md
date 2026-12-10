---
id: REQ-0022
titel: Eingabereihenfolge wählen
epic: EPIC-01
komponente: solver
status: entwurf
quellen: [gui-prototyp]
aktualisiert: 2026-12-10
---

# REQ-0022: Eingabereihenfolge wählen

Der Spieler stellt ein, ob er zuerst die Zelle und dann die Ziffer wählt oder umgekehrt.

## Akzeptanzkriterien

- Einstellung „Zelle → Ziffer“: Zellen markieren, dann Ziffer, Kandidat oder Farbe wählen
- Einstellung „Ziffer → Zelle“: Ziffer, Kandidat oder Farbe wählen, dann Zellen anklicken oder überstreichen
- Bei „Ziffer → Zelle“ bleibt die Wahl aktiv, bis sie erneut angeklickt wird
- Bei „Ziffer → Zelle“ setzen Leertaste oder Enter die Wahl in die ausgewählte Zelle
- Ein kurzer Hinweis unter dem Ziffernblock erklärt den aktuellen Ablauf

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0023 Mehrere Zellen markieren](req-0023-mehrere-zellen-markieren.md)
- [OPL-0007](../../ingest/2_in-process/opl/opl-0007-eingabereihenfolge.md) Reihenfolge der Eingabe

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
