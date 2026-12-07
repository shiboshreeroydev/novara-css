#!/usr/bin/env python3
"""Check the Novara CSS official website in ~/workspace/novara-css/website/.

- Serves website/ over HTTP and requires 200 for every page.
- Verifies every internal href/src target exists on disk.
- Verifies titles, meta descriptions, favicon links, dark toggle and
  Novara asset links on every page.
- Fails if any Bootstrap/Tailwind CDN string appears anywhere in website/.
- Verifies netlify.toml publish dir and that website JS parses (node --check).
Exit 0 = ALL CHECKS PASSED, otherwise 1 with FAIL lines.
"""
import http.server
import re
import subprocess
import sys
import threading
import urllib.request
from functools import partial
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "website"
failures = []
passes = []


def check(name, ok, detail=""):
    (passes if ok else failures).append(name)
    print(("PASS " if ok else "FAIL ") + name + (f" — {detail}" if detail else ""))


PAGES = ["index.html", "docs.html", "examples.html",
         "examples/landing.html", "examples/dashboard.html", "examples/pricing.html"]

# 1. files exist
for p in PAGES + ["assets/novara.min.css", "assets/novara.min.js",
                  "assets/logo.svg", "assets/novara-icon.svg",
                  "assets/favicon.ico", "assets/logo.png", "README.md"]:
    check(f"exists {p}", (WEB / p).is_file() and (WEB / p).stat().st_size > 0,
          f"{(WEB / p).stat().st_size} B" if (WEB / p).is_file() else "missing")
check("netlify.toml publish=website",
      (ROOT / "netlify.toml").is_file()
      and 'publish = "website"' in (ROOT / "netlify.toml").read_text()
      and 'command = ""' in (ROOT / "netlify.toml").read_text())

# 2. serve + curl every page (200)
handler = partial(http.server.SimpleHTTPRequestHandler, directory=str(WEB))
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{srv.server_address[1]}"
for p in PAGES:
    try:
        with urllib.request.urlopen(base + "/" + p, timeout=10) as r:
            check(f"HTTP 200 {p}", r.status == 200, f"{r.status}")
    except Exception as e:
        check(f"HTTP 200 {p}", False, str(e))
srv.shutdown()

# 3. per-page content checks
html = {p: (WEB / p).read_text() for p in PAGES}
for p, text in html.items():
    check(f"{p} has <title>", bool(re.search(r"<title>[^<]{5,}</title>", text)))
    check(f"{p} has meta description",
          'name="description" content="' in text and len(re.search(
              r'name="description" content="([^"]+)"', text).group(1)) > 20)
    check(f"{p} links favicon", 'favicon.ico' in text)
    check(f"{p} links novara.min.css", 'novara.min.css' in text)
    check(f"{p} links novara.min.js", 'novara.min.js' in text)
    check(f"{p} has dark theme toggle", 'data-nv-theme-toggle' in text)
    check(f"{p} has logo", 'logo.svg' in text or 'novara-icon.svg' in text)
    check(f"{p} no lorem ipsum", 'lorem' not in text.lower())
    # every internal href/src must resolve on disk
    page_dir = WEB / Path(p).parent
    for m in re.finditer(r'(?:href|src)="([^"#]+)(?:#[^"]*)?"', text):
        target = m.group(1)
        if target.startswith(('http://', 'https://', 'mailto:', 'data:')):
            continue
        resolved = (page_dir / target).resolve()
        ok = resolved.is_file() and str(resolved).startswith(str(WEB.resolve()))
        check(f"{p} link target exists: {target}", ok)

# 4. homepage requirements
home = html["index.html"]
for needle in ["Get started", "View on GitHub", "npm install novara-css",
               "40+", "300+", "Aurora", "Midnight", "Sunset",
               "data-nv-theme-set", "data-nv-toggle=\"modal\"",
               "data-nv-toggle=\"toast\"", "Bootstrap", "Tailwind"]:
    check(f"index.html contains {needle!r}", needle in home)
check("index.html honest npm note (rolling out)",
      "rolling out" in home and "npm install novara-css" in home)
check("index.html no fake stats (no 10K+ users / stars)",
      "10K+" not in home and "stars" not in home.lower().replace("start", ""))

# 5. docs coverage
docs = html["docs.html"]
for sec in ["getting-started", "layout", "typography", "colors", "buttons",
            "cards", "forms", "tables", "navbar", "tabs", "accordion",
            "modal", "dropdown", "alerts", "badges", "pagination",
            "progress", "toasts", "tooltips", "carousel", "offcanvas",
            "utilities", "theming"]:
    check(f"docs.html section #{sec}", f'id="{sec}"' in docs)
check("docs.html has copy buttons", 'data-nv-copy' in docs)

# 6. no Bootstrap/Tailwind CDN anywhere in website/
bad = []
for f in WEB.rglob("*"):
    if f.is_file() and f.suffix in (".html", ".css", ".js", ".md"):
        t = f.read_text(errors="ignore")
        for pat in ["cdn.jsdelivr.net/npm/bootstrap", "bootstrap@",
                    "cdn.tailwindcss.com", "unpkg.com/tailwindcss",
                    "stackpath.bootstrapcdn", "getbootstrap.com"]:
            if pat in t:
                bad.append(f"{f.relative_to(WEB)}: {pat}")
check("no Bootstrap/Tailwind CDN in website/", not bad, "; ".join(bad) or "clean")

# 7. JS parses
for js in ["assets/novara.min.js"]:
    r = subprocess.run(["node", "--check", str(WEB / js)],
                       capture_output=True, text=True)
    check(f"node --check {js}", r.returncode == 0, r.stderr.strip()[:200])

# 8. no horizontal-overflow suspects: no fixed pixel width > 400px in inline styles
wide = []
for p, text in html.items():
    for m in re.finditer(r"(?<!max-)width:\s*(\d+)px", text):
        if int(m.group(1)) > 400:
            wide.append(f"{p}: width {m.group(1)}px")
check("no inline fixed width >400px (360px layout)", not wide, "; ".join(wide) or "ok")

print()
print(f"{len(passes)} passed, {len(failures)} failed")
if failures:
    print("FAILURES:")
    for f in failures:
        print(" -", f)
    sys.exit(1)
print("ALL CHECKS PASSED")
