// Expert Prompt Studio: in-app Toolkit tool (#prompts). Built from Levi's Expert Prompt Studio.
// The instant builder and quick check run in the browser. "AI" buttons use /api/studio (Workers AI, daily limit per student).
(() => {
const D = window.PSTUDIO || [];
const LIB = 'pa-studio-lib', DRAFT = 'pa-studio-draft', COLS = 'pa-studio-cols';
const DEF_COLS = ['Client work', 'Ads at captions', 'SOPs'];
let X = null, root = null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };

const ICO = {
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  copy: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  va: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  business: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  education: '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  custom: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
};
const svg = (p, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

const MODES = [
  { id: 'specific', n: 'Ready to use', d: "Kumpleto na para sa project na 'to. I-paste at gamitin agad." },
  { id: 'reusable', n: 'Reusable template', d: 'May {{BLANKS}} para magamit ulit sa ibang client o campaign.' },
  { id: 'workflow', n: 'Step-by-step workflow', d: 'Buong proseso: stages, prompt sa bawat stage at quality check.' }
];
const CORE = [
  { id: 'projectName', l: 'Project o client', p: 'Halimbawa: Crumbs by Tin, December promo', v: 'PROJECT' },
  { id: 'objective', l: 'Ano ang goal?', p: 'Halimbawa: Ma-announce ang ube cheese pandesal at makakuha ng pre-orders bago mag-Thursday', ta: 1, v: 'GOAL' },
  { id: 'productDetails', l: 'Product o service details', p: 'Ano ang ibinebenta, magkano, paano mag-order, ano ang kakaiba', ta: 1, v: 'PRODUCT_DETAILS' },
  { id: 'audience', l: 'Sino ang audience?', p: 'Halimbawa: Working moms sa QC, 25 to 40, nag-o-order para sa baon', v: 'AUDIENCE' },
  { id: 'brandInfo', l: 'Business o brand info', p: 'Halimbawa: Home bakery sa QC, pre-order lang, 3 years na', v: 'BRAND' },
  { id: 'styleTone', l: 'Tono o style', p: 'Halimbawa: Casual Taglish, parang nagme-Messenger sa kakilala', v: 'TONE' },
  { id: 'restrictions', l: 'Bawal o limits', p: 'Halimbawa: Walang emoji, walang "indulge," huwag mag-imbento ng promo', v: 'RESTRICTIONS' },
  { id: 'additionalContext', l: 'Dagdag na context (optional)', p: 'Kahit ano pang kailangang malaman ng AI', ta: 1, v: 'EXTRA_CONTEXT' }
];
const PARTS = [
  { k: 'Role', re: /\b(you are|act as|as an? (expert|senior|professional)|ikaw (ay|ang)|bilang isang)\b|^role\s*:/im, tip: 'Sabihin kung sino ang AI. Halimbawa: "Ikaw ay SMM ng isang home bakery sa QC."' },
  { k: 'Context', re: /^context\s*:|\b(customers?|audience|target market|my client|negosyo|business|brand|ibinebenta)\b/im, min: 140, tip: 'Ibigay ang business, customers, presyo at kung ano ang nangyayari ngayon.' },
  { k: 'Task', re: /^task\s*:|\b(write|create|draft|make|generate|design|plan|summari[sz]e|gumawa|sumulat|gawan|isulat|ayusin)\b/im, tip: 'Isang malinaw na trabaho lang. Halimbawa: "Sumulat ng FB caption para sa bagong product."' },
  { k: 'Format', re: /^format\s*:|\b(\d+\s*(versions?|lines?|words?|bullets?|steps?|sections?|captions?|scenes?|options?)|table|bullet|numbered|max(imum)?)\b/im, tip: 'Sabihin ang itsura ng sagot: ilang versions, gaano kahaba, list o table.' },
  { k: 'Constraints', re: /^constraints?\s*:|\b(don'?t|do not|avoid|never|huwag|bawal|walang|no (emojis?|hashtags?|jargon))\b/im, tip: 'Ilista ang bawal: mga salita, emoji, imbentong presyo o claims.' },
  { k: 'Example', re: /^(example|halimbawa)\b|\b(for example|sample|like this|ganito ang tono|reference|tone and style|tono at style)\b|"[^"\n]{25,}"/im, tip: 'Mag-paste ng 1 sample ng tono na gusto mo, kung meron.' },
  { k: 'Iterate', re: /\b(ask me|tanungin mo|before you answer|bago ka sumagot|questions? (if|kung)|revise|i-revise|check your|quality check)\b/im, tip: 'Idagdag: "Bago ka sumagot, tanungin mo muna ako ng hanggang 3 tanong kung may kulang."' }
];

const blank = () => ({ cat: 'copy', sub: 'Social Media Captions', mode: 'specific', lang: 'en', b: {}, dyn: {}, refs: [], qs: [], ans: {} });
let S = null, V = { tab: 'build', out: '', src: '', busy: '', err: '', left: null, limit: null, auditIn: '', quick: null, audit: null, q: '', f: 'all', col: 'Lahat', edit: null, del: null, newCol: false };

function cat() { return D.find(c => c.id === S.cat) || D[0]; }
function saveDraft() { clearTimeout(saveDraft.t); saveDraft.t = setTimeout(() => ls.set(DRAFT, S), 300); }
const lib = () => ls.get(LIB, []);
const cols = () => ls.get(COLS, DEF_COLS);
function setLib(a) { if (!ls.set(LIB, a)) X.toast('Puno na ang storage ng browser. I-download muna ang ibang prompts.'); }
function dl(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  a.download = (String(name || 'prompt').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'prompt') + '.txt';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const clean = t => String(t || '').replace(/^```[a-z]*\s*\n?|\n?```\s*$/gi, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#{1,4}\s+/gm, '').trim();
function parseJSON(t, open) {
  t = String(t || '').replace(/```[a-z]*|```/gi, '');
  const i = t.indexOf(open), j = t.lastIndexOf(open === '[' ? ']' : '}');
  if (i < 0 || j <= i) return null;
  try { return JSON.parse(t.slice(i, j + 1)); } catch (e) { return null; }
}
const fmtDate = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }); };
const hasBrief = () => ['projectName', 'objective', 'productDetails'].some(k => (S.b[k] || '').trim());

// ---------- prompt builder (no AI) ----------
function standards(c) { return c.sys.split('\n').filter(l => /^\d+\.\s/.test(l.trim())).map(l => '- ' + l.trim().replace(/^\d+\.\s*/, '')); }
function compile() {
  const c = cat(), en = S.lang === 'en', reuse = S.mode === 'reusable', L = [];
  const val = f => (S.b[f.id] || '').trim();
  const show = f => reuse ? `{{${f.v}}}` : val(f);
  const field = (lbl, f) => (reuse || val(f)) ? `- ${lbl}: ${show(f)}` : '';
  const role = c.id === 'custom' && (S.dyn.customDomain || '').trim() ? 'a senior ' + S.dyn.customDomain.trim() : c.role;
  if (reuse) {
    L.push(en ? 'HOW TO USE: Replace every {{BLANK}} before you paste this prompt. Values from your brief:' : 'PAANO GAMITIN: Palitan ang bawat {{BLANK}} bago i-paste. Galing sa brief mo:');
    CORE.forEach(f => L.push(`{{${f.v}}} = ${val(f) || (en ? '(fill this in)' : '(ilagay dito)')}`));
    L.push('', '---', '');
  }
  L.push(en ? `Role: You are ${role}. You specialize in ${S.sub}.` : `Role: Ikaw ay isang ${role.replace(/^an?\s+/i, '')}. Specialty mo ang ${S.sub}.`, '');
  const ctx = [
    field(en ? 'Project or client' : 'Project o client', CORE[0]), field(en ? 'Business or brand' : 'Business o brand', CORE[4]),
    field(en ? 'Product or service' : 'Product o service', CORE[2]), field(en ? 'Audience' : 'Audience', CORE[3]), field(en ? 'Goal' : 'Goal', CORE[1]),
    ...c.fields.map(f => (S.dyn[f.id] || '').trim() ? `- ${f.l}: ${S.dyn[f.id].trim()}` : ''),
    ...S.qs.map(q => (S.ans[q.id] || '').trim() ? `- ${q.question}: ${S.ans[q.id].trim()}` : ''),
    field(en ? 'More context' : 'Dagdag na context', CORE[7])
  ].filter(Boolean);
  L.push('Context:', ...(ctx.length ? ctx : [en ? '- [Describe the business, the customers and the goal]' : '- [Ilagay ang business, customers at goal]']), '');
  const task = {
    specific: en ? `Task: Create the ${S.sub} for this project. Make it complete and ready to use, with no blanks.` : `Task: Gumawa ng ${S.sub} para sa project na 'to. Kumpleto at ready nang gamitin, walang blanks.`,
    reusable: en ? `Task: Create the ${S.sub} for {{PROJECT}}, using the details above.` : `Task: Gumawa ng ${S.sub} para sa {{PROJECT}}, gamit ang details sa itaas.`,
    workflow: en ? `Task: Plan and run the ${S.sub} as a step-by-step workflow. Break it into stages (for example: research and strategy, first draft, review and polish). For each stage give: the goal, the inputs or tools needed, the exact prompt to run, the expected output, and a quality check.` : `Task: Gawin ang ${S.sub} bilang step-by-step workflow. Hatiin sa stages (halimbawa: research at strategy, first draft, review at polish). Sa bawat stage, ibigay ang: goal, kailangang inputs o tools, ang exact na prompt na ira-run, ang expected output, at quality check.`
  }[S.mode];
  L.push(task, '');
  L.push('Format: ' + (S.mode === 'workflow' ? (en ? 'Numbered stages with short headings.' : 'Numbered stages na may maikling headings.') : c.fmt), '');
  L.push(en ? 'Standards to follow:' : 'Standards na susundin:', ...standards(c), '');
  const r = reuse ? '{{RESTRICTIONS}}' : val(CORE[6]);
  L.push('Constraints:', ...(r ? ['- ' + r] : []),
    en ? "- Don't invent prices, results, testimonials or claims that aren't in this brief. Use [placeholder] where info is missing." : '- Huwag mag-imbento ng presyo, resulta, testimonials o claims na wala sa brief. Gumamit ng [placeholder] kung kulang ang info.',
    en ? '- No generic filler, clichés or hype words.' : '- Walang generic na filler, clichés o hype words.', '');
  const tone = reuse ? '{{TONE}}' : val(CORE[5]), refs = S.refs.map(id => c.refs.find(x => x.id === id)).filter(Boolean);
  if (tone || refs.length) L.push(en ? 'Example and reference:' : 'Example at reference:', ...(tone ? ['- ' + (en ? 'Tone and style: ' : 'Tono at style: ') + tone] : []), ...refs.map(x => `- ${x.t}: ${x.notes}`), '');
  L.push(en ? 'Before you answer, ask me up to 3 questions if any important info is missing. After your answer, give 2 ways to make it even better.' : 'Bago ka sumagot, tanungin mo muna ako ng hanggang 3 tanong kung may kulang na info. Pagkatapos ng sagot mo, magbigay ng 2 paraan para mas gumanda pa ito.');
  return L.join('\n').replace(/\n{3,}/g, '\n\n');
}

// ---------- AI ----------
function briefText() {
  const c = cat();
  return [...CORE.map(f => `- ${f.l}: ${(S.b[f.id] || '').trim() || 'Not provided'}`),
    ...c.fields.map(f => `- ${f.l}: ${(S.dyn[f.id] || '').trim() || 'Not provided'}`),
    ...S.refs.map(id => c.refs.find(x => x.id === id)).filter(Boolean).map(x => `- Creative reference (${x.t}): ${x.notes}`),
    ...S.qs.map(q => `- ${q.question}: ${(S.ans[q.id] || '').trim() || 'Not answered'}`)].join('\n');
}
async function ai(kind, prompt, system) {
  V.busy = kind; V.err = ''; render();
  try {
    const r = await X.api('/studio', { kind, prompt, system: system || cat().sys });
    if (typeof r.left === 'number') V.left = r.left;
    if (r.limit) { V.err = 'Naubos mo na ang AI uses mo today. Bukas ulit! Puwede mo pa ring gamitin ang "Buuin ang prompt" at ang quick check, walang limit ang mga \'yon.'; return null; }
    if (!r.text) { V.err = 'Busy ang AI ngayon. Try ulit after a few minutes. Habang naghihintay, gamitin muna ang "Buuin ang prompt."'; return null; }
    return r.text;
  } catch (e) { V.err = e.status === 401 ? 'Mukhang na-sign out ka. I-refresh ang page at mag-sign in ulit.' : e.message; return null; }
  finally { V.busy = ''; }
}
async function askGaps() {
  if (!hasBrief()) { V.err = 'Ilagay muna ang project, goal o product details para may ma-check ang AI.'; return render(); }
  const t = await ai('gaps', `Analyze this brief for the task "${S.sub}" (${cat().name}).\n${briefText()}\n\nFind the 3 most important missing details that would make the final prompt much better. Write each question in simple, modern Taglish (English-heavy, everyday Filipino), short and specific to this brief. Reply with ONLY a JSON array of 3 objects: [{"question": "...", "placeholder": "a short sample answer"}]`);
  const a = parseJSON(t, '[');
  if (t && Array.isArray(a) && a.length) {
    S.qs = a.slice(0, 3).map((q, i) => ({ id: 'q' + Date.now() + i, question: String(q.question || q.q || '').slice(0, 300), placeholder: String(q.placeholder || '').slice(0, 200) })).filter(q => q.question);
  } else if (!V.err) {
    V.err = 'Hindi malinaw ang sagot ng AI, kaya ito muna ang mga tanong na madalas kulang.';
    S.qs = [
      { id: 'q1', question: 'Ano ang isang action na gusto mong gawin ng audience pagkatapos?', placeholder: 'Halimbawa: Mag-comment ng ORDER o mag-book ng call' },
      { id: 'q2', question: 'Ano ang pinagkaiba nito sa ibang options o competitors?', placeholder: 'Halimbawa: Fresh daily, may same-day delivery sa QC' },
      { id: 'q3', question: 'May specs, brand words o bawal ba na dapat sundin?', placeholder: 'Halimbawa: 9:16, walang "best in town," laging may presyo' }
    ];
  }
  saveDraft(); render();
}
async function upgrade() {
  if (!hasBrief()) { V.err = 'Ilagay muna ang project, goal o product details.'; return render(); }
  const modeTxt = {
    reusable: 'OUTPUT MODE: REUSABLE MASTER PROMPT. Use clear uppercase variables like {{CLIENT_NAME}}, {{TARGET_AUDIENCE}}, {{CORE_OFFER}}, {{TONE}}, with the brief\'s details as default examples. Start with a short "VARIABLE GUIDE", then the full copy-paste prompt, then a "QUALITY CHECKLIST".',
    specific: 'OUTPUT MODE: PROJECT-SPECIFIC, READY-TO-RUN PROMPT. Use every detail of the brief. No {{VARIABLES}}: commit to concrete creative, technical and strategic choices. Where a needed fact is missing, use a clear [placeholder] instead of inventing it.',
    workflow: 'OUTPUT MODE: MULTI-STAGE WORKFLOW. Break the project into sequential stages. For EACH stage give: (a) objective, (b) required inputs or tools, (c) the exact ready-to-run prompt, (d) expected deliverable, (e) quality checkpoint.'
  }[S.mode];
  const lang = S.lang === 'en' ? 'Write the whole prompt in clear, natural English.' : 'Write the whole prompt in natural, modern Taglish (English-heavy, everyday Filipino). Keep technical terms in English.';
  const t = await ai('build', `TASK CATEGORY: ${cat().name}\nDELIVERABLE: ${S.sub}\n\n${modeTxt}\n\nPROJECT BRIEF:\n${briefText()}\n\nRULES:\n- ${lang}\n- Use the 7 parts of an expert prompt: Role, Context, Task, Format, Constraints, Example, and an Iterate line that asks the AI to ask up to 3 questions first if info is missing.\n- Never invent prices, results, testimonials, credentials or claims that aren't in the brief.\n- Output ONLY the final prompt as plain text. Simple CAPS headings and numbered lists are fine. No markdown symbols like ** or #, no code fences, no intro or closing remarks.`);
  if (t) { V.out = clean(t); V.src = 'ai'; X.toast('Na-upgrade ng AI ang prompt mo.'); }
  render(); scrollOut();
}
async function deepAudit() {
  const p = V.auditIn.trim(); if (!p) return;
  const sys = 'You are a principal AI prompt quality auditor. Score prompts strictly across 10 criteria (10 points each, 100 max): Specificity, Completeness, Professional methodology, Strategic alignment, Technical accuracy, Clarity, Reusability, Output requirements, Constraints and guardrails, Quality-control instructions. Explain every deduction. Then rewrite the whole prompt into an expert version that never invents facts (use [placeholders] for missing info).';
  const t = await ai('audit', `Audit and upgrade this prompt. Write findings in simple, modern Taglish (English-heavy). Write the revised prompt in the same language as the original prompt.\n\n"""\n${p.slice(0, 6000)}\n"""\n\nReply with ONLY a JSON object: {"overallScore": 0-100, "scoreJustification": "...", "criteriaBreakdown": [{"criterion": "...", "score": 0-10, "finding": "..."}], "weaknesses": ["..."], "missingRequirements": ["..."], "improvements": ["..."], "revisedPrompt": "..."}`, sys);
  const a = parseJSON(t, '{');
  if (a && (a.revisedPrompt || a.overallScore != null)) V.audit = a;
  else if (t) V.audit = { raw: clean(t) };
  render();
}
function quickCheck() {
  const p = V.auditIn.trim(); if (!p) { V.quick = null; return render(); }
  V.quick = PARTS.map(x => ({ k: x.k, ok: x.re.test(p) && (!x.min || p.length >= x.min), tip: x.tip }));
  V.audit = null; render();
}
function scrollOut() { setTimeout(() => { const o = root && root.querySelector('#psOut'); if (o && o.getBoundingClientRect().top > innerHeight - 80) o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); }

// ---------- library ----------
function save(content, title, extra = {}) {
  const now = new Date().toISOString(), c = cat();
  const item = { id: 'p' + Date.now(), title: (title || '').trim() || `${S.sub} (${MODES.find(m => m.id === S.mode).n})`, cat: c.id, catN: c.n, sub: S.sub, mode: MODES.find(m => m.id === S.mode).n, col: V.col !== 'Lahat' ? V.col : cols()[0], content, notes: (S.b.objective || '').trim(), at: now, up: now, ...extra };
  setLib([item, ...lib()]); X.toast('Na-save sa library mo.');
}

// ---------- render ----------
const pbox = (t, id = '') => `<div class="pbox"${id ? ` id="${id}"` : ''}><button class="copy" type="button">Copy</button><pre class="prompt">${esc(t)}</pre></div>`;
const usesTag = () => V.left == null ? '' : `<span class="tag l">${V.left} AI use${V.left === 1 ? '' : 's'} left today</span>`;
const fieldHtml = (f, v, attr) => f.t === 'select' || f.o
  ? `<label>${esc(f.l)}<select ${attr}><option value="">Piliin...</option>${f.o.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`
  : f.ta ? `<label>${esc(f.l)}<textarea rows="3" ${attr} placeholder="${esc(f.p || '')}">${esc(v)}</textarea></label>`
  : `<label>${esc(f.l)}<input ${attr} value="${esc(v)}" placeholder="${esc(f.p || '')}"></label>`;

function buildTab() {
  const c = cat();
  return `<p class="ps-step"><span>1</span>Anong klase ng work?</p>
  <div class="ps-cats">${D.map(x => `<button type="button" class="ps-cat${x.id === S.cat ? ' on' : ''}" data-cat="${x.id}"><span class="ai">${svg(ICO[x.id] || ICO.custom)}</span><b>${esc(x.n)}</b><small>${esc(x.tl)}</small></button>`).join('')}</div>
  <p class="ps-step"><span>2</span>Anong task?</p>
  <div class="ps-chips">${c.subs.map(s => `<button type="button" class="${s === S.sub ? 'on' : ''}" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div>
  <p class="ps-step"><span>3</span>Anong klase ng prompt?</p>
  <div class="ps-modes">${MODES.map(m => `<button type="button" class="ps-mode${m.id === S.mode ? ' on' : ''}" data-mode="${m.id}"><b>${esc(m.n)}</b><small>${esc(m.d)}</small></button>`).join('')}</div>
  <p class="ps-step"><span>4</span>Ang brief</p>
  <div class="grid2 ps-grid"><div class="card">
   <h3>Sabihin ang alam mo</h3><p class="mute" style="font-size:14px;margin:4px 0 0">Hindi kailangang kumpleto lahat. Mas marami, mas expert ang lalabas. Huwag maglagay ng private info ng customers o ni client.</p>
   <div class="rcf">${CORE.map(f => fieldHtml(f, S.b[f.id] || '', `data-b="${f.id}"`)).join('')}</div>
   <p class="ps-sub">Para sa ${esc(c.n)}</p>
   <div class="rcf" style="margin-top:0">${c.fields.map(f => fieldHtml(f, S.dyn[f.id] || '', `data-d="${f.id}"`)).join('')}</div>
   ${c.refs.length ? `<p class="ps-sub">Sample references</p><p class="mute" style="font-size:14px;margin:-4px 0 10px">I-tap para idagdag ang style notes nito sa prompt.</p>
   <div class="ps-refs">${c.refs.map(r => `<button type="button" class="ps-ref${S.refs.includes(r.id) ? ' on' : ''}" data-ref="${r.id}"><span class="tag l">${esc(r.badge)}</span><b>${esc(r.t)}</b><small>${esc(r.d)}</small><em>${S.refs.includes(r.id) ? 'Kasama na sa prompt' : 'Gamitin bilang reference'}</em></button>`).join('')}</div>` : ''}
   ${S.qs.length ? `<p class="ps-sub">Mga tanong ng AI</p><div class="rcf" style="margin-top:0">${S.qs.map(q => `<label>${esc(q.question)}<input data-q="${esc(q.id)}" value="${esc(S.ans[q.id] || '')}" placeholder="${esc(q.placeholder)}"></label>`).join('')}</div>` : ''}
   <p class="ps-sub">Language ng prompt</p>
   <div class="seg sm" id="psLang"><button type="button" data-lang="en" class="${S.lang === 'en' ? 'on' : ''}">English</button><button type="button" data-lang="tl" class="${S.lang === 'tl' ? 'on' : ''}">Taglish</button></div>
   <div class="rowbtns"><button type="button" class="btn" data-ps="build">Buuin ang prompt</button><button type="button" class="btn ghost" data-ps="gaps"${V.busy ? ' disabled' : ''}>${V.busy === 'gaps' ? 'Nag-iisip ang AI...' : 'Tanungin ako ng AI kung may kulang'}</button></div>
   <div class="rowbtns" style="margin-top:10px"><button type="button" class="btn ghost sm" data-ps="reset">Bagong brief</button></div>
  </div>
  <div class="ps-side" id="psOut">${outCard()}</div></div>`;
}
function outCard() {
  const err = V.err ? `<p class="ps-err">${esc(V.err)}</p>` : '';
  if (V.busy === 'build') return `<div class="card ps-out"><span class="tag">Ginagawa ng AI</span><div class="ps-load"><i></i><i></i><i></i></div><p class="mute" style="font-size:14px">Mga 20 to 40 seconds. Huwag isara ang page.</p></div>`;
  if (!V.out) return `<div class="card ps-out ps-empty"><span class="tag l">Preview</span><h3 style="margin-top:12px">Dito lalabas ang expert prompt mo</h3><p class="mute" style="font-size:14px">1. Piliin ang work at task.<br>2. Punan ang brief.<br>3. I-tap ang "Buuin ang prompt." Instant at walang limit.<br>4. Gusto mo pang gumanda? I-tap ang "I-upgrade gamit ang AI."</p>${err}${usesTag()}</div>`;
  return `<div class="card ps-out"><div class="ps-oh"><span class="tag${V.src === 'ai' ? ' ok' : ''}">${V.src === 'ai' ? 'Ginawa ng AI' : 'Built-in template'}</span>${usesTag()}</div>
   ${pbox(V.out)}
   ${err}
   <div class="rowbtns">${V.src !== 'ai' ? `<button type="button" class="btn sm" data-ps="upgrade"${V.busy ? ' disabled' : ''}>I-upgrade gamit ang AI</button>` : `<button type="button" class="btn ghost sm" data-ps="build">Balik sa built-in</button>`}
   <button type="button" class="btn ghost sm" data-ps="save">Save sa library</button><button type="button" class="btn ghost sm" data-ps="dl">Download</button><button type="button" class="btn ghost sm" data-ps="tocheck">I-check ang quality</button></div>
   <p class="mute" style="font-size:13px;margin:14px 0 0">I-paste sa ChatGPT, Claude o Gemini. Laging i-check ang output bago i-send kay client, at mag-iterate ng at least 2 beses.</p></div>`;
}
function checkTab() {
  const q = V.quick, a = V.audit, found = q ? q.filter(x => x.ok).length : 0;
  const list = arr => arr && arr.length ? `<ul class="ps-ul">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  return `<div class="grid2 ps-grid"><div class="card">
   <h3>I-paste ang prompt mo</h3><p class="mute" style="font-size:14px;margin:4px 0 0">Kahit luma o isang linya lang. Makikita mo kung alin sa 7 parts ang kulang.</p>
   <textarea id="psAudit" rows="10" style="margin-top:12px" placeholder="Halimbawa: Gawan mo ako ng caption para sa ube pandesal.">${esc(V.auditIn)}</textarea>
   <div class="rowbtns"><button type="button" class="btn" data-ps="quick">I-check</button><button type="button" class="btn ghost" data-ps="deep"${V.busy || !V.auditIn.trim() ? ' disabled' : ''}>${V.busy === 'audit' ? 'Chine-check ng AI...' : 'Deep check gamit ang AI'}</button></div>
   ${V.err ? `<p class="ps-err">${esc(V.err)}</p>` : ''}
   <p class="mute" style="font-size:13px;margin:12px 0 0">Ang "I-check" ay instant at walang limit. Ang deep check ay may score sa 10 criteria at may rewritten na expert version. ${V.left != null ? `${V.left} AI use${V.left === 1 ? '' : 's'} left today.` : ''}</p>
  </div><div class="ps-side">
   ${V.busy === 'audit' ? `<div class="card"><span class="tag">Chine-check ng AI</span><div class="ps-load"><i></i><i></i><i></i></div></div>` : ''}
   ${a && !a.raw ? `<div class="card"><div class="ps-score"><b>${Math.max(0, Math.min(100, Number(a.overallScore) || 0))}</b><span>/100</span></div><p style="font-size:15px">${esc(a.scoreJustification || '')}</p>
     ${(a.criteriaBreakdown || []).length ? `<div class="ps-crit">${a.criteriaBreakdown.map(c => `<div><span>${esc(c.criterion)}</span><b>${esc(c.score)}/10</b><small>${esc(c.finding)}</small></div>`).join('')}</div>` : ''}
     ${(a.weaknesses || []).length ? `<p class="ps-sub">Mahina</p>${list(a.weaknesses)}` : ''}${(a.missingRequirements || []).length ? `<p class="ps-sub">Kulang</p>${list(a.missingRequirements)}` : ''}${(a.improvements || []).length ? `<p class="ps-sub">Paano aayusin</p>${list(a.improvements)}` : ''}
     ${a.revisedPrompt ? `<p class="ps-sub">Expert version</p>${pbox(clean(a.revisedPrompt))}<div class="rowbtns"><button type="button" class="btn ghost sm" data-ps="saverev">Save sa library</button></div>` : ''}</div>` : ''}
   ${a && a.raw ? `<div class="card"><span class="tag">Sagot ng AI</span>${pbox(a.raw)}</div>` : ''}
   ${q && !a ? `<div class="card"><div class="ps-score"><b>${found}</b><span>/7 parts</span></div><p style="font-size:15px;margin-top:4px">${found >= 6 ? 'Ang ganda! Halos kumpleto na ang prompt mo.' : found >= 4 ? 'Okay na, pero may kulang pa. Ayusin ang mga naka-highlight.' : 'Vague pa ang prompt na \'to. Idagdag ang mga kulang para hindi generic ang lumabas.'}</p>
     <div class="ps-parts">${q.map(x => `<div class="${x.ok ? 'ok' : 'no'}"><i>${x.ok ? svg('<path d="m5 12 5 5 9-10"/>') : svg('<path d="M12 5v8M12 17v.5"/>')}</i><div><b>${x.k}</b>${x.ok ? '' : `<small>${esc(x.tip)}</small>`}</div></div>`).join('')}</div>
     <p class="mute" style="font-size:13px;margin:12px 0 0">Quick check lang ito base sa 7 parts ng Bonus lesson sa Module 8. <a href="#lesson/m8l8">Balikan ang lesson</a></p></div>` : ''}
   ${!q && !a && V.busy !== 'audit' ? `<div class="card ps-empty"><span class="tag l">7 parts ng expert prompt</span><p class="mute" style="font-size:14px;margin-top:10px">Role, Context, Task, Format, Constraints, Example, Iterate. I-paste ang prompt mo at i-tap ang "I-check."</p></div>` : ''}
  </div></div>`;
}
function libTab() {
  const all = lib(), cs = cols(), ql = V.q.toLowerCase();
  const items = all.filter(p => (V.col === 'Lahat' || p.col === V.col) && (V.f === 'all' || p.cat === V.f) && (!ql || [p.title, p.content, p.sub, p.notes].join(' ').toLowerCase().includes(ql)));
  const usedCats = D.filter(c => all.some(p => p.cat === c.id));
  return `<div class="ps-libtop"><input id="psQ" type="search" placeholder="Hanapin sa saved prompts" value="${esc(V.q)}" aria-label="Search saved prompts">
   ${usedCats.length > 1 ? `<select id="psF" aria-label="Filter by work"><option value="all">Lahat ng work</option>${usedCats.map(c => `<option value="${c.id}"${V.f === c.id ? ' selected' : ''}>${esc(c.n)}</option>`).join('')}</select>` : ''}</div>
  <div class="ps-chips">${['Lahat', ...cs].map(c => `<button type="button" class="${c === V.col ? 'on' : ''}" data-col="${esc(c)}">${esc(c)}</button>`).join('')}
   ${V.newCol ? `<span class="ps-newcol"><input id="psNewCol" maxlength="40" placeholder="Pangalan ng folder"><button type="button" class="btn sm" data-ps="addcol">Add</button></span>` : `<button type="button" data-ps="newcol">+ Bagong folder</button>`}</div>
  ${!all.length ? `<div class="card ps-empty"><h3>Wala pang saved prompts</h3><p class="mute" style="font-size:14px">Gumawa ng prompt sa "Gumawa" tab, tapos i-tap ang "Save sa library." Naka-save ito sa browser na 'to lang, kaya i-download ang mahahalaga.</p><button type="button" class="btn sm" data-tab="build">Gumawa ng prompt</button></div>`
   : !items.length ? `<p class="mute">Walang tugma sa hinahanap mo.</p>`
   : `<div class="ps-lib">${items.map(p => V.edit === p.id ? `<div class="card ps-item"><div class="rcf" style="margin-top:0"><label>Title<input data-e="title" value="${esc(p.title)}"></label><label>Folder<select data-e="col">${cs.map(c => `<option${c === p.col ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Notes<input data-e="notes" value="${esc(p.notes || '')}" placeholder="Para kanino, kailan ginamit"></label><label>Prompt<textarea data-e="content" rows="12">${esc(p.content)}</textarea></label></div>
      <div class="rowbtns"><button type="button" class="btn sm" data-ps="esave" data-id="${p.id}">Save changes</button><button type="button" class="btn ghost sm" data-ps="ecancel">Cancel</button></div></div>`
    : `<div class="card ps-item"><div class="ps-ih"><div><h3>${esc(p.title)}</h3><p class="mute" style="font-size:13px;margin:4px 0 0">${esc(p.catN)} • ${esc(p.sub)} • ${esc(p.mode)} • ${fmtDate(p.up)}</p></div><span class="tag l">${esc(p.col)}</span></div>
      ${p.notes ? `<p style="font-size:14px;margin:8px 0 0">${esc(p.notes)}</p>` : ''}
      <details><summary>Tingnan ang prompt</summary>${pbox(p.content)}</details>
      <div class="rowbtns"><button type="button" class="btn ghost sm" data-ps="cp" data-id="${p.id}">Copy</button><button type="button" class="btn ghost sm" data-ps="edit" data-id="${p.id}">Edit</button><button type="button" class="btn ghost sm" data-ps="dup" data-id="${p.id}">Duplicate</button><button type="button" class="btn ghost sm" data-ps="pdl" data-id="${p.id}">Download</button><button type="button" class="btn ghost sm ps-del" data-ps="del" data-id="${p.id}">${V.del === p.id ? 'Sigurado? I-delete' : 'Delete'}</button></div></div>`).join('')}</div>`}`;
}
function render() {
  if (!root) return;
  const n = lib().length;
  root.innerHTML = `<button class="btn ghost sm" data-go="toolkit">← Toolkit</button>
  <h1 style="margin-top:16px">Expert Prompt Studio</h1>
  <p class="mute" style="max-width:66ch">Gawing expert prompt ang brief mo para sa ChatGPT, Claude, Gemini o kahit anong AI tool. Gamit ang 7 parts na natutunan mo sa <a href="#lesson/m8l8">Bonus lesson ng Module 8</a>.</p>
  <div class="seg ps-tabs" role="tablist">${[['build', 'Gumawa'], ['check', 'I-check'], ['lib', 'Library' + (n ? ` (${n})` : '')]].map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" class="${V.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="ps-body">${V.tab === 'check' ? checkTab() : V.tab === 'lib' ? libTab() : buildTab()}</div>`;
}

// ---------- events ----------
function onClick(e) {
  const t = e.target.closest('[data-tab],[data-cat],[data-sub],[data-mode],[data-ref],[data-lang],[data-ps],[data-col]');
  if (!t || !root.contains(t)) return;
  const d = t.dataset;
  if (d.tab) { V.tab = d.tab; V.err = ''; V.del = null; render(); return; }
  if (d.cat) { if (d.cat !== S.cat) { S.cat = d.cat; S.sub = cat().subs[0]; S.dyn = {}; S.refs = []; S.qs = []; S.ans = {}; } saveDraft(); render(); return; }
  if (d.sub) { S.sub = d.sub; saveDraft(); render(); return; }
  if (d.mode) { S.mode = d.mode; saveDraft(); if (V.out && V.src !== 'ai') V.out = compile(); render(); return; }
  if (d.lang) { S.lang = d.lang; saveDraft(); if (V.out && V.src !== 'ai') V.out = compile(); render(); return; }
  if (d.ref) { S.refs = S.refs.includes(d.ref) ? S.refs.filter(x => x !== d.ref) : [...S.refs, d.ref]; saveDraft(); if (V.out && V.src !== 'ai') V.out = compile(); render(); return; }
  if (d.col) { V.col = d.col; render(); return; }
  const id = d.id, all = lib(), item = all.find(p => p.id === id);
  switch (d.ps) {
    case 'build':
      if (!hasBrief()) { V.err = 'Ilagay muna ang project, goal o product details para may laman ang prompt.'; render(); return; }
      V.out = compile(); V.src = 'local'; V.err = ''; render(); scrollOut(); return;
    case 'gaps': askGaps(); return;
    case 'upgrade': upgrade(); return;
    case 'reset': S = blank(); S.lang = X.plang() === 'en' ? 'en' : 'tl'; V.out = ''; V.err = ''; saveDraft(); render(); return;
    case 'save': if (V.out) { save(V.out, S.b.projectName); render(); } return;
    case 'dl': dl(S.b.projectName || S.sub, V.out); return;
    case 'tocheck': V.auditIn = V.out; V.tab = 'check'; V.err = ''; quickCheck(); window.scrollTo(0, 0); return;
    case 'quick': quickCheck(); return;
    case 'deep': deepAudit(); return;
    case 'saverev': if (V.audit && V.audit.revisedPrompt) { save(clean(V.audit.revisedPrompt), 'Expert version (Deep check)', { mode: 'Deep check' }); render(); } return;
    case 'newcol': V.newCol = true; render(); setTimeout(() => { const i = root.querySelector('#psNewCol'); if (i) i.focus(); }, 20); return;
    case 'addcol': {
      const v = (root.querySelector('#psNewCol').value || '').trim(), cs = cols();
      if (v && !cs.includes(v) && v !== 'Lahat') { ls.set(COLS, [...cs, v]); V.col = v; }
      V.newCol = false; render(); return;
    }
    case 'cp': if (item) navigator.clipboard.writeText(item.content).then(() => X.toast('Copied!'), () => X.toast('Hindi ma-copy. I-open ang prompt at i-select.')); return;
    case 'edit': V.edit = id; V.del = null; render(); return;
    case 'ecancel': V.edit = null; render(); return;
    case 'esave': {
      const g = k => root.querySelector(`[data-e="${k}"]`).value;
      setLib(all.map(p => p.id === id ? { ...p, title: g('title').trim() || p.title, col: g('col'), notes: g('notes').trim(), content: g('content'), up: new Date().toISOString() } : p));
      V.edit = null; X.toast('Na-save ang changes.'); render(); return;
    }
    case 'dup': if (item) { const now = new Date().toISOString(); setLib([{ ...item, id: 'p' + Date.now(), title: item.title + ' (copy)', at: now, up: now }, ...all]); render(); } return;
    case 'pdl': if (item) dl(item.title, item.content); return;
    case 'del': if (V.del !== id) { V.del = id; render(); return; } setLib(all.filter(p => p.id !== id)); V.del = null; X.toast('Na-delete na.'); render(); return;
  }
}
function onInput(e) {
  const t = e.target, d = t.dataset;
  if (d.b) { S.b[d.b] = t.value; saveDraft(); return; }
  if (d.d) { S.dyn[d.d] = t.value; saveDraft(); return; }
  if (d.q) { S.ans[d.q] = t.value; saveDraft(); return; }
  if (t.id === 'psAudit') { V.auditIn = t.value; const b = root.querySelector('[data-ps="deep"]'); if (b) b.disabled = !!V.busy || !t.value.trim(); return; }
  if (t.id === 'psQ') { V.q = t.value; const pos = t.selectionStart; render(); const i = root.querySelector('#psQ'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (er) {} } return; }
}
function onChange(e) {
  const t = e.target;
  if (t.id === 'psF') { V.f = t.value; render(); }
  if (t.dataset.d && t.tagName === 'SELECT') { S.dyn[t.dataset.d] = t.value; saveDraft(); }
}

window.PromptStudio = {
  init(deps) {
    X = deps; root = document.querySelector('#studioWrap');
    if (!root || root.dataset.on) return;
    root.dataset.on = '1';
    const d = ls.get(DRAFT, null);
    S = d && d.cat ? { ...blank(), ...d } : { ...blank(), lang: X.plang() === 'en' ? 'en' : 'tl' };
    if (!D.some(c => c.id === S.cat)) S = blank();
    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange);
    root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'psNewCol') { e.preventDefault(); root.querySelector('[data-ps="addcol"]').click(); } });
  },
  open(arg) {
    if (!root) return;
    if (arg === 'check' || arg === 'lib' || arg === 'build') V.tab = arg;
    V.edit = null; V.del = null;
    render();
    if (V.left == null) X.api('/studio').then(r => { if (typeof r.left === 'number') { V.left = r.left; V.limit = r.limit; if (!V.busy) render(); } }).catch(() => {});
  },
  count: () => lib().length
};
})();
