---
id: REQ-0022
titel: Eingabereihenfolge wählen
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [gui-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0022: Eingabereihenfolge wählen

Der Spieler stellt ein, ob er zuerst die Zelle und dann die Ziffer wählt oder umgekehrt.

## Akzeptanzkriterien

- Einstellung „Zelle → Ziffer“: Zellen markieren, dann Ziffer, Kandidat oder Farbe wählen
- Einstellung „Ziffer → Zelle“: Ziffer, Kandidat oder Farbe wählen, dann Zellen anklicken oder überstreichen
- Bei „Zelle → Ziffer“ wird die gewählte Ziffer im Ziffernblock beim Antippen oder Tastendruck kurz blau und danach wieder normal; sie bleibt nicht eingeschaltet
- Wird dieselbe Ziffer oder derselbe Kandidat erneut in die Zelle eingegeben, wird die Eingabe entfernt; Ausnahme: vollständige Ziffern ([REQ-0028](req-0028-vollstaendige-ziffern-deaktivieren.md))
- Bei „Ziffer → Zelle“ bleibt die Wahl aktiv, bis sie erneut angeklickt wird
- Bei „Ziffer → Zelle“ setzen Leertaste oder Enter die Wahl in die ausgewählte Zelle
- Ein kurzer Hinweis unter dem Ziffernblock erklärt den aktuellen Ablauf

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0023 Mehrere Zellen markieren](req-0023-mehrere-zellen-markieren.md)
- [REQ-0028 Vollständige Ziffern deaktivieren](req-0028-vollstaendige-ziffern-deaktivieren.md)
- [REQ-0029 Kandidaten einfärben](req-0029-kandidaten-einfaerben.md)
- [OPL-0007](../../ingest/3_processed/opl/opl-0007-eingabereihenfolge.md) Reihenfolge der Eingabe
- [OPL-0031](../../ingest/3_processed/opl/opl-0031-ziffernblock-bei-zelle-zuerst.md) Ziffernblock bei Eingabe „Zelle → Ziffer“
- [OPL-0036](../../ingest/3_processed/opl/opl-0036-wirkung-gesetzter-ziffern.md) Wirkung gesetzter Ziffern

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
