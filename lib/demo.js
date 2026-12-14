// Student Demo Mode (Dec 2026): free Pahina Builder access for enrolled students.
// - Each student gets one demo license key (FC-ACDEMO-XXXX-XXXX), written straight into the Pahina license
//   database (binding LICENSE_DB = funnelcraft_db, the same D1 the funnelcraft-license worker reads).
//   Pahina sees the FC-ACDEMO- prefix and turns off Download/Copy/Export (pahinabuilder-suite modules/pb-demo-js.html).
// - "Share demo link" in Pahina POSTs the finished page here (/api/demo/share, key in the body, no cookie).
//   One demo per key, replaced on every share. Stored in chunks (D1 rows max out at about 2 MB).
// - /demo/<id> serves it with a "Made with Pahina" badge, noindex, and a CSP sandbox so the page runs in its
//   own opaque origin and can never call the Academy API as the visitor.
export const DEMO_PREFIX = 'FC-ACDEMO-';
export const PAHINA_URL = 'https://pahinabuilder-suite.vercel.app';
const CHUNK = 900000;            // characters per row (stays under 2 MB even for multi-byte text)
export const MAX_DEMO = 15 * 1048576;
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function rand(n, abc = ABC) {
  const b = new Uint8Array(n); crypto.getRandomValues(b);
  let s = ''; for (let i = 0; i < n; i++) s += abc[b[i] % abc.length];
  return s;
}

let ready = null;
export function ensureDemoTables(env) {
  if (!ready) {
    ready = env.DB.batch([
      env.DB.prepare("CREATE TABLE IF NOT EXISTS pahina_keys(user_id INTEGER PRIMARY KEY, key TEXT UNIQUE NOT NULL, created_at TEXT DEFAULT (datetime('now')))"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS demo_sites(id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, user_id INTEGER, name TEXT, parts INTEGER NOT NULL, size INTEGER, shares INTEGER DEFAULT 0, updated_at TEXT DEFAULT (datetime('now')))"),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS demo_parts(id TEXT NOT NULL, n INTEGER NOT NULL, body TEXT NOT NULL, PRIMARY KEY(id, n))')
    ]).catch(e => { ready = null; throw e; });
  }
  return ready;
}

async function demoOf(env, key, origin) {
  const d = await env.DB.prepare('SELECT id, name, size, updated_at FROM demo_sites WHERE key=?').bind(key).first();
  return d ? { url: origin + '/demo/' + d.id, name: d.name, size: d.size, updatedAt: d.updated_at } : null;
}

// GET /api/pahina-access: the student's key (if any) and their demo link.
export async function accessGet(env, user, origin) {
  await ensureDemoTables(env);
  const r = await env.DB.prepare('SELECT key, created_at FROM pahina_keys WHERE user_id=?').bind(user.id).first();
  if (!r) return { key: null, ready: !!env.LICENSE_DB };
  return { key: r.key, link: PAHINA_URL + '/?key=' + encodeURIComponent(r.key), createdAt: r.created_at, demo: await demoOf(env, r.key, origin), ready: true };
}

// POST /api/pahina-access: make the key once (same key every time after that).
export async function accessCreate(env, user, origin) {
  await ensureDemoTables(env);
  const had = await env.DB.prepare('SELECT key FROM pahina_keys WHERE user_id=?').bind(user.id).first();
  if (had) return accessGet(env, user, origin);
  if (!env.LICENSE_DB) throw Object.assign(new Error('Hindi pa naka-setup ang Pahina access. Sabihan si levi.'), { status: 503 });
  let key = '';
  for (let i = 0; i < 8; i++) {
    const k = DEMO_PREFIX + rand(4) + '-' + rand(4);
    const ex = await env.LICENSE_DB.prepare('SELECT key FROM licenses WHERE key=?').bind(k).first();
    if (!ex) { key = k; break; }
  }
  if (!key) throw new Error('Try ulit after a bit.');
  const buyer = ('Academy demo: ' + (user.name || '') + ' <' + user.email + '> #' + user.id).slice(0, 200);
  await env.LICENSE_DB.prepare('INSERT INTO licenses (key, buyer, uses, revoked, last_used, created_at) VALUES (?, ?, 0, 0, NULL, ?)')
    .bind(key, buyer, new Date().toISOString()).run();
  try {
    await env.DB.prepare('INSERT INTO pahina_keys(user_id, key) VALUES(?, ?)').bind(user.id, key).run();
  } catch (e) { // two clicks at once: keep the first key, drop this one
    await env.LICENSE_DB.prepare('DELETE FROM licenses WHERE key=? AND uses=0').bind(key).run();
  }
  return accessGet(env, user, origin);
}

// Pahina (any *.vercel.app copy of pahinabuilder-suite) may call /api/demo/share from the browser.
export function corsFor(req) {
  const o = req.headers.get('origin') || '';
  const ok = /^https:\/\/pahinabuilder-suite(-[a-z0-9-]+)?\.vercel\.app$/.test(o) || /^http:\/\/localhost(:\d+)?$/.test(o);
  return ok ? { 'access-control-allow-origin': o, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'Origin' } : { vary: 'Origin' };
}

// POST /api/demo/share  body (text/plain JSON): { key, name, html }
export async function share(env, req, origin) {
  const raw = await req.text();
  if (raw.length > MAX_DEMO * 1.4) return { status: 413, body: { error: 'This page is too big for a demo link (max 15 MB). Use smaller photos, then share again.' } };
  let b = {}; try { b = JSON.parse(raw); } catch (e) {}
  const key = String(b.key || '').trim();
  const html = String(b.html || '');
  if (!key.startsWith(DEMO_PREFIX) || key.length > 40) return { status: 403, body: { error: 'Only Student Demo keys can share demo links.' } };
  if (!/<html|<body/i.test(html) || html.length < 200) return { status: 400, body: { error: 'Generate your website first, then share it.' } };
  if (new TextEncoder().encode(html).length > MAX_DEMO) return { status: 413, body: { error: 'This page is too big for a demo link (max 15 MB). Use smaller photos, then share again.' } };
  await ensureDemoTables(env);
  const own = await env.DB.prepare('SELECT user_id FROM pahina_keys WHERE key=?').bind(key).first();
  if (!own) return { status: 403, body: { error: 'This key was not made by Pahina Academy.' } };
  if (env.LICENSE_DB) {
    const lic = await env.LICENSE_DB.prepare('SELECT revoked FROM licenses WHERE key=?').bind(key).first();
    if (!lic || lic.revoked === 1) return { status: 403, body: { error: 'This Student Demo key is turned off. Message Pahina Academy for help.' } };
  }
  const name = String(b.name || '').trim().slice(0, 80);
  const old = await env.DB.prepare('SELECT id FROM demo_sites WHERE key=?').bind(key).first();
  const id = old ? old.id : rand(10, 'abcdefghjkmnpqrstuvwxyz23456789');
  const parts = [];
  for (let i = 0; i < html.length; i += CHUNK) parts.push(html.slice(i, i + CHUNK));
  const st = [env.DB.prepare('DELETE FROM demo_parts WHERE id=?').bind(id)];
  parts.forEach((p, n) => st.push(env.DB.prepare('INSERT INTO demo_parts(id, n, body) VALUES(?, ?, ?)').bind(id, n, p)));
  st.push(env.DB.prepare(`INSERT INTO demo_sites(id, key, user_id, name, parts, size, shares, updated_at) VALUES(?, ?, ?, ?, ?, ?, 1, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET name=excluded.name, parts=excluded.parts, size=excluded.size, shares=demo_sites.shares+1, updated_at=excluded.updated_at`)
    .bind(id, key, own.user_id, name, parts.length, html.length));
  await env.DB.batch(st);
  return { status: 200, body: { ok: true, url: origin + '/demo/' + id } };
}

// The page as visitors get it: the student's HTML + a small badge. Storage shims first, because the CSP
// sandbox gives the page an opaque origin where localStorage and cookies throw.
const SHIM = '<script>(function(){function m(){var d={};return{getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}["localStorage","sessionStorage"].forEach(function(n){try{window[n].length}catch(e){try{Object.defineProperty(window,n,{value:m(),configurable:true})}catch(x){}}});try{document.cookie}catch(e){try{var c="";Object.defineProperty(document,"cookie",{get:function(){return c},set:function(v){c=String(v).split(";")[0]},configurable:true})}catch(x){}}try{indexedDB}catch(e){}})();</script>';
// levi 2026-12-14: demo links are for portfolio + pitching only, never a client's real site. No expiry, but every
// page says so: this bar at the very top (it scrolls away) + the badge that always stays on screen.
const BANNER = '<div id="pa-demo-banner" role="note" style="position:relative;z-index:2147483000;margin:0;padding:8px 14px;background:linear-gradient(90deg,#6d28d9,#db2777);color:#fff;font:600 13px/1.45 system-ui,-apple-system,sans-serif;text-align:center">Demo / Portfolio sample made by a Pahina Academy student. This is not the business\'s official website.</div>';
export function badge(origin) {
  return BANNER + '<a id="pa-made-with" href="' + origin + '/?ref=demo" target="_blank" rel="noopener" style="position:fixed;left:12px;bottom:12px;z-index:2147483000;display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;background:rgba(17,12,34,.88);color:#fff;font:600 12px/1.2 system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25);border:1px solid rgba(168,85,247,.5)">'
    + '<span style="width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899)"></span>Demo sample · Made with Pahina</a>'
    + '<style>@media(max-width:760px){#pa-made-with{bottom:86px!important;left:8px!important;font-size:11px!important;padding:5px 9px!important}}</style>';
}
export function wrap(html, origin) {
  let out = html;
  if (/<head[^>]*>/i.test(out)) out = out.replace(/<head[^>]*>/i, m => m + SHIM + '<meta name="robots" content="noindex, nofollow">');
  else out = SHIM + out;
  // The banner is added at the end (so the page's own HTML stays intact), then a tiny script moves it to the top.
  const b = badge(origin) + '<script>(function(){var b=document.getElementById("pa-demo-banner");if(b&&document.body.firstChild!==b)document.body.insertBefore(b,document.body.firstChild)})();</script>';
  const i = out.toLowerCase().lastIndexOf('</body>');
  return i >= 0 ? out.slice(0, i) + b + out.slice(i) : out + b;
}
export async function loadDemo(env, id) {
  await ensureDemoTables(env);
  const s = await env.DB.prepare('SELECT id, parts FROM demo_sites WHERE id=?').bind(id).first();
  if (!s) return null;
  const r = await env.DB.prepare('SELECT n, body FROM demo_parts WHERE id=? ORDER BY n').bind(id).all();
  if (r.results.length !== s.parts) return null;
  return r.results.map(x => x.body).join('');
}
