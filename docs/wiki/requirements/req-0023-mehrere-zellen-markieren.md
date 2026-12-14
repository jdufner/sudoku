---
id: REQ-0023
titel: Mehrere Zellen markieren
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [gui-prototyp]
aktualisiert: 2026-12-14
---

# REQ-0023: Mehrere Zellen markieren

Der Spieler markiert mehrere Zellen und setzt eine Ziffer, einen Kandidaten oder eine Farbe in allen gleichzeitig.

## Akzeptanzkriterien

- Markieren durch Ziehen mit Maus oder Finger
- Strg+Klick fügt eine Zelle hinzu oder entfernt sie
- Umschalt+Pfeiltaste erweitert die Markierung
- Ein Schalter „Mehrfachauswahl“ lässt Antippen Zellen hinzufügen (Touch)
- Die Eingabe wirkt auf alle markierten Zellen: Haben alle sie schon, wird sie entfernt, sonst überall gesetzt; Ausnahme: vollständige Ziffern ([REQ-0028](req-0028-vollstaendige-ziffern-deaktivieren.md))
- Vorgegebene Ziffern bleiben unverändert
- Die Änderung an mehreren Zellen ist ein Schritt für „Rückgängig“
- Bei „Ziffer → Zelle“ setzt Überstreichen die Eingabe in jede berührte Zelle; die erste Zelle entscheidet über Setzen oder Entfernen

## Siehe auch

- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0005 Rückgängig](req-0005-rueckgaengig.md)
- [REQ-0012 Zellen einfärben](req-0012-zellen-einfaerben.md)
- [OPL-0008](../../ingest/3_processed/opl/opl-0008-mehrfachauswahl.md) Mehrfachauswahl

## Quellen

- [GUI-Prototyp](../articles/gui-prototyp.md)
