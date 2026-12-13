(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C = window.COURSE;

// ---------- state ----------
let CFG = { googleClientId: '', communityLink: '', announcements: [] };
let U = null;              // user
let done = new Set();      // lesson ids completed
let quizzes = {};          // lesson_id -> result
let cert = null, subs = [];

const allLessons = C.modules.flatMap(m => m.lessons.map(l => ({ ...l, mod: m })));
const live = allLessons.filter(l => l.live);
const byId = Object.fromEntries(allLessons.map(l => [l.id, l]));
const totalPlanned = C.modules.reduce((a, m) => a + Math.max(m.lessons.length, 1), 0);

// ---------- api ----------
async function api(path, body) {
  const r = await fetch('/api' + path, body === undefined ? { credentials: 'same-origin' } : {
    method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(data.error || 'May error. Try ulit.'); e.status = r.status; throw e; }
  return data;
}
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3200); }

// ---------- look ----------
const accs = [['violet', '#8b5cf6', '#ec4899'], ['gold', '#c9a35b', '#e8d3a2'], ['blue', '#3b82f6', '#8b5cf6'], ['teal', '#14b8a6', '#3b82f6'], ['sunset', '#f97316', '#ec4899'], ['lime', '#22c55e', '#14b8a6']];
const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
let look = { theme: root.dataset.theme || 'dark', acc: root.dataset.acc || 'violet' };
function applyLook() {
  root.dataset.theme = look.theme; root.dataset.acc = look.acc;
  try { localStorage.setItem('pa-look', JSON.stringify(look)); } catch (e) {}
  $('#themeBtn').innerHTML = look.theme === 'dark' ? sun : moon;
  $('#sw').innerHTML = accs.map(([k, a, b]) => `<button data-acc="${k}" class="${look.acc === k ? 'on' : ''}" style="background:linear-gradient(120deg,${a},${b})" aria-label="${k}"></button>`).join('');
  $$('#seg button').forEach(b => b.classList.toggle('on', b.dataset.t === look.theme));
}
function setLook(p) { look = { ...look, ...p }; applyLook(); if (U) api('/profile', p).catch(() => {}); }
$('#themeBtn').addEventListener('click', () => setLook({ theme: look.theme === 'dark' ? 'light' : 'dark' }));
$('#sw').addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (b) setLook({ acc: b.dataset.acc }); });
$('#seg').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) setLook({ theme: b.dataset.t }); });

// ---------- nav ----------
const icons = { toolkit: '<path d="M3 7h18v13H3zM8 7V4h8v3M3 12h18"/>', home: '<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>', learn: '<path d="M4 19V6a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM8 8h6"/>', grades: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', cert: '<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/>' };
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[k]}</svg>`;
$('#tabs').innerHTML = [['home', 'Home'], ['learn', 'Learn'], ['toolkit', 'Toolkit'], ['grades', 'Grades'], ['me', 'Profile']].map(([k, l]) => `<button data-go="${k}">${ico(k)}${l}</button>`).join('');
$('#nav').innerHTML = [['home', 'Home'], ['learn', 'Learn'], ['toolkit', 'Toolkit'], ['grades', 'Grades'], ['cert', 'Certificate'], ['me', 'Profile']].map(([k, l]) => `<button data-go="${k}">${l}</button>`).join('');

const VIEWS = ['login', 'enroll', 'home', 'learn', 'lesson', 'quiz', 'grades', 'cert', 'toolkit', 'me'];
function go(v) { if (location.hash !== '#' + v) location.hash = v; else show(); }
function show() {
  let [v, arg] = location.hash.slice(1).split('/');
  if (!U) v = 'login';
  else if (!U.enrolled) v = 'enroll';
  else if (!VIEWS.includes(v) || v === 'login') v = 'home';
  if ((v === 'lesson' || v === 'quiz') && !(byId[arg] && byId[arg].live)) v = 'learn';
  if (v === 'lesson') renderLesson(arg);
  if (v === 'quiz') renderQuiz(arg);
  $$('.view').forEach(el => el.classList.toggle('on', el.id === 'v-' + v));
  const tab = v === 'lesson' || v === 'quiz' ? 'learn' : v === 'enroll' ? 'me' : v;
  $$('#nav [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === tab));
  $$('#tabs [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === (v === 'cert' ? 'grades' : tab)));
  if (v === 'enroll' && U) { $('#fName').value = U.name || ''; $('#fRole').value = U.role || 'Virtual Assistant'; $('#fGoal').value = U.goal || 'Makuha ang first website client ko'; $('#fMarket').value = U.market || 'Local PH small businesses'; }
  $('#fab').style.display = !U || !U.enrolled || v === 'enroll' ? 'none' : '';
  window.scrollTo(0, 0);
}
document.addEventListener('click', async e => { const b = e.target.closest('.pbox .copy'); if (!b) return; const t = b.parentElement.querySelector('pre').innerText; try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; b.classList.add('ok'); setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1800); } catch (err) { toast('Hindi ma-copy. I-long press at i-copy na lang.'); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && !b.disabled) { e.preventDefault(); go(b.dataset.go); } });
addEventListener('hashchange', show);

// ---------- helpers ----------
const initials = n => (n || 'S').split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const face = () => U && U.photo ? `<img src="${esc(U.photo)}" alt="">` : esc(initials(U && U.name));
const fileInput = '<input type="file" accept="image/*" class="pf" style="position:absolute;width:1px;height:1px;opacity:0">';
const nextLesson = () => live.find(l => !done.has(l.id)) || null;
const quizPassed = id => quizzes[id] && quizzes[id].passed;
const lessonDone = l => done.has(l.id) && (!l.quiz || quizPassed(l.id));
const bars = '<span class="bars" aria-hidden="true">' + '<i></i>'.repeat(14) + '</span>';

function renderId() {
  const card = `<div class="idcard" aria-label="Student ID"><div class="hd"><div class="logo" style="font-size:14px"><div class="mark" style="width:30px;height:30px;font-size:14px;border-radius:9px">P</div>Pahina Academy</div><div class="chip"></div></div>
  <div class="bd"><label class="photo" style="cursor:pointer" aria-label="Add photo">${face()}${fileInput}</label>
  <dl><div><dt>Student</dt><dd class="nm2">${esc(U.name)}</dd></div><div><dt>Course</dt><dd>Website &amp; Funnel Strategist</dd></div><div style="display:flex;gap:18px;flex-wrap:wrap"><div><dt>Student no.</dt><dd>${esc(U.studentNo)}</dd></div><div><dt>Batch</dt><dd>1 • Dec 2026</dd></div></div></dl></div>
  <div class="ft"><span>${esc(U.role || 'Student')}</span>${bars}</div></div>`;
  $$('.idslot').forEach(x => x.innerHTML = card);
  $$('.av').forEach(a => { a.innerHTML = face() + (a.classList.contains('lg') ? '<span class="cam"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span>' + fileInput : ''); });
  $('#rmPhoto').hidden = !U.photo;
}

const brief = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7h18v13H3zM8 7V4h8v3"/></svg>';
function modState(m) {
  const lv = m.lessons.filter(l => l.live);
  if (!lv.length) return 'soon';
  if (lv.every(lessonDone) && lv.length === m.lessons.length) return 'done';
  return lv.some(l => done.has(l.id)) || nextLesson()?.mod === m ? 'now' : 'open';
}
function lessonList(m, limit) {
  if (!m.lessons.length) return '';
  const nx = nextLesson();
  const items = m.lessons.map((l, i) => {
    const d = lessonDone(l), c = !d && nx && nx.id === l.id;
    const right = !l.live ? 'Coming soon' : l.quiz && done.has(l.id) && !quizPassed(l.id) ? 'Quiz pending' : `${l.min} min`;
    return `<li class="${d ? 'd' : c ? 'c' : ''}"><button ${l.live ? `data-go="lesson/${l.id}"` : 'disabled'}><span class="ic">${d ? '✓' : ''}</span>${i + 1}. ${esc(l.t)}<span class="t">${right}</span></button></li>`;
  });
  const lim = limit && items.length > limit;
  return `<ul class="lessons">${(lim ? items.slice(0, limit) : items).join('')}</ul>${lim ? `<button class="more" data-go="learn">+ ${items.length - limit} pang lessons</button>` : ''}`;
}
function pathHtml(list, full) {
  return list.map(m => {
    const st = modState(m);
    const tag = st === 'done' ? '<span class="tag ok">Done</span>' : st === 'now' ? '<span class="tag">In progress</span>' : st === 'open' ? '<span class="tag">Open</span>' : '<span class="tag l">Coming soon</span>';
    return `<li class="${st === 'now' ? 'now' : st === 'done' ? 'done' : ''}"><div class="dot">${st === 'done' ? '✓' : 'M' + m.n}</div><div class="mod"><header><h3>${esc(m.t)}</h3>${tag}</header><p>${esc(m.when)} • ${esc(m.d)}</p>${lessonList(m, full ? 0 : 4)}<div class="steps2"><span>Challenge: <b>${esc(m.ch)}</b></span>${m.pf ? `<span class="pfp">${brief}Portfolio: <b>${esc(m.pf)}</b></span>` : ''}</div></div></li>`;
  }).join('');
}

const badgeList = [
  ['Enrolled', '<path d="M12 3l9 4-9 4-9-4zM7 9v5c0 2 2.5 3 5 3s5-1 5-3V9"/>', () => true],
  ['First lesson', '<path d="M5 12l5 5 9-10"/>', () => done.size > 0],
  ['Calm Under Pressure', '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/>', () => quizPassed('m1l2')],
  ['Roadmap Ready', '<path d="M3 12h4l3-8 4 16 3-8h4"/>', () => quizPassed('m8l7')],
];

function render() {
  if (!U) return;
  renderId();
  const first = (U.name || '').split(' ')[0] || 'Student';
  $('#hi').textContent = `Hi, ${first}!`;
  $('#goalLine').textContent = U.goal ? `Goal mo: ${U.goal}` : '';
  $('#today').textContent = new Date().toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric' });
  $('#meEmail').textContent = U.email; $('#meRole').textContent = U.role || '—'; $('#meGoal').textContent = U.goal || '—'; $('#meMarket').textContent = U.market || '—';
  $('#adminCard').hidden = !U.admin;

  // next card
  const nx = nextLesson();
  const nd = live.filter(l => done.has(l.id)).length;
  if (nx) {
    $('#nextCard').innerHTML = `<span class="tag">${nd ? 'Continue where you left off' : 'Start here'}</span><h3>${esc(nx.t)}</h3><p style="margin:0;opacity:.9">Module ${nx.mod.n} • ${esc(nx.mod.t)} • ${nx.min} mins</p><div class="pbar"><i style="width:${Math.round(nd / live.length * 100)}%"></i></div><button class="btn w" data-go="lesson/${nx.id}">${nd ? 'Ituloy ang lesson' : 'Simulan ang Lesson 1'}</button>`;
  } else {
    $('#nextCard').innerHTML = `<span class="tag">Nice one!</span><h3>Tapos mo na lahat ng live lessons</h3><p style="margin:0;opacity:.9">May bagong lessons every week. Habang naghihintay, gawin ang 30-day First Client plan.</p><div class="pbar"><i style="width:100%"></i></div><button class="btn w" data-go="toolkit">Open Toolkit</button>`;
  }
  const qp = Object.values(quizzes).filter(q => q.passed).length;
  const lastQ = Object.values(quizzes).sort((a, b) => (a.at < b.at ? 1 : -1))[0];
  $('#stats').innerHTML = `<div><b>${nd}/${live.length}</b><span>live lessons done</span></div><div><b>${lastQ ? lastQ.score + '/' + lastQ.total : '—'}</b><span>latest quiz</span></div><div><b>${qp}</b><span>quizzes passed</span></div>`;
  const p = live.length ? Math.round(nd / live.length * 100) : 0, r = 50, Cc = 2 * Math.PI * r;
  $('#ring').innerHTML = `<defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="var(--a1)"/><stop offset="1" stop-color="var(--a2)"/></linearGradient></defs><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="url(#rg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${Cc * p / 100} ${Cc}" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle" font-weight="800" font-size="20" fill="var(--ink)">${nd}/${live.length}</text>`;
  $('#pct').textContent = p + '%';
  $('#pctNote').textContent = nx ? `Next: ${nx.t}` : 'Abangan ang bagong lessons this week!';
  $('#badges').innerHTML = badgeList.map(([l, svg, f]) => `<div class="badge ${f() ? 'on' : ''}"><div class="b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></div>${l}</div>`).join('');

  $('#commCard').innerHTML = CFG.communityLink
    ? `<h3>Batch 1 Community</h3><p style="font-size:15px;margin:6px 0 12px" class="mute">Wins, tanong, at feedback sa projects mo. Be kind, walang bashing: may rules at may moderator.</p><a class="btn" href="${esc(CFG.communityLink)}" target="_blank" rel="noopener">Join the community</a>`
    : `<h3>Batch 1 Community</h3><p style="font-size:15px;margin:6px 0 0" class="mute">Ilalabas namin dito ang link soon. Habang wala pa, si Bes muna ang kasama mo, tap lang ang "Ask Bes."</p>`;
  const ann = CFG.announcements && CFG.announcements.length ? CFG.announcements : [{ date: 'Dec 11', title: 'Welcome, Batch 1!', body: 'Unahin ang Module 1. Mindset muna bago tools, promise sulit. Tapos diretso sa First Client Roadmap.' }];
  $('#annCard').innerHTML = '<h3>Announcements</h3>' + ann.map(a => `<article><time>${esc(a.date)}</time><p style="margin:2px 0 0"><b>${esc(a.title)}</b> ${esc(a.body)}</p></article>`).join('');

  $('#miniPath').innerHTML = pathHtml(C.modules.filter(m => m.lessons.some(l => l.live)).slice(0, 2), false);
  $('#fullPath').innerHTML = pathHtml(C.modules, true) + `<li><div class="dot">★</div><div class="mod"><header><h3>Final Challenge at Graduation</h3><span class="tag l">Locked</span></header><p>I-submit ang portfolio mo ng 6 projects. Pag approved, makukuha mo ang certificate.</p></div></li>`;

  $('#gBody').innerHTML = C.modules.map(m => {
    const lv = m.lessons.filter(l => l.live), dn = lv.filter(l => done.has(l.id)).length;
    const qz = m.lessons.filter(l => l.quiz), qd = qz.filter(l => quizPassed(l.id)).length;
    const st = modState(m);
    const tag = st === 'done' ? '<span class="tag ok">Done</span>' : st === 'soon' ? '<span class="tag l">Coming soon</span>' : dn ? '<span class="tag">In progress</span>' : '<span class="tag">Open</span>';
    return `<tr><td data-l="Module"><b>M${m.n}</b> ${esc(m.t)}</td><td data-l="Lessons" class="n">${dn} / ${m.lessons.length || '—'}</td><td data-l="Quizzes passed" class="n">${qz.length ? qd + ' / ' + qz.length : '—'}</td><td data-l="Status">${tag}</td></tr>`;
  }).join('');

  const allLive = allLessons.length === live.length && C.modules.every(m => m.lessons.length);
  const allDone = allLive && live.every(lessonDone);
  const finalSub = subs.find(s => s.kind === 'final');
  let fin = `<h3>Final Challenge</h3><p style="font-size:15px">Pagdating ng dulo, may portfolio ka na ng 6 na totoong projects: prospect research, website audit, demo website, funnel map, service package, at outreach + proposal set. Ito ang ipapasa mo para sa certificate, at ito rin ang ipapakita mo sa clients.</p>`;
  if (finalSub) fin += `<p><span class="tag ${finalSub.status === 'approved' ? 'ok' : finalSub.status === 'pending' ? '' : 'l'}">${finalSub.status === 'approved' ? 'Approved' : finalSub.status === 'pending' ? 'Under review' : 'Needs work'}</span></p>${finalSub.feedback ? `<p style="font-size:15px"><b>Feedback ni levi:</b> ${esc(finalSub.feedback)}</p>` : ''}`;
  if (allDone && (!finalSub || finalSub.status === 'needs_work')) fin += `<form id="finalForm" style="display:grid;gap:10px;margin-top:8px"><label>Link ng portfolio mo (Google Drive folder o website)<input id="finalLink" placeholder="https://"></label><label>Notes para kay levi (optional)<textarea id="finalNotes" rows="3"></textarea></label><button class="btn" type="submit">I-submit ang Final Challenge</button></form>`;
  else if (!finalSub) fin += `<p class="mute" style="font-size:14px;margin-bottom:0">Bubukas ang submission pag live na at tapos mo na ang lahat ng modules.</p>`;
  $('#finalCard').innerHTML = fin;

  // cert
  $('#certName').textContent = U.name;
  $('#certIntro').textContent = cert ? 'Congrats, graduate ka na! I-download, i-post, at ibigay ang verify link sa clients mo.' : 'Ganito ang itsura pag natapos mo lahat. Puwedeng i-download at i-post, may QR at verify link para ma-check ni client.';
  const code = cert ? cert.code : U.studentNo;
  const vurl = `${location.origin}/verify?code=${encodeURIComponent(code)}`;
  $('#certCode').textContent = code;
  $('#certUrl').textContent = location.host + '/verify';
  try { const q = qrcode(0, 'M'); q.addData(vurl); q.make(); $('#qr').innerHTML = q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); } catch (e) {}
  $('#certOvl').hidden = !!cert; $('#certBtns').hidden = !cert; $('#verifyLink').href = vurl;

  renderRes();
}

// ---------- lesson ----------
function ytId(v) { const m = String(v || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : /^[\w-]{11}$/.test(v || '') ? v : null; }
function renderLesson(id) {
  const l = byId[id], m = l.mod, idx = m.lessons.findIndex(x => x.id === l.id) + 1;
  const vid = ytId(l.video);
  const nxt = live[live.indexOf(l) + 1];
  const qp = quizPassed(l.id);
  $('#lessonWrap').innerHTML = `<div class="rbar"><i id="rbar"></i></div>
  <div class="grid2" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr);margin-top:14px">
   <article class="lsn">
    <div class="crumb">Module ${m.n} • ${esc(m.t)} • Lesson ${idx} of ${m.lessons.length}</div>
    <h1>${esc(l.t)}</h1>
    ${vid ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?rel=0" title="${esc(l.t)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : ''}
    <div class="key">${esc(l.key)}</div>
    ${l.body}
    ${(l.actions || []).map((a, i) => `<label class="check"><input type="checkbox" class="act" data-k="${l.id}-${i}">${esc(a)}</label>`).join('')}
    <div class="navrow"><button class="btn ghost" data-go="learn">← Learning path</button>
    ${l.quiz ? `<button class="btn" id="toQuiz">${qp ? 'Ulitin ang quiz' : 'Mark complete at mag-quiz'} →</button>` : `<button class="btn" id="markDone">${done.has(l.id) ? (nxt ? 'Next lesson' : 'Back to Home') : 'Mark complete'} →</button>`}</div>
   </article>
   <aside class="side">
    <div class="card"><h3>Sa lesson na 'to</h3><ol style="padding-left:20px;margin:10px 0 0;font-size:15px"><li>What is it?</li><li>Why does it matter?</li><li>How do you do it?</li><li>Real example</li><li>Your turn</li></ol></div>
    ${l.quiz ? `<div class="card"><h3>Situation quiz</h3><p style="font-size:15px;margin-bottom:0">${qp ? 'Pasado ka na dito. ✓' : '4 situations + 1 written. Pasado: 3 out of 4.'}</p></div>` : ''}
    <div class="card"><h3>May tanong?</h3><p style="font-size:15px;margin-bottom:0">Tap ang <b>Ask Bes</b> sa baba. Kung may hinahanap ka pang wala dito, sabihin mo lang kay Bes, makakarating kay levi.</p></div>
   </aside>
  </div>`;
  $$('.act').forEach(c => { c.checked = localStorage.getItem('pa-act-' + c.dataset.k) === '1'; c.addEventListener('change', () => localStorage.setItem('pa-act-' + c.dataset.k, c.checked ? '1' : '0')); });
  const tq = $('#toQuiz'); if (tq) tq.addEventListener('click', () => { markDone(l.id); go('quiz/' + l.id); });
  const md = $('#markDone'); if (md) md.addEventListener('click', async () => { await markDone(l.id); go(nxt ? 'lesson/' + nxt.id : 'home'); if (!nxt) toast('Nice! Tapos mo na lahat ng live lessons.'); });
}
async function markDone(id) {
  if (done.has(id)) return;
  done.add(id); render();
  try { await api('/progress', { lessonId: id }); } catch (e) { toast(e.message); }
}
addEventListener('scroll', () => { const b = $('#rbar'); if (!b || !$('#v-lesson').classList.contains('on')) return; const h = root; b.style.width = Math.min(100, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });

// ---------- quiz ----------
function renderQuiz(id) {
  const l = byId[id], Q = l.quiz.q, W = l.quiz.written, ans = {};
  const need = Math.ceil(Q.length * 0.75);
  $('#quizWrap').innerHTML = `<div class="crumb">Module ${l.mod.n} • ${esc(l.t)} • Situation Quiz</div>
  <h1>Ano ang gagawin mo?</h1>
  <p class="mute">${Q.length} na situations + 1 written. Para pumasa: ${need} out of ${Q.length} tama, at may sagot sa written. Makikita mo agad kung bakit tama o mali ang bawat sagot.</p>
  <div class="score"><b id="scoreTxt">0 / ${Q.length} tama</b><span class="tag l" id="passTag">${Q.length} pa ang sasagutin</span></div>
  <div id="qs">${Q.map((x, i) => `<div class="q card" id="q${i}"><h3>Situation ${i + 1}. ${esc(x.q)}</h3><div class="opts">${x.o.map((o, j) => `<button class="opt" data-q="${i}" data-o="${j}">${'ABCD'[j]}. ${esc(o)}</button>`).join('')}</div><div class="why" hidden></div></div>`).join('')}</div>
  <div class="q card"><h3>Written answer. ${esc(W.prompt)}</h3>
   <label for="wAns" style="margin-top:10px">Sagot mo<textarea id="wAns" rows="5"></textarea></label>
   <p style="font-size:15px;margin-top:12px"><b>Self-check</b> bago i-submit:</p>
   ${W.rubric.map(r => `<label class="check"><input type="checkbox" class="rub">${esc(r)}</label>`).join('')}
  </div>
  <div class="navrow"><button class="btn ghost" data-go="lesson/${l.id}">← Balik sa lesson</button><button class="btn" id="submitQ">I-submit ang quiz</button></div>`;
  const score = () => {
    const c = Object.entries(ans).filter(([i, j]) => Q[i].a === j).length, n = Object.keys(ans).length, t = $('#passTag');
    $('#scoreTxt').textContent = `${c} / ${Q.length} tama`;
    if (n < Q.length) { t.className = 'tag l'; t.textContent = `${Q.length - n} pa ang sasagutin`; }
    else if (c >= need) { t.className = 'tag ok'; t.textContent = 'Pasado!'; }
    else { t.className = 'tag'; t.textContent = 'Ulitin natin'; }
    return c;
  };
  $('#qs').addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const i = +b.dataset.q, j = +b.dataset.o; if (i in ans) return;
    ans[i] = j; const box = $('#q' + i);
    box.querySelectorAll('.opt').forEach((o, k) => { if (k === Q[i].a) o.classList.add('right'); else if (k === j) o.classList.add('wrong'); o.disabled = true; });
    const w = box.querySelector('.why'); w.hidden = false;
    w.innerHTML = (j === Q[i].a ? '' : `<b>Hindi 'yan.</b> ${esc(Q[i].w[j])}<br>`) + `<b>${'ABCD'[Q[i].a]}:</b> ${esc(Q[i].w[Q[i].a])}`;
    score();
  });
  $('#submitQ').addEventListener('click', async e => {
    const c = score(), n = Object.keys(ans).length, w = $('#wAns').value.trim(), rub = $$('.rub').filter(x => x.checked).length, t = $('#passTag');
    if (n < Q.length) { t.className = 'tag'; t.textContent = `Sagutin muna lahat ng ${Q.length}`; return; }
    if (w.length < 20) { t.className = 'tag'; t.textContent = 'Kulang pa ang written answer'; $('#wAns').focus(); return; }
    if (rub < W.rubric.length - 1) { t.className = 'tag'; t.textContent = 'I-check muna ang self-check'; return; }
    e.target.disabled = true;
    try {
      const r = await api('/quiz', { lessonId: l.id, score: c, total: Q.length, written: w });
      done.add(l.id);
      const prev = quizzes[l.id] || {};
      quizzes[l.id] = { lesson_id: l.id, score: Math.max(c, prev.score || 0), total: Q.length, passed: r.passed || prev.passed ? 1 : 0, at: new Date().toISOString() };
      render();
      if (r.passed) { toast('Pasado! Galing mo, bes.'); const nxt = live[live.indexOf(l) + 1]; go(nxt ? 'lesson/' + nxt.id : 'grades'); }
      else { toast(`${c}/${Q.length} lang. Basahin ang explanations, tapos try ulit!`); e.target.disabled = false; window.scrollTo(0, 0); renderQuiz(id); }
    } catch (err) { toast(err.message); e.target.disabled = false; }
  });
}

// ---------- toolkit ----------
const tIcon = { doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>', sheet: '<path d="M4 4h16v16H4zM4 10h16M4 15h16M10 4v16"/>', script: '<path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/>', tool: '<path d="M13 3 4 14h7l-1 7 9-11h-7z"/>' };
let fil = 'All';
function renderRes() {
  const cats = ['All', ...new Set(C.toolkit.map(r => r.c))];
  $('#fchips').innerHTML = cats.map(c => `<button class="${c === fil ? 'on' : ''}" data-f="${esc(c)}">${esc(c)}</button>`).join('');
  $('#res').innerHTML = C.toolkit.filter(r => fil === 'All' || r.c === fil).map(r => {
    const lk = !r.url, inApp = r.url && r.url.startsWith('#');
    const btn = lk ? '<span class="mute" style="font-size:13px">Ilalabas this week</span>' : inApp ? `<a class="btn sm ghost" href="${esc(r.url)}">Open</a>` : `<a class="btn sm" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.b || 'Copy to my Drive')}</a>`;
    return `<div class="ri ${lk ? 'lk' : ''}"><div class="ty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${tIcon[r.t] || tIcon.doc}</svg></div><h3>${esc(r.n)}</h3><p>${esc(r.d)}</p><div class="meta"><span class="tag l">${esc(r.f)}</span>${btn}</div></div>`;
  }).join('');
}
$('#fchips').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { fil = b.dataset.f; renderRes(); } });

// ---------- enroll + profile ----------
$('#enrollForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('#fName').value.trim();
  if (name.length < 2) { $('#fName').focus(); toast('Ilagay ang buong pangalan mo.'); return; }
  const p = { name, role: $('#fRole').value, goal: $('#fGoal').value, market: $('#fMarket').value, enrolled: true };
  const b = e.submitter || $('#enrollForm button'); b.disabled = true;
  try { await api('/profile', p); Object.assign(U, p); render(); go('home'); toast('Welcome sa Academy!'); }
  catch (err) { toast(err.message); } finally { b.disabled = false; }
});
$('#fName').addEventListener('input', e => { if (U) { U.name = e.target.value.trim() || U.name; renderId(); } });
$('#fRole').addEventListener('change', e => { if (U) { U.role = e.target.value; renderId(); } });
document.addEventListener('change', e => {
  const f = e.target.classList && e.target.classList.contains('pf') && e.target.files[0]; if (!f || !U) return;
  const url = URL.createObjectURL(f), img = new Image();
  img.onload = async () => {
    const z = 320, c = document.createElement('canvas'), m = Math.min(img.width, img.height); c.width = c.height = z;
    c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, z, z); URL.revokeObjectURL(url);
    const photo = c.toDataURL('image/jpeg', .82);
    try { await api('/profile', { photo }); U.photo = photo; renderId(); toast('Saved ang photo mo!'); } catch (err) { toast(err.message); }
  };
  img.onerror = () => toast('Hindi mabasa ang image. Try ibang photo.');
  img.src = url;
});
$('#rmPhoto').addEventListener('click', async () => { try { await api('/profile', { photo: null }); U.photo = null; renderId(); } catch (err) { toast(err.message); } });
$('#logout').addEventListener('click', async () => { await api('/logout', {}).catch(() => {}); location.hash = ''; location.reload(); });
$('#wishForm').addEventListener('submit', async e => {
  e.preventDefault(); const t = $('#wishText').value.trim(); if (!t) return;
  try { await api('/wish', { wish: t }); $('#wishText').value = ''; toast('Salamat! Makakarating kay levi.'); } catch (err) { toast(err.message); }
});
document.addEventListener('submit', async e => {
  if (e.target.id !== 'finalForm') return; e.preventDefault();
  try { await api('/submit', { kind: 'final', link: $('#finalLink').value.trim(), notes: $('#finalNotes').value }); toast('Submitted! Rereview-hin ni levi.'); await load(); }
  catch (err) { toast(err.message); }
});
$('#printCert').addEventListener('click', () => window.print());

// ---------- Bes ----------
const KB = [
  [/3.?tanong|reset/i, 'Easy lang \'yan, bes! 3 tanong lang:\n1. Ano ang totoong nangyari? (facts lang)\n2. Ano ang kontrolado ko?\n3. Ano ang next small step?'],
  [/galit|angry|reply|client/i, 'Gamitin mo ang "I got it!" message:\n• Nakita ko: "Nakita ko na po."\n• Ginagawa ko: "Chine-check ko na ang ___."\n• Babalikan kita: "Update ko po kayo within 15 mins."'],
  [/cert|graduate|diploma/i, 'Para makuha ang certificate:\n1. Tapusin ang 8 modules\n2. Pumasa sa lahat ng situation quiz (3/4 pataas)\n3. I-submit ang Final Challenge\nPag approved ni levi, lalabas sa Certificate tab, may QR verify pa.'],
  [/quiz|pasa|bagsak|fail/i, 'Okay lang bumagsak, puwedeng mag-retake kahit ilang beses. Basahin ang explanation sa bawat maling sagot, doon talaga ang learning.'],
  [/presyo|price|singil|magkano/i, 'Sample ranges lang (hindi guarantee): local small business mga PHP 5,000 to 10,000 per landing page. International clients naka-USD at mas mataas. Nasa Module 8 Lesson 6 ang details.'],
  [/template|proposal|contract|script|toolkit/i, 'Nasa Toolkit tab \'yan, bes! Proposal, agreement, outreach scripts at pricing calculator. Ilang links ay ilalabas this week.']
];
const chipsList = ['Ano ang makukuha ko sa Academy?', 'Ano ang outcome after ng certificate?', 'Paano mag-reply sa galit na client?', 'Magkano dapat ang singil ko?'];
let chatLog = [];
function addMsg(t, who) { const d = document.createElement('div'); d.className = 'm ' + who; d.textContent = t; $('#msgs').appendChild(d); $('#msgs').scrollTop = 1e6; return d; }
async function ask(q) {
  addMsg(q, 'me'); chatLog.push({ role: 'user', content: q });
  const d = addMsg('Bes is typing...', 'bot typing');
  let t = null;
  try { const r = await api('/bes', { messages: chatLog.slice(-8) }); t = r.reply; } catch (e) { if (e.status === 401) t = 'Mukhang na-sign out ka. I-refresh ang page at mag-sign in ulit.'; }
  if (!t) { const hit = KB.find(([r]) => r.test(q)); t = hit ? hit[1] : 'Medyo busy ako ngayon, bes. Try mo ulit after a few minutes. Kung may hinahanap ka sa Academy, puwede mo ring i-type sa Profile > "May hinahanap ka pa ba?"'; }
  d.className = 'm bot'; d.textContent = t; $('#msgs').scrollTop = 1e6;
  chatLog.push({ role: 'assistant', content: t });
}
let greeted = false;
function openChat() {
  $('#chat').classList.add('on'); $('#fab').hidden = true;
  if (!greeted) { greeted = true; const n = (U && U.name || '').split(' ')[0] || 'bes'; const g = `Hi ${n}! Ako si Bes, Academy buddy mo. Tanong ka lang about sa lessons, clients, o sa Academy mismo. Kung may hinahanap ka na wala pa dito, sabihin mo rin, ipapaabot ko kay levi.`; addMsg(g, 'bot'); chatLog.push({ role: 'assistant', content: g }); }
  setTimeout(() => $('#chatI').focus(), 50);
}
$('#chips').innerHTML = chipsList.map(c => `<button type="button">${esc(c)}</button>`).join('');
$('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('#fab').addEventListener('click', openChat);
$('#chatX').addEventListener('click', () => { $('#chat').classList.remove('on'); $('#fab').hidden = false; });
$('#chatF').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatI').value.trim(); if (!v) return; $('#chatI').value = ''; ask(v); });

// ---------- auth + boot ----------
function initGoogle() {
  if (!window.google || !google.accounts || !CFG.googleClientId || initGoogle.done) return;
  initGoogle.done = true;
  google.accounts.id.initialize({ client_id: CFG.googleClientId, callback: async ({ credential }) => {
    $('#loginMsg').textContent = 'Sine-sign in ka na...';
    try { await api('/auth/google', { credential }); await load(); } catch (e) { $('#loginMsg').textContent = e.message; }
  }, ux_mode: 'popup' });
  google.accounts.id.renderButton($('#gBtn'), { theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', width: 300 });
}
window.gsiReady = initGoogle;

async function load() {
  try {
    const d = await api('/me');
    U = d.user; done = new Set(d.progress.map(p => p.lesson_id));
    quizzes = Object.fromEntries(d.quizzes.map(q => [q.lesson_id, q]));
    cert = d.certificate; subs = d.submissions;
    look = { theme: U.theme || look.theme, acc: U.acc || look.acc }; applyLook();
    document.body.classList.remove('out');
    render();
  } catch (e) {
    U = null; document.body.classList.add('out');
    if (e.status !== 401) $('#loginMsg').textContent = 'Hindi maka-connect. Check ang internet mo at i-refresh.';
  }
  show();
}

(async () => {
  applyLook();
  try { CFG = await api('/config'); } catch (e) {}
  initGoogle();
  await load();
})();
})();
