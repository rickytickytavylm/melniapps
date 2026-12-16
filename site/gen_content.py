import json, pathlib

def esc(s):
    return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${").replace('"', '\\"')

def ts(s):
    return '"' + esc(s) + '"'

cases = json.load(open("cases-dump.json", encoding="utf-8"))
lines = [
    "export type CaseBlock = { h: string; p: string[]; li: string[] };",
    "",
    "export type CasePage = {",
    "  slug: string;",
    "  eyebrow: string;",
    "  title: string;",
    "  lede: string;",
    "  imgs: [string, string][];",
    "  facts: [string, string][];",
    "  blocks: CaseBlock[];",
    "};",
    "",
    "export const cases: Record<'en' | 'ru', Record<string, CasePage>> = {",
]
for lang in ["en", "ru"]:
    lines.append(f"  {lang}: {{")
    for slug, pg in cases[lang].items():
        lines.append(f'    "{slug}": {{')
        lines.append(f'      slug: "{slug}",')
        lines.append(f"      eyebrow: {ts(pg['eyebrow'])},")
        lines.append(f"      title: {ts(pg['title'])},")
        lines.append(f"      lede: {ts(pg['lede'])},")
        imgs = []
        for src, alt in pg["imgs"]:
            fname = src.split("/")[-1]
            imgs.append([f"/img/{fname}", alt])
        lines.append("      imgs: [" + ", ".join("[" + ts(a) + ", " + ts(b) + "]" for a, b in imgs) + "],")
        lines.append("      facts: [" + ", ".join("[" + ts(a) + ", " + ts(b) + "]" for a, b in pg["facts"]) + "],")
        lines.append("      blocks: [")
        for b in pg["blocks"]:
            lines.append("        { h: " + ts(b["h"]) + ", p: [" + ", ".join(ts(x) for x in b["p"]) + "], li: [" + ", ".join(ts(x) for x in b["li"]) + "] },")
        lines.append("      ],")
        lines.append("    },")
    lines.append("  },")
lines.append("};")
pathlib.Path("src/content/cases.ts").write_text("\n".join(lines), encoding="utf-8")
print("cases.ts written", sum(len(v) for v in cases.values()))

pr = json.load(open("pricing-dump.json", encoding="utf-8"))
lines = [
    "export type PriceRow = { n: string; p: string; d: string };",
    "",
    "export type PriceCat = {",
    "  id: string;",
    "  num: string;",
    "  title: string;",
    "  note: string;",
    "  subs: string[];",
    "  rows: PriceRow[];",
    "};",
    "",
    "export const pricing: Record<'en' | 'ru', PriceCat[]> = {",
]
for lang in ["en", "ru"]:
    lines.append(f"  {lang}: [")
    for c in pr[lang]:
        lines.append("    {")
        lines.append(f'      id: "{c["id"]}", num: {ts(c["num"])}, title: {ts(c["title"])},')
        lines.append(f'      note: {ts(c["note"])},')
        lines.append("      subs: [" + ", ".join(ts(x) for x in c["subs"]) + "],")
        lines.append("      rows: [")
        for r in c["rows"]:
            lines.append("        { n: " + ts(r["n"]) + ", p: " + ts(r["p"]) + ", d: " + ts(r["d"]) + " },")
        lines.append("      ],")
        lines.append("    },")
    lines.append("  ],")
lines.append("};")
pathlib.Path("src/content/pricing.ts").write_text("\n".join(lines), encoding="utf-8")
print("pricing.ts written")
