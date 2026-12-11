---
id: OPL-0028
titel: Hoster des solver
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0028: Hoster des solver

## Frage

Wo wird der `solver` als Progressive Web App gehostet?

## Kontext

[OPL-0022](opl-0022-offline-und-hosting.md) hat die Wahl des Hosters vertagt. Der Service Worker braucht HTTPS; das Repository liegt bisher nur auf einem Gitea-Server im lokalen Netz. Nach dem ersten Laden läuft die App offline, ein Ausfall des Hosters verzögert nur Updates und das monatliche Release.

## Optionen

1. GitHub Pages: kostenlos bei öffentlichem Repository, HTTPS automatisch, Build und Auslieferung per GitHub Actions; Betreiber Microsoft (USA).
2. Codeberg Pages: kostenlos, gemeinnütziger Verein in der EU, nur für frei lizenzierte Projekte, weniger ausgebaute CI.
3. Eigener Server (Raspberry Pi): volle Kontrolle, aber Erreichbarkeit von außen, Zertifikat, Updates und Sicherheit des Heimnetzes in eigener Verantwortung.

**Empfehlung:** Option 1, wenn das Projekt öffentlich sein darf.

## Entscheidung

Option 1. Der `solver` wird auf GitHub Pages gehostet. Das Repository wird dazu öffentlich auf GitHub gespiegelt (z. B. per Push-Mirror aus Gitea); GitHub Actions baut und veröffentlicht die App.
