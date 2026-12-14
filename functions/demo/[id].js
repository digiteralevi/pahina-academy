// Student demo website made with Pahina Builder (Student Demo Mode): /demo/<id>. See lib/demo.js.
import { loadDemo, wrap } from '../../lib/demo.js';

const page = (title, text, origin, status) => new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07060e;color:#f5f3ff;font:16px/1.6 system-ui,sans-serif;text-align:center;padding:24px}a{color:#c4b5fd}</style></head><body><div><h1 style="font-weight:600">${title}</h1><p style="color:#a29db9">${text}</p><p><a href="${origin}/">Pahina Academy</a></p></div></body></html>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });

export async function onRequestGet({ params, env, request }) {
  const origin = new URL(request.url).origin;
  const id = String(params.id || '');
  if (!/^[a-z0-9]{10}$/.test(id)) return page('This demo isn\'t available', 'The link may be wrong, or the demo was removed.', origin, 404);
  try {
    const html = await loadDemo(env, id);
    if (!html) return page('This demo isn\'t available', 'The link may be wrong, or the demo was removed.', origin, 404);
    return new Response(wrap(html, origin), {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=30',
        'x-robots-tag': 'noindex, nofollow',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'no-referrer',
        // Own opaque origin: the student's page can't read or call anything on the Academy as the visitor.
        'content-security-policy': 'sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads'
      }
    });
  } catch (e) {
    return page('Something went wrong', 'Please refresh in a minute.', origin, 500);
  }
}
