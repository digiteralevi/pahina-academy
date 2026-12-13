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

  // Keys midnight, aurora and ivory are kept so portfolios saved before still open (they now show the new look).
  // acc = the color a design starts with when a student picks it; they can change it after.
  const TEMPLATES = {
    noir: { n: 'Noir Editorial', d: 'Black at gold o wine. Malaking PORTFOLIO title at signature.', dark: 1, acc: 'gold', bg: '#0b0908' },
    midnight: { n: 'Glass Future', d: 'Dark teal glass, may lumulutang na 3D cubes at glow.', dark: 1, acc: 'teal', bg: '#021012' },
    aurora: { n: 'Aurora Dream', d: 'Lavender aurora, arch photo at frosted glass.', acc: 'violet', bg: '#f1edff' },
    ivory: { n: 'Earthy Elegant', d: 'Cream, sage at terracotta, may leaf line art.', acc: 'sage', bg: '#f4eee4' },
    sunlit: { n: 'Sunlit Modern', d: 'Peach at coral, blob photo at Available badge.', acc: 'peach', bg: '#fff6ee' }
  };
  const ACC = { violet: ['#8b5cf6', '#ec4899'], gold: ['#c9a35b', '#e8d3a2'], wine: ['#8e2236', '#d9a77e'], blue: ['#3b82f6', '#8b5cf6'], teal: ['#14b8a6', '#38bdf8'], sage: ['#7d9070', '#c06a48'], sunset: ['#f97316', '#ec4899'], peach: ['#ff6b5b', '#ffae7a'], lime: ['#22c55e', '#14b8a6'] };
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

  const PJS = 'family=Plus+Jakarta+Sans:wght@400;500;600;700;800';
  const FONTS = {
    noir: 'family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Pinyon+Script&' + PJS,
    midnight: 'family=Space+Grotesk:wght@400;500;600;700&' + PJS,
    aurora: 'family=Instrument+Serif:ital@0;1&' + PJS,
    ivory: 'family=DM+Serif+Display:ital@0;1&family=Pinyon+Script&' + PJS,
    sunlit: 'family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Serif:ital@0;1&' + PJS
  };
  // Decor that floats behind each design. Pure CSS/SVG, no images, hidden from screen readers.
  const cube = n => `<b class="cb cb${n}">${'<s></s>'.repeat(6)}</b>`;
  const star = n => `<svg class="st st${n}" viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>`;
  const leaf = n => `<svg class="lf lf${n}" viewBox="0 0 200 260"><path d="M100 255C98 190 104 120 128 10"/><path d="M101 212c-30-6-48-26-52-50 26 2 46 22 52 50zM101 212c-14-14-30-28-44-44"/><path d="M103 172c28-8 44-30 46-54-26 4-44 26-46 54zM103 172c12-16 26-34 40-48"/><path d="M106 132c-28-10-42-32-42-56 25 6 40 28 42 56zM106 132c-12-18-24-36-36-50"/><path d="M114 92c26-12 38-34 36-58-24 8-36 32-36 58zM114 92c10-18 22-38 30-52"/><path d="M121 56c-22-12-30-32-26-52 20 8 28 30 26 52z"/></svg>`;
  const rays = Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, c = Math.cos(a), s = Math.sin(a); return `<line x1="${(100 + 64 * c).toFixed(1)}" y1="${(100 + 64 * s).toFixed(1)}" x2="${(100 + 92 * c).toFixed(1)}" y2="${(100 + 92 * s).toFixed(1)}"/>`; }).join('');
  const DECOR = {
    noir: '',
    midnight: cube(1) + cube(2) + cube(3),
    aurora: star(1) + star(2) + star(3),
    ivory: leaf(1) + leaf(2),
    sunlit: `<svg class="sun" viewBox="0 0 200 200"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--a2)"/><stop offset="1" style="stop-color:var(--a1)"/></linearGradient><clipPath id="sc"><circle cx="100" cy="100" r="54"/></clipPath></defs><g class="ry" style="stroke:var(--a2);stroke-width:5;stroke-linecap:round;opacity:.55">${rays}</g><circle cx="100" cy="100" r="54" fill="url(#sg)"/><g clip-path="url(#sc)" style="fill:var(--bg)"><rect x="40" y="112" width="120" height="4"/><rect x="40" y="125" width="120" height="6"/><rect x="40" y="140" width="120" height="9"/></g></svg><svg class="wv" viewBox="0 0 300 40"><path d="M2 20c25-18 50-18 75 0s50 18 75 0 50-18 75 0 50 18 71 0"/></svg>`
  };
  // Motion: scroll progress, reveal on scroll, 3D tilt on mouse. Off for reduced motion; no tilt on touch screens.
  const MOTION = `<script>(function(){var d=document,h=d.documentElement,p=d.getElementById('pg');function sp(){var m=h.scrollHeight-h.clientHeight;p.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')'}addEventListener('scroll',sp,{passive:true});sp();if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},1200)}})},{rootMargin:'0px 0px -6% 0px'});var n=0;d.querySelectorAll('section.s .eye,section.s h2,.about p,.c,.tools').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight*.92){el.classList.add('r');el.style.transitionDelay=(n++%3)*90+'ms';io.observe(el)}})}if(!matchMedia('(pointer:fine)').matches)return;d.querySelectorAll('[data-t]').forEach(function(el){var m=+el.getAttribute('data-t')||6;el.addEventListener('pointermove',function(e){var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;el.style.setProperty('--ry',((x-.5)*m).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y)*m).toFixed(2)+'deg');el.style.setProperty('--mx',(x*100).toFixed(1)+'%');el.style.setProperty('--my',(y*100).toFixed(1)+'%')});el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})})})();</script>`;

  const initials = n => (n || '').split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'P';
  const nl = s => esc(s).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>');

  const CSS = `
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 var(--bf);-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative}
:root{--bf:"Plus Jakarta Sans",system-ui,sans-serif;--hf:"Instrument Serif",Georgia,serif;--r:22px;--grad:linear-gradient(120deg,var(--a1),var(--a2))}
a{color:inherit}h1,h2,h3{margin:0;line-height:1.08;letter-spacing:-.02em;text-wrap:balance}h1,h2{font-family:var(--hf);font-weight:400}
main,header,footer{position:relative;z-index:1}
.w{max-width:1120px;margin:0 auto;padding:0 max(18px,4vw)}
.grad{background:var(--grad)}
.gtext{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
#pg{position:fixed;top:0;left:0;right:0;height:3px;background:var(--grad);transform-origin:0 50%;transform:scaleX(0);z-index:9}
.fx{position:absolute;inset:0 0 auto;height:100vh;z-index:0;pointer-events:none;overflow:hidden}
.fx i{position:absolute;display:block}
.top{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 78%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid color-mix(in srgb,var(--line) 70%,transparent)}
.top .w{display:flex;align-items:center;gap:16px;height:66px}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;text-decoration:none;font-size:15px}
.mk{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:13px;letter-spacing:.02em;flex:none}
.top nav{margin-left:auto;display:flex;gap:4px;align-items:center}
.top nav a{text-decoration:none;font-weight:600;font-size:14px;color:var(--mute);padding:8px 12px;border-radius:99px;transition:color .2s}
.top nav a:hover{color:var(--ink)}
.top nav a.cta{color:#fff;background:var(--grad)}
@media(max-width:640px){.top nav a:not(.cta){display:none}}
.hero{padding-top:clamp(40px,9vw,110px);padding-bottom:clamp(44px,7vw,80px);display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(28px,5vw,64px);align-items:center}
@media(max-width:760px){.hero{grid-template-columns:minmax(0,1fr)}.hero .ph{order:-1;max-width:250px;justify-self:start}}
.pill{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;padding:6px 13px;border-radius:99px;background:var(--chip);border:1px solid var(--line)}
.pill i{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 4px color-mix(in srgb,#22c55e 25%,transparent)}
.pill.limited i{background:#f59e0b;box-shadow:0 0 0 4px rgba(245,158,11,.25)}.pill.booked i{background:#ef4444;box-shadow:0 0 0 4px rgba(239,68,68,.22)}
.hero h1{font-size:clamp(46px,7.6vw,88px);margin:18px 0 8px;line-height:.98}
.role{font-weight:700;font-size:clamp(17px,2.2vw,21px)}
.lead{font-size:clamp(18px,2.2vw,21px);color:var(--mute);margin:14px 0 0;max-width:40ch}
.loc{font-size:14px;color:var(--mute);margin-top:12px;display:flex;align-items:center;gap:6px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 22px;border-radius:14px;font-weight:700;text-decoration:none;border:1.5px solid var(--line);background:var(--card);font-size:15px;cursor:pointer;color:var(--ink);font-family:inherit;transition:transform .2s,box-shadow .2s,border-color .2s}
.b:hover{transform:translateY(-2px)}
.b.p{border:0;color:#fff;background:var(--grad);box-shadow:0 18px 40px -18px color-mix(in srgb,var(--a1) 85%,transparent)}
.ph{justify-self:center;width:100%;max-width:360px;aspect-ratio:4/5;border-radius:30px;position:relative;isolation:isolate;transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .35s cubic-bezier(.2,.7,.2,1);transform-style:preserve-3d}
.ph::before{content:"";position:absolute;inset:-14px;border-radius:38px;background:var(--grad);opacity:.35;filter:blur(30px);z-index:-1}
.ph .in{width:100%;height:100%;border-radius:inherit;overflow:hidden;border:1px solid var(--line);display:grid;place-items:center;font-family:var(--hf);font-size:96px;color:#fff;background:var(--grad);position:relative}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.ph .dc{position:absolute;pointer-events:none}
section.s{padding:clamp(48px,8vw,96px) 0;scroll-margin-top:66px;border-top:1px solid color-mix(in srgb,var(--line) 70%,transparent)}
.eye{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--eye,var(--a1));margin-bottom:12px;display:flex;align-items:center;gap:10px}
.eye b{font-weight:800;opacity:.55}
.s h2{font-size:clamp(36px,5.2vw,58px);margin-bottom:28px}
.about{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:clamp(20px,5vw,64px)}
.about p{margin:0 0 14px;font-size:18px}
@media(max-width:760px){.about{grid-template-columns:minmax(0,1fr)}}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:16px}
.c{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:24px;position:relative;overflow:hidden;transition:transform .35s cubic-bezier(.2,.7,.2,1),border-color .3s,box-shadow .3s}
.c::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(320px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--a1) 22%,transparent),transparent 70%)}
.c:hover::before{opacity:1}
.c>*{position:relative}
.svc h3{font-size:19px;font-weight:700}.svc p{color:var(--mute);margin:8px 0 0;font-size:15px}
.svc .n{font-size:12px;font-weight:800;color:var(--mute);letter-spacing:.08em;margin-bottom:16px;display:block}
.svc .pr{display:inline-block;margin-top:16px;font-weight:800;font-size:15px;padding:6px 12px;border-radius:10px;background:var(--chip)}
.svc::after{content:"";position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,var(--a1),var(--a2));opacity:.9}
.wk{padding:0;display:flex;flex-direction:column}
.wk .im{aspect-ratio:16/10;background:linear-gradient(140deg,color-mix(in srgb,var(--a1) 40%,var(--card)),color-mix(in srgb,var(--a2) 35%,var(--card)));display:grid;place-items:center;font-family:var(--hf);font-size:40px;color:#fff;overflow:hidden}
.wk .im img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.wk:hover .im img{transform:scale(1.05)}
.wk .tx{padding:20px 22px 22px;flex:1;display:flex;flex-direction:column}
.wk h3{font-size:18px}.wk p{color:var(--mute);font-size:15px;margin:8px 0 0;flex:1}
.wk a.lk{margin-top:14px;font-weight:700;font-size:14px;text-decoration:none;color:var(--lk,var(--a1))}
.tools{overflow:hidden}
.tt{display:flex;flex-wrap:wrap;gap:10px}
.tt[aria-hidden]{display:none}
.tt span{padding:10px 16px;border-radius:12px;background:var(--chip);border:1px solid var(--line);font-weight:600;font-size:15px;white-space:nowrap}
.rates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}
.rates .c b{display:block;font-size:clamp(26px,4vw,36px);font-weight:800;letter-spacing:-.02em;line-height:1.1;margin-top:6px}
.rates .c span{font-size:14px;color:var(--mute);font-weight:600}
.note{color:var(--mute);font-size:15px;margin-top:14px}
.rv blockquote{margin:0;font-family:var(--hf);font-size:23px;line-height:1.3}
.rv .who{margin-top:16px;font-size:14px;font-weight:700}.rv .who span{display:block;color:var(--mute);font-weight:500}
.rv .q{font-family:var(--hf);font-size:60px;line-height:.5;height:26px;display:block;color:var(--a1)}
.cr{display:flex;gap:14px;align-items:center}
.cr .sl{width:48px;height:48px;border-radius:14px;flex:none;display:grid;place-items:center}
.cr b{display:block;font-size:15px}.cr small{color:var(--mute);font-size:13px}
.cr a{margin-left:auto;font-size:13px;font-weight:700;text-decoration:none;padding:7px 12px;border-radius:10px;border:1px solid var(--line);white-space:nowrap}
.ct{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(20px,5vw,56px);align-items:start}
@media(max-width:760px){.ct{grid-template-columns:minmax(0,1fr)}}
.ct .lst{display:grid;gap:10px;margin-top:22px}
form{display:grid;gap:12px}
label{font-weight:600;font-size:14px;display:grid;gap:6px}
input,textarea,select{font:16px var(--bf);padding:13px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--field,var(--bg));color:var(--ink);width:100%}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.ok{padding:14px 16px;border-radius:12px;background:color-mix(in srgb,#22c55e 14%,var(--card));font-weight:600}
.er{color:#ef4444;font-weight:600;font-size:14px}
footer{padding:34px 0 46px;border-top:1px solid color-mix(in srgb,var(--line) 70%,transparent);color:var(--mute);font-size:13px}
footer .w{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px}
footer a{color:var(--mute)}
.r{opacity:0;translate:0 26px;transition:opacity .8s cubic-bezier(.2,.7,.2,1),translate .8s cubic-bezier(.2,.7,.2,1),transform .35s cubic-bezier(.2,.7,.2,1),border-color .3s,box-shadow .3s}
.r.in{opacity:1;translate:0 0}
@property --ang{syntax:"<angle>";inherits:false;initial-value:0deg}
@media(prefers-reduced-motion:no-preference){.rise{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}.rise+.rise{animation-delay:.12s}@keyframes rise{from{opacity:0;transform:translateY(18px)}}}

.bw,.sig,.hi,.toc,.stats,.badge,.wk .no{display:none}
.svc .n em{font-style:normal}
.ph .sig,.ph .badge{position:absolute;z-index:2}
.stats{grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:14px;padding-bottom:clamp(30px,5vw,60px)}
.stats div{padding:18px 20px;border-radius:var(--r);background:var(--card);border:1px solid var(--line)}
.stats b{display:block;font-family:var(--hf);font-size:clamp(36px,5vw,52px);line-height:1;font-weight:400}
.stats span{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
.badge{align-items:center;gap:9px;padding:11px 15px;border-radius:16px;font-size:13px;font-weight:700;color:var(--ink);background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.85);backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);box-shadow:0 18px 40px -20px rgba(60,30,20,.45);white-space:nowrap}
.badge i{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,.22)}
.badge.limited i{background:#f59e0b;box-shadow:0 0 0 4px rgba(245,158,11,.22)}.badge.booked i{background:#ef4444;box-shadow:0 0 0 4px rgba(239,68,68,.2)}

/* ---- Glass Future (key: midnight) ---- */
.t-midnight{--bg:#021012;--ink:#e7fbf8;--mute:#8db3ae;--card:linear-gradient(150deg,rgba(255,255,255,.07),rgba(255,255,255,.015));--line:color-mix(in srgb,var(--a1) 26%,rgba(255,255,255,.08));--chip:rgba(255,255,255,.05);--field:rgba(0,0,0,.25);--hf:"Space Grotesk",system-ui,sans-serif;--eye:color-mix(in srgb,var(--a1) 60%,#fff);--lk:color-mix(in srgb,var(--a1) 55%,#fff);--r:20px}
.t-midnight h1,.t-midnight h2{font-weight:600;letter-spacing:-.035em}
.t-midnight .hero h1{font-size:clamp(44px,7vw,84px)}
.t-midnight .fx{perspective:900px;height:115vh}
.t-midnight .fx i:nth-child(1){width:720px;height:720px;right:-220px;top:-260px;background:radial-gradient(circle,color-mix(in srgb,var(--a1) 42%,transparent),transparent 64%);animation:drift 18s ease-in-out infinite alternate}
.t-midnight .fx i:nth-child(2){width:560px;height:560px;left:-240px;top:38%;background:radial-gradient(circle,color-mix(in srgb,var(--a2) 32%,transparent),transparent 64%);animation:drift 22s ease-in-out infinite alternate-reverse}
.t-midnight .fx i:nth-child(3){inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(65% 55% at 50% 35%,#000,transparent);mask-image:radial-gradient(65% 55% at 50% 35%,#000,transparent)}
.cb{position:absolute;width:var(--s);height:var(--s);transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(38deg)}
.cb s{position:absolute;inset:0;border-radius:6px;background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.02) 55%,color-mix(in srgb,var(--a1) 22%,transparent));border:1px solid color-mix(in srgb,var(--a1) 55%,rgba(255,255,255,.35));box-shadow:inset 0 0 calc(var(--s)/3) color-mix(in srgb,var(--a1) 30%,transparent)}
.cb s:nth-child(1){transform:translateZ(calc(var(--s)/2))}.cb s:nth-child(2){transform:rotateY(180deg) translateZ(calc(var(--s)/2))}.cb s:nth-child(3){transform:rotateY(90deg) translateZ(calc(var(--s)/2))}.cb s:nth-child(4){transform:rotateY(-90deg) translateZ(calc(var(--s)/2))}.cb s:nth-child(5){transform:rotateX(90deg) translateZ(calc(var(--s)/2))}.cb s:nth-child(6){transform:rotateX(-90deg) translateZ(calc(var(--s)/2))}
.cb1{--s:118px;right:7%;top:96px}.cb2{--s:64px;left:4%;top:64%}.cb3{--s:42px;right:36%;top:78%}
@media(max-width:760px){.cb1{--s:70px;right:6%;top:84px}.cb2{--s:40px;left:auto;right:8%;top:47%}.cb3{display:none}}
.t-midnight .ph{isolation:auto}
.t-midnight .ph .in{border:1px solid color-mix(in srgb,var(--a1) 55%,transparent);box-shadow:0 0 0 1px rgba(255,255,255,.05),0 0 50px -10px color-mix(in srgb,var(--a1) 55%,transparent),0 40px 80px -30px rgba(0,0,0,.8);transform:translateZ(30px)}
.t-midnight .ph .dc{inset:0;border-radius:inherit;border:1px solid rgba(255,255,255,.2);background:linear-gradient(140deg,rgba(255,255,255,.14),rgba(255,255,255,.02));backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transform:translateZ(-40px) translate(22px,22px)}
.t-midnight .c,.t-midnight .stats div,.t-midnight .pill{backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.t-midnight .c[data-t]{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}
.t-midnight .c:hover{border-color:color-mix(in srgb,var(--a1) 75%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px color-mix(in srgb,var(--a1) 35%,transparent),0 0 44px -12px color-mix(in srgb,var(--a1) 70%,transparent)}
.t-midnight .svc::after{display:none}
.t-midnight .svc .n{display:flex;align-items:center;gap:12px;margin-bottom:18px}
.t-midnight .svc .n em{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:13px;color:var(--ink);border:1px solid color-mix(in srgb,var(--a1) 70%,transparent);background:color-mix(in srgb,var(--a1) 14%,transparent);box-shadow:0 0 20px -4px color-mix(in srgb,var(--a1) 70%,transparent)}
.t-midnight .svc .n::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,color-mix(in srgb,var(--a1) 70%,transparent),transparent)}
.t-midnight .stats{display:grid}
.t-midnight .stats b{font-weight:600;letter-spacing:-.04em}
.t-midnight .b.p{box-shadow:0 0 0 1px color-mix(in srgb,var(--a1) 60%,transparent),0 0 34px -6px color-mix(in srgb,var(--a1) 75%,transparent)}
@media(prefers-reduced-motion:no-preference){.t-midnight .ph{animation:float 7s ease-in-out infinite}.cb{animation:cube 30s linear infinite,bob 9s ease-in-out infinite}.cb2{animation-duration:38s,11s;animation-direction:reverse,normal}.cb3{animation-duration:24s,7s}}

/* ---- Aurora Dream (key: aurora) ---- */
.t-aurora{--bg:#f1edff;--ink:#1b1638;--mute:#5d5880;--card:rgba(255,255,255,.5);--line:rgba(255,255,255,.88);--chip:rgba(255,255,255,.62);--field:rgba(255,255,255,.75);--r:28px}
.t-aurora body{background:linear-gradient(180deg,#e8e2ff 0%,#f4f0ff 45%,#eef4ff 100%)}
.t-aurora .fx{position:fixed;height:auto;bottom:0}
.t-aurora .fx i{width:70vmax;height:70vmax;border-radius:50%}
.t-aurora .fx i:nth-child(1){left:-25vmax;top:-28vmax;background:radial-gradient(circle,color-mix(in srgb,var(--a1) 48%,transparent),transparent 62%);animation:drift 20s ease-in-out infinite alternate}
.t-aurora .fx i:nth-child(2){right:-28vmax;top:2vmax;background:radial-gradient(circle,color-mix(in srgb,var(--a2) 36%,transparent),transparent 62%);animation:drift 24s ease-in-out infinite alternate-reverse}
.t-aurora .fx i:nth-child(3){left:10vmax;bottom:-36vmax;background:radial-gradient(circle,rgba(96,165,250,.36),transparent 62%);animation:drift 26s ease-in-out infinite alternate}
.st{position:absolute;width:var(--s);height:var(--s);fill:#fff;filter:drop-shadow(0 0 10px rgba(255,255,255,.9))}
.st1{--s:30px;left:8%;top:18vh}.st2{--s:18px;right:12%;top:12vh}.st3{--s:22px;right:38%;top:62vh}
.t-aurora .hero h1{font-size:clamp(52px,8.4vw,104px);letter-spacing:-.03em;line-height:.95}
.t-aurora .role{font-family:var(--hf);font-style:italic;font-weight:400;font-size:clamp(24px,3.2vw,34px)}
.t-aurora .c,.t-aurora .b:not(.p),.t-aurora .pill,.t-aurora .tt span,.t-aurora .stats div{backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%)}
.t-aurora .c,.t-aurora .stats div{box-shadow:inset 0 1px 0 rgba(255,255,255,.95),0 24px 60px -34px rgba(60,30,120,.45)}
.t-aurora .c[data-t]{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}
.t-aurora .c::before{background:radial-gradient(280px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.75),transparent 70%)}
.t-aurora .top{background:rgba(255,255,255,.4);border-bottom-color:rgba(255,255,255,.7)}
.t-aurora .ph{padding:12px;border-radius:999px 999px 40px 40px;background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.9);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 30px 70px -36px rgba(60,30,120,.55)}
.t-aurora .ph .in{border-radius:999px 999px 30px 30px;border:0}
.t-aurora .ph::before{opacity:.3}
.t-aurora .ph .badge{display:inline-flex;left:-18px;bottom:34px}
.t-aurora .hero .pill{display:none}
.t-aurora .stats{display:grid}
.t-aurora .stats b{font-style:italic}
.t-aurora section.s{border-top:0}
.t-aurora .about,.t-aurora .ct{padding:clamp(24px,4vw,48px);border-radius:56px 56px 28px 28px;background:rgba(255,255,255,.38);border:1px solid rgba(255,255,255,.85);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
@media(max-width:760px){.t-aurora .ph .badge{left:8px;bottom:18px}.t-aurora .about,.t-aurora .ct{border-radius:36px 36px 22px 22px;padding:22px}}
@media(prefers-reduced-motion:no-preference){.st{animation:twinkle 4s ease-in-out infinite}.st2{animation-delay:1.3s}.st3{animation-delay:2.4s}}

/* ---- Noir Editorial (key: noir) ---- */
.t-noir{--bg:#0b0908;--ink:#f3eee4;--mute:#a69d8e;--card:rgba(255,255,255,.025);--line:color-mix(in srgb,var(--a1) 30%,transparent);--chip:rgba(255,255,255,.04);--hf:"Cormorant Garamond",Georgia,serif;--sf:"Pinyon Script",cursive;--eye:var(--a2);--lk:var(--a2);--r:4px}
.t-noir .fx{position:fixed;height:auto;bottom:0}
.t-noir .fx i:nth-child(1){inset:0;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.t-noir .fx i:nth-child(2){width:1000px;height:700px;left:50%;top:-340px;margin-left:-500px;background:radial-gradient(closest-side,color-mix(in srgb,var(--a1) 26%,transparent),transparent)}
.t-noir h1,.t-noir h2{font-weight:500;letter-spacing:.01em}
.t-noir .hero{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center;position:relative;padding-top:clamp(28px,6vw,70px)}
.t-noir .hero>.rise:first-child{display:flex;flex-direction:column;align-items:center}
.t-noir .hero .ph{order:-1;max-width:330px;justify-self:center;z-index:1}
.t-noir .bw{display:block;position:absolute;left:0;right:0;top:clamp(40px,8vw,90px);text-align:center;font-family:var(--hf);font-weight:600;text-transform:uppercase;white-space:nowrap;font-size:clamp(60px,16vw,196px);line-height:.8;letter-spacing:.02em;color:transparent;-webkit-text-stroke:1px color-mix(in srgb,var(--a2) 75%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--a1) 38%,transparent),transparent 70%);-webkit-background-clip:text;background-clip:text;pointer-events:none;z-index:0}
.t-noir .hero h1{text-transform:uppercase;letter-spacing:.06em;font-size:clamp(34px,5.4vw,64px);margin-top:26px;background:linear-gradient(110deg,var(--ink) 30%,var(--a2) 45%,#fff 50%,var(--a2) 55%,var(--ink) 70%);background-size:260% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}
.t-noir .lead{margin-left:auto;margin-right:auto}
.t-noir .hero .pill{margin-top:30px}
.t-noir .btns{justify-content:center}
.t-noir .loc{justify-content:center}
.t-noir .ph .sig{display:block;left:50%;bottom:-30px;translate:-50% 0;font-family:var(--sf);font-size:clamp(46px,7vw,66px);line-height:1.2;color:var(--a2);white-space:nowrap;text-shadow:0 4px 20px rgba(0,0,0,.6)}
.t-noir .role{background:none;-webkit-background-clip:initial;background-clip:initial;color:var(--a2);font-family:var(--bf);font-weight:500;letter-spacing:.26em;text-transform:uppercase;font-size:13px}
.t-noir .b{border-radius:2px;letter-spacing:.12em;text-transform:uppercase;font-size:13px;border-color:var(--line)}
.t-noir .b.p{background:linear-gradient(120deg,var(--a1),var(--a2));color:#120f08;box-shadow:0 18px 40px -22px color-mix(in srgb,var(--a1) 90%,transparent)}
.t-noir .top nav a.cta{border-radius:2px;color:#120f08}
.t-noir .mk{border-radius:50%;color:#120f08}
.t-noir .ph{border-radius:200px 200px 6px 6px;padding:6px}
.t-noir .ph::before{opacity:.18}
.t-noir .ph .dc{inset:0;border-radius:inherit;padding:1.5px;background:conic-gradient(from var(--ang),var(--a1),transparent 30%,var(--a2) 50%,transparent 80%,var(--a1));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.t-noir .ph .in{border-radius:inherit;border:0;color:#120f08;filter:grayscale(.15) contrast(1.05)}
.t-noir .toc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:0 28px;padding-top:8px;padding-bottom:clamp(36px,6vw,70px)}
.t-noir .toc span{grid-column:1/-1;font-family:var(--hf);font-style:italic;font-size:28px;color:var(--a2);margin-bottom:6px}
.t-noir .toc a{display:flex;align-items:baseline;gap:14px;padding:14px 0;border-bottom:1px solid var(--line);text-decoration:none;font-family:var(--hf);font-size:22px;transition:color .25s,padding .25s}
.t-noir .toc a b{font-family:var(--bf);font-size:12px;font-weight:600;letter-spacing:.12em;color:var(--a2)}
.t-noir .toc a:hover{color:var(--a2);padding-left:8px}
.t-noir .s h2{font-size:clamp(38px,5.4vw,62px)}
.t-noir .eye::before{content:"";width:34px;height:1px;background:var(--a2)}
.t-noir .svc::after{height:1px}
.t-noir .c:hover{border-color:color-mix(in srgb,var(--a2) 60%,transparent);box-shadow:0 0 0 1px color-mix(in srgb,var(--a2) 25%,transparent),0 30px 60px -36px color-mix(in srgb,var(--a1) 55%,transparent)}
.t-noir .c::before{background:radial-gradient(300px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--a2) 14%,transparent),transparent 70%)}
.t-noir .wk .no{display:block;position:absolute;top:14px;left:16px;z-index:2;font-family:var(--hf);font-size:44px;line-height:1;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.6)}
.t-noir .wk .im{filter:saturate(.85)}
.t-noir .rv blockquote{font-size:26px;font-style:italic}
.t-noir .svc .pr,.t-noir .tt span,.t-noir .pill{border-radius:2px}
.t-noir .tt span{background:none;font-family:var(--hf);font-size:22px;font-weight:500;border:0;padding:4px 18px;color:var(--mute)}
.t-noir .tt span::after{content:"✦";margin-left:36px;font-size:12px;color:var(--a2);vertical-align:4px}
@media(max-width:760px){.t-noir .hero .ph{max-width:260px}.t-noir .hero h1{margin-top:38px}}
@media(prefers-reduced-motion:no-preference){.t-noir .hero h1{animation:shine 7s ease-in-out infinite}.t-noir .ph .dc{animation:spin 8s linear infinite}}

/* ---- Earthy Elegant (key: ivory) ---- */
.t-ivory{--bg:#f4eee4;--ink:#2e2721;--mute:#75695b;--card:#fbf7f0;--line:rgba(46,39,33,.14);--chip:#ebe3d5;--hf:"DM Serif Display",Georgia,serif;--sf:"Pinyon Script",cursive;--r:14px;--eye:var(--a1)}
.t-ivory .fx{height:120vh}
.lf{position:absolute;fill:none;stroke:color-mix(in srgb,var(--a1) 75%,var(--ink));stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;opacity:.55;transform-origin:50% 100%}
.lf1{width:min(300px,46vw);right:-30px;top:40px;rotate:-12deg;--rz:-5deg}.lf2{width:min(240px,40vw);left:-40px;top:68vh;rotate:160deg;--rz:167deg}
.t-ivory .fx i:nth-child(1){width:560px;height:560px;right:-160px;top:-160px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--a2) 18%,transparent),transparent 65%)}
@media(min-width:761px){.t-ivory .hero{grid-template-columns:minmax(0,1fr) minmax(0,1.35fr)}}
.t-ivory .hero .ph{order:-1}
.t-ivory .hero h1{font-size:clamp(46px,7.8vw,98px);text-transform:uppercase;letter-spacing:-.01em;line-height:.95}
.t-ivory .hero h1::after{content:".";color:var(--a2)}
.t-ivory .role{background:none;-webkit-background-clip:initial;background-clip:initial;color:var(--a2);font-family:var(--sf);font-weight:400;font-size:clamp(34px,4.6vw,48px);line-height:1.2}
.t-ivory .b{border-radius:99px;border-color:var(--ink);background:transparent}
.t-ivory .b.p{background:var(--a1);color:#fff;box-shadow:0 14px 30px -18px color-mix(in srgb,var(--a1) 80%,transparent)}
.t-ivory .top{background:color-mix(in srgb,var(--bg) 85%,transparent)}
.t-ivory .top nav a.cta{background:var(--ink);color:var(--bg)}
.t-ivory .mk{border-radius:50%}
.t-ivory .ph{border-radius:220px 220px 16px 16px}
.t-ivory .ph::before{opacity:.12}
.t-ivory .ph .in{border:0}
.t-ivory .ph .dc{inset:-12px;border-radius:230px 230px 24px 24px;border:1px solid color-mix(in srgb,var(--a1) 60%,transparent)}
.t-ivory section.s{border-top:1px solid var(--line)}
.t-ivory .eye{letter-spacing:.22em;font-weight:700}
.t-ivory .eye b{color:var(--a2);opacity:1}
.t-ivory .s h2{font-size:clamp(40px,6vw,70px)}
.t-ivory .c{box-shadow:0 1px 2px rgba(46,39,33,.04),0 16px 36px -26px rgba(46,39,33,.28)}
.t-ivory .c:hover{transform:translateY(-4px);box-shadow:0 1px 2px rgba(46,39,33,.04),0 28px 50px -28px rgba(46,39,33,.38)}
.t-ivory .c::before{display:none}
.t-ivory .svc::after{background:var(--a1);height:2px}
.t-ivory .svc .n{font-family:var(--hf);font-size:44px;letter-spacing:0;color:var(--a2);font-weight:400;line-height:1;margin-bottom:12px}
.t-ivory .wk{padding:12px}
.t-ivory .wk .im{border-radius:200px 200px 10px 10px;background:var(--chip);color:var(--ink)}
.t-ivory .wk .tx{padding:18px 10px 8px}
.t-ivory .wk .no{display:block;font-family:var(--sf);font-size:30px;color:var(--a2);margin:12px 10px -14px}
.t-ivory .tt span{background:none;border:0;font-family:var(--hf);font-size:clamp(26px,3.4vw,40px);font-weight:400;padding:0 14px}
.t-ivory .tt span::after{content:"\\2767";margin-left:28px;font-size:.6em;color:var(--a1);vertical-align:.15em}
@media(max-width:760px){.t-ivory .hero .ph{max-width:230px}}
@media(prefers-reduced-motion:no-preference){.lf{animation:sway 9s ease-in-out infinite alternate}.lf2{animation-duration:12s}}

/* ---- Sunlit Modern (key: sunlit) ---- */
.t-sunlit{--bg:#fff6ee;--ink:#2a1712;--mute:#7c5b50;--card:rgba(255,255,255,.7);--line:rgba(42,23,18,.1);--chip:#ffe9dc;--hf:"Bricolage Grotesque",system-ui,sans-serif;--r:24px;--eye:var(--a1)}
.t-sunlit h1,.t-sunlit h2{font-weight:800;letter-spacing:-.045em}
.t-sunlit .fx i:nth-child(1){width:760px;height:760px;right:-260px;top:-300px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--a2) 55%,transparent),transparent 64%)}
.t-sunlit .fx i:nth-child(2){width:600px;height:600px;left:-260px;top:30%;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--a1) 30%,transparent),transparent 64%);animation:drift 20s ease-in-out infinite alternate}
.sun{position:absolute;width:min(420px,70vw);right:-70px;top:30px;opacity:.9}
.sun .ry{transform-origin:100px 100px}
.wv{position:absolute;width:min(380px,60vw);left:2%;top:76vh;fill:none;stroke:var(--a1);stroke-width:2;stroke-linecap:round;opacity:.35}
.t-sunlit .hero h1{font-size:clamp(46px,7.8vw,98px);line-height:.95}
.t-sunlit .hero h1 .hi{display:block;font-size:.42em;font-weight:600;letter-spacing:-.02em;color:var(--mute);margin-bottom:.15em}
.t-sunlit .hero h1 .nm{font-family:"Instrument Serif",Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.02em;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.08em}
.t-sunlit .s h2{font-size:clamp(36px,5.4vw,60px)}
.t-sunlit .role{font-weight:800}
.t-sunlit .b{border-radius:99px;border-color:var(--ink)}.t-sunlit .b:not(.p){background:transparent}
.t-sunlit .b.p{box-shadow:0 18px 40px -18px color-mix(in srgb,var(--a1) 90%,transparent)}
.t-sunlit .mk{border-radius:50%}
.t-sunlit .hero .pill{display:none}
.t-sunlit .ph{isolation:auto;max-width:380px;aspect-ratio:1/1.08}
.t-sunlit .ph::before{inset:-8%;border-radius:50%;opacity:.5}
.t-sunlit .ph .in{border:0;border-radius:58% 42% 52% 48%/48% 56% 44% 52%;box-shadow:0 40px 70px -40px rgba(120,40,20,.55)}
.t-sunlit .ph .badge{display:inline-flex;left:-14px;bottom:22px}
.t-sunlit .ph .dc{width:84px;height:84px;right:-6px;top:8%;border-radius:50%;background:var(--grad);box-shadow:inset -10px -10px 24px rgba(0,0,0,.12),0 20px 40px -18px color-mix(in srgb,var(--a1) 80%,transparent);transform:translateZ(40px)}
.t-sunlit .stats{display:grid}
.t-sunlit .stats div{background:#fff;box-shadow:0 18px 40px -30px rgba(120,40,20,.4)}
.t-sunlit .stats b{font-weight:800;letter-spacing:-.05em;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.t-sunlit .c{box-shadow:0 18px 44px -32px rgba(120,40,20,.45)}
.t-sunlit .c:hover{transform:translateY(-5px)}
.t-sunlit .c::before{background:radial-gradient(300px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--a2) 25%,transparent),transparent 70%)}
.t-sunlit .svc::after{display:none}
.t-sunlit .svc .n em{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--chip);color:var(--a1);font-size:13px}
.t-sunlit #work .g{grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.t-sunlit .wk{padding:10px}
.t-sunlit .wk .im{aspect-ratio:4/5;border-radius:18px}
.t-sunlit .wk .tx{padding:16px 8px 8px}
.t-sunlit .tt span{border-radius:99px;background:#fff}
.t-sunlit section.s{border-top:0}
@media(max-width:760px){.t-sunlit .ph{max-width:270px}.t-sunlit .ph .badge{left:0;bottom:6px}.t-sunlit .ph .dc{width:56px;height:56px}}
@media(prefers-reduced-motion:no-preference){.t-sunlit .ph .in{animation:blob 14s ease-in-out infinite}.sun .ry{animation:spin2 60s linear infinite}.t-sunlit .ph .dc{animation:float 6s ease-in-out infinite}}

/* marquee for tools: Earthy and Noir */
.t-ivory .tools,.t-noir .tools{display:flex;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.t-ivory .tt,.t-noir .tt{flex-wrap:nowrap;flex:none;gap:0;padding-right:0}
.t-ivory .tt[aria-hidden],.t-noir .tt[aria-hidden]{display:flex}
@media(prefers-reduced-motion:no-preference){.t-ivory .tt,.t-noir .tt{animation:mq 30s linear infinite}}
@media(prefers-reduced-motion:reduce){.t-ivory .tools,.t-noir .tools{flex-wrap:wrap;-webkit-mask-image:none;mask-image:none}.t-ivory .tt,.t-noir .tt{flex-wrap:wrap}.t-ivory .tt[aria-hidden],.t-noir .tt[aria-hidden]{display:none}}

@keyframes drift{to{transform:translate3d(60px,40px,0) scale(1.12)}}
@keyframes float{50%{translate:0 -12px}}
@keyframes shine{0%,20%{background-position:100% 0}60%,100%{background-position:0 0}}
@keyframes spin{to{--ang:360deg}}
@keyframes spin2{to{transform:rotate(360deg)}}
@keyframes cube{to{transform:rotateX(336deg) rotateY(758deg)}}
@keyframes bob{50%{translate:0 -22px}}
@keyframes twinkle{50%{opacity:.35;scale:.7}}
@keyframes sway{to{rotate:var(--rz,-4deg)}}
@keyframes blob{33%{border-radius:42% 58% 46% 54%/56% 44% 56% 44%}66%{border-radius:52% 48% 60% 40%/42% 58% 42% 58%}}
@keyframes mq{to{transform:translateX(-100%)}}
@media(max-width:760px){.t-midnight .fx i:nth-child(1){width:440px;height:440px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.r{opacity:1;translate:none}}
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
    const svc = d.services.map((s, i) => `<div class="c svc" data-t><span class="n"><em>${String(i + 1).padStart(2, '0')}</em></span><h3>${esc(s.n)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}${s.p ? `<span class="pr">${esc(s.p)}</span>` : ''}</div>`).join('');
    const work = d.samples.map((s, i) => `<div class="c wk" data-t><span class="no">${String(i + 1).padStart(2, '0')}</span><div class="im">${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.t)}" loading="lazy" referrerpolicy="no-referrer">` : esc(initials(s.t))}</div><div class="tx"><h3>${esc(s.t)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : '<p></p>'}${s.url ? `<a class="lk" href="${esc(s.url)}" target="_blank" rel="noopener nofollow">View project →</a>` : ''}</div></div>`).join('');
    const rv = d.reviews.map(r => `<div class="c rv" data-t><span class="q">“</span><blockquote>${esc(r.q)}</blockquote>${r.who || r.role ? `<div class="who">${esc(r.who)}${r.role ? `<span>${esc(r.role)}</span>` : ''}</div>` : ''}</div>`).join('');
    const rates = (d.rates.hr || d.rates.pkg) ? `<div class="rates">${d.rates.hr ? `<div class="c" data-t><span>Hourly rate</span><b>${esc(d.rates.hr)}</b></div>` : ''}${d.rates.pkg ? `<div class="c" data-t><span>Packages</span><b>${esc(d.rates.pkg)}</b></div>` : ''}</div>${d.rates.note ? `<p class="note">${esc(d.rates.note)}</p>` : ''}` : '';
    const seal = `<span class="sl grad"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></span>`;
    const cr = certs.map(k => `<div class="c cr" data-t>${seal}<div><b>${esc(k.label)}</b><small>Pahina Academy • ${esc(k.code)}</small></div><a href="${esc(origin)}/verify?code=${encodeURIComponent(k.code)}" target="_blank" rel="noopener">Verify</a></div>`).join('');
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
    const S = [d.about && ['about', 'About'], svc && ['services', 'Services'], work && ['work', 'Selected work'], d.tools.length && ['tools', 'Toolkit'], rates && ['rates', 'Rates'], rv && ['reviews', 'Client love'], cr && ['credentials', 'Credentials'], ['contact', 'Contact']].filter(Boolean);
    const toc = `<nav class="w toc" aria-label="Contents"><span>Contents</span>${S.map(([id, t], i) => `<a href="#${id}"><b>${String(i + 1).padStart(2, '0')}</b>${t}</a>`).join('')}</nav>`;
    const plural = (n, a, b) => `<div><b>${n}</b><span>${n === 1 ? a : b}</span></div>`;
    const st = [d.services.length && plural(d.services.length, 'Service', 'Services'), d.samples.length && plural(d.samples.length, 'Project', 'Projects'), d.tools.length && plural(d.tools.length, 'Tool', 'Tools'), d.reviews.length && plural(d.reviews.length, 'Client review', 'Client reviews'), certs.length && plural(certs.length, 'Certificate', 'Certificates')].filter(Boolean);
    const stats = st.length >= 2 ? `<div class="w stats">${st.join('')}</div>` : '';
    const sigName = name.length > 16 ? first : name;
    let eyeN = 0;
    const eye = t => `<b>${String(++eyeN).padStart(2, '0')}</b>${t}`;
    const toolSpans = d.tools.map(t => `<span>${esc(t)}</span>`).join('');
    const desc = d.headline || `${name}${d.title ? ', ' + d.title : ''}`;
    return `<!DOCTYPE html><html lang="en" class="t-${d.template}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}${d.title ? ' • ' + esc(d.title) : ''}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(name)}${d.title ? ' • ' + esc(d.title) : ''}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="profile">${x.slug && origin ? `<meta property="og:url" content="${esc(origin)}/p/${esc(x.slug)}"><link rel="canonical" href="${esc(origin)}/p/${esc(x.slug)}">` : ''}
<meta name="theme-color" content="${TEMPLATES[d.template].bg}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${FONTS[d.template]}&display=swap" rel="stylesheet">
<style>:root{--a1:${a1};--a2:${a2}}${CSS}</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name, jobTitle: d.title || undefined, description: d.headline || undefined, address: d.location ? { '@type': 'PostalAddress', addressLocality: d.location } : undefined, knowsAbout: d.tools.length ? d.tools : undefined }).replace(/</g, '\\u003c')}</script>
</head><body>
<div id="pg"></div><div class="fx" aria-hidden="true"><i></i><i></i><i></i>${DECOR[d.template]}</div>
<header class="top"><div class="w"><a class="brand" href="#"><span class="mk grad">${esc(initials(name))}</span>${esc(name)}</a><nav>${nav}</nav></div></header>
<main>
<div class="w hero"><div class="rise"><span class="pill ${d.avail}"><i></i>${esc(AVAIL[d.avail])}</span><h1><span class="hi">Hi, I'm </span><span class="nm">${esc(name)}</span></h1>${d.title ? `<div class="role gtext">${esc(d.title)}</div>` : ''}${d.headline ? `<p class="lead">${esc(d.headline)}</p>` : ''}${d.location ? `<div class="loc"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>${esc(d.location)}</div>` : ''}<div class="btns">${primary}${second}</div></div>
<div class="ph rise" data-t="14"><span class="dc"></span><div class="in">${photo ? `<img src="${photo}" alt="${esc(name)}">` : esc(initials(name))}</div><span class="sig" aria-hidden="true">${esc(sigName)}</span><span class="badge ${d.avail}"><i></i>${esc(AVAIL[d.avail])}</span></div><div class="bw" aria-hidden="true">Portfolio</div></div>
${stats}${toc}
${d.about ? `<section class="s" id="about"><div class="w about"><div><div class="eye">${eye('About')}</div><h2>Hi, I'm ${esc(first)}.</h2></div><div><p>${nl(d.about)}</p></div></div></section>` : ''}
${svc ? `<section class="s" id="services"><div class="w"><div class="eye">${eye('Services')}</div><h2>How I can help</h2><div class="g sv">${svc}</div></div></section>` : ''}
${work ? `<section class="s" id="work"><div class="w"><div class="eye">${eye('Selected work')}</div><h2>Projects and samples</h2><div class="g">${work}</div></div></section>` : ''}
${d.tools.length ? `<section class="s" id="tools"><div class="w"><div class="eye">${eye('Toolkit')}</div><h2>Tools I use</h2><div class="tools"><div class="tt">${toolSpans}</div><div class="tt" aria-hidden="true">${toolSpans}</div></div></div></section>` : ''}
${rates ? `<section class="s" id="rates"><div class="w"><div class="eye">${eye('Rates')}</div><h2>Investment</h2>${rates}</div></section>` : ''}
${rv ? `<section class="s" id="reviews"><div class="w"><div class="eye">${eye('Client love')}</div><h2>What clients say</h2><div class="g">${rv}</div></div></section>` : ''}
${cr ? `<section class="s" id="credentials"><div class="w"><div class="eye">${eye('Credentials')}</div><h2>Verified training</h2><div class="g">${cr}</div></div></section>` : ''}
<section class="s" id="contact"><div class="w ct"><div><div class="eye">${eye('Contact')}</div><h2>Let's work together.</h2><p style="color:var(--mute);font-size:17px;margin:0">${hasForm ? 'Send a short message about your business and what you need. I usually reply within 1 to 2 business days.' : 'Reach me through any of these.'}</p><div class="lst">${contactList}</div></div>${form}</div></section>
</main>
<footer><div class="w"><span>© ${new Date().getFullYear()} ${esc(name)}</span><span>Portfolio made with <a href="${esc(origin || '')}/" target="_blank" rel="noopener">Pahina Academy</a></span></div></footer>
${MOTION}${script}
</body></html>`;
  }

  G.PFRender = { clean, page, TEMPLATES, ACC, AVAIL, url, email };
})(typeof window !== 'undefined' ? window : globalThis);
