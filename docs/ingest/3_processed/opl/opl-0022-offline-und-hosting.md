---
id: OPL-0022
titel: Offline-Fähigkeit und Hosting
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md, ../../../wiki/requirements/req-0020-monatliches-release.md]
erstellt: 2026-12-11
geklaert: 2026-12-11
---

# OPL-0022: Offline-Fähigkeit und Hosting

## Frage

Wie wird die Offline-Fähigkeit umgesetzt, und wo wird der `solver` gehostet?

## Kontext

[REQ-0003](../../../wiki/requirements/req-0003-offline-faehigkeit.md) verlangt das Spielen ohne Netz nach dem ersten Laden. Dafür braucht es einen Service Worker, der nur über HTTPS (oder `localhost`) läuft. Mit einem Web-App-Manifest lässt sich das Spiel zusätzlich auf dem Startbildschirm des Handys installieren. Das Repository liegt bisher nur auf einem Server im lokalen Netz.

Herkunft: Prüfung der Anforderungen vor Beginn der Implementierung des `solver` (2026-12-11).

## Optionen

1. Progressive Web App (Manifest und Service Worker, z. B. mit `vite-plugin-pwa`), installierbar; Hosting auf einem statischen Hoster mit HTTPS. Welcher Hoster, entscheidet der Benutzer (z. B. GitHub Pages, Codeberg Pages oder eigener Server mit Zertifikat).
2. Progressive Web App, vorerst nur lokal betrieben; Hosting später.
3. Ohne Service Worker; erfüllt REQ-0003 nicht.

**Empfehlung:** Option 1, mit Nennung des Hosters. Bis zur Entscheidung kann lokal entwickelt werden (Option 2 als Zwischenschritt).

## Entscheidung

Option 2. Progressive Web App (Manifest und Service Worker); vorerst lokal betrieben, der Hoster wird später entschieden.
