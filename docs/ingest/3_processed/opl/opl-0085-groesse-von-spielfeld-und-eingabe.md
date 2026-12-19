---
id: OPL-0085
titel: Größe von Spielfeld und Eingabe
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0085: Größe von Spielfeld und Eingabe

## Frage

Wie lassen sich Spielfeld und Eingabe größer und kleiner machen?

## Kontext

Wunsch des Menschen beim Test der neuen Aufteilung (2026-12-19): Knöpfe „+“ und „−“, dazu ein Kasten für Version und Wechsel des Aufbaus und ein treffenderer Titel für den Bereich „Darstellung“.

## Entscheidung

Bei der Umsetzung so festgelegt; die Einzelheiten stammen von der KI und lassen sich ändern:

- Spielfeld und Eingabe wachsen und schrumpfen gemeinsam in Schritten von 10 %, von 70 % bis 200 %; die Seitenleiste bleibt gleich groß. Die Wahl wird je Gerät gespeichert.
- Größer als das Fenster wird beides nicht; „+“ ist dann gesperrt. Passt die Eingabe wegen der Größe nicht mehr unter das Spielfeld, rückt sie daneben ([OPL-0084](opl-0084-umschalten-zwischen-desktop-und-handy.md)).
- Auf Wunsch des Menschen gibt es die Knöpfe auch im Handy-Aufbau. Dort gilt als Grenze, dass Spielfeld und Eingabe ohne Scrollen passen. Füllt das Spielfeld schon die ganze Breite aus, wächst nur noch die Eingabe.
- Sie stehen mit dem Wechsel des Aufbaus und der Version im Bereich „Darstellung“ am Ende der Seitenleiste, auf dem Handy unter „Ansicht“.
- Auf Wunsch des Menschen heißt dieser Bereich „Darstellung“ und ist einklappbar wie die anderen, also auch anfangs zu ([OPL-0083](opl-0083-bereiche-anfangs-eingeklappt.md)). Der frühere Bereich „Darstellung“ heißt „Kandidaten“, weil er nur deren Anzeige einstellt.
