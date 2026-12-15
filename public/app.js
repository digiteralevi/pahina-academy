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
let mcerts = [], pfMeta = null; // module certificates, portfolio {slug,published}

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
$('#nav').innerHTML = [['home', 'Home'], ['learn', 'Learn'], ['found', 'Foundation'], ['pro', 'Pro'], ['toolkit', 'Toolkit'], ['grades', 'Grades'], ['cert', 'Certificate'], ['me', 'Profile']].map(([k, l]) => `<button data-go="${k}">${l}</button>`).join('');

const VIEWS = ['login', 'enroll', 'home', 'learn', 'lesson', 'quiz', 'grades', 'cert', 'mcert', 'toolkit', 'portfolio', 'rates', 'niche', 'prompts', 'me', ...(window.Hub ? Hub.views : [])];
const HUBTAB = { found: 'found', flesson: 'found', guide: 'found', costs: 'found', pro: 'pro', plesson: 'pro', ideas: 'pro', comm: 'pro', redeem: 'pro' };
const TOOLV = ['portfolio', 'rates', 'niche', 'prompts'];
function go(v) { if (location.hash !== '#' + v) location.hash = v; else show(); }
function show() {
  let [v, arg] = location.hash.slice(1).split('/');
  if (!U) v = 'login';
  else if (!U.enrolled) v = 'enroll';
  else if (!VIEWS.includes(v) || v === 'login') v = 'home';
  if ((v === 'lesson' || v === 'quiz') && !(byId[arg] && byId[arg].live)) v = 'learn';
  if (v === 'lesson') renderLesson(arg);
  if (v === 'quiz') renderQuiz(arg);
  if (v === 'mcert' && !renderMcert(arg)) v = 'cert';
  if (v === 'portfolio') openPortfolio();
  if (v === 'rates') renderRates();
  if (v === 'niche') renderNiche();
  if (v === 'prompts' && window.PromptStudio) { PromptStudio.init({ api, toast, plang }); PromptStudio.open(arg); }
  if (window.Hub && Hub.views.includes(v)) { const r = Hub.show(v, arg); if (r) v = r; }
  if (v !== 'portfolio' && pfDirty && PF) toast('May hindi pa naka-save sa portfolio mo. Balikan at i-Save.');
  $$('.view').forEach(el => el.classList.toggle('on', el.id === 'v-' + v));
  const tab = v === 'lesson' || v === 'quiz' ? 'learn' : v === 'enroll' ? 'me' : v === 'mcert' ? 'cert' : TOOLV.includes(v) ? 'toolkit' : HUBTAB[v] || v;
  $$('#nav [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === tab));
  $$('#tabs [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === (tab === 'cert' ? 'grades' : tab === 'found' || tab === 'pro' ? 'learn' : tab)));
  if (v === 'enroll' && U) { $('#fName').value = U.name || ''; $('#fRole').value = U.role || 'Virtual Assistant'; $('#fGoal').value = U.goal || 'Makuha ang first website client ko'; $('#fMarket').value = U.market || 'Local PH small businesses'; }
  $('#fab').style.display = !U || !U.enrolled || v === 'enroll' || v === 'portfolio' ? 'none' : '';
  $('#fab').classList.remove('away');
  window.scrollTo(0, 0);
}
const plang = () => { try { return localStorage.getItem('pa-plang') || 'tl'; } catch (e) { return 'tl'; } };
function applyPL(l) { l = l || plang(); $$('.pbox').forEach(bx => { if (!bx.querySelector('pre[data-pl="' + l + '"]')) return; bx.querySelectorAll('pre[data-pl]').forEach(p => p.hidden = p.dataset.pl !== l); bx.querySelectorAll('.plang [data-pl]').forEach(x => { x.classList.toggle('on', x.dataset.pl === l); x.setAttribute('aria-pressed', x.dataset.pl === l); }); }); }
document.addEventListener('click', e => { const b = e.target.closest('.pbox .plang [data-pl]'); if (!b) return; try { localStorage.setItem('pa-plang', b.dataset.pl); } catch (err) {} applyPL(b.dataset.pl); });
document.addEventListener('click', async e => { const b = e.target.closest('.pbox .copy'); if (!b) return; const box = b.closest('.pbox'); const t = (box.querySelector('pre:not([hidden])') || box.querySelector('pre')).innerText; try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; b.classList.add('ok'); setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('ok'); }, 1800); } catch (err) { toast('Hindi ma-copy. I-long press at i-copy na lang.'); } });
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
    const right = !l.live ? 'Coming soon' : l.quiz && done.has(l.id) && !quizPassed(l.id) ? 'Quiz pending' : d && l.quiz ? '<span class="pass">Passed</span>' : d ? 'Done' : `${l.min} min`;
    return `<li class="${d ? 'd' : c ? 'c' : ''}"><button ${l.live ? `data-go="lesson/${l.id}"` : 'disabled'}><span class="ic">${d ? '✓' : ''}</span>${i + 1}. ${esc(l.t)}<span class="t">${right}</span></button></li>`;
  });
  const lim = limit && items.length > limit;
  return `<ul class="lessons">${(lim ? items.slice(0, limit) : items).join('')}</ul>${lim ? `<button class="more" data-go="learn">+ ${items.length - limit} pang lessons</button>` : ''}`;
}
function pathHtml(list, full) {
  return list.map(m => {
    const st = modState(m);
    const mc = mcertOf(m.n), ms = modStats(m);
    const tag = mc ? '<span class="tag ok">Passed</span>' : st === 'done' ? '<span class="tag ok">Done</span>' : st === 'now' ? '<span class="tag">In progress</span>' : st === 'open' ? '<span class="tag">Open</span>' : '<span class="tag l">Coming soon</span>';
    const prog = ms.total ? `<div class="mprog">${bar(ms.pct)}<span>${ms.done} of ${ms.total} lessons${ms.qz ? ` • ${ms.qp}/${ms.qz} quiz passed` : ''}</span>${mc ? `<button class="btn sm ghost" data-go="mcert/${m.n}">${medal}Certificate</button>` : ''}</div>` : '';
    return `<li class="${st === 'now' ? 'now' : st === 'done' ? 'done' : ''}"><div class="dot">${st === 'done' ? '✓' : 'M' + m.n}</div><div class="mod"><header><h3>${esc(m.t)}</h3>${tag}</header><p>${esc(m.when)} • ${esc(m.d)}</p>${prog}${lessonList(m, full ? 0 : 4)}<div class="steps2"><span>Challenge: <b>${esc(m.ch)}</b></span>${m.pf ? `<span class="pfp">${brief}Portfolio: <b>${esc(m.pf)}</b></span>` : ''}</div></div></li>`;
  }).join('');
}

const badgeList = [
  ['Enrolled', '<path d="M12 3l9 4-9 4-9-4zM7 9v5c0 2 2.5 3 5 3s5-1 5-3V9"/>', () => true],
  ['First lesson', '<path d="M5 12l5 5 9-10"/>', () => done.size > 0],
  ['Calm Under Pressure', '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/>', () => quizPassed('m1l2')],
  ['Roadmap Ready', '<path d="M3 12h4l3-8 4 16 3-8h4"/>', () => quizPassed('m8l7')],
  ['Module certified', '<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>', () => mcerts.length > 0],
  ['Portfolio live', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>', () => !!(pfMeta && pfMeta.published)],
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
    const s = modStats(m), st = modState(m), mc = mcertOf(m.n);
    const tag = mc ? '<span class="tag ok">Passed</span>' : st === 'done' ? '<span class="tag ok">Done</span>' : st === 'soon' ? '<span class="tag l">Coming soon</span>' : s.done ? '<span class="tag">In progress</span>' : '<span class="tag">Open</span>';
    const cc = mc ? `<button class="btn sm ghost" data-go="mcert/${m.n}">${medal}View</button>` : s.complete ? `<button class="btn sm" data-claim="${m.n}">Kunin</button>` : '<span class="mute">—</span>';
    return `<tr><td data-l="Module"><b>M${m.n}</b> ${esc(m.t)}</td><td data-l="Progress"><div class="gprog">${bar(s.pct)}<span>${s.done} / ${s.total || '—'}</span></div></td><td data-l="Quizzes passed" class="n">${s.qz ? s.qp + ' / ' + s.qz : '—'}</td><td data-l="Status">${tag}</td><td data-l="Certificate">${cc}</td></tr>`;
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
  renderProgressBits();
  renderApps();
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
    ${l.quiz ? `<div class="card"><h3>Situation quiz</h3>${qp ? '<span class="tag ok" style="margin-top:6px">Passed</span><p style="font-size:15px;margin:8px 0 0">Pasado ka na dito. Puwede mo pa ring ulitin.</p>' : '<p style="font-size:15px;margin-bottom:0">4 situations + 1 written. Pasado: 3 out of 4.</p>'}</div>
` : ''}
    ${(() => { const ms = modStats(m); return `<div class="card"><h3>Module ${m.n} progress</h3>${bar(ms.pct)}<p style="font-size:15px;margin:8px 0 0">${ms.done} of ${ms.total} lessons tapos. ${mcertOf(m.n) ? 'May certificate ka na dito!' : 'Pag natapos mo lahat, may module certificate ka.'}</p></div>`; })()}
    <div class="card"><h3>May tanong?</h3><p style="font-size:15px;margin-bottom:0">Tap ang <b>Ask Bes</b> sa baba. Kung may hinahanap ka pang wala dito, sabihin mo lang kay Bes, makakarating kay levi.</p></div>
   </aside>
  </div>`;
  applyPL();
  const pa = $('[data-pahina-access]'); if (pa) pahinaAccess(pa);
  $$('.act').forEach(c => { c.checked = localStorage.getItem('pa-act-' + c.dataset.k) === '1'; c.addEventListener('change', () => localStorage.setItem('pa-act-' + c.dataset.k, c.checked ? '1' : '0')); });
  const tq = $('#toQuiz'); if (tq) tq.addEventListener('click', () => { markDone(l.id); go('quiz/' + l.id); });
  const md = $('#markDone'); if (md) md.addEventListener('click', async () => { await markDone(l.id); go(nxt ? 'lesson/' + nxt.id : 'home'); if (!nxt) toast('Nice! Tapos mo na lahat ng live lessons.'); });
}
// ---------- Pahina Student Demo access (lib/demo.js on the server) ----------
async function pahinaAccess(el, make) {
  el.innerHTML = '<p class="mute" style="margin:0">Loading your Pahina access...</p>';
  let d;
  try { d = await api('/pahina-access', make ? {} : undefined); } catch (e) { el.innerHTML = `<p style="margin:0">${esc(e.message)}</p>`; return; }
  if (!d.key) {
    el.innerHTML = `<b>Your free Pahina Builder access</b><p style="margin:6px 0 12px">One click and you get your own Student Demo key. Full builder, free, no card.</p><button class="btn" id="paGet">Get my Pahina access</button>`;
    $('#paGet').onclick = e => { e.target.disabled = true; pahinaAccess(el, true); };
    return;
  }
  el.innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><b>Your Pahina Builder access</b><span class="tag ok">Student Demo</span></div>
    <p style="margin:6px 0 12px">Click the button. Pahina opens and remembers you on this device. On another phone or laptop, open this lesson again and click it there.</p>
    <a class="btn" href="${esc(d.link)}" target="_blank" rel="noopener">Open Pahina Builder</a>
    <p class="mute" style="font-size:14px;margin:12px 0 0">Your key: <code style="user-select:all">${esc(d.key)}</code>. Keep it private, it's only for you.</p>
    ${d.demo ? `<p style="font-size:15px;margin:10px 0 0"><b>Your demo link:</b> <a href="${esc(d.demo.url)}" target="_blank" rel="noopener">${esc(d.demo.url)}</a> <span class="mute" style="font-size:13px">(updated ${esc(String(d.demo.updatedAt || '').slice(0, 16))} UTC)</span></p>` : '<p class="mute" style="font-size:14px;margin:8px 0 0">After you Generate, click <b>Share demo link</b> in Pahina. Your link shows up here too.</p>'}`;
}
async function markDone(id) {
  if (done.has(id)) return;
  done.add(id); render();
  try { await api('/progress', { lessonId: id }); checkModuleCerts(); } catch (e) { toast(e.message); }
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
      if (r.passed) checkModuleCerts();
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

// ---------- progress + module certificates ----------
function modStats(m) {
  const ls = m.lessons, lv = ls.filter(l => l.live), dn = ls.filter(lessonDone).length;
  const qz = ls.filter(l => l.quiz), qp = qz.filter(l => quizPassed(l.id)).length;
  return { total: ls.length, live: lv.length, done: dn, qz: qz.length, qp, pct: ls.length ? Math.round(dn / ls.length * 100) : 0, complete: ls.length > 0 && lv.length === ls.length && dn === ls.length };
}
const mcertOf = n => mcerts.find(c => c.module === n);
const bar = (pct, cls = '') => `<div class="mbar ${cls}"><i style="width:${pct}%"></i></div>`;
const fmtDate = s => { const t = String(s || ''); const d = new Date(/Z|T/.test(t) ? t : t.replace(' ', 'T') + 'Z'); return isNaN(d) ? '' : d.toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' }); };
const medal = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>';
let claiming = false;
async function checkModuleCerts() {
  if (claiming || !U) return;
  claiming = true;
  try {
    for (const m of C.modules) {
      if (!modStats(m).complete || mcertOf(m.n)) continue;
      try {
        const r = await api('/module-cert', { module: m.n });
        if (r.cert) { mcerts.push(r.cert); render(); toast(`Congrats! Unlocked na ang Module ${m.n} certificate mo.`); }
      } catch (e) {}
    }
  } finally { claiming = false; }
}
document.addEventListener('click', e => { if (e.target.closest('[data-claim]')) checkModuleCerts(); });
function myCerts() {
  const out = [];
  if (cert) out.push({ code: cert.code, label: C.title + ' (full course)' });
  mcerts.forEach(c => { const m = C.modules.find(x => x.n === c.module); out.push({ code: c.code, label: `Module ${c.module}: ${m ? m.t : ''}` }); });
  return out;
}

function renderProgressBits() {
  const all = allLessons.length, dn = allLessons.filter(lessonDone).length;
  const qAll = live.filter(l => l.quiz).length, qp = live.filter(l => l.quiz && quizPassed(l.id)).length;
  const p = all ? Math.round(dn / all * 100) : 0;
  $('#overall').innerHTML = `<div class="ovtop"><div><b class="ovp">${p}%</b> <span class="mute">ng buong course, tapos na</span></div><span class="tag">${medal}${mcerts.length} of ${C.modules.length} module certificates</span></div>${bar(p, 'lg')}<div class="ovst"><span><b>${dn}</b> of ${all} lessons tapos</span><span><b>${qp}</b> of ${qAll} quizzes pasado</span><span><b>${live.length}</b> lessons live na</span></div>`;
  $('#mcGrid').innerHTML = C.modules.map(m => {
    const s = modStats(m), mc = mcertOf(m.n);
    const st = mc ? '<span class="tag ok">Earned</span>' : s.complete ? '<span class="tag">Ready na</span>' : !s.total ? '<span class="tag l">Coming soon</span>' : '<span class="tag l">Locked</span>';
    const note = mc ? `Na-issue noong ${fmtDate(mc.issued_at)}` : !s.total ? 'Ilalabas pa ang lessons' : s.live < s.total ? `${s.done} of ${s.total} lessons. ${s.total - s.live} pa ang ilalabas.` : `${s.done} of ${s.total} lessons tapos`;
    const btn = mc ? `<button class="btn sm" data-go="mcert/${m.n}">Buksan</button>` : s.complete ? `<button class="btn sm" data-claim="${m.n}">Kunin ang certificate</button>` : '';
    return `<div class="mcx ${mc ? 'on' : ''}"><div class="mch"><span class="mn">M${m.n}</span>${st}</div><h3>${esc(m.t)}</h3>${bar(mc ? 100 : s.pct)}<p>${note}</p>${btn}</div>`;
  }).join('');
}

let mcCur = null;
function renderMcert(n) {
  const m = C.modules.find(x => x.n === +n), mc = m && mcertOf(m.n);
  if (!mc) return false;
  const s = modStats(m), vurl = `${location.origin}/verify?code=${encodeURIComponent(mc.code)}`;
  const first = (U.name || '').split(' ')[0] || 'bes';
  $('#mcIntro').textContent = `Congrats, ${first}! I-download, i-post sa FB o LinkedIn, at ilagay sa portfolio mo. Puwedeng i-check ng client gamit ang QR o verify link.`;
  $('#mcWrap').innerHTML = `<div class="cert">
   <div class="seal"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></div>
   <div class="of">Pahina Client Solutions Academy • powered by Digitera Levi</div>
   <h2 style="margin-top:14px;font-size:clamp(22px,4vw,32px)">Certificate of Module Completion</h2>
   <p style="margin-top:14px">Ibinibigay ang certificate na 'to kay</p>
   <div class="nm">${esc(U.name)}</div>
   <p>dahil natapos at pumasa siya sa</p>
   <div class="crs">Module ${m.n}: ${esc(m.t)}</div>
   <p style="font-size:14px;color:#5d5880">${s.total} lessons${s.qz ? ` • ${s.qz} situation ${s.qz > 1 ? 'quizzes' : 'quiz'} pasado` : ''} • ${esc(fmtDate(mc.issued_at))}</p>
   <div class="sig"><div>levi<br><span style="color:#5d5880">Founder, Digitera Levi</span></div><div class="qrbox"><div class="qr" id="mcQr"></div><span><b>${esc(mc.code)}</b><br><span style="color:#5d5880">Scan para i-verify<br>${esc(location.host)}/verify</span></span></div></div>
   <p style="font-size:12px;color:#5d5880;margin-top:18px">Certificate of completion ng isang module ng free online course. Hindi ito government-accredited na diploma.</p>
  </div>`;
  try { const q = qrcode(0, 'M'); q.addData(vurl); q.make(); $('#mcQr').innerHTML = q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); } catch (e) {}
  mcCur = { m, mc, s, vurl };
  return true;
}
function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function fitFont(x, text, weight, size, family, maxW) { let s = size; do { x.font = `${weight} ${s}px ${family}`; s -= 4; } while (x.measureText(text).width > maxW && s > 20); }
async function certPng() {
  if (!mcCur) return;
  const { m, mc, s } = mcCur, b = $('#mcPng');
  b.disabled = true; b.textContent = 'Ginagawa...';
  try {
    await Promise.all(['400 100px "Instrument Serif"', '800 50px "Plus Jakarta Sans"', '600 30px "Plus Jakarta Sans"', '400 30px "Plus Jakarta Sans"'].map(f => document.fonts.load(f).catch(() => {})));
    const W = 2000, H = 1414, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'), cs = getComputedStyle(root);
    const a1 = cs.getPropertyValue('--a1').trim() || '#8b5cf6', a2 = cs.getPropertyValue('--a2').trim() || '#ec4899';
    const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, a1); g.addColorStop(1, a2);
    const SANS = '"Plus Jakarta Sans", sans-serif', SERIF = '"Instrument Serif", Georgia, serif';
    x.fillStyle = '#fffefb'; x.fillRect(0, 0, W, H);
    x.fillStyle = g; x.fillRect(0, 0, W, 24);
    x.strokeStyle = '#e6e2f3'; x.lineWidth = 3; rr(x, 70, 90, W - 140, H - 160, 28); x.stroke();
    x.fillStyle = g; rr(x, W / 2 - 70, 160, 140, 140, 42); x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 14; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(W / 2 - 34, 232); x.lineTo(W / 2 - 8, 258); x.lineTo(W / 2 + 36, 206); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.fillStyle = '#5d5880'; x.font = `600 28px ${SANS}`; if ('letterSpacing' in x) x.letterSpacing = '5px';
    x.fillText('PAHINA CLIENT SOLUTIONS ACADEMY  •  POWERED BY DIGITERA LEVI', W / 2, 370);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = '#16122e'; x.font = `400 96px ${SERIF}`; x.fillText('Certificate of Module Completion', W / 2, 490);
    x.fillStyle = '#5d5880'; x.font = `400 34px ${SANS}`; x.fillText("Ibinibigay ang certificate na 'to kay", W / 2, 580);
    x.fillStyle = '#16122e'; fitFont(x, U.name, 400, 150, SERIF, 1500); x.fillText(U.name, W / 2, 735);
    const nw = Math.min(1560, x.measureText(U.name).width + 80); x.fillStyle = '#16122e'; x.fillRect(W / 2 - nw / 2, 772, nw, 3);
    x.fillStyle = '#5d5880'; x.font = `400 34px ${SANS}`; x.fillText('dahil natapos at pumasa siya sa', W / 2, 850);
    const mt = `Module ${m.n}: ${m.t}`; x.fillStyle = g; fitFont(x, mt, 800, 58, SANS, 1600); x.fillText(mt, W / 2, 935);
    x.fillStyle = '#5d5880'; x.font = `500 30px ${SANS}`;
    x.fillText(`${s.total} lessons${s.qz ? `  •  ${s.qz} situation ${s.qz > 1 ? 'quizzes' : 'quiz'} pasado` : ''}  •  ${fmtDate(mc.issued_at)}`, W / 2, 1000);
    // signature
    x.fillStyle = '#16122e'; x.font = `400 76px ${SERIF}`; x.fillText('levi', 520, 1150);
    x.fillRect(300, 1172, 440, 2); x.fillStyle = '#5d5880'; x.font = `600 28px ${SANS}`; x.fillText('Founder, Digitera Levi', 520, 1218);
    // QR
    try {
      const q = qrcode(0, 'M'); q.addData(mcCur.vurl); q.make();
      const img = new Image(); img.src = q.createDataURL(8, 0); await img.decode();
      x.fillStyle = '#fff'; rr(x, 1480, 1030, 220, 220, 18); x.fill(); x.strokeStyle = '#e6e2f3'; x.lineWidth = 2; x.stroke();
      x.imageSmoothingEnabled = false; x.drawImage(img, 1495, 1045, 190, 190);
    } catch (e) {}
    x.textAlign = 'right'; x.fillStyle = '#16122e'; x.font = `800 32px ${SANS}`; x.fillText(mc.code, 1450, 1110);
    x.fillStyle = '#5d5880'; x.font = `500 26px ${SANS}`; x.fillText('Scan para i-verify', 1450, 1155); x.fillText(location.host + '/verify', 1450, 1192);
    x.textAlign = 'center'; x.font = `400 22px ${SANS}`; x.fillStyle = '#8a85a5';
    x.fillText('Certificate of completion ng isang module ng free online course. Hindi ito government-accredited na diploma.', W / 2, 1305);
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `Pahina-Academy-Module-${m.n}-Certificate.png`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Na-download na ang certificate mo!');
  } catch (e) { toast('Hindi ma-download. Try ang Print o i-save as PDF.'); }
  finally { b.disabled = false; b.textContent = 'Download picture (PNG)'; }
}
$('#mcPng').addEventListener('click', certPng);
$('#mcPrint').addEventListener('click', () => window.print());
$('#mcCopy').addEventListener('click', async () => { if (!mcCur) return; try { await navigator.clipboard.writeText(mcCur.vurl); toast('Copied ang verify link!'); } catch (e) { toast(mcCur.vurl); } });

// ---------- apps (in-app tools) ----------
const appIco = {
  portfolio: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h5M7 16h8"/>',
  rates: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h8"/>',
  prompts: '<path d="M4 17l5-5-5-5M12 19h8"/><path d="M17 3l.9 2.1L20 6l-2.1.9L17 9l-.9-2.1L14 6l2.1-.9z"/>',
  niche: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  cert: '<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>'
};
const APPS = [
  { k: 'portfolio', n: 'Portfolio builder', d: 'Gumawa ng portfolio website na may sariling link, booking button at inquiry form.', kw: 'portfolio website link resume profile samples showcase page' },
  { k: 'rates', n: 'Rate calculator', d: 'Alamin ang tamang singil mo per hour o per package, sa PHP at USD.', kw: 'presyo singil magkano price pricing rate bayad usd php package quote' },
  { k: 'niche', n: 'Niche finder', d: "Sagutin ang 6 na madaling tanong. Malalaman mo kung anong klase ng VA work ang bagay sa'yo.", kw: 'niche specialty ano ang bagay saan magsisimula quiz career' },
  { k: 'prompts', n: 'Expert Prompt Studio', d: 'Turn your brief into an expert prompt for ChatGPT, Claude or Gemini. Includes a quality check and your own prompt library.', kw: 'prompt ai chatgpt claude gemini caption script expert template library check audit video image copywriting' },
  { k: 'cert', n: 'Certificates', d: 'Tingnan at i-download ang module at course certificates mo.', kw: 'certificate cert diploma graduate verify badge' }
];
const appSvg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${appIco[k]}</svg>`;
function appStatus(k) {
  if (k === 'portfolio' && pfMeta) return pfMeta.published ? '<span class="tag ok">Live</span>' : '<span class="tag l">Draft</span>';
  if (k === 'cert' && mcerts.length) return `<span class="tag ok">${mcerts.length + (cert ? 1 : 0)} earned</span>`;
  if (k === 'niche' && nicheSaved()) return '<span class="tag ok">Done</span>';
  if (k === 'prompts' && window.PromptStudio && PromptStudio.count()) return `<span class="tag ok">${PromptStudio.count()} saved</span>`;
  return '<span class="tag l">Free</span>';
}
function renderApps() {
  $('#apps').innerHTML = APPS.map(a => `<button class="app" data-go="${a.k}"><span class="ai">${appSvg(a.k)}</span><span class="at"><b>${esc(a.n)}</b>${appStatus(a.k)}</span><span class="ad">${esc(a.d)}</span><span class="ago">Buksan →</span></button>`).join('');
  $('#homeApps').innerHTML = APPS.map(a => `<button class="app" data-go="${a.k}"><span class="ai">${appSvg(a.k)}</span><b>${esc(a.n)}</b></button>`).join('');
}

// ---------- search ----------
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
let SIDX = null;
function searchIndex() {
  if (SIDX) return SIDX;
  const it = [];
  const pages = [
    ['Home', 'Ang dashboard mo: next lesson, progress at badges', 'home', 'dashboard simula'],
    ['Learning path', 'Lahat ng modules at lessons', 'learn', 'lessons modules aralin'],
    ['Toolkit', 'Lahat ng tools, templates at scripts', 'toolkit', 'tools templates scripts downloads'],
    ['Grades', 'Report card: scores, progress at Final Challenge', 'grades', 'scores report card final challenge marka'],
    ['Profile', 'Pangalan, photo, kulay ng app, dark mode, sign out', 'me', 'kulay color theme dark light photo logout account'],
    ['Ask Bes', 'Chat sa Academy buddy mo kung may tanong ka', '@bes', 'chat help tanong tulong ai'],
    ['Verify a certificate', 'I-check kung totoo ang isang certificate code', '/verify', 'verify check code qr']
  ];
  pages.forEach(([n, d, go, kw]) => it.push({ ty: 'Page', n, d, go, kw }));
  APPS.forEach(a => it.push({ ty: 'Tool', n: a.n, d: a.d, go: a.k, kw: a.kw }));
  C.modules.forEach(m => {
    it.push({ ty: 'Module', n: `Module ${m.n}: ${m.t}`, d: m.d, go: 'learn', kw: m.ch + ' ' + (m.pf || '') });
    m.lessons.forEach((l, i) => it.push({ ty: l.live ? 'Lesson' : 'Soon', n: l.t, d: l.live ? `Module ${m.n} • Lesson ${i + 1} • ${l.key || ''}` : `Module ${m.n} • Coming soon`, go: l.live ? 'lesson/' + l.id : 'learn', kw: l.live ? strip(l.body) + ' ' + (l.actions || []).join(' ') : '' }));
  });
  if (window.Hub) Hub.searchItems().forEach(x => it.push(x));
  C.toolkit.forEach(r => it.push({ ty: 'Template', n: r.n, d: r.d, go: !r.url ? 'toolkit' : r.url.startsWith('#') ? r.url.slice(1) : r.url, kw: r.c + ' ' + r.f }));
  it.forEach(x => { x.fn = fold(x.n); x.fd = fold(x.d); x.fk = fold(x.kw); });
  return SIDX = it;
}
function searchRun(q) {
  const ws = fold(q).split(/\s+/).filter(w => w.length > 1 || /\d/.test(w));
  if (!ws.length) return [];
  return searchIndex().map(x => {
    let sc = 0;
    for (const w of ws) {
      const t = x.fn.includes(w) ? 10 : x.fd.includes(w) ? 5 : x.fk.includes(w) ? 2 : 0;
      if (!t) return null;
      sc += t + (x.fn.startsWith(w) ? 3 : 0);
    }
    return { x, sc: sc + (x.ty === 'Tool' ? 2 : x.ty === 'Lesson' ? 1 : x.ty === 'Soon' ? -3 : 0) };
  }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 9).map(r => r.x);
}
let sSel = 0, sList = [];
function searchDraw() {
  const q = $('#sq').value.trim();
  if (!q) {
    const nx = nextLesson();
    sList = [...(nx ? [{ ty: 'Next lesson', n: nx.t, d: `Module ${nx.mod.n} • ${nx.min} mins`, go: 'lesson/' + nx.id }] : []), ...APPS.map(a => ({ ty: 'Tool', n: a.n, d: a.d, go: a.k }))];
  } else sList = searchRun(q);
  sSel = 0;
  $('#sres').innerHTML = (q ? '' : '<p class="slab">Mabilis na puntahan</p>') + (sList.length ? sList.map((x, i) => `<button class="sitem ${i === 0 ? 'on' : ''}" data-si="${i}"><span class="sty">${esc(x.ty)}</span><span class="stx"><b>${esc(x.n)}</b><span>${esc(x.d)}</span></span><span class="sgo">↵</span></button>`).join('') : `<div class="snone"><b>Walang nahanap para sa "${esc(q)}"</b><p>Try ng ibang salita, o tanungin si Bes.</p><button class="btn sm" data-si="bes">Ask Bes</button></div>`);
}
function searchOpen() { if (!U || !U.enrolled) return; $('#srch').hidden = false; $('#sq').value = ''; searchDraw(); setTimeout(() => $('#sq').focus(), 20); document.body.style.overflow = 'hidden'; }
function searchClose() { $('#srch').hidden = true; document.body.style.overflow = ''; }
function searchGo(x) {
  searchClose();
  if (!x) return;
  if (x === 'bes' || x.go === '@bes') { const v = $('#sq').value.trim(); openChat(); if (x === 'bes' && v) { $('#chatI').value = v; } return; }
  if (/^https?:\/\//.test(x.go)) { window.open(x.go, '_blank', 'noopener'); return; }
  if (x.go.startsWith('/')) { location.href = x.go; return; }
  go(x.go);
}
$('#searchBtn').addEventListener('click', searchOpen);
$('#sq').addEventListener('input', searchDraw);
$('#sx').addEventListener('click', searchClose);
$('#srch').addEventListener('click', e => { if (e.target.id === 'srch') return searchClose(); const b = e.target.closest('[data-si]'); if (b) searchGo(b.dataset.si === 'bes' ? 'bes' : sList[+b.dataset.si]); });
$('#sq').addEventListener('keydown', e => {
  const items = $$('#sres .sitem');
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!items.length) return; sSel = (sSel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((b, i) => b.classList.toggle('on', i === sSel)); items[sSel].scrollIntoView({ block: 'nearest' }); }
  else if (e.key === 'Enter') { e.preventDefault(); searchGo(sList.length ? sList[sSel] : 'bes'); }
  else if (e.key === 'Escape') searchClose();
});
addEventListener('keydown', e => {
  const typing = /input|textarea|select/i.test(document.activeElement && document.activeElement.tagName) || (document.activeElement && document.activeElement.isContentEditable);
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); searchOpen(); }
  else if (e.key === 'Escape' && !$('#srch').hidden) searchClose();
});

// ---------- rate calculator ----------
const RATE_ROLES = { va: 'Virtual Assistant', smm: 'Social Media Manager', web: 'Website & Funnel Strategist' };
const LEVELS = ['Nagsisimula pa lang (0 to 1 client)', 'May experience na (2 to 5 clients)', 'Pro na (6+ clients, may results)'];
// Sample per-hour ranges [low, high] by level. Starting points only, not a guarantee.
const RANGES = {
  va: { ph: [[100, 200], [200, 350], [350, 600]], intl: [[4, 7], [7, 12], [12, 20]] },
  smm: { ph: [[150, 250], [250, 450], [450, 800]], intl: [[5, 8], [8, 15], [15, 25]] },
  web: { ph: [[250, 400], [400, 700], [700, 1200]], intl: [[10, 20], [20, 35], [35, 60]] }
};
const PKG = {
  web: [['Discovery call at brief', 1, 0], ['Copy at outline ng page', 2, 0], ['Design at build ng landing page', 6, 0], ['Inquiry o booking form', 1.5, 0], ['Mobile check at 2 revisions', 2, 0], ['Launch at handover', 1, 0], ['Auto-reply email', 1.5, 1], ['Extra page', 3, 1]],
  smm: [['Content calendar (1 month)', 2, 0], ['12 posts: design at captions', 12, 0], ['Scheduling at posting', 2, 0], ['Comment at DM replies', 6, 0], ['Monthly report', 1.5, 0], ['4 Reels o TikTok edits', 6, 1], ['Ads setup (hindi kasama ang ad budget)', 3, 1]],
  va: [['Inbox at calendar management', 10, 0], ['Customer chat at email replies', 15, 0], ['Data entry at admin tasks', 10, 0], ['Weekly report', 2, 0], ['Social media posting', 6, 1], ['Expense tracking sa Google Sheets', 4, 1]]
};
const RC_DEF = { mode: 'hr', role: 'va', market: 'ph', level: 0, fx: 58, target: 25000, hours: 20, costs: 2500, buffer: 20, pkgRole: 'web', items: null, rate: '', pad: 15 };
let R = { ...RC_DEF };
try { R = { ...RC_DEF, ...JSON.parse(localStorage.getItem('pa-rates') || '{}') }; } catch (e) {}
const rcSave = () => { try { localStorage.setItem('pa-rates', JSON.stringify(R)); } catch (e) {} };
const num = v => { const n = parseFloat(String(v).replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0; };
const cur = () => R.market === 'intl' ? 'USD' : 'PHP';
function money(v, c, round) {
  if (!isFinite(v)) v = 0;
  if (round) v = c === 'USD' ? (v >= 100 ? Math.round(v / 5) * 5 : Math.round(v * 2) / 2) : (v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10);
  return c === 'USD' ? '$' + v.toLocaleString('en-US', { maximumFractionDigits: v < 100 ? 2 : 0 }) : '₱' + Math.round(v).toLocaleString('en-PH');
}
const toPHP = (v, c) => c === 'USD' ? v * R.fx : v;
const fromPHP = (v, c) => c === 'USD' ? v / R.fx : v;
function hourly() {
  const mh = Math.max(1, num(R.hours)) * 52 / 12;
  const need = (num(R.target) + num(R.costs)) / Math.max(.05, 1 - Math.min(80, num(R.buffer)) / 100);
  const c = cur(), minPHP = need / mh, min = fromPHP(minPHP, c);
  const [lo, hi] = RANGES[R.role][R.market][R.level];
  const sugg = Math.max(min, (lo + hi) / 2);
  return { c, mh, need, min, lo, hi, sugg: num(money(sugg, c, true)) };
}
const rcOpts = (arr, v) => arr.map(([k, t]) => `<option value="${esc(k)}" ${String(k) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('');
function renderRates() {
  $$('#rcMode button').forEach(b => b.classList.toggle('on', b.dataset.m === R.mode));
  const common = `<label>Anong work mo?<select data-r="${R.mode === 'hr' ? 'role' : 'pkgRole'}">${rcOpts(Object.entries(RATE_ROLES), R.mode === 'hr' ? R.role : R.pkgRole)}</select></label>
   <label>Sino ang client mo?<select data-r="market">${rcOpts([['ph', 'Local PH client (singil sa PHP)'], ['intl', 'International client (singil sa USD)']], R.market)}</select></label>`;
  const fx = `<label>Palitan ng 1 USD sa PHP<input data-r="fx" inputmode="decimal" value="${esc(R.fx)}"><small>I-update kung iba na ang rate ngayon. Ginagamit lang ito para sa conversion.</small></label>`;
  if (R.mode === 'hr') {
    $('#rcForm').innerHTML = `<h3>Ilagay ang numbers mo</h3><div class="rcf">${common}
     <label>Gaano ka na katagal?<select data-r="level">${rcOpts(LEVELS.map((t, i) => [i, t]), R.level)}</select></label>
     <label>Gusto mong kitain kada buwan (PHP)<input data-r="target" inputmode="numeric" value="${esc(R.target)}"><small>Ang take-home pay na gusto mo, after expenses.</small></label>
     <label>Ilang oras ka magtatrabaho para sa clients kada linggo?<input data-r="hours" inputmode="numeric" value="${esc(R.hours)}"></label>
     <label>Gastos mo sa work kada buwan (PHP)<input data-r="costs" inputmode="numeric" value="${esc(R.costs)}"><small>Internet, kuryente, apps, laptop repair.</small></label>
     <label>Extra na pang-ipon (%)<input data-r="buffer" inputmode="numeric" value="${esc(R.buffer)}"><small>Para sa tax, sick days at linggong walang client. 20% ang usual.</small></label>
     ${fx}</div>`;
  } else {
    const h = hourly(), items = R.items || PKG[R.pkgRole].map(([n, hr, add]) => ({ n, h: hr, add }));
    if (!R.items) R.items = items;
    $('#rcForm').innerHTML = `<h3>I-tick at i-edit ang kasama sa package</h3><div class="rcf">${common}
     <label>Rate mo per hour (${cur()})<input data-r="rate" inputmode="decimal" value="${esc(R.rate)}" placeholder="${esc(h.sugg)}"><small>Blank = gagamitin ang suggested rate mo: ${money(h.sugg, h.c)}/hr. Puwede mong i-compute sa "Per hour" tab.</small></label>
     <label>Dagdag para sa revisions, calls at admin (%)<input data-r="pad" inputmode="numeric" value="${esc(R.pad)}"></label></div>
     <div class="pkt"><div class="pkh"><span>Task</span><span>Oras</span><span>Option</span><span></span></div>
     ${R.items.map((it, i) => `<div class="pkr"><input data-pk="n" data-i="${i}" value="${esc(it.n)}" aria-label="Task"><input data-pk="h" data-i="${i}" inputmode="decimal" value="${esc(it.h)}" aria-label="Hours"><select data-pk="add" data-i="${i}" aria-label="Option">${rcOpts([[0, 'A at B'], [1, 'B lang']], it.add ? 1 : 0)}</select><button type="button" class="rm" data-pkrm="${i}" aria-label="Remove">×</button></div>`).join('')}
     <div class="rowbtns"><button type="button" class="btn ghost sm" id="pkAdd">+ Add task</button><button type="button" class="btn ghost sm" id="pkReset">I-reset sa sample</button></div></div>
     <div class="rcf" style="margin-top:14px">${fx}</div>`;
  }
  renderRateOut();
}
function renderRateOut() {
  const h = hourly(), c = h.c, oc = c === 'USD' ? 'PHP' : 'USD';
  if (R.mode === 'hr') {
    const max = h.hi * 1.4, pos = v => Math.max(0, Math.min(100, v / max * 100));
    const verdict = h.min < h.lo ? `Mas mababa ang minimum mo kaysa sa usual range. Puwede kang maningil nang mas mataas, kaya ${money(h.sugg, c)}/hr ang suggestion ko.` : h.min <= h.hi ? `Pasok ang minimum mo sa usual range. Okay na i-quote ang ${money(h.sugg, c)}/hr.` : `Mas mataas ang kailangan mo kaysa sa usual range. Puwede kang magdagdag ng oras, magbawas ng gastos, o mag-ipon ng proof at reviews para ma-justify ang mas mataas na rate.`;
    $('#rcOut').innerHTML = `<div class="card next rcbig"><span class="tag">I-quote mo</span><div class="rcv">${money(h.sugg, c)}<small>/hour</small></div><p style="margin:0;opacity:.92">${money(fromPHP(toPHP(h.sugg, c), oc), oc, true)}/hour • Kung puno ang ${num(R.hours)} oras kada linggo, mga ${money(h.sugg * h.mh, c, true)} kada buwan.</p></div>
     <div class="card"><h3>Ang minimum mo</h3><p class="mute" style="font-size:15px;margin:4px 0 0">Ito ang pinakamababang singil para maabot ang goal mo.</p><div class="rcmin"><b>${money(h.min, c, true)}/hr</b><span class="mute">${money(fromPHP(toPHP(h.min, c), oc), oc, true)}/hr</span></div>
      <div class="rng"><div class="band" style="left:${pos(h.lo)}%;width:${pos(h.hi) - pos(h.lo)}%"></div><i class="mk1" style="left:${pos(h.min)}%" title="Minimum mo"></i><i class="mk2" style="left:${pos(h.sugg)}%" title="I-quote mo"></i></div>
      <div class="rlg"><span><i class="d1"></i>Minimum mo</span><span><i class="d2"></i>I-quote mo</span><span><i class="d3"></i>Usual range</span></div>
      <p style="font-size:15px;margin:12px 0 0">Usual range ng <b>${esc(RATE_ROLES[R.role])}</b> (${esc(LEVELS[R.level].split(' (')[0].toLowerCase())}) para sa ${R.market === 'intl' ? 'international' : 'local PH'} clients: <b>${money(h.lo, c)} to ${money(h.hi, c)}/hr</b>.</p>
      <p style="font-size:15px;margin:8px 0 0">${verdict}</p>
      <p class="mute" style="font-size:13px;margin:10px 0 0">Sample ranges lang ito para may starting point ka, hindi guarantee. Depende pa rin sa niche, proof at client.</p></div>
     <div class="rowbtns"><button class="btn" id="rcToPkg">Gamitin sa package</button><button class="btn ghost" id="rcToPf">Ilagay sa portfolio ko</button></div>`;
  } else {
    const rate = num(R.rate) || h.sugg, pad = 1 + Math.min(100, num(R.pad)) / 100;
    const core = R.items.filter(i => !i.add), add = R.items.filter(i => i.add);
    const hc = core.reduce((a, i) => a + num(i.h), 0), ha = add.reduce((a, i) => a + num(i.h), 0);
    const A = num(money(hc * pad * rate, c, true)), B = num(money((hc + ha) * pad * rate, c, true));
    const en = R.market === 'intl';
    const line = (lbl, items, p) => `${lbl}: ${items}\n${en ? 'Price' : 'Presyo'}: ${money(p, c)} (${en ? '50% downpayment' : '50% downpayment'}: ${money(p / 2, c)}${en ? ', balance on delivery' : ', balance pag tapos na'})`;
    const txt = [line('Option A', core.map(i => i.n).join(', ') || '-', A), add.length ? line('Option B', (en ? 'Everything in Option A, plus ' : 'Lahat ng nasa Option A, plus ') + add.map(i => i.n).join(', '), B) : '', en ? 'Reply "GO A" or "GO B" and I will send the next steps.' : 'Reply lang ng "GO A" o "GO B" at ise-send ko ang next steps.'].filter(Boolean).join('\n\n');
    const opt = (k, p, hrs, items) => `<div class="card rcopt"><div class="mch"><b>Option ${k}</b><span class="tag l">${hrs} oras</span></div><div class="rcv2">${money(p, c)}</div><p class="mute" style="font-size:14px;margin:0">${money(fromPHP(toPHP(p, c), oc), oc, true)} • 50% downpayment: <b>${money(p / 2, c)}</b><br>Effective rate: ${money(hrs ? p / hrs : 0, c)}/hr</p><p style="font-size:14px;margin:10px 0 0">${esc(items)}</p></div>`;
    $('#rcOut').innerHTML = opt('A', A, Math.round(hc * 10) / 10, core.map(i => i.n).join(', ')) + (add.length ? opt('B', B, Math.round((hc + ha) * 10) / 10, 'A + ' + add.map(i => i.n).join(', ')) : '') +
      `<div class="card"><h3>Ready na i-send kay client</h3><p class="mute" style="font-size:14px;margin:4px 0 8px">Galing sa Module 8 Lesson 6: laging 2 options para may pipiliin si client.</p><div class="pbox"><button class="copy" type="button">Copy</button><pre class="prompt">${esc(txt)}</pre></div></div>
      <div class="rowbtns"><button class="btn ghost" id="rcToPf">Ilagay sa portfolio ko</button><button class="btn ghost" data-go="lesson/m8l6">Basahin ang Price + proposal lesson</button></div>`;
    renderRateOut.pkgText = `From ${money(A, c)}`;
  }
}
$('#rcMode').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; R.mode = b.dataset.m; rcSave(); renderRates(); });
$('#rcForm').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.r) {
    const k = t.dataset.r;
    R[k] = ['role', 'pkgRole', 'market'].includes(k) ? t.value : k === 'level' ? +t.value : t.value;
    if (k === 'pkgRole') { R.items = null; renderRates(); }
    else if (k === 'market' || k === 'role') { R.rate = ''; renderRates(); }
    else renderRateOut();
  } else if (t.dataset.pk) { const it = R.items[+t.dataset.i]; it[t.dataset.pk] = t.dataset.pk === 'add' ? +t.value : t.value; renderRateOut(); }
  rcSave();
});
$('#rcForm').addEventListener('change', e => { if (e.target.tagName === 'SELECT') e.target.dispatchEvent(new Event('input', { bubbles: true })); });
$('#rcForm').addEventListener('click', e => {
  const rm = e.target.closest('[data-pkrm]');
  if (rm) { R.items.splice(+rm.dataset.pkrm, 1); rcSave(); renderRates(); }
  if (e.target.id === 'pkAdd') { R.items.push({ n: 'Bagong task', h: 1, add: 0 }); rcSave(); renderRates(); }
  if (e.target.id === 'pkReset') { R.items = null; rcSave(); renderRates(); }
});
$('#rcOut').addEventListener('click', e => {
  if (e.target.id === 'rcToPkg') { const h = hourly(); R.mode = 'pkg'; R.pkgRole = R.role; R.items = null; R.rate = String(h.sugg); rcSave(); renderRates(); window.scrollTo(0, 0); }
  if (e.target.id === 'rcToPf') {
    const h = hourly();
    pending = R.mode === 'hr' ? { rates: { hr: `${money(h.sugg, h.c)}/hr` } } : { rates: { pkg: renderRateOut.pkgText } };
    go('portfolio');
  }
});

// ---------- niche finder ----------
const NICHES = {
  smm: { n: 'Social Media Manager para sa local businesses', t: 'Social Media Manager', role: 'smm', why: 'Creative ka at gusto mo ng content. Maraming cafe, salon at shops ang walang oras mag-post.', sv: ['Monthly content calendar at posting', 'Captions at graphics sa Canva', 'Comment at DM replies'], tl: ['Canva', 'Meta Business Suite', 'CapCut'] },
  content: { n: 'Short-form video editor (Reels at TikTok)', t: 'Short-form Video Editor', role: 'smm', why: 'Gusto mo ng video at may mata ka sa detalye. Laging kailangan ng coaches at creators ng editor.', sv: ['Reels at TikTok editing', 'Hooks, captions at subtitles', 'Repurpose ng long videos into short clips'], tl: ['CapCut', 'Canva', 'Google Drive'] },
  support: { n: 'Customer support VA', t: 'Customer Support VA', role: 'va', why: 'Mahusay kang makipag-usap at mahaba ang pasensya mo. Kailangan ng online businesses ng mabilis at mabait na reply.', sv: ['Chat at email support', 'Saved replies at FAQ', 'Order at refund concerns'], tl: ['Gmail', 'Zendesk o Freshdesk', 'Google Sheets'] },
  exec: { n: 'Executive o admin VA', t: 'Executive Virtual Assistant', role: 'va', why: 'Organized ka at gusto mo ng ayos na schedule. Ang busy owners ay naghahanap ng kanang kamay.', sv: ['Inbox at calendar management', 'Meeting at travel scheduling', 'File at SOP organizing'], tl: ['Gmail', 'Google Calendar', 'Notion o Trello'] },
  ecom: { n: 'E-commerce VA para sa online sellers', t: 'E-commerce Virtual Assistant', role: 'va', why: 'Gusto mo ng online selling at hindi ka takot sa maraming orders. Laging busy ang sellers lalo na pag sale.', sv: ['Product listings at photos', 'Order processing at customer chat', 'Stock tracking'], tl: ['Shopee o Lazada Seller Center', 'Shopify', 'Google Sheets'] },
  web: { n: 'Website at funnel strategist', t: 'Website & Funnel Strategist', role: 'web', why: 'Gusto mo ng pagbuo at problem solving. Ito ang main skill ng Academy, at mas mataas ang singil dito.', sv: ['Landing page para sa small business', 'Booking o inquiry funnel', 'Website audit'], tl: ['Pahina Builder', 'Canva', 'Google Forms'] },
  realestate: { n: 'Real estate VA', t: 'Real Estate Virtual Assistant', role: 'va', why: 'Gusto mong kausap ang tao at mag-follow up. Maraming real estate agents ang kailangan ng tulong sa leads.', sv: ['Lead follow-up at appointment setting', 'Listing posts', 'CRM o Sheets updates'], tl: ['Google Sheets', 'Canva', 'Facebook Marketplace'] },
  data: { n: 'Research at data VA', t: 'Research & Data VA', role: 'va', why: 'Tahimik ka magtrabaho at gusto mo ng detalye. Maraming business ang kailangan ng malinis na lists at research.', sv: ['Lead list research', 'Data cleanup sa Google Sheets', 'Online research reports'], tl: ['Google Sheets', 'Excel', 'Google Maps'] }
};
const NQ = [
  ['Saan ka pinaka-magaling?', [['Mag-design at magsulat ng posts', { smm: 3, content: 1 }], ['Mag-edit ng videos', { content: 3 }], ['Kausapin at tulungan ang customers', { support: 3, realestate: 1 }], ['Mag-ayos ng schedule, files at email', { exec: 3, data: 1 }], ['Mag-ayos ng online shop at orders', { ecom: 3 }], ['Gumawa ng websites o pages', { web: 3 }]]],
  ['Anong klase ng task ang gusto mo araw-araw?', [['Gumawa ng bago (creative)', { smm: 2, content: 2, web: 1 }], ['Kausap ang tao', { support: 2, realestate: 2 }], ['Tahimik at detalyado (lists, numbers)', { data: 3, exec: 1, ecom: 1 }], ['Iba-iba araw-araw, problem solving', { exec: 2, web: 2 }]]],
  ['Aling tools ang gamit mo na o gusto mong matutunan?', [['Canva at Meta Business Suite', { smm: 3 }], ['CapCut o ibang video editor', { content: 3 }], ['Gmail, Google Calendar at Sheets', { exec: 2, data: 2 }], ['Shopee, Lazada o Shopify', { ecom: 3 }], ['Chat at email support tools', { support: 3 }], ['Website builders like Pahina Builder', { web: 3 }]]],
  ['Anong klase ng client ang bet mo?', [['Local cafe, salon at small shops', { smm: 2, web: 1, ecom: 1 }], ['Coaches at content creators', { content: 2, exec: 1, web: 1 }], ['Online sellers', { ecom: 3 }], ['Real estate agents', { realestate: 3 }], ['Busy business owners', { exec: 3 }], ['Online companies abroad', { support: 2, data: 1 }]]],
  ['Ilang oras ang kaya mo kada araw?', [['2 to 3 oras lang', { content: 1, smm: 1, web: 1 }], ['4 to 6 oras', { smm: 1, ecom: 1, data: 1, realestate: 1 }], ['8 oras, full-time', { support: 2, exec: 2, realestate: 1, data: 1 }]]],
  ['Saan mo gustong kumuha ng clients?', [['Dito sa Pilipinas', { smm: 1, ecom: 1, web: 1 }], ['Abroad (international)', { support: 1, exec: 1, realestate: 1, content: 1 }], ['Kahit saan, open ako', {}]]]
];
let NA = [];
const nicheSaved = () => { try { return JSON.parse(localStorage.getItem('pa-niche') || 'null'); } catch (e) { return null; } };
function nicheScore(ans) {
  const sc = Object.fromEntries(Object.keys(NICHES).map(k => [k, 0]));
  ans.forEach((a, i) => { const w = NQ[i] && NQ[i][1][a] && NQ[i][1][a][1]; if (w) for (const k in w) sc[k] += w[k]; });
  const max = Math.max(1, ...Object.values(sc));
  return Object.entries(sc).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v], i) => ({ k, pct: Math.max(40, Math.round(v / max * (i ? 88 : 96))) }));
}
function renderNiche(restart) {
  const saved = nicheSaved();
  if (restart) NA = [];
  if (!restart && saved && !NA.length) return nicheResult(saved);
  const i = NA.length;
  if (i >= NQ.length) { const res = nicheScore(NA); try { localStorage.setItem('pa-niche', JSON.stringify(res)); } catch (e) {} renderApps(); return nicheResult(res); }
  const [q, opts] = NQ[i];
  $('#nicheWrap').innerHTML = `<button class="btn ghost sm" data-go="toolkit">← Toolkit</button>
   <h1 style="margin-top:16px">Niche finder</h1>
   <p class="mute">Walang tama o mali dito. Piliin lang ang pinaka-totoo sa'yo.</p>
   <div class="nqh"><span>Tanong ${i + 1} of ${NQ.length}</span>${bar(Math.round(i / NQ.length * 100))}</div>
   <div class="card nq"><h2>${esc(q)}</h2><div class="opts">${opts.map(([t], j) => `<button class="opt" data-na="${j}">${esc(t)}</button>`).join('')}</div>
   ${i ? '<button class="more" data-nback="1">← Balik</button>' : ''}</div>`;
}
function nicheResult(res) {
  const top = NICHES[res[0].k];
  const card = (r, big) => { const n = NICHES[r.k]; return `<div class="card nres ${big ? 'big' : ''}"><div class="mch"><span class="tag ${big ? 'ok' : ''}">${big ? 'Best match' : 'Puwede rin'} • ${r.pct}%</span></div><h${big ? 2 : 3}>${esc(n.n)}</h${big ? 2 : 3}><p>${esc(n.why)}</p>${big ? `<div class="ncols"><div><b>Services na puwede mong i-offer</b><ul>${n.sv.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div><div><b>Tools na aralin</b><ul>${n.tl.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></div>` : ''}</div>`; };
  $('#nicheWrap').innerHTML = `<button class="btn ghost sm" data-go="toolkit">← Toolkit</button>
   <h1 style="margin-top:16px">Ang niche mo</h1>
   <p class="mute">Base sa mga sagot mo. Starting point lang ito, puwede kang magpalit habang natututo ka.</p>
   ${card(res[0], true)}
   <p class="sec">Next steps mo</p>
   <div class="nsteps">
    <button class="nstep" data-go="lesson/m8l1"><span>1</span><b>Basahin: Pick a niche you can reach</b><small>Module 8, Lesson 1</small></button>
    <button class="nstep" data-nicpf="1"><span>2</span><b>Gawin ang portfolio mo bilang ${esc(top.t)}</b><small>Ilalagay na namin ang title, services at tools</small></button>
    <button class="nstep" data-nicrate="1"><span>3</span><b>I-compute ang rate mo</b><small>Rate calculator</small></button>
   </div>
   <p class="sec">Iba pang bagay sa'yo</p>
   <div class="g2">${res.slice(1).map(r => card(r)).join('')}</div>
   <div class="card vip"><span class="tag paid">Para sa gustong mag-level up</span><h3 style="margin-top:10px">Gusto mo ring kumita sa digital products?</h3><p class="mute" style="font-size:15px">Bukod sa client work, puwede ka ring gumawa at magbenta ng sarili mong digital products. Ang VIP ROI Framework ni levi ay may 12-niche roadmap, AI prompts at profit calculator para dito. Paid ito at hiwalay sa free Academy.</p><a class="btn sm" href="https://viproiframeworkpage.vercel.app" target="_blank" rel="noopener">Tingnan ang VIP ROI Framework</a></div>
   <button class="btn ghost" style="margin-top:16px" data-nrestart="1">Ulitin ang quiz</button>`;
}
$('#nicheWrap').addEventListener('click', e => {
  const a = e.target.closest('[data-na]'); if (a) { NA.push(+a.dataset.na); renderNiche(); window.scrollTo(0, 0); return; }
  if (e.target.closest('[data-nback]')) { NA.pop(); renderNiche(); return; }
  if (e.target.closest('[data-nrestart]')) { NA = []; renderNiche(true); return; }
  const res = nicheSaved(); if (!res) return;
  const n = NICHES[res[0].k];
  if (e.target.closest('[data-nicpf]')) { pending = { title: n.t, services: n.sv, tools: n.tl }; go('portfolio'); }
  if (e.target.closest('[data-nicrate]')) { R.role = n.role; R.mode = 'hr'; rcSave(); go('rates'); }
});

// ---------- portfolio builder ----------
let PF = null, pfInq = [], pfDirty = false, pfDev = innerWidth < 700 ? 'm' : 'd', pending = null;
// On phones, tuck the Ask Bes button away while scrolling down so it never sits on top of content.
let lastY = 0;
addEventListener('scroll', () => { const y = root.scrollTop || scrollY, f = $('#fab'); if (innerWidth <= 780 && f) f.classList.toggle('away', y > lastY && y > 80); lastY = y; }, { passive: true });
const slugFix = v => String(v || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
const slugify = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
const ROLE_TITLE = { 'Virtual Assistant': 'Virtual Assistant', 'Social Media Manager': 'Social Media Manager', 'Freelancer (iba pa)': 'Freelancer', 'Nagsisimula pa lang': 'Virtual Assistant' };
const pfGet = p => p.split('.').reduce((o, k) => o == null ? undefined : o[k], PF.data);
function pfSet(p, v) { const ks = p.split('.'); let o = PF.data; while (ks.length > 1) { const k = ks.shift(); o = o[k] = o[k] && typeof o[k] === 'object' ? o[k] : {}; } o[ks[0]] = v; }
const LISTS = {
  services: { max: 8, add: '+ Add service', blank: { n: '', p: '', d: '' }, f: [['n', 'Service', 'Example: Social media management', 60], ['p', 'Starting price (optional)', 'Example: ₱12,000/month', 40], ['d', 'Ano ang kasama?', 'Example: 12 posts a month, captions at replies sa comments', 260, 1]] },
  samples: { max: 9, add: '+ Add sample', blank: { t: '', url: '', img: '', d: '' }, f: [['t', 'Title', 'Example: Instagram revamp para sa isang cafe', 70], ['url', 'Link (Canva, Google Drive o live page)', 'https://', 500], ['img', 'Picture link (optional)', 'https:// link ng image', 500], ['d', 'Ano ang ginawa mo at ano ang nangyari?', 'Example: Gumawa ako ng 9 posts at bagong bio. Dumami ang inquiries.', 260, 1]] },
  reviews: { max: 6, add: '+ Add review', blank: { q: '', who: '', role: '' }, f: [['q', 'Sinabi ng client', 'Example: Ang bilis mag-reply at ang ganda ng output!', 420, 1], ['who', 'Pangalan', 'Example: Tin Santos', 60], ['role', 'Business o role', 'Example: Owner, Crumbs by Tin', 60]] }
};
const TOOL_SUGG = ['Canva', 'Meta Business Suite', 'CapCut', 'ChatGPT', 'Google Workspace', 'Google Sheets', 'Notion', 'Trello', 'Pahina Builder', 'Pahina Studio', 'Shopify', 'Zoom'];
function F(p, label, o = {}) {
  const v = pfGet(p) ?? '', id = 'pf-' + p.replace(/\./g, '-'), help = o.help ? `<small>${o.help}</small>` : '';
  if (o.ta) return `<label for="${id}">${label}<textarea id="${id}" data-p="${p}" rows="${o.rows || 4}" maxlength="${o.max || 500}" placeholder="${esc(o.ph || '')}">${esc(v)}</textarea>${help}</label>`;
  if (o.sel) return `<label for="${id}">${label}<select id="${id}" data-p="${p}">${o.sel.map(([k, t]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>${help}</label>`;
  return `<label for="${id}">${label}<input id="${id}" data-p="${p}" value="${esc(v)}" maxlength="${o.max || 120}" placeholder="${esc(o.ph || '')}"${o.list ? ` list="${o.list}"` : ''}${o.type ? ` type="${o.type}"` : ''}>${help}</label>`;
}
const CK = (p, label) => `<label class="check"><input type="checkbox" data-p="${p}" ${pfGet(p) !== false ? 'checked' : ''}>${label}</label>`;
function listHtml(k) {
  const L = LISTS[k], a = Array.isArray(PF.data[k]) ? PF.data[k] : (PF.data[k] = []);
  return a.map((it, i) => `<div class="pfi"><div class="pfih"><b>${i + 1}</b><span>${esc(it[L.f[0][0]] || 'Bago')}</span><button type="button" class="rm" data-rm="${k}" data-i="${i}">Remove</button></div>${L.f.map(([f, lb, ph, mx, ta]) => ta ? `<label>${lb}<textarea rows="2" data-l="${k}" data-i="${i}" data-f="${f}" maxlength="${mx}" placeholder="${esc(ph)}">${esc(it[f] || '')}</textarea></label>` : `<label>${lb}<input data-l="${k}" data-i="${i}" data-f="${f}" maxlength="${mx}" placeholder="${esc(ph)}" value="${esc(it[f] || '')}"></label>`).join('')}</div>`).join('') + (a.length < L.max ? `<button type="button" class="btn ghost sm" data-add="${k}">${L.add}</button>` : '');
}
function toolsHtml() {
  const t = Array.isArray(PF.data.tools) ? PF.data.tools : (PF.data.tools = []);
  return `<div class="tchips">${t.map((x, i) => `<span>${esc(x)}<button type="button" data-trm="${i}" aria-label="Remove ${esc(x)}">×</button></span>`).join('') || '<span class="mute" style="border:0;background:none;padding:0">Wala pa. Mag-add sa baba.</span>'}</div>
   <div class="tadd"><input id="pfTool" placeholder="I-type ang tool, tapos Add" maxlength="30"><button type="button" class="btn sm" id="pfToolAdd">Add</button></div>
   <div class="tsug">${TOOL_SUGG.filter(x => !t.includes(x)).map(x => `<button type="button" data-tadd="${esc(x)}">+ ${esc(x)}</button>`).join('')}</div>`;
}
function inqHtml() {
  if (!pfInq.length) return '<p class="mute" style="font-size:15px;margin:0">Wala pang inquiry. Pag may nag-message sa portfolio mo, dito lalabas.</p>';
  return pfInq.map(q => `<div class="inq"><div class="mch"><b>${esc(q.name)}</b><span class="mute" style="font-size:13px">${esc(fmtDate(q.at))}</span></div><div style="font-size:14px"><b>Contact:</b> ${esc(q.contact)}${q.service ? ` • <b>Need:</b> ${esc(q.service)}` : ''}</div><p style="margin:6px 0 10px;font-size:15px;white-space:pre-line">${esc(q.message)}</p><button type="button" class="btn sm ghost" data-idel="${q.id}">Delete</button></div>`).join('');
}
const sec = (n, title, body, open = true, sub = '') => `<details class="card pfs" ${open ? 'open' : ''}><summary><span class="n">${n}</span><span>${title}${sub ? `<small>${sub}</small>` : ''}</span></summary><div class="pfb">${body}</div></details>`;
function pfRenderForm() {
  const d = PF.data, PR = window.PFRender;
  $('#pfForm').innerHTML =
    sec(1, 'Pumili ng design', `<div class="tpls">${Object.entries(PR.TEMPLATES).map(([k, t]) => `<button type="button" class="tpl ${d.template === k ? 'on' : ''}" data-tpl="${k}"><span class="tv tv-${k}"><i></i><i></i><i></i></span><b>${t.n}</b><small>${esc(t.d)}</small></button>`).join('')}</div>
     <p style="font-weight:600;margin:14px 0 0">Kulay</p><div class="sw" id="pfAcc">${Object.entries(PR.ACC).map(([k, [a, b]]) => `<button type="button" data-pacc="${k}" class="${d.accent === k ? 'on' : ''}" style="background:linear-gradient(120deg,${a},${b})" aria-label="${k}"></button>`).join('')}</div>`) +
    sec(2, 'Ikaw at ang work mo', `${F('name', 'Pangalan', { ph: U.name, help: 'Blank = gagamitin ang pangalan mo sa Academy.', max: 60 })}
     ${F('title', 'Ano ang work mo?', { ph: 'Example: Social Media Manager', list: 'pfTitles', max: 60 })}
     <datalist id="pfTitles">${['Virtual Assistant', 'Social Media Manager', 'Website & Funnel Strategist', 'Short-form Video Editor', 'Customer Support VA', 'Executive Virtual Assistant', 'E-commerce Virtual Assistant', 'Real Estate Virtual Assistant'].map(t => `<option value="${t}">`).join('')}</datalist>
     ${F('headline', 'Isang linya kung paano ka nakakatulong', { ph: 'Example: I help cafes and salons get more bookings from Facebook and Instagram.', max: 160 })}
     ${F('about', 'Tungkol sa\'yo', { ta: 1, max: 1500, ph: 'Sino ka, sino ang tinutulungan mo, at bakit ka nila dapat i-hire. 3 to 5 sentences lang.' })}
     <div class="two">${F('location', 'Saan ka based?', { ph: 'Example: Cavite, Philippines', max: 60 })}${F('avail', 'Available ka ba?', { sel: Object.entries(PR.AVAIL) })}</div>
     ${CK('usePhoto', 'Gamitin ang photo ko sa Student ID')}${U.photo ? '' : '<small class="mute">Wala ka pang photo. Puwede kang mag-add sa Profile.</small>'}`) +
    sec(3, 'Services mo', `<p class="mute hint">Ano ang puwede mong gawin para sa client? Isa-isahin lang.</p><div id="pfl-services">${listHtml('services')}</div>`, true, `${(d.services || []).length} added`) +
    sec(4, 'Samples ng work mo', `<p class="mute hint">Wala pang client? Okay lang. Ilagay ang practice projects mo, like ang proof project sa Module 8.</p><div id="pfl-samples">${listHtml('samples')}</div>`, false, `${(d.samples || []).length} added`) +
    sec(5, 'Tools na gamit mo', `<div id="pfTools">${toolsHtml()}</div>`, false, `${(d.tools || []).length} added`) +
    sec(6, 'Rates mo', `<div class="two">${F('rates.hr', 'Per hour', { ph: 'Example: ₱250/hr', max: 40 })}${F('rates.pkg', 'Package o monthly', { ph: 'Example: From ₱12,000/month', max: 70 })}</div>${F('rates.note', 'Note (optional)', { ph: 'Example: 50% downpayment bago magsimula.', max: 220 })}<button type="button" class="btn ghost sm" data-go="rates">Hindi sure? Gamitin ang Rate calculator</button>`, false) +
    sec(7, 'Reviews ng clients', `<p class="mute hint">Totoong reviews lang. Kung wala pa, okay lang na blank muna.</p><div id="pfl-reviews">${listHtml('reviews')}</div>`, false, `${(d.reviews || []).length} added`) +
    sec(8, 'Paano ka makokontak', `${F('contact.book', 'Booking link (optional)', { ph: 'https://', help: 'Calendly, Google Calendar booking o Pahina Book link. Lalabas ang "Book a call" button.', max: 500 })}
     ${F('contact.msg', 'Messenger o FB page link (optional)', { ph: 'https://m.me/yourpage', max: 500 })}
     ${F('contact.email', 'Email (optional)', { ph: 'you@email.com', help: 'Makikita ito ng lahat, kaya work email ang mas okay.', max: 120 })}
     ${F('contact.profile', 'OnlineJobs, Upwork o LinkedIn profile (optional)', { ph: 'https://', max: 500 })}
     ${CK('inquiry', 'Lagyan ng inquiry form (dito sa Academy darating ang messages)')}
     ${CK('showCerts', 'Ipakita ang Pahina Academy certificates ko (may verify link)')}`, false) +
    `<div class="card"><h3>Inquiries</h3><p class="mute" style="font-size:14px;margin:4px 0 12px">Mga message galing sa portfolio mo. I-reply sila sa contact na binigay nila.</p><div id="pfInq">${inqHtml()}</div></div>`;
}
function pfRenderLive() {
  const live = PF.saved && PF.published;
  $('#pfLive').innerHTML = `<div class="mch"><b>Link ng portfolio mo</b>${live ? '<span class="tag ok">Live</span>' : PF.saved ? '<span class="tag l">Draft, private pa</span>' : '<span class="tag l">Hindi pa naka-save</span>'}</div>
   <div class="slug"><span>${esc(location.host)}/p/</span><input id="pfSlug" value="${esc(PF.slug)}" maxlength="40" aria-label="Link name" autocapitalize="off" autocorrect="off" spellcheck="false"></div>
   <small class="mute" style="font-size:13px;margin-top:-6px">Maliliit na letra, numbers at gitling (-) lang. Example: ana-reyes-va</small>
   <label class="check"><input type="checkbox" id="pfPub" ${PF.published ? 'checked' : ''}>I-publish (makikita ng kahit sino na may link)</label>
   <div class="rowbtns"><button class="btn" id="pfSave" ${pfDirty || !PF.saved ? '' : 'disabled'}>${pfDirty || !PF.saved ? 'Save' : 'Saved'}</button>${live ? `<button class="btn ghost" id="pfCopy">Copy link</button><a class="btn ghost" href="/p/${esc(PF.slug)}" target="_blank" rel="noopener">Open</a>` : ''}</div>`;
}
function pfMark() { pfDirty = true; const b = $('#pfSave'); if (b) { b.disabled = false; b.textContent = 'Save'; } pfPreview(); }
let pvT;
function pfPreview() { clearTimeout(pvT); pvT = setTimeout(() => { $('#pfFrame').srcdoc = window.PFRender.page(PF.data, { name: U.name, photo: U.photo, certs: myCerts(), slug: PF.slug, origin: location.origin, preview: true }); pfScale(); }, 250); }
function pfScale() {
  const sc = $('#pfScreen'), f = $('#pfFrame'); if (!sc.clientWidth) return;
  const w = pfDev === 'd' ? 1280 : 390, s = Math.min(1, sc.clientWidth / w);
  f.style.width = w + 'px'; f.style.height = Math.ceil(sc.clientHeight / s) + 'px'; f.style.transform = `scale(${s})`;
  sc.classList.toggle('phone', pfDev === 'm');
}
addEventListener('resize', () => { if (PF && $('#v-portfolio').classList.contains('on')) pfScale(); });
function applyPending() {
  if (!pending || !PF) return;
  const p = pending; pending = null;
  if (p.rates) { PF.data.rates = { ...(PF.data.rates || {}), ...p.rates }; toast('Nailagay na ang rate. I-check sa step 6, tapos Save.'); }
  if (p.title) {
    PF.data.title = p.title;
    if (!(PF.data.services || []).length) PF.data.services = p.services.map(n => ({ n, p: '', d: '' }));
    PF.data.tools = [...new Set([...(PF.data.tools || []), ...p.tools])];
    toast('Nailagay na ang title, services at tools mo. I-edit lang, tapos Save.');
  }
  pfDirty = true;
}
async function openPortfolio() {
  if (!PF) {
    $('#pfForm').innerHTML = '<div class="card">Saglit lang...</div>'; $('#pfLive').innerHTML = '';
    try {
      const r = await api('/portfolio');
      pfInq = r.inquiries || [];
      PF = r.portfolio ? { slug: r.portfolio.slug, published: r.portfolio.published, data: r.portfolio.data || {}, saved: true }
        : { slug: (slugify(U.name) || 'student') + '-' + (U.role === 'Social Media Manager' ? 'smm' : 'va'), published: false, saved: false,
            data: { template: 'midnight', accent: look.acc, title: ROLE_TITLE[U.role] || '', services: [{ n: '', p: '', d: '' }], samples: [], reviews: [], tools: [], rates: {}, contact: {}, inquiry: true, showCerts: true, usePhoto: true } };
    } catch (e) { $('#pfForm').innerHTML = `<div class="card">${esc(e.message)}</div>`; return; }
  }
  applyPending();
  pfRenderForm(); pfRenderLive(); pfPreview();
  $$('#pfDev button').forEach(b => b.classList.toggle('on', b.dataset.d === pfDev));
}
$('#pfForm').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.p) { pfSet(t.dataset.p, t.type === 'checkbox' ? t.checked : t.value); pfMark(); }
  else if (t.dataset.l) { const it = PF.data[t.dataset.l][+t.dataset.i]; it[t.dataset.f] = t.value; if (t.dataset.f === LISTS[t.dataset.l].f[0][0]) { const sp = t.closest('.pfi').querySelector('.pfih span'); if (sp) sp.textContent = t.value || 'Bago'; } pfMark(); }
});
$('#pfForm').addEventListener('change', e => { if (e.target.tagName === 'SELECT' && e.target.dataset.p) { pfSet(e.target.dataset.p, e.target.value); pfMark(); } });
function pfAddTool(v) { v = String(v || '').trim().slice(0, 30); if (!v) return; PF.data.tools = PF.data.tools || []; if (!PF.data.tools.includes(v) && PF.data.tools.length < 24) PF.data.tools.push(v); $('#pfTools').innerHTML = toolsHtml(); pfMark(); }
$('#pfForm').addEventListener('click', async e => {
  const tp = e.target.closest('[data-tpl]'); if (tp) { PF.data.template = tp.dataset.tpl; const ta = (window.PFRender.TEMPLATES[tp.dataset.tpl] || {}).acc; if (ta) { PF.data.accent = ta; $$('#pfAcc button').forEach(b => b.classList.toggle('on', b.dataset.pacc === ta)); } $$('#pfForm [data-tpl]').forEach(b => b.classList.toggle('on', b === tp)); pfMark(); return; }
  const ac = e.target.closest('[data-pacc]'); if (ac) { PF.data.accent = ac.dataset.pacc; $$('#pfAcc button').forEach(b => b.classList.toggle('on', b === ac)); pfMark(); return; }
  const ad = e.target.closest('[data-add]'); if (ad) { const k = ad.dataset.add; PF.data[k].push({ ...LISTS[k].blank }); $('#pfl-' + k).innerHTML = listHtml(k); const ins = $$(`#pfl-${k} .pfi`); const last = ins[ins.length - 1]; if (last) last.querySelector('input,textarea').focus(); pfMark(); return; }
  const rm = e.target.closest('[data-rm]'); if (rm) { const k = rm.dataset.rm; PF.data[k].splice(+rm.dataset.i, 1); $('#pfl-' + k).innerHTML = listHtml(k); pfMark(); return; }
  const tr = e.target.closest('[data-trm]'); if (tr) { PF.data.tools.splice(+tr.dataset.trm, 1); $('#pfTools').innerHTML = toolsHtml(); pfMark(); return; }
  const ta = e.target.closest('[data-tadd]'); if (ta) { pfAddTool(ta.dataset.tadd); return; }
  if (e.target.id === 'pfToolAdd') { pfAddTool($('#pfTool').value); return; }
  const del = e.target.closest('[data-idel]');
  if (del) { try { await api('/inquiry/delete', { id: +del.dataset.idel }); pfInq = pfInq.filter(q => q.id !== +del.dataset.idel); $('#pfInq').innerHTML = inqHtml(); } catch (err) { toast(err.message); } }
});
$('#pfForm').addEventListener('keydown', e => { if (e.target.id === 'pfTool' && e.key === 'Enter') { e.preventDefault(); pfAddTool(e.target.value); setTimeout(() => { const i = $('#pfTool'); if (i) i.focus(); }, 0); } });
$('#pfLive').addEventListener('input', e => {
  if (e.target.id === 'pfSlug') { const v = e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 40); if (v !== e.target.value) e.target.value = v; PF.slug = v; pfMark(); }
  if (e.target.id === 'pfPub') { PF.published = e.target.checked; pfMark(); }
});
$('#pfLive').addEventListener('change', e => { if (e.target.id === 'pfSlug') { const f = slugFix(e.target.value); if (f !== e.target.value) { e.target.value = f; PF.slug = f; pfPreview(); } } });
$('#pfLive').addEventListener('click', async e => {
  if (e.target.id === 'pfSave') {
    const b = e.target, fixed = slugFix(PF.slug);
    if (fixed !== PF.slug) { PF.slug = fixed; const si = $('#pfSlug'); if (si) si.value = fixed; }
    if (PF.slug.length < 3) { toast('Gawing at least 3 letters ang link mo.'); const si = $('#pfSlug'); if (si) si.focus(); return; }
    b.disabled = true; b.textContent = 'Saving...';
    try {
      const r = await api('/portfolio', { slug: PF.slug, published: PF.published, data: PF.data });
      PF.saved = true; pfDirty = false; pfMeta = { slug: r.slug, published: r.published };
      toast(r.published ? 'Saved at live na ang portfolio mo!' : 'Saved bilang draft. I-tick ang "I-publish" pag ready ka na.');
      pfRenderLive(); renderApps(); $('#badges') && render();
    } catch (err) { toast(err.message); b.disabled = false; b.textContent = 'Save'; }
  }
  if (e.target.id === 'pfCopy') { const u = `${location.origin}/p/${PF.slug}`; try { await navigator.clipboard.writeText(u); toast('Copied ang link mo!'); } catch (err) { toast(u); } }
});
$('#pfDev').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; pfDev = b.dataset.d; $$('#pfDev button').forEach(x => x.classList.toggle('on', x === b)); pfScale(); });
addEventListener('beforeunload', e => { if (pfDirty) { e.preventDefault(); e.returnValue = ''; } });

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
  [/portfolio/i, 'Nasa Toolkit tab ang Portfolio builder, bes! Punan lang ang mga box, makikita mo agad ang itsura, tapos i-tick ang "I-publish" para may sariling link ka na.'],
  [/niche/i, 'Try mo ang Niche finder sa Toolkit tab. 6 na madaling tanong lang, tapos sasabihin nito kung anong klase ng VA work ang bagay sa\'yo.'],
  [/cert|graduate|diploma/i, 'May module certificate ka pag natapos mo ang isang buong module, lalabas agad sa Certificate tab. Para sa full course certificate:\n1. Tapusin ang 8 modules\n2. Pumasa sa lahat ng situation quiz (3/4 pataas)\n3. I-submit ang Final Challenge\nPag approved ni levi, lalabas sa Certificate tab, may QR verify pa.'],
  [/quiz|pasa|bagsak|fail/i, 'Okay lang bumagsak, puwedeng mag-retake kahit ilang beses. Basahin ang explanation sa bawat maling sagot, doon talaga ang learning.'],
  [/presyo|price|singil|magkano/i, 'Gamitin ang Rate calculator sa Toolkit tab, bes! Ilagay lang ang gusto mong kitain at ilang oras ka magtatrabaho, lalabas ang tamang singil sa PHP at USD. Sample ranges lang ang nandoon, hindi guarantee. Nasa Module 8 Lesson 6 ang details.'],
  [/prompt|chatgpt|gemini|\bai\b/i, 'Use the Expert Prompt Studio in the Toolkit tab! Pick the work and task, fill in the brief, then tap "Build prompt." The Check tab shows which of the 7 parts your prompt is missing. Details are in the Module 8 bonus lesson.'],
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

// Used by hub.js (Foundation + Pahina Pro screens)
window.AppAPI = { api, toast, go, applyPL: () => applyPL(), isDone: id => done.has(id), markDone, user: () => U };

async function load() {
  try {
    const d = await api('/me');
    U = d.user; done = new Set(d.progress.map(p => p.lesson_id));
    quizzes = Object.fromEntries(d.quizzes.map(q => [q.lesson_id, q]));
    cert = d.certificate; subs = d.submissions;
    mcerts = d.moduleCerts || []; pfMeta = d.portfolio || null; PF = null; SIDX = null;
    look = { theme: U.theme || look.theme, acc: U.acc || look.acc }; applyLook();
    document.body.classList.remove('out');
    render();
    checkModuleCerts();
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
