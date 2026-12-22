---
id: OPL-0090
titel: GitHub Actions mit festen Commit-Hashes
status: geklaert
quelle: "-"
betrifft: [../../../wiki/requirements/req-0003-offline-faehigkeit.md]
erstellt: 2026-12-22
geklaert: 2026-12-22
---

# OPL-0090: GitHub Actions mit festen Commit-Hashes

## Frage

1. Sollen die Actions im Ablauf `.github/workflows/pages.yml` über feste Commit-Hashes eingebunden werden?
2. Wie werden sie danach aktuell gehalten?

## Kontext

Ergebnis der Sicherheitsprüfung vom 2026-12-22. Der Ablauf bindet vier Actions über ihre Versionsnummer ein: `actions/checkout@v5`, `actions/setup-node@v5`, `actions/upload-pages-artifact@v4` und `actions/deploy-pages@v4`. Eine Versionsnummer kann der Herausgeber jederzeit auf einen anderen Stand umsetzen. Würde eine dieser Actions kompromittiert, liefe fremder Code mit dem Recht, die Seite zu veröffentlichen (`pages: write`, `id-token: write`). Ein Commit-Hash ist dagegen unveränderlich.

Das GitHub-Repository ist ein Spiegel von Forgejo ([OPL-0075](opl-0075-spiegel-von-forgejo-nach-github.md)). Änderungen, die Dependabot dort vorschlägt, ließen sich nicht übernehmen, weil der Spiegel sie überschreibt.

## Optionen

Zu Frage 1:

- a) Ja, jede Action mit vollem Commit-Hash und der Version als Kommentar, z. B. `actions/checkout@<hash> # v5.0.0`.
- b) Nein, bei den Versionsnummern bleiben.

Zu Frage 2:

- a) Von Hand: Bei Bedarf, etwa wenn GitHub vor veralteten Actions warnt, stellt die KI auf Wunsch auf neue Hashes um.
- b) Ein Werkzeug wie Renovate auf Forgejo schlägt neue Hashes vor.

**Empfehlung:** 1a und 2a. Die vier Actions stammen von GitHub selbst, das Risiko ist also klein; der Aufwand für 1a aber auch. Renovate (2b) einzurichten lohnt für vier Actions nicht.

## Entscheidung

Der Mensch folgt der Empfehlung (2026-12-22): 1a und 2a. Die vier Actions stehen mit dem Hash ihres aktuellen Stands in `.github/workflows/pages.yml`: checkout v5.1.0, setup-node v5.0.0, upload-pages-artifact v4.0.0, deploy-pages v4.0.5. Auf Wunsch stellt die KI auf neue Hashes um. Die Versionsnummer der App ist davon nicht berührt.
