---
id: OPL-0091
titel: Content-Security-Policy für App und Erklärungsseiten
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md, ../../../wiki/requirements/req-0030-erklaerungsseiten-der-loesungsstrategien.md]
erstellt: 2026-12-22
geklaert: 2026-12-22
---

# OPL-0091: Content-Security-Policy für App und Erklärungsseiten

## Frage

1. Wie streng soll die Content-Security-Policy sein?
2. Für welche Seiten gilt sie?

## Kontext

Ergebnis der Sicherheitsprüfung vom 2026-12-22. Die App gibt dem Browser keine Regeln vor, woher Skripte, Stile und Daten kommen dürfen. Eine Content-Security-Policy (CSP) begrenzt den Schaden, falls doch einmal fremder Code eingeschleust würde. Eine solche Stelle ist heute nicht bekannt.

GitHub Pages erlaubt keine eigenen HTTP-Header, deshalb ginge es nur als `<meta http-equiv="Content-Security-Policy">`. Damit fehlen einige Regeln, etwa `frame-ancestors`, das das Einbetten in fremde Seiten verbietet.

Die App lädt alles von der eigenen Adresse; Verweise auf SudokuWiki und Sudopedia öffnen nur neue Tabs. Allerdings schreibt das Spielfeld Stilangaben direkt in die Zellen (`style="..."` in erzeugtem HTML). Diese sind ohne `'unsafe-inline'` bei Stilen nicht erlaubt.

## Optionen

Zu Frage 1:

- a) Streng bei Skripten, nachsichtig bei Stilen: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'`.
- b) Wie a, aber ohne `'unsafe-inline'`; dazu muss das Spielfeld seine Stile auf anderem Weg setzen.

Zu Frage 2:

- a) Für die App und die Erklärungsseiten unter `strategien/`.
- b) Nur für die App.

**Empfehlung:** 1a und 2a. Gefährlich sind eingeschleuste Skripte, und die verbietet schon a. b bräuchte Umbauten am Spielfeld bei kaum mehr Schutz. Die Erklärungsseiten setzen HTML aus Markdown ein, deshalb sollten sie dieselbe Regel bekommen. Die Browsertests prüfen danach, dass nichts blockiert wird.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-22): 1a und 2a. `index.html` und die Erklärungsseiten unter `strategien/` tragen `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'`. Ein Browsertest öffnet App, Web Worker, Erklärung und eine Erklärungsseite und schlägt fehl, wenn der Browser dabei etwas blockiert.
