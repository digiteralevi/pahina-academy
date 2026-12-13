// Public student portfolio: /p/<slug>
import '../../lib/win.js';
import '../../public/content.js';
import '../../public/pf-render.js';
import { ensureTables, certsFor } from '../../lib/extra.js';

const html = (body, status = 200, cache = 'public, max-age=60') => new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': cache } });
const notFound = origin => html(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Portfolio not found</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07060e;color:#f5f3ff;font:16px/1.6 system-ui,sans-serif;text-align:center;padding:24px}a{color:#c4b5fd}</style></head><body><div><h1 style="font-weight:600">This portfolio isn't available</h1><p style="color:#a29db9">The link may be wrong, or the owner hasn't published it yet.</p><p><a href="${origin}/">Pahina Academy</a></p></div></body></html>`, 404, 'no-store');

export async function onRequestGet({ params, env, request }) {
  const origin = new URL(request.url).origin;
  const slug = String(params.slug || '').toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(slug)) return notFound(origin);
  try {
    await ensureTables(env);
    const p = await env.DB.prepare('SELECT p.user_id, p.data, p.published, u.name, u.photo FROM portfolios p JOIN users u ON u.id=p.user_id WHERE p.slug=?').bind(slug).first();
    if (!p || !p.published) return notFound(origin);
    let data = {};
    try { data = JSON.parse(p.data || '{}'); } catch (e) {}
    const certs = await certsFor(env, p.user_id, globalThis.COURSE);
    return html(globalThis.PFRender.page(data, { name: p.name, photo: p.photo, certs, slug, origin }));
  } catch (e) {
    return html('<!DOCTYPE html><title>Error</title><p>Something went wrong. Please refresh in a minute.</p>', 500, 'no-store');
  }
}
