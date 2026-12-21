# Ricardo Vilardi — portfolio site

Personal portfolio of Ricardo Vilardi, Senior Product Designer (Valencia, Spain).
Positioning: **complex B2B software and the systems underneath it** — workflows, design systems, AI built into both.

This site is also evidence that Ricardo builds what he designs. Ricardo makes the decisions; Claude implements, proposes and explains. When a choice is a design or content decision, ask him instead of deciding.

---

## Stack

- **Astro** (static output). No React/Vue unless a component truly needs client-side state.
- Plain CSS with custom properties in `src/styles/tokens.css` and `src/styles/global.css`. No Tailwind.
- Case studies are **MDX** in an Astro content collection: `src/content/work/*.mdx`.
- Hosting: **Cloudflare Pages**, connected to a private GitHub repo. Push to `main` deploys production; every other branch gets a preview URL.
- Password protection: a **Cloudflare Pages Function** (see "Locked pages").
- Fonts: Google Fonts, Instrument Serif (400: headings, key figures, nav name) and Inter (400, 500, 600), `display=swap`.

Keep dependencies minimal. Before adding a package, say why and wait for a yes.

## Commands

```
npm run dev        # local dev server
npm run build      # static build into dist/
npx wrangler pages dev dist   # test the build WITH Pages Functions (needed for the password)
```

---

## Design tokens

Restyled 2026-12-19 on Ricardo's request: a quieter, neutral system that takes its principles (not its code, copy or assets) from a reference portfolio, with Instrument Serif for headings and key figures. Source of truth is `src/styles/tokens.css`. Do not invent new colours or sizes; add a token if something is missing and tell Ricardo.

```css
:root {
  /* colour */
  --ink: #111214;          /* text, dark bands, primary buttons */
  --ink-2: #3D3F45;        /* body secondary */
  --muted: #5E6067;        /* labels, captions */
  --line: #E3E3E0;         /* borders on light */
  --bg: #FFFFFF;
  --tint: #F2F2F0;         /* light bands, media panels, chips */
  --accent: #2B45E8;       /* links, key figures, section labels */
  --accent-hover: #1A2FB8;
  --on-dark: #FFFFFF;
  --on-dark-2: #C8C9CD;    /* body on dark */
  --on-dark-muted: #9C9EA5;
  --accent-on-dark: #9DB0FF;
  --ink-fixed: #111214;    /* near-black that never flips */
  --surface-raised: #FFFFFF; /* nav, cards on tint, diagram steps */
  --surface-dark: #111214; /* dark bands, dark panels, footer */
  --on-accent: #FFFFFF;
  --button-bg: #111214;
  --button-fg: #FFFFFF;
  --placeholder: #B3261E;  /* red [BRACKETED] placeholders, dev only */
  --placeholder-bg: #FDECEA;

  /* type */
  --font-serif: 'Instrument Serif', Georgia, serif;
  --font-display: var(--font-serif);  /* H1, H2, H3, key figures */
  --font-body: Inter, system-ui, sans-serif;
  --h1: clamp(46px, 6.6vw, 96px);   /* serif 400, line-height 1, letter-spacing -0.015em */
  --h2: clamp(36px, 4.4vw, 64px);   /* serif 400, line-height 1.02, letter-spacing -0.01em */
  --h3: clamp(27px, 2.7vw, 40px);   /* serif 400, line-height 1.08, letter-spacing -0.005em */
  --lead: clamp(18px, 1.45vw, 21px);/* intros, line-height 1.4 */
  --body: 17px;                     /* line-height 1.55 */
  --small: 15px;
  --caption: 13px;                  /* never smaller; uppercase labels use it */

  /* shape & space */
  --radius-panel: 28px;   /* media panels, cards, dark bands' top corners */
  --radius-media: 14px;
  --radius-button: 12px;
  --radius-pill: 999px;   /* chips */
  --max: 1280px;
  --gutter: clamp(20px, 5vw, 64px);
  --section: clamp(88px, 10vw, 152px);  /* 72px under 600px */
  --nav-space: 80px;   /* room under the fixed top nav */

  /* motion */
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --shadow-media: 0 24px 48px -24px rgb(17 18 20 / 0.28);
}

/* Dark mode: [data-theme='dark'] (and prefers-color-scheme when no JS) */
  --ink: #EDEDEA;  --ink-2: #C4C5C9;  --muted: #9EA0A7;  --line: #2C2D31;
  --bg: #0F1012;   --tint: #1A1B1E;   --surface-raised: #222327;  --surface-dark: #1C1D21;
  --accent: #9DB0FF;  --accent-hover: #C3CEFF;  --on-accent: #111214;
  --button-bg: #EDEDEA;  --button-fg: #111214;
```

Rules:
- H1, H2, H3 and key figures in `--font-display` (Instrument Serif, 400); everything else in `--font-body` (Inter). Sentence case everywhere; small labels (eyebrows, meta, figure labels) may be uppercase at `--caption` with 0.08em tracking.
- One accent colour. No gradients, no emoji, no decorative accent bars.
- Mostly white bands with lots of air; screenshots sit in `--tint` panels (`--radius-panel`), inset from the top and bleeding off the bottom edge. Work rows are split 5/7 and alternate sides. The contact band and next-case band are `--ink` with rounded top corners. Content sits in a `--max` container.
- Primary buttons are `--ink` with `--radius-button`; hover goes to `--accent`. Motion is slow and soft (`--ease`, 300–900ms) and off under `prefers-reduced-motion`.
- Nav: "reveal" navigation, chosen by Ricardo on 2026-12-19 (modelled on mattoel.com's free Framer component "Reveal Navigations", rebuilt in plain Astro/CSS/JS, no Framer code). A fixed glass panel (fill `--surface-raised` at `--nav-fill` 20%, `--nav-blur` 48px), max 480px, at the top right, aligned with the content's right edge (Ricardo, 2026-12-21). It adapts to keep contrast: the open menu uses `--nav-fill-open` (85%), and while the bar sits over a dark band/panel/footer it switches to dark glass with light text (`data-over-dark`, set by a scroll check): name + a dark round menu button. The button opens a numbered list (01 Work, 02 About, 03 LinkedIn, 04 Let's talk) in `--font-display`, with hairlines, a `--tint` hover row and arrows that turn on hover. Links arrive staggered; Escape, outside click or a link closes it; the list scrolls inside the panel on short screens; no motion under reduced motion. Same on every screen size.
- Light and dark mode (Ricardo, 2026-12-19). Default follows the system setting; the nav's sun/moon button overrides it and the choice is saved in `localStorage`. An inline script in `<head>` sets `data-theme` before first paint (no flash). In dark mode the accent becomes `#9DB0FF` (the blue #2B45E8 fails contrast on dark). Use the surface/button tokens, never `--ink` as a background, so components flip correctly. Every text pair passes 4.5:1 in both modes.
- Nav name "Ricardo Vilardi" is set in `--font-display` at `--nav-name`. Below it, a subtitle "Product Designer & Wayfinder" in Inter, `--muted`, uppercase, `--nav-subtitle` 10px (Ricardo's explicit exception to the 13px caption floor, 2026-12-21; wraps to two lines at 360px). Order in the nav: photo, name … sun/moon toggle (icon only, no background, 48px target), menu button (48px rounded square, nested radius).
- Nested corners (Ricardo, 2026-12-19; tokens in `tokens.css`). When a shape sits inside another rounded shape:
  1. Share the centre: inner radius = outer radius − the distance between the two edges.
  2. Count the border: that distance includes the outer element's border.
  3. Floor: never go below half the outer radius.
  4. Exception: at a distance of 24px or more the inner shape keeps its own radius (between about 15px and 24px, blend from the floor to its own radius).
  Pairs in use: nav 20 → avatar and menu button 12 (gap 8), menu rows 10 (gap 12); panels 28 → media 14 (gap ≥ 20, so own radius = half); diagram step 14 → number 7 (gap 12, floor). Avatar and menu button are the same 48px rounded square. Outline icons (the nav arrows) and pills that sit 24px+ inside are exempt. Focus rings follow the element's own radius.
- Do not copy the reference site's code, copy or distinctive assets (gradient orbs, inline photo/icon tiles in the H1, mono labels).
- Key figures (metrics) are set large in `--font-display`, in `--accent` (or `--accent-on-dark` on dark bands).
- Product screenshots: `--radius-media`, 1px `--line` border, never upscaled past their pixel size.
- Accessibility: real `<a>` and `<button>`, visible focus, 44px targets, alt text on every screenshot, contrast 4.5:1. Respect `prefers-reduced-motion`.
- Must work at 360px wide with no horizontal scroll.

---

## Site map

| Route | Status | Source |
|---|---|---|
| `/` | public | home |
| `/work/factorial-surveys` | public | `src/content/work/factorial-surveys.mdx` |
| `/work/odei-design-system` | public | `src/content/work/odei-design-system.mdx` |
| `/work/glassdoor-community` | public | `src/content/work/glassdoor-community.mdx` |
| `/work/odei-purchases` | **LOCKED** (password) | see "Locked pages" |
| `/how-i-built-this` | public | built from `BUILD_LOG.md` |
| `/404` | public | |

Earlier work (Portview, Bridge International, Almalibre, Reebok) is a compact row on the home page linking to the old Framer pages for now. No case pages for them yet.

### Case study frontmatter

```yaml
title: Surveys that HR teams write in a conversation
company: Factorial
summary: One or two sentences for cards.
role: Senior Product Designer. Owned all three flows.
timeline: Mar–Nov 2025
team: "[PM, engineers, researcher]"
status: Launched Oct 2025
links:
  - { label: Help center, href: "https://help.factorialhr.com/en_US/surveys-enps/how-to-use-the-surveys-functionality" }
locked: false
order: 2
cover: ./img/cover.png
coverAlt: ...
```

### Case study section order

1. Hero: company line, H1, one-paragraph intro, meta row (role, timeline, team, status/links).
2. Cover image band.
3. **What shipped / Impact** — numbers only if they are real and sourced. If there are none, say what shipped and why there are no numbers.
4. The problem.
5. The work — one block per flow or part, each with a screenshot and 3 bullets.
6. Key decisions — each as: the question, the options considered, what was chosen, why.
7. A system or reuse section where it applies.
8. What I'd do differently.
9. Next case link + footer.

Headings follow the pattern "Label. A sentence that says the point." where it reads naturally.

---

## Home page content

- Nav: Ricardo Vilardi · Work · About · LinkedIn · Let's talk (button).
- Eyebrow: "Senior Product Designer · Valencia"
- H1: "I design complex B2B software, and the systems underneath it."
- Intro: "Construction software at Odei, AI-built surveys at Factorial, time management at PeopleForce, community at Glassdoor. I turn messy, multi-step workflows into consistent patterns that teams and AI can build on."
- Hero image: Factorial survey editor screenshot.
- Figures row: 20+ years in design and art direction · 4 B2B products: construction, HR, time, community · 4 countries worked across: Brazil, Spain, Czech Republic, United States · NN/g certified in UX management and interaction design.
- Selected work, in this order:
  1. **Odei Purchases** (locked) — "From scope to signed contract: purchasing for construction projects". No screenshot on the home page: use the 5-step diagram (Define the scope → Invite suppliers → Collect quotes → Compare and pick the winners → Prepare the contracts). Badge "Password-protected case study" + "Ask for access" link to contact.
  2. **Factorial Surveys** — screenshot of the employee answering view.
  3. **Odei design system** — "A design system that AI can contribute to". Figures: ~120 components organised, ~2,000 variants (TO CONFIRM with Ricardo). Four points: one way to create and edit; a review lane for AI components; redesigned settings; framework pages.
  4. **Glassdoor Community** (dark card) — +10% comments created (social-proof labels), +5% (new composer). Caption: "Directional results from A/B tests." Ricardo was part of the design team, not the sole designer — keep that wording.
  5. **PeopleForce** — "Leading design for the Time module" (overtime management, time labels). Badge "Case study in progress". No screens.
  6. Earlier work row.
- About: "From art direction to product design" + career table (PeopleForce 2025–now; Odei 2026 freelance; Factorial 2025; Glassdoor 2023–2025; Fishbowl 2022–2023; Wam Global 2021–2022; agencies incl. Ogilvy 2009–2021).
- Contact band: "Building complex B2B software? Let's talk." Email: `[YOUR EMAIL]` (show the address as text too, not only a mailto). LinkedIn: https://www.linkedin.com/in/ricardovilardi/

---

## Content rules (important)

- **Never invent facts, metrics, quotes, team names or results.** Missing facts stay as visible `[BRACKETED PLACEHOLDERS]` styled in red, and the build must list them (see "Checks").
- Factorial Surveys:
  - Launched publicly in October 2025 as one of the three launch capabilities of One (Factorial's AI agent). Ricardo left before launch: say so, and state that screens are his final handoff and the live product differs in places. No adoption metrics.
  - Never claim "first AI feature at Factorial".
  - The reuse table (Surveys → Performance reviews → Inventory requests) is a **reconstruction** from the handoff file. Keep the caption: "Reconstructed in December 2026 from my final handoff file. 'Reuse' and 'Adapt' show the plan, not what Factorial built after I left."
  - Fix before using screenshots: the "Mys surveys" breadcrumb typo.
- Odei Purchases: not shipped, under development. Locked page only.
- Odei design system: public. Show components and rules, **never a full feature screen built from them**.
- Glassdoor: metrics are directional A/B results; keep that qualifier.

## Never publish (outside the locked folder, or at all)

- Any Odei Purchases screen, flow, or wording that describes its specific features (line-by-line comparison, split awards, AI supplier matching) — locked page only.
- Real supplier, client, company, VAT, address, price or project data — anywhere, including the locked page. Replace with clearly fake data before export.
- AI-generated Odei components that belong to unreleased features (e.g. "suppliers-01-new · Match", activity/machine/collaborator/work-order cards).
- Factorial screens until Ricardo confirms he may show them (tracked in `TODO.md`).
- Secrets: the Odei password and cookie secret live only in Cloudflare environment variables, never in the repo, never in client-side code.

---

## Locked pages (Odei Purchases)

Goal: the page and its images are only ever sent to someone who entered the password. A client-side overlay is NOT acceptable (view-source bypasses it).

Implementation:
- Everything for the case lives under one path: the page at `/work/odei-purchases/` and its images under `/work/odei-purchases/img/` (not in `/public/images`, not in a shared folder).
- `functions/work/odei-purchases/_middleware.js` runs on every request under that path:
  - If a valid signed cookie is present → `return context.next()`.
  - Else, on `POST` with the right password (compare in constant time against `env.ODEI_PASSWORD`) → set an HttpOnly, Secure, SameSite=Lax cookie, signed with HMAC-SHA256 using `env.COOKIE_SECRET`, expiry 7 days, path `/work/odei-purchases`; redirect to the page.
  - Else → return a small branded password form (same tokens as the site), status 401, with `X-Robots-Tag: noindex`.
- Exclude the route from the sitemap; add `<meta name="robots" content="noindex">` to the page; no links to its images from any public page; no Open Graph image from it.
- Local test: `npx wrangler pages dev dist` with a `.dev.vars` file (gitignored) holding test values.
- Before sharing the link, test in a private window: page, an image URL directly, and a wrong password.

---

## Working agreements

- Small steps: one section or component per change, then show it running.
- Ask before: adding a dependency, changing tokens, changing copy, deleting content.
- After each session, append to `BUILD_LOG.md`: date, what was built, the decision Ricardo made, anything he rejected or fixed by hand and why. This feeds the `/how-i-built-this` page — keep it honest and specific.
- Images: export from Figma at 2x, convert to WebP, max ~300 KB each; use Astro's image component with width/height to avoid layout shift.
- Commit messages in English, imperative ("Add Factorial case hero").

## Checks before every deploy

- `npm run build` passes with no warnings.
- A script (`npm run check:placeholders`) lists every `[BRACKETED]` placeholder still in `src/` — fine on previews, must be empty before sharing the site widely.
- No file under `public/` or outside `/work/odei-purchases/` contains Odei Purchases material.
- Lighthouse on home and one case: performance ≥ 90, accessibility ≥ 95.
- Check at 360px, 768px and 1440px.

## Open items (keep in TODO.md)

- [ ] Email address for contact.
- [ ] Factorial permission to show screens.
- [ ] Factorial case: problem, team, reasons for the three decisions, second lesson.
- [ ] Odei design system: confirm component/variant counts and what existed before May 2026; pick screens; before/after of the table patterns.
- [ ] Odei Purchases: replace any real supplier/price data in screenshots; set `ODEI_PASSWORD` and `COOKIE_SECRET` in Cloudflare.
- [ ] Domain (Cloudflare Registrar) and email routing.
