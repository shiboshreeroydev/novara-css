#!/usr/bin/env python3
"""Novara CSS v1.0.0 — local verification. Run: python3 tests/check.py"""
import re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
fails = []
def check(name, cond, detail=""):
    print(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))
    if not cond: fails.append(name)

for rel in ["dist/novara.css", "dist/novara.min.css", "dist/novara.js", "dist/novara.min.js",
            "src/novara.css", "src/novara.js", "assets/logo.svg", "assets/novara-icon.svg",
            "assets/favicon.ico", "assets/logo.png", "docs/index.html",
            "docs/examples/landing.html", "docs/examples/dashboard.html", "docs/examples/pricing.html",
            "examples/starter-template.html", "README.md", "LICENSE", "package.json", "CHANGELOG.md"]:
    p = ROOT / rel
    check(f"exists+nonempty {rel}", p.exists() and p.stat().st_size > 0, f"{p.stat().st_size} B" if p.exists() else "missing")

css = (ROOT / "dist/novara.css").read_text()
check("CSS >= 1800 lines", css.count("\n") + 1 >= 1800, f"{css.count(chr(10))+1} lines")
check("CSS >= 70KB", len(css.encode()) >= 70_000, f"{len(css.encode())} B")
check("CSS braces balanced", css.count("{") == css.count("}"), f"{css.count(chr(123))} open / {css.count(chr(125))} close")
for sel in [".btn-primary", ".btn-gradient", ".card", ".navbar", ".nav-tabs", ".modal", ".offcanvas",
            ".dropdown-menu", ".accordion-button", ".toast", ".nv-tooltip", ".carousel", ".form-control",
            ".form-floating", ".table-striped", ".pagination", ".breadcrumb", ".badge-primary",
            ".alert-success", ".list-group-item", ".progress-bar", ".nv-spinner", ".placeholder",
            ".avatar", ".stat-card", ".pricing-card", ".nv-glass", ".nv-gradient-text", ".nv-aurora-bg",
            ".container", ".col-6", ".col-md-4", ".d-flex", ".p-4", ".text-center", ".bg-gradient",
            ".rounded-pill", ".shadow-lg", '[data-theme="dark"]', '[data-nv-theme="sunset"]', "@media print",
            "@keyframes nv-fade-in", ".animate-float"]:
    check(f"CSS selector {sel}", sel in css)
mini = (ROOT / "dist/novara.min.css").read_text()
check("min.css smaller than novara.css", len(mini.encode()) < len(css.encode()), f"min {len(mini.encode())} B vs {len(css.encode())} B")
check("min.css braces balanced", mini.count("{") == mini.count("}"))
js = (ROOT / "dist/novara.js").read_text()
for fn in ["Novara", "openModal", "closeModal", "applyTheme", "data-nv-toggle", "data-nv-dismiss",
           "data-nv-tab", "data-nv-carousel", "data-nv-theme-toggle", "Escape", "localStorage", "toast"]:
    check(f"JS contains {fn}", fn in js)
docs = (ROOT / "docs/index.html").read_text()
check("docs links dist/novara.css", "../dist/novara.css" in docs)
check("docs links dist/novara.js", "../dist/novara.js" in docs)
check("docs has no Bootstrap/Tailwind CDN", all(x not in docs.lower() for x in ["bootstrapcdn", "cdn.jsdelivr.net/npm/bootstrap", "cdn.tailwindcss", "unpkg.com/bootstrap", "tailwindcss.com"]))
for ex in ["docs/examples/landing.html", "docs/examples/dashboard.html", "docs/examples/pricing.html", "examples/starter-template.html"]:
    t = (ROOT / ex).read_text()
    check(f"{ex} uses Novara only (no bootstrap/tailwind cdn)", all(x not in t.lower() for x in ["bootstrapcdn", "cdn.tailwindcss", "unpkg.com/bootstrap"]))
ico = (ROOT / "assets/favicon.ico").read_bytes()
check("favicon.ico is real ICO", ico[:4] == b"\x00\x00\x01\x00", f"magic {ico[:4]!r}")
from PIL import Image as _Im
_ico = _Im.open(ROOT / "assets/favicon.ico")
check("favicon.ico has 16/32/48 sizes", set(_ico.info.get("sizes", [])) >= {(16, 16), (32, 32), (48, 48)}, str(_ico.info.get("sizes")))
svg = (ROOT / "assets/logo.svg").read_text()
check("logo.svg has gradient + N", "linearGradient" in svg and "#7C3AED" in svg)
print()
if fails:
    print(f"{len(fails)} FAILURE(S): {fails}"); sys.exit(1)
print("ALL CHECKS PASSED")
