# <img src="assets/logo.svg" width="48" height="48" alt="Novara logo"> Novara CSS

![Version](https://img.shields.io/badge/version-1.0.0-7C3AED) ![License](https://img.shields.io/badge/license-MIT-10B981) ![CSS](https://img.shields.io/badge/CSS-3-EC4899) ![JS](https://img.shields.io/badge/JS-vanilla-F59E0B) ![Dependencies](https://img.shields.io/badge/dependencies-0-10B981)

> **Design beyond Bootstrap. Faster than Tailwind. Premium by default.**

Novara CSS is a real-world, production-ready CSS framework: **40+ components** and **300+ utilities** in one stylesheet, with dark mode, three premium themes, and vanilla JavaScript — zero dependencies, no build step.

## ✨ Features

| Area | What you get |
|---|---|
| Layout | 12-column grid, containers, gutters, offsets, ordering, 5 breakpoints |
| Utilities | Spacing, flex, display, text, sizing, borders, shadows, colours — Tailwind-style, with responsive variants |
| Components | Buttons, cards, navbar, tabs, accordion, modal, dropdown, offcanvas, toast, tooltip, popover, carousel, forms, tables, pagination, alerts, badges, progress, spinners, avatars, stat & pricing cards |
| Premium | Glassmorphism, aurora backgrounds, gradient text/borders, glow shadows, animations |
| Theming | CSS variables, light/dark mode (`prefers-color-scheme` + persisted toggle), Aurora / Midnight / Sunset themes |
| JavaScript | `data-nv-*` API, keyboard accessible (Esc closes overlays), no dependencies |
| Accessibility | Focus-visible rings, ARIA attributes, `prefers-reduced-motion`, print styles |

## 🚀 Install

**CDN** (after the GitHub repo is public — link the file directly for now):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/shiboshreeroydev/novara-css@main/dist/novara.min.css">
<script src="https://cdn.jsdelivr.net/gh/shiboshreeroydev/novara-css@main/dist/novara.min.js"></script>
```

**npm** (package name reserved; not yet published to the npm registry):

```bash
npm install novara-css
```

**Download:** grab `dist/novara.min.css` + `dist/novara.min.js` from this repo.

## ⚡ Quick start

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="dist/novara.css">
</head>
<body>
  <div class="container py-5 text-center">
    <h1 class="display-4">Hello, <span class="nv-gradient-text">Novara</span></h1>
    <p class="lead">Premium by default.</p>
    <button class="btn btn-gradient" data-nv-toggle="modal" data-nv-target="#demo">Open modal</button>
    <button class="btn btn-outline-primary" data-nv-theme-toggle>Toggle dark mode</button>
  </div>
  <script src="dist/novara.js"></script>
</body>
</html>
```

See [`examples/starter-template.html`](examples/starter-template.html) and the full docs at [`docs/index.html`](docs/index.html).

## 🧩 Components

Buttons · Button groups · Cards · Navbar · Navs & Tabs · Breadcrumb · Pagination · Badges · Alerts · List groups · Tables · Forms (incl. floating labels, switches, validation) · Accordion · Collapse · Dropdown · Modal · Offcanvas · Toast · Tooltip · Popover · Progress · Spinners · Placeholders / skeletons · Avatars · Stat cards · Pricing cards · Carousel · Scrollspy.

## 🛠 Utilities

Spacing (`p-4`, `mx-auto`, `gap-3`), sizing (`w-50`, `h-100`), flex (`d-flex`, `justify-content-between`, `align-items-center`), text (`text-center`, `fw-bold`, `fs-3`), backgrounds (`bg-primary`, `bg-gradient`, `nv-glass`), borders, rounded (`rounded-pill`), shadows (`shadow-lg`, `nv-glow`), opacity, position, z-index — most with `sm:`/`md:`/`lg:`/`xl:` responsive variants (e.g. `d-md-flex`, `p-lg-5`, `text-md-center`).

## 🎨 Theming & dark mode

```html
<html data-theme="dark" data-nv-theme="sunset">
<button data-nv-theme-toggle>Toggle theme</button>
```

```css
:root { --nv-primary: #0EA5E9; } /* every component follows your tokens */
```

Themes: **Aurora** (violet, default), **Midnight** (dark), **Sunset** (orange/fuchsia/amber).

## 🌐 Browser support

Modern evergreen browsers: Chrome, Edge, Firefox, Safari (last 2 versions). CSS custom properties, flexbox, grid and `backdrop-filter` are required.

## 📁 Project structure

```
novara-css/
├── src/            # human-readable source (novara.css, novara.js)
├── dist/           # production files (novara.css, novara.min.css, novara.js, novara.min.js)
├── assets/         # logo.svg, novara-icon.svg, favicon.ico, logo.png
├── docs/           # docs site + example pages
├── examples/       # starter template
└── tests/          # check.py — local verification
```

## 🤝 Contributing

Issues and pull requests are welcome. Please keep components dependency-free, test in `docs/index.html`, and run `python3 tests/check.py` before submitting.

## 📄 License

MIT — see [LICENSE](LICENSE). Copyright © 2026 Shiboshree Roy.

## 👤 Author

**Shiboshree Roy** — Full Stack Developer, **RoyTech USA**, Rangpur, Bangladesh · [GitHub @shiboshreeroydev](https://github.com/shiboshreeroydev) · shiboshreeroy.dev@gmail.com
