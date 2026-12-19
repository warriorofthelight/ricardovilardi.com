# Build log

Feeds the `/how-i-built-this` page. Keep it honest and specific.

## 2026-12-19 — Scaffold and home page

**Built**
- Astro 7.5 static site, `@astrojs/mdx` installed for the case studies. No other packages.
- `src/styles/tokens.css` (tokens from CLAUDE.md) and `global.css` (bands, container, buttons, chips, focus).
- Base layout with Google Fonts (Space Grotesk 500/700, Inter 400/500/600, `display=swap`), skip link, nav, footer.
- Home page in five sections: hero, figures row, selected work (five cases + earlier work row), about with career table, contact band.
- `npm run check:placeholders`: lists every `[BRACKETED]` placeholder in `src/`, exits 1 if any remain.
- `.gitignore` covers `.dev.vars` and `.env*`; `.dev.vars.example` holds placeholder values only. `ODEI_PASSWORD` and `COOKIE_SECRET` are referenced by name only, real values live in Cloudflare.

**Decisions made by Claude, waiting for Ricardo**
- Added two tokens, `--placeholder` and `--placeholder-bg`, for the red placeholder styling. Not in the canvas.
- Missing facts shown as red placeholders rather than invented: Factorial screenshots (permission), ODS counts, Glassdoor card headline and the "+5%" metric name, about paragraph, email, Framer URLs.
- Odei Purchases card links to `/work/odei-purchases/` and "Ask for access" goes to the contact band.
- Content collection config (`src/content.config.ts`) left out until the first case MDX exists: an empty collection makes the build warn.

**Rejected / fixed by hand**
- _(none yet)_
