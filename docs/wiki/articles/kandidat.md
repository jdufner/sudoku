---
titel: Kandidat
typ: begriff
tags: [grundlagen, hilfsmittel]
quellen: [sudoku-projektbeschreibung, gui-prototyp]
aktualisiert: 2026-12-14
---

# Kandidat

Ein Kandidat ist eine Ziffer, die in einer leeren Zelle noch stehen kann. Anfangs hat jede Zelle die Kandidaten 1–9. Kandidaten werden durch die [Spielregeln](spielregeln.md) und durch [Lösungsstrategien](loesungsstrategien.md) eliminiert, bis je Zelle nur einer übrig bleibt.

Das Spiel soll Kandidaten anzeigen und automatisch ermitteln können, siehe [REQ-0011](../requirements/req-0011-kandidaten-anzeigen.md) und [REQ-0013](../requirements/req-0013-kandidaten-automatisch-ermitteln.md).

## Notizen und Kandidaten der Hilfe

Das Spiel unterscheidet zwei Listen: die Notizen des Spielers, die unvollständig sein dürfen, und die vollständige, unsichtbare Liste, mit der die Lösungshilfe rechnet. Details: [REQ-0014](../requirements/req-0014-schrittweise-hilfe.md).

## Darstellung

Im Spiel werden Kandidaten entweder im verkleinerten 3x3-Raster oder als zwei Gruppen gleichzeitig angezeigt: mittig in der Zelle (Center-Notation) und rechts oben (Corner-Notation). Raster und rechts oben zeigen dieselben Kandidaten; die mittigen sind eine zusätzliche Gruppe des Spielers. Details: [REQ-0011](../requirements/req-0011-kandidaten-anzeigen.md).

Einzelne Kandidaten lassen sich einfärben, siehe [REQ-0029](../requirements/req-0029-kandidaten-einfaerben.md).

## Siehe auch

- [Spielfeld](spielfeld.md)
- [Lösungsstrategien](loesungsstrategien.md)

## Quellen

- [Sudoku-Projektbeschreibung](sudoku-projektbeschreibung.md)
- [GUI-Prototyp](gui-prototyp.md)
