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

**Hosting (Ricardo)**
- Repo: private `warriorofthelight/ricardovilardi.com`. Claude could not create it (session not allowed to create repos), so Ricardo did.
- First Cloudflare attempt created a Worker by mistake; its build failed. Ricardo chose to delete it and recreate as a Pages project, keeping the plan in CLAUDE.md. Live at ricardovilardi.pages.dev.
- `ODEI_PASSWORD` and `COOKIE_SECRET` added by Ricardo as Cloudflare secrets; values never seen by Claude.

**Rejected / fixed by hand**
- _(none yet)_

## 2026-12-19 — Odei design system case (skeleton)

**Built**
- `src/content.config.ts`: the `work` collection (glob over `src/content/work/*.mdx`), schema from the CLAUDE.md frontmatter. `cover` is optional until screenshots exist.
- `src/pages/work/[slug].astro`: case template (hero + meta row, cover band, MDX body, next case). Skips `locked: true` entries, so Odei Purchases can never be rendered from the public collection.
- Case components in `src/components/case/`: section band, figures, work block, decision card, before/after.
- `src/components/Text.astro`: shows `[BRACKETED]` placeholders from frontmatter in red.
- `src/content/work/odei-design-system.mdx`: the CLAUDE.md section order, with every missing fact as a red placeholder (36 on this page).

**Decisions made by Claude, waiting for Ricardo**
- Copy drafted by Claude: the summary/intro sentence and the first decision question ("How should components made with AI get into the library?"). Everything else is Ricardo's wording from CLAUDE.md or a placeholder.
- Extra section "Table patterns" (before/after) as the system section, because TODO.md asks for it.
- Band order: white hero, tint cover, then alternating, dark band for "What I'd do differently".
- With only one public case, the "Next case" link goes back to selected work.

**Rejected / fixed by hand**
- _(none yet)_
