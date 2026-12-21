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

## 2026-12-19 — Restyle after a reference portfolio

**Decision (Ricardo)**
- Asked for the CSS and visual style to feel like jonaflores.com, with Instrument Serif for H1s instead of that site's headline font. This replaces the approved Space Grotesk / Inter tokens; CLAUDE.md's token section is updated to match.

**What Claude took from the reference (principles, not code)**
- Neutral warm greys, near-black ink, dark rounded-rectangle buttons.
- Much more whitespace between bands; large display type with tight tracking.
- Work as alternating split rows, each screenshot inside a big rounded grey panel, inset and bleeding off one edge, with a slow nudge on hover.
- A dark band with rounded top corners near the end of the page.

**What Claude deliberately did not take, so the site doesn't read as a clone**
- No gradient orbs or colourful tiles (also against the "no gradients" rule), no photo/icon tiles inside the H1, no floating two-pill nav (a single sticky bar instead), no mono font for labels (Inter uppercase instead), no centred hero (left-aligned, with the hero screenshot below).
- Kept Ricardo's single blue accent for links, key figures and section labels.

**Built**
- `tokens.css`: new palette, `--font-serif`, new type scale, `--lead`, `--radius-panel`, `--radius-button`, `--ease`, `--shadow-media`; `--max` 1240 → 1280; fluid `--gutter` and `--section`. Removed `--radius-card` (replaced by `--radius-panel`).
- Home: sticky translucent nav (static under 600px so it doesn't eat the screen), stacked hero with panel, figures with top rules, split work rows, dark Glassdoor figure panel, PeopleForce as a quiet grey row, about on white, contact as a lifted dark band.
- Case template: serif H1, uppercase meta labels, cover in a panel, work blocks as alternating split rows, decisions as grey panels, next-case link as a lifted dark band.
- Contrast checked for every text/background token pair: lowest is `--muted` on `--tint` at 5.6:1. No horizontal scroll at 360px.

**Waiting for Ricardo**
- Approve or change the restyle on the preview before it merges. The branch also carries the Odei design system case skeleton, which stays off `main` until its placeholders are mostly filled.

**Rejected / fixed by hand**
- _(none yet)_

**Follow-up the same day (Ricardo)**
- After seeing the first pass, Ricardo asked for Instrument Serif on more than the H1: the "20+" figures, "Selected work", the case card titles, "From art direction to product design" and the contact heading. Claude applied it to every H2, H3 and key figure on the home page and case template, so the rule stays one rule: `--font-display` now points to the serif.
- Serif sizes bumped because Instrument Serif reads smaller than Inter at the same size: `--h2` 36–64px, `--h3` 27–40px; home figures now at `--h1` size.
- Ricardo then asked for the top navigation in the reference's style. Claude had left the floating two-panel nav out as too recognisable; Ricardo chose to have it anyway. Built in our own code: fixed frosted panels (name, Work, About | LinkedIn, Let's talk), more opaque than the reference so text behind never hurts legibility, more solid once scrolled. Under 720px the links move into a menu button (`aria-expanded`, closes on Escape or on a link). New token `--nav-space` (80px) so heroes and anchor jumps clear the fixed bar.
- Ricardo replaced the floating two-panel nav with a "reveal" navigation he found on mattoel.com (a free Framer component; its terms allow use in personal and client projects but not redistributing the component). It only runs inside Framer, so Claude rebuilt the behaviour in plain Astro/CSS/JS, with no new dependency and no Framer code: a white panel centred at the top with the name and a round menu button, opening a numbered list in Instrument Serif with staggered entry. Keyboard and screen-reader behaviour checked: `aria-expanded`, closed links are `inert` (not tabbable), Escape returns focus to the button, outside click closes. Side effect: "Let's talk" is no longer visible until the menu is open.
- Ricardo added his photo to the nav, left of his name, the same size and shape as the menu button. He also supplied a nested-corner rule for the nav and the whole site: share the centre (inner = outer − gap, border included), never below half the outer radius, and at 24px or more the inner shape keeps its own radius. Claude turned it into tokens (`--radius-nav`, `--nav-pad`, `--radius-nav-inner` = 12px, `--radius-nav-row` = 10px, `--radius-step-n` = 7px) and a CLAUDE.md rule. Effects: avatar and menu button are 48px rounded squares at 12px inside the 20px nav; menu rows 10px; diagram step numbers went from circles to 7px squares. Panels (28px) with media inset 20px+ already matched (14px). Focus rings no longer force a 4px corner, so they follow each shape. Photo: resized to 192px source; Astro serves it as WebP at 1x and 2x.
- Ricardo asked for "Ricardo Vilardi" in the nav to be set in Instrument Serif, and for a sun/moon toggle left of the menu button to switch light/dark. There was no dark palette, so Claude proposed one: near-black page (#0F1012), slightly lighter tint and raised surfaces, light text, and the light blue (#9DB0FF) as the accent because the brand blue fails contrast on dark. All text pairs checked in both modes (lowest 6.0:1). Default follows the system; the toggle's choice is saved; an inline head script sets the theme before first paint to avoid a flash. Refactor needed: `--ink` was doubling as the dark-band and button colour, so Claude added `--surface-dark`, `--surface-raised`, `--button-bg/fg`, `--on-accent`, `--ink-fixed`. The toggle is the same 48px rounded square as the menu button (12px nested radius).
- Ricardo asked for the theme toggle to be icon-only, with no background. It keeps a 48px target and the 12px radius for its focus ring.
- 2026-12-21: Ricardo moved the nav panel from top centre to top left, aligned with the content container's left edge.
- 2026-12-21: Ricardo asked for a glass nav: fill at 20% opacity with a 48px background blur (tokens `--nav-fill`, `--nav-blur`), then moved the panel to the top right, aligned with the content's right edge. Found while testing: Astro's CSS minifier kept only `-webkit-backdrop-filter` when both prefixed and unprefixed were written, so Chrome showed no blur; fixed by writing only the unprefixed property. Contrast risk flagged to Ricardo: at 20% the dark nav text sits on whatever scrolls under it, so it fails over dark bands in light mode and the open menu shows page text through it.
- 2026-12-21: Ricardo added a nav subtitle under his name, "Product Designer & Wayfinder", Inter, grey, uppercase, 10px. That is below the site's 13px minimum; Claude flagged it and Ricardo's choice stands as a named exception (`--nav-subtitle`). At 360px it wraps to two lines and still fits the bar.
- 2026-12-21: Ricardo chose to adapt the glass where it fails contrast: open menu at 85% fill; over dark bands, panels and the footer the bar turns dark with light text (a scroll check sets `data-over-dark`). Default stays 20% fill, 48px blur.
- 2026-12-21: Ricardo set the nav subtitle to 9px with -0.01em letter-spacing.
