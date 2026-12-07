# Novara CSS — Official Website

Premium marketing homepage + full documentation site for Novara CSS v1.0.0,
built with Novara CSS only (no Bootstrap, no Tailwind, no other framework).

## Publish directory (Netlify)

Publish directory is `website/` — see `../netlify.toml` (`publish = "website"`,
no build command, static site). Deploy by connecting the
[shiboshreeroydev/novara-css](https://github.com/shiboshreeroydev/novara-css)
repo on Netlify, or drag the `website/` folder into Netlify Drop.

## Pages

- `index.html` — homepage: hero, features, live component showcase, themes, comparison, install
- `docs.html` — full documentation (25 sections, live examples + copyable code)
- `examples.html` — gallery of the three example pages
- `examples/landing.html`, `examples/dashboard.html`, `examples/pricing.html` — complete example pages
- `assets/` — vendored Novara CSS/JS (`novara.min.css`, `novara.min.js`) + logo, icon, favicon

## Preview locally

```bash
cd website
python3 -m http.server 8000
# open http://localhost:8000/
```

## Tests

```bash
python3 ../tests/check_website.py
```
