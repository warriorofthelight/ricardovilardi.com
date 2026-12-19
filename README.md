# ricardovilardi.com

Portfolio of Ricardo Vilardi. Astro (static) on Cloudflare Pages. See `CLAUDE.md` for rules.

```
npm install
npm run dev                  # local dev server
npm run build                # static build into dist/
npm run check:placeholders   # list [BRACKETED] placeholders left in src/
npx wrangler pages dev dist  # build + Pages Functions (needs .dev.vars, see .dev.vars.example)
```

Secrets (`ODEI_PASSWORD`, `COOKIE_SECRET`) are Cloudflare Pages environment variables. Never commit them.

Cloudflare Pages settings: build command `npm run build`, output directory `dist`.
