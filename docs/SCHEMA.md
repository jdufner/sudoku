# LLM-Wiki

## Zweck

Das LLM-Wiki dient als Wissensspeicher für alle relevanten Informationen zu Sudoku.
Es enthält Fachwissen (Begriffe, Regeln, Lösungsstrategien) und daraus abgeleitete Anforderungen an das Sudokuspiel (`solver`) und den Sudokugenerator (`generator`).

Die Idee folgt dem Muster aus [llm-wiki.md](llm-wiki.md):
Das LLM liest Quellen einmal, arbeitet ihr Wissen in das Wiki ein und hält es aktuell.
Wissen wird nicht bei jeder Frage neu aus den Quellen hergeleitet, sondern wächst mit jeder Quelle und jeder Frage.

Rollenverteilung:
* Der Mensch beschafft Quellen, stellt Fragen, klärt offene Punkte und trifft Entscheidungen.
* Das LLM schreibt und pflegt das Wiki vollständig: Zusammenfassen, Verlinken, Einordnen, Buchführung.

## Pflegeprozesse

Um das LLM-Wiki zu befüllen, abzufragen und zu warten stehen drei Prozesse zur Verfügung:
1. Ingest - Befüllung des Wikis (Skill `wiki-ingest`)
2. Query - Abfrage des Wikis (Skill `wiki-query`)
3. Linting - Wartung des Wikis (Skill `wiki-linter`)

Die Prozesse werden im Folgenden beschrieben.

### Ingest

Ziel: Eine neue Quelle wird gelesen und ihr Wissen in das Wiki eingearbeitet.
Quellen werden einzeln verarbeitet, der Mensch bleibt beteiligt.

1. **Quelle wählen:** Der Mensch legt eine Quelle in `docs/ingest/1_raw` ab und nennt sie. Nennt er keine, listet das LLM die Dateien in `1_raw` auf und fragt nach.
2. **In Verarbeitung nehmen:** Die Quelle wird nach `docs/ingest/2_in-process` verschoben (`git mv`, falls versioniert, sonst `mv`).
3. **Lesen und besprechen:** Das LLM liest die Quelle vollständig und stellt dem Menschen die wichtigsten Erkenntnisse kurz vor. Der Mensch kann Schwerpunkte setzen oder Inhalte ausschließen.
4. **Offene Punkte erfassen:** Unklarheiten, Widersprüche zu bestehenden Wiki-Seiten oder Entscheidungen, die der Mensch treffen muss, werden immer als offener Punkt in `docs/ingest/2_in-process/opl` angelegt, auch wenn der Mensch sie sofort beantworten könnte (siehe [Offene Punkte](#offene-punkte-opl)).
5. **Wiki aktualisieren:**
   * Eine Quellenseite (`typ: quelle`) in `docs/wiki/articles` mit Zusammenfassung der Quelle anlegen.
   * Bestehende Artikel ergänzen oder neue Artikel anlegen. Widersprüche zu bisherigen Aussagen werden im Artikel sichtbar gemacht, nicht stillschweigend überschrieben.
   * Enthält die Quelle Anforderungen an `solver` oder `generator`, werden Anforderungen in `docs/wiki/requirements` angelegt oder ergänzt und einem Epic zugeordnet.
   * Querverweise zwischen allen berührten Seiten pflegen.
6. **Index und Log:** `docs/wiki/index.md` aktualisieren und einen Eintrag an `docs/wiki/log.md` anhängen.
7. **Abschließen:** Gibt es zur Quelle keine offenen Punkte mehr, wird sie nach `docs/ingest/3_processed` verschoben. Alle Links auf `2_in-process/<datei>` werden auf `3_processed/<datei>` umgestellt. Bleiben offene Punkte, bleibt die Quelle in `2_in-process`.

**Offene Punkte klären:** Wird `wiki-ingest` ohne neue Quelle aufgerufen und gibt es offene Punkte, arbeitet das LLM diese mit dem Menschen ab, setzt sie auf `geklaert`, überträgt die Entscheidung in die betroffenen Seiten, verschiebt sie nach `docs/ingest/3_processed/opl` (siehe [Offene Punkte](#offene-punkte-opl)) und schließt anschließend die Quelle gemäß Schritt 7 ab.

### Query

Ziel: Eine Frage wird mit dem Wissen aus dem Wiki beantwortet.

1. `docs/wiki/index.md` lesen und passende Seiten bestimmen.
2. Die passenden Seiten lesen, bei Bedarf verlinkten Seiten folgen. Die Rohquellen werden nur gelesen, wenn das Wiki die Frage nicht beantwortet.
3. Die Antwort mit Quellenangaben als Markdown-Links auf die Wiki-Seiten geben. Je nach Frage als Text, Tabelle oder Liste.
4. Kann das Wiki die Frage nicht oder nur teilweise beantworten, wird die Lücke benannt und eine passende Quelle oder Recherche vorgeschlagen.
5. Ist die Antwort ein dauerhaft nützliches Ergebnis (Vergleich, Analyse, neuer Zusammenhang), bietet das LLM an, sie als Artikel (`typ: analyse`) abzulegen. Nur nach Zustimmung wird der Artikel angelegt, `index.md` aktualisiert und ein Eintrag an `log.md` angehängt.

Eine Query ohne abgelegten Artikel ändert keine Dateien.

### Linting

Ziel: Die Gesundheit des Wikis wird geprüft und Mängel werden behoben.

1. **Prüfen:** Das LLM prüft das Wiki auf:
   * Widersprüche zwischen Seiten
   * veraltete Aussagen, die durch neuere Quellen überholt sind
   * defekte Links (Ziel existiert nicht) und Obsidian-Links (`[[...]]`)
   * verwaiste Seiten ohne eingehende Links
   * Begriffe, die mehrfach erwähnt werden, aber keine eigene Seite haben
   * fehlende Querverweise
   * Abweichungen zwischen `index.md` und den vorhandenen Seiten
   * fehlendes oder unvollständiges Frontmatter
   * Anforderungen ohne Epic, Epics ohne Anforderungen
   * OPL-Dateien mit fehlendem oder ungültigem Frontmatter oder im falschen Verzeichnis (`offen` in `2_in-process/opl`, `geklaert` in `3_processed/opl`)
   * Quellen in `2_in-process` ohne offene Punkte
   * Datenlücken, die durch eine Recherche geschlossen werden könnten
2. **Berichten:** Das LLM legt einen Bericht vor, gruppiert nach Befundart, mit Links auf die betroffenen Seiten und einem Vorschlag je Befund.
3. **Beheben:** Mechanische Befunde (Links, Index, Frontmatter, Status) behebt das LLM nach Zustimmung. Inhaltliche Befunde (Widersprüche, veraltete Aussagen) werden als offener Punkt erfasst, wenn der Mensch sie nicht sofort entscheidet.
4. **Log:** Ein Eintrag mit Anzahl der Befunde und Behebungen wird an `log.md` angehängt.

## Struktur

```
/docs/ingest/1_raw                      Enthält die rohen Quellen, die zu verarbeiten sind.
/docs/ingest/2_in-process               Enthält die rohen Quellen, die sich in Verarbeitung befinden.
/docs/ingest/2_in-process/opl           Enthält je offener Frage eine Datei mit einem passenden YAML-Frontmatter.
/docs/ingest/2_in-process/_OPL_.md      Enthält eine Übersicht über die offenen Punkte (automatisch erzeugt).
/docs/ingest/3_processed                Enthält die verarbeiteten Quellen.
/docs/ingest/3_processed/opl            Enthält die geklärten offenen Punkte.
/docs/wiki/articles                     Enthält die Wissensartikel: Begriffe, Regeln, Strategien, Quellenzusammenfassungen, Analysen.
/docs/wiki/requirements                 Enthält je Anforderung an solver oder generator eine Datei.
/docs/wiki/requirements/epics           Enthält je Epic eine Datei, die zusammengehörige Anforderungen bündelt.
/docs/wiki/index.md                     Katalog aller Wiki-Seiten mit Link und Einzeiler, nach Kategorie gegliedert.
/docs/wiki/log.md                       Chronologisches Protokoll aller Ingests, Queries und Lint-Läufe (nur anhängen).
```

Fehlende Verzeichnisse und Dateien legt der jeweilige Skill bei Bedarf an.

## Konventionen

### Allgemein

* Sprache des Wikis ist Deutsch, auch wenn die Quelle englisch ist. Etablierte englische Fachbegriffe (z. B. „X-Wing“) bleiben erhalten.
* Quellen sind unveränderlich. Das LLM verschiebt sie, ändert aber nie ihren Inhalt.
* Dateinamen in kebab-case, nur Kleinbuchstaben, Ziffern und Bindestriche; Umlaute werden umschrieben (ä → ae, ö → oe, ü → ue, ß → ss).
* Links sind relative Markdown-Links, z. B. `[X-Wing](x-wing.md)` oder `[Quelle](../../ingest/3_processed/datei.pdf)`. Obsidian-Links (`[[...]]`) sind nicht erlaubt.
* Zellen, Zeilen, Spalten und Blöcke werden wie in [Spielfeld](wiki/articles/spielfeld.md) bezeichnet (Spalten A-I, Zeilen 1-9, z. B. `C7`).
* Datumsangaben im Format `JJJJ-MM-TT`.

### Artikel

Datei: `docs/wiki/articles/<name>.md`

```yaml
---
titel: X-Wing
typ: begriff | regel | strategie | quelle | analyse
tags: [strategie, fisch]
quellen: [x-wing-tutorial]     # Namen der Quellenseiten (typ: quelle)
aktualisiert: 2026-12-10
---
```

Aufbau: Überschrift, kurze Definition oder Zusammenfassung, Inhalt, Abschnitt `## Siehe auch` mit Querverweisen, Abschnitt `## Quellen` mit Links.
Eine Quellenseite (`typ: quelle`) verlinkt zusätzlich die Rohquelle und listet alle Seiten, die aus ihr Wissen bezogen haben.

### Anforderungen

Datei: `docs/wiki/requirements/req-<nnnn>-<name>.md`

```yaml
---
id: REQ-0001
titel: Kandidaten anzeigen
epic: EPIC-01
komponente: solver | generator | beide
status: entwurf | akzeptiert | umgesetzt | verworfen
quellen: [x-wing-tutorial]
aktualisiert: 2026-12-10
---
```

Aufbau: Beschreibung, Akzeptanzkriterien als Liste, Links auf zugehörige Artikel und das Epic.
Neue Anforderungen haben den Status `entwurf`. `umgesetzt` heißt: Alle Akzeptanzkriterien sind erfüllt. Nur der Mensch setzt `akzeptiert`, `umgesetzt` oder `verworfen`; das LLM trägt es auf seine Anweisung ein.

### Epics

Datei: `docs/wiki/requirements/epics/epic-<nn>-<name>.md`

```yaml
---
id: EPIC-01
titel: Lösungshilfen
komponente: solver | generator | beide
aktualisiert: 2026-12-10
---
```

Aufbau: Ziel des Epics, Liste der zugehörigen Anforderungen als Links.

### Offene Punkte (OPL)

Datei: `docs/ingest/2_in-process/opl/opl-<nnnn>-<name>.md`, nach der Klärung `docs/ingest/3_processed/opl/opl-<nnnn>-<name>.md`

```yaml
---
id: OPL-0001
titel: Widersprüchliche Definition von "Etage"
status: offen | geklaert
quelle: datei-in-2_in-process.pdf  # "-" bei Punkten ohne Quelle, z. B. aus Lint oder einer Prüfung der Anforderungen
betrifft: [../../../wiki/articles/etage.md]
erstellt: 2026-12-10
geklaert: 2026-12-12        # nur bei status: geklaert
---
```

Aufbau: Frage, Kontext (Zitat oder Fundstelle), Optionen mit Empfehlung, nach Klärung die Entscheidung.

Klären: Entscheidung festhalten, `status: geklaert` und Datum `geklaert` setzen, die Datei mit `git mv` nach `docs/ingest/3_processed/opl` verschieben. Danach die relativen Links in der Datei an den neuen Ort anpassen und alle Links auf `2_in-process/opl/<datei>` auf `3_processed/opl/<datei>` umstellen (`grep -rl` über `docs/wiki` und `docs/ingest`).

`_OPL_.md` enthält eine Tabelle der offenen Punkte in `2_in-process/opl`; geklärte Punkte stehen dort nicht mehr.
Sie wird vom Skript `.claude/hooks/opl_uebersicht.py` aus dem Frontmatter der OPL-Dateien erzeugt, das ein `Stop`-Hook in `.claude/settings.json` nach jeder Antwort des LLM ausführt.
`_OPL_.md` wird nie von Hand bearbeitet. Zum sofortigen Aktualisieren: `python3 .claude/hooks/opl_uebersicht.py`.

```markdown
| ID | Titel | Quelle | Erstellt |
|----|-------|--------|----------|
| [OPL-0001](opl/opl-0001-etage.md) | Widersprüchliche Definition von "Etage" | datei.pdf | 2026-12-10 |
```

IDs werden fortlaufend über `2_in-process/opl` und `3_processed/opl` hinweg vergeben und nie wiederverwendet.

### index.md

Gegliedert nach Kategorien: Begriffe, Regeln, Strategien, Analysen, Quellen, Epics, Anforderungen.
Je Seite eine Zeile: `- [Titel](pfad.md) — Einzeiler`.

### log.md

Nur anhängen, nie ändern. Jeder Eintrag beginnt mit einer einheitlichen Überschrift, damit das Log mit `grep "^## \[" docs/wiki/log.md` auswertbar ist:

```markdown
## [2026-12-10] ingest | Titel der Quelle

- Neu: [X-Wing](articles/x-wing.md)
- Geändert: [Strategien](articles/strategien.md)
- Offene Punkte: OPL-0001
```

Erlaubte Arten: `ingest`, `opl`, `query`, `lint`.
