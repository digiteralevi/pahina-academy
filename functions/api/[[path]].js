// Pahina Academy API (Cloudflare Pages Functions). Bindings: DB (D1), AI (Workers AI).
import { BES_SYSTEM } from '../../lib/bes.js';
import '../../lib/win.js';
import '../../public/content.js';
import '../../public/pf-render.js';
import { ensureTables, moduleCode } from '../../lib/extra.js';
import { accessGet, accessCreate, share as demoShare, corsFor } from '../../lib/demo.js';
import { proCatalog, proLesson, proIdeas, proCommunities, proProgress, proPrint, proFile, proRedeem, proIssue, guideMedia, adminPro, adminProGrant, adminProCodes, adminMedia, adminProSettings } from '../../lib/pro.js';
const COURSE = globalThis.COURSE;
const PF = globalThis.PFRender;

const COOKIE = 'pa_s';
const DAY = 86400000;
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
const err = (msg, status = 400) => json({ error: msg }, status);

const studentNo = id => 'PCSA-2026-' + String(id).padStart(5, '0');
const clip = (s, n) => String(s ?? '').trim().slice(0, n);

async function setting(env, key) {
  const r = await env.DB.prepare('SELECT value FROM settings WHERE key=?').bind(key).first();
  return r ? r.value : '';
}

function getCookie(req, name) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? m[1] : null;
}

async function currentUser(env, req) {
  const tok = getCookie(req, COOKIE);
  if (!tok) return null;
  const row = await env.DB.prepare(
    "SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires_at > datetime('now')"
  ).bind(tok).first();
  return row || null;
}

async function isAdmin(env, user) {
  if (!user) return false;
  const r = await env.DB.prepare('SELECT 1 AS ok FROM admins WHERE lower(email)=lower(?)').bind(user.email).first();
  return !!r;
}

function randomToken() {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function publicUser(u, admin) {
  return {
    id: u.id, studentNo: studentNo(u.id), email: u.email, name: u.name, role: u.role, goal: u.goal, market: u.market,
    photo: u.photo, theme: u.theme, acc: u.acc, enrolled: !!u.enrolled, createdAt: u.created_at, admin
  };
}

// ---------- handlers ----------
async function config(env) {
  const [cid, community, ann] = await Promise.all([setting(env, 'google_client_id'), setting(env, 'community_link'), setting(env, 'announcements')]);
  let announcements = [];
  try { announcements = JSON.parse(ann || '[]'); } catch (e) {}
  return json({ googleClientId: cid, communityLink: community, announcements });
}

async function googleLogin(env, req) {
  const { credential } = await req.json().catch(() => ({}));
  if (!credential) return err('Walang Google credential.');
  const cid = await setting(env, 'google_client_id');
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
  if (!r.ok) return err('Hindi ma-verify ang Google sign-in. Try ulit.', 401);
  const t = await r.json();
  if (t.aud !== cid || !(t.iss === 'accounts.google.com' || t.iss === 'https://accounts.google.com')) return err('Invalid sign-in.', 401);
  if (t.email_verified !== 'true' && t.email_verified !== true) return err('Hindi verified ang email.', 401);
  if (Number(t.exp) * 1000 < Date.now()) return err('Expired na ang sign-in. Try ulit.', 401);

  let user = await env.DB.prepare('SELECT * FROM users WHERE google_sub=?').bind(t.sub).first();
  if (!user) {
    await env.DB.prepare('INSERT INTO users(google_sub,email,name) VALUES(?,?,?)').bind(t.sub, t.email, clip(t.name || t.email.split('@')[0], 60)).run();
    user = await env.DB.prepare('SELECT * FROM users WHERE google_sub=?').bind(t.sub).first();
  }
  const token = randomToken();
  const exp = new Date(Date.now() + 60 * DAY).toISOString().replace('T', ' ').slice(0, 19);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)').bind(token, user.id, exp),
    env.DB.prepare("DELETE FROM sessions WHERE expires_at < datetime('now')"),
    env.DB.prepare("UPDATE users SET last_seen=datetime('now') WHERE id=?").bind(user.id)
  ]);
  return json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 86400}` });
}

async function logout(env, req) {
  const tok = getCookie(req, COOKIE);
  if (tok) await env.DB.prepare('DELETE FROM sessions WHERE token=?').bind(tok).run();
  return json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` });
}

async function me(env, user) {
  await ensureTables(env);
  const [prog, quiz, cert, subs, admin, mcerts, pf] = await Promise.all([
    env.DB.prepare('SELECT lesson_id, done_at FROM progress WHERE user_id=?').bind(user.id).all(),
    env.DB.prepare('SELECT lesson_id, score, total, passed, attempts, at FROM quiz_results WHERE user_id=?').bind(user.id).all(),
    env.DB.prepare('SELECT code, issued_at FROM certificates WHERE user_id=?').bind(user.id).first(),
    env.DB.prepare('SELECT id, kind, link, notes, status, feedback, at FROM submissions WHERE user_id=? ORDER BY id DESC').bind(user.id).all(),
    isAdmin(env, user),
    env.DB.prepare('SELECT module, code, issued_at FROM module_certs WHERE user_id=? ORDER BY module').bind(user.id).all(),
    env.DB.prepare('SELECT slug, published FROM portfolios WHERE user_id=?').bind(user.id).first()
  ]);
  env.DB.prepare("UPDATE users SET last_seen=datetime('now') WHERE id=?").bind(user.id).run();
  return json({ user: publicUser(user, admin), progress: prog.results, quizzes: quiz.results, certificate: cert, submissions: subs.results, moduleCerts: mcerts.results, portfolio: pf ? { slug: pf.slug, published: !!pf.published } : null });
}

async function profile(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const f = {};
  if ('name' in b) f.name = clip(b.name, 60) || user.name;
  for (const k of ['role', 'goal', 'market']) if (k in b) f[k] = clip(b[k], 80);
  if ('theme' in b) f.theme = b.theme === 'light' ? 'light' : 'dark';
  if ('acc' in b) f.acc = ['violet', 'gold', 'blue', 'teal', 'sunset', 'lime'].includes(b.acc) ? b.acc : 'violet';
  if ('enrolled' in b) f.enrolled = b.enrolled ? 1 : 0;
  if ('photo' in b) {
    if (b.photo === null) f.photo = null;
    else if (typeof b.photo === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(b.photo) && b.photo.length < 120000) f.photo = b.photo;
    else return err('Masyadong malaki ang photo o hindi image.');
  }
  const keys = Object.keys(f);
  if (!keys.length) return json({ ok: true });
  await env.DB.prepare(`UPDATE users SET ${keys.map(k => k + '=?').join(',')} WHERE id=?`).bind(...keys.map(k => f[k]), user.id).run();
  return json({ ok: true });
}

async function progress(env, req, user) {
  const { lessonId } = await req.json().catch(() => ({}));
  if (!/^(m\d+l\d+|f\d+l\d+|g-[a-z]+)$/.test(lessonId || '')) return err('Invalid lesson.');
  await env.DB.prepare('INSERT OR IGNORE INTO progress(user_id,lesson_id) VALUES(?,?)').bind(user.id, lessonId).run();
  return json({ ok: true });
}

async function quiz(env, req, user) {
  const b = await req.json().catch(() => ({}));
  if (!/^m\d+l\d+$/.test(b.lessonId || '')) return err('Invalid lesson.');
  const score = Math.max(0, Math.min(20, Number(b.score) || 0));
  const total = Math.max(1, Math.min(20, Number(b.total) || 4));
  const written = clip(b.written, 4000);
  const passed = score >= Math.ceil(total * 0.75) && written.length >= 20 ? 1 : 0;
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO quiz_results(user_id,lesson_id,score,total,written,passed) VALUES(?,?,?,?,?,?)
      ON CONFLICT(user_id,lesson_id) DO UPDATE SET attempts=attempts+1, at=datetime('now'),
      score=CASE WHEN excluded.score>=score THEN excluded.score ELSE score END,
      written=excluded.written, passed=MAX(passed, excluded.passed)`).bind(user.id, b.lessonId, score, total, written, passed),
    env.DB.prepare('INSERT OR IGNORE INTO progress(user_id,lesson_id) VALUES(?,?)').bind(user.id, b.lessonId)
  ]);
  return json({ ok: true, passed: !!passed });
}

async function submit(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const kind = ['final', 'portfolio'].includes(b.kind) ? b.kind : null;
  const link = clip(b.link, 500);
  if (!kind || !/^https?:\/\//.test(link)) return err('Maglagay ng valid na link (nagsisimula sa https://).');
  await env.DB.prepare('INSERT INTO submissions(user_id,kind,link,notes) VALUES(?,?,?,?)').bind(user.id, kind, link, clip(b.notes, 2000)).run();
  return json({ ok: true });
}

async function verify(env, url) {
  const code = clip(url.searchParams.get('code'), 40).toUpperCase();
  if (/^PCSA-M\d+-\d+$/.test(code)) {
    await ensureTables(env);
    const mc = await env.DB.prepare('SELECT c.code, c.module, c.issued_at, u.name FROM module_certs c JOIN users u ON u.id=c.user_id WHERE c.code=?').bind(code).first();
    if (!mc) return json({ valid: false });
    const m = COURSE.modules.find(x => x.n === mc.module);
    return json({ valid: true, code: mc.code, name: mc.name, issuedAt: mc.issued_at, course: `Module ${mc.module}: ${m ? m.t : ''}`, kind: 'module' });
  }
  const r = await env.DB.prepare('SELECT c.code, c.issued_at, u.name FROM certificates c JOIN users u ON u.id=c.user_id WHERE c.code=?').bind(code).first();
  if (!r) return json({ valid: false });
  return json({ valid: true, code: r.code, name: r.name, issuedAt: r.issued_at, course: 'Website & Funnel Strategist' });
}

// ---------- module certificates ----------
async function moduleCert(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const m = COURSE.modules.find(x => x.n === Number(b.module));
  if (!m) return err('Invalid module.');
  if (!m.lessons.length || m.lessons.some(l => !l.live)) return err('Hindi pa live lahat ng lessons sa module na ito.');
  await ensureTables(env);
  const ids = m.lessons.map(l => l.id), q = ids.map(() => '?').join(',');
  const [prog, quiz] = await Promise.all([
    env.DB.prepare(`SELECT lesson_id FROM progress WHERE user_id=? AND lesson_id IN (${q})`).bind(user.id, ...ids).all(),
    env.DB.prepare(`SELECT lesson_id FROM quiz_results WHERE user_id=? AND passed=1 AND lesson_id IN (${q})`).bind(user.id, ...ids).all()
  ]);
  const dn = new Set(prog.results.map(r => r.lesson_id)), ps = new Set(quiz.results.map(r => r.lesson_id));
  const left = m.lessons.filter(l => !dn.has(l.id) || (l.quiz && !ps.has(l.id)));
  if (left.length) return err(`May ${left.length} lesson pa na tatapusin o ipapasa bago makuha ang certificate.`);
  const code = moduleCode(m.n, user.id);
  await env.DB.prepare('INSERT OR IGNORE INTO module_certs(code,user_id,module) VALUES(?,?,?)').bind(code, user.id, m.n).run();
  const row = await env.DB.prepare('SELECT module, code, issued_at FROM module_certs WHERE user_id=? AND module=?').bind(user.id, m.n).first();
  return json({ ok: true, cert: row });
}

// ---------- portfolio ----------
const SLUG = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;
async function portfolioGet(env, user) {
  await ensureTables(env);
  const [p, inq] = await Promise.all([
    env.DB.prepare('SELECT slug, published, data, updated_at FROM portfolios WHERE user_id=?').bind(user.id).first(),
    env.DB.prepare('SELECT id, name, contact, service, message, at FROM inquiries WHERE user_id=? ORDER BY id DESC LIMIT 100').bind(user.id).all()
  ]);
  let data = {};
  if (p) try { data = JSON.parse(p.data || '{}'); } catch (e) {}
  return json({ portfolio: p ? { slug: p.slug, published: !!p.published, data, updatedAt: p.updated_at } : null, inquiries: inq.results });
}
async function portfolioSave(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || '').trim().toLowerCase();
  if (!SLUG.test(slug) || slug.includes('--')) return err('Ang link name ay 3 to 40 na letters, numbers o dash lang. Example: ana-reyes-va');
  await ensureTables(env);
  const taken = await env.DB.prepare('SELECT user_id FROM portfolios WHERE slug=? AND user_id<>?').bind(slug, user.id).first();
  if (taken) return err('May gumagamit na ng link name na ito. Try ng iba, like may dagdag na apelyido o "-va".', 409);
  const data = JSON.stringify(PF.clean(b.data));
  try {
    await env.DB.prepare(`INSERT INTO portfolios(user_id,slug,published,data,updated_at) VALUES(?,?,?,?,datetime('now'))
      ON CONFLICT(user_id) DO UPDATE SET slug=excluded.slug, published=excluded.published, data=excluded.data, updated_at=excluded.updated_at`)
      .bind(user.id, slug, b.published ? 1 : 0, data).run();
  } catch (e) { return err('May gumagamit na ng link name na ito. Try ng iba.', 409); }
  return json({ ok: true, slug, published: !!b.published });
}
async function inquiry(env, req) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return json({ ok: true }); // bot trap
  const slug = String(b.slug || '').toLowerCase();
  if (!SLUG.test(slug)) return err('Portfolio not found.', 404);
  await ensureTables(env);
  const p = await env.DB.prepare('SELECT user_id, published, data FROM portfolios WHERE slug=?').bind(slug).first();
  if (!p || !p.published) return err('Portfolio not found.', 404);
  let d = {};
  try { d = JSON.parse(p.data || '{}'); } catch (e) {}
  if (d.inquiry === false) return err('This portfolio does not take inquiries here.');
  const name = clip(b.name, 80), contact = clip(b.contact, 160), message = clip(b.message, 1500), service = clip(b.service, 80);
  if (name.length < 2 || contact.length < 5 || message.length < 5) return err('Please fill in your name, contact and message.');
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM inquiries WHERE user_id=? AND at > datetime('now','-1 day')").bind(p.user_id).first();
  if ((n?.n || 0) >= 40) return err('This inbox is full for today. Please try again tomorrow.', 429);
  await env.DB.prepare('INSERT INTO inquiries(user_id,name,contact,service,message) VALUES(?,?,?,?,?)').bind(p.user_id, name, contact, service, message).run();
  return json({ ok: true });
}
async function inquiryDelete(env, req, user) {
  const b = await req.json().catch(() => ({}));
  await ensureTables(env);
  await env.DB.prepare('DELETE FROM inquiries WHERE id=? AND user_id=?').bind(Number(b.id) || 0, user.id).run();
  return json({ ok: true });
}

// ---------- Bes ----------
async function bes(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const history = Array.isArray(b.messages) ? b.messages.slice(-8) : [];
  const last = history.length ? clip(history[history.length - 1].content, 800) : '';
  if (!last) return err('Walang message.');
  const limit = Number(await setting(env, 'bes_daily_limit')) || 40;
  const used = await env.DB.prepare("SELECT COUNT(*) AS n FROM bes_messages WHERE user_id=? AND role='user' AND at > datetime('now','-1 day')").bind(user.id).first();
  await env.DB.prepare("INSERT INTO bes_messages(user_id,role,content) VALUES(?,'user',?)").bind(user.id, last).run();
  if ((used?.n || 0) >= limit) return json({ reply: 'Ang dami na nating napag-usapan today, bes! Pahinga muna tayo, bukas ulit. Kung urgent, i-post mo sa community.', fallback: true });

  const first = (user.name || '').split(' ')[0] || 'bes';
  const msgs = [
    { role: 'system', content: BES_SYSTEM + `\n\nStudent na kausap mo: ${first}. Work: ${user.role || 'hindi pa sinabi'}. Goal: ${user.goal || 'hindi pa sinabi'}.` },
    ...history.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: clip(m.content, 800) }))
  ];
  let text = '', out = null;
  try {
    out = await env.AI.run('@cf/google/gemma-4-26b-a4b-it', { messages: msgs, max_tokens: 600, temperature: 0.6, chat_template_kwargs: { enable_thinking: false } });
    text = out?.response ?? out?.choices?.[0]?.message?.content ?? out?.result?.response ?? '';
    if (typeof text !== 'string') text = String(text || '');
  } catch (e) {
    return json({ reply: null, fallback: true, why: String(e && e.message || e).slice(0, 200), hasAI: !!env.AI });
  }
  text = text.trim();
  // Wish capture: the model tags things students want that the Academy doesn't have yet.
  const wishes = [...text.matchAll(/\[\[WISH:\s*([^\]]+)\]\]/gi)].map(m => clip(m[1], 300));
  text = text.replace(/\[\[WISH:[^\]]*\]\]/gi, '').trim();
  const stmts = [env.DB.prepare("INSERT INTO bes_messages(user_id,role,content) VALUES(?,'assistant',?)").bind(user.id, clip(text, 3000))];
  for (const w of wishes) stmts.push(env.DB.prepare("INSERT INTO bes_wishes(user_id,wish,source) VALUES(?,?,?)").bind(user.id, w, last));
  await env.DB.batch(stmts);
  if (!text) return json({ reply: null, fallback: true, why: 'empty', raw: JSON.stringify(out).slice(0, 300) });
  return json({ reply: text });
}

// ---------- Expert Prompt Studio (Toolkit) ----------
// Uses the same Workers AI model as Bes, with its own daily limit per student (settings key studio_daily_limit, default 15).
const STUDIO_AI = '@cf/google/gemma-4-26b-a4b-it';
const STUDIO_BASE = 'You help students of Pahina Academy (Filipino VAs, social media managers and freelancers) write expert prompts for AI tools like ChatGPT, Claude and Gemini. Only do prompt work for the brief or prompt given. Never invent prices, results, testimonials or credentials; use [placeholders] for missing facts.\n\n';
async function studioLeft(env, user) {
  await ensureTables(env);
  const limit = Number(await setting(env, 'studio_daily_limit')) || 15;
  const used = await env.DB.prepare("SELECT COUNT(*) AS n FROM studio_uses WHERE user_id=? AND at > datetime('now','-1 day')").bind(user.id).first();
  return { limit, left: Math.max(0, limit - (used?.n || 0)) };
}
async function studio(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const kind = ['build', 'gaps', 'audit'].includes(b.kind) ? b.kind : '';
  const prompt = clip(b.prompt, 9000), system = clip(b.system, 4000);
  if (!kind || !prompt) return err('Walang laman.');
  const { limit, left } = await studioLeft(env, user);
  if (left <= 0) return json({ text: null, limit: true, left: 0 });
  if (!env.AI) return json({ text: null, busy: true, left });
  let text = '';
  try {
    const out = await env.AI.run(STUDIO_AI, {
      messages: [{ role: 'system', content: STUDIO_BASE + system }, { role: 'user', content: prompt }],
      max_tokens: kind === 'gaps' ? 600 : 2400, temperature: kind === 'gaps' ? 0.4 : 0.6, chat_template_kwargs: { enable_thinking: false }
    });
    text = out?.response ?? out?.choices?.[0]?.message?.content ?? out?.result?.response ?? '';
    if (typeof text !== 'string') text = JSON.stringify(text);
  } catch (e) {
    return json({ text: null, busy: true, left });
  }
  text = text.trim();
  if (!text) return json({ text: null, busy: true, left });
  await env.DB.prepare('INSERT INTO studio_uses(user_id,kind) VALUES(?,?)').bind(user.id, kind).run();
  return json({ text, left: left - 1, limit });
}

async function wish(env, req, user) {
  const b = await req.json().catch(() => ({}));
  const w = clip(b.wish, 300);
  if (!w) return err('Walang laman.');
  await env.DB.prepare("INSERT INTO bes_wishes(user_id,wish,source) VALUES(?,?,'form')").bind(user.id, w).run();
  return json({ ok: true });
}

// ---------- admin ----------
async function adminOverview(env) {
  const [students, wishes, questions, subs, quizzes, settings] = await Promise.all([
    env.DB.prepare(`SELECT u.id,u.name,u.email,u.role,u.goal,u.market,u.created_at,u.last_seen,
      (SELECT COUNT(*) FROM progress p WHERE p.user_id=u.id) AS lessons,
      (SELECT COUNT(*) FROM quiz_results q WHERE q.user_id=u.id AND q.passed=1) AS quizzes_passed,
      (SELECT code FROM certificates c WHERE c.user_id=u.id) AS cert
      FROM users u ORDER BY u.id DESC LIMIT 500`).all(),
    env.DB.prepare('SELECT w.id,w.wish,w.source,w.at,u.name FROM bes_wishes w LEFT JOIN users u ON u.id=w.user_id ORDER BY w.id DESC LIMIT 300').all(),
    env.DB.prepare("SELECT m.content,m.at,u.name FROM bes_messages m LEFT JOIN users u ON u.id=m.user_id WHERE m.role='user' ORDER BY m.id DESC LIMIT 300").all(),
    env.DB.prepare('SELECT s.*,u.name,u.email FROM submissions s JOIN users u ON u.id=s.user_id ORDER BY s.id DESC LIMIT 300').all(),
    env.DB.prepare('SELECT q.lesson_id,q.score,q.total,q.passed,q.attempts,q.written,q.at,u.name FROM quiz_results q JOIN users u ON u.id=q.user_id ORDER BY q.at DESC LIMIT 300').all(),
    env.DB.prepare("SELECT key,value FROM settings WHERE key IN ('community_link','announcements','bes_daily_limit')").all()
  ]);
  return json({ students: students.results, wishes: wishes.results, questions: questions.results, submissions: subs.results, quizzes: quizzes.results, settings: Object.fromEntries(settings.results.map(r => [r.key, r.value])) });
}

async function adminReview(env, req) {
  const b = await req.json().catch(() => ({}));
  const s = await env.DB.prepare('SELECT * FROM submissions WHERE id=?').bind(Number(b.id)).first();
  if (!s) return err('Hindi makita ang submission.', 404);
  const status = b.status === 'approved' ? 'approved' : 'needs_work';
  const stmts = [env.DB.prepare('UPDATE submissions SET status=?, feedback=? WHERE id=?').bind(status, clip(b.feedback, 2000), s.id)];
  let code = null;
  if (status === 'approved' && s.kind === 'final') {
    code = studentNo(s.user_id);
    stmts.push(env.DB.prepare('INSERT OR IGNORE INTO certificates(code,user_id) VALUES(?,?)').bind(code, s.user_id));
  }
  await env.DB.batch(stmts);
  return json({ ok: true, certificate: code });
}

async function adminSettings(env, req) {
  const b = await req.json().catch(() => ({}));
  const stmts = [];
  if ('community_link' in b) {
    const v = clip(b.community_link, 300);
    if (v && !/^https:\/\//.test(v)) return err('Dapat nagsisimula sa https:// ang link.');
    stmts.push(env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('community_link',?)").bind(v));
  }
  if ('announcements' in b && Array.isArray(b.announcements)) {
    const a = b.announcements.slice(0, 10).map(x => ({ date: clip(x.date, 20), title: clip(x.title, 120), body: clip(x.body, 600) })).filter(x => x.title);
    stmts.push(env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('announcements',?)").bind(JSON.stringify(a)));
  }
  if (stmts.length) await env.DB.batch(stmts);
  return json({ ok: true });
}

// ---------- router ----------
export async function onRequest({ request, env, params }) {
  const url = new URL(request.url);
  const path = '/' + (params.path || []).join('/');
  const m = request.method;
  try {
    if (path === '/demo/share') { // called by Pahina Builder (another site), auth = Student Demo key in the body
      const cors = corsFor(request);
      if (m === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (m !== 'POST') return err('Not found.', 404);
      const r = await demoShare(env, request, url.origin);
      return json(r.body, r.status, cors);
    }
    if (m === 'POST') {
      const origin = request.headers.get('origin');
      if (origin && origin !== url.origin) return err('Bad origin.', 403);
    }
    if (path === '/pro/issue' && m === 'POST') return proIssue(env, request); // server-to-server from the shop (secret header)
    if (path === '/config' && m === 'GET') return config(env);
    if (path === '/auth/google' && m === 'POST') return googleLogin(env, request);
    if (path === '/logout' && m === 'POST') return logout(env, request);
    if (path === '/verify' && m === 'GET') return verify(env, url);
    if (path === '/inquiry' && m === 'POST') return inquiry(env, request);

    const user = await currentUser(env, request);
    if (path.startsWith('/pro/print/') && m === 'GET') return proPrint(env, user, await isAdmin(env, user), path.slice(11));
    if (!user) return err('Mag-sign in muna.', 401);
    if (path.startsWith('/pro/')) {
      const admin = await isAdmin(env, user);
      if (path === '/pro/catalog' && m === 'GET') return proCatalog(env, user, admin);
      if (path.startsWith('/pro/lesson/') && m === 'GET') return proLesson(env, user, admin, path.slice(12));
      if (path === '/pro/ideas' && m === 'GET') return proIdeas(env, user, admin);
      if (path === '/pro/communities' && m === 'GET') return proCommunities(env, user, admin);
      if (path.startsWith('/pro/file/') && m === 'GET') return proFile(env, user, admin, path.slice(10));
      if (path === '/pro/progress' && m === 'POST') return proProgress(env, request, user, admin);
      if (path === '/pro/redeem' && m === 'POST') return proRedeem(env, request, user);
      return err('Not found.', 404);
    }
    if (path === '/guide-media' && m === 'GET') return guideMedia(env);
    if (path === '/me' && m === 'GET') return me(env, user);
    if (path === '/profile' && m === 'POST') return profile(env, request, user);
    if (path === '/progress' && m === 'POST') return progress(env, request, user);
    if (path === '/quiz' && m === 'POST') return quiz(env, request, user);
    if (path === '/submit' && m === 'POST') return submit(env, request, user);
    if (path === '/bes' && m === 'POST') return bes(env, request, user);
    if (path === '/wish' && m === 'POST') return wish(env, request, user);
    if (path === '/studio' && m === 'GET') return json(await studioLeft(env, user));
    if (path === '/studio' && m === 'POST') return studio(env, request, user);
    if (path === '/module-cert' && m === 'POST') return moduleCert(env, request, user);
    if (path === '/portfolio' && m === 'GET') return portfolioGet(env, user);
    if (path === '/portfolio' && m === 'POST') return portfolioSave(env, request, user);
    if (path === '/pahina-access' && m === 'GET') return json(await accessGet(env, user, url.origin));
    if (path === '/pahina-access' && m === 'POST') {
      if (!user.enrolled) return err('Mag-enroll muna.', 403);
      try { return json(await accessCreate(env, user, url.origin)); } catch (e) { return err(e.message, e.status || 500); }
    }
    if (path === '/inquiry/delete' && m === 'POST') return inquiryDelete(env, request, user);

    if (path.startsWith('/admin/')) {
      if (!(await isAdmin(env, user))) return err('Admin lang.', 403);
      if (path === '/admin/overview' && m === 'GET') return adminOverview(env);
      if (path === '/admin/review' && m === 'POST') return adminReview(env, request);
      if (path === '/admin/settings' && m === 'POST') return adminSettings(env, request);
      if (path === '/admin/pro' && m === 'GET') return adminPro(env);
      if (path === '/admin/pro/grant' && m === 'POST') return adminProGrant(env, request, user);
      if (path === '/admin/pro/codes' && m === 'POST') return adminProCodes(env, request);
      if (path === '/admin/pro/settings' && m === 'POST') return adminProSettings(env, request);
      if (path === '/admin/media' && m === 'POST') return adminMedia(env, request);
    }
    return err('Not found.', 404);
  } catch (e) {
    return err('May error sa server. Try ulit after a bit.', 500);
  }
}
