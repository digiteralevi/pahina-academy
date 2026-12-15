// PART A: Digital Solutions Foundation (FREE). Five-lesson "Digital Solutions Mindset" + Digital Workspace & Account Setup Guide
// + Cost & Requirements Directory. Free content, so it lives in public/. Pahina Pro content is NOT here (see lib/pro-content.js).
// Screenshots: each guide step with `shot` has a slot. An admin attaches the real screenshot in /admin (Media tab),
// key `g-<guide id>-<step number>`. Until then, the step shows "Screenshot coming" (never a fake image).
(() => {
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const P = (t, label) => `${label ? `<p class="plabel">${label}</p>` : ''}<div class="pbox"><button class="copy" type="button">Copy</button><pre class="prompt">${e(t.trim())}</pre></div>`;
const A = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text || href.replace(/^https:\/\//, '')}</a>`;
const flow = items => `<div class="flowd">${items.map((x, i) => `${i ? '<i aria-hidden="true">→</i>' : ''}<span>${x}</span>`).join('')}</div>`;
const H = (n, t) => `<h3><span>${n}</span>${t}</h3>`;

const lessons = [
{
  id: 'f1l1', t: 'From "taga-gawa" to taga-solve: ano ang Digital Solutions Provider', min: 7,
  key: 'Hindi ka nagbebenta ng website. Nagbebenta ka ng solution sa isang problema ng business, at tool lang ang website.',
  body: `
${H(1, 'What is it?')}
<p>Ang <b>Digital Solutions Provider</b> ay freelancer na tumitingin muna sa <b>problema</b> ng business bago pumili ng <b>tool</b>. Ganito ang order, palagi:</p>
${flow(['Problema ng business', 'Solution', 'Tool na gagamitin'])}
<p>Example: "Walang nagbu-book sa salon tuwing gabi kasi sarado ang Messenger nila" (problema) → "Online booking na open 24/7" (solution) → "Google Form + Google Sheets, o booking page sa website" (tool).</p>
<p>Ang <b>taga-gawa</b> naman, tool agad: "Gawan kita ng website, ₱5,000." Walang tanong kung ano ba talaga ang kailangan.</p>

${H(2, 'Why does it matter?')}
<ul><li><b>Mas madaling mag-close.</b> Pag may problema kang tinuro na totoo, mas madaling mag-yes si client kasi kita niya ang value.</li>
<li><b>Mas mataas ang singil.</b> Ang "website" ay commodity. Ang "solution para dumami ang bookings" ay may kitang kapalit.</li>
<li><b>Hindi ka nalulunod sa tools.</b> Hindi mo kailangan aralin lahat ng app. Aaralin mo lang ang tool na sagot sa problema.</li></ul>

${H(3, 'How do you do it?')}
<ol><li><b>Itanong ang 3 problem questions</b> bago ka mag-offer ng kahit ano:
<ul><li>"Saan po kayo pinaka-nahihirapan ngayon sa customers o inquiries?"</li><li>"Ano po ang paulit-ulit n'yong ginagawa every day na sana automatic na lang?"</li><li>"Kung may isang bagay pong maaayos this month, ano 'yon?"</li></ul></li>
<li><b>Isulat ang problema sa isang sentence</b>, gamit ang words ni client. Example: "Nawawala ang orders kasi nasa iba-ibang chat."</li>
<li><b>Pumili ng pinakasimpleng solution na gagana.</b> Hindi laging website. Minsan Google Form lang at Sheet.</li>
<li><b>Tsaka mo pa lang piliin ang tool.</b> Gamitin ang Workspace Guide (nasa section na 'to) para malaman kung anong account ang kailangan.</li></ol>

${H(4, 'Real example')}
<p>Si Mika, VA ng isang dental clinic. Instead na "Gawan ko po kayo ng website," tinanong niya ang 3 problem questions. Sagot ng dentist: "Ang daming nagtatanong ng presyo sa Messenger tapos hindi na bumabalik."</p>
<blockquote class="bad">Taga-gawa: "Gawan ko po kayo ng website, may 5 pages, ₱8,000."</blockquote>
<blockquote class="good">Taga-solve: "Napansin ko pong price ang laging tanong. Gagawa po ako ng page na may malinaw na price list at 'Book a schedule' button, para diretso na sila sa booking instead na mag-chat lang. Puwede po nating i-track kung ilan ang nagbu-book every week."</blockquote>
<p>Pareho silang website ang gagawin. Pero ang pangalawa, may malinaw na dahilan at may sukatan ng success.</p>

${H(5, 'Your turn')}
<p>Gamitin ang prompt na 'to para i-practice ang "problema → solution → tool." Palitan ang nasa [brackets].</p>
${P(`Ikaw ay experienced digital solutions consultant para sa small businesses sa Pilipinas.
Business: [hal. milk tea shop sa Marikina, may FB page, walang website]
Problemang sinabi ng owner: [hal. "Ang gulo ng orders sa Messenger, may nakakalimutan kami"]

1. I-rewrite ang problema sa isang malinaw na sentence.
2. Magbigay ng 3 possible solutions, mula pinakasimple hanggang pinaka-advanced.
3. Sa bawat solution, sabihin: anong tool, magkano ang possible cost (free o paid), at gaano katagal i-setup.
4. Irekomenda ang isang solution na pinaka-bagay sa maliit na budget, at sabihin kung bakit.
Simple Taglish, walang jargon. Kung may hindi ka sure, sabihin mo.`)}
<p class="mute">Troubleshooting: kung masyadong technical ang sagot ng AI, i-reply: "Mas simple pa, parang ipapaliwanag mo sa may-ari ng tindahan na hindi techy."</p>`,
  actions: ['Isulat ang 3 problem questions sa Notes app mo.', 'Gamitin ang prompt sa isang business na kilala mo (kahit sari-sari store ng kapitbahay).', 'Isulat ang isang "problema → solution → tool" na sentence.']
},
{
  id: 'f1l2', t: 'Problema muna bago tool: ang 6 na common business problems', min: 8,
  key: 'Halos lahat ng small business, isa sa 6 na problemang ito ang meron. Kabisaduhin mo ang 6, at alam mo na agad ang i-o-offer.',
  body: `
${H(1, 'What is it?')}
<p>Ito ang cheat sheet mo. Anim na problema, at ang usual na simpleng solution:</p>
<div class="scroll"><table class="tbl"><thead><tr><th>Problema</th><th>Senyales</th><th>Simpleng solution</th></tr></thead><tbody>
<tr><td><b>1. Hindi sila makita</b></td><td>Wala sa Google Maps, walang website, luma ang FB page</td><td>Google Business Profile + simple website</td></tr>
<tr><td><b>2. Hindi sila ma-contact nang madali</b></td><td>Walang phone sa page, sira ang link, matagal mag-reply</td><td>Malinaw na contact buttons + auto-reply + FAQ</td></tr>
<tr><td><b>3. Hirap mag-book</b></td><td>"PM for schedule," manual na palitan ng oras</td><td>Booking form o booking page</td></tr>
<tr><td><b>4. Magulo ang orders</b></td><td>Orders nasa chat, may nakakalimutan</td><td>Order form + Google Sheet tracker</td></tr>
<tr><td><b>5. Walang follow-up</b></td><td>Nagtanong tapos nawala, walang list ng leads</td><td>Lead form + Sheet + follow-up messages</td></tr>
<tr><td><b>6. Mahirap mag-trust ang bagong customer</b></td><td>Walang reviews, walang photos, walang price</td><td>Proof section: reviews, real photos, price range</td></tr>
</tbody></table></div>

${H(2, 'Why does it matter?')}
<p>Pag kabisado mo 'to, 5 minutes lang sa FB page at Google Maps ng isang business, alam mo na ang problema nila. Hindi mo na kailangan hulaan, at hindi ka mag-o-offer ng chatbot sa business na ang problema pala ay walang price list. <b>Hindi lahat ng business kailangan ng chatbot, CRM o app.</b></p>

${H(3, 'How do you do it?')}
<ol><li>Buksan ang ${A('https://www.google.com/maps', 'Google Maps')} at hanapin ang business. Tingnan: may website ba? May phone? May hours? Ilan ang reviews?</li>
<li>Buksan ang FB page nila. Tingnan: kailan ang last post? May price ba? Paano mag-order o mag-book?</li>
<li>Itanong sa sarili: <b>saan sa 6 na problema sila pinaka-tinatamaan?</b> Isa lang ang piliin, 'yung pinakamalaki.</li>
<li>Isulat ang <b>evidence</b>, hindi opinion. Hindi "pangit ang page nila," kundi "walang price sa page, at 8 sa huling 10 comments ay 'HM po?'"</li></ol>

${H(4, 'Real example')}
<p>Cake shop sa Cavite. Sa FB: magaganda ang photos, maraming likes. Pero sa comments: "Avail po ba sa Saturday?" "Paano mag-order?" Walang sagot ang iba after 3 days.</p>
<p>Diagnosis: <b>Problem 4 (magulo ang orders) at Problem 2 (mabagal ang reply).</b> Solution: order form na may date picker, naka-connect sa Google Sheet, plus pinned post na may link sa form. Hindi website ang unang kailangan nila.</p>

${H(5, 'Your turn')}
${P(`Ikaw ay business analyst para sa maliliit na negosyo sa Pilipinas.
Heto ang nakita ko sa online presence ng isang business:
- Business: [pangalan at klase ng business]
- Google Maps: [may listing ba, ilan reviews, may website link ba]
- FB page: [last post, may price ba, paano mag-order]
- Comments/messages na napansin ko: [i-paste 3 to 5 examples]

Gamit ang 6 problems na ito: (1) hindi makita, (2) hirap ma-contact, (3) hirap mag-book, (4) magulo ang orders, (5) walang follow-up, (6) mahirap mag-trust,
sabihin kung alin ang PINAKAMALAKING problema at bakit, base lang sa evidence na binigay ko. Huwag mag-imbento ng facts. Tapos magbigay ng pinakasimpleng solution na kaya ng beginner i-setup in 1 to 3 days.`)}`,
  actions: ['I-screenshot ang 6-problem table at i-save sa phone mo.', 'Mag-diagnose ng 2 local businesses gamit ang Google Maps at FB.', 'Isulat ang evidence (hindi opinion) para sa bawat isa.']
},
{
  id: 'f1l3', t: 'Ang digital workspace mo: accounts, folders at ang build-to-publish map', min: 8,
  key: 'Isang malinis na workspace = isang work Google account, isang password manager, naka-2-Step Verification lahat, at isang folder system.',
  body: `
${H(1, 'What is it?')}
<p>Ang <b>digital workspace</b> mo ay ang set ng accounts at tools na gagamitin mo para mag-deliver ng projects. Ito ang map kung paano nagiging live na website ang isang idea:</p>
${flow(['AI assistant (gumagawa ng code)', 'Project files sa laptop mo', 'GitHub (taguan ng code)', 'Vercel / Cloudflare / Netlify (nagpa-publish)', 'Live link'])}
<p>Plus mga support tools: <b>Cloudinary</b> para sa images at videos, <b>Google Sheets</b> para sa data, <b>Firebase</b> kung kailangan ng login at database, at <b>Google Flow</b> para gumawa ng AI images at videos.</p>
<p>Lahat ng 'yan may step-by-step guide sa <b>Workspace &amp; Account Setup Guide</b> (sa baba ng lessons na 'to).</p>

${H(2, 'Why does it matter?')}
<ul><li><b>Pag magulo ang accounts mo, ikaw ang mahihirapan.</b> Nakalimutang password, naka-personal email ang client project, nawala ang files.</li>
<li><b>Security.</b> Pag na-hack ang isang Google account mo na naka-connect sa GitHub, Vercel at Cloudinary, damay lahat ng client projects.</li>
<li><b>Professional ang dating.</b> Ang client, gusto nila ng malinis na handover: links, logins, at walang naiwang personal account mo.</li></ul>

${H(3, 'How do you do it?')}
<ol><li><b>Gumawa ng isang "work" Google account</b> (example: yourname.studio@gmail.com). Dito mo ise-sign up ang lahat ng tools. Hiwalay sa personal mo.</li>
<li><b>I-on ang 2-Step Verification</b> sa ${A('https://myaccount.google.com/security', 'myaccount.google.com/security')}. Required 'to. Seryoso.</li>
<li><b>Gumamit ng password manager.</b> Puwede ang built-in na Google Password Manager (${A('https://passwords.google.com', 'passwords.google.com')}). Isang mahabang password per site, walang ulit.</li>
<li><b>Gumawa ng folder system sa Google Drive:</b>
<pre class="tree">Clients/
  [Client Name]/
    01 Brief at Notes
    02 Assets (logo, photos)
    03 Files at Code (zip backups)
    04 Invoices
    05 Handover (links at logins)</pre></li>
<li><b>Gumawa ng "Accounts List" sa Google Sheets:</b> Platform, Login email, Para saan, Free o Paid, Renewal date. <b>Huwag ilagay ang passwords dito.</b> Nasa password manager lang ang passwords.</li></ol>

${H(4, 'Real example')}
<p>Si Jessa, gumawa ng website para sa client gamit ang personal Gmail niya sa Vercel at GitHub. After 6 months, gusto na ni client na sila na ang may hawak. Hassle: kailangan i-transfer ang repo, ilipat ang project, palitan lahat ng links. Kung client-owned accounts sana o malinaw na handover plan mula sa simula, 30 minutes lang 'to.</p>
<p><b>Rule:</b> Para sa client projects na pang-matagalan, mas okay na <b>client ang may-ari ng accounts</b> (o madaling ma-transfer), at ikaw ay invited lang. Para sa demos at practice, okay ang work account mo.</p>

${H(5, 'Your turn')}
${P(`Gumawa ng Google Sheets template para sa "Accounts List" ng isang freelancer.
Columns: Platform, Login email, Purpose, Free o Paid, Current plan, Monthly o yearly cost, Renewal date, Owner (ako o client), Notes.
Magbigay ng 8 sample rows para sa: Google, GitHub, Vercel, Cloudflare, Netlify, Cloudinary, Firebase, Google Flow.
Huwag maglagay ng passwords o API keys. Ilagay sa Notes kung saan makikita ang official pricing page.
Ibigay bilang table na puwede kong i-copy-paste sa Google Sheets.`)}`,
  actions: ['Gumawa ng work Google account (o piliin ang gagamitin mo).', 'I-on ang 2-Step Verification.', 'Gawin ang Clients folder sa Google Drive.', 'Gawin ang Accounts List sheet (walang passwords).']
},
{
  id: 'f1l4', t: 'Prototype vs live vs client-ready: kailan "tapos" ang project', min: 7,
  key: 'Ang "gumagana sa laptop ko" ay prototype pa lang. Client-ready lang ito pag na-test sa phone, may tamang info, secure, at alam ni client ang costs.',
  body: `
${H(1, 'What is it?')}
<p>Tatlong level ang isang project. Linawin mo kay client kung nasaan na kayo:</p>
<div class="scroll"><table class="tbl"><thead><tr><th>Level</th><th>Ibig sabihin</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Prototype / Demo</b></td><td>Pakita lang ng idea. Puwedeng sample text, hindi pa final.</td><td>Pahina demo link, AI-generated page sa laptop</td></tr>
<tr><td><b>Live (published)</b></td><td>May public link na, pero baka hindi pa kumpleto o tested.</td><td>project.vercel.app na kakadeploy lang</td></tr>
<tr><td><b>Client-ready</b></td><td>Tested, tama ang info, secure, may handover, alam ang costs.</td><td>Final site sa domain ni client, may testing checklist na pasado</td></tr>
</tbody></table></div>

${H(2, 'Why does it matter?')}
<ul><li>Maraming beginner ang nagsasabing "Tapos na po!" pero sira pala ang form sa phone. Isang sira lang, bagsak ang tiwala.</li>
<li><b>Free plans may limits.</b> Puwedeng tumigil ang site o tool pag naubos ang free allowance. Dapat alam ni client 'yon bago mag-launch.</li>
<li>Ang AI, puwedeng gumawa ng code na mukhang okay pero may mali. <b>Ikaw ang responsable</b>, hindi ang AI.</li></ul>

${H(3, 'How do you do it?')}
<p>Bago mo sabihing "client-ready," dapat pasado sa <b>10-point check</b>:</p>
<ol><li>Bukas sa phone (Android at iPhone kung kaya), walang naka-overflow o maliit na text.</li>
<li>Lahat ng buttons at links, pinindot mo na isa-isa.</li>
<li>Form: nag-submit ka ng test entry at nakita mo sa Sheet o email.</li>
<li>Tama ang name, phone, address, hours at prices. Pina-confirm kay client.</li>
<li>Walang placeholder text (Lorem ipsum, "Your Name Here").</li>
<li>Walang fake reviews o claims na hindi kayang patunayan.</li>
<li>Walang password, API secret o private key na naka-public (Lesson 5).</li>
<li>Mabilis mag-load sa mobile data (optimized images, Cloudinary guide).</li>
<li>Alam ni client ang costs: free ba, kailan puwedeng magbayad, at magkano ang domain.</li>
<li>May handover: links, logins (sa secure na paraan), at simpleng "how to update" notes.</li></ol>

${H(4, 'Real example')}
<blockquote class="bad">"Tapos na po ang website!" (Hindi pala nagse-send ang contact form, at ₱150 pa ang presyong nakalagay na luma na.)</blockquote>
<blockquote class="good">"Live na po ang website sa [link]. Na-test ko na po sa Android at iPhone, at nag-submit ako ng test inquiry, pumasok po sa Google Sheet n'yo. Paki-check na lang po ang prices sa Menu section bago natin i-announce. Free po ang hosting ngayon (may limits ang free plan), at ang domain po ay mga ₱600 to ₱1,000 a year kung gusto n'yo ng sariling .com."</blockquote>

${H(5, 'Your turn')}
${P(`Ikaw ay QA tester. Heto ang link ng website ko: [link]. Ang purpose ng site: [hal. booking para sa salon].
Gumawa ng testing checklist na may 15 items para sa mobile, forms, links, content accuracy at security.
Sa bawat item, sabihin: ano ang ite-test, paano (exact steps), at ano ang expected result.
Format: table na puwede kong i-paste sa Google Sheets na may column na "Pasado? (Yes/No)" at "Notes".`)}
<p class="mute">Note: hindi kayang buksan ng lahat ng AI ang link mo. Kung hindi, i-describe na lang ang pages at features.</p>`,
  actions: ['I-save ang 10-point check.', 'I-test ang kahit anong website (kahit 1 lang) gamit ang 10-point check.', 'Isulat ang 3 nakita mong mali o puwedeng i-improve.']
},
{
  id: 'f1l5', t: 'Safe at responsible: secrets, client data at handover', min: 8,
  key: 'Tatlong bawal: password o secret key sa public code, client data sa public na Sheet, at "free forever" na pangako.',
  body: `
${H(1, 'What is it?')}
<p>Tatlong klase ng sensitive na bagay ang hawak mo bilang provider:</p>
<ul><li><b>Secrets:</b> passwords, API secret keys, database admin keys, Cloudinary API secret, service account files.</li>
<li><b>Personal data ng customers ni client:</b> pangalan, phone, email, address, laman ng inquiries at bookings.</li>
<li><b>Accounts ni client:</b> FB page, domain, hosting, payment.</li></ul>
<p>Sa Pilipinas, may <b>Data Privacy Act of 2012 (RA 10173)</b>. Basahin ang basics sa ${A('https://privacy.gov.ph/data-privacy-act/', 'privacy.gov.ph')}. Hindi ka kailangang maging lawyer, pero dapat responsable ka sa data na hawak mo.</p>

${H(2, 'Why does it matter?')}
<ul><li>May bots na nag-i-scan ng public GitHub repos para sa naka-leak na keys. Pag nakita ang secret mo, puwedeng gamitin agad at ikaw o si client ang magbabayad.</li>
<li>Ang Google Sheet na naka-"Anyone with the link" at may customer phone numbers ay data leak na naghihintay lang mangyari.</li>
<li>Isang leak lang, puwedeng mawala ang client at ang reputation mo.</li></ul>

${H(3, 'How do you do it?')}
<ol><li><b>Public vs secret keys.</b> May keys na OK na nasa website code (example: Firebase web config, Cloudinary cloud name, unsigned upload preset na may restrictions). May keys na BAWAL (API secret, service account JSON, database password). Kung hindi ka sure, <b>ituring na secret</b>.</li>
<li><b>Secrets = Environment Variables.</b> Sa Vercel, Cloudflare at Netlify, may "Environment Variables" sa project settings. Doon ilagay ang secrets, hindi sa code.</li>
<li><b>Gumawa ng <code>.gitignore</code></b> para hindi ma-upload ang <code>.env</code> file. (Nasa GitHub guide ang exact steps.)</li>
<li><b>Sheets na may customer data: Restricted.</b> Share lang sa specific emails (client at ikaw). Never "Anyone with the link."</li>
<li><b>Kunin lang ang data na kailangan.</b> Booking form? Name, phone, date. Hindi kailangan ang birthday at address kung hindi naman gagamitin.</li>
<li><b>Handover checklist:</b> listahan ng accounts at sino ang may-ari, i-transfer o i-invite si client as owner, palitan ang passwords pag tapos, at alisin ang sarili mong access kung tapos na ang contract.</li>
<li><b>Walang "free forever" na pangako.</b> Sabihin: "Free po ngayon sa free plan nila, may limits, at puwede pong magbago ang pricing nila."</li></ol>

${H(4, 'Real example')}
<p>Si Paolo, nag-paste ng code sa public GitHub repo na may Cloudinary <b>API secret</b> sa loob. Kinabukasan, may nag-upload ng daan-daang files sa account niya. Fix: na-rotate (pinalitan) niya ang secret sa Cloudinary settings, binura sa code, at nilagay sa Environment Variables. Pero <b>nasa commit history pa rin</b> ang lumang secret, kaya ang pag-rotate ang talagang nagligtas sa kanya.</p>
<p><b>Lesson:</b> Pag na-leak ang secret, hindi sapat ang burahin sa file. <b>I-rotate (palitan) agad sa platform.</b></p>

${H(5, 'Your turn')}
<p>Message template para sa handover (i-edit at i-send kay client):</p>
${P(`Hi [Client name]! Heto po ang handover ng [project]:

1. Live link: [link]
2. Accounts at sino ang owner:
   - Hosting ([Vercel/Cloudflare/Netlify]): owner [email]
   - Code (GitHub): owner [email]
   - Images (Cloudinary): owner [email]
   - Leads/Orders (Google Sheet): naka-share lang po sa [emails]
3. Costs: Free plan po lahat ngayon, may limits. Kung lumaki ang traffic o kailangan ng sariling domain, i-update ko po kayo bago may bayad.
4. Paano mag-update: [simpleng steps o link sa notes]
5. Security: Pinalitan ko na po ang passwords na shinare n'yo sa akin. Paki-on po ang 2-Step Verification sa Google account n'yo.

Kung may tanong po, message lang. Salamat po!`)}`,
  actions: ['I-on ang 2-Step Verification sa lahat ng accounts mo na may option nito.', 'I-check ang sharing ng lahat ng Google Sheets mo na may personal data. Gawing Restricted.', 'I-save ang handover template.']
}
];

// ---------- Digital Workspace & Account Setup Guide ----------
// plan.status: 'free' | 'freemium' | 'paid'. Always link the official pricing page: numbers change.
const guides = [
{
  id: 'google', n: 1, name: 'Google Account', tag: 'Ang susi sa lahat ng tools', color: '#4285f4',
  what: 'Ang Google Account ang login mo sa Gmail, Drive, Sheets, Forms, Flow at Firebase. Puwede rin itong gamitin para mag-sign in sa maraming ibang tools ("Continue with Google").',
  why: 'Halos lahat ng tools sa guide na ito, puwedeng i-open gamit ang Google. Kaya kung secure at organized ang Google account mo, secure at organized ang buong workspace mo.',
  plan: { status: 'freemium', text: 'Free ang account, may 15 GB storage na shared sa Gmail, Drive at Photos. May paid storage at AI plans (Google One) kung kailangan.', link: 'https://one.google.com/about/plans' },
  account: 'Isang "work" Google account para sa freelancing (hiwalay sa personal). Dapat 18+ ka para sa ibang tools (example: Play Console).',
  steps: [
    { t: 'Pumunta sa signup page', d: `Buksan ang ${A('https://accounts.google.com/signup')}. Kung may Google account ka na, puwede mo ring gamitin 'yon, pero mas okay ang hiwalay na work account.`, shot: 'Create your Google Account page' },
    { t: 'Ilagay ang pangalan at birthday', d: 'Gamitin ang totoong pangalan at birthday. Kailangan ito sa identity verification ng ibang platforms (example: Google Play Console).' },
    { t: 'Pumili ng email address', d: 'Professional at madaling basahin. Example: <code>ana.reyes.studio@gmail.com</code>. Iwasan ang <code>cutiepie_2003@gmail.com</code> para sa client work.' },
    { t: 'Gumawa ng malakas na password', d: 'At least 12 characters, may letters, numbers at symbols. Huwag gamitin ulit ang password mo sa ibang site. I-save sa password manager.' },
    { t: 'Ilagay ang recovery phone at recovery email', d: 'Ito ang gagamitin pag na-lock out ka. Siguraduhing sa\'yo talaga ang number at aktibo.' },
    { t: 'I-on ang 2-Step Verification', d: `Buksan ang ${A('https://myaccount.google.com/security')} → hanapin ang <b>2-Step Verification</b> → <b>Turn on</b>. Sundan ang steps. Recommended: Google prompt sa phone mo, at i-save ang <b>backup codes</b> sa safe na lugar.`, shot: '2-Step Verification section sa Security page' },
    { t: 'I-check ang Security Checkup', d: `Buksan ang ${A('https://myaccount.google.com/security-checkup')} at ayusin ang lahat ng may yellow o red na warning.` }
  ],
  use: '<p><b>Sa real project:</b> gamitin ang work Google account para mag-sign up sa GitHub, Vercel, Cloudinary at Firebase. Lahat ng client files, nasa Drive folder ng client (Lesson 3). Pag gusto ni client na sila ang may-ari, i-share ang folder sa kanila at gawin silang Owner.</p>',
  mistakes: ['Personal Gmail ang gamit sa client work, tapos nag-halo-halo ang files.', 'Walang 2-Step Verification.', 'Recovery phone na luma o hindi na gamit, kaya hindi na ma-recover ang account.', 'Iisang password para sa lahat ng sites.'],
  security: ['Never i-share ang Google password mo kahit kanino, kahit sa client.', 'Pag may email na nagsasabing "verify your account" at may link, buksan na lang directly ang myaccount.google.com, huwag i-click ang link.', 'I-review ang "Third-party apps with account access" sa Security page every few months at alisin ang hindi mo na ginagamit.'],
  links: [['Create account', 'https://accounts.google.com/signup'], ['Security settings', 'https://myaccount.google.com/security'], ['Google Account Help', 'https://support.google.com/accounts']]
},
{
  id: 'flow', n: 2, name: 'Google Flow', tag: 'AI images at videos', color: '#a142f4',
  what: 'Ang Google Flow ay AI tool ng Google Labs para gumawa ng images at short videos mula sa text prompt (gamit ang mga models ng Google, gaya ng Veo).',
  why: 'Pang-content ng clients: product photos na styled, short promo clips, hero images para sa website, at ideas para sa ads. Mabilis gumawa ng visual na dati kailangan pa ng photographer o editor.',
  plan: { status: 'freemium', text: 'Ayon sa Google Flow Help (checked Dec 2026): may daily free credits ang lahat ng users (50 per day, hindi naiipon), pero ang non-subscribers ay hindi makagawa ng video sa peak hours. Mas maraming credits at features sa Google AI Plus, Pro at Ultra plans. Puwedeng magbago anytime, kaya laging i-check ang official page.', link: 'https://support.google.com/flow/answer/16526234' },
  account: 'Google Account. May age at country restrictions ang Google Labs tools, kaya i-check kung available sa bansa mo sa Flow Help.',
  steps: [
    { t: 'Buksan ang Flow', d: `Pumunta sa ${A('https://labs.google/fx/tools/flow')} at i-click ang sign-in o "Create with Flow" na button. Mag-sign in gamit ang work Google account.`, shot: 'Flow landing page' },
    { t: 'I-accept ang terms', d: 'Basahin nang mabilis kung ano ang puwede at bawal (lalo na sa real people, brands at sensitive content).' },
    { t: 'Gumawa ng bagong project', d: 'I-click ang button para sa new project. Isang project per client o per campaign para organized.', shot: 'New project button' },
    { t: 'I-check ang credits mo', d: 'Nasa settings o profile area ang natitirang credits at ang presyo ng bawat generation. Tingnan muna bago mag-generate ng video, kasi mas mahal ang video kaysa image.', shot: 'Credits display' },
    { t: 'Mag-type ng prompt at mag-generate', d: 'Gamitin ang prompt formula sa baba. Mag-umpisa sa image bago video para makatipid ng credits.' },
    { t: 'I-download ang output', d: 'I-download, tapos i-upload sa Cloudinary (next guide) para may link na magagamit sa website.' }
  ],
  use: `<p><b>Prompt formula:</b> Subject + Setting + Style + Lighting + Camera + Mood. Example:</p>
${P(`A cup of brown sugar milk tea with tapioca pearls on a wooden counter of a small Filipino milk tea shop, warm afternoon light from the window, shallow depth of field, close-up product shot, clean and premium style, no text, no logos`)}
<p><b>Sa real project:</b> hero image para sa website ng milk tea shop, o 6-second promo clip para sa FB Reels. I-label palagi kay client na <b>AI-generated</b> ang visual, at huwag itong gamitin para magpanggap na totoong produkto kung iba ang itsura ng actual na tinda.</p>`,
  mistakes: ['Nag-generate agad ng maraming video, naubos ang credits.', 'Gumamit ng AI image na iba sa totoong produkto (misleading sa customers).', 'Nag-generate ng mukha ng totoong tao o celebrity, o logo ng ibang brand.', 'Hindi na-download ang output, tapos hindi na mahanap.'],
  security: ['Huwag mag-upload ng private photos ng clients o customers nang walang permission.', 'Sundin ang Google Generative AI Prohibited Use Policy.', 'I-disclose kay client na AI-generated ang visuals.'],
  links: [['Google Flow', 'https://labs.google/fx/tools/flow'], ['Flow credits (official)', 'https://support.google.com/flow/answer/16526234'], ['Google AI plans', 'https://one.google.com/about/google-ai-plans/'], ['Generative AI Prohibited Use Policy', 'https://policies.google.com/terms/generative-ai/use-policy']]
},
{
  id: 'cloudinary', n: 3, name: 'Cloudinary', tag: 'Images at videos na mabilis mag-load', color: '#3448c5',
  what: 'Ang Cloudinary ay "media hosting." Dito mo ina-upload ang images at videos, at bibigyan ka nito ng link (URL) na puwede mong ilagay sa website. Kaya rin nitong i-resize at i-compress ang images automatically.',
  why: 'Ang malalaking photos ang number one dahilan ng mabagal na website sa mobile data. Sa Cloudinary, isang URL change lang, maliit at mabilis na ang image. Hindi mo na rin kailangang i-upload ang images sa GitHub.',
  plan: { status: 'freemium', text: 'May Free plan na walang credit card, may monthly credit allowance (credits = storage + bandwidth + transformations). May paid plans kung lumaki ang usage. Tingnan ang exact credits sa official pricing page, kasi nagbabago ito.', link: 'https://cloudinary.com/pricing' },
  account: 'Free Cloudinary account (puwede gamit ang Google sign-in). Pagkatapos mag-sign up, makikita mo ang <b>Cloud name</b> mo, kasama ito sa lahat ng URLs mo.',
  steps: [
    { t: '1. Gumawa ng account', d: `Buksan ang ${A('https://cloudinary.com/users/register_free')}. Pumili ng "Sign up with Google" o mag-email. Pag tinanong ang role o use case, puwedeng piliin ang developer o website/marketing.`, shot: 'Cloudinary free sign-up page' },
    { t: '2. Buksan ang Media Library', d: 'Pagkapasok sa Console, hanapin ang <b>Assets</b> o <b>Media Library</b> sa left menu. Dito makikita lahat ng uploads mo. Gumawa ng folder per client (example: <code>clients/milktea-marikina</code>).', shot: 'Media Library / Assets sa left menu' },
    { t: '3. Mag-upload ng image', d: 'I-click ang <b>Upload</b> button (usually nasa taas). I-drag ang image o piliin mula sa computer. Hintaying matapos.', shot: 'Upload button at upload window' },
    { t: '4. Hanapin ang asset URL', d: 'I-click ang image na na-upload. Hanapin ang <b>Copy URL</b> (o link icon). Ganito ang itsura ng URL:<br><code>https://res.cloudinary.com/CLOUDNAME/image/upload/v1712345678/clients/milktea/hero.jpg</code>', shot: 'Copy URL button sa asset' },
    { t: '5. Gamitin sa sample website', d: 'I-paste ang URL sa <code>&lt;img&gt;</code> tag ng website mo (tingnan ang code sa baba). Buksan ang page, dapat lumabas ang image.' },
    { t: '6. I-optimize ang image', d: 'Idagdag ang <code>f_auto,q_auto,w_1200</code> pagkatapos ng <code>/upload/</code> sa URL. Ibig sabihin: auto format (WebP o AVIF kung kaya ng browser), auto quality, at max 1200px ang lapad. Madalas, sobrang liit na ng file size.' },
    { t: '7. Upload presets at security', d: 'Kung gusto mong may form sa website na nag-a-upload diretso sa Cloudinary, kailangan ng <b>upload preset</b> (Settings → Upload → Upload presets). May dalawang klase: <b>Signed</b> (kailangan ng server, mas safe) at <b>Unsigned</b> (kahit sino na may preset name ay puwedeng mag-upload). Kung unsigned, lagyan ng restrictions: specific folder, allowed formats (jpg, png, webp), max file size, at i-off kung hindi na ginagamit.', shot: 'Upload presets settings' }
  ],
  use: `<p><b>Paano gamitin sa website (copy-paste):</b></p>
${P(`<img
  src="https://res.cloudinary.com/CLOUDNAME/image/upload/f_auto,q_auto,w_1200/clients/milktea/hero.jpg"
  srcset="https://res.cloudinary.com/CLOUDNAME/image/upload/f_auto,q_auto,w_480/clients/milktea/hero.jpg 480w,
          https://res.cloudinary.com/CLOUDNAME/image/upload/f_auto,q_auto,w_800/clients/milktea/hero.jpg 800w,
          https://res.cloudinary.com/CLOUDNAME/image/upload/f_auto,q_auto,w_1200/clients/milktea/hero.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 1200px"
  alt="Brown sugar milk tea sa counter ng shop"
  loading="lazy" width="1200" height="800">`)}
<p>Palitan ang <code>CLOUDNAME</code> at ang path ng sa'yo. Ang <b>srcset</b> = "responsive image delivery": ang phone, maliit na version ang dina-download; ang laptop, malaki. Mas mabilis at mas tipid sa data.</p>
<p><b>Prompt para sa AI assistant:</b></p>
${P(`Sa website code ko, palitan lahat ng <img> para gumamit ng Cloudinary URLs na may f_auto,q_auto at responsive srcset (480w, 800w, 1200w).
Cloud name ko: [CLOUDNAME]. Folder: [clients/projectname].
Panatilihin ang alt text at layout. Huwag galawin ang ibang parts ng code.`)}`,
  mistakes: ['Nag-upload ng 8 MB na photo at ginamit nang walang f_auto,q_auto.', 'Naka-paste ang <b>API secret</b> sa website code o GitHub. (Cloud name lang ang puwedeng public.)', 'Unsigned upload preset na walang restrictions, kaya puwedeng abusuhin ng iba.', 'Walang folders, kaya naghalo-halo ang assets ng clients.'],
  security: ['Ang <b>API Key</b> at <b>API Secret</b> ay para lang sa server o environment variables. Never sa HTML, never sa public repo.', 'Kung na-leak ang API secret, i-regenerate agad sa Console settings.', 'I-limit ang unsigned presets (folder, formats, size) at i-delete kung hindi na kailangan.'],
  links: [['Sign up (free)', 'https://cloudinary.com/users/register_free'], ['Pricing', 'https://cloudinary.com/pricing'], ['Image transformations docs', 'https://cloudinary.com/documentation/image_transformations'], ['Responsive images', 'https://cloudinary.com/documentation/responsive_images'], ['Upload presets', 'https://cloudinary.com/documentation/upload_presets']]
},
{
  id: 'sheets', n: 4, name: 'Google Sheets', tag: 'Leads, orders at simpleng app data', color: '#0f9d58',
  what: 'Ang Google Sheets ay libreng spreadsheet sa browser. Para sa freelancer, ito ang pinakasimpleng "database": lead list, orders, bookings at inquiries.',
  why: 'Halos lahat ng small business, kaya nang magsimula sa Sheets. Libre, madaling i-share kay client, at kayang i-connect sa Google Forms nang walang code.',
  plan: { status: 'free', text: 'Free gamit ang Google account (kasama sa 15 GB storage). May limits sa laki ng spreadsheet (cells). Para sa business features, may paid Google Workspace.', link: 'https://workspace.google.com/pricing' },
  account: 'Google Account lang.',
  steps: [
    { t: '1. Gumawa ng spreadsheet', d: `I-type ang ${A('https://sheets.new', 'sheets.new')} sa browser. Diretso na itong gagawa ng bagong blank spreadsheet.`, shot: 'Blank spreadsheet' },
    { t: '2. Pangalanan ang file at sheet', d: 'I-click ang "Untitled spreadsheet" sa taas-kaliwa at i-type ang <b>"[Client] Leads 2026"</b>. Sa baba, i-double click ang tab na "Sheet1" at gawing <b>"Leads"</b>.', shot: 'File name at sheet tab' },
    { t: '3. I-set up ang columns', d: 'Sa Row 1, i-type: <b>Date | Name | Phone | Email | Service | Message | Status | Notes</b>. Tapos <b>View → Freeze → 1 row</b> para laging kita ang headers. Para sa Status, i-select ang buong G column (except header), tapos <b>Insert → Dropdown</b>, at ilagay ang: New, Contacted, Booked, Lost.', shot: 'Headers at Freeze menu' },
    { t: '4. I-connect ang sample form', d: `Buksan ang ${A('https://forms.new', 'forms.new')}. Gumawa ng form: Name (Short answer, required), Phone (Short answer, required), Service (Multiple choice), Message (Paragraph). Pumunta sa <b>Responses</b> tab → <b>Link to Sheets</b> → <b>Select existing spreadsheet</b> o gumawa ng bago. (Gagawa ang Forms ng sarili nitong sheet tab na "Form Responses 1".)`, shot: 'Responses tab at Link to Sheets' },
    { t: '5. Tingnan ang submitted data', d: 'I-click ang <b>Send</b> sa form → link icon → copy, at buksan sa phone mo. Mag-submit ng test entry. Balikan ang spreadsheet: dapat may bagong row na may timestamp.', shot: 'Bagong row galing sa form' },
    { t: '6. Permissions at privacy', d: 'I-click ang <b>Share</b>. Sa General access, dapat <b>Restricted</b>. I-add lang ang email ni client (Editor) at sa\'yo. Never "Anyone with the link" kung may personal data.', shot: 'Share dialog: Restricted' }
  ],
  use: `<p><b>Sa real project:</b> booking form ng salon. Ang form link ay nasa website button at FB page. Ang responses, pumapasok sa sheet. Si client, chine-check every morning at pinapalitan ang Status. Tip: sa form settings, i-on ang email notification sa Responses tab (three dots → Get email notifications for new responses).</p>
<p><b>Prompt para sa formulas:</b></p>
${P(`May Google Sheet ako na may columns: A Date, B Name, C Phone, D Email, E Service, F Message, G Status.
Bigyan mo ako ng formulas para sa:
1. Ilan ang leads this month.
2. Ilan ang Status = "Booked" this month.
3. Booking rate (Booked / total) as percent.
Sabihin kung saang cell ko ilalagay at ipaliwanag sa simpleng Taglish.`)}`,
  mistakes: ['"Anyone with the link can edit" ang sharing.', 'Walang headers o magulo ang columns, kaya hindi ma-filter.', 'Inedit ang "Form Responses" tab nang manual, nasira ang connection ng form.', 'Ginamit ang Sheets para sa sobrang daming data o users (time to upgrade sa real database).'],
  security: ['Restricted sharing palagi kung may personal data.', 'Kunin lang ang data na kailangan.', 'Huwag ilagay ang passwords o card numbers sa Sheets.', 'Pag tapos ang contract, alisin ang sarili mong access o i-transfer ang ownership kay client.'],
  links: [['New spreadsheet', 'https://sheets.new'], ['New form', 'https://forms.new'], ['Choose where to save form responses', 'https://support.google.com/docs/answer/2917686'], ['Share files (Drive help)', 'https://support.google.com/drive/answer/2494822']]
},
{
  id: 'github', n: 5, name: 'GitHub', tag: 'Taguan at history ng code', color: '#6e5494',
  what: 'Ang GitHub ay online na taguan ng code (repository o "repo"). Naka-save ang bawat version ng files mo (commits), kaya puwede kang bumalik kung may nasira.',
  why: 'Ang GitHub ang "source of truth" ng project. Ang Vercel, Cloudflare Pages at Netlify ay kumukuha ng code mula sa GitHub para i-publish. Kaya pag nag-update ka sa GitHub, automatic na nag-a-update ang live site.',
  plan: { status: 'freemium', text: 'Free plan: unlimited public at private repositories para sa personal use, may limits sa ibang features (Actions minutes, storage). May paid plans para sa teams.', link: 'https://github.com/pricing' },
  account: 'Personal GitHub account gamit ang work email. Username na professional (example: <code>anareyes-studio</code>).',
  steps: [
    { t: 'Gumawa ng account', d: `Buksan ang ${A('https://github.com/signup')}. Ilagay ang email, password at username. I-verify ang email.`, shot: 'GitHub sign-up page' },
    { t: 'I-on ang 2FA', d: 'Profile picture (taas-kanan) → <b>Settings</b> → <b>Password and authentication</b> → <b>Enable two-factor authentication</b>. I-save ang recovery codes.', shot: 'Two-factor authentication settings' },
    { t: 'Gumawa ng repository', d: 'I-click ang <b>+</b> (taas-kanan) → <b>New repository</b>. Pangalan: <code>milktea-website</code> (lowercase, walang space). Piliin ang <b>Private</b> para sa client work. I-check ang <b>Add a README file</b>. I-click ang <b>Create repository</b>.', shot: 'New repository form' },
    { t: 'Mag-upload ng files', d: 'Sa repo page: <b>Add file</b> → <b>Upload files</b>. I-drag ang project files (example: <code>index.html</code>, <code>style.css</code>, folders). Huwag i-upload ang <code>.env</code> o files na may passwords.', shot: 'Add file → Upload files' },
    { t: 'Mag-commit', d: 'Sa baba ng upload page, sa "Commit changes," mag-type ng maikling description: <i>"Add homepage and contact form."</i> I-click ang <b>Commit changes</b>. Ang <b>commit</b> = isang saved version na may label.', shot: 'Commit changes box' },
    { t: 'I-check ang history', d: 'I-click ang <b>commits</b> link (may clock icon) sa repo page. Makikita mo lahat ng versions. Puwede mong buksan ang luma para makita ang dating code.' },
    { t: 'Gumawa ng .gitignore', d: 'Add file → <b>Create new file</b> → pangalan: <code>.gitignore</code>. Laman (isang item per line): <code>.env</code>, <code>.env.local</code>, <code>node_modules/</code>, <code>.DS_Store</code>. Commit. Ngayon, hindi na isasama ng Git ang mga files na \'yan kapag nag-push ka mula sa computer.' }
  ],
  use: `<p><b>Sa real project:</b> isang repo per client website. Bawat update (example: "Update prices for December"), isang commit. Dahil naka-connect ang repo sa Vercel, live na ang update after 1 to 2 minutes.</p>
<p><b>Public vs Private:</b> Private para sa client work. Public lang kung sample o portfolio project, at siguraduhing walang secrets at personal data.</p>
${P(`Gumawa ng README.md para sa website project ko.
Project: [hal. website ng Milk Tea Marikina]
Laman: ano ang project, paano i-update ang prices at photos, saan naka-deploy (Vercel), sino ang contact.
Huwag maglagay ng passwords o keys. Simple English o Taglish.`)}`,
  mistakes: ['Public repo para sa client project na may personal data.', 'Nag-upload ng <code>.env</code> o file na may API secret.', 'Commit message na "update" lang, kaya hindi mo alam kung ano ang binago.', 'Inedit ang files sa maraming lugar (laptop at GitHub) tapos nagka-conflict.'],
  security: ['2FA required.', 'Pag may na-commit na secret: i-rotate (palitan) agad sa platform. Hindi sapat ang i-delete sa file kasi nasa history pa rin.', 'Huwag i-share ang GitHub password. Para sa client o teammate, gamitin ang <b>Settings → Collaborators</b> at i-invite sila.'],
  links: [['Sign up', 'https://github.com/signup'], ['Pricing', 'https://github.com/pricing'], ['Create a repo (docs)', 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories'], ['Add files (docs)', 'https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository'], ['Ignoring files', 'https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files']]
},
{
  id: 'vercel', n: 6, name: 'Vercel', tag: 'I-publish ang site mula sa GitHub', color: '#111111',
  what: 'Ang Vercel ay hosting platform. Ikino-connect mo ang GitHub repo, tapos gagawin nitong live website na may link (example: <code>milktea-website.vercel.app</code>).',
  why: 'Pinakamadaling paraan para gawing live ang website. Push sa GitHub = auto-update ng live site. May preview links din para makita ni client ang changes bago i-publish.',
  plan: { status: 'freemium', text: '<b>Hobby (free)</b>: para sa personal at non-commercial use lang ayon sa terms ng Vercel. Para sa client work o business sites, ang terms ay nagsasabing Pro ang kailangan (may monthly fee per member). Basahin ang official Fair Use at Terms bago gamitin sa client project.', link: 'https://vercel.com/pricing' },
  account: 'Vercel account gamit ang <b>Continue with GitHub</b> (pinakamadali kasi naka-connect agad).',
  steps: [
    { t: 'Mag-sign up', d: `Buksan ang ${A('https://vercel.com/signup')}. Piliin ang plan type (Hobby para sa personal/practice). Piliin ang <b>Continue with GitHub</b> at i-authorize.`, shot: 'Vercel sign-up page' },
    { t: 'Gumawa ng bagong project', d: 'Sa dashboard: <b>Add New…</b> → <b>Project</b>.', shot: 'Add New → Project' },
    { t: 'I-import ang GitHub repo', d: 'Sa "Import Git Repository," hanapin ang repo mo. Kung wala, i-click ang option na i-adjust ang GitHub App permissions at payagan ang repo. I-click ang <b>Import</b>.', shot: 'Import Git Repository list' },
    { t: 'I-check ang settings', d: 'Para sa simpleng HTML site, puwedeng default lahat (Framework Preset: Other). Kung may secrets, ilagay sa <b>Environment Variables</b> dito.', shot: 'Configure Project screen' },
    { t: 'I-click ang Deploy', d: 'Hintayin ang build (usually wala pang 1 minute para sa simpleng site). Pag tapos, may "Congratulations" at preview ng site mo.' },
    { t: 'Buksan ang live link', d: 'I-click ang domain (<code>project-name.vercel.app</code>). I-test sa phone. Tapos.' },
    { t: 'Mag-update', d: 'Mag-edit ng file sa GitHub at mag-commit. Balikan ang Vercel dashboard: may bagong deployment na automatic. Refresh ang live link after 1 to 2 minutes.' }
  ],
  use: '<p><b>Sa real project:</b> practice sites, portfolio mo, at demos ay OK sa Hobby (personal, non-commercial). Para sa bayad na client site, sundin ang terms ng Vercel (Pro) o gumamit ng host na pumapayag sa commercial use sa free plan, gaya ng Cloudflare Pages. Laging basahin ang current terms.</p>',
  mistakes: ['Ginamit ang Hobby para sa bayad na client business site kahit non-commercial lang ito ayon sa terms.', 'Nilagay ang secrets sa code instead na Environment Variables.', 'Nag-deploy ng maling folder (walang index.html sa root).', 'Hindi tinest ang live link sa phone.'],
  security: ['Secrets sa Environment Variables lang.', 'Kung may private preview, gamitin ang Deployment Protection settings.', 'Alisin ang access ng Vercel sa repos na hindi kailangan (GitHub → Settings → Applications).'],
  links: [['Sign up', 'https://vercel.com/signup'], ['Pricing', 'https://vercel.com/pricing'], ['Fair use guidelines', 'https://vercel.com/docs/limits/fair-use-guidelines'], ['Import a Git repo (docs)', 'https://vercel.com/docs/getting-started-with-vercel/import'], ['Environment variables', 'https://vercel.com/docs/environment-variables']]
},
{
  id: 'cloudflare', n: 7, name: 'Cloudflare Pages', tag: 'Alternative na deploy, OK sa commercial', color: '#f38020',
  what: 'Ang Cloudflare Pages ay hosting para sa websites, gaya ng Vercel. Naka-connect sa GitHub o puwedeng mag-upload ng files directly. Dito naka-host ang Pahina Academy na ginagamit mo ngayon.',
  why: 'Mabilis worldwide, at ang free plan ay hindi naka-limit sa non-commercial use. Magandang option para sa client sites kung ₱0 ang hosting budget.',
  plan: { status: 'freemium', text: 'May Free plan na may limits (example: 500 builds per month, 1 build at a time, 20,000 files per site, 25 MiB max per file, ayon sa docs noong Dec 2026). May paid Workers plans para sa mas mataas na limits.', link: 'https://developers.cloudflare.com/pages/platform/limits/' },
  account: 'Free Cloudflare account (email at password, i-verify ang email).',
  steps: [
    { t: 'Mag-sign up', d: `Buksan ang ${A('https://dash.cloudflare.com/sign-up')}. I-verify ang email. I-on ang 2FA sa <b>My Profile → Authentication</b>.`, shot: 'Cloudflare sign-up' },
    { t: 'Pumunta sa Workers & Pages', d: 'Sa left menu: <b>Workers &amp; Pages</b> (minsan nasa ilalim ng "Compute"). I-click ang <b>Create</b>.', shot: 'Workers & Pages → Create' },
    { t: 'Piliin ang Pages', d: 'Madalas Workers ang unang naka-show. Hanapin ang <b>Pages</b> tab o ang link na "Looking to deploy Pages? Get started." Huwag Workers ang piliin para sa simpleng static site.', shot: 'Pages option sa Create screen' },
    { t: 'Connect to Git', d: 'I-click ang <b>Connect to Git</b> (Import an existing Git repository) → piliin ang GitHub → i-authorize → piliin ang repo.', shot: 'Connect to Git' },
    { t: 'Build settings', d: 'Para sa simpleng HTML: Framework preset <b>None</b>, Build command <b>blank</b>, Build output directory: ang folder kung nasaan ang <code>index.html</code> (example: <code>/</code> o <code>public</code>). I-click ang <b>Save and Deploy</b>.', shot: 'Build settings' },
    { t: 'Buksan ang live link', d: 'Pag tapos, makikita ang <code>project-name.pages.dev</code>. I-test sa phone.' },
    { t: 'Alternative: Direct Upload', d: 'Kung walang GitHub, may <b>Upload assets</b> option sa Pages: i-drag ang folder o zip. Pero walang auto-update at walang version history gaya ng GitHub, kaya GitHub pa rin ang recommended.' }
  ],
  use: '<p><b>Sa real project:</b> pang-client na static website sa ₱0 hosting. Pag may sariling domain si client, i-add sa <b>Custom domains</b> ng Pages project.</p>',
  mistakes: ['Napunta sa Workers instead na Pages.', 'Maling Build output directory, kaya 404 ang site.', 'May build command kahit plain HTML lang ang project.'],
  security: ['2FA sa Cloudflare account.', 'Secrets sa project <b>Settings → Variables and Secrets</b>, hindi sa code.', 'Huwag i-share ang API tokens. Kung kailangan, gumawa ng token na may pinakamaliit na permission.'],
  links: [['Sign up', 'https://dash.cloudflare.com/sign-up'], ['Pages docs', 'https://developers.cloudflare.com/pages/'], ['Git integration', 'https://developers.cloudflare.com/pages/configuration/git-integration/'], ['Direct upload', 'https://developers.cloudflare.com/pages/get-started/direct-upload/'], ['Limits', 'https://developers.cloudflare.com/pages/platform/limits/'], ['Pricing', 'https://www.cloudflare.com/plans/developer-platform/']]
},
{
  id: 'netlify', n: 8, name: 'Netlify', tag: 'Isa pang alternative na deploy', color: '#00ad9f',
  what: 'Ang Netlify ay hosting platform din, connect sa GitHub o i-drag and drop ang folder. May built-in na forms feature din.',
  why: 'Madaling gamitin, lalo na ang drag-and-drop para sa mabilisang demo. Magandang alam mo ang 3 options para hindi ka naka-depende sa isang platform lang.',
  plan: { status: 'freemium', text: 'Ang Netlify ay may credit-based plans: ang Free plan ay may monthly credit limit, at may paid plans gaya ng Pro. Ang usage (bandwidth, builds, functions) ay kumakain ng credits. Tingnan ang current numbers sa official pricing.', link: 'https://www.netlify.com/pricing/' },
  account: 'Netlify account gamit ang GitHub sign-in (pinakamadali).',
  steps: [
    { t: 'Mag-sign up', d: `Buksan ang ${A('https://app.netlify.com/signup')} → <b>Sign up with GitHub</b>.`, shot: 'Netlify sign-up' },
    { t: 'Bagong project mula sa Git', d: 'Sa dashboard: <b>Add new project</b> (dating "Add new site") → <b>Import an existing project</b> → <b>GitHub</b> → piliin ang repo.', shot: 'Import an existing project' },
    { t: 'Build settings', d: 'Para sa plain HTML: Build command <b>blank</b>, Publish directory: folder ng <code>index.html</code>. I-click ang <b>Deploy</b>.', shot: 'Build settings' },
    { t: 'Buksan ang link', d: 'May random name na <code>something.netlify.app</code>. Puwedeng palitan sa project configuration (change project name).' },
    { t: 'Alternative: Drag and drop', d: `Para sa mabilisang demo, buksan ang ${A('https://app.netlify.com/drop')} at i-drag ang folder ng site. Pero walang GitHub history, kaya pang-demo lang.` }
  ],
  use: '<p><b>Sa real project:</b> mabilisang demo para kay prospect (drag and drop), o GitHub-connected site kung mas bet mo ang Netlify. Tandaan na ang usage ay kumakain ng credits, kaya bantayan ang usage page.</p>',
  mistakes: ['Hindi binantayan ang credits usage.', 'Drag-and-drop ang ginamit sa long-term client site (walang history).', 'Maling publish directory.'],
  security: ['Secrets sa <b>Environment variables</b> ng project.', 'Alisin ang Netlify GitHub access sa repos na hindi na ginagamit.'],
  links: [['Sign up', 'https://app.netlify.com/signup'], ['Pricing', 'https://www.netlify.com/pricing/'], ['Credit-based plans (docs)', 'https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/'], ['Netlify Drop', 'https://app.netlify.com/drop'], ['Docs', 'https://docs.netlify.com/']]
},
{
  id: 'firebase', n: 9, name: 'Firebase', tag: 'Login, database at backend', color: '#ffa000',
  what: 'Ang Firebase ay "backend" services ng Google: <b>Authentication</b> (login), <b>Cloud Firestore</b> (database), <b>Cloud Storage</b> (file uploads), <b>Hosting</b>, at iba pa. Para ito kapag ang app mo ay may users na naglo-login o data na kailangang i-save nang secure.',
  why: 'Pag lumaki na ang project at hindi na kaya ng Google Sheets (example: may login ang users, private ang data per user), Firebase ang isa sa pinakamadaling next step. Malaking part ito ng Pahina Pro.',
  plan: { status: 'freemium', text: '<b>Spark</b> = no-cost plan na may quotas; pag na-exceed, humihinto ang service hanggang next month. <b>Blaze</b> = pay-as-you-go, kailangan ng billing account at card. Ang ibang products (example: Cloud Functions, at sa maraming bagong project pati Cloud Storage) ay nangangailangan ng Blaze. Ang budget alerts ay hindi nagli-limit ng gastos. Laging i-check ang official pricing.', link: 'https://firebase.google.com/pricing' },
  account: 'Google Account. Gumawa ng Firebase project sa console.',
  steps: [
    { t: 'Buksan ang console', d: `Pumunta sa ${A('https://console.firebase.google.com')} at mag-sign in gamit ang work Google account.`, shot: 'Firebase console home' },
    { t: 'Gumawa ng project', d: 'I-click ang <b>Create a project</b> (o "Add project"). Pangalan: <code>booking-demo</code>. Google Analytics: puwedeng i-off para sa practice. I-click ang <b>Create project</b>.', shot: 'Create project flow' },
    { t: 'Authentication', d: 'Sa left menu: <b>Build → Authentication → Get started</b>. Sa "Sign-in method," i-enable ang <b>Email/Password</b> o <b>Google</b>.', shot: 'Sign-in method providers' },
    { t: 'Firestore database', d: '<b>Build → Firestore Database → Create database</b>. Pumili ng location na malapit sa users (example: asia-southeast1). Piliin ang <b>production mode</b> (locked) at isulat ang security rules mo (Pahina Pro Module 5). Ang <b>test mode</b> ay bukas sa lahat at may expiry, pang-saglit na practice lang.', shot: 'Create database: production vs test mode' },
    { t: 'I-register ang web app', d: 'Project Overview → i-click ang <b>&lt;/&gt;</b> (Web) icon → pangalan → <b>Register app</b>. Bibigyan ka ng <code>firebaseConfig</code>. Ang web config na ito ay hindi secret (ginagamit ng browser), ang tunay na proteksyon ay ang <b>Security Rules</b>.', shot: 'Register web app at firebaseConfig' },
    { t: 'Storage at billing (basahin muna)', d: 'Bago mag-enable ng Storage o Functions, i-check kung kailangan ng Blaze plan. Kung mag-Blaze ka, mag-set ng <b>budget alert</b> sa Google Cloud Billing, pero tandaan: alerts lang ito, hindi automatic na stop.' }
  ],
  use: `<p><b>Kailan Firebase, kailan Sheets?</b></p>
<ul><li><b>Sheets:</b> 1 business, ilang daang records, si client lang ang nagbabasa ng data.</li>
<li><b>Firebase:</b> may login ang users, may data per user na private, real-time updates, o maraming users sabay.</li></ul>
${P(`Ikaw ay Firebase expert. Gumagawa ako ng booking web app (plain HTML/JS).
Users: customers (naglo-login gamit ang Google) at 1 admin.
Data: bookings (name, phone, service, date, time, status, userId).
1. I-design ang Firestore collections.
2. Isulat ang Firestore Security Rules: customer = nakikita at nagagawa lang ang sariling bookings; admin = lahat.
3. Ipaliwanag ang bawat rule sa simpleng Taglish.
Huwag gumamit ng test mode rules.`)}`,
  mistakes: ['Iniwan sa test mode ang Firestore, kaya puwedeng basahin at burahin ng kahit sino ang data.', 'Nag-Blaze nang walang budget alert at hindi alam ang pricing.', 'Inakala na secret ang firebaseConfig at itinago, pero bukas naman ang rules (baliktad ang priority).', 'Inilagay ang service account JSON sa website o public repo.'],
  security: ['Security Rules ang tunay na proteksyon ng data.', 'Service account keys at admin SDK credentials: server lang, never sa browser o public repo.', 'I-enable ang App Check para sa production apps (Pro Module 5).', 'Budget alerts kung naka-Blaze.'],
  links: [['Firebase console', 'https://console.firebase.google.com'], ['Pricing', 'https://firebase.google.com/pricing'], ['Pricing plans (docs)', 'https://firebase.google.com/docs/projects/billing/firebase-pricing-plans'], ['Authentication', 'https://firebase.google.com/docs/auth/web/start'], ['Firestore quickstart', 'https://firebase.google.com/docs/firestore/quickstart'], ['Security Rules', 'https://firebase.google.com/docs/rules']]
}
];

// The main deployment workflow (taught after the 9 platforms are set up).
const workflow = {
  id: 'deploy', name: 'Main workflow: AI → files → GitHub → Vercel', tag: 'Paano nagiging live na website ang idea',
  body: `
${H(1, 'What is it?')}
${flow(['1. AI assistant', '2. Local project files', '3. GitHub repository', '4. Vercel deployment', 'Live link'])}
<ul><li><b>AI assistant</b> (example: ChatGPT, Gemini, Claude): gumagawa o nag-e-edit ng code base sa prompt mo.</li>
<li><b>Local project files</b>: ang folder sa laptop mo (example: <code>Documents/Clients/milktea-website</code>) na may <code>index.html</code>, <code>style.css</code>, images folder.</li>
<li><b>GitHub</b>: <b>tinatago at minamanage ang code</b>. May history ng bawat version.</li>
<li><b>Vercel / Cloudflare Pages / Netlify</b>: <b>nagpa-publish ng project online</b>. Kumukuha sila ng code sa GitHub at ginagawang live site.</li></ul>
<p><b>Tandaan:</b> GitHub = storage at history ng code. Deployment platform = taga-publish. Magkaiba sila ng trabaho.</p>

${H(2, 'Why does it matter?')}
<p>Pag ganito ang workflow mo: may backup ka palagi, makakabalik ka sa dating version kung may nasira, at isang commit lang, live na ang update. Hindi mo na kailangang mag-send ng zip files kay client every time.</p>

${H(3, 'How do you do it? (step by step)')}
<ol>
<li><b>Gumawa ng project folder</b> sa laptop: <code>milktea-website</code>.</li>
<li><b>I-prompt ang AI</b> (copy-paste):
${P(`Gumawa ng simpleng one-page website para sa [business], [city].
Files: index.html at style.css lang (walang framework, walang build step).
Sections: Hero (headline + "Order now" button), Menu (6 items na may price), About, Location (Google Maps link), Contact (Messenger at phone buttons).
Mobile-first, mabilis mag-load, walang placeholder text. Gamitin ang info na ito: [name, prices, phone, address].
Ibigay ang buong code ng bawat file, hiwalay.`)}
</li>
<li><b>I-save ang code sa files:</b> gumawa ng <code>index.html</code> at <code>style.css</code> gamit ang text editor (example: ${A('https://code.visualstudio.com/', 'VS Code')}, free). I-paste ang code. Buksan ang <code>index.html</code> sa browser para i-check.</li>
<li><b>Gumawa ng GitHub repo</b> (GitHub guide, Steps 3 to 5): upload ang <code>index.html</code> at <code>style.css</code>, commit.</li>
<li><b>I-deploy sa Vercel</b> (Vercel guide): Add New → Project → Import repo → Deploy.</li>
<li><b>I-test ang live link sa phone.</b></li>
<li><b>Mag-update:</b> i-edit ang file (sa laptop, tapos upload ulit sa GitHub, o direkta sa GitHub gamit ang pencil icon) → commit → automatic na redeploy.</li>
</ol>

${H(4, 'Alternatives: same repo, ibang host')}
<ul><li><b>Cloudflare Pages:</b> Workers &amp; Pages → Create → Pages → Connect to Git → piliin ang parehong repo → Save and Deploy. Result: <code>.pages.dev</code> link. OK sa commercial use ang free plan.</li>
<li><b>Netlify:</b> Add new project → Import an existing project → GitHub → parehong repo → Deploy. Result: <code>.netlify.app</code> link. Credit-based ang free plan.</li></ul>
<p>Puwedeng i-connect ang <b>iisang GitHub repo</b> sa lahat ng tatlo. Pero para hindi malito, pumili ng isang main host per project.</p>

${H(5, 'Huwag i-expose ang secrets')}
<ul><li>Walang password, API secret o database key sa code na ina-upload sa GitHub, lalo na kung public ang repo.</li>
<li>Secrets = <b>Environment Variables</b> sa Vercel / Cloudflare / Netlify settings.</li>
<li>Gumawa ng <code>.gitignore</code> na may <code>.env</code>.</li>
<li>Pag na-leak: i-rotate agad ang key sa platform.</li></ul>

${H(6, 'Troubleshooting')}
<div class="scroll"><table class="tbl"><thead><tr><th>Nangyari</th><th>Gawin</th></tr></thead><tbody>
<tr><td>404 sa live link</td><td>Wala sa root ang <code>index.html</code>, o mali ang output/publish directory. Ilipat sa root o itama ang setting.</td></tr>
<tr><td>Walang design (plain text lang)</td><td>Mali ang path ng CSS. Dapat <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> at parehong folder ang files. Case-sensitive: <code>Style.css</code> ≠ <code>style.css</code>.</td></tr>
<tr><td>Hindi nag-update ang live site</td><td>I-check kung na-commit talaga. Tingnan ang Deployments tab. Hard refresh (Ctrl+Shift+R) o i-open sa incognito.</td></tr>
<tr><td>Build failed</td><td>Basahin ang build log. Para sa plain HTML, dapat walang build command.</td></tr>
<tr><td>Hindi lumalabas ang repo sa import list</td><td>I-adjust ang GitHub App permissions para payagan ang repo.</td></tr>
</tbody></table></div>
<p><b>Next step:</b> Gusto mong gumawa ng totoong <b>app</b> (may login, database, at puwedeng i-publish sa Google Play)? Nandiyan ang <b>Pahina Pro</b>.</p>`
};

// ---------- Cost & Requirements Directory ----------
// Maintain: update `verified` and the row when you re-check an official page. Never hardcode a price without a link.
const costs = {
  verified: '2026-12-15',
  note: 'Nagbabago ang presyo depende sa bansa, currency, plan at taon. Ang "Current known fees" ay base sa official pages noong verified date. Laging i-open ang official link bago magbayad o mag-quote kay client.',
  rows: [
    { p: 'Google Play Console', cat: 'Publishing', purpose: 'Mag-publish ng Android app sa Google Play', status: 'Paid', fee: 'US$25 registration fee', recur: 'One-time', need: '18+, Google Account, valid ID, card na hindi prepaid sa sariling pangalan, Android device para sa device verification (personal accounts)', link: 'https://support.google.com/googleplay/android-developer/answer/6112435' },
    { p: 'Apple Developer Program', cat: 'Publishing', purpose: 'Mag-publish ng iOS/iPadOS app sa App Store', status: 'Paid', fee: 'US$99 per membership year (o local currency kung available)', recur: 'Yearly', need: 'Apple Account na may 2-factor authentication, legal age, identity info; D-U-N-S number para sa organization', link: 'https://developer.apple.com/programs/whats-included/' },
    { p: 'GitHub', cat: 'Code', purpose: 'Taguan at history ng code', status: 'Free + paid plans', fee: 'Free plan available; paid per user para sa teams', recur: 'Monthly (paid)', need: 'Email', link: 'https://github.com/pricing' },
    { p: 'Vercel', cat: 'Hosting', purpose: 'Deploy ng websites at web apps', status: 'Free (Hobby, non-commercial) + paid', fee: 'Hobby free; Pro may monthly fee per member', recur: 'Monthly (Pro)', need: 'GitHub account; Pro para sa commercial use ayon sa terms', link: 'https://vercel.com/pricing' },
    { p: 'Cloudflare Pages', cat: 'Hosting', purpose: 'Deploy ng static sites at web apps', status: 'Free + paid', fee: 'Free plan with limits (500 builds/month); paid Workers plan para sa mas mataas na limits', recur: 'Monthly (paid)', need: 'Email; GitHub para sa auto-deploy', link: 'https://developers.cloudflare.com/pages/platform/limits/' },
    { p: 'Netlify', cat: 'Hosting', purpose: 'Deploy ng websites', status: 'Free (credit-based) + paid', fee: 'Free plan na may monthly credits; Pro may monthly fee', recur: 'Monthly (paid)', need: 'Email o GitHub', link: 'https://www.netlify.com/pricing/' },
    { p: 'Firebase', cat: 'Database / Backend', purpose: 'Login, database, storage, functions', status: 'Spark (no-cost) + Blaze (pay-as-you-go)', fee: 'Spark free with quotas; Blaze = bayad sa usage beyond free quota', recur: 'Usage-based', need: 'Google Account; billing account at card para sa Blaze', link: 'https://firebase.google.com/pricing' },
    { p: 'Supabase', cat: 'Database / Backend', purpose: 'Postgres database, auth, storage', status: 'Free + paid', fee: 'Free plan with limits (puwedeng ma-pause ang project pag inactive); Pro may monthly fee', recur: 'Monthly (paid)', need: 'Email o GitHub', link: 'https://supabase.com/pricing' },
    { p: 'Google Sheets / Forms', cat: 'Database (simple)', purpose: 'Leads, orders, simple app data', status: 'Free + paid Workspace', fee: 'Free with Google Account (15 GB shared); Workspace paid per user', recur: 'Monthly (Workspace)', need: 'Google Account', link: 'https://workspace.google.com/pricing' },
    { p: 'Cloudinary', cat: 'Asset hosting', purpose: 'Image at video hosting + optimization', status: 'Free + paid', fee: 'Free plan na may monthly credits; paid plans', recur: 'Monthly (paid)', need: 'Email o Google; walang card para sa Free', link: 'https://cloudinary.com/pricing' },
    { p: 'Google Flow', cat: 'AI tool', purpose: 'AI images at videos', status: 'Free daily credits + paid AI plans', fee: 'Daily free credits; more credits sa Google AI Plus/Pro/Ultra', recur: 'Monthly (plans)', need: 'Google Account; available lang sa ilang bansa at age', link: 'https://support.google.com/flow/answer/16526234' },
    { p: 'ChatGPT (OpenAI)', cat: 'AI tool', purpose: 'AI assistant para sa code, content at planning', status: 'Free + paid', fee: 'Free tier with limits; paid plans monthly', recur: 'Monthly (paid)', need: 'Email o Google', link: 'https://openai.com/chatgpt/pricing/' },
    { p: 'Google Gemini', cat: 'AI tool', purpose: 'AI assistant', status: 'Free + paid', fee: 'Free tier; Google AI plans for more', recur: 'Monthly (paid)', need: 'Google Account', link: 'https://gemini.google/subscriptions/' },
    { p: 'Claude (Anthropic)', cat: 'AI tool', purpose: 'AI assistant para sa code at writing', status: 'Free + paid', fee: 'Free tier with limits; paid plans monthly', recur: 'Monthly (paid)', need: 'Email o Google', link: 'https://claude.com/pricing' },
    { p: 'Domain name (.com, .ph)', cat: 'Hosting', purpose: 'Sariling address ng website', status: 'Paid', fee: 'Depende sa registrar at extension', recur: 'Yearly', need: 'Card o e-wallet, contact info', link: 'https://www.cloudflare.com/products/registrar/' }
  ]
};

window.FOUNDATION = { lessons, guides, workflow, costs };
})();
