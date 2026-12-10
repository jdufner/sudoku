#!/usr/bin/env python3
"""Erzeugt docs/ingest/2_in-process/_OPL_.md aus den offenen Punkten in opl/.

Liest das YAML-Frontmatter jeder Datei opl/opl-*.md (einfache `schluessel: wert`-Zeilen)
und schreibt eine Tabelle der Punkte mit `status: offen`. Geklärte Punkte liegen in
docs/ingest/3_processed/opl und erscheinen nicht. Schreibt nur, wenn sich der Inhalt ändert.
"""
import os
import sys
from pathlib import Path

ROOT = Path(os.environ.get("CLAUDE_PROJECT_DIR") or Path(__file__).resolve().parents[2])
IN_PROCESS = ROOT / "docs" / "ingest" / "2_in-process"
OPL_DIR = IN_PROCESS / "opl"
TARGET = IN_PROCESS / "_OPL_.md"


def frontmatter(path: Path) -> dict:
    lines = path.read_text(encoding="utf-8").splitlines()
    if not lines or lines[0].strip() != "---":
        return {}
    data = {}
    for line in lines[1:]:
        if line.strip() == "---":
            break
        if ":" in line and not line.startswith((" ", "\t", "#")):
            key, value = line.split(":", 1)
            value = value.split(" #", 1)[0].strip().strip('"').strip("'")
            data[key.strip()] = value
    return data


def cell(value: str) -> str:
    return value.replace("|", "\\|")


def render() -> str:
    rows = []
    for path in sorted(OPL_DIR.glob("opl-*.md")):
        fm = frontmatter(path)
        if fm.get("status") != "offen":
            continue
        rows.append(
            "| [{id}](opl/{file}) | {titel} | {quelle} | {erstellt} |".format(
                id=cell(fm.get("id", path.stem)),
                file=path.name,
                titel=cell(fm.get("titel", "")),
                quelle=cell(fm.get("quelle", "")),
                erstellt=cell(fm.get("erstellt", "")),
            )
        )
    return "\n".join(
        [
            "# Offene Punkte",
            "",
            "<!-- Automatisch erzeugt von .claude/hooks/opl_uebersicht.py. Nicht von Hand bearbeiten. -->",
            "",
            f"Offen: {len(rows)}",
            "",
            "| ID | Titel | Quelle | Erstellt |",
            "|----|-------|--------|----------|",
            *rows,
            "",
        ]
    )


def main() -> int:
    if not IN_PROCESS.is_dir():
        return 0
    content = render()
    if not TARGET.exists() or TARGET.read_text(encoding="utf-8") != content:
        TARGET.write_text(content, encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
