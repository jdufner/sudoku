---
name: wiki-ingest
description: Arbeitet eine neue Quelle aus docs/ingest/1_raw in das LLM-Wiki ein oder klärt offene Punkte (OPL) zu Quellen in Verarbeitung. Verwenden, wenn der Benutzer eine Quelle einlesen, ins Wiki aufnehmen oder offene Punkte klären möchte.
---

# Wiki-Ingest

Lies zuerst [docs/SCHEMA.md](../../../docs/SCHEMA.md). Es ist verbindlich für Ablauf, Verzeichnisse und Konventionen (Frontmatter, Dateinamen, Links, OPL, index.md, log.md). Dieser Skill fasst nur den Ablauf zusammen.

## Modus bestimmen

- Nennt der Benutzer eine Quelle oder liegen Dateien in `docs/ingest/1_raw`: **Neue Quelle einarbeiten**.
- Sonst, wenn OPL-Dateien in `docs/ingest/2_in-process/opl` den Status `offen` haben: **Offene Punkte klären**.
- Sonst: Melden, dass nichts zu tun ist.

Liegen mehrere Quellen in `1_raw` und hat der Benutzer keine genannt, liste sie auf und frage, welche verarbeitet werden soll. Verarbeite immer nur eine Quelle pro Durchlauf.

## Neue Quelle einarbeiten

1. Quelle nach `docs/ingest/2_in-process` verschieben (`git mv`, falls versioniert, sonst `mv`).
2. Quelle vollständig lesen. Bei Bildern in der Quelle: erst den Text lesen, dann relevante Bilder einzeln ansehen.
3. `docs/wiki/index.md` lesen und die thematisch berührten Seiten lesen.
4. Dem Benutzer die wichtigsten Erkenntnisse kurz vorstellen und angeben, welche Seiten neu entstehen oder geändert werden sollen. **Auf Rückmeldung warten**, bevor Wiki-Seiten geschrieben werden.
5. Unklarheiten, Widersprüche zu bestehenden Seiten und Entscheidungen des Benutzers immer als OPL-Dateien anlegen, auch wenn der Benutzer sie sofort beantworten könnte. Nächste freie ID aus den OPL-Dateien in `2_in-process/opl` und `3_processed/opl` ermitteln. `_OPL_.md` nicht bearbeiten, sie wird automatisch erzeugt.
6. Wiki aktualisieren:
   - Quellenseite (`typ: quelle`) in `docs/wiki/articles` anlegen.
   - Artikel ergänzen oder anlegen; Widersprüche sichtbar machen statt überschreiben.
   - Anforderungen an `solver`/`generator` als `entwurf` anlegen und einem Epic zuordnen (Epic bei Bedarf anlegen).
   - Querverweise in `## Siehe auch` beidseitig pflegen.
7. `docs/wiki/index.md` aktualisieren, Eintrag `ingest` an `docs/wiki/log.md` anhängen.
8. Abschluss gemäß SCHEMA.md Schritt 7: Ohne offene Punkte die Quelle nach `docs/ingest/3_processed` verschieben und alle Links von `2_in-process/<datei>` auf `3_processed/<datei>` umstellen (`grep -rl` über `docs/wiki` und `docs/ingest`).

## Offene Punkte klären

1. Offene Punkte einzeln vorlegen: Frage, Kontext, Optionen, Empfehlung. Jeweils auf die Entscheidung warten.
2. Entscheidung in der OPL-Datei festhalten, `status: geklaert` und Datum `geklaert` setzen.
3. Entscheidung in die betroffenen Wiki-Seiten übertragen.
4. OPL-Datei gemäß SCHEMA.md (Offene Punkte, Klären) nach `docs/ingest/3_processed/opl` verschieben und die Links umstellen.
5. Eintrag `opl` an `docs/wiki/log.md` anhängen.
6. Hat eine Quelle in `2_in-process` danach keine offenen Punkte mehr, sie gemäß Schritt 8 oben abschließen.

## Abschluss

Berichte dem Benutzer kurz: neue und geänderte Seiten (als Markdown-Links), angelegte oder geklärte offene Punkte und wo die Quelle jetzt liegt.
