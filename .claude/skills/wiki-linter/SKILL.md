---
name: wiki-linter
description: Prüft das LLM-Wiki in docs/wiki und die offenen Punkte in docs/ingest auf Widersprüche, defekte Links, verwaiste Seiten, Index-Abweichungen, Frontmatter-Fehler und Lücken, berichtet die Befunde und behebt sie nach Zustimmung. Verwenden, wenn der Benutzer das Wiki prüfen, aufräumen, linten oder warten möchte.
---

# Wiki-Linter

Lies zuerst [docs/SCHEMA.md](../../../docs/SCHEMA.md). Es ist verbindlich für die Prüfkriterien und Konventionen. Dieser Skill fasst nur den Ablauf zusammen.

## 1. Prüfen

Mechanische Prüfungen per Shell, z. B.:
- Obsidian-Links: `grep -rn '\[\[' docs/wiki`
- Alle relativen Markdown-Links extrahieren und prüfen, ob das Ziel relativ zur verlinkenden Datei existiert.
- Verwaiste Seiten: Seiten unter `docs/wiki/articles` und `docs/wiki/requirements`, auf die außer `index.md` keine Seite verlinkt.
- `index.md` gegen die vorhandenen Dateien abgleichen (fehlende und überzählige Einträge).
- Frontmatter: Pflichtfelder je Seitentyp laut SCHEMA.md, gültige Werte für `typ`, `status`, `komponente`.
- Anforderungen ohne gültiges `epic`, Epics ohne Anforderungen.
- OPL-Dateien: Pflichtfelder im Frontmatter, gültiger `status`, eindeutige IDs über `2_in-process/opl` und `3_processed/opl`, `offen` nur in `2_in-process/opl`, `geklaert` nur in `3_processed/opl`.
- Quellen in `docs/ingest/2_in-process` ohne offenen Punkt.

Inhaltliche Prüfungen durch Lesen der Seiten:
- Widersprüche zwischen Seiten
- Aussagen, die durch neuere Quellen überholt sind (Abgleich mit `aktualisiert` und `quellen`)
- Begriffe, die auf mehreren Seiten vorkommen, aber keine eigene Seite haben
- fehlende Querverweise zwischen eng verwandten Seiten
- Datenlücken, die eine Recherche oder neue Quelle schließen könnte

## 2. Berichten

Bericht nach Befundart gruppiert. Je Befund: betroffene Seite als Markdown-Link, kurze Beschreibung, Vorschlag. Mechanische und inhaltliche Befunde getrennt ausweisen. Keine Dateien ändern, bevor der Benutzer zustimmt.

## 3. Beheben (nur nach Zustimmung)

- Mechanische Befunde direkt beheben: Links, `index.md`, Frontmatter, Verschieben geklärter OPL-Dateien, Abschluss von Quellen ohne offene Punkte (gemäß SCHEMA.md, Ingest Schritt 7).
- Inhaltliche Befunde, die der Benutzer nicht sofort entscheidet, als offene Punkte in `docs/ingest/2_in-process/opl` anlegen. `_OPL_.md` wird automatisch erzeugt.
- `aktualisiert` in jeder geänderten Seite setzen.

## 4. Log

Eintrag `lint` an `docs/wiki/log.md` anhängen: Anzahl der Befunde je Art, behobene Befunde, neu angelegte offene Punkte.
