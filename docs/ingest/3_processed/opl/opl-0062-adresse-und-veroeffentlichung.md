---
id: OPL-0062
titel: Adresse und Veröffentlichung
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-17
geklaert: 2026-12-17
---

# OPL-0062: Adresse und Veröffentlichung

## Frage

Unter welcher Adresse läuft der `solver` auf GitHub Pages, und was wird dafür öffentlich?

## Kontext

Nach [OPL-0028](opl-0028-hoster-des-solver.md) wird der `solver` auf GitHub Pages gehostet. Der Mensch möchte ihn automatisch unter seiner Domain `jdufner.de` veröffentlichen. `jdufner.de` und `www.jdufner.de` zeigen bereits auf einen anderen Server; die DNS-Einträge verwaltet Strato. GitHub Pages ist im kostenlosen Tarif nur für öffentliche Repositorys möglich.

Herkunft: Anweisung des Menschen (2026-12-17).

## Optionen

Adresse:

1. Eigene Subdomain `sudoku.jdufner.de` (CNAME auf GitHub Pages); die bestehende Seite unter `jdufner.de` bleibt unberührt.
2. Die Hauptdomain `jdufner.de`; was dort bisher läuft, ist danach nicht mehr erreichbar.

Umfang:

1. Das ganze Repository wird öffentlich gespiegelt, samt Verlauf, `docs/` und `.claude/`; GitHub Actions testet, baut und veröffentlicht.
2. Nur die gebaute App kommt in ein öffentliches Repository; gebaut wird lokal.

**Empfehlung:** jeweils Option 1.

## Entscheidung

Jeweils Option 1: `https://sudoku.jdufner.de`, ganzes Repository öffentlich. Der Workflow `.github/workflows/pages.yml` führt bei jedem Push auf `main` die Unit- und Browsertests aus, baut den `solver` und veröffentlicht ihn; schlägt ein Schritt fehl, bleibt die bisherige Version online. Die Domain wird in den Einstellungen des Repositorys eingetragen, nicht in einer Datei.
