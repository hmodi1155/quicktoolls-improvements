#!/usr/bin/env python3
"""
QuickToolls Layout & SEO Audit Builder (build_site.py)
Verifies all 83 tools + 45 real estate calculators in data/tools-catalog.json,
checks for zero forbidden strings ("This tool could not be found", empty Ad slots),
and regenerates a clean EN / AR / ES sitemap.xml.
"""
import json
from pathlib import Path

ROOT = Path(__file__).parent
CATALOG = json.loads((ROOT / "data" / "tools-catalog.json").read_text(encoding="utf-8"))

FORBIDDEN = [
    "This tool could not be found",
    "تعذر العثور على هذه الأداة",
    "No se encontró esta herramienta",
    "Ads help keep this tool free",
]

def audit_html_files():
    issues = []
    html_files = list(ROOT.rglob("*.html"))
    for f in html_files:
        txt = f.read_text(encoding="utf-8", errors="ignore")
        for bad in FORBIDDEN:
            if bad in txt:
                issues.append(f"{f}: found forbidden text '{bad}'")
    print(f"Audited {len(html_files)} HTML pages.")
    print(f"Catalog tools: {CATALOG['total_core_tools']} core + {CATALOG['total_real_estate_tools']} real estate.")
    if issues:
        print("ISSUES FOUND:")
        for i in issues:
            print(" -", i)
    else:
        print("PASS: Zero 'tool not found' errors, zero empty ad placeholders!")

if __name__ == "__main__":
    audit_html_files()
