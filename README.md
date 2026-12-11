# Pahina Academy

Free student app ng Pahina Client Solutions Academy (Website & Funnel Strategist).

- Hosting: Cloudflare Pages (free plan), auto-deploys from `main`.
- Database: Cloudflare D1 `pahina-academy-db` (see `schema.sql`).
- Bes chatbot: Cloudflare Workers AI (free 10k neurons/day), prompt in `lib/bes.js`. Falls back to built-in replies if the AI is busy.
- Sign-in: Google (Client ID is stored in the D1 `settings` table, key `google_client_id`).

## Common edits
- Add or edit a lesson: `public/content.js` (set `live: true` and add `body`). Also update the "Available na ngayon" line in `lib/bes.js`.
- Toolkit links: `public/content.js` → `toolkit[].url` (use a Google Docs/Sheets `/copy` link).
- Community link and announcements: Admin dashboard (`/admin`).
- Admins: rows in the D1 `admins` table (email).

## Structure
- `public/` static app (index, admin, verify)
- `functions/api/[[path]].js` API
- `lib/bes.js` Bes system prompt
