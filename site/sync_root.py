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

print("synced", len(list(OUT.iterdir())), "items to root")
