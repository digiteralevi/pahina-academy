# Pahina Academy

Free student app ng Pahina Client Solutions Academy (Website & Funnel Strategist).

- Hosting: Cloudflare Pages (free plan), auto-deploys from `main`.
- Database: Cloudflare D1 `pahina-academy-db` (see `schema.sql`).
- Bes chatbot: Cloudflare Workers AI (free 10k neurons/day), prompt in `lib/bes.js`. Falls back to built-in replies if the AI is busy.
- Sign-in: Google (Client ID is stored in the D1 `settings` table, key `google_client_id`).

## Student tools (Toolkit tab)
- Module certificates: issued automatically (`POST /api/module-cert`) when every lesson of a module is live, done and its quiz passed. Code `PCSA-M{module}-{00001}`, checkable on `/verify`. PNG download is drawn in the browser.
- Portfolio builder (`#portfolio`): saved in D1 `portfolios`; public page at `/p/{slug}` (`functions/p/[slug].js`), rendered by `public/pf-render.js` (shared by the live preview). Inquiries from the page go to D1 `inquiries` and show inside the builder.
- Rate calculator (`#rates`) and Niche finder (`#niche`): run in the browser only, saved in localStorage. Sample rate ranges are in `RANGES` in `public/app.js`; niches in `NICHES`.
- Expert Prompt Studio (`#prompts`): from Levi's Expert Prompt Studio. Data (studios, tasks, expert instructions, sample references) in `public/studio-data.js`, app in `public/studio.js`. "Buuin ang prompt" and the quick 7-part check run in the browser. The AI buttons (ask what's missing, upgrade, deep check) call `POST /api/studio` (same Workers AI model as Bes; shares the free daily AI allowance), limited per student per day by the `studio_daily_limit` setting (default 15), counted in D1 `studio_uses`. Saved prompts live in the browser (localStorage).
- Search (top bar, or press `/`): searches lessons, modules, tools and Toolkit items.
- New D1 tables are created automatically on first use (see `lib/extra.js`, also listed in `schema.sql`).

## Common edits
- Add or edit a lesson: `public/content.js` (set `live: true` and add `body`). Also update the "Available na ngayon" line in `lib/bes.js`.
- Toolkit links: `public/content.js` → `toolkit[].url` (use a Google Docs/Sheets `/copy` link).
- Community link and announcements: Admin dashboard (`/admin`).
- Admins: rows in the D1 `admins` table (email).

## Structure
- `public/` static app (index, admin, verify)
- `functions/api/[[path]].js` API
- `functions/p/[slug].js` public portfolio pages
- `lib/extra.js` module certificate and portfolio helpers
- `lib/bes.js` Bes system prompt
