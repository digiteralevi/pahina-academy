// Tables added Dec 2026 (module certificates, portfolio builder, Expert Prompt Studio uses). Created on first use, also listed in schema.sql.
let ready = null;
export function ensureTables(env) {
  if (!ready) {
    ready = env.DB.batch([
      env.DB.prepare('CREATE TABLE IF NOT EXISTS module_certs(code TEXT PRIMARY KEY, user_id INTEGER NOT NULL, module INTEGER NOT NULL, issued_at TEXT DEFAULT (datetime(\'now\')), UNIQUE(user_id, module))'),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS portfolios(user_id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, published INTEGER DEFAULT 0, data TEXT NOT NULL, updated_at TEXT DEFAULT (datetime(\'now\')))'),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS inquiries(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT, contact TEXT, service TEXT, message TEXT, at TEXT DEFAULT (datetime(\'now\')))'),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_inq_user ON inquiries(user_id, at)'),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS studio_uses(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT, at TEXT DEFAULT (datetime(\'now\')))'),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_studio_user ON studio_uses(user_id, at)')
    ]).catch(e => { ready = null; throw e; });
  }
  return ready;
}
export const moduleCode = (n, userId) => `PCSA-M${n}-` + String(userId).padStart(5, '0');
export const courseCode = userId => 'PCSA-2026-' + String(userId).padStart(5, '0');

// Certificates a student has, for the portfolio "Verified training" section.
export async function certsFor(env, userId, course) {
  const [mods, full] = await Promise.all([
    env.DB.prepare('SELECT code, module, issued_at FROM module_certs WHERE user_id=? ORDER BY module').bind(userId).all(),
    env.DB.prepare('SELECT code, issued_at FROM certificates WHERE user_id=?').bind(userId).first()
  ]);
  const out = [];
  if (full) out.push({ code: full.code, label: course.title + ' (full course)' });
  for (const r of mods.results) {
    const m = course.modules.find(x => x.n === r.module);
    out.push({ code: r.code, label: `Module ${r.module}: ${m ? m.t : ''}` });
  }
  return out;
}
