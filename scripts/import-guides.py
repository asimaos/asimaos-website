#!/usr/bin/env python3
"""Copies the guides from the OS tree (asimaos-main/docs/guides, their one home) into src/content/guides.

The guides' sections, order and one-line descriptions come from asimaos-main/docs/guides/README.md (a "## Section"
heading, then a table of its guides). Product names become %tokens% (filled in from site.config.mjs
at build time), links between guides become website links, and links to the other documents point
at the code on GitHub. Run it after the guides change:

    scripts/import-guides.py [path/to/asimaos]

The OS source is either the published repository (asimaos-main/docs/guides inside it) or the
private workspace's asimaos/ folder next to this website.
"""
import os
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
OS_REPO = Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("OS_REPO", SITE.parent / "asimaos"))
GUIDES = OS_REPO / "docs" / "guides"
if not GUIDES.is_dir() and (OS_REPO / "asimaos-main" / "docs" / "guides").is_dir():
    GUIDES = OS_REPO / "asimaos-main" / "docs" / "guides"
OUT = SITE / "src" / "content" / "guides"
CODE = "https://github.com/asimaos/asimaos/blob/main/asimaos-main/docs/"

# Longest first, so "Asima OS Manager" is replaced before "Asima OS" could match inside it.
NAMES = [
    ("Asima OS Cosmic LTS", "%cosmiclts%"),
    ("Asima OS Manager", "%osmanager%"),
    ("Asima OS Linux", "%oslinux%"),
    ("Asima App Center", "%appcenter%"),
    ("Setup Asima", "%setup%"),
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
    index = (GUIDES / "README.md").read_text()
    # Each guide with the section heading above its row ("Guides" before any heading).
    rows, section = [], "Guides"
    for line in index.splitlines():
        heading = re.match(r"^## (.+)$", line)
        if heading:
            section = heading.group(1).strip()
            continue
        row = re.match(r"^\| \[([^\]]+)\]\(([^)]+\.md)\) \| (.+?) \|$", line)
        if row:
            rows.append((section, *row.groups()))
    if not rows:
        sys.exit(f"no guides listed in {GUIDES / 'README.md'}")
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.md"):
        old.unlink()
    for order, (section, _, file, when) in enumerate(rows, start=1):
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
            f"source: {yaml('asimaos-main/docs/guides/' + file)}",
            "---",
            "",
            "",
        ])
        (OUT / file).write_text(front + rest)
        print(f"  {file}: {names(title)}")
    print(f"{len(rows)} guides from {GUIDES}")


if __name__ == "__main__":
    main()
