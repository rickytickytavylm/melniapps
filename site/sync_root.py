"""Sync Next.js static export (.next-pages/) into the repo root for GitHub Pages.

Preserves: .git, site/, m/, and stray local-only files.
Also writes .nojekyll and legacy .html redirect stubs.
"""
import pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path(__file__).resolve().parent / ".next-pages"
KEEP = {
    ".git", "site", "m", "__pycache__", "github-audit-output",
    "github_repo_audit.py", ".devin", "AGENTS.md", ".gitignore",
}

if not OUT.is_dir():
    sys.exit("run `GITHUB_PAGES=1 npx next build` first")

for item in ROOT.iterdir():
    if item.name in KEEP:
        continue
    if item.is_dir():
        shutil.rmtree(item)
    else:
        item.unlink()

for item in OUT.iterdir():
    dest = ROOT / item.name
    if item.is_dir():
        shutil.copytree(item, dest)
    else:
        shutil.copy2(item, dest)

(ROOT / ".nojekyll").write_text("", encoding="ascii")

STUB = """<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<link rel="canonical" href="{to}">
<meta http-equiv="refresh" content="0; url={to}">
<title>Redirecting…</title>
</head>
<body><a href="{to}">Redirecting…</a></body>
</html>
"""

legacy = {
    "company.html": ("https://melniapps.com/company/", "en"),
    "terms.html": ("https://melniapps.com/terms/", "en"),
    "privacy.html": ("https://melniapps.com/privacy/", "en"),
    "ru/company.html": ("https://melniapps.com/ru/company/", "ru"),
    "ru/terms.html": ("https://melniapps.com/ru/terms/", "ru"),
    "ru/privacy.html": ("https://melniapps.com/ru/privacy/", "ru"),
}
for rel, (to, lang) in legacy.items():
    p = ROOT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(STUB.format(to=to, lang=lang), encoding="utf-8")

# Mirror `__next.<id>/<route>/__PAGE__.txt` payloads to the flat
# `__next.<id>.<route>.__PAGE__.txt` names the Next client requests —
# GitHub Pages has no rewrite layer, so the flat files must exist.
import re
mirrored = 0
for d in ROOT.rglob("__next.*"):
    if not d.is_dir():
        continue
    for f in d.rglob("*"):
        if not f.is_file():
            continue
        flat = d.parent / (d.name + "." + str(f.relative_to(d)).replace("\\", ".").replace("/", "."))
        flat.write_bytes(f.read_bytes())
        mirrored += 1
print("mirrored", mirrored, "rsc payload files")

print("synced", len(list(OUT.iterdir())), "items to root")
