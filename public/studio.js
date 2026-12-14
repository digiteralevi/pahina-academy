// Expert Prompt Studio: in-app Toolkit tool (#prompts). Built from Levi's Expert Prompt Studio.
// The instant builder and quick check run in the browser. "AI" buttons use /api/studio (Workers AI, daily limit per student).
(() => {
const D = window.PSTUDIO || [];
const LIB = 'pa-studio-lib', DRAFT = 'pa-studio-draft', COLS = 'pa-studio-cols';
const DEF_COLS = ['Client work', 'Ads & captions', 'SOPs'];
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
  { id: 'specific', n: 'Ready to use', d: 'Complete for this project. Paste it and use it right away.' },
  { id: 'reusable', n: 'Reusable template', d: 'Has {{BLANKS}} so you can reuse it for other clients or campaigns.' },
  { id: 'workflow', n: 'Step-by-step workflow', d: 'The full process: stages, a prompt for each stage and a quality check.' }
];
const CORE = [
  { id: 'projectName', l: 'Project or client', p: 'e.g. Bloom Bakery, holiday promo', v: 'PROJECT' },
  { id: 'objective', l: 'What is the goal?', p: 'e.g. Announce the new cinnamon rolls and get pre-orders before Thursday', ta: 1, v: 'GOAL' },
  { id: 'productDetails', l: 'Product or service details', p: 'What you sell, the price, how to order, what makes it different', ta: 1, v: 'PRODUCT_DETAILS' },
  { id: 'audience', l: 'Who is the audience?', p: 'e.g. Working parents, 25 to 40, ordering breakfast for the family', v: 'AUDIENCE' },
  { id: 'brandInfo', l: 'Business or brand info', p: 'e.g. Home bakery, pre-order only, 3 years in business', v: 'BRAND' },
  { id: 'styleTone', l: 'Tone or style', p: 'e.g. Warm and casual, like texting a friend', v: 'TONE' },
  { id: 'restrictions', l: 'Limits or things to avoid', p: 'e.g. No emojis, no "indulge," don\'t make up promos', v: 'RESTRICTIONS' },
  { id: 'additionalContext', l: 'Extra context (optional)', p: 'Anything else the AI should know', ta: 1, v: 'EXTRA_CONTEXT' }
];
const PARTS = [
  { k: 'Role', re: /\b(you are|act as|as an? (expert|senior|professional)|ikaw (ay|ang)|bilang isang)\b|^role\s*:/im, tip: 'Tell the AI who it is. e.g. "You are the social media manager of a home bakery."' },
  { k: 'Context', re: /^context\s*:|\b(customers?|audience|target market|my client|negosyo|business|brand|ibinebenta)\b/im, min: 140, tip: 'Give the business, the customers, the price and what is happening right now.' },
  { k: 'Task', re: /^task\s*:|\b(write|create|draft|make|generate|design|plan|summari[sz]e|gumawa|sumulat|gawan|isulat|ayusin)\b/im, tip: 'One clear job only. e.g. "Write a Facebook caption for the new product."' },
  { k: 'Format', re: /^format\s*:|\b(\d+\s*(versions?|lines?|words?|bullets?|steps?|sections?|captions?|scenes?|options?)|table|bullet|numbered|max(imum)?)\b/im, tip: 'Describe the answer you want: how many versions, how long, list or table.' },
  { k: 'Constraints', re: /^constraints?\s*:|\b(don'?t|do not|avoid|never|huwag|bawal|walang|no (emojis?|hashtags?|jargon))\b/im, tip: 'List what to avoid: words, emojis, made-up prices or claims.' },
  { k: 'Example', re: /^(example|halimbawa)\b|\b(for example|sample|like this|ganito ang tono|reference|tone and style|tono at style)\b|"[^"\n]{25,}"/im, tip: 'Paste 1 sample of the tone you want, if you have one.' },
  { k: 'Iterate', re: /\b(ask me|tanungin mo|before you answer|bago ka sumagot|questions? (if|kung)|revise|i-revise|check your|quality check)\b/im, tip: 'Add: "Before you answer, ask me up to 3 questions if anything is missing."' }
];

const blank = () => ({ cat: 'copy', sub: 'Social Media Captions', mode: 'specific', lang: 'en', b: {}, dyn: {}, refs: [], qs: [], ans: {} });
let S = null, V = { tab: 'build', out: '', src: '', busy: '', err: '', left: null, limit: null, auditIn: '', quick: null, audit: null, q: '', f: 'all', col: 'All', edit: null, del: null, newCol: false };

function cat() { return D.find(c => c.id === S.cat) || D[0]; }
function saveDraft() { clearTimeout(saveDraft.t); saveDraft.t = setTimeout(() => ls.set(DRAFT, S), 300); }
const lib = () => ls.get(LIB, []);
const cols = () => ls.get(COLS, DEF_COLS);
function setLib(a) { if (!ls.set(LIB, a)) X.toast('Your browser storage is full. Download some prompts first.'); }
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
    if (r.limit) { V.err = 'You have used all your AI uses for today. They reset tomorrow. You can still use "Build prompt" and the quick check, which have no limit.'; return null; }
    if (!r.text) { V.err = 'The AI is busy right now. Try again in a few minutes. Meanwhile, you can use "Build prompt."'; return null; }
    return r.text;
  } catch (e) { V.err = e.status === 401 ? 'You seem to be signed out. Refresh the page and sign in again.' : e.message; return null; }
  finally { V.busy = ''; }
}
async function askGaps() {
  if (!hasBrief()) { V.err = 'Add the project, goal or product details first so the AI has something to check.'; return render(); }
  const t = await ai('gaps', `Analyze this brief for the task "${S.sub}" (${cat().name}).\n${briefText()}\n\nFind the 3 most important missing details that would make the final prompt much better. Write each question in simple, clear English, short and specific to this brief. Reply with ONLY a JSON array of 3 objects: [{"question": "...", "placeholder": "a short sample answer"}]`);
  const a = parseJSON(t, '[');
  if (t && Array.isArray(a) && a.length) {
    S.qs = a.slice(0, 3).map((q, i) => ({ id: 'q' + Date.now() + i, question: String(q.question || q.q || '').slice(0, 300), placeholder: String(q.placeholder || '').slice(0, 200) })).filter(q => q.question);
  } else if (!V.err) {
    V.err = 'The AI answer was unclear, so here are the questions that are most often missing.';
    S.qs = [
      { id: 'q1', question: 'What is the one action you want the audience to take after?', placeholder: 'e.g. Comment ORDER or book a call' },
      { id: 'q2', question: 'What makes it different from other options or competitors?', placeholder: 'e.g. Baked fresh daily, same-day delivery' },
      { id: 'q3', question: 'Are there specs, brand words or things to avoid?', placeholder: 'e.g. 9:16, no "best in town," always show the price' }
    ];
  }
  saveDraft(); render();
}
async function upgrade() {
  if (!hasBrief()) { V.err = 'Add the project, goal or product details first.'; return render(); }
  const modeTxt = {
    reusable: 'OUTPUT MODE: REUSABLE MASTER PROMPT. Use clear uppercase variables like {{CLIENT_NAME}}, {{TARGET_AUDIENCE}}, {{CORE_OFFER}}, {{TONE}}, with the brief\'s details as default examples. Start with a short "VARIABLE GUIDE", then the full copy-paste prompt, then a "QUALITY CHECKLIST".',
    specific: 'OUTPUT MODE: PROJECT-SPECIFIC, READY-TO-RUN PROMPT. Use every detail of the brief. No {{VARIABLES}}: commit to concrete creative, technical and strategic choices. Where a needed fact is missing, use a clear [placeholder] instead of inventing it.',
    workflow: 'OUTPUT MODE: MULTI-STAGE WORKFLOW. Break the project into sequential stages. For EACH stage give: (a) objective, (b) required inputs or tools, (c) the exact ready-to-run prompt, (d) expected deliverable, (e) quality checkpoint.'
  }[S.mode];
  const lang = S.lang === 'en' ? 'Write the whole prompt in clear, natural English.' : 'Write the whole prompt in natural, modern Taglish (English-heavy, everyday Filipino). Keep technical terms in English.';
  const t = await ai('build', `TASK CATEGORY: ${cat().name}\nDELIVERABLE: ${S.sub}\n\n${modeTxt}\n\nPROJECT BRIEF:\n${briefText()}\n\nRULES:\n- ${lang}\n- Use the 7 parts of an expert prompt: Role, Context, Task, Format, Constraints, Example, and an Iterate line that asks the AI to ask up to 3 questions first if info is missing.\n- Never invent prices, results, testimonials, credentials or claims that aren't in the brief.\n- Output ONLY the final prompt as plain text. Simple CAPS headings and numbered lists are fine. No markdown symbols like ** or #, no code fences, no intro or closing remarks.`);
  if (t) { V.out = clean(t); V.src = 'ai'; X.toast('The AI upgraded your prompt.'); }
  render(); scrollOut();
}
async function deepAudit() {
  const p = V.auditIn.trim(); if (!p) return;
  const sys = 'You are a principal AI prompt quality auditor. Score prompts strictly across 10 criteria (10 points each, 100 max): Specificity, Completeness, Professional methodology, Strategic alignment, Technical accuracy, Clarity, Reusability, Output requirements, Constraints and guardrails, Quality-control instructions. Explain every deduction. Then rewrite the whole prompt into an expert version that never invents facts (use [placeholders] for missing info).';
  const t = await ai('audit', `Audit and upgrade this prompt. Write findings in simple, clear English. Write the revised prompt in English.\n\n"""\n${p.slice(0, 6000)}\n"""\n\nReply with ONLY a JSON object: {"overallScore": 0-100, "scoreJustification": "...", "criteriaBreakdown": [{"criterion": "...", "score": 0-10, "finding": "..."}], "weaknesses": ["..."], "missingRequirements": ["..."], "improvements": ["..."], "revisedPrompt": "..."}`, sys);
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
  const item = { id: 'p' + Date.now(), title: (title || '').trim() || `${S.sub} (${MODES.find(m => m.id === S.mode).n})`, cat: c.id, catN: c.n, sub: S.sub, mode: MODES.find(m => m.id === S.mode).n, col: V.col !== 'All' ? V.col : cols()[0], content, notes: (S.b.objective || '').trim(), at: now, up: now, ...extra };
  setLib([item, ...lib()]); X.toast('Saved to your library.');
}

// ---------- render ----------
const pbox = (t, id = '') => `<div class="pbox"${id ? ` id="${id}"` : ''}><button class="copy" type="button">Copy</button><pre class="prompt">${esc(t)}</pre></div>`;
const usesTag = () => V.left == null ? '' : `<span class="tag l">${V.left} AI use${V.left === 1 ? '' : 's'} left today</span>`;
const fieldHtml = (f, v, attr) => f.t === 'select' || f.o
  ? `<label>${esc(f.l)}<select ${attr}><option value="">Choose...</option>${f.o.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`
  : f.ta ? `<label>${esc(f.l)}<textarea rows="3" ${attr} placeholder="${esc(f.p || '')}">${esc(v)}</textarea></label>`
  : `<label>${esc(f.l)}<input ${attr} value="${esc(v)}" placeholder="${esc(f.p || '')}"></label>`;

function buildTab() {
  const c = cat();
  return `<p class="ps-step"><span>1</span>What kind of work?</p>
  <div class="ps-cats">${D.map(x => `<button type="button" class="ps-cat${x.id === S.cat ? ' on' : ''}" data-cat="${x.id}"><span class="ai">${svg(ICO[x.id] || ICO.custom)}</span><b>${esc(x.n)}</b><small>${esc(x.en)}</small></button>`).join('')}</div>
  <p class="ps-step"><span>2</span>Which task?</p>
  <div class="ps-chips">${c.subs.map(s => `<button type="button" class="${s === S.sub ? 'on' : ''}" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div>
  <p class="ps-step"><span>3</span>What kind of prompt?</p>
  <div class="ps-modes">${MODES.map(m => `<button type="button" class="ps-mode${m.id === S.mode ? ' on' : ''}" data-mode="${m.id}"><b>${esc(m.n)}</b><small>${esc(m.d)}</small></button>`).join('')}</div>
  <p class="ps-step"><span>4</span>The brief</p>
  <div class="grid2 ps-grid"><div class="card">
   <h3>Tell it what you know</h3><p class="mute" style="font-size:14px;margin:4px 0 0">You don't have to fill in everything. The more you add, the more expert the prompt. Don't add private customer or client info.</p>
   <div class="rcf">${CORE.map(f => fieldHtml(f, S.b[f.id] || '', `data-b="${f.id}"`)).join('')}</div>
   <p class="ps-sub">For ${esc(c.n)}</p>
   <div class="rcf" style="margin-top:0">${c.fields.map(f => fieldHtml(f, S.dyn[f.id] || '', `data-d="${f.id}"`)).join('')}</div>
   ${c.refs.length ? `<p class="ps-sub">Sample references</p><p class="mute" style="font-size:14px;margin:-4px 0 10px">Tap one to add its style notes to the prompt.</p>
   <div class="ps-refs">${c.refs.map(r => `<button type="button" class="ps-ref${S.refs.includes(r.id) ? ' on' : ''}" data-ref="${r.id}"><span class="tag l">${esc(r.badge)}</span><b>${esc(r.t)}</b><small>${esc(r.d)}</small><em>${S.refs.includes(r.id) ? 'Added to the prompt' : 'Use as reference'}</em></button>`).join('')}</div>` : ''}
   ${S.qs.length ? `<p class="ps-sub">Questions from the AI</p><div class="rcf" style="margin-top:0">${S.qs.map(q => `<label>${esc(q.question)}<input data-q="${esc(q.id)}" value="${esc(S.ans[q.id] || '')}" placeholder="${esc(q.placeholder)}"></label>`).join('')}</div>` : ''}
   <div class="rowbtns"><button type="button" class="btn" data-ps="build">Build prompt</button><button type="button" class="btn ghost" data-ps="gaps"${V.busy ? ' disabled' : ''}>${V.busy === 'gaps' ? 'The AI is thinking...' : 'Ask me what\'s missing (AI)'}</button></div>
   <div class="rowbtns" style="margin-top:10px"><button type="button" class="btn ghost sm" data-ps="reset">New brief</button></div>
  </div>
  <div class="ps-side" id="psOut">${outCard()}</div></div>`;
}
function outCard() {
  const err = V.err ? `<p class="ps-err">${esc(V.err)}</p>` : '';
  if (V.busy === 'build') return `<div class="card ps-out"><span class="tag">AI is writing</span><div class="ps-load"><i></i><i></i><i></i></div><p class="mute" style="font-size:14px">About 20 to 40 seconds. Keep this page open.</p></div>`;
  if (!V.out) return `<div class="card ps-out ps-empty"><span class="tag l">Preview</span><h3 style="margin-top:12px">Your expert prompt shows up here</h3><p class="mute" style="font-size:14px">1. Pick the work and the task.<br>2. Fill in the brief.<br>3. Tap "Build prompt." It's instant, with no limit.<br>4. Want it even better? Tap "Upgrade with AI."</p>${err}${usesTag()}</div>`;
  return `<div class="card ps-out"><div class="ps-oh"><span class="tag${V.src === 'ai' ? ' ok' : ''}">${V.src === 'ai' ? 'Written by AI' : 'Built-in template'}</span>${usesTag()}</div>
   ${pbox(V.out)}
   ${err}
   <div class="rowbtns">${V.src !== 'ai' ? `<button type="button" class="btn sm" data-ps="upgrade"${V.busy ? ' disabled' : ''}>Upgrade with AI</button>` : `<button type="button" class="btn ghost sm" data-ps="build">Back to built-in</button>`}
   <button type="button" class="btn ghost sm" data-ps="save">Save to library</button><button type="button" class="btn ghost sm" data-ps="dl">Download</button><button type="button" class="btn ghost sm" data-ps="tocheck">Check quality</button></div>
   <p class="mute" style="font-size:13px;margin:14px 0 0">Paste it into ChatGPT, Claude or Gemini. Always review the output before sending it to a client, and iterate at least twice.</p></div>`;
}
function checkTab() {
  const q = V.quick, a = V.audit, found = q ? q.filter(x => x.ok).length : 0;
  const list = arr => arr && arr.length ? `<ul class="ps-ul">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  return `<div class="grid2 ps-grid"><div class="card">
   <h3>Paste your prompt</h3><p class="mute" style="font-size:14px;margin:4px 0 0">Even an old one or a single line. You'll see which of the 7 parts are missing.</p>
   <textarea id="psAudit" rows="10" style="margin-top:12px" placeholder="e.g. Write me a caption for our cinnamon rolls.">${esc(V.auditIn)}</textarea>
   <div class="rowbtns"><button type="button" class="btn" data-ps="quick">Quick check</button><button type="button" class="btn ghost" data-ps="deep"${V.busy || !V.auditIn.trim() ? ' disabled' : ''}>${V.busy === 'audit' ? 'The AI is checking...' : 'Deep check with AI'}</button></div>
   ${V.err ? `<p class="ps-err">${esc(V.err)}</p>` : ''}
   <p class="mute" style="font-size:13px;margin:12px 0 0">The quick check is instant, with no limit. The deep check scores 10 criteria and gives you a rewritten expert version. ${V.left != null ? `${V.left} AI use${V.left === 1 ? '' : 's'} left today.` : ''}</p>
  </div><div class="ps-side">
   ${V.busy === 'audit' ? `<div class="card"><span class="tag">The AI is checking</span><div class="ps-load"><i></i><i></i><i></i></div></div>` : ''}
   ${a && !a.raw ? `<div class="card"><div class="ps-score"><b>${Math.max(0, Math.min(100, Number(a.overallScore) || 0))}</b><span>/100</span></div><p style="font-size:15px">${esc(a.scoreJustification || '')}</p>
     ${(a.criteriaBreakdown || []).length ? `<div class="ps-crit">${a.criteriaBreakdown.map(c => `<div><span>${esc(c.criterion)}</span><b>${esc(c.score)}/10</b><small>${esc(c.finding)}</small></div>`).join('')}</div>` : ''}
     ${(a.weaknesses || []).length ? `<p class="ps-sub">Weak spots</p>${list(a.weaknesses)}` : ''}${(a.missingRequirements || []).length ? `<p class="ps-sub">Missing</p>${list(a.missingRequirements)}` : ''}${(a.improvements || []).length ? `<p class="ps-sub">How to fix it</p>${list(a.improvements)}` : ''}
     ${a.revisedPrompt ? `<p class="ps-sub">Expert version</p>${pbox(clean(a.revisedPrompt))}<div class="rowbtns"><button type="button" class="btn ghost sm" data-ps="saverev">Save to library</button></div>` : ''}</div>` : ''}
   ${a && a.raw ? `<div class="card"><span class="tag">AI answer</span>${pbox(a.raw)}</div>` : ''}
   ${q && !a ? `<div class="card"><div class="ps-score"><b>${found}</b><span>/7 parts</span></div><p style="font-size:15px;margin-top:4px">${found >= 6 ? 'Great! Your prompt is almost complete.' : found >= 4 ? 'Good, but some parts are missing. Fix the highlighted ones.' : 'This prompt is still vague. Add the missing parts so the answer isn\'t generic.'}</p>
     <div class="ps-parts">${q.map(x => `<div class="${x.ok ? 'ok' : 'no'}"><i>${x.ok ? svg('<path d="m5 12 5 5 9-10"/>') : svg('<path d="M12 5v8M12 17v.5"/>')}</i><div><b>${x.k}</b>${x.ok ? '' : `<small>${esc(x.tip)}</small>`}</div></div>`).join('')}</div>
     <p class="mute" style="font-size:13px;margin:12px 0 0">This quick check uses the 7 parts from the Module 8 bonus lesson. <a href="#lesson/m8l8">Review the lesson</a></p></div>` : ''}
   ${!q && !a && V.busy !== 'audit' ? `<div class="card ps-empty"><span class="tag l">The 7 parts of an expert prompt</span><p class="mute" style="font-size:14px;margin-top:10px">Role, Context, Task, Format, Constraints, Example, Iterate. Paste your prompt and tap "Quick check."</p></div>` : ''}
  </div></div>`;
}
function libTab() {
  const all = lib(), cs = cols(), ql = V.q.toLowerCase();
  const items = all.filter(p => (V.col === 'All' || p.col === V.col) && (V.f === 'all' || p.cat === V.f) && (!ql || [p.title, p.content, p.sub, p.notes].join(' ').toLowerCase().includes(ql)));
  const usedCats = D.filter(c => all.some(p => p.cat === c.id));
  return `<div class="ps-libtop"><input id="psQ" type="search" placeholder="Search saved prompts" value="${esc(V.q)}" aria-label="Search saved prompts">
   ${usedCats.length > 1 ? `<select id="psF" aria-label="Filter by work"><option value="all">All work types</option>${usedCats.map(c => `<option value="${c.id}"${V.f === c.id ? ' selected' : ''}>${esc(c.n)}</option>`).join('')}</select>` : ''}</div>
  <div class="ps-chips">${['All', ...cs].map(c => `<button type="button" class="${c === V.col ? 'on' : ''}" data-col="${esc(c)}">${esc(c)}</button>`).join('')}
   ${V.newCol ? `<span class="ps-newcol"><input id="psNewCol" maxlength="40" placeholder="Folder name"><button type="button" class="btn sm" data-ps="addcol">Add</button></span>` : `<button type="button" data-ps="newcol">+ New folder</button>`}</div>
  ${!all.length ? `<div class="card ps-empty"><h3>No saved prompts yet</h3><p class="mute" style="font-size:14px">Make a prompt in the "Build" tab, then tap "Save to library." Prompts are saved in this browser only, so download the important ones.</p><button type="button" class="btn sm" data-tab="build">Build a prompt</button></div>`
   : !items.length ? `<p class="mute">Nothing matches your search.</p>`
   : `<div class="ps-lib">${items.map(p => V.edit === p.id ? `<div class="card ps-item"><div class="rcf" style="margin-top:0"><label>Title<input data-e="title" value="${esc(p.title)}"></label><label>Folder<select data-e="col">${cs.map(c => `<option${c === p.col ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Notes<input data-e="notes" value="${esc(p.notes || '')}" placeholder="Who it's for, when you used it"></label><label>Prompt<textarea data-e="content" rows="12">${esc(p.content)}</textarea></label></div>
      <div class="rowbtns"><button type="button" class="btn sm" data-ps="esave" data-id="${p.id}">Save changes</button><button type="button" class="btn ghost sm" data-ps="ecancel">Cancel</button></div></div>`
    : `<div class="card ps-item"><div class="ps-ih"><div><h3>${esc(p.title)}</h3><p class="mute" style="font-size:13px;margin:4px 0 0">${esc(p.catN)} • ${esc(p.sub)} • ${esc(p.mode)} • ${fmtDate(p.up)}</p></div><span class="tag l">${esc(p.col)}</span></div>
      ${p.notes ? `<p style="font-size:14px;margin:8px 0 0">${esc(p.notes)}</p>` : ''}
      <details><summary>View prompt</summary>${pbox(p.content)}</details>
      <div class="rowbtns"><button type="button" class="btn ghost sm" data-ps="cp" data-id="${p.id}">Copy</button><button type="button" class="btn ghost sm" data-ps="edit" data-id="${p.id}">Edit</button><button type="button" class="btn ghost sm" data-ps="dup" data-id="${p.id}">Duplicate</button><button type="button" class="btn ghost sm" data-ps="pdl" data-id="${p.id}">Download</button><button type="button" class="btn ghost sm ps-del" data-ps="del" data-id="${p.id}">${V.del === p.id ? 'Sure? Delete' : 'Delete'}</button></div></div>`).join('')}</div>`}`;
}
function render() {
  if (!root) return;
  const n = lib().length;
  root.innerHTML = `<button class="btn ghost sm" data-go="toolkit">← Toolkit</button>
  <h1 style="margin-top:16px">Expert Prompt Studio</h1>
  <p class="mute" style="max-width:66ch">Turn your brief into an expert prompt for ChatGPT, Claude, Gemini or any AI tool, using the 7 parts from the <a href="#lesson/m8l8">Module 8 bonus lesson</a>.</p>
  <div class="seg ps-tabs" role="tablist">${[['build', 'Build'], ['check', 'Check'], ['lib', 'Library' + (n ? ` (${n})` : '')]].map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" class="${V.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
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
  if (d.ref) { S.refs = S.refs.includes(d.ref) ? S.refs.filter(x => x !== d.ref) : [...S.refs, d.ref]; saveDraft(); if (V.out && V.src !== 'ai') V.out = compile(); render(); return; }
  if (d.col) { V.col = d.col; render(); return; }
  const id = d.id, all = lib(), item = all.find(p => p.id === id);
  switch (d.ps) {
    case 'build':
      if (!hasBrief()) { V.err = 'Add the project, goal or product details first so the prompt has something in it.'; render(); return; }
      V.out = compile(); V.src = 'local'; V.err = ''; render(); scrollOut(); return;
    case 'gaps': askGaps(); return;
    case 'upgrade': upgrade(); return;
    case 'reset': S = blank(); V.out = ''; V.err = ''; saveDraft(); render(); return;
    case 'save': if (V.out) { save(V.out, S.b.projectName); render(); } return;
    case 'dl': dl(S.b.projectName || S.sub, V.out); return;
    case 'tocheck': V.auditIn = V.out; V.tab = 'check'; V.err = ''; quickCheck(); window.scrollTo(0, 0); return;
    case 'quick': quickCheck(); return;
    case 'deep': deepAudit(); return;
    case 'saverev': if (V.audit && V.audit.revisedPrompt) { save(clean(V.audit.revisedPrompt), 'Expert version (Deep check)', { mode: 'Deep check' }); render(); } return;
    case 'newcol': V.newCol = true; render(); setTimeout(() => { const i = root.querySelector('#psNewCol'); if (i) i.focus(); }, 20); return;
    case 'addcol': {
      const v = (root.querySelector('#psNewCol').value || '').trim(), cs = cols();
      if (v && !cs.includes(v) && v !== 'All') { ls.set(COLS, [...cs, v]); V.col = v; }
      V.newCol = false; render(); return;
    }
    case 'cp': if (item) navigator.clipboard.writeText(item.content).then(() => X.toast('Copied!'), () => X.toast('Could not copy. Open the prompt and select it.')); return;
    case 'edit': V.edit = id; V.del = null; render(); return;
    case 'ecancel': V.edit = null; render(); return;
    case 'esave': {
      const g = k => root.querySelector(`[data-e="${k}"]`).value;
      setLib(all.map(p => p.id === id ? { ...p, title: g('title').trim() || p.title, col: g('col'), notes: g('notes').trim(), content: g('content'), up: new Date().toISOString() } : p));
      V.edit = null; X.toast('Changes saved.'); render(); return;
    }
    case 'dup': if (item) { const now = new Date().toISOString(); setLib([{ ...item, id: 'p' + Date.now(), title: item.title + ' (copy)', at: now, up: now }, ...all]); render(); } return;
    case 'pdl': if (item) dl(item.title, item.content); return;
    case 'del': if (V.del !== id) { V.del = id; render(); return; } setLib(all.filter(p => p.id !== id)); V.del = null; X.toast('Deleted.'); render(); return;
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
    S = d && d.cat ? { ...blank(), ...d, lang: 'en' } : blank();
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
