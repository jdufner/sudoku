---
id: OPL-0048
titel: Kandidaten der Lösungshilfe und Notizen des Spielers
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0014-schrittweise-hilfe.md, ../../../wiki/requirements/req-0016-gleiche-strategien-in-solver-und-generator.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md, ../../../wiki/requirements/req-0011-kandidaten-anzeigen.md, ../../../wiki/requirements/req-0013-kandidaten-automatisch-ermitteln.md, ../../../wiki/requirements/req-0024-zuruecksetzen.md, ../../../wiki/articles/kandidat.md]
erstellt: 2026-12-14
geklaert: 2026-12-14
---

# OPL-0048: Kandidaten der Lösungshilfe und Notizen des Spielers

## Frage

Mit welchen Kandidaten rechnet die Lösungshilfe, wenn die Notizen des Spielers unvollständig sind?

## Kontext

[OPL-0018](opl-0018-umfang-der-loesungshilfe.md) legt die Kandidaten des Spielers zugrunde und meldet einen fehlenden richtigen Kandidaten als Fehler. Ein Spieler, der ohne Kandidaten beginnt und selbst notiert, hat aber lange unvollständige Notizen. Ein fehlender Kandidat kann dann „ausgeschlossen“ oder „noch nicht notiert“ bedeuten. Die Hilfe würde Fehler melden, wo keine sind, und Schritte falsch begründen.

Herkunft: Frage nach der Umsetzung der leichten Strategien (2026-12-14).

## Optionen

1. Das Spiel merkt sich, ob die Kandidaten vollständig sind (nach „Kandidaten ermitteln“ oder auf Knopfdruck). Nur dann rechnet die Hilfe mit ihnen, sonst mit den nach den Regeln möglichen.
2. Die Hilfe führt eine eigene, unsichtbare Liste; die Notizen bleiben davon getrennt. Schritte, die der Spieler nach seinen Notizen schon kennt, überspringt sie.
3. Wie Option 2, zusätzlich gilt jedes Entfernen einer Notiz als Ausschluss. Ein korrigierter Tippfehler sähe genauso aus.

**Empfehlung:** Option 2. Sie braucht keinen Umschalter und lässt die Notizen unberührt.

## Entscheidung

Option 2, sie ersetzt in OPL-0018 die Grundlage der Hilfe und die Meldung fehlender Kandidaten. Gespeichert werden nur die von der Hilfe ausgeschlossenen Kandidaten; die Liste der Hilfe sind die nach den Spielregeln möglichen ohne die ausgeschlossenen. Die Regeln stehen in [REQ-0014](../../../wiki/requirements/req-0014-schrittweise-hilfe.md).

In Kauf genommen:

- Hat der Spieler einen Kandidaten nur noch nicht notiert, kann die Hilfe den Schritt überspringen. Das Ergebnis bleibt richtig, es entfällt nur die Erklärung.
- Ausschlüsse des Spielers mit Strategien, die die Hilfe noch nicht beherrscht, kennt sie nicht. Sie findet dann womöglich keinen Schritt.
