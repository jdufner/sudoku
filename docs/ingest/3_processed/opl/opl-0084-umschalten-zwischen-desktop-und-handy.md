---
id: OPL-0084
titel: Umschalten zwischen Desktop- und Handy-Aufbau
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0001-desktop-und-handy.md, ../../../wiki/requirements/req-0026-aufbau-der-spieloberflaeche.md, ../../../wiki/requirements/req-0006-spielstand-speichern.md]
erstellt: 2026-12-19
geklaert: 2026-12-19
---

# OPL-0084: Umschalten zwischen Desktop- und Handy-Aufbau

## Frage

1. Wo steht der Knopf?
2. Wird die Wahl gespeichert, und wie kommt der Spieler zur automatischen Wahl zurück?
3. Wie sieht der Desktop-Aufbau auf einem schmalen Bildschirm aus?

## Kontext

Wunsch des Menschen (2026-12-19): ein Knopf, um zwischen Desktop-Modus und Handy-Modus hin- und herzuschalten.

Heute entscheidet allein die Breite des Fensters: unter 768 px gilt der Handy-Aufbau, sonst der Desktop-Aufbau ([OPL-0027](opl-0027-zielgeraete-und-browser.md)). Ein Handy im Querformat kann deshalb schon den Desktop-Aufbau zeigen. Das Spielfeld des Desktop-Aufbaus ist fest 480 px breit und passt so nicht auf ein Handy im Hochformat.

Der Handy-Aufbau auf einem breiten Bildschirm ist unproblematisch: Er steht mittig und ist höchstens 480 px breit.

## Optionen

Zu Frage 1:

- a) In der Kopfzeile neben dem Timer, als Symbol; in beiden Aufbauten immer sichtbar.
- b) Auf dem Desktop unten in der Seitenleiste, auf dem Handy im Reiter „Ansicht“, jeweils bei der Version; mit Text „Zum Handy-Aufbau“ bzw. „Zum Desktop-Aufbau“.

Zu Frage 2:

- a) Die Wahl wird auf dem Gerät gespeichert. Schaltet der Spieler auf den Aufbau zurück, der zur Breite passt, gilt wieder die automatische Wahl.
- b) Auswahl mit drei Möglichkeiten: Automatisch, Desktop, Handy; gespeichert.
- c) Die Wahl gilt nur bis zum nächsten Laden.

Zu Frage 3:

- a) Dieselben Bereiche untereinander, das Spielfeld auf die Breite verkleinert; die Seite scrollt.
- b) Wie „Desktop-Website“ im Browser: die ganze Seite nebeneinander und verkleinert; zum Bedienen muss man hineinzoomen.

**Empfehlung:** 1b, 2a und 3a. In der Kopfzeile ist auf dem Handy wenig Platz, und der Knopf wird selten gebraucht. 2a kommt mit einem Knopf aus und braucht keine dritte Möglichkeit. Mit 3a bleiben Schrift und Tasten groß genug zum Tippen.

## Entscheidung

1b, 2a und 3a; das ergänzt [OPL-0027](opl-0027-zielgeraete-und-browser.md).

Zusätzlicher Wunsch des Menschen: Passt der Bereich „Eingabe“ im Desktop-Aufbau nicht ganz unter das Spielfeld, rückt er daneben. Umgesetzt für Fenster unter 930 px Höhe und ab 768 px Breite:

- Ab 1230 px Breite stehen Spielfeld, Eingabe und Seitenleiste nebeneinander, darunter steht die Eingabe über der Seitenleiste.
- In sehr niedrigen oder schmalen Fenstern, etwa auf einem Handy im Querformat, wird das Spielfeld dabei kleiner, damit es ganz zu sehen ist.
