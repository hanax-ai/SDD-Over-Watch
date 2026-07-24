#!/usr/bin/env python3
"""Validate foundational SDD artifacts using only the Python standard library."""

from __future__ import annotations

import hashlib
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "FOUNDATIONAL_ARTIFACTS.sha256"
REQUIRED = {
    "PAD-001-RC1-RAID-Log-2026-07-24.xlsx",
    "program-architecture-decision-three-independent-projects-1.0.0-rc.1-codex.md",
    "three-project-program-roadmap-1.0.0-rc.1-codex.md",
}
HASH_LINE = re.compile(r"^([0-9A-Fa-f]{64}) {2}(.+)$")


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def load_manifest() -> dict[str, str]:
    if not MANIFEST.is_file():
        fail(f"missing manifest: {MANIFEST.relative_to(ROOT)}")

    entries: dict[str, str] = {}
    for number, line in enumerate(MANIFEST.read_text(encoding="utf-8").splitlines(), 1):
        if not line:
            continue
        match = HASH_LINE.fullmatch(line)
        if not match:
            fail(f"invalid manifest line {number}")
        digest, name = match.groups()
        if name in entries:
            fail(f"duplicate manifest entry: {name}")
        entries[name] = digest.upper()
    return entries


def validate_hashes(entries: dict[str, str]) -> None:
    missing = REQUIRED - entries.keys()
    if missing:
        fail(f"manifest is missing required artifacts: {sorted(missing)}")

    for name, expected in entries.items():
        path = ROOT / name
        if not path.is_file():
            fail(f"manifest target is missing: {name}")
        actual = hashlib.sha256(path.read_bytes()).hexdigest().upper()
        if actual != expected:
            fail(f"SHA-256 mismatch for {name}: expected {expected}, got {actual}")
        print(f"OK hash {name} {actual}")


def validate_markdown(path: Path) -> None:
    try:
        text = path.read_text(encoding="utf-8")
    except UnicodeDecodeError as error:
        fail(f"{path.name} is not valid UTF-8: {error}")
    if "\x00" in text or "\ufffd" in text:
        fail(f"{path.name} contains invalid text replacement or NUL characters")
    if not text.lstrip().startswith("# "):
        fail(f"{path.name} must begin with a level-one heading")
    if len(text.strip()) < 100:
        fail(f"{path.name} is unexpectedly short")
    print(f"OK markdown {path.name}")


def validate_xlsx(path: Path) -> None:
    required_parts = {
        "[Content_Types].xml",
        "xl/workbook.xml",
        "xl/styles.xml",
    }
    with zipfile.ZipFile(path) as archive:
        corrupt = archive.testzip()
        if corrupt:
            fail(f"{path.name} contains a corrupt ZIP member: {corrupt}")
        names = set(archive.namelist())
        missing = required_parts - names
        if missing:
            fail(f"{path.name} is missing workbook parts: {sorted(missing)}")
        if any(name.startswith("xl/externalLinks/") for name in names):
            fail(f"{path.name} contains external workbook links")

        error_cells: list[str] = []
        namespace = {"x": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
        for name in sorted(n for n in names if re.fullmatch(r"xl/worksheets/sheet\d+\.xml", n)):
            root = ElementTree.fromstring(archive.read(name))
            for cell in root.findall(".//x:c[@t='e']", namespace):
                value = cell.findtext("x:v", default="", namespaces=namespace)
                error_cells.append(f"{name}:{cell.attrib.get('r', '?')}={value}")
        if error_cells:
            fail(f"{path.name} contains formula-error cells: {error_cells}")
    print(f"OK xlsx {path.name}")


def main() -> None:
    entries = load_manifest()
    validate_hashes(entries)
    for name in sorted(REQUIRED):
        path = ROOT / name
        if path.suffix.lower() == ".md":
            validate_markdown(path)
        elif path.suffix.lower() == ".xlsx":
            validate_xlsx(path)
    print("All foundational artifact checks passed.")


if __name__ == "__main__":
    main()

