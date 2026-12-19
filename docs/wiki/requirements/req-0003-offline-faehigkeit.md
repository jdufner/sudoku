---
id: REQ-0003
titel: Offline-Fähigkeit
epic: EPIC-01
komponente: solver
status: umgesetzt
quellen: [sudoku-projektbeschreibung]
aktualisiert: 2026-12-19
---

# REQ-0003: Offline-Fähigkeit

Das Spiel funktioniert ohne Netzwerkverbindung.

## Akzeptanzkriterien

- Nach dem ersten Laden ist das Spiel ohne Netzwerk nutzbar
- Bereits geladene Rätsel sind offline spielbar
- Umsetzung als Progressive Web App (Manifest und Service Worker), auf dem Handy installierbar
- Eine neue Version wird im Hintergrund geladen und gilt, sobald die App ganz geschlossen und neu geöffnet wurde; das laufende Spiel wird nicht unterbrochen
- Das Web-App-Manifest enthält Name, Symbole, Farben, Startadresse und `display: standalone`
- Vom Startbildschirm gestartet läuft das Spiel als eigene App ohne Adressleiste des Browsers, unter Android und iOS
- Startadresse und Symbole funktionieren auch unter einem Unterpfad (GitHub Pages)
- Hosting auf GitHub Pages; das Repository wird dazu öffentlich auf GitHub gespiegelt, GitHub Actions baut und veröffentlicht die App
- Erreichbar unter `https://jdufner.github.io/sudoku/`, ohne eigene Domain ([OPL-0063](../../ingest/3_processed/opl/opl-0063-github-pages-ohne-eigene-domain.md)); jeder Push auf `main` testet, baut und veröffentlicht die App, schlägt ein Test fehl, bleibt die bisherige Version online ([OPL-0062](../../ingest/3_processed/opl/opl-0062-adresse-und-veroeffentlichung.md))

## Siehe auch

- [OPL-0073](../../ingest/3_processed/opl/opl-0073-weg-der-veroeffentlichung-auf-github.md) Weg der Veröffentlichung auf GitHub
- [EPIC-01 Spielen](epics/epic-01-spielen.md)
- [REQ-0001 Spielbar auf Desktop und Handy](req-0001-desktop-und-handy.md)
- [OPL-0022](../../ingest/3_processed/opl/opl-0022-offline-und-hosting.md) Offline-Fähigkeit und Hosting
- [OPL-0028](../../ingest/3_processed/opl/opl-0028-hoster-des-solver.md) Hoster des solver
- [OPL-0039](../../ingest/3_processed/opl/opl-0039-aktualisierung-der-app.md) Aktualisierung der installierten App
- [OPL-0062](../../ingest/3_processed/opl/opl-0062-adresse-und-veroeffentlichung.md) Adresse und Veröffentlichung
- [OPL-0063](../../ingest/3_processed/opl/opl-0063-github-pages-ohne-eigene-domain.md) GitHub Pages ohne eigene Domain

## Quellen

- [Sudoku-Projektbeschreibung](../articles/sudoku-projektbeschreibung.md)
- Anforderung des Menschen vom 2026-12-13 (Manifest, Start als eigene App)
