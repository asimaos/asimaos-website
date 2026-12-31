#!/usr/bin/env python3
"""Copies the guides from the OS tree (docs/guides, their one home) into src/content/guides.

The guides' sections, order and one-line descriptions come from docs/guides/guides.json
(a JSON manifest: sections with their titles, and each guide's file and one-line description).
Product names become %tokens% (filled in from site.config.mjs at build time), links between guides
become website links, and links to the other documents point at the code on GitHub. Run it after
the guides change:

    scripts/import-guides.py [path/to/asimaos-kde]

The OS source is either the published Asima OS (KDE) repository (the sibling `../asimaos-kde`) or
the private workspace's `asimaos-files/asimaos-kde/` folder next to this website.
"""
import json
import os
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
def default_os_repo() -> Path:
    env = os.environ.get("OS_REPO")
    if env:
        return Path(env)
    candidates = [
        SITE.parent / "asimaos-files" / "asimaos-kde",
        SITE.parent / "asimaos-kde",
    ]
    return next((c for c in candidates if (c / "docs" / "guides").is_dir()), candidates[0])

OS_REPO = Path(sys.argv[1]) if len(sys.argv) > 1 else default_os_repo()
GUIDES = OS_REPO / "docs" / "guides"
if not GUIDES.is_dir() and (OS_REPO / "asimaos-files" / "asimaos-kde" / "docs" / "guides").is_dir():
    GUIDES = OS_REPO / "asimaos-files" / "asimaos-kde" / "docs" / "guides"
OUT = SITE / "src" / "content" / "guides"
CODE = "https://github.com/asimaos/asimaos-kde/blob/main/docs/"

# Longest first, so "Asima OS Manager" is replaced before "Asima OS" could match inside it.
NAMES = [
    ("Asima OS Cosmic LTS", "%cosmiclts%"),
    ("Asima OS Cosmic", "%cosmiclts%"),
    ("Asima OS Manager", "%osmanager%"),
    ("Asima OS Linux", "%oslinux%"),
    ("Asima App Center", "%appcenter%"),
    ("Asima Setup", "%setup%"),
    ("Asima OS", "%os%"),
    ("Asima Maintenance", "%maintenance%"),
    ("Asima Updater", "%updater%"),
    ("Asima Manager", "%manager%"),
    ("Asima Gaming", "%gaming%"),
    ("Asima Rescue", "%rescue%"),
    ("Asima Hub", "%hub%"),
    ("Asima Dev", "%dev%"),
]


def names(text: str) -> str:
    for name, token in NAMES:
        text = text.replace(name, token)
    return text


def links(text: str) -> str:
    def fix(match: re.Match) -> str:
        target = match.group(1)
        if re.match(r"^[a-z]+://", target) or target.startswith("#"):
            return match.group(0)
        path, _, anchor = target.partition("#")
        anchor = f"#{anchor}" if anchor else ""
        if "/" not in path and path.endswith(".md"):
            return f"](/guides/{path[:-3]}/{anchor})"
        clean = os.path.normpath(os.path.join("guides", path))
        return f"]({CODE}{clean}{anchor})"
    return re.sub(r"\]\(([^)\s]+)\)", fix, text)


def yaml(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main() -> None:
    manifest_path = GUIDES / "guides.json"
    manifest = json.loads(manifest_path.read_text())
    rows = []
    for block in manifest.get("sections", []):
        section = block["title"].strip()
        for guide in block.get("guides", []):
            rows.append((section, guide["file"], guide["description"]))
    if not rows:
        sys.exit(f"no guides listed in {manifest_path}")
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.md"):
        old.unlink()
    for order, (section, file, when) in enumerate(rows, start=1):
        body = (GUIDES / file).read_text()
        title, _, rest = body.partition("\n")
        title = title.lstrip("# ").strip()
        rest = links(names(rest.strip())) + "\n"
        front = "\n".join([
            "---",
            f"title: {yaml(names(title))}",
            f"description: {yaml(names(when.rstrip('.')) + '.')}",
            f"order: {order}",
            f"section: {yaml(names(section))}",
            f"source: {yaml('docs/guides/' + file)}",
            "---",
            "",
            "",
        ])
        (OUT / file).write_text(front + rest)
        print(f"  {file}: {names(title)}")
    print(f"{len(rows)} guides from {GUIDES}")


if __name__ == "__main__":
    main()
