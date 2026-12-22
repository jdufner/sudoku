---
id: OPL-0086
titel: Anzeigen, ob eine gesetzte Ziffer richtig ist
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0014-schrittweise-hilfe.md, ../../../wiki/requirements/req-0007-bisherige-spiele.md]
erstellt: 2026-12-22
geklaert: 2026-12-22
---

# OPL-0086: Anzeigen, ob eine gesetzte Ziffer richtig ist

## Frage

1. Was wird angezeigt?
2. Zählt die Anzeige als Hilfe?
3. Gilt sie auch für Kandidaten?
4. Wo wird sie eingeschaltet, und ist sie anfangs an?

## Kontext

Wunsch des Menschen (2026-12-22): Wird eine Zelle gesetzt, soll angezeigt werden können, ob die Ziffer richtig oder falsch ist. Die Funktion soll ein- und ausschaltbar sein.

Der `solver` kennt die Lösung jedes Rätsels, auch importierter, weil mehrdeutige Rätsel abgewiesen werden. Heute meldet nur die Hilfe falsche Ziffern, und zwar erst auf Knopfdruck. Dieser Hinweis zählt nicht als Hilfe ([REQ-0014](../../../wiki/requirements/req-0014-schrittweise-hilfe.md)). Ein Rätsel gilt erst als mit Hilfe gelöst, wenn die Hilfe einen Kandidaten oder Wert genannt hat ([OPL-0051](opl-0051-mit-hilfe-geloest.md)).

## Optionen

Zu Frage 1:

- a) Nur falsche Ziffern werden markiert, zum Beispiel in Rot, solange sie dastehen.
- b) Falsche Ziffern rot, richtige grün.

Zu Frage 2:

- a) Ja: Das Rätsel gilt als mit Hilfe gelöst, sobald die Anzeige eine falsche Ziffer markiert hat.
- b) Ja: Es gilt als mit Hilfe gelöst, sobald die Anzeige während des Spiels eingeschaltet war.
- c) Nein, wie der Fehlerhinweis der Hilfe.

Zu Frage 3:

- a) Nein, nur gesetzte Ziffern.
- b) Ja, auch Kandidaten, die nicht zur Lösung passen.

Zu Frage 4:

- a) Im Bereich „Hervorhebung“ (auf dem Handy unter „Ansicht“), anfangs aus, je Gerät gespeichert.
- b) Im Bereich „Hilfe“, anfangs aus, je Gerät gespeichert.

**Empfehlung:** 1a, 2a, 3a und 4b. Mit 1a bleibt das Spielfeld ruhig; mit 1b wäre fast jede Zelle grün. 2a ist fair, denn wer sofort erfährt, dass eine Ziffer falsch ist, kann ausprobieren, statt zu folgern. Wer keinen Fehler macht, verliert nichts. 2c machte das Ausprobieren unsichtbar. 3a hält es einfach, weil Kandidaten ohnehin oft unvollständig sind. Für 4b spricht, dass es eine Hilfe ist und keine reine Darstellung.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-22): 1a, 2a, 3a und 4b.

- Mit dem Schalter „Falsche Ziffern sofort zeigen (zählt als Hilfe)“ erscheinen selbst gesetzte Ziffern rot, die von der Lösung abweichen, solange sie dastehen. Richtige Ziffern und Kandidaten bleiben unmarkiert.
- Der Schalter ist anfangs aus und wird je Gerät gespeichert.
- Beim Test wünschte der Mensch (2026-12-22), ihn abweichend von 4b als letzten Schalter in den Bereich „Hervorhebung“ (auf dem Handy unter „Ansicht“) zu setzen und den Zusatz „(zählt als Hilfe)“ anzuhängen.
- Sobald eine falsche Ziffer markiert wird, gilt das Rätsel als mit Hilfe gelöst; gespeichert wird das wie Stufe 2b der Hilfe, auch für eine schon vorhandene falsche Ziffer beim Einschalten.
