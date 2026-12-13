// Pahina Academy portfolio: shared cleaner + renderer.
// Used by the in-app builder (live preview) and by functions/p/[slug].js (the public page).
// Everything a student types goes through clean() and esc() before it reaches HTML.
(function (G) {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clip = (s, n) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, n);
  function url(s, httpsOnly) {
    s = clip(s, 500);
    if (!s) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s.replace(/^\/+/, '');
    try {
      const u = new URL(s);
      if (!(u.protocol === 'https:' || (!httpsOnly && u.protocol === 'http:'))) return '';
      if (!u.hostname.includes('.') || u.username || u.password) return '';
      return u.href;
    } catch (e) { return ''; }
  }
  const email = s => { s = clip(s, 120); return /^[^\s@<>"'()]+@[^\s@<>"'()]+\.[a-z]{2,}$/i.test(s) ? s : ''; };

  const TEMPLATES = {
    midnight: { n: 'Midnight', d: 'Dark at premium. Pang-tech na dating.' },
    ivory: { n: 'Ivory', d: 'Light at elegant. Parang magazine.' },
    aurora: { n: 'Aurora', d: 'Soft gradient at glass cards.' }
  };
  const ACC = { violet: ['#8b5cf6', '#ec4899'], gold: ['#c9a35b', '#e8d3a2'], blue: ['#3b82f6', '#8b5cf6'], teal: ['#14b8a6', '#3b82f6'], sunset: ['#f97316', '#ec4899'], lime: ['#22c55e', '#14b8a6'] };
  const AVAIL = { open: 'Open for new clients', limited: 'Limited slots this month', booked: 'Fully booked, waitlist open' };

  function clean(d) {
    d = d && typeof d === 'object' ? d : {};
    const arr = (a, max, f) => (Array.isArray(a) ? a : []).slice(0, max).map(x => (x && typeof x === 'object') || typeof x === 'string' ? f(x) : null).filter(Boolean);
    const r = d.rates || {}, c = d.contact || {};
    return {
      template: TEMPLATES[d.template] ? d.template : 'midnight',
      accent: ACC[d.accent] ? d.accent : 'violet',
      name: clip(d.name, 60),
      title: clip(d.title, 60),
      headline: clip(d.headline, 160),
      about: clip(d.about, 1500),
      location: clip(d.location, 60),
      avail: AVAIL[d.avail] ? d.avail : 'open',
      usePhoto: d.usePhoto !== false,
      services: arr(d.services, 8, s => { const n = clip(s.n, 60); return n ? { n, d: clip(s.d, 260), p: clip(s.p, 40) } : null; }),
      samples: arr(d.samples, 9, s => { const t = clip(s.t, 70); return t ? { t, d: clip(s.d, 260), url: url(s.url), img: url(s.img, true) } : null; }),
      tools: [...new Set(arr(d.tools, 24, t => clip(t, 30) || null))],
      rates: { hr: clip(r.hr, 40), pkg: clip(r.pkg, 70), note: clip(r.note, 220) },
      reviews: arr(d.reviews, 6, x => { const q = clip(x.q, 420); return q ? { q, who: clip(x.who, 60), role: clip(x.role, 60) } : null; }),
      contact: { email: email(c.email), book: url(c.book), msg: url(c.msg), profile: url(c.profile) },
      inquiry: d.inquiry !== false,
      showCerts: d.showCerts !== false
    };
  }

  const initials = n => (n || '').split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'P';
  const nl = s => esc(s).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>');

  const CSS = `
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Plus Jakarta Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
a{color:inherit}h1,h2,h3{margin:0;line-height:1.08;letter-spacing:-.02em;text-wrap:balance}h1,h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400}
.w{max-width:1080px;margin:0 auto;padding:0 max(18px,4vw)}
.t-midnight{--bg:#07060e;--ink:#f5f3ff;--mute:#a29db9;--card:rgba(255,255,255,.035);--line:rgba(255,255,255,.1);--chip:rgba(255,255,255,.06)}
.t-ivory{--bg:#fbfaf6;--ink:#17142b;--mute:#605b76;--card:#ffffff;--line:rgba(23,20,43,.1);--chip:#f3f1ea}
.t-aurora{--bg:#f5f2ff;--ink:#17142b;--mute:#5d587a;--card:rgba(255,255,255,.62);--line:rgba(255,255,255,.9);--chip:rgba(255,255,255,.7)}
.t-aurora body,.t-aurora{background:radial-gradient(60% 50% at 90% 0%,color-mix(in srgb,var(--a1) 30%,transparent),transparent 70%),radial-gradient(50% 50% at 0% 40%,color-mix(in srgb,var(--a2) 22%,transparent),transparent 70%),var(--bg) fixed}
.grad{background:linear-gradient(120deg,var(--a1),var(--a2))}
.gtext{background:linear-gradient(120deg,var(--a1),var(--a2));-webkit-background-clip:text;background-clip:text;color:transparent}
.top{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid color-mix(in srgb,var(--line) 70%,transparent)}
.top .w{display:flex;align-items:center;gap:16px;height:64px}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;text-decoration:none;font-size:15px}
.mk{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:13px;letter-spacing:.02em}
.top nav{margin-left:auto;display:flex;gap:4px;align-items:center}
.top nav a{text-decoration:none;font-weight:600;font-size:14px;color:var(--mute);padding:8px 12px;border-radius:99px}
.top nav a.cta{color:#fff;background:linear-gradient(120deg,var(--a1),var(--a2))}
@media(max-width:640px){.top nav a:not(.cta){display:none}}
.hero{padding:clamp(48px,9vw,110px) 0 clamp(40px,6vw,70px);display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(28px,5vw,60px);align-items:center}
@media(max-width:760px){.hero{grid-template-columns:minmax(0,1fr)}.hero .ph{order:-1;max-width:260px}}
.pill{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;padding:6px 13px;border-radius:99px;background:var(--chip);border:1px solid var(--line)}
.pill i{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 4px color-mix(in srgb,#22c55e 25%,transparent)}
.pill.limited i{background:#f59e0b;box-shadow:0 0 0 4px rgba(245,158,11,.25)}.pill.booked i{background:#ef4444;box-shadow:0 0 0 4px rgba(239,68,68,.22)}
.hero h1{font-size:clamp(44px,7.5vw,84px);margin:18px 0 6px;line-height:.98}
.role{font-weight:700;font-size:clamp(17px,2.2vw,21px)}
.lead{font-size:clamp(18px,2.2vw,21px);color:var(--mute);margin:14px 0 0;max-width:40ch}
.loc{font-size:14px;color:var(--mute);margin-top:12px;display:flex;align-items:center;gap:6px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 22px;border-radius:14px;font-weight:700;text-decoration:none;border:1.5px solid var(--line);background:var(--card);font-size:15px;cursor:pointer;color:var(--ink);font-family:inherit}
.b.p{border:0;color:#fff;background:linear-gradient(120deg,var(--a1),var(--a2));box-shadow:0 18px 40px -18px color-mix(in srgb,var(--a1) 85%,transparent)}
.ph{justify-self:center;width:100%;max-width:360px;aspect-ratio:4/5;border-radius:30px;position:relative;isolation:isolate}
.ph::before{content:"";position:absolute;inset:-14px;border-radius:38px;background:linear-gradient(140deg,var(--a1),var(--a2));opacity:.35;filter:blur(30px);z-index:-1}
.ph .in{width:100%;height:100%;border-radius:inherit;overflow:hidden;border:1px solid var(--line);display:grid;place-items:center;font-family:"Instrument Serif",Georgia,serif;font-size:96px;color:#fff;background:linear-gradient(140deg,var(--a1),var(--a2))}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.t-ivory .ph::before{opacity:.18}
section.s{padding:clamp(44px,7vw,84px) 0;border-top:1px solid color-mix(in srgb,var(--line) 70%,transparent)}
.eye{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--a1);margin-bottom:12px}
.t-midnight .eye{color:color-mix(in srgb,var(--a1) 70%,#fff)}
.s h2{font-size:clamp(34px,5vw,54px);margin-bottom:26px}
.about{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:clamp(20px,5vw,60px)}
.about p{margin:0 0 14px;font-size:18px}
@media(max-width:760px){.about{grid-template-columns:minmax(0,1fr)}}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:16px}
.c{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px;position:relative;overflow:hidden}
.t-aurora .c{backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);box-shadow:0 20px 50px -30px rgba(40,20,90,.35)}
.t-ivory .c{box-shadow:0 1px 2px rgba(23,20,43,.04),0 14px 34px -22px rgba(23,20,43,.18)}
.svc h3{font-size:19px;font-weight:700}.svc p{color:var(--mute);margin:8px 0 0;font-size:15px}
.svc .n{font-size:12px;font-weight:800;color:var(--mute);letter-spacing:.08em;margin-bottom:16px;display:block}
.svc .pr{display:inline-block;margin-top:16px;font-weight:800;font-size:15px;padding:6px 12px;border-radius:10px;background:var(--chip)}
.svc::after{content:"";position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,var(--a1),var(--a2));opacity:.9}
.wk{padding:0;display:flex;flex-direction:column}
.wk .im{aspect-ratio:16/10;background:linear-gradient(140deg,color-mix(in srgb,var(--a1) 40%,var(--card)),color-mix(in srgb,var(--a2) 35%,var(--card)));display:grid;place-items:center;font-family:"Instrument Serif",Georgia,serif;font-size:40px;color:#fff}
.wk .im img{width:100%;height:100%;object-fit:cover;display:block}
.wk .tx{padding:20px 22px 22px;flex:1;display:flex;flex-direction:column}
.wk h3{font-size:18px}.wk p{color:var(--mute);font-size:15px;margin:8px 0 0;flex:1}
.wk a.lk{margin-top:14px;font-weight:700;font-size:14px;text-decoration:none;color:var(--a1)}
.t-midnight .wk a.lk{color:color-mix(in srgb,var(--a1) 60%,#fff)}
.tools{display:flex;flex-wrap:wrap;gap:10px}
.tools span{padding:10px 16px;border-radius:12px;background:var(--chip);border:1px solid var(--line);font-weight:600;font-size:15px}
.rates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}
.rates .c b{display:block;font-size:clamp(26px,4vw,34px);font-weight:800;letter-spacing:-.02em;line-height:1.1;margin-top:6px}
.rates .c span{font-size:14px;color:var(--mute);font-weight:600}
.note{color:var(--mute);font-size:15px;margin-top:14px}
.rv blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-size:23px;line-height:1.3}
.rv .who{margin-top:16px;font-size:14px;font-weight:700}.rv .who span{display:block;color:var(--mute);font-weight:500}
.rv .q{font-family:"Instrument Serif",Georgia,serif;font-size:60px;line-height:.5;height:26px;display:block;color:var(--a1)}
.cr{display:flex;gap:14px;align-items:center}
.cr .sl{width:48px;height:48px;border-radius:14px;flex:none;display:grid;place-items:center}
.cr b{display:block;font-size:15px}.cr small{color:var(--mute);font-size:13px}
.cr a{margin-left:auto;font-size:13px;font-weight:700;text-decoration:none;padding:7px 12px;border-radius:10px;border:1px solid var(--line);white-space:nowrap}
.ct{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(20px,5vw,56px);align-items:start}
@media(max-width:760px){.ct{grid-template-columns:minmax(0,1fr)}}
.ct .lst{display:grid;gap:10px;margin-top:22px}
form{display:grid;gap:12px}
label{font-weight:600;font-size:14px;display:grid;gap:6px}
input,textarea,select{font:16px "Plus Jakarta Sans",sans-serif;padding:13px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);width:100%}
.t-aurora input,.t-aurora textarea,.t-aurora select{background:rgba(255,255,255,.75)}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.ok{padding:14px 16px;border-radius:12px;background:color-mix(in srgb,#22c55e 14%,var(--card));font-weight:600}
.er{color:#ef4444;font-weight:600;font-size:14px}
footer{padding:34px 0 46px;border-top:1px solid color-mix(in srgb,var(--line) 70%,transparent);color:var(--mute);font-size:13px}
footer .w{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px}
footer a{color:var(--mute)}
@media(prefers-reduced-motion:no-preference){.rise{animation:rise .7s cubic-bezier(.2,.7,.2,1) both}@keyframes rise{from{opacity:0;transform:translateY(14px)}}}
`;

  // ctx: { name, photo, certs:[{label, code}], slug, origin, preview }
  function page(raw, ctx) {
    const d = clean(raw), x = ctx || {};
    const name = d.name || x.name || 'Your Name';
    const first = name.split(' ')[0];
    const [a1, a2] = ACC[d.accent];
    const photo = d.usePhoto && x.photo && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x.photo) ? x.photo : '';
    const c = d.contact;
    const hasForm = d.inquiry;
    const certs = d.showCerts ? (x.certs || []) : [];
    const origin = x.origin || '';
    const primary = c.book ? `<a class="b p" href="${esc(c.book)}" target="_blank" rel="noopener">Book a call</a>` : hasForm ? `<a class="b p" href="#contact">Send an inquiry</a>` : c.email ? `<a class="b p" href="mailto:${esc(c.email)}">Email me</a>` : '';
    const second = [
      c.book && hasForm ? `<a class="b" href="#contact">Send an inquiry</a>` : '',
      c.msg ? `<a class="b" href="${esc(c.msg)}" target="_blank" rel="noopener">Message me</a>` : '',
      d.samples.length ? `<a class="b" href="#work">See my work</a>` : ''
    ].filter(Boolean).slice(0, 2).join('');
    const nav = [d.services.length ? '<a href="#services">Services</a>' : '', d.samples.length ? '<a href="#work">Work</a>' : '', d.reviews.length ? '<a href="#reviews">Reviews</a>' : '', '<a class="cta" href="#contact">Hire me</a>'].join('');
    const svc = d.services.map((s, i) => `<div class="c svc"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.n)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}${s.p ? `<span class="pr">${esc(s.p)}</span>` : ''}</div>`).join('');
    const work = d.samples.map(s => `<div class="c wk"><div class="im">${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.t)}" loading="lazy" referrerpolicy="no-referrer">` : esc(initials(s.t))}</div><div class="tx"><h3>${esc(s.t)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : '<p></p>'}${s.url ? `<a class="lk" href="${esc(s.url)}" target="_blank" rel="noopener nofollow">View project →</a>` : ''}</div></div>`).join('');
    const rv = d.reviews.map(r => `<div class="c rv"><span class="q">“</span><blockquote>${esc(r.q)}</blockquote>${r.who || r.role ? `<div class="who">${esc(r.who)}${r.role ? `<span>${esc(r.role)}</span>` : ''}</div>` : ''}</div>`).join('');
    const rates = (d.rates.hr || d.rates.pkg) ? `<div class="rates">${d.rates.hr ? `<div class="c"><span>Hourly rate</span><b>${esc(d.rates.hr)}</b></div>` : ''}${d.rates.pkg ? `<div class="c"><span>Packages</span><b>${esc(d.rates.pkg)}</b></div>` : ''}</div>${d.rates.note ? `<p class="note">${esc(d.rates.note)}</p>` : ''}` : '';
    const seal = `<span class="sl grad"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></span>`;
    const cr = certs.map(k => `<div class="c cr">${seal}<div><b>${esc(k.label)}</b><small>Pahina Academy • ${esc(k.code)}</small></div><a href="${esc(origin)}/verify?code=${encodeURIComponent(k.code)}" target="_blank" rel="noopener">Verify</a></div>`).join('');
    const opts = d.services.map(s => `<option>${esc(s.n)}</option>`).join('') + '<option>Something else</option>';
    const contactList = [
      c.book ? `<a class="b p" href="${esc(c.book)}" target="_blank" rel="noopener">Book a call</a>` : '',
      c.email ? `<a class="b" href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : '',
      c.msg ? `<a class="b" href="${esc(c.msg)}" target="_blank" rel="noopener">Message me</a>` : '',
      c.profile ? `<a class="b" href="${esc(c.profile)}" target="_blank" rel="noopener">View my profile</a>` : ''
    ].filter(Boolean).join('');
    const form = hasForm ? `<div class="c"><form id="iq" novalidate>
<label>Your name<input name="nm" maxlength="80" required autocomplete="name"></label>
<label>Email or Messenger link<input name="ct" maxlength="160" required autocomplete="email"></label>
<label>What do you need?<select name="sv">${opts}</select></label>
<label>Tell me about your business and goal<textarea name="ms" rows="4" maxlength="1500" required></textarea></label>
<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
<button class="b p" type="submit">Send inquiry</button>
<p class="er" id="iqe" hidden></p>
<p style="margin:0;font-size:13px;color:var(--mute)">Your message goes straight to ${esc(first)}. Your details are only used to reply to you.</p>
</form></div>` : '';
    const script = hasForm ? `<script>(function(){var f=document.getElementById('iq');if(!f)return;var e=document.getElementById('iqe');f.addEventListener('submit',function(ev){ev.preventDefault();e.hidden=true;var v=function(n){return f.elements[n].value.trim()};if(v('nm').length<2||v('ct').length<5||v('ms').length<5){e.textContent='Please fill in your name, contact and message.';e.hidden=false;return}${x.preview ? `e.textContent='Preview lang ito. Gagana ang form pag naka-publish na ang portfolio mo.';e.hidden=false;return;` : ''}var b=f.querySelector('button');b.disabled=true;b.textContent='Sending...';fetch('/api/inquiry',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({slug:${JSON.stringify(x.slug || '').replace(/</g, '\\u003c')},name:v('nm'),contact:v('ct'),service:v('sv'),message:v('ms'),website:v('website')})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||'Something went wrong.');f.outerHTML='<p class="ok">Thank you! Your message was sent. Expect a reply soon.</p>'})}).catch(function(err){e.textContent=err.message||'Could not send. Please try again.';e.hidden=false;b.disabled=false;b.textContent='Send inquiry'})})})();</script>` : '';
    const desc = d.headline || `${name}${d.title ? ', ' + d.title : ''}`;
    return `<!DOCTYPE html><html lang="en" class="t-${d.template}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}${d.title ? ' • ' + esc(d.title) : ''}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(name)}${d.title ? ' • ' + esc(d.title) : ''}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="profile">${x.slug && origin ? `<meta property="og:url" content="${esc(origin)}/p/${esc(x.slug)}"><link rel="canonical" href="${esc(origin)}/p/${esc(x.slug)}">` : ''}
<meta name="theme-color" content="${d.template === 'midnight' ? '#07060e' : '#fbfaf6'}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>:root{--a1:${a1};--a2:${a2}}${CSS}</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name, jobTitle: d.title || undefined, description: d.headline || undefined, address: d.location ? { '@type': 'PostalAddress', addressLocality: d.location } : undefined, knowsAbout: d.tools.length ? d.tools : undefined }).replace(/</g, '\\u003c')}</script>
</head><body>
<header class="top"><div class="w"><a class="brand" href="#"><span class="mk grad">${esc(initials(name))}</span>${esc(name)}</a><nav>${nav}</nav></div></header>
<main>
<div class="w hero"><div class="rise"><span class="pill ${d.avail}"><i></i>${esc(AVAIL[d.avail])}</span><h1>${esc(name)}</h1>${d.title ? `<div class="role gtext">${esc(d.title)}</div>` : ''}${d.headline ? `<p class="lead">${esc(d.headline)}</p>` : ''}${d.location ? `<div class="loc"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>${esc(d.location)}</div>` : ''}<div class="btns">${primary}${second}</div></div>
<div class="ph rise"><div class="in">${photo ? `<img src="${photo}" alt="${esc(name)}">` : esc(initials(name))}</div></div></div>
${d.about ? `<section class="s"><div class="w about"><div><div class="eye">About</div><h2>Hi, I'm ${esc(first)}.</h2></div><div><p>${nl(d.about)}</p></div></div></section>` : ''}
${svc ? `<section class="s" id="services"><div class="w"><div class="eye">Services</div><h2>How I can help</h2><div class="g">${svc}</div></div></section>` : ''}
${work ? `<section class="s" id="work"><div class="w"><div class="eye">Selected work</div><h2>Projects and samples</h2><div class="g">${work}</div></div></section>` : ''}
${d.tools.length ? `<section class="s"><div class="w"><div class="eye">Toolkit</div><h2>Tools I use</h2><div class="tools">${d.tools.map(t => `<span>${esc(t)}</span>`).join('')}</div></div></section>` : ''}
${rates ? `<section class="s"><div class="w"><div class="eye">Rates</div><h2>Investment</h2>${rates}</div></section>` : ''}
${rv ? `<section class="s" id="reviews"><div class="w"><div class="eye">Client love</div><h2>What clients say</h2><div class="g">${rv}</div></div></section>` : ''}
${cr ? `<section class="s"><div class="w"><div class="eye">Credentials</div><h2>Verified training</h2><div class="g">${cr}</div></div></section>` : ''}
<section class="s" id="contact"><div class="w ct"><div><div class="eye">Contact</div><h2>Let's work together.</h2><p style="color:var(--mute);font-size:17px;margin:0">${hasForm ? 'Send a short message about your business and what you need. I usually reply within 1 to 2 business days.' : 'Reach me through any of these.'}</p><div class="lst">${contactList}</div></div>${form}</div></section>
</main>
<footer><div class="w"><span>© ${new Date().getFullYear()} ${esc(name)}</span><span>Portfolio made with <a href="${esc(origin || '')}/" target="_blank" rel="noopener">Pahina Academy</a></span></div></footer>
${script}
</body></html>`;
  }

  G.PFRender = { clean, page, TEMPLATES, ACC, AVAIL, url, email };
})(typeof window !== 'undefined' ? window : globalThis);
