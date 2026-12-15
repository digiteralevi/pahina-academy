// Screens for Part A (Digital Solutions Foundation: Mindset lessons, Workspace Guide, Cost Directory) and
// Part B (Pahina Pro). Loaded after app.js, which calls Hub.show(view, arg) and exposes window.AppAPI.
// Pro content never lives in this file: it is fetched from /api/pro/* which checks access on the server.
(() => {
const F = window.FOUNDATION;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const A = () => window.AppAPI;
const VIEWS = ['found', 'flesson', 'guide', 'costs', 'pro', 'plesson', 'ideas', 'comm', 'redeem'];
const lock = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const play = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const PRO_BADGE = '<span class="probadge">PRO</span>';
const ytId = v => { const m = String(v || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };

// Keep a redeem link's code until the student is signed in and enrolled.
if (/^#redeem\//.test(location.hash)) try { sessionStorage.setItem('pa-redeem', decodeURIComponent(location.hash.slice(8))); } catch (e) {}
const pendingCode = () => { try { return sessionStorage.getItem('pa-redeem') || ''; } catch (e) { return ''; } };

// ---------- shared bits ----------
let MEDIA = null; // foundation screenshots {shots:{key:{url,alt,marks}}}
async function media() {
  if (MEDIA) return MEDIA;
  try { MEDIA = await A().api('/guide-media'); } catch (e) { MEDIA = { shots: {}, lessons: {} }; }
  return MEDIA;
}
function shotHtml(m, label) {
  if (!m || !m.url) return `<div class="shot pending"><span aria-hidden="true">📷</span> Screenshot coming: ${esc(label)}</div>`;
  const marks = (m.marks || []).map(k => `<span class="mk" style="left:${+k.x}%;top:${+k.y}%">${+k.n}</span>`).join('');
  const notes = (m.marks || []).filter(k => k.t).map(k => `<li><b>${+k.n}</b> ${esc(k.t)}</li>`).join('');
  return `<figure class="shot"><div class="shotw"><img src="${esc(m.url)}" alt="${esc(m.alt || label)}" loading="lazy">${marks}</div>${notes ? `<figcaption><ol class="mkl">${notes}</ol></figcaption>` : `<figcaption>${esc(label)}</figcaption>`}</figure>`;
}
const linksHtml = links => `<ul class="olinks">${links.map(([l, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a></li>`).join('')}</ul>`;
const planTag = s => s === 'free' ? '<span class="tag ok">Free</span>' : s === 'paid' ? '<span class="tag paid">Paid</span>' : '<span class="tag">Free + Paid plans</span>';
function bindChecks(prefix) {
  $$('.hchk').forEach(c => { const k = prefix + c.dataset.k; c.checked = localStorage.getItem(k) === '1'; c.addEventListener('change', () => localStorage.setItem(k, c.checked ? '1' : '0')); });
}

// ---------- PART A: Foundation hub ----------
function renderFound() {
  const done = A().isDone;
  const ld = F.lessons.filter(l => done(l.id)).length, gd = F.guides.filter(g => done('g-' + g.id)).length + (done('g-deploy') ? 1 : 0);
  $('#v-found .wrap').innerHTML = `
  <span class="tag">Free • Part A</span>
  <h1 style="margin-top:10px">Digital Solutions Foundation</h1>
  <p class="mute" style="max-width:62ch">Ang foundation bago ka mag-build: tamang mindset, ang accounts na kailangan mo, at paano nagiging live ang isang project. Step by step, para sa complete beginners.</p>
  <div class="hstats"><div><b>${ld}/${F.lessons.length}</b><span>Mindset lessons</span></div><div><b>${gd}/${F.guides.length + 1}</b><span>Setup guides</span></div></div>
  <p class="sec">The Digital Solutions Mindset • 5 lessons</p>
  <ul class="lessons hl">${F.lessons.map((l, i) => `<li class="${done(l.id) ? 'd' : ''}"><button data-go="flesson/${l.id}"><span class="ic">${done(l.id) ? '✓' : ''}</span>${i + 1}. ${esc(l.t)}<span class="t">${done(l.id) ? 'Done' : l.min + ' min'}</span></button></li>`).join('')}</ul>
  <p class="sec">Digital Workspace &amp; Account Setup Guide</p>
  <p class="mute" style="font-size:15px;margin-top:-6px">Gawin in order. Bawat guide: ano ito, bakit kailangan, free o paid, exact steps, common mistakes at security.</p>
  <div class="ggrid">${F.guides.map(g => `<button class="gcard" data-go="guide/${g.id}" style="--gc:${g.color}"><span class="gn">${g.n}</span><b>${esc(g.name)}</b><span class="mute">${esc(g.tag)}</span>${done('g-' + g.id) ? '<span class="tag ok">Done</span>' : planTag(g.plan.status)}</button>`).join('')}
   <button class="gcard wf" data-go="guide/deploy"><span class="gn">★</span><b>Main workflow</b><span class="mute">AI → files → GitHub → Vercel, plus Cloudflare Pages at Netlify</span>${done('g-deploy') ? '<span class="tag ok">Done</span>' : '<span class="tag">Do this last</span>'}</button></div>
  <p class="sec">Reference</p>
  <button class="card cdl" data-go="costs"><b>Cost &amp; Requirements Directory</b><span class="mute">Libre ba o may bayad? One-time o monthly? Ano ang kailangan bago mag-sign up? Last verified ${esc(F.costs.verified)}.</span><span class="ago">Buksan →</span></button>
  <div class="card procta"><div>${PRO_BADGE}<h3 style="margin:8px 0 4px">Next level: Pahina Pro</h3><p class="mute" style="margin:0">From idea to published app: build gamit ang AI, i-deploy, at i-publish sa Google Play. ₱499 one-time.</p></div><button class="btn" data-go="pro">Tingnan ang Pahina Pro</button></div>`;
}

function renderFLesson(id) {
  const i = F.lessons.findIndex(l => l.id === id);
  if (i < 0) return 'found';
  const l = F.lessons[i], nxt = F.lessons[i + 1], done = A().isDone(l.id);
  $('#v-flesson .wrap').innerHTML = `<div class="grid2" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr);margin-top:14px">
   <article class="lsn">
    <div class="crumb"><a href="#found">Digital Solutions Foundation</a> • Mindset Lesson ${i + 1} of ${F.lessons.length}</div>
    <h1>${esc(l.t)}</h1>
    <div class="key">${esc(l.key)}</div>
    ${l.body}
    <p class="vlab">Your action</p>
    ${l.actions.map((a, k) => `<label class="check"><input type="checkbox" class="hchk" data-k="${l.id}-${k}">${esc(a)}</label>`).join('')}
    <div class="navrow"><button class="btn ghost" data-go="found">← Foundation</button><button class="btn" id="fDone">${done ? (nxt ? 'Next lesson' : 'Workspace Guide') : 'Mark complete'} →</button></div>
   </article>
   <aside class="side"><div class="card"><h3>Sa lesson na 'to</h3><ol style="padding-left:20px;margin:10px 0 0;font-size:15px"><li>What is it?</li><li>Why does it matter?</li><li>How do you do it?</li><li>Real example</li><li>Your turn</li></ol></div>
   <div class="card"><h3>Next steps</h3><p style="font-size:15px;margin:0">Pagkatapos ng 5 lessons, gawin ang <a href="#guide/google">Workspace Guide</a> para ma-setup ang accounts mo.</p></div></aside></div>`;
  A().applyPL();
  bindChecks('pa-act-');
  $('#fDone').onclick = async () => { await A().markDone(l.id); A().go(nxt ? 'flesson/' + nxt.id : 'guide/google'); };
}

async function renderGuide(id) {
  const wrap = $('#v-guide .wrap');
  if (id === 'deploy') {
    const w = F.workflow, done = A().isDone('g-deploy');
    wrap.innerHTML = `<article class="lsn guide"><div class="crumb"><a href="#found">Workspace Guide</a> • Main workflow</div><h1>${esc(w.name)}</h1><p class="mute">${esc(w.tag)}</p>${w.body}
     <div class="navrow"><button class="btn ghost" data-go="found">← Foundation</button><button class="btn" id="gDone">${done ? 'Done ✓' : 'Mark as done'}</button></div></article>`;
    A().applyPL();
    $('#gDone').onclick = async () => { await A().markDone('g-deploy'); A().toast('Nice! Tapos mo na ang workflow.'); renderGuide('deploy'); };
    return;
  }
  const i = F.guides.findIndex(g => g.id === id);
  if (i < 0) return 'found';
  const g = F.guides[i], nxt = F.guides[i + 1], m = await media();
  const slots = g.steps.map((s, k) => s.shot ? k + 1 : 0).filter(Boolean), have = slots.filter(n => m.shots['g-' + g.id + '-' + n]).length;
  const done = A().isDone('g-' + g.id);
  wrap.innerHTML = `<article class="lsn guide" style="--gc:${g.color}">
   <div class="crumb"><a href="#found">Workspace Guide</a> • ${g.n} of ${F.guides.length}</div>
   <h1>${esc(g.name)}</h1><p class="mute" style="margin-top:-6px">${esc(g.tag)}</p>
   <div class="gmeta">${planTag(g.plan.status)}<span class="tag l">Screenshots: ${have} of ${slots.length} added</span></div>
   <h3><span>1</span>What is it?</h3><p>${g.what}</p>
   <h3><span>2</span>Why do you need it?</h3><p>${g.why}</p>
   <h3><span>3</span>Free or paid?</h3><div class="callout">${g.plan.text} <a href="${esc(g.plan.link)}" target="_blank" rel="noopener">Official pricing/limits ↗</a></div>
   <h3><span>4</span>Anong account ang gagawin</h3><p>${g.account}</p>
   <h3><span>5</span>Step by step</h3>
   <ol class="gsteps">${g.steps.map((s, k) => `<li><b>${s.t}</b><div>${s.d}</div>${s.shot ? shotHtml(m.shots['g-' + g.id + '-' + (k + 1)], s.shot) : ''}</li>`).join('')}</ol>
   <h3><span>6</span>Sa totoong project</h3>${g.use}
   <h3><span>7</span>Common mistakes</h3><ul>${g.mistakes.map(x => `<li>${x}</li>`).join('')}</ul>
   <h3><span>8</span>Security reminders</h3><ul class="sec-list">${g.security.map(x => `<li>${x}</li>`).join('')}</ul>
   <h3><span>9</span>Official links</h3>${linksHtml(g.links)}
   <div class="navrow"><button class="btn ghost" data-go="found">← Foundation</button><button class="btn" id="gDone">${done ? (nxt ? 'Next: ' + esc(nxt.name) : 'Next: Main workflow') : 'Mark as done'} →</button></div>
  </article>`;
  A().applyPL();
  $('#gDone').onclick = async () => { await A().markDone('g-' + g.id); A().go('guide/' + (nxt ? nxt.id : 'deploy')); };
}

function renderCosts() {
  const c = F.costs, cats = [...new Set(c.rows.map(r => r.cat))];
  const draw = cat => c.rows.filter(r => !cat || r.cat === cat).map(r => `<tr><td data-l="Platform"><b>${esc(r.p)}</b><br><span class="mute" style="font-size:13px">${esc(r.cat)}</span></td><td data-l="Purpose">${esc(r.purpose)}</td><td data-l="Free o paid">${esc(r.status)}</td><td data-l="Current known fees">${esc(r.fee)}</td><td data-l="Recurring?">${esc(r.recur)}</td><td data-l="Kailangan bago mag-sign up">${esc(r.need)}</td><td data-l="Official link"><a href="${esc(r.link)}" target="_blank" rel="noopener">Pricing/docs ↗</a></td></tr>`).join('');
  $('#v-costs .wrap').innerHTML = `<div class="crumb"><a href="#found">Digital Solutions Foundation</a></div>
  <h1>Cost &amp; Requirements Directory</h1>
  <p class="mute" style="max-width:70ch">${esc(c.note)}</p>
  <p><span class="tag">Last verified: ${esc(c.verified)}</span></p>
  <div class="fchips" id="costChips"><button class="on" data-cat="">All</button>${cats.map(x => `<button data-cat="${esc(x)}">${esc(x)}</button>`).join('')}</div>
  <div class="card" style="padding:6px 16px;margin-top:12px"><div class="scroll"><table class="stack ctable"><thead><tr><th>Platform</th><th>Purpose</th><th>Free o paid</th><th>Current known fees</th><th>Recurring?</th><th>Kailangan bago mag-sign up</th><th>Official</th></tr></thead><tbody id="costBody">${draw('')}</tbody></table></div></div>
  <p class="mute" style="font-size:14px">Walang presyo dito na "forever." Bago mag-quote kay client, buksan ang official link at i-check ang presyo sa bansa at currency mo.</p>`;
  $('#costChips').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; $$('#costChips button').forEach(x => x.classList.toggle('on', x === b)); $('#costBody').innerHTML = draw(b.dataset.cat); };
}

// ---------- PART B: Pahina Pro ----------
let CAT = null;
async function catalog(force) {
  if (CAT && !force) return CAT;
  CAT = await A().api('/pro/catalog');
  return CAT;
}
const proDone = (id, kind) => CAT && CAT.progress.some(p => p.lesson_id === id && p.kind === kind);

async function renderPro() {
  const wrap = $('#v-pro .wrap');
  wrap.innerHTML = '<p class="mute">Loading Pahina Pro...</p>';
  let c;
  try { c = await catalog(true); } catch (e) { wrap.innerHTML = `<p>${esc(e.message)}</p>`; return; }
  const total = c.modules.reduce((a, m) => a + m.lessons.length, 0);
  const vs = c.videoStats;
  const head = `<div class="prohero">${PRO_BADGE}<h1>${esc(c.title)}</h1><p>${esc(c.tagline)}</p>
   <div class="prometa"><span class="price">${esc(c.price.label)}</span><span>${c.modules.length} modules • ${total} lessons</span><span>${play} ${vs.recorded} of ${vs.total} videos recorded</span></div></div>`;
  const outline = c.modules.map(m => `<details class="pmod" ${c.access ? '' : ''}><summary><span class="pmn">M${m.n}</span><span><b>${esc(m.t)}</b>${m.major ? ' <span class="tag">Major video module</span>' : ''}<br><span class="mute" style="font-size:14px">${esc(m.d)}</span></span></summary>
     <ul class="plist">${m.lessons.map(l => {
       const r = proDone(l.id, 'read'), v = proDone(l.id, 'video');
       const st = !c.access ? lock : `${r ? '<span class="tag ok">Read</span>' : ''}${l.hasVideo ? (v ? '<span class="tag ok">Video ✓</span>' : `<span class="tag">${play} Video</span>`) : '<span class="tag l">Video soon</span>'}`;
       return `<li>${c.access ? `<a href="#plesson/${l.id}">${esc(l.t)}</a>` : `<span>${esc(l.t)}</span>`}<span class="pst">${st}</span></li>`;
     }).join('')}</ul></details>`).join('');
  if (!c.access) {
    const code = pendingCode();
    wrap.innerHTML = head + `<div class="grid2" style="margin-top:18px">
     <div><p class="sec">Kasama sa Pahina Pro</p><ul class="incl">${c.includes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="callout"><b>Honest status:</b> Video-based ang Pahina Pro. Sa ngayon, <b>${vs.recorded} of ${vs.total}</b> lesson videos pa lang ang naka-record. Ready na ngayon: written step-by-step guides, prompts, checklists, sample files, App Idea Library at community directory. Idinadagdag ang videos habang nire-record, kasama na sa ₱499 mo.</div>
      <p class="sec">Course outline</p>${outline}</div>
     <div style="display:grid;gap:16px;align-content:start">
      <div class="card"><h3>Paano bumili</h3><div class="payinfo">${c.payInfo ? esc(c.payInfo).replace(/\n/g, '<br>') : 'Bilhin ang Pahina Pro sa Digitera shop o i-message si levi. GCash o Maya. Pagka-confirm ng payment, makakatanggap ka ng <b>Pro access code</b>.'}</div></div>
      <div class="card"><h3>May access code ka na?</h3><p class="mute" style="font-size:15px">Ganito ang itsura: PRO-ABCD-EFGH. Mapupunta ang Pro sa Google account na naka-sign in ngayon (${esc(A().user().email)}).</p>
       <form id="rdm" style="display:grid;gap:10px"><input id="rdmCode" placeholder="PRO-XXXX-XXXX" autocomplete="off" autocapitalize="characters" value="${esc(code)}" maxlength="20"><button class="btn">Unlock Pahina Pro</button></form></div>
      <div class="card"><h3>Free muna?</h3><p class="mute" style="font-size:15px;margin-bottom:12px">Ang Digital Solutions Foundation at Workspace Guide ay libre para sa lahat ng students.</p><button class="btn ghost" data-go="found">Open Foundation</button></div>
     </div></div>`;
    $('#rdm').onsubmit = async e => {
      e.preventDefault();
      const b = e.target.querySelector('button'); b.disabled = true;
      try { await A().api('/pro/redeem', { code: $('#rdmCode').value }); try { sessionStorage.removeItem('pa-redeem'); } catch (er) {} A().toast('Unlocked! Welcome sa Pahina Pro. 🎉'); renderPro(); }
      catch (er) { A().toast(er.message); b.disabled = false; }
    };
    return;
  }
  const read = c.progress.filter(p => p.kind === 'read').length, vids = c.progress.filter(p => p.kind === 'video').length;
  wrap.innerHTML = head + `<div class="hstats"><div><b>${read}/${total}</b><span>guides read</span></div><div><b>${vids}/${vs.recorded}</b><span>recorded videos watched</span></div></div>
   <div class="ptools"><button class="card ptool" data-go="ideas"><b>App Idea Library</b><span class="mute">30 ideas, searchable</span></button><button class="card ptool" data-go="comm"><b>Communities &amp; testers</b><span class="mute">PH dev communities + templates</span></button>
   <a class="card ptool" href="/api/pro/print/play-checklist" target="_blank" rel="noopener"><b>Google Play Publishing Checklist</b><span class="mute">Save as PDF</span></a>
   <a class="card ptool" href="/api/pro/print/testing-checklist" target="_blank" rel="noopener"><b>App Testing Checklist</b><span class="mute">Save as PDF</span></a>
   <a class="card ptool" href="/api/pro/print/planning-worksheet" target="_blank" rel="noopener"><b>App Planning Worksheet</b><span class="mute">Save as PDF</span></a>
   <button class="card ptool" data-go="costs"><b>Cost &amp; Requirements</b><span class="mute">Play Console, Apple, hosting, AI tools</span></button></div>
   <p class="sec">Modules</p>${outline}`;
  const first = c.modules[0].lessons.find(l => !proDone(l.id, 'read'));
  $$('#v-pro details.pmod').forEach((d, i) => { if (i === 0 || (first && d.querySelector(`a[href="#plesson/${first.id}"]`))) d.open = true; });
}

async function renderPLesson(id) {
  const wrap = $('#v-plesson .wrap');
  wrap.innerHTML = '<p class="mute">Loading lesson...</p>';
  let d;
  try { d = await A().api('/pro/lesson/' + encodeURIComponent(id)); }
  catch (e) { if (e.status === 403) { A().toast('Pahina Pro lesson ito. Unlock muna.'); A().go('pro'); return; } wrap.innerHTML = `<p>${esc(e.message)}</p>`; return; }
  try { await catalog(); } catch (e) {}
  const l = d.lesson, all = CAT ? CAT.modules.flatMap(m => m.lessons) : [], idx = all.findIndex(x => x.id === l.id), nxt = all[idx + 1], prv = all[idx - 1];
  const vid = ytId(l.video), read = proDone(l.id, 'read'), watched = proDone(l.id, 'video');
  const res = (l.resources || []).map(r => { const [k, n] = r.split(':'); return k === 'doc' ? `<a class="btn sm ghost" href="/api/pro/print/${esc(n)}" target="_blank" rel="noopener">${esc(n.replace(/-/g, ' '))} (PDF)</a>` : `<a class="btn sm ghost" href="/api/pro/file/${esc(n)}" download>${esc(n.replace(/^pila-/, ''))}</a>`; }).join('');
  wrap.innerHTML = `<div class="grid2" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr);margin-top:14px">
  <article class="lsn pro">
   <div class="crumb">${PRO_BADGE} <a href="#pro">Pahina Pro</a> • Module ${d.module.n}: ${esc(d.module.t)}</div>
   <h1>${esc(l.t)}</h1>
   <div class="gmeta">${read ? '<span class="tag ok">Guide read</span>' : ''}${vid ? (watched ? '<span class="tag ok">Video complete</span>' : `<span class="tag">${play} Video ready</span>`) : '<span class="tag l">Video not recorded yet</span>'}<span class="tag l">${l.min} min</span></div>
   ${vid ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?rel=0" title="${esc(l.t)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : `<div class="callout novid"><b>Wala pang recorded video ang lesson na ito.</b> Ready na ngayon ang written guide, demo steps, prompts at checklist sa baba. Lalabas dito ang screen-recorded video kapag na-upload na.</div>`}
   <p class="vlab">Learning objective</p><p>${l.objective}</p>
   ${l.accounts && l.accounts.length ? `<p class="vlab">Required accounts</p><ul>${l.accounts.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
   ${l.prep && l.prep.length ? `<p class="vlab">Preparation</p><ul>${l.prep.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
   <p class="vlab">Guide</p>${l.body}
   ${l.steps && l.steps.length ? `<p class="vlab">Step-by-step demonstration</p><ol class="gsteps">${l.steps.map(s => `<li><b>${s.t}</b>${s.d ? `<div>${s.d}</div>` : ''}</li>`).join('')}</ol>` : ''}
   ${(l.shots || []).length ? `<p class="vlab">Screenshots</p>${l.shots.map((s, i) => shotHtml(d.shots[`s-${l.id}-${i + 1}`], s)).join('')}` : ''}
   ${(l.prompts || []).map(p => `<p class="vlab">Copy-paste prompt: ${esc(p.t)}</p><div class="pbox"><button class="copy" type="button">Copy</button><pre class="prompt">${esc(p.p)}</pre></div>`).join('')}
   ${l.expected ? `<p class="vlab">Expected result</p><div class="callout ok">${l.expected}</div>` : ''}
   ${l.trouble && l.trouble.length ? `<p class="vlab">Troubleshooting</p><div class="scroll"><table class="tbl"><thead><tr><th>Problema</th><th>Gawin</th></tr></thead><tbody>${l.trouble.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td></tr>`).join('')}</tbody></table></div>` : ''}
   ${l.checklist && l.checklist.length ? `<p class="vlab">Completion checklist</p>${l.checklist.map((x, k) => `<label class="check"><input type="checkbox" class="hchk" data-k="${l.id}-${k}">${x}</label>`).join('')}` : ''}
   ${l.links && l.links.length ? `<p class="vlab">Official links</p>${linksHtml(l.links)}` : ''}
   <div class="navrow">${prv ? `<button class="btn ghost" data-go="plesson/${prv.id}">← Previous</button>` : '<button class="btn ghost" data-go="pro">← Pahina Pro</button>'}
    <button class="btn" id="pRead">${read ? (nxt ? 'Next lesson →' : 'Back to Pahina Pro') : 'Mark guide as read →'}</button></div>
  </article>
  <aside class="side">
   <div class="card"><h3>Downloads</h3><div class="dls"><a class="btn sm" href="/api/pro/print/${esc(l.id)}" target="_blank" rel="noopener">Step-by-step guide (PDF)</a>${res}</div><p class="mute" style="font-size:13px;margin:10px 0 0">Bubukas ang guide sa bagong tab. I-tap ang "Save as PDF."</p></div>
   <div class="card"><h3>Video</h3>${vid ? `<p style="font-size:15px">${watched ? 'Tapos mo na ang video. 🎉' : 'Panoorin ang buong video, tapos i-mark as watched.'}</p>${watched ? '' : '<button class="btn sm" id="pVid">Mark video as watched</button>'}` : '<p style="font-size:15px;margin:0">Hindi pa naka-record. Hindi ito mamamarkahan na video-complete hangga\'t wala pang totoong video.</p>'}</div>
   <div class="card"><h3>May tanong?</h3><p style="font-size:15px;margin:0">Tap ang <b>Ask Bes</b>, o i-post sa community mo (tingnan ang <a href="#comm">directory</a>).</p></div>
  </aside></div>`;
  A().applyPL();
  bindChecks('pa-pro-');
  const mark = async kind => { try { await A().api('/pro/progress', { lessonId: l.id, kind }); CAT.progress.push({ lesson_id: l.id, kind }); } catch (e) { A().toast(e.message); throw e; } };
  $('#pRead').onclick = async () => { if (!read) { try { await mark('read'); } catch (e) { return; } } if (read || nxt) A().go(nxt ? 'plesson/' + nxt.id : 'pro'); else A().go('pro'); };
  const pv = $('#pVid'); if (pv) pv.onclick = async () => { try { await mark('video'); A().toast('Video marked as complete.'); renderPLesson(l.id); } catch (e) {} };
}

let IDEAS = null;
async function renderIdeas() {
  const wrap = $('#v-ideas .wrap');
  if (!IDEAS) {
    wrap.innerHTML = '<p class="mute">Loading...</p>';
    try { IDEAS = await A().api('/pro/ideas'); } catch (e) { if (e.status === 403) { A().go('pro'); return; } wrap.innerHTML = `<p>${esc(e.message)}</p>`; return; }
  }
  const cats = IDEAS.categories, catName = Object.fromEntries(cats);
  wrap.innerHTML = `<div class="crumb">${PRO_BADGE} <a href="#pro">Pahina Pro</a> • Module 2</div><h1>App Idea Library</h1>
   <p class="mute" style="max-width:70ch">${IDEAS.ideas.length} realistic app ideas. Hindi lahat kayang gawin nang walang backend o walang bayad na services: basahin palagi ang "Limitations."</p>
   <div class="ifilters"><input id="iq" type="search" placeholder="Search: booking, inventory, teacher..." aria-label="Search ideas">
    <select id="icat" aria-label="Category"><option value="">All categories</option>${cats.map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select>
    <select id="ilvl" aria-label="Difficulty"><option value="">All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
   <p class="mute" id="icount" style="font-size:14px"></p><div class="igrid" id="ilist"></div>`;
  const draw = () => {
    const q = $('#iq').value.trim().toLowerCase(), cat = $('#icat').value, lvl = $('#ilvl').value;
    const list = IDEAS.ideas.filter(x => (!cat || x.cat === cat) && (!lvl || x.level === lvl) && (!q || JSON.stringify(x).toLowerCase().includes(q)));
    $('#icount').textContent = `${list.length} idea${list.length === 1 ? '' : 's'}`;
    $('#ilist').innerHTML = list.map(x => `<details class="idea"><summary><span class="tag ${x.level === 'Beginner' ? 'ok' : x.level === 'Advanced' ? 'paid' : ''}">${esc(x.level)}</span><b>${esc(x.name)}</b><span class="mute">${esc(catName[x.cat])} • ${esc(x.type)}</span></summary>
      <dl><dt>Target user</dt><dd>${esc(x.user)}</dd><dt>Problem</dt><dd>${esc(x.problem)}</dd><dt>Main features</dt><dd>${x.features.map(esc).join(' • ')}</dd><dt>Suggested app type</dt><dd>${esc(x.type)}</dd><dt>Suggested tech</dt><dd>${esc(x.tech)}</dd><dt>Required accounts</dt><dd>${x.accounts.map(esc).join(', ')}</dd><dt>Hosting / publishing</dt><dd>${esc(x.hosting)}</dd><dt>Limitations / risks</dt><dd class="risk">${esc(x.limits)}</dd></dl></details>`).join('') || '<p class="mute">Walang tugma. Try ng ibang salita.</p>';
  };
  ['iq', 'icat', 'ilvl'].forEach(k => $('#' + k).addEventListener('input', draw));
  draw();
}

let COMM = null;
async function renderComm() {
  const wrap = $('#v-comm .wrap');
  if (!COMM) {
    wrap.innerHTML = '<p class="mute">Loading...</p>';
    try { COMM = await A().api('/pro/communities'); } catch (e) { if (e.status === 403) { A().go('pro'); return; } wrap.innerHTML = `<p>${esc(e.message)}</p>`; return; }
  }
  wrap.innerHTML = `<div class="crumb">${PRO_BADGE} <a href="#pro">Pahina Pro</a> • Module 9</div><h1>Communities &amp; testers directory</h1>
   <div class="callout"><b>Respect rules:</b> Give first, sundin ang rules ng bawat group, walang spam, walang biniling reviews o testers, at walang "opt-in lang" na hindi naman nagte-test. Ang info dito ay base sa public pages ng bawat community; i-check ang current na links at rules nila bago sumali.</div>
   <div class="clist">${COMM.communities.map(c => `<details class="idea"><summary><b>${esc(c.name)}</b><span class="mute">${esc(c.kind)}</span></summary>
    <dl><dt>Members</dt><dd>${esc(c.members)}</dd><dt>Ano ang matututunan</dt><dd>${esc(c.learn)}</dd><dt>Paano sumali</dt><dd>${esc(c.join)}</dd><dt>Paano mag-introduce</dt><dd>${esc(c.intro)}</dd><dt>Paano humingi ng feedback</dt><dd>${esc(c.feedback)}</dd><dt>Legit testers</dt><dd>${esc(c.testers)}</dd><dt>Rules</dt><dd>${esc(c.rules)}</dd></dl>
    <a class="btn sm ghost" href="${esc(c.url)}" target="_blank" rel="noopener">Open ${esc(c.name)} ↗</a></details>`).join('')}</div>
   <p class="sec">Templates</p>${COMM.templates.map(t => `<p class="vlab">${esc(t.t)}</p><div class="pbox"><button class="copy" type="button">Copy</button><pre class="prompt">${esc(t.p)}</pre></div>`).join('')}`;
}

// ---------- entry ----------
window.Hub = {
  views: VIEWS,
  // Returns a view name to switch to instead (redirect), or nothing.
  show(v, arg) {
    if (v === 'redeem') { if (arg) try { sessionStorage.setItem('pa-redeem', decodeURIComponent(arg)); } catch (e) {} setTimeout(() => A().go('pro'), 0); return 'pro'; }
    if (v === 'found') renderFound();
    if (v === 'flesson') return renderFLesson(arg);
    if (v === 'guide') { renderGuide(arg).then(r => { if (r) A().go(r); }); }
    if (v === 'costs') renderCosts();
    if (v === 'pro') renderPro();
    if (v === 'plesson') renderPLesson(arg);
    if (v === 'ideas') renderIdeas();
    if (v === 'comm') renderComm();
  },
  // For the search box in app.js
  searchItems() {
    const strip = h => String(h || '').replace(/<[^>]+>/g, ' ');
    return [
      { ty: 'Page', n: 'Digital Solutions Foundation', d: 'Free: 5 Mindset lessons + Workspace Guide', go: 'found', kw: 'mindset workspace setup accounts' },
      { ty: 'Page', n: 'Pahina Pro', d: 'From Idea to Published App • ₱499', go: 'pro', kw: 'app builder play store android pwa pro video' },
      { ty: 'Page', n: 'Cost & Requirements Directory', d: 'Free o paid, fees, requirements', go: 'costs', kw: 'presyo price fee google play apple hosting' },
      ...F.lessons.map((l, i) => ({ ty: 'Lesson', n: l.t, d: `Foundation • Mindset ${i + 1}`, go: 'flesson/' + l.id, kw: strip(l.body) })),
      ...F.guides.map(g => ({ ty: 'Guide', n: g.name + ' setup', d: g.tag, go: 'guide/' + g.id, kw: g.what + ' ' + g.steps.map(s => s.t).join(' ') })),
      { ty: 'Guide', n: F.workflow.name, d: F.workflow.tag, go: 'guide/deploy', kw: 'deploy github vercel cloudflare netlify' }
    ];
  }
};
})();
