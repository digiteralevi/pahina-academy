CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, google_sub TEXT UNIQUE NOT NULL, email TEXT NOT NULL, name TEXT NOT NULL, role TEXT DEFAULT '', goal TEXT DEFAULT '', market TEXT DEFAULT '', photo TEXT, theme TEXT DEFAULT 'dark', acc TEXT DEFAULT 'violet', enrolled INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')), last_seen TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS progress(user_id INTEGER NOT NULL, lesson_id TEXT NOT NULL, done_at TEXT DEFAULT (datetime('now')), PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS quiz_results(user_id INTEGER NOT NULL, lesson_id TEXT NOT NULL, score INTEGER, total INTEGER, written TEXT, passed INTEGER, attempts INTEGER DEFAULT 1, at TEXT DEFAULT (datetime('now')), PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS submissions(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT NOT NULL, link TEXT, notes TEXT, status TEXT DEFAULT 'pending', feedback TEXT, at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS certificates(code TEXT PRIMARY KEY, user_id INTEGER UNIQUE NOT NULL, issued_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS bes_messages(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, role TEXT, content TEXT, at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS bes_wishes(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, wish TEXT, source TEXT, at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS admins(email TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT);
CREATE INDEX IF NOT EXISTS idx_bes_user ON bes_messages(user_id, at);
CREATE TABLE IF NOT EXISTS module_certs(code TEXT PRIMARY KEY, user_id INTEGER NOT NULL, module INTEGER NOT NULL, issued_at TEXT DEFAULT (datetime('now')), UNIQUE(user_id, module));
CREATE TABLE IF NOT EXISTS portfolios(user_id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, published INTEGER DEFAULT 0, data TEXT NOT NULL, updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS inquiries(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT, contact TEXT, service TEXT, message TEXT, at TEXT DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_inq_user ON inquiries(user_id, at);
CREATE TABLE IF NOT EXISTS studio_uses(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, kind TEXT, at TEXT DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_studio_user ON studio_uses(user_id, at);

-- Student Demo Mode (lib/demo.js; also created on first use)
CREATE TABLE IF NOT EXISTS pahina_keys(user_id INTEGER PRIMARY KEY, key TEXT UNIQUE NOT NULL, created_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS demo_sites(id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, user_id INTEGER, name TEXT, parts INTEGER NOT NULL, size INTEGER, shares INTEGER DEFAULT 0, updated_at TEXT DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS demo_parts(id TEXT NOT NULL, n INTEGER NOT NULL, body TEXT NOT NULL, PRIMARY KEY(id, n));
