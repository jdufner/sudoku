---
name: wiki-query
description: Beantwortet Fragen zu Sudoku (Begriffe, Regeln, Lösungsstrategien, Anforderungen) mit dem Wissen aus dem LLM-Wiki in docs/wiki, mit Quellenangaben. Verwenden, wenn der Benutzer das Wiki abfragen oder eine Frage zum Sudoku-Fachwissen oder zu den Anforderungen beantwortet haben möchte.
---

# Wiki-Query

Lies zuerst [docs/SCHEMA.md](../../../docs/SCHEMA.md). Es ist verbindlich für Ablauf und Konventionen. Dieser Skill fasst nur den Ablauf zusammen.

## Ablauf

1. `docs/wiki/index.md` lesen und die passenden Seiten bestimmen.
2. Diese Seiten lesen und bei Bedarf verlinkten Seiten folgen. Rohquellen in `docs/ingest` nur lesen, wenn das Wiki die Frage nicht beantwortet, und das in der Antwort kenntlich machen.
3. Antworten:
   - Aussagen mit relativen Markdown-Links auf die Wiki-Seiten belegen.
   - Form passend zur Frage wählen: Text, Tabelle oder Liste.
   - Widersprüche zwischen Seiten oder offene Punkte (`docs/ingest/2_in-process/_OPL_.md`), die die Antwort betreffen, benennen.
4. Lücken benennen: Was das Wiki nicht beantwortet, und welche Quelle oder Recherche die Lücke schließen könnte.
5. Ist die Antwort dauerhaft nützlich (Vergleich, Analyse, neuer Zusammenhang), in einer Zeile anbieten, sie als Artikel abzulegen.

## Antwort ablegen (nur nach Zustimmung)

1. Artikel mit `typ: analyse` in `docs/wiki/articles` anlegen, Frontmatter gemäß SCHEMA.md.
2. Querverweise von den genutzten Seiten auf den neuen Artikel ergänzen.
3. `docs/wiki/index.md` aktualisieren, Eintrag `query` an `docs/wiki/log.md` anhängen.

Ohne Zustimmung ändert eine Query keine Dateien.
