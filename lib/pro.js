// PAHINA PRO (paid, ₱499 one-time) + media framework (screenshots, videos) for the Academy.
// Access control is server-side: full Pro lessons, the App Idea Library, community directory,
// printable guides and sample files are ONLY returned by these handlers after checking pro_access.
// Nothing Pro-only lives in public/ (static files are public to anyone with the URL).
import { PRO } from './pro-content.js';

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const err = (msg, status = 400) => json({ error: msg }, status);
const clip = (s, n) => String(s ?? '').trim().slice(0, n);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

let ready = null;
export function ensureProTables(env) {
  if (!ready) {
    ready = env.DB.batch([
      // One row per buyer email (lowercase). Granted by an admin after they confirm payment. revoked=1 removes access.
      env.DB.prepare("CREATE TABLE IF NOT EXISTS pro_access(email TEXT PRIMARY KEY, note TEXT, granted_by TEXT, granted_at TEXT DEFAULT (datetime('now')), revoked INTEGER DEFAULT 0)"),
      // kind: 'read' (guide read) or 'video' (watched recorded video; only allowed when a video exists)
      env.DB.prepare("CREATE TABLE IF NOT EXISTS pro_progress(user_id INTEGER NOT NULL, lesson_id TEXT NOT NULL, kind TEXT NOT NULL, at TEXT DEFAULT (datetime('now')), PRIMARY KEY(user_id, lesson_id, kind))"),
      // Screenshots and videos added later by an admin. key = screenshot slot (e.g. 'g-github-3') or 'video:p8l2'.
      // data = JSON {url, alt, marks:[{x,y,n,t}]} for screenshots, {url} for videos.
      // Single-use access codes (sold on levi's shop, paid via GCash/Maya). Redeeming one grants pro_access to the student's email.
      env.DB.prepare("CREATE TABLE IF NOT EXISTS pro_codes(code TEXT PRIMARY KEY, note TEXT, created_at TEXT DEFAULT (datetime('now')), used_by TEXT, used_at TEXT, revoked INTEGER DEFAULT 0)"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS media(key TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT DEFAULT (datetime('now')))")
    ]).catch(e => { ready = null; throw e; });
  }
  return ready;
}

export async function hasPro(env, user, admin) {
  if (!user) return false;
  if (admin) return true;
  await ensureProTables(env);
  const r = await env.DB.prepare('SELECT 1 AS ok FROM pro_access WHERE email=? AND revoked=0').bind(String(user.email).toLowerCase()).first();
  return !!r;
}

async function mediaMap(env, prefix) {
  await ensureProTables(env);
  const rows = (await env.DB.prepare('SELECT key, data FROM media WHERE key LIKE ?').bind(prefix + '%').all()).results;
  const out = {};
  for (const r of rows) { try { out[r.key] = JSON.parse(r.data); } catch (e) {} }
  return out;
}

const allLessons = () => PRO.modules.flatMap(m => m.lessons.map(l => ({ ...l, mod: m.n })));
const videoOf = (videos, id) => (videos['video:' + id] && videos['video:' + id].url) || '';

// Public outline (titles only): safe to show to anyone signed in, so they know what they're buying.
function outline(videos) {
  return PRO.modules.map(m => ({
    n: m.n, t: m.t, d: m.d, major: !!m.major,
    lessons: m.lessons.map(l => ({ id: l.id, t: l.t, min: l.min, hasVideo: !!videoOf(videos, l.id) }))
  }));
}

async function settingsGet(env, keys) {
  const rows = (await env.DB.prepare(`SELECT key, value FROM settings WHERE key IN (${keys.map(() => '?').join(',')})`).bind(...keys).all()).results;
  return Object.fromEntries(rows.map(r => [r.key, r.value]));
}

export async function proCatalog(env, user, admin) {
  const [access, videos, st] = await Promise.all([hasPro(env, user, admin), mediaMap(env, 'video:p'), settingsGet(env, ['pro_pay_info'])]);
  let progress = [];
  if (access) progress = (await env.DB.prepare('SELECT lesson_id, kind FROM pro_progress WHERE user_id=?').bind(user.id).all()).results;
  const total = allLessons().length, recorded = allLessons().filter(l => videoOf(videos, l.id)).length;
  return json({
    access, price: PRO.price, title: PRO.title, tagline: PRO.tagline, includes: PRO.includes,
    payInfo: st.pro_pay_info || '', modules: outline(videos), progress, videoStats: { recorded, total }
  });
}

export async function proLesson(env, user, admin, id) {
  if (!(await hasPro(env, user, admin))) return err('Pahina Pro lesson ito. Kailangan ng Pro access.', 403);
  const l = allLessons().find(x => x.id === id);
  if (!l) return err('Hindi makita ang lesson.', 404);
  const [videos, shots] = await Promise.all([mediaMap(env, 'video:' + id), mediaMap(env, 's-' + id + '-')]);
  const m = PRO.modules.find(x => x.n === l.mod);
  return json({ lesson: { ...l, video: videoOf(videos, id) }, module: { n: m.n, t: m.t }, shots });
}

export async function proIdeas(env, user, admin) {
  if (!(await hasPro(env, user, admin))) return err('Pahina Pro lang ang App Idea Library.', 403);
  return json({ categories: PRO.ideaCategories, ideas: PRO.ideas });
}

export async function proCommunities(env, user, admin) {
  if (!(await hasPro(env, user, admin))) return err('Pahina Pro lang ang community directory.', 403);
  return json({ communities: PRO.communities, templates: PRO.communityTemplates });
}

export async function proProgress(env, req, user, admin) {
  if (!(await hasPro(env, user, admin))) return err('Kailangan ng Pro access.', 403);
  const b = await req.json().catch(() => ({}));
  const l = allLessons().find(x => x.id === b.lessonId);
  if (!l) return err('Invalid lesson.');
  const kind = b.kind === 'video' ? 'video' : 'read';
  if (kind === 'video') {
    const v = await mediaMap(env, 'video:' + l.id);
    if (!videoOf(v, l.id)) return err('Wala pang recorded video ang lesson na ito, kaya hindi pa puwedeng i-mark as video-complete.', 409);
  }
  await env.DB.prepare('INSERT OR IGNORE INTO pro_progress(user_id,lesson_id,kind) VALUES(?,?,?)').bind(user.id, l.id, kind).run();
  return json({ ok: true });
}

// ---------- printable guides ("Download PDF": open, then Save as PDF) ----------
function printPage(title, inner) {
  return `<!DOCTYPE html><html lang="tl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>body{font:15px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1a1626;max-width:780px;margin:0 auto;padding:28px 22px}h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:26px 0 8px;border-bottom:2px solid #8b5cf6;padding-bottom:4px}h3{font-size:16px;margin:18px 0 6px}
.brand{color:#7c3aed;font-weight:700;font-size:13px;letter-spacing:.04em;text-transform:uppercase}pre{white-space:pre-wrap;background:#f4f1fb;border:1px solid #ddd3f5;border-radius:8px;padding:10px 12px;font-size:13px}
.box{border:1px solid #ddd;border-radius:8px;padding:10px 14px;margin:10px 0}.ck{list-style:none;padding-left:0}.ck li{padding-left:28px;position:relative;margin:6px 0}.ck li:before{content:'';position:absolute;left:0;top:3px;width:16px;height:16px;border:2px solid #555;border-radius:3px}
table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #ccc;padding:6px;text-align:left;vertical-align:top}.flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.flow span{border:1px solid #8b5cf6;border-radius:6px;padding:4px 8px}.flow i{font-style:normal}
.pbtn{position:fixed;right:16px;top:16px;background:#7c3aed;color:#fff;border:0;border-radius:99px;padding:10px 18px;font-weight:700;cursor:pointer}@media print{.pbtn{display:none}a{color:inherit}}
.foot{margin-top:30px;font-size:12px;color:#666;border-top:1px solid #ddd;padding-top:8px}</style></head><body>
<button class="pbtn" onclick="print()">Save as PDF</button><div class="brand">Pahina Pro • Pahina Academy</div>${inner}
<div class="foot">Para lang sa Pahina Pro student na naka-sign in. Huwag i-share publicly. Nagbabago ang rules at presyo ng platforms: laging i-check ang official links.</div></body></html>`;
}
function lessonPrint(l) {
  const li = a => (a || []).map(x => `<li>${x}</li>`).join('');
  return `<h1>${esc(l.t)}</h1>
<h2>Learning objective</h2><p>${l.objective}</p>
${l.accounts && l.accounts.length ? `<h2>Required accounts</h2><ul>${li(l.accounts)}</ul>` : ''}
${l.prep && l.prep.length ? `<h2>Preparation</h2><ul>${li(l.prep)}</ul>` : ''}
<h2>Guide</h2>${l.body || ''}
${l.steps && l.steps.length ? `<h2>Step-by-step</h2><ol>${l.steps.map(s => `<li><b>${s.t}</b>${s.d ? '<br>' + s.d : ''}</li>`).join('')}</ol>` : ''}
${(l.prompts || []).map(p => `<h3>Prompt: ${esc(p.t)}</h3><pre>${esc(p.p)}</pre>`).join('')}
${l.expected ? `<h2>Expected result</h2><p>${l.expected}</p>` : ''}
${l.trouble && l.trouble.length ? `<h2>Troubleshooting</h2><table><tr><th>Problema</th><th>Gawin</th></tr>${l.trouble.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td></tr>`).join('')}</table>` : ''}
${l.checklist && l.checklist.length ? `<h2>Completion checklist</h2><ul class="ck">${li(l.checklist)}</ul>` : ''}
${l.links && l.links.length ? `<h2>Official links</h2><ul>${l.links.map(x => `<li>${esc(x[0])}: ${esc(x[1])}</li>`).join('')}</ul>` : ''}`;
}
export async function proPrint(env, user, admin, id) {
  const html = (status, body) => new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  if (!user) return html(401, printPage('Sign in', '<h1>Mag-sign in muna</h1><p>Buksan ang Academy at mag-sign in gamit ang Google.</p>'));
  if (!(await hasPro(env, user, admin))) return html(403, printPage('Pahina Pro', '<h1>Pahina Pro lang ito</h1><p>Kailangan ng Pro access para ma-download ang guide na ito.</p>'));
  const doc = PRO.docs[id];
  if (doc) return html(200, printPage(doc.t, `<h1>${esc(doc.t)}</h1>${doc.html}`));
  const l = allLessons().find(x => x.id === id);
  if (l) return html(200, printPage(l.t, lessonPrint(l)));
  return html(404, printPage('Not found', '<h1>Hindi makita</h1>'));
}

export async function proFile(env, user, admin, name) {
  if (!(await hasPro(env, user, admin))) return err('Kailangan ng Pro access.', 403);
  const f = PRO.files[name];
  if (!f) return err('Hindi makita ang file.', 404);
  return new Response(f.body, { headers: { 'content-type': f.type + '; charset=utf-8', 'content-disposition': `attachment; filename="${name.replace(/^pila-/, "")}"`, 'cache-control': 'no-store' } });
}

// Foundation (free) guide screenshots, for any signed-in student.
export async function guideMedia(env) {
  return json({ shots: await mediaMap(env, 'g-'), lessons: await mediaMap(env, 'f-') });
}

// ---------- admin ----------
export async function adminPro(env) {
  await ensureProTables(env);
  const [grants, media, st, buyers, codes] = await Promise.all([
    env.DB.prepare('SELECT a.email,a.note,a.granted_by,a.granted_at,a.revoked,u.name,u.id AS user_id FROM pro_access a LEFT JOIN users u ON lower(u.email)=a.email ORDER BY a.granted_at DESC LIMIT 1000').all(),
    env.DB.prepare('SELECT key,data,updated_at FROM media ORDER BY key').all(),
    settingsGet(env, ['pro_pay_info']),
    env.DB.prepare("SELECT p.user_id, COUNT(*) AS n FROM pro_progress p WHERE p.kind='read' GROUP BY p.user_id").all(),
    env.DB.prepare('SELECT code,note,created_at,used_by,used_at,revoked FROM pro_codes ORDER BY created_at DESC LIMIT 500').all()
  ]);
  const prog = Object.fromEntries(buyers.results.map(r => [r.user_id, r.n]));
  // Every screenshot slot and video slot the content expects, so admins see what is still missing.
  const slots = [...PRO.modules.flatMap(m => m.lessons.flatMap(l => [{ key: 'video:' + l.id, label: `Video • ${l.id} ${l.t}` }, ...(l.shots || []).map((s, i) => ({ key: `s-${l.id}-${i + 1}`, label: `Screenshot • ${l.id} • ${s}` }))]))];
  return json({
    grants: grants.results.map(g => ({ ...g, lessonsRead: prog[g.user_id] || 0 })),
    media: media.results.map(r => ({ key: r.key, data: JSON.parse(r.data || '{}'), updated_at: r.updated_at })),
    codes: codes.results, proSlots: slots, payInfo: st.pro_pay_info || '', totalLessons: allLessons().length
  });
}

export async function adminProGrant(env, req, admin) {
  await ensureProTables(env);
  const b = await req.json().catch(() => ({}));
  const email = clip(b.email, 200).toLowerCase();
  if (!okEmail(email)) return err('Ilagay ang tamang Gmail / email ng student.');
  if (b.revoke) {
    await env.DB.prepare('UPDATE pro_access SET revoked=1 WHERE email=?').bind(email).run();
    return json({ ok: true, revoked: true });
  }
  await env.DB.prepare("INSERT INTO pro_access(email,note,granted_by,revoked) VALUES(?,?,?,0) ON CONFLICT(email) DO UPDATE SET revoked=0, note=excluded.note, granted_by=excluded.granted_by, granted_at=datetime('now')")
    .bind(email, clip(b.note, 300), admin.email).run();
  return json({ ok: true });
}

// ---------- access codes ----------
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I so codes are easy to type
function newCode() {
  const b = new Uint8Array(8); crypto.getRandomValues(b);
  const c = [...b].map(x => CODE_CHARS[x % CODE_CHARS.length]).join('');
  return 'PRO-' + c.slice(0, 4) + '-' + c.slice(4);
}
const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^PRO/, '');

export async function proRedeem(env, req, user) {
  await ensureProTables(env);
  const b = await req.json().catch(() => ({}));
  const raw = normCode(b.code);
  if (raw.length !== 8) return err('Mali ang format. Ganito dapat: PRO-ABCD-EFGH');
  // Light brute-force guard: max 10 failed tries per student per day (counted in studio_uses-like table).
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS pro_tries(user_id INTEGER NOT NULL, at TEXT DEFAULT (datetime('now')))").run();
  const tries = await env.DB.prepare("SELECT COUNT(*) AS n FROM pro_tries WHERE user_id=? AND at > datetime('now','-1 day')").bind(user.id).first();
  if (tries && tries.n >= 10) return err('Masyadong maraming maling try. Balik bukas, o i-message si levi.', 429);
  const code = 'PRO-' + raw.slice(0, 4) + '-' + raw.slice(4);
  const row = await env.DB.prepare('SELECT * FROM pro_codes WHERE code=?').bind(code).first();
  const email = String(user.email).toLowerCase();
  if (!row || row.revoked) {
    await env.DB.prepare('INSERT INTO pro_tries(user_id) VALUES(?)').bind(user.id).run();
    return err('Hindi valid ang code. I-check ang spelling, o i-message si levi kasama ang proof of payment.', 404);
  }
  if (row.used_by && row.used_by !== email) return err('Nagamit na ang code na ito ng ibang account. I-message si levi kung sa\'yo talaga ito.', 409);
  await env.DB.batch([
    env.DB.prepare("UPDATE pro_codes SET used_by=?, used_at=COALESCE(used_at, datetime('now')) WHERE code=?").bind(email, code),
    env.DB.prepare("INSERT INTO pro_access(email,note,granted_by,revoked) VALUES(?,?,?,0) ON CONFLICT(email) DO UPDATE SET revoked=0").bind(email, 'Code ' + code, 'code')
  ]);
  return json({ ok: true });
}

// Revoking a code also removes Pro from the account that redeemed it; restoring gives it back.
async function setCodeRevoked(env, code, revoked) {
  const row = await env.DB.prepare('SELECT used_by FROM pro_codes WHERE code=?').bind(code).first();
  if (!row) return { ok: false, error: 'Code not found.' };
  const stmts = [env.DB.prepare('UPDATE pro_codes SET revoked=? WHERE code=?').bind(revoked ? 1 : 0, code)];
  if (row.used_by) stmts.push(env.DB.prepare("UPDATE pro_access SET revoked=? WHERE email=? AND granted_by='code'").bind(revoked ? 1 : 0, row.used_by));
  await env.DB.batch(stmts);
  return { ok: true };
}

// Called by the Digitera shop backend (License Desk + shop checkout), server to server.
// Auth: header x-issue-secret must equal the D1 setting pro_issue_secret (set once; never sent to browsers).
export async function proIssue(env, req) {
  await ensureProTables(env);
  const secret = String((await env.DB.prepare("SELECT value FROM settings WHERE key='pro_issue_secret'").first() || {}).value || '');
  const given = String(req.headers.get('x-issue-secret') || '');
  if (secret.length < 24 || !timingSafeEq(given, secret)) return err('Unauthorized.', 401);
  const b = await req.json().catch(() => ({}));
  if (b.action === 'revoke' || b.action === 'restore') {
    const r = await setCodeRevoked(env, clip(b.code, 20).toUpperCase(), b.action === 'revoke');
    return r.ok ? json(r) : err(r.error, 404);
  }
  if (b.action === 'status') {
    const row = await env.DB.prepare('SELECT code,used_by,used_at,revoked FROM pro_codes WHERE code=?').bind(clip(b.code, 20).toUpperCase()).first();
    return row ? json({ ok: true, ...row }) : err('Code not found.', 404);
  }
  if (b.action === 'list') {
    // Status of many codes at once (License Desk list). D1 allows ~100 bound values per query.
    const codes = (Array.isArray(b.codes) ? b.codes : []).slice(0, 500).map(c => clip(c, 20).toUpperCase()).filter(c => /^PRO-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c));
    const rows = [];
    for (let i = 0; i < codes.length; i += 90) {
      const part = codes.slice(i, i + 90);
      const r = await env.DB.prepare(`SELECT code,used_by,used_at,revoked FROM pro_codes WHERE code IN (${part.map(() => '?').join(',')})`).bind(...part).all();
      rows.push(...(r.results || []));
    }
    return json({ ok: true, codes: rows });
  }
  if (b.action && b.action !== 'create') return err('Unknown action.');
  const code = newCode();
  await env.DB.prepare('INSERT INTO pro_codes(code,note) VALUES(?,?)').bind(code, clip(['Shop', b.buyer, b.email, b.reference].filter(Boolean).join(' • '), 200)).run();
  return json({ ok: true, code, redeemUrl: new URL(req.url).origin + '/#redeem/' + code });
}
function timingSafeEq(a, b) {
  if (a.length !== b.length) return false;
  let x = 0;
  for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}

export async function adminProCodes(env, req) {
  await ensureProTables(env);
  const b = await req.json().catch(() => ({}));
  if (b.revoke || b.restore) return json(await setCodeRevoked(env, clip(b.revoke || b.restore, 20), !!b.revoke));
  const n = Math.max(1, Math.min(50, Math.floor(+b.count || 1)));
  const codes = Array.from({ length: n }, newCode);
  await env.DB.batch(codes.map(c => env.DB.prepare('INSERT OR IGNORE INTO pro_codes(code,note) VALUES(?,?)').bind(c, clip(b.note, 200))));
  return json({ ok: true, codes });
}

export async function adminMedia(env, req) {
  await ensureProTables(env);
  const b = await req.json().catch(() => ({}));
  const key = clip(b.key, 80);
  if (!/^(video:p\d+l\d+|s-p\d+l\d+-\d+|g-[a-z]+-\d+|f-f\d+l\d+-\d+)$/.test(key)) return err('Invalid media key.');
  if (b.remove) { await env.DB.prepare('DELETE FROM media WHERE key=?').bind(key).run(); return json({ ok: true }); }
  const url = clip(b.url, 500);
  if (!/^https:\/\//.test(url)) return err('Dapat https:// ang link.');
  let data;
  if (key.startsWith('video:')) {
    if (!/(youtu\.be\/|youtube\.com\/|youtube-nocookie\.com\/)/.test(url)) return err('YouTube link lang muna ang video (unlisted).');
    data = { url };
  } else {
    const marks = (Array.isArray(b.marks) ? b.marks : []).slice(0, 12).map((m, i) => ({
      x: Math.max(0, Math.min(100, +m.x || 0)), y: Math.max(0, Math.min(100, +m.y || 0)), n: i + 1, t: clip(m.t, 80)
    }));
    data = { url, alt: clip(b.alt, 200), marks };
  }
  await env.DB.prepare("INSERT INTO media(key,data,updated_at) VALUES(?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at").bind(key, JSON.stringify(data)).run();
  return json({ ok: true });
}

export async function adminProSettings(env, req) {
  const b = await req.json().catch(() => ({}));
  await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('pro_pay_info',?)").bind(clip(b.payInfo, 1500)).run();
  return json({ ok: true });
}
