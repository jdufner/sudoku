---
id: REQ-0028
titel: Vollständige Ziffern deaktivieren
epic: EPIC-02
komponente: solver
status: umgesetzt
quellen: []
aktualisiert: 2026-12-22
---

# REQ-0028: Vollständige Ziffern deaktivieren

Der Ziffernblock zeigt, welche Ziffern vollständig gesetzt sind: Ihre Tasten sind deaktiviert.

## Akzeptanzkriterien

- Steht eine Ziffer 9-mal auf dem Spielfeld (vorgegeben oder selbst gesetzt) und ohne Regelkonflikt, ist ihre Taste im Ziffernblock deaktiviert und sichtbar abgeblendet
- Steht die Ziffer in einem Regelkonflikt, bleibt die Taste aktiv; mit der Lösung wird nicht abgeglichen
- Gilt in den Modi Ziffer und Kandidat (auch Mittig) und ebenso für die Tasten 1–9 der Tastatur
- In den Modi Farbe und Kandidatenfarbe bleiben alle Tasten aktiv
- In den Modi Ziffer und Kandidat (auch Mittig) steht klein unter jeder Ziffer, wie oft sie auf dem Spielfeld steht, z. B. „3/9“; gezählt wird wie oben, also Vorgaben und eigene Ziffern ohne Abgleich mit der Lösung. Immer sichtbar, nicht abschaltbar ([OPL-0088](../../ingest/3_processed/opl/opl-0088-anzahl-auf-den-zifferntasten.md))
- Wird eine der 9 Ziffern entfernt (Löschen, Rückgängig, Zurücksetzen, Überschreiben), ist die Taste sofort wieder aktiv
- Eine vollständige Ziffer wird über „Löschen“ oder „Rückgängig“ entfernt, nicht durch erneutes Drücken ihrer Taste
- Bei „Ziffer → Zelle“ wird die aktive Wahl verworfen, sobald die Ziffer vollständig ist

## Siehe auch

- [EPIC-02 Hilfsmittel](epics/epic-02-hilfsmittel.md)
- [REQ-0022 Eingabereihenfolge wählen](req-0022-eingabereihenfolge-waehlen.md)
- [REQ-0023 Mehrere Zellen markieren](req-0023-mehrere-zellen-markieren.md)
- [REQ-0025 Zellen leeren](req-0025-zellen-leeren.md)
- [REQ-0026 Aufbau der Spieloberfläche](req-0026-aufbau-der-spieloberflaeche.md)
- [OPL-0088](../../ingest/3_processed/opl/opl-0088-anzahl-auf-den-zifferntasten.md) Anzahl gesetzter Ziffern auf den Zifferntasten

## Quellen

- Anforderung des Menschen vom 2026-12-13, siehe [OPL-0033](../../ingest/3_processed/opl/opl-0033-vollstaendige-ziffern-deaktivieren.md) Vollständige Ziffern deaktivieren
