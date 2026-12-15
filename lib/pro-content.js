// PAHINA PRO — From Idea to Published App. PAID (₱499 one-time). SERVER-ONLY: never move this file into public/.
// Served by lib/pro.js only to students with Pro access.
//
// Every lesson is planned as a screen-recorded video. `video` is NOT set here: an admin adds the real YouTube
// (unlisted) link in /admin → Pahina Pro → Media, key video:<lesson id>. Until then the lesson shows
// "Video not recorded yet" and cannot be marked video-complete.
// Lesson fields = the video plan: objective, accounts, prep, steps (demo script), expected, resources,
// plus prompts, trouble (troubleshooting), checklist, links (official), shots (screenshot slots, admin adds real images).
import { IDEA_CATEGORIES, IDEAS, COMMUNITIES, COMMUNITY_TEMPLATES, DOCS, FILES } from './pro-extra.js';

const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const A = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text || href.replace(/^https:\/\//, '')}</a>`;
const flow = items => `<div class="flowd">${items.map((x, i) => `${i ? '<i aria-hidden="true">→</i>' : ''}<span>${x}</span>`).join('')}</div>`;
const tbl = (head, rows) => `<div class="scroll"><table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const code = t => `<pre class="codeb">${e(t.trim())}</pre>`;

const PLAY_HELP = 'https://support.google.com/googleplay/android-developer';

const modules = [
// ======================= MODULE 1 =======================
{ n: 1, t: 'Understanding App Development', d: 'Ano ba talaga ang app, anong klase ang gagawin mo, at ano ang backend, database, login at API, explained nang simple.',
  lessons: [
  { id: 'p1l1', t: 'Ano ang app? Web app vs PWA vs Android vs iOS', min: 8,
    objective: 'Malaman ang 4 na klase ng app at ang pinagkaiba ng native at hybrid, para alam mo kung ano ang ipo-propose kay client.',
    accounts: [], prep: ['Phone mo (Android o iPhone) at laptop o desktop browser.'],
    body: `
<p>Ang <b>app</b> ay software na may ginagawa para sa user: nagse-save ng data, nagbu-book, nagbibilang, nagre-remind. Ang website, madalas "nagbabasa" ka lang. Ang app, may <b>ginagawa</b> ka.</p>
${tbl(['Klase', 'Paano binubuksan', 'Example', 'Kailangan ng app store?'], [
  ['<b>Web app</b>', 'Sa browser, may link', 'Google Sheets, Canva sa browser', 'Hindi'],
  ['<b>PWA</b> (Progressive Web App)', 'Web app na puwedeng i-"Install" sa home screen, may offline features', 'Twitter/X Lite style apps, maraming booking apps', 'Hindi (optional sa Play Store gamit ang packaging)'],
  ['<b>Android app</b>', 'Ini-install mula sa Google Play (o APK)', 'GCash, Grab', 'Oo, Google Play para sa karamihan ng users'],
  ['<b>iOS app</b>', 'Ini-install mula sa App Store', 'Same apps sa iPhone', 'Oo, App Store (US$99/year na Apple Developer Program)']
])}
<p><b>Native vs hybrid vs cross-platform:</b></p>
<ul><li><b>Native</b>: ginawa specifically para sa isang platform (Kotlin para Android, Swift para iOS). Pinakamabilis at buong access sa phone features, pero dalawang codebase kung both.</li>
<li><b>Cross-platform</b>: isang code para sa Android at iOS (Flutter, React Native, FlutterFlow). Ito ang madalas na pinaka-practical para sa small teams.</li>
<li><b>Hybrid / wrapped web app</b>: web app na nakabalot sa app shell (Capacitor, Trusted Web Activity). Mabilis gawin kung may web app ka na, pero dapat pa ring sumunod sa store policies at magbigay ng tunay na app experience.</li></ul>
${flow(['Idea', 'Web app (pinakamabilis i-launch)', 'PWA (installable)', 'Android package (Play Store)'])}
<p><b>Rule ng Pahina Pro:</b> Magsimula sa <b>web app o PWA</b>. Kapag napatunayan na ginagamit ng tao, tsaka i-package para sa Play Store. Mas mura, mas mabilis, at isang code lang.</p>`,
    steps: [
      { t: 'Buksan ang isang web app sa browser', d: 'Example: sheets.new. Ipakita na walang install, link lang.' },
      { t: 'I-install ang isang PWA', d: 'Sa Chrome (Android): menu ⋮ → <b>Add to Home screen</b> o <b>Install app</b> sa isang site na may PWA support. Ipakita ang icon sa home screen.' },
      { t: 'Buksan ang isang Play Store app listing', d: 'Ipakita ang "Install" button at kung paano ito naiiba sa PWA.' },
      { t: 'Ipakita ang comparison table', d: 'I-explain gamit ang isang idea: "booking app ng salon." Alin ang dapat unahin? (Web app/PWA.)' }
    ],
    expected: 'Kaya mong ipaliwanag kay client sa 1 minute kung bakit web app o PWA muna bago Play Store.',
    prompts: [{ t: 'Explain app types sa client', p: `Ipaliwanag sa isang small business owner na hindi techy ang pinagkaiba ng web app, PWA, Android app at iOS app.
Gamitin ang example ng [business niya, hal. salon booking].
Sabihin kung alin ang pinakamabilis at pinakamura i-launch, at kailan sulit mag-Play Store.
Maximum 8 sentences, simple Taglish.` }],
    trouble: [['Walang "Install app" sa Chrome menu', 'Hindi pa PWA ang site (walang manifest o service worker), o naka-install na. Subukan ang ibang site o ang sample app sa Module 4.'], ['Sa iPhone, walang Install', 'Sa Safari: Share button → <b>Add to Home Screen</b>.']],
    checklist: ['Kaya kong i-define ang web app, PWA, Android app at iOS app.', 'Alam ko ang pinagkaiba ng native, cross-platform at hybrid.', 'Na-install ko ang isang PWA sa phone ko.'],
    links: [['web.dev: Progressive Web Apps', 'https://web.dev/explore/progressive-web-apps'], ['Android Developers', 'https://developer.android.com/'], ['Apple Developer Program', 'https://developer.apple.com/programs/']],
    shots: ['Chrome "Install app" menu sa Android', 'PWA icon sa home screen'] },

  { id: 'p1l2', t: 'Backend, database, login (authentication) at API', min: 9,
    objective: 'Maintindihan ang 4 na "behind the scenes" parts ng app at kung kailan sila kailangan.',
    accounts: [], prep: [],
    body: `
${flow(['Frontend (nakikita mo)', 'API (tagahatid ng request)', 'Backend (utak sa server)', 'Database (taguan ng data)'])}
<ul><li><b>Frontend</b>: ang screens at buttons. Tumatakbo sa phone o browser.</li>
<li><b>Backend</b>: code na tumatakbo sa server, hindi sa phone. Dito ang mga bagay na hindi dapat makita o mabago ng user (example: pag-compute ng presyo, pag-send ng email, paghawak ng secret keys).</li>
<li><b>Database</b>: kung saan naka-save ang data nang permanente at shared sa lahat ng devices. Example: listahan ng bookings. (Ang localStorage sa browser ay hindi database na shared: nasa isang phone lang 'yon.)</li>
<li><b>Authentication (login)</b>: paano nalalaman ng app kung sino ka. Example: "Continue with Google."</li>
<li><b>Authorization (permissions)</b>: ano ang puwede mong gawin pag naka-login. Example: customer = sariling bookings lang; admin = lahat.</li>
<li><b>API</b>: "menu" ng requests na puwede mong i-order sa isang system. Example: ang app mo ay nagre-request sa weather API ng "temperature sa Manila," at sasagot ito ng data.</li></ul>
<p><b>Analogy (restaurant):</b> Frontend = dining area at menu. API = waiter. Backend = kitchen. Database = pantry. Authentication = reservation list sa pinto.</p>
<p><b>Kailan hindi kailangan ng backend?</b> Kung walang data na kailangang i-share sa ibang tao o devices (example: calculator, simpleng info page). Kailan kailangan? Kung may login, may data na shared, may bayad, may secret key, o may admin.</p>`,
    steps: [
      { t: 'Ipakita ang diagram', d: 'I-trace ang isang booking: user nag-tap ng "Book" → request → backend nag-check → nag-save sa database → sagot "Booked!"' },
      { t: 'Ipakita ang Network tab', d: 'Sa Chrome desktop: right-click → Inspect → Network. Mag-submit ng form sa isang demo app at ipakita ang request na lumabas (ito ang "API call").' },
      { t: 'Login vs permissions', d: 'Gamit ang isang app na may admin at customer, ipakita na magkaiba ang nakikita nila.' }
    ],
    expected: 'Kaya mong tukuyin kung ang isang app idea ay kailangan ng backend, database at login, o hindi.',
    prompts: [{ t: 'Backend check ng idea', p: `App idea ko: [describe].
Sagutin isa-isa, yes o no, at bakit:
1. Kailangan ba ng database na shared sa maraming devices?
2. Kailangan ba ng login? Anong klase ng users (customer, staff, admin)?
3. May secret ba na hindi dapat nasa phone (API keys, payments)?
4. Anong APIs o integrations ang posibleng kailangan?
5. Kaya bang simulan bilang static web app na walang backend? Kung oo, ano ang limit nito?
Simple Taglish.` }],
    trouble: [['Nalilito sa "API" vs "backend"', 'Ang API ay ang "paraan ng pag-uusap" (requests at responses). Ang backend ang sumasagot. Puwedeng ang backend mo ay may API, at puwede ka ring gumamit ng API ng iba (Google Maps, payment).']],
    checklist: ['Kaya kong i-explain ang frontend, backend, database, authentication, authorization at API.', 'Na-check ko ang sarili kong idea gamit ang prompt.'],
    links: [['MDN: Client-server overview', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview'], ['Firebase Authentication', 'https://firebase.google.com/docs/auth']],
    shots: ['Chrome DevTools Network tab na may request'] },

  { id: 'p1l3', t: 'Ano ang MVP at paano piliin ang tamang klase ng app', min: 8,
    objective: 'Gumawa ng MVP (Minimum Viable Product) scope at piliin ang tamang app type gamit ang decision guide.',
    accounts: [], prep: ['Isang app idea (kahit galing sa App Idea Library).'],
    body: `
<p><b>MVP</b> = pinakamaliit na version ng app na <b>may silbi na sa totoong user</b>. Hindi "pangit na version," kundi "kaunting features, pero gumagana nang maayos."</p>
<p>Example: Salon booking MVP = pumili ng service, pumili ng date at time, ilagay ang name at phone, makita ng owner sa listahan. <b>Wala pa</b>: payments, loyalty points, SMS reminders, staff app.</p>
<p><b>Decision guide (sagutin in order):</b></p>
<ol><li>Kailangan bang gumana nang <b>offline</b> o i-install sa home screen? → <b>PWA</b>.</li>
<li>Kailangan ba ng <b>phone features</b> na mahirap sa web (background location, Bluetooth, heavy camera processing)? → <b>Native o cross-platform</b>.</li>
<li>Kailangan bang <b>nasa Google Play</b> para makita ng users o dahil sa client requirement? → <b>PWA na naka-package</b> o <b>cross-platform</b> (Module 7).</li>
<li>Kung wala sa itaas → <b>Web app</b>. Pinakamabilis, pinakamura.</li></ol>
${tbl(['Idea', 'Pinili', 'Bakit'], [
  ['Inventory ng sari-sari store', 'PWA', 'Owner lang ang user, gusto sa home screen, puwedeng offline-first'],
  ['Booking ng clinic', 'Web app (link sa FB page)', 'Customers ayaw mag-install para sa isang booking'],
  ['Delivery rider tracking', 'Cross-platform (Flutter/FlutterFlow)', 'Background location at notifications'],
  ['Review quiz para sa students', 'PWA, then Play Store', 'Gusto ng school na nasa Play Store, pero web muna para mabilis']
])}`,
    steps: [
      { t: 'Pumili ng 1 idea', d: 'Galing sa App Idea Library.' },
      { t: 'Isulat ang lahat ng gustong features', d: 'Brain dump, kahit 20 items.' },
      { t: 'Bilugan ang MVP', d: 'Tanong per feature: "Kung wala \'to, magagamit pa rin ba ng user ang app para sa main problem?" Kung oo, hindi MVP.' },
      { t: 'Patakbuhin ang decision guide', d: 'Isulat ang napiling app type at ang dahilan.' }
    ],
    expected: 'Isang MVP list na 3 to 6 features at isang app type na may 1-sentence na dahilan.',
    prompts: [{ t: 'MVP cutter', p: `App idea: [describe]. Target user: [sino].
Heto ang lahat ng features na naisip ko: [list].
1. Hatiin sa: MVP (must-have), Version 2, at Later.
2. Ang MVP ay dapat kayang i-build ng beginner gamit ang AI in 1 to 2 weeks.
3. Irekomenda ang app type (web app, PWA, cross-platform, native) gamit ang decision guide: offline/install, phone features, need ng Play Store.
4. Sabihin ang pinakamalaking risk ng MVP na 'to.
Simple Taglish, table format.` }],
    trouble: [['Lahat ng features parang "must-have"', 'Tanungin: "Babayaran ba o gagamitin ba ito ng user kahit wala ang feature na \'to?" Kung oo, hindi must-have.']],
    checklist: ['May MVP list ako na 3 to 6 features.', 'May napili akong app type at alam ko ang dahilan.'],
    links: [], shots: [] }
]},

// ======================= MODULE 2 =======================
{ n: 2, t: 'App Ideas and Opportunities', d: 'Searchable App Idea Library (30 ideas, 10 categories) at paano pumili ng idea na kaya mong i-build at may tunay na user.',
  lessons: [
  { id: 'p2l1', t: 'Paano gamitin ang App Idea Library', min: 6,
    objective: 'Mahanap ang idea na bagay sa skills, budget at target users mo, at maintindihan ang limits nito.',
    accounts: [], prep: ['Buksan ang App Idea Library (tab sa Pahina Pro).'],
    body: `
<p>Ang library ay may <b>30 realistic app ideas</b> sa 10 categories. Bawat isa: target user, problema, main features, suggested app type at tech, required accounts, difficulty, hosting route, at <b>limitations o risks</b>.</p>
<p><b>Paano pumili (3 filters):</b></p>
<ol><li><b>Difficulty: Beginner muna.</b> Ang unang app mo dapat matapos mo. Intermediate pag may 1 app ka na.</li>
<li><b>May kilala kang user.</b> Pinakamagandang idea = may kakilala kang may ganitong problema (tita na may sari-sari store, kaibigang teacher).</li>
<li><b>Basahin ang "Limitations."</b> May ideas na kailangan ng bayad na services (SMS, payments, maps) o may legal na concerns (health data, money). Alamin bago mag-commit.</li></ol>
<p><b>Babala:</b> Hindi lahat ng idea kayang gawin nang walang backend o walang gastos. Kapag may login, shared data o payments, kailangan ng backend (Module 5), at puwedeng may bayad paglaki ng users.</p>`,
    steps: [
      { t: 'I-filter ang library sa Beginner', d: 'Gamitin ang search at difficulty filter.' },
      { t: 'Pumili ng 3 candidates', d: 'Isulat kung sino ang kilala mong may ganitong problema.' },
      { t: 'Basahin ang limitations ng bawat isa', d: 'Alisin ang may requirement na hindi mo pa kaya (example: payments).' },
      { t: 'Piliin ang 1', d: 'Ito ang gagamitin mo sa Module 3 at 4.' }
    ],
    expected: 'May 1 napiling app idea na may totoong taong puwede mong tanungin.',
    prompts: [{ t: 'Idea fit check', p: `Ito ang skills ko: [hal. Canva, Google Sheets, basic AI prompting]. Budget: ₱0. Oras: [ilang oras per week].
Ito ang 3 app ideas na pinagpipilian ko: [paste ang 3 mula sa library].
I-rank sila base sa: kaya kong matapos in 2 weeks, may totoong user akong kakilala, at mababang risk.
Sabihin ang pinaka-practical at bakit. Maging honest kung may idea na masyadong mahirap.` }],
    trouble: [['Gusto ko ng sobrang laking idea (example: sariling Grab)', 'I-save bilang "Later." Pumili ng maliit na bahagi nito (example: booking ng 1 rider lang para sa 1 tindahan).']],
    checklist: ['Nakapili ako ng 1 Beginner idea.', 'Nabasa ko ang limitations nito.', 'May isang taong puwede kong tanungin tungkol sa problema.'],
    links: [], shots: [] },

  { id: 'p2l2', t: 'Saan nanggagaling ang magandang app idea (at paano makahanap ng bago)', min: 6,
    objective: 'Makahanap ng sariling app ideas mula sa paulit-ulit na problema ng businesses at tao sa paligid mo.',
    accounts: [], prep: [],
    body: `
<p><b>Pinakamagandang source ng ideas:</b> mga bagay na ginagawa ng tao <b>manually, paulit-ulit, at may sabit</b>.</p>
<ul><li>Notebook o Excel na pinapasa-pasa (inventory, attendance, utang list).</li>
<li>Messenger na puno ng "Available pa po?" at "Magkano po?"</li>
<li>Screenshot ng GCash receipts na hinahanap pag reconciliation.</li>
<li>Group chat na ginagamit para sa schedule ("Sino ang naka-duty bukas?").</li></ul>
<p><b>Opportunity scan (5 minutes per business):</b> Tanungin ang owner: "Ano po ang isinusulat n'yo pa sa notebook?" at "Ano po ang pinaka-nakakaubos ng oras n'yo every week?" Ang sagot, kadalasan, app idea.</p>
<p><b>Pero:</b> maraming problema ang <b>mas mabuting solusyunan ng existing tool</b> (Google Forms, Sheets, existing app). Kung kaya ng free existing tool, i-recommend 'yon. Ang app ay para sa problemang hindi kayang ayusin nang maayos ng existing tools.</p>`,
    steps: [
      { t: 'Interview script', d: 'Ipakita ang 3 tanong at kung paano isulat ang sagot.' },
      { t: 'Existing tool check', d: 'I-search kung may libreng existing solution. Kung meron, i-note.' }
    ],
    expected: 'Listahan ng 5 problema mula sa totoong tao, at 1 na mukhang sulit gawing app.',
    prompts: [{ t: 'Problem to app', p: `Kinausap ko ang [klase ng business]. Ang sabi nila: "[quote ng problema]".
1. Ano ang tunay na problema sa isang sentence?
2. May existing free tool ba na kayang mag-solve nito (Google Forms, Sheets, existing app)? Pangalanan.
3. Kung gagawan ng app, ano ang MVP sa 3 to 5 features?
4. Ano ang risks (data privacy, bayad na services, hirap ng adoption)?
Maging honest kung mas okay ang existing tool.` }],
    trouble: [['Walang gustong ma-interview', 'Magsimula sa pamilya at kaibigan na may negosyo o trabaho. 5 minutes lang, at sabihin na nag-aaral ka.']],
    checklist: ['Naka-interview ako ng at least 2 tao.', 'May 5 problema sa listahan ko.', 'Na-check ko kung may existing tool na.'],
    links: [], shots: [] }
]},

// ======================= MODULE 3 =======================
{ n: 3, t: 'Planning an App Before Building', d: 'I-validate ang idea, i-define ang users at features, i-map ang screens, at gumawa ng App Requirements Document na ibibigay mo sa AI.',
  lessons: [
  { id: 'p3l1', t: 'I-validate ang idea: target users at ang tunay na problema', min: 8,
    objective: 'Patunayan na may totoong tao na may problema bago ka mag-build.',
    accounts: ['Google Account (para sa Google Forms survey)'], prep: ['Ang napiling idea mo mula sa Module 2.'],
    body: `
<p><b>Validation</b> = ebidensya na may gustong gumamit. Hindi "maganda daw sabi ng friend ko."</p>
<ol><li><b>Target user sa isang sentence:</b> "Mga [sino] sa [saan] na [ginagawa ano] at nahihirapan sa [problema]."</li>
<li><b>5 conversations:</b> Tanungin ang 5 target users: "Paano mo ginagawa ito ngayon?", "Ano ang pinaka-nakakainis?", "Gaano kadalas?", "Ano na ang sinubukan mo?" <b>Huwag i-pitch ang app mo</b> habang nagtatanong.</li>
<li><b>Signal na totoo ang problema:</b> may workaround sila (notebook, Excel), madalas mangyari, at may nawawalang pera o oras.</li>
<li><b>Simpleng commitment test:</b> "Puwede ka bang mag-test ng beta pag ready na?" Kung ayaw ng lahat, red flag.</li></ol>
<p><b>Problem statement template:</b> "[User] needs a way to [gawin ano] because [problema], which costs them [oras/pera]."</p>`,
    steps: [
      { t: 'Isulat ang target user sentence', d: 'Gamit ang template.' },
      { t: 'Gumawa ng 5-question Google Form', d: 'forms.new → 5 tanong mula sa lesson. Ipakita ang share link.' },
      { t: 'Interview demo', d: 'Role-play ng 1 interview. Ipakita kung paano mag-note ng exact words ng user.' },
      { t: 'I-summarize ang findings', d: 'Gamitin ang prompt.' }
    ],
    expected: 'Problem statement + notes mula sa at least 3 to 5 users + desisyon: ituloy, baguhin, o itigil.',
    prompts: [{ t: 'Summarize interviews', p: `Heto ang notes ko mula sa [bilang] interviews tungkol sa [problema]:
[i-paste ang notes]
1. Ano ang mga paulit-ulit na problema (with count)?
2. Ano ang current workaround nila?
3. Gaano kalala (oras o pera na nawawala)?
4. Valid ba ang idea ko na [describe]? Sagutin: ituloy, baguhin (paano), o itigil. Base lang sa notes, huwag mag-imbento.` }],
    trouble: [['Lahat nagsasabing "Ay ang ganda!"', 'Compliment ang "ang ganda," hindi ebidensya. Tanungin ang ginagawa nila ngayon at kung ilang beses.']],
    checklist: ['May target user sentence ako.', 'Naka-usap ako ng at least 3 target users.', 'May problem statement ako.', 'Nakapag-desisyon ako: ituloy, baguhin o itigil.'],
    links: [['Google Forms', 'https://forms.new']], shots: [] },

  { id: 'p3l2', t: 'Features, user journey, screens at navigation', min: 9,
    objective: 'Gawing malinaw ang must-have features, ang daan ng user, at ang listahan ng screens.',
    accounts: [], prep: ['Validated problem statement (p3l1).'],
    body: `
<p><b>1. Must-have vs optional</b> (MoSCoW, simple version):</p>
${tbl(['Must', 'Should', 'Could', "Won't (for now)"], [['Walang app kung wala', 'Malaking tulong pero puwedeng sumunod', 'Nice to have', 'Hindi sa version na ito']])}
<p><b>2. User journey</b> = mga hakbang ng user mula sa pagbukas hanggang sa ma-solve ang problema. Example (salon booking):</p>
${flow(['Buksan ang link', 'Pumili ng service', 'Pumili ng date/time', 'Ilagay ang name/phone', 'Confirm', 'Makita ang "Booked!"'])}
<p><b>3. Screens</b> = isang box per screen sa journey. Isulat ang laman ng bawat screen (title, fields, buttons).</p>
<p><b>4. Navigation</b>: paano lumipat sa screens. Para sa mobile: bottom tabs (3 to 5 lang) o simple back button flow. Iwasan ang sobrang daming menu.</p>
<p><b>Tool:</b> Papel at ballpen ay okay na. O gumawa ng boxes sa Google Slides o Canva.</p>`,
    steps: [
      { t: 'Gumawa ng MoSCoW table', d: 'Sa Google Sheets. Isa-isang ilagay ang features.' },
      { t: 'I-drawing ang user journey', d: 'Boxes at arrows sa papel o Slides.' },
      { t: 'Screen list', d: 'Para sa bawat screen: Pangalan, Purpose, Fields, Buttons, Saan pupunta pag pinindot.' },
      { t: 'Navigation', d: 'Piliin: bottom tabs o step-by-step flow. I-drawing.' }
    ],
    expected: 'MoSCoW table, 1 user journey diagram, at screen list (5 to 8 screens para sa MVP).',
    prompts: [{ t: 'Screen planner', p: `App: [pangalan]. Problem: [problem statement]. Must-have features: [list].
1. I-map ang main user journey bilang numbered steps.
2. Ilista ang screens na kailangan (maximum 8 para sa MVP). Per screen: purpose, fields, buttons, at saan pupunta ang bawat button.
3. Irekomenda ang navigation (bottom tabs o step flow) at bakit.
4. Sabihin kung may screen na puwedeng tanggalin para mas simple.
Table format.` }],
    trouble: [['Sobrang dami ng screens', 'Pagsamahin ang magkakaugnay (example: "Pumili ng service" at "Pumili ng date" sa isang screen).']],
    checklist: ['May MoSCoW table ako.', 'May user journey ako.', 'May screen list ako na may buttons at navigation.'],
    links: [], shots: [] },

  { id: 'p3l3', t: 'Database choice at ang App Requirements Document (ARD)', min: 10,
    objective: 'Piliin kung kailangan ng database at alin, at buuin ang ARD na magiging "blueprint" mo para sa AI.',
    accounts: [], prep: ['Screen list at features mo (p3l2).', 'I-download ang App Planning Worksheet (Resources sa baba).'],
    body: `
<p><b>Kailangan ba ng database?</b></p>
${tbl(['Sitwasyon', 'Gamitin'], [
  ['Walang data na sine-save (calculator, info app)', 'Wala'],
  ['Data sa iisang phone lang (personal tracker)', 'localStorage / IndexedDB sa browser'],
  ['Simpleng form submissions na si owner lang ang tumitingin', 'Google Sheets (via Forms o Apps Script)'],
  ['May login, data per user, maraming sabay', 'Firebase (Firestore) o Supabase (Postgres)']
])}
<p><b>Data model</b> = listahan ng "things" at ang details nila. Example: <b>Booking</b> (id, name, phone, service, date, time, status, createdAt), <b>Service</b> (id, name, price, minutes).</p>
<p><b>App Requirements Document (ARD)</b> sections:</p>
<ol><li>App name at one-line purpose</li><li>Target users at roles (customer, admin)</li><li>Problem statement</li><li>MVP features (Must) at out of scope (Won't)</li><li>User journey</li><li>Screens at navigation</li><li>Data model</li><li>Login at permissions</li><li>Integrations/APIs</li><li>Platform (web app/PWA/Android) at hosting</li><li>Non-functional: mobile-first, speed, accessibility, language</li><li>Acceptance criteria per feature ("Tapos na kapag...")</li></ol>
<p>Ang <b>Master AI Prompt</b> sa baba ang gagawa ng first draft ng ARD mula sa notes mo. <b>Ikaw pa rin ang mag-check.</b></p>`,
    steps: [
      { t: 'Piliin ang storage', d: 'Gamit ang table. Isulat ang dahilan.' },
      { t: 'Isulat ang data model', d: 'Per "thing": fields at example values.' },
      { t: 'Patakbuhin ang Master AI Prompt', d: 'I-paste ang notes mo. I-review ang ARD na lumabas.' },
      { t: 'I-save ang ARD', d: 'Sa Google Docs, sa folder ng project. Ito ang ibibigay mo sa AI sa Module 4.' }
    ],
    expected: 'Isang ARD (2 to 4 pages) na may data model at acceptance criteria.',
    prompts: [{ t: 'MASTER AI PROMPT: App Requirements Document', p: `Ikaw ay senior product manager at software architect. Tulungan mo akong gumawa ng App Requirements Document (ARD) para sa MVP ng app ko. Beginner ako, kaya simple ang language at practical.

HETO ANG NOTES KO:
- App idea: [describe]
- Target users at roles: [hal. customers, owner/admin]
- Problem statement: [paste]
- Interview findings: [paste summary]
- Must-have features: [list]
- Won't have (for now): [list]
- Screens na naisip ko: [list]
- Platform: [web app / PWA / Android later]
- Budget: [hal. ₱0 hosting, free tiers lang]
- Language ng app: [English / Taglish]

GAWIN:
1. Isulat ang ARD na may sections: Purpose, Users & Roles, Problem, MVP Features (with acceptance criteria per feature: "Tapos na kapag..."), Out of Scope, User Journey, Screens & Navigation (per screen: fields, buttons, states: loading/empty/error), Data Model (collections/tables, fields, types, example), Login & Permissions (sino ang puwedeng mag-read/write ng ano), Integrations/APIs, Platform & Hosting (with free-plan limits to watch), Security & Privacy (anong personal data, paano protektahan), Testing Plan (10 key tests).
2. Mag-flag ng anumang bagay na kailangan ng bayad na service o backend.
3. Mag-flag ng mga tanong na kailangan ko pang sagutin.
4. Huwag mag-imbento ng facts tungkol sa users ko.
Format: headings at bullet points na puwedeng i-paste sa Google Docs.` }],
    resources: ['doc:planning-worksheet'],
    trouble: [['Sobrang haba at generic ng ARD', 'I-reply: "Paikliin, MVP lang, at gamitin lang ang info na binigay ko."'], ['Nag-suggest ang AI ng sobrang daming tech', 'Sabihin: "Beginner ako. Isang database lang at walang custom server, kung kaya."']],
    checklist: ['May napiling storage at dahilan.', 'May data model.', 'May ARD na may acceptance criteria.', 'Na-review ko ang ARD at tinanggal ang hindi totoo o hindi kailangan.'],
    links: [['Firebase vs others (Firestore docs)', 'https://firebase.google.com/docs/firestore'], ['Supabase docs', 'https://supabase.com/docs']], shots: [] }
]},

// ======================= MODULE 4 =======================
{ n: 4, t: 'Building an App with AI Assistance', d: 'Buuin ang sample app na "Pila" (booking PWA) from start to finish gamit ang AI: interface, features, forms, navigation, backend, testing, at backups.',
  lessons: [
  { id: 'p4l1', t: 'Pumili ng AI coding assistant o app builder', min: 8,
    objective: 'Malaman ang pinagkaiba ng tools na gumagawa ng web apps at tools na gumagawa ng installable Android/iOS apps.',
    accounts: ['Isang AI assistant account (free tier ay okay para magsimula)'], prep: [],
    body: `
${tbl(['Klase ng tool', 'Examples', 'Output', 'Para kanino'], [
  ['<b>Chat AI assistant</b>', 'ChatGPT, Gemini, Claude', 'Code na ikaw ang magse-save sa files', 'Beginners na gustong maintindihan at hawak ang code'],
  ['<b>AI code editor / agent</b>', 'VS Code + AI extension, Cursor, Claude Code', 'Direktang nag-e-edit ng project files', 'Pag may project folder ka na at gusto ng mas mabilis'],
  ['<b>AI web app builder (browser)</b>', 'Mga "prompt to app" builders', 'Web app na naka-host sa platform nila, minsan puwedeng i-export', 'Mabilis na prototype; bantayan ang lock-in at pricing'],
  ['<b>Cross-platform app builder</b>', 'FlutterFlow, at Flutter/React Native gamit ang AI', 'Installable Android/iOS app (APK/AAB/iOS build)', 'Kapag kailangan talaga ng native app features o store app']
])}
<p><b>Importante:</b></p>
<ul><li>Ang <b>web app</b> tools ay gumagawa ng website-type app. Hindi ito automatic na Android app.</li>
<li>Ang <b>pag-export ng website ay hindi automatic na compliant na native app</b>. Para sa Play Store, kailangan ng tamang packaging (Module 7), signing, at pagsunod sa Google Play policies (Module 8). Ang Play ay may policy laban sa apps na webview lang ng website na walang dagdag na value.</li>
<li>Laging tingnan ang <b>pricing at export options</b> ng builder bago mag-commit. Free tiers may limits.</li></ul>
<p><b>Sa Pahina Pro:</b> gagamit tayo ng <b>chat AI assistant + plain HTML/JS + Firebase</b>. Bakit? Libre, ikaw ang may hawak ng code, at puwedeng i-deploy kahit saan.</p>`,
    steps: [
      { t: 'Ipakita ang 4 na klase ng tools', d: 'Isang mabilis na tingin sa bawat isa, walang sign-up maliban sa pipiliin.' },
      { t: 'Piliin ang AI assistant', d: 'Mag-sign in sa napili mo (free tier).' },
      { t: 'I-set up ang project folder', d: 'Gumawa ng folder na <code>pila</code> sa laptop. I-install ang VS Code (free).' }
    ],
    expected: 'May AI assistant account ka at may project folder na handa.',
    prompts: [],
    trouble: [['Walang laptop, phone lang', 'Puwedeng gumawa ng files at mag-upload direkta sa GitHub gamit ang browser (Add file → Create new file), pero mas mahirap. Recommended pa rin ang laptop o desktop.']],
    checklist: ['Alam ko ang pinagkaiba ng web app tools at installable app tools.', 'May AI assistant account ako.', 'May project folder at text editor ako.'],
    links: [['VS Code', 'https://code.visualstudio.com/'], ['FlutterFlow', 'https://www.flutterflow.io/'], ['Flutter', 'https://flutter.dev/']], shots: ['VS Code na may bukas na project folder'] },

  { id: 'p4l2', t: 'Ang detalyadong app-building prompt at ang unang interface', min: 10,
    objective: 'Gumawa ng first working screens ng sample app na "Pila" gamit ang isang detalyadong prompt.',
    accounts: ['AI assistant'], prep: ['ARD mo (o gamitin ang sample na Pila ARD sa prompt).', 'Project folder <code>pila</code>.'],
    body: `
<p><b>Sample app: "Pila"</b> = simpleng booking app para sa maliit na negosyo (salon, clinic, tutor). Customer: pipili ng service, date at time, ilalagay ang name at phone. Owner: makikita ang listahan at mamarkahan ang status.</p>
<p><b>Anatomy ng magandang build prompt:</b> Role + Goal + Users + Screens + Data + Rules + Tech constraints + Output format. Mas detalyado = mas kaunting hula ng AI.</p>
<p>Puwede mo ring i-download ang <b>Pila starter files</b> (Resources sa baba) para ikumpara sa gawa ng AI mo.</p>`,
    steps: [
      { t: 'I-paste ang build prompt', d: 'Gamitin ang prompt sa baba (o palitan ng sarili mong ARD).' },
      { t: 'I-save ang files', d: 'Gumawa ng <code>index.html</code>, <code>style.css</code>, <code>app.js</code> sa folder. I-paste ang code ng bawat isa.' },
      { t: 'Buksan sa browser', d: 'Double-click ang <code>index.html</code>. I-check ang mga screen.' },
      { t: 'I-check sa mobile size', d: 'Chrome DevTools → device toolbar (Ctrl+Shift+M) → pumili ng phone size.' },
      { t: 'Unang improvement round', d: 'Isang request lang per message: "Gawing mas malaki ang buttons para sa thumb."' }
    ],
    expected: 'Bumubukas ang Pila sa browser, may Services screen, Booking form at Confirmation screen.',
    prompts: [{ t: 'Pila build prompt (copy-paste)', p: `Ikaw ay senior front-end developer. Gagawa tayo ng mobile-first web app na "Pila", isang simpleng booking app para sa maliit na negosyo.

TECH: Plain HTML, CSS at JavaScript lang (walang framework, walang build step). 3 files: index.html, style.css, app.js.
USERS: Customer (nagbu-book) at Owner (tumitingin ng bookings).
SCREENS:
1. Home: business name, maikling tagline, listahan ng services (name, price, minutes) bilang cards, button "Book".
2. Book: napiling service, date picker (bukas pataas lang), time slots (9:00 AM hanggang 5:00 PM, every 30 min), Name, Mobile number (PH format 09XXXXXXXXX), Notes (optional), button "Confirm booking".
3. Confirmation: summary ng booking at "Book another".
4. Owner: listahan ng bookings (pinakabago muna), may status dropdown (New, Confirmed, Done, Cancelled). Naka-hide sa simpleng link #owner (walang login pa sa version na ito, idadagdag natin sa Module 5).
DATA: I-save muna sa localStorage (key "pila_bookings"). Booking = {id, service, date, time, name, phone, notes, status, createdAt}.
RULES: Bawal mag-book ng parehong date at time na may existing na booking (hindi Cancelled).
DESIGN: Malinis, modern, violet accent (#7c3aed), malaking buttons (at least 44px tall), readable fonts (16px+), gumagana sa 360px na screen.
ACCESSIBILITY: May <label> ang bawat input, may visible focus.
OUTPUT: Ibigay ang buong laman ng bawat file nang hiwalay, may maikling comment sa taas ng bawat section. Huwag gumamit ng external libraries.
Business info para sa sample: "Glow Studio", services: Haircut ₱250 (30 min), Hair color ₱1,200 (120 min), Hair spa ₱450 (60 min).` }],
    resources: ['file:pila-index.html', 'file:pila-style.css', 'file:pila-app.js'],
    trouble: [['Walang lumalabas (blank page)', 'Buksan ang Console (F12 → Console). I-copy ang red na error at i-paste sa AI: "Ito ang error, ayusin mo nang hindi ginagalaw ang ibang features."'], ['Walang design', 'I-check ang <code>&lt;link href="style.css"&gt;</code> at kung parehong folder.'], ['Kalahati lang ng code ang binigay ng AI', 'Sabihin: "Ituloy mo mula sa [huling line]" o "Ibigay ang buong app.js ulit."']],
    checklist: ['Bumubukas ang 4 screens.', 'Nakakapag-book at lumalabas sa Owner screen.', 'Hindi puwedeng mag-double book sa parehong oras.', 'Maayos sa 360px na screen.'],
    links: [['Chrome DevTools device mode', 'https://developer.chrome.com/docs/devtools/device-mode']], shots: ['Pila Home screen sa phone size', 'Chrome DevTools device toolbar'] },

  { id: 'p4l3', t: 'Features, forms at validation, at navigation', min: 9,
    objective: 'Magdagdag ng features nang isa-isa, at siguraduhing may validation at malinaw na navigation.',
    accounts: ['AI assistant'], prep: ['Working Pila mula sa p4l2.'],
    body: `
<p><b>Golden rule:</b> <b>Isang feature per prompt.</b> Test. Save backup. Tsaka next.</p>
<p><b>Form validation checklist:</b></p>
<ul><li>Required fields: hindi puwedeng blank.</li><li>Format: phone na 11 digits, email na may @.</li><li>Logic: hindi puwedeng past date, walang double booking.</li><li>Malinaw na error message sa tabi ng field, sa language ng user.</li><li>Disable ang submit button habang nagse-save (iwas double submit).</li></ul>
<p><b>Navigation:</b> Bottom nav para sa 3 to 5 main screens. Back button sa sub-screens. Gumamit ng hash routes (#home, #book) para gumana ang back button ng phone.</p>`,
    steps: [
      { t: 'Feature 1: Search ng services', d: 'Prompt sa baba. Test.' },
      { t: 'Feature 2: Validation messages', d: 'Subukan mag-submit ng blank at maling phone number.' },
      { t: 'Feature 3: Bottom navigation', d: 'Home, Book, My bookings.' },
      { t: 'Backup', d: 'I-zip ang folder (pila-v2.zip) o i-commit sa GitHub (p4l5).' }
    ],
    expected: 'Pila na may validation, malinaw na errors, at bottom navigation na gumagana sa back button.',
    prompts: [{ t: 'Add one feature safely', p: `Heto ang current code ng app ko:
[i-paste ang index.html, style.css, app.js]

Idagdag ang feature na ito: [describe, hal. "search box sa Home na nagfi-filter ng services by name"].
RULES:
- Huwag baguhin o tanggalin ang existing features.
- Ipakita LANG ang mga part na binago, may malinaw na "PALITAN ITO" at "GAWING GANITO", o ibigay ang buong file kung mas simple.
- Ipaliwanag sa 3 bullets kung ano ang binago.
- Sabihin kung paano ko ite-test.` }, { t: 'Validation prompt', p: `Sa booking form ng app ko, magdagdag ng validation:
- Name: required, 2 to 60 characters.
- Mobile: required, PH format 09XXXXXXXXX (11 digits).
- Date: required, bukas pataas.
- Time: required, hindi pa booked.
Ipakita ang error sa ilalim ng field (red text, may aria-live), at i-disable ang Confirm button habang nagse-save.
Huwag galawin ang ibang features. Ibigay ang buong updated app.js.` }],
    trouble: [['Nasira ang dating gumaganang feature', 'Ibalik ang backup (zip o GitHub). Ulitin ang prompt at idagdag: "Huwag baguhin ang [feature na nasira]."'], ['Hindi gumagana ang back button ng phone', 'Hilingin sa AI na gumamit ng hash routes at hashchange event.']],
    checklist: ['May validation ang lahat ng fields.', 'Malinaw ang error messages.', 'Gumagana ang bottom nav at back button.', 'May backup ako ng working version.'],
    links: [['MDN: Client-side form validation', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation']], shots: ['Validation error sa phone number'] },

  { id: 'p4l4', t: 'Ikonekta ang backend, login at APIs (kapag kailangan)', min: 10,
    objective: 'Ilipat ang data ng Pila mula localStorage papuntang Firebase, magdagdag ng owner login, at maintindihan kung paano kumonekta sa external API.',
    accounts: ['Google Account', 'Firebase project (Workspace Guide #9)'], prep: ['Pila na may validation (p4l3).', 'Basahin ang Firebase guide sa Workspace Guide.'],
    body: `
<p><b>Bakit lilipat?</b> Ang localStorage ay nasa isang phone lang. Para makita ng owner ang bookings ng lahat ng customers, kailangan ng <b>shared database</b>.</p>
${flow(['Customer phone', 'Firestore (bookings)', 'Owner phone (naka-login)'])}
<p><b>Plano:</b></p>
<ol><li>Firebase project + web app registration (makukuha ang <code>firebaseConfig</code>).</li>
<li>Firestore database (production mode).</li>
<li>Authentication: Google sign-in para sa owner.</li>
<li>Security Rules: kahit sino puwedeng <b>gumawa</b> ng booking (may validation), pero <b>owner lang</b> ang puwedeng magbasa ng lahat at mag-update ng status.</li></ol>
<p><b>External API example:</b> PH public holidays API para i-block ang holidays sa date picker. Laging basahin ang terms at limits ng API, at huwag ilagay ang secret API keys sa frontend (Module 5).</p>
<p>Detalyadong security setup ang nasa Module 5 (p5l2). Dito, focus sa koneksyon.</p>`,
    steps: [
      { t: 'Gumawa ng Firebase project at web app', d: 'Sundan ang Workspace Guide #9, steps 1 to 5.' },
      { t: 'I-paste ang connect prompt', d: 'Ibigay sa AI ang firebaseConfig (OK lang, hindi ito secret) at ang current code.' },
      { t: 'I-enable ang Google sign-in', d: 'Authentication → Sign-in method → Google → Enable. Idagdag ang domain mo sa Authorized domains kapag naka-deploy na.' },
      { t: 'I-paste ang security rules', d: 'Firestore → Rules → i-paste ang rules mula sa Resources (pila-firestore.rules) → Publish.' },
      { t: 'Test', d: 'Mag-book mula sa isang browser, mag-login as owner sa ibang browser, dapat makita ang booking.' }
    ],
    expected: 'Pila na naka-save sa Firestore, may owner login, at may rules na nagpo-protekta sa data.',
    prompts: [{ t: 'Connect Firebase', p: `Ilipat ang storage ng app ko mula localStorage papuntang Firebase Firestore gamit ang Firebase JS SDK (modular, via CDN <script type="module">, walang build step).
firebaseConfig ko: [i-paste]
Collections: "bookings" (fields: service, date, time, name, phone, notes, status, createdAt serverTimestamp).
Owner login: Google sign-in. Owner email: [email mo]. Ang #owner page ay dapat mag-require ng login at ipakita lang ang data kung owner.
Double-booking check: bago mag-save, i-check kung may booking sa parehong date+time na hindi Cancelled. (Alam kong hindi ito 100% sa sabay na requests; ipaliwanag ang limit.)
Huwag galawin ang design at ibang features. Ibigay ang buong updated app.js at ang mga idadagdag sa index.html.` }],
    resources: ['file:pila-firestore.rules'],
    trouble: [['"Missing or insufficient permissions"', 'Gumagana ang Security Rules. I-check kung naka-login ka bilang owner email na nasa rules, at kung tama ang collection name.'], ['Google sign-in popup error na unauthorized domain', 'Authentication → Settings → Authorized domains → idagdag ang domain (example: pila-demo.pages.dev).'], ['Walang lumalabas na bookings', 'I-check ang Console errors at kung may data sa Firestore → Data tab.']],
    checklist: ['Naka-save sa Firestore ang bookings.', 'Owner lang ang nakakakita ng listahan.', 'Na-publish ang security rules (hindi test mode).'],
    links: [['Firebase web setup', 'https://firebase.google.com/docs/web/setup'], ['Google sign-in (web)', 'https://firebase.google.com/docs/auth/web/google-signin'], ['Firestore security rules', 'https://firebase.google.com/docs/firestore/security/get-started']], shots: ['Firestore Data tab na may bookings', 'Authorized domains setting'] },

  { id: 'p4l5', t: 'I-test ang bawat feature, ayusin ang bugs nang hindi sinisira ang iba, at mag-backup', min: 9,
    objective: 'Magkaroon ng ligtas na routine: test → fix → backup, gamit ang GitHub versions.',
    accounts: ['GitHub (Workspace Guide #5)'], prep: ['Pila na naka-connect sa Firebase.'],
    body: `
<p><b>Routine pagkatapos ng bawat change:</b></p>
${flow(['Change', 'Test ang bagong feature', 'Test ulit ang lumang features', 'Commit sa GitHub'])}
<p><b>Paano mag-report ng bug sa AI (template):</b> Ano ang ginawa ko (steps) → Ano ang expected → Ano ang nangyari → Error message → Code ng apektadong part. Mas malinaw = mas tamang fix.</p>
<p><b>Para hindi masira ang working features:</b></p>
<ul><li>Sabihin ang <b>"Huwag baguhin ang ibang functions."</b></li>
<li>Humingi ng <b>maliit na change</b>, hindi buong rewrite.</li>
<li>Kapag 3 tries na at hindi pa rin ayos, <b>ibalik ang huling working version</b> at subukan ibang approach.</li></ul>
<p><b>Versions at backups:</b> Bawat working state = isang commit sa GitHub na may malinaw na message ("Add owner login"). Puwede ring mag-zip ng folder at i-upload sa Google Drive bilang dagdag na backup.</p>`,
    steps: [
      { t: 'Gumawa ng GitHub repo na pila (Private)', d: 'Workspace Guide #5.' },
      { t: 'I-upload ang files at commit', d: '"Pila v1: booking with Firebase."' },
      { t: 'Gumawa ng sinadyang bug', d: 'Example: burahin ang isang line. Ipakita ang error sa Console.' },
      { t: 'Gamitin ang bug report prompt', d: 'Ipakita kung paano maliit at targeted ang fix.' },
      { t: 'Ibalik ang lumang version', d: 'Sa GitHub: buksan ang file → History → piliin ang lumang commit → kopyahin ang laman. Ipakita na walang nawala.' }
    ],
    expected: 'Pila ay nasa GitHub na may at least 2 commits, at alam mo kung paano bumalik sa lumang version.',
    prompts: [{ t: 'Bug report na hindi sisira sa iba', p: `May bug sa app ko.
STEPS: [1. ..., 2. ..., 3. ...]
EXPECTED: [ano dapat]
ACTUAL: [ano ang nangyari]
ERROR (Console): [i-paste]
CODE (apektadong function lang): [i-paste]

Ayusin ang bug na ito LANG. Huwag baguhin ang ibang functions, design, o feature.
Ipakita ang exact na papalitan (before at after) at ipaliwanag ang cause sa 2 sentences.
Kung kailangan mo ng ibang part ng code para sigurado, itanong muna bago mag-guess.` }],
    trouble: [['Paulit-ulit na nagbabago ng ibang code ang AI', 'Magsimula ng bagong chat. I-paste lang ang apektadong function at ang bug report.'], ['Nawala ang working version', 'GitHub → commits → buksan ang huling working commit → Browse files → kopyahin.']],
    checklist: ['May GitHub repo ang project.', 'Nakapag-commit ako after bawat working feature.', 'Naka-fix ako ng bug gamit ang template.', 'Kaya kong bumalik sa lumang version.'],
    links: [['GitHub: viewing commit history', 'https://docs.github.com/en/pull-requests/committing-changes-to-your-project/viewing-and-comparing-commits/differences-between-commit-views']], shots: ['GitHub file History view'] }
]},

// ======================= MODULE 5 =======================
{ n: 5, t: 'Database, Security, and Integrations', d: 'Firebase at Supabase, authentication, tables at records, file storage, API keys at environment variables, permissions, privacy, backups at basic security testing.',
  lessons: [
  { id: 'p5l1', t: 'Static web app o real backend? Firebase vs Supabase', min: 8,
    objective: 'Malaman kung kailan sapat ang static app at kailan kailangan ng backend, at paano pumili sa Firebase at Supabase.',
    accounts: [], prep: [],
    body: `
${tbl(['Sapat ang static web app kung...', 'Kailangan ng real backend kung...'], [
  ['Walang login', 'May login at data per user'],
  ['Walang shared data (o read-only info lang)', 'Maraming users ang nagsusulat ng data'],
  ['Walang secret keys', 'May secret keys (payments, paid APIs)'],
  ['Calculator, menu, portfolio', 'Booking, inventory ng team, membership']
])}
${tbl(['', 'Firebase', 'Supabase'], [
  ['Database', 'Firestore (documents/collections, NoSQL)', 'Postgres (tables/rows, SQL)'],
  ['Login', 'Firebase Authentication', 'Supabase Auth'],
  ['Permissions', 'Security Rules', 'Row Level Security (RLS) policies'],
  ['File storage', 'Cloud Storage for Firebase (i-check ang plan requirements)', 'Supabase Storage'],
  ['Free plan', 'Spark (no-cost quotas)', 'Free plan (may limits, puwedeng ma-pause kapag inactive)'],
  ['Mas bagay kung...', 'Gusto mo ng Google ecosystem at real-time sa mobile', 'Gusto mo ng tables na parang spreadsheet at SQL']
])}
<p><b>Tables at records:</b> Ang <b>table</b> (o collection) ay parang isang sheet. Ang <b>record</b> (row o document) ay isang entry. Ang <b>field</b> (column) ay isang detail.</p>
<p>Parehong may free plan at parehong may <b>bayad kapag lumaki</b>. Basahin ang pricing pages bago i-launch para sa client.</p>`,
    steps: [{ t: 'Ipakita ang Firestore Data tab', d: 'Collection, document, fields.' }, { t: 'Ipakita ang Supabase Table Editor', d: 'Table, rows, columns (sa sample project).' }],
    expected: 'Kaya mong pumili ng static, Firebase o Supabase para sa app mo, may dahilan.',
    prompts: [{ t: 'Backend chooser', p: `App ko: [describe]. Users: [bilang at roles]. Data: [ano]. Budget: free tiers muna.
Sabihin kung: (A) static web app lang, (B) Firebase, o (C) Supabase. Ipaliwanag sa 5 bullets, kasama ang free-plan limits na dapat bantayan at kailan posibleng magbayad. Maging honest kung kailangan ng paid plan.` }],
    trouble: [], checklist: ['Alam ko kung kailangan ng backend ang app ko.', 'Nakapili ako sa Firebase o Supabase at alam ko ang dahilan.'],
    links: [['Firebase pricing', 'https://firebase.google.com/pricing'], ['Supabase pricing', 'https://supabase.com/pricing'], ['Supabase Row Level Security', 'https://supabase.com/docs/guides/database/postgres/row-level-security']], shots: ['Firestore collection/document view', 'Supabase Table Editor'] },

  { id: 'p5l2', t: 'Demo: basic app na may login at stored data (Firebase)', min: 12,
    objective: 'Gumawa ng app na may Google login at data na naka-save per user, protektado ng Security Rules.',
    accounts: ['Google Account', 'Firebase (Spark)'], prep: ['Natapos ang p4l4 o may Firebase project na.'],
    body: `
<p>Sample: <b>"My Bookings"</b> sa Pila. Customer ay mag-login gamit ang Google, makikita lang ang <b>sariling</b> bookings. Owner, lahat.</p>
<p><b>Security Rules (ang tunay na lock ng data):</b></p>
${code(`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isOwner() {
      return request.auth != null && request.auth.token.email == "OWNER_EMAIL_HERE"
        && request.auth.token.email_verified == true;
    }
    match /bookings/{id} {
      // Customer can create a booking for themself only, with required fields
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.status == "New"
        && request.resource.data.name is string && request.resource.data.name.size() <= 60
        && request.resource.data.phone is string && request.resource.data.phone.matches('^09[0-9]{9}$');
      // Customer reads own; owner reads all
      allow read: if request.auth != null && (resource.data.uid == request.auth.uid || isOwner());
      // Only owner updates status; nobody deletes from the app
      allow update: if isOwner();
      allow delete: if false;
    }
  }
}`)}
<p><b>Test mode vs production:</b> Ang test mode ay "allow all" na may expiry. Never gamitin sa totoong users.</p>`,
    steps: [
      { t: 'I-update ang app para mag-require ng login bago mag-book', d: 'Prompt sa baba.' },
      { t: 'I-paste ang rules', d: 'Firestore → Rules → Publish. Palitan ang OWNER_EMAIL_HERE.' },
      { t: 'Gamitin ang Rules Playground', d: 'Sa Rules tab: i-simulate ang read ng ibang user. Dapat "Denied."' },
      { t: 'Live test gamit ang 2 accounts', d: 'Account A nag-book; Account B dapat hindi makita ang booking ni A.' }
    ],
    expected: 'Bawat customer ay sariling bookings lang ang nakikita; owner, lahat; walang delete.',
    prompts: [{ t: 'My Bookings with login', p: `Update ang Pila app ko (Firebase modular SDK via CDN):
1. Bago mag-book, kailangang mag-sign in gamit ang Google.
2. Isama ang uid ng user sa booking (field "uid") at status "New".
3. Gumawa ng "My bookings" screen: ipakita lang ang bookings kung saan uid == current user (query with where).
4. Owner screen: lahat ng bookings, may status update.
5. Handle errors: kung "permission-denied," ipakita ang friendly message.
Security rules ko ay naka-publish na at nire-require ang uid at status "New". Huwag galawin ang design. Ibigay ang buong updated app.js.` }],
    resources: ['file:pila-firestore.rules'],
    trouble: [['"permission-denied" sa pag-book', 'Kulang ang uid o mali ang status o phone format. Itugma sa rules.'], ['Nakikita ni Customer B ang lahat', 'Mali ang query o rules. Ang rules ang final na proteksyon: siguraduhing naka-publish.']],
    checklist: ['May Google login ang app.', 'Sariling data lang ang nakikita ng customer.', 'Na-test ko gamit ang 2 accounts at Rules Playground.', 'Walang test-mode rules.'],
    links: [['Firestore rules conditions', 'https://firebase.google.com/docs/firestore/security/rules-conditions'], ['Rules Playground', 'https://firebase.google.com/docs/rules/simulator']], shots: ['Rules editor na may Publish button', 'Rules Playground na "Denied" result'] },

  { id: 'p5l3', t: 'API keys, environment variables, privacy, backups at basic security testing', min: 10,
    objective: 'Protektahan ang secrets at user data, at gumawa ng simpleng security test bago i-launch.',
    accounts: [], prep: [],
    body: `
${tbl(['Klase ng key', 'Puwede sa frontend?', 'Example'], [
  ['Public identifiers', 'Oo', 'Firebase web config, Cloudinary cloud name, Supabase anon/publishable key (kung may RLS)'],
  ['Secret keys', '<b>Hindi</b>', 'Supabase service_role key, payment secret keys, OpenAI/Gemini API keys, Cloudinary API secret, Firebase service account JSON']
])}
<p><b>Environment variables</b>: settings sa hosting (Vercel/Cloudflare/Netlify) o sa backend function kung saan nakalagay ang secrets. Ang code ay nagbabasa ng <code>process.env.MY_SECRET</code> (o katumbas) sa <b>server</b>, hindi sa browser.</p>
<p><b>File storage:</b> Limitahan ang file types at size sa rules. Huwag gawing public ang uploads na may personal info.</p>
<p><b>Data privacy (PH):</b> Data Privacy Act (RA 10173). Kunin lang ang kailangan, sabihin sa users kung para saan (privacy notice), protektahan, at burahin kapag hindi na kailangan. Para sa apps na nasa Play Store, kailangan din ng privacy policy URL at tamang Data safety form (Module 8).</p>
<p><b>Backups:</b> Firestore: i-export (may scheduled exports sa Blaze) o simpleng admin "Export to CSV" button. Supabase: may backups depende sa plan; mag-export ng CSV regularly sa free plan. Code: GitHub.</p>
<p><b>Basic security test (gawin bago launch):</b></p>
<ol><li>Mag-login bilang ibang user: makikita ba ang data ng iba? (Dapat hindi.)</li><li>Sa DevTools Console, subukang mag-write ng maling data (example: status "Done" bilang customer). Dapat denied.</li><li>I-search ang repo para sa "secret", "key", "password". Dapat walang secret.</li><li>Buksan ang app nang naka-logout. Protected pages dapat naka-lock.</li><li>Subukan ang sobrang habang text at special characters sa forms.</li></ol>`,
    steps: [
      { t: 'Ipakita ang Environment Variables screen sa Vercel at Cloudflare', d: 'Saan ilalagay at paano mag-redeploy pagkatapos.' },
      { t: 'GitHub secret search', d: 'Sa repo: press <code>/</code> o gamitin ang search box, i-type ang "secret".' },
      { t: 'Patakbuhin ang 5 security tests', d: 'Isa-isa, sa live app.' }
    ],
    expected: 'Pasado ang Pila sa 5 security tests at walang secret sa repo.',
    prompts: [{ t: 'Security review', p: `I-review ang code ng app ko para sa security issues. Beginner ako.
[i-paste ang code at security rules]
Hanapin: exposed secret keys, data na nababasa ng ibang users, kulang na validation, XSS (innerHTML na may user input), test-mode rules, at sobrang laking permissions.
Per issue: gaano kalala (High/Medium/Low), bakit, at exact fix. Huwag baguhin ang features.` }],
    trouble: [['Na-commit ko ang secret key', 'I-rotate (palitan) AGAD sa provider. Tapos tanggalin sa code at ilagay sa environment variables. Nasa history pa rin ang luma, kaya ang rotate ang mahalaga.']],
    checklist: ['Walang secret key sa frontend o repo.', 'Alam ko kung saan ilalagay ang environment variables.', 'May privacy notice ang app.', 'May backup plan (code at data).', 'Pasado sa 5 security tests.'],
    links: [['Vercel environment variables', 'https://vercel.com/docs/environment-variables'], ['Cloudflare Pages variables', 'https://developers.cloudflare.com/pages/functions/bindings/#environment-variables'], ['Firestore export/import', 'https://firebase.google.com/docs/firestore/manage-data/export-import'], ['Data Privacy Act (NPC)', 'https://privacy.gov.ph/data-privacy-act/']], shots: ['Vercel Environment Variables screen'] }
]},

// ======================= MODULE 6 =======================
{ n: 6, t: 'Testing and Debugging', d: 'Functional, mobile, screen sizes, forms at login, errors, performance, accessibility, feedback at bug tracking. Kasama ang App Testing Checklist.',
  lessons: [
  { id: 'p6l1', t: 'Paano mag-test bago mag-launch: functional, mobile at screen sizes', min: 9,
    objective: 'Gumawa at sundan ang test plan para sa lahat ng features sa iba-ibang devices.',
    accounts: [], prep: ['I-download ang App Testing Checklist.'],
    body: `
<p><b>Functional testing</b> = ginagawa ba ng bawat feature ang dapat? Gamitin ang acceptance criteria mula sa ARD ("Tapos na kapag...").</p>
<p><b>Test case format:</b> ID | Feature | Steps | Expected | Actual | Pass/Fail | Notes.</p>
<p><b>Screen sizes na i-test (minimum):</b> 360px (maliit na Android), 390 to 430px (karaniwang phone), 768px (tablet), 1280px+ (laptop). Gamitin ang Chrome DevTools device mode, pero <b>mag-test din sa totoong phone</b>.</p>
<p><b>Forms at login:</b> blank, maling format, sobrang haba, double-tap ng submit, mabagal na internet (DevTools → Network → Slow 4G), logout at login ulit, ibang account.</p>`,
    steps: [{ t: 'Gumawa ng test sheet', d: 'Sa Google Sheets, gamit ang format.' }, { t: 'I-run ang tests sa 4 sizes', d: 'DevTools device mode.' }, { t: 'Totoong phone test', d: 'Buksan ang live link sa phone mo at sa phone ng iba.' }, { t: 'Slow network test', d: 'Network throttling.' }],
    expected: 'Kumpletong test sheet na may Pass/Fail para sa lahat ng features.',
    prompts: [{ t: 'Generate test cases', p: `Gumawa ng test cases para sa app ko.
Features at acceptance criteria: [i-paste mula sa ARD]
Format: table na may ID, Feature, Steps, Expected result. Isama ang edge cases (blank, maling format, double submit, slow internet, ibang user, logged out).
Puwede kong i-paste sa Google Sheets.` }],
    resources: ['doc:testing-checklist'],
    trouble: [['Okay sa DevTools pero sira sa totoong phone', 'Madalas: font size, keyboard na tumatakip sa input, o browser differences. I-test sa Chrome at Samsung Internet/Safari.']],
    checklist: ['May test sheet ako.', 'Na-test ko sa 4 screen sizes at 1 totoong phone.', 'Na-test ko ang forms at login edge cases.'],
    links: [['Chrome DevTools: throttling', 'https://developer.chrome.com/docs/devtools/settings/throttling']], shots: ['DevTools device mode na may size selector'] },

  { id: 'p6l2', t: 'Error handling, performance at accessibility basics', min: 9,
    objective: 'Siguraduhing friendly ang app kapag may error, mabilis sa mobile, at magagamit ng mas maraming tao.',
    accounts: [], prep: [],
    body: `
<p><b>Error handling:</b> Bawat action na puwedeng pumalya (save, login, load) ay may: loading state, success message, at <b>friendly error</b> ("Walang internet. Try ulit.") instead na blank o code error.</p>
<p><b>Performance:</b> Patakbuhin ang <b>Lighthouse</b> (Chrome DevTools → Lighthouse → Mobile → Analyze). Focus sa: malalaking images (gamitin ang Cloudinary f_auto,q_auto), sobrang daming scripts, at fonts.</p>
<p><b>Accessibility basics:</b> may label ang inputs, sapat na contrast, buttons na at least 44px, puwedeng gamitin gamit ang keyboard (Tab), alt text sa images, hindi kulay lang ang nagsasabi ng status.</p>`,
    steps: [{ t: 'Patayin ang internet habang nagse-save', d: 'Ano ang nakikita ng user? Ayusin gamit ang prompt.' }, { t: 'Lighthouse run', d: 'Ipakita ang score at top 3 issues.' }, { t: 'Keyboard test', d: 'Gamit ang Tab lang, kaya bang mag-book?' }],
    expected: 'May friendly errors, Lighthouse issues ay na-review at naayos ang top 3, at nagagamit sa keyboard.',
    prompts: [{ t: 'Add friendly error handling', p: `Sa app ko, lagyan ng error handling ang lahat ng async actions (save booking, load bookings, login):
- Loading state (disable button + "Saving...").
- Success toast.
- Friendly Taglish error para sa: walang internet, permission denied, at unknown error.
Huwag baguhin ang features. Ibigay ang buong updated code ng apektadong functions.` }],
    trouble: [['Mababa ang Lighthouse score dahil sa images', 'Gumamit ng Cloudinary URLs na may f_auto,q_auto,w_... at loading="lazy".']],
    checklist: ['May loading, success at error states.', 'Na-run ang Lighthouse at naayos ang top issues.', 'Pasado sa keyboard at label checks.'],
    links: [['Lighthouse', 'https://developer.chrome.com/docs/lighthouse/overview'], ['web.dev accessibility', 'https://web.dev/learn/accessibility']], shots: ['Lighthouse report'] },

  { id: 'p6l3', t: 'Feedback, bug documentation at pag-aayos', min: 7,
    objective: 'Mangolekta ng feedback mula sa testers at gawing malinaw na bug list na inaayos isa-isa.',
    accounts: ['Google Account (Forms at Sheets)'], prep: [],
    body: `
<p><b>Feedback form (Google Forms):</b> Device at browser, ano ang sinubukan, ano ang nangyari, screenshot upload (optional), rating 1 to 5, "Ano ang pinaka-nakakalito?"</p>
<p><b>Bug tracker (Google Sheets):</b> ID | Date | Reporter | Device | Steps | Expected | Actual | Severity (Critical/High/Medium/Low) | Status (New/Fixing/Fixed/Won't fix) | Fixed in (commit).</p>
<p><b>Priority:</b> Critical (nawawala ang data, hindi makapag-login) → ayusin agad. Low (typo) → batch.</p>`,
    steps: [{ t: 'Gumawa ng feedback form', d: 'forms.new, i-link sa Sheet.' }, { t: 'Gumawa ng bug tracker', d: 'Columns sa itaas, Status dropdown.' }, { t: 'I-triage ang 5 sample bugs', d: 'Lagyan ng severity at ayusin ang Critical muna.' }],
    expected: 'Feedback form at bug tracker na handa para sa testers (gagamitin sa Module 8 closed test).',
    prompts: [{ t: 'Turn feedback into bugs', p: `Heto ang raw feedback mula sa testers ko:
[i-paste]
Gawing bug list: ID, title, steps to reproduce (kung kaya), expected, actual, severity (Critical/High/Medium/Low), at suggestion. Paghiwalayin ang bugs sa feature requests. Huwag mag-imbento ng steps na wala sa feedback.` }],
    trouble: [['"Hindi gumagana" lang ang feedback', 'I-reply sa tester: "Salamat! Puwede po bang i-share kung anong phone at anong step kayo tumigil? Screenshot po kung kaya."']],
    checklist: ['May feedback form.', 'May bug tracker na may severity.', 'Naayos ko ang Critical bugs bago ang next release.'],
    links: [['Google Forms', 'https://forms.new']], shots: [] }
]},

// ======================= MODULE 7 =======================
{ n: 7, t: 'Deploying a Web App and Preparing an Android App', d: 'I-deploy sa GitHub + Vercel/Cloudflare Pages/Netlify, gawing PWA, at ihanda ang Android release (AAB, signing, package name, icon, splash).',
  lessons: [
  { id: 'p7l1', t: 'I-deploy ang web app: GitHub + Vercel, Cloudflare Pages o Netlify', min: 10,
    objective: 'Gawing live ang Pila na may environment variables at tamang settings.',
    accounts: ['GitHub', 'Vercel, Cloudflare o Netlify'], prep: ['Pila sa GitHub (p4l5).', 'Basahin ang Workspace Guide #5 to #8.'],
    body: `
${flow(['Pila sa GitHub', 'Import sa host', 'Settings (output folder, env vars)', 'Deploy', 'Firebase authorized domain', 'Test'])}
<p><b>Para sa app na may Firebase:</b> pagka-deploy, idagdag ang bagong domain sa <b>Firebase → Authentication → Settings → Authorized domains</b>, kung hindi, hindi gagana ang Google sign-in.</p>
<p><b>Commercial use:</b> Kung bayad ng client ang app, sundin ang terms ng host. Ang Vercel Hobby ay para sa personal/non-commercial. Ang Cloudflare Pages free ay puwede sa commercial. Laging basahin ang current terms.</p>`,
    steps: [{ t: 'Deploy sa Cloudflare Pages', d: 'Workers & Pages → Create → Pages → Connect to Git → pila → Save and Deploy.' }, { t: 'Deploy sa Vercel (alternative)', d: 'Add New → Project → Import → Deploy.' }, { t: 'Deploy sa Netlify (alternative)', d: 'Add new project → Import → GitHub → Deploy.' }, { t: 'Authorized domains', d: 'Idagdag ang .pages.dev / .vercel.app / .netlify.app domain sa Firebase.' }, { t: 'Live test', d: 'Mag-book at mag-login sa live link gamit ang phone.' }],
    expected: 'Live na Pila na gumagana ang login at booking sa phone.',
    prompts: [], trouble: [['auth/unauthorized-domain', 'Idagdag ang live domain sa Firebase Authorized domains.'], ['404 sa refresh ng ibang page', 'Gumamit ng hash routes (#owner), o i-set ang SPA fallback ng host.']],
    checklist: ['Live ang app sa isang host.', 'Gumagana ang login sa live domain.', 'Na-test sa phone.'],
    links: [['Cloudflare Pages Git integration', 'https://developers.cloudflare.com/pages/configuration/git-integration/'], ['Vercel import', 'https://vercel.com/docs/getting-started-with-vercel/import'], ['Netlify docs', 'https://docs.netlify.com/']], shots: ['Firebase Authorized domains list'] },

  { id: 'p7l2', t: 'Website vs PWA vs packaged Android app vs native/cross-platform', min: 9,
    objective: 'Gawing PWA ang Pila at maintindihan ang mga daan papunta sa Android app.',
    accounts: [], prep: ['Live na Pila.'],
    body: `
${tbl(['', 'Website / web app', 'PWA', 'Packaged Android app (TWA / Capacitor)', 'Native o cross-platform'], [
  ['Paano makukuha', 'Link', 'Link + Install', 'Google Play o APK', 'Google Play o APK'],
  ['Offline', 'Wala', 'Oo (service worker)', 'Depende sa web app', 'Oo'],
  ['Phone features', 'Limitado', 'Mas marami (notifications sa ibang browsers, install)', 'Web features + ilang native plugins', 'Buo'],
  ['Effort', 'Pinakamaliit', 'Maliit', 'Katamtaman', 'Pinakamalaki'],
  ['Kailangan ng Play Console', 'Hindi', 'Hindi', 'Oo (para sa Play)', 'Oo (para sa Play)']
])}
<p><b>Para maging PWA:</b> (1) <code>manifest.webmanifest</code> (name, icons 192 at 512, start_url, display standalone, theme_color), (2) <code>sw.js</code> service worker para sa offline cache, (3) HTTPS (meron na sa hosts natin).</p>
<p><b>Packaging options:</b> <b>Trusted Web Activity</b> (Bubblewrap o PWABuilder) = PWA na naka-Android package, buong screen kung naka-setup ang Digital Asset Links. <b>Capacitor</b> = web app sa loob ng native shell na may plugins. <b>Flutter/FlutterFlow</b> = cross-platform na totoong native UI.</p>
<p><b>Babala:</b> Ang web deployment ay <b>hindi</b> Google Play publishing. Kailangan pa rin ng signing, store listing, policies at testing (Module 8). At hindi tatanggapin ng Play ang app na kopya lang ng website na walang tunay na app value.</p>`,
    steps: [{ t: 'Idagdag ang manifest at service worker', d: 'Gamitin ang Pila starter files (pila-manifest.webmanifest at pila-sw.js).' }, { t: 'I-check sa DevTools', d: 'Application tab → Manifest at Service workers.' }, { t: 'I-install sa phone', d: 'Chrome → Install app.' }, { t: 'Offline test', d: 'Airplane mode, buksan ang app. Dapat may offline screen o cached UI.' }],
    expected: 'Installable at may offline fallback ang Pila (PWA).',
    prompts: [{ t: 'Make it a PWA', p: `Gawing PWA ang app ko:
1. manifest.webmanifest: name "Pila", short_name, start_url ".", display "standalone", theme_color "#7c3aed", background_color "#ffffff", icons 192 at 512 (maskable).
2. sw.js: i-cache ang app shell (index.html, style.css, app.js, icons) at magpakita ng offline page kapag walang internet. Huwag i-cache ang Firebase requests.
3. Idagdag ang <link rel="manifest"> at service worker registration sa index.html.
Ipaliwanag kung paano i-update ang cache version kapag nag-deploy ulit.` }],
    resources: ['file:pila-manifest.webmanifest', 'file:pila-sw.js'],
    trouble: [['Walang Install option', 'I-check sa DevTools → Application → Manifest ang errors (madalas: kulang na 192/512 icons o maling start_url).'], ['Luma pa rin ang app pagkatapos mag-deploy', 'Palitan ang CACHE version sa sw.js at i-reload nang dalawang beses.']],
    checklist: ['May valid manifest.', 'Naka-register ang service worker.', 'Installable sa phone.', 'May offline fallback.'],
    links: [['web.dev: Installable PWA', 'https://web.dev/learn/pwa/installation'], ['PWABuilder', 'https://www.pwabuilder.com/'], ['Bubblewrap', 'https://github.com/GoogleChromeLabs/bubblewrap'], ['Trusted Web Activity', 'https://developer.chrome.com/docs/android/trusted-web-activity'], ['Capacitor', 'https://capacitorjs.com/docs']], shots: ['DevTools Application → Manifest', 'Install app prompt sa Android'] },

  { id: 'p7l3', t: 'Android release prep: AAB, signing, package name, icon at splash screen', min: 11,
    objective: 'Maintindihan at maihanda ang lahat ng kailangan bago mag-upload sa Play Console.',
    accounts: ['PWABuilder o Bubblewrap (para sa TWA), o Android Studio/Flutter'], prep: ['Installable PWA (p7l2).'],
    body: `
<ul><li><b>AAB (Android App Bundle)</b>: ang file format na ina-upload sa Google Play para sa bagong apps (hindi APK). Galing ito sa build tool mo (PWABuilder/Bubblewrap, Android Studio, Flutter).</li>
<li><b>Package name (application ID)</b>: unique na ID ng app, example <code>com.glowstudio.pila</code>. <b>Hindi na mababago</b> pagkatapos ma-publish. Lowercase, walang space, reverse-domain style.</li>
<li><b>Version code at version name</b>: version code ay number na tumataas bawat upload (1, 2, 3). Version name ay para sa tao ("1.0.0").</li>
<li><b>App signing</b>: may <b>upload key</b> ka (keystore file + password) para i-sign ang AAB. Ang Google Play ang humahawak ng app signing key (Play App Signing). <b>I-backup ang keystore at passwords</b> sa ligtas na lugar (hindi sa public repo). Kapag nawala ang upload key, may reset process pero hassle.</li>
<li><b>App icon</b>: Play Store listing icon 512×512 PNG; sa loob ng app, adaptive icon (generated ng tools).</li>
<li><b>Splash screen</b>: background color + icon habang naglo-load. Sa TWA, galing sa manifest at Bubblewrap settings.</li>
<li><b>Target API level</b>: may minimum na target SDK requirement ang Google Play na tumataas bawat taon. I-check ang current requirement bago mag-upload.</li>
<li><b>Digital Asset Links</b> (para sa TWA): file na <code>/.well-known/assetlinks.json</code> sa website mo, para walang URL bar ang app.</li></ul>
<p><b>Release prep checklist:</b> package name, version, signed AAB, keystore backup, icon 512, feature graphic 1024×500, screenshots, privacy policy URL, test account (kung may login).</p>`,
    steps: [{ t: 'Gumawa ng AAB gamit ang PWABuilder', d: 'Ilagay ang live URL → Package for stores → Android → i-set ang package ID, app name, version → Generate.' }, { t: 'I-download at i-unzip', d: 'Makikita ang .aab, signing key info at assetlinks.json.' }, { t: 'I-backup ang signing key', d: 'Sa Google Drive na private folder + password sa password manager.' }, { t: 'I-upload ang assetlinks.json', d: 'Ilagay sa <code>.well-known/</code> folder ng site at i-deploy. Buksan ang URL para i-check.' }],
    expected: 'May signed AAB, naka-backup na keystore, at live na assetlinks.json.',
    prompts: [{ t: 'Release prep check', p: `Maghahanda ako ng Android release para sa PWA ko gamit ang [PWABuilder/Bubblewrap/Capacitor].
App: [name], URL: [link], package name na plano: [com.x.y].
Gumawa ng checklist ng lahat ng kailangan bago mag-upload sa Google Play Console: files, sizes, signing, versioning, assetlinks, privacy policy, test account.
Sabihin kung alin ang hindi na mababago pagka-publish. Simple Taglish. Sabihin din na dapat i-check ko ang current official requirements (target API level) sa Android at Play docs.` }],
    trouble: [['May URL bar sa taas ng TWA app', 'Mali o kulang ang assetlinks.json (SHA-256 fingerprint). Gamitin ang fingerprint mula sa Play Console → App integrity kapag naka-Play App Signing.'], ['Nawala ang keystore', 'Sa Play App Signing, puwedeng mag-request ng upload key reset sa Play Console. Kaya mahalaga ang backup.']],
    checklist: ['May final na package name.', 'May signed AAB.', 'Naka-backup ang keystore at passwords.', 'Live ang assetlinks.json (kung TWA).', 'Handa ang icon at graphics.'],
    links: [['About Android App Bundles', 'https://developer.android.com/guide/app-bundle'], ['Play App Signing', 'https://support.google.com/googleplay/android-developer/answer/9842756'], ['Target API level requirements', 'https://developer.android.com/google/play/requirements/target-sdk'], ['Digital Asset Links / TWA', 'https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs'], ['Configure app module (application ID)', 'https://developer.android.com/build/configure-app-module']], shots: ['PWABuilder Android package options', 'assetlinks.json na bukas sa browser'] }
]},

// ======================= MODULE 8 =======================
{ n: 8, t: 'Google Play Store Publishing', major: true, d: 'Ang buong proseso: developer account, US$25 fee, verification, store listing, Data safety, content rating, AAB upload, internal at closed testing (12 testers, 14 days), production access, review at resubmission.',
  lessons: [
  { id: 'p8l1', t: 'Developer account: Google account, Play Console, US$25, personal vs organization, verification', min: 12,
    objective: 'Makagawa ng Play Console developer account nang tama at alam ang requirements bago magbayad.',
    accounts: ['Google Account (18+)', 'Credit o debit card (hindi prepaid) sa sariling pangalan', 'Valid government ID', 'Android phone (para sa device verification ng personal accounts)'], prep: ['Basahin ang buong lesson bago magbayad. Hindi nire-refund ang fee kung invalid ang info.'],
    body: `
<p><b>Official facts (Play Console Help, checked Dec 2026):</b></p>
<ul><li>Dapat <b>18 years old pataas</b>.</li>
<li><b>US$25 one-time registration fee</b>. Cards: Mastercard, Visa, American Express, Visa Electron (sa labas ng US). <b>Hindi tinatanggap ang prepaid cards.</b></li>
<li>Puwedeng hingan ng <b>valid government ID</b> at <b>credit card</b> na parehong nasa legal name mo. Kapag invalid ang info, <b>hindi nire-refund</b> ang fee.</li>
<li><b>Personal vs Organization account</b>: Organization ay para sa registered business (madalas kailangan ng D-U-N-S number at business documents). Personal ay para sa individual.</li>
<li><b>Device verification</b>: ang personal account owners ay kailangang i-verify ang access sa Android device gamit ang <b>Play Console mobile app</b> bago mag-publish.</li>
<li>Ang <b>personal accounts</b> na ginawa after Nov 13, 2023 ay may <b>app testing requirement</b> bago makapag-production (Lesson p8l5).</li></ul>
${tbl(['', 'Personal', 'Organization'], [
  ['Para kanino', 'Individual developer', 'Registered business/company'],
  ['Documents', 'ID, card, contact info', 'Business docs, D-U-N-S (kadalasan), ID ng representative'],
  ['Closed test requirement (12 testers/14 days)', 'Oo, kung ginawa after Nov 13, 2023', 'Hindi ganito ang rule (i-check ang current docs)'],
  ['Pangalan sa store', 'Developer name na pipiliin mo (public)', 'Organization name']
])}
<p><b>Developer name</b> ay public. Contact email ay public din. Gumamit ng professional na email (work Google account).</p>
<p><b>Paalala:</b> Nagbabago ang requirements. Ang Google ay nagpapatupad din ng Android developer verification para sa mas maraming klase ng app distribution. Laging basahin ang links sa baba bago mag-sign up.</p>`,
    steps: [
      { t: 'Ihanda ang Google Account', d: 'Work account, naka-2-Step Verification, totoong pangalan.' },
      { t: 'Buksan ang Play Console sign-up', d: `${A('https://play.google.com/console/signup')} → piliin ang account type (personal o organization).` },
      { t: 'Ilagay ang developer info', d: 'Developer name (public), contact info, legal address.' },
      { t: 'Magbayad ng US$25', d: 'Gamit ang card sa sariling pangalan.' },
      { t: 'Identity verification', d: 'I-upload ang ID kapag hiningi. Hintayin ang result (puwedeng ilang araw).' },
      { t: 'Contact verification at device verification', d: 'I-verify ang email at phone. I-install ang Play Console app sa Android phone at sundan ang device verification.' }
    ],
    expected: 'Verified na Play Console developer account na handa para gumawa ng app.',
    prompts: [],
    trouble: [['Na-reject ang card', 'Huwag prepaid. Gumamit ng card sa sariling pangalan. Subukan ang ibang card o i-enable ang online/international transactions sa bangko.'], ['Hindi tugma ang pangalan sa ID at card', 'Dapat parehong legal name. Huwag mag-submit hangga\'t hindi tugma, kasi hindi nire-refund ang fee kapag invalid.'], ['Matagal ang verification', 'Normal na abutin ng ilang araw. I-check ang email at Play Console inbox.']],
    checklist: ['18+ ako at may valid ID at card sa sariling pangalan.', 'Napili ko ang tamang account type.', 'Bayad na ang US$25.', 'Verified ang identity, contact at device.'],
    links: [['Get started with Play Console', 'https://support.google.com/googleplay/android-developer/answer/6112435'], ['Required info to create a developer account', 'https://support.google.com/googleplay/android-developer/answer/13628312'], ['Play Console sign-up', 'https://play.google.com/console/signup'], ['Android developer verification', 'https://developer.android.com/developer-verification']],
    shots: ['Play Console account type choice', 'Developer profile form', 'Device verification sa Play Console app'] },

  { id: 'p8l2', t: 'Gumawa ng app sa Play Console at ang store listing', min: 12,
    objective: 'Gumawa ng app entry at kumpletong main store listing na sumusunod sa policies.',
    accounts: ['Verified Play Console account'], prep: ['App icon 512×512 PNG', 'Feature graphic 1024×500', 'At least 2 phone screenshots', 'Privacy policy URL'],
    body: `
<p><b>Create app</b>: App name, default language, App o Game, Free o Paid, at declarations (Developer Program Policies, US export laws). <b>Paalala:</b> Kapag "Free" ang app, hindi na ito mapapalitan ng "Paid" later.</p>
<p><b>Main store listing:</b></p>
${tbl(['Item', 'Limit / spec', 'Tips'], [
  ['App name', 'Hanggang 30 characters', 'Malinaw, walang "Best," "#1," o emoji spam'],
  ['Short description', 'Hanggang 80 characters', 'Ano ang ginagawa ng app sa isang linya'],
  ['Full description', 'Hanggang 4,000 characters', 'Features, para kanino, walang keyword stuffing, walang fake claims'],
  ['App icon', '512×512 PNG (32-bit)', 'Simple, readable kahit maliit'],
  ['Feature graphic', '1024×500 JPG o 24-bit PNG', 'Walang mahalagang text sa gilid'],
  ['Phone screenshots', 'Minimum 2; JPG o 24-bit PNG; i-check ang min/max dimensions sa docs', 'Totoong screens ng app, puwedeng may maikling captions']
])}
<p><b>Privacy policy</b>: kailangan ng public URL (puwedeng page sa website mo). Dapat sabihin: anong data ang kinukuha, bakit, kanino sine-share, paano i-request ang deletion, at contact info. Dapat tugma sa Data safety form.</p>
<p>Sumusunod ang listing sa <b>Metadata policy</b>: bawal ang misleading info, bawal ang ibang brand names na hindi sa'yo, at bawal ang fake ratings sa description.</p>`,
    steps: [{ t: 'Create app', d: 'Play Console → Create app → punan ang details → Create app.' }, { t: 'Dashboard tour', d: 'Ipakita ang "Set up your app" tasks list.' }, { t: 'Main store listing', d: 'Grow users (o Grow) → Store presence → Main store listing. Punan ang text at i-upload ang graphics.' }, { t: 'Privacy policy URL', d: 'App content → Privacy policy → i-paste ang URL.' }],
    expected: 'App entry at kumpletong main store listing na naka-save.',
    prompts: [{ t: 'Store listing writer', p: `Gumawa ng Google Play store listing para sa app ko.
App: [name], para kanino: [users], ano ang ginagawa: [features], language: [English/Filipino].
Ibigay: App name (max 30 chars, 3 options), Short description (max 80 chars, 3 options), Full description (max 4000 chars, may sections at bullets).
Sundin ang Google Play Metadata policy: walang misleading claims, walang "best/#1," walang fake reviews, walang keyword stuffing. Bilangin ang characters.` }, { t: 'Privacy policy draft', p: `Gumawa ng simpleng privacy policy page (HTML) para sa app ko.
App: [name]. Developer: [pangalan], contact: [email].
Data na kinukuha: [hal. name, phone, Google account email, booking details]. Para saan: [hal. booking at contact]. Saan naka-store: [hal. Firebase/Google Cloud]. Sine-share ba sa third parties: [oo/hindi, kanino].
Isama: paano mag-request ng account/data deletion, data retention, security, children's privacy, changes, contact. Banggitin ang Philippines Data Privacy Act of 2012.
Paalala sa dulo: hindi ito legal advice. Plain language.` }],
    resources: ['doc:play-checklist'],
    trouble: [['Na-reject ang screenshots o graphic', 'I-check ang dimensions at format sa official graphic assets page.'], ['Walang website para sa privacy policy', 'Gumawa ng privacy.html sa parehong GitHub repo at i-deploy (Cloudflare Pages). Gamitin ang URL.']],
    checklist: ['Nagawa ang app entry.', 'Kumpleto ang text ng listing (sumusunod sa limits).', 'Na-upload ang icon, feature graphic at screenshots.', 'May live na privacy policy URL.'],
    links: [['Create and set up your app', 'https://support.google.com/googleplay/android-developer/answer/9859152'], ['Store listing graphic assets', 'https://support.google.com/googleplay/android-developer/answer/9866151'], ['Metadata policy', 'https://support.google.com/googleplay/android-developer/answer/9898842'], ['User Data policy (privacy policy)', 'https://support.google.com/googleplay/android-developer/answer/10144311']],
    shots: ['Create app form', 'Main store listing page', 'Graphics upload section'] },

  { id: 'p8l3', t: 'App content: Data safety, content rating, target audience, permissions', min: 12,
    objective: 'Sagutin nang tama at totoo ang lahat ng App content declarations.',
    accounts: ['Play Console'], prep: ['Listahan ng lahat ng data na kinukuha ng app at ng SDKs (example: Firebase).'],
    body: `
<p>Sa Play Console → <b>Policy and programs → App content</b>, kailangang sagutin ang:</p>
<ul><li><b>Privacy policy</b> (URL).</li>
<li><b>App access</b>: kung may login, magbigay ng <b>test credentials</b> o instructions para ma-review ng Google ang buong app.</li>
<li><b>Ads</b>: may ads ba ang app (kahit galing sa SDK)?</li>
<li><b>Content rating</b>: IARC questionnaire. Sagutin nang totoo (violence, user interaction, sharing ng location, etc.).</li>
<li><b>Target audience and content</b>: age groups. Kung kasama ang mga bata, may dagdag na requirements (Families Policy). Huwag i-target ang mga bata kung hindi talaga.</li>
<li><b>Data safety</b>: anong data ang <b>collected</b> at <b>shared</b>, para saan, encrypted ba in transit, at puwedeng mag-request ng deletion. Kasama ang data na kinukuha ng <b>third-party SDKs</b> (Firebase Analytics, Crashlytics, ads).</li>
<li><b>Permissions at sensitive data</b>: humingi lang ng permissions na kailangan. May special declarations para sa sensitive permissions (example: location sa background, SMS, call log, all files access). Kung hindi kailangan, huwag isama.</li>
<li>Ibang declarations depende sa app (example: government apps, financial features, health, news).</li></ul>
<p><b>Golden rule:</b> Dapat <b>tugma</b> ang Data safety form, ang privacy policy, at ang aktwal na ginagawa ng app. Ang hindi pagkakatugma ay common na dahilan ng rejection.</p>`,
    steps: [{ t: 'Data inventory', d: 'Sa Google Sheets: Data type | Collected? | Shared? | Purpose | Optional? | Source (app o SDK).' }, { t: 'Sagutin ang Data safety form', d: 'App content → Data safety → Start. Gamitin ang inventory.' }, { t: 'Content rating questionnaire', d: 'Ilagay ang email, category, sagutin ang tanong, Submit.' }, { t: 'Target audience', d: 'Piliin ang age groups.' }, { t: 'App access', d: 'Gumawa ng test account para sa reviewers at ilagay ang credentials.' }],
    expected: 'Lahat ng App content items ay may green check.',
    prompts: [{ t: 'Data safety helper', p: `Tulungan akong ihanda ang Google Play Data safety answers. Ang app ko:
- Features: [list]
- Data na kinukuha: [hal. name, phone, email via Google sign-in, booking details]
- SDKs: [hal. Firebase Auth, Firestore, Analytics?]
- Shared sa third parties: [oo/hindi]
- Puwede bang mag-delete ng account/data: [paano]
Gumawa ng table: Data type (gamit ang Play categories), Collected/Shared, Purpose, Required o Optional, Encrypted in transit.
Paalala: i-verify ko pa rin sa official Data safety help at sa docs ng bawat SDK. Huwag mag-guess tungkol sa SDK behavior; sabihin kung kailangan kong i-check.` }],
    trouble: [['Rejected dahil sa Data safety mismatch', 'I-compare ang form, privacy policy at ang app. Ayusin kung alin ang mali, at mag-resubmit.'], ['Rejected dahil hindi ma-access ng reviewer', 'Ayusin ang test credentials sa App access. Siguraduhing gumagana at walang 2-step na hindi nila makukumpleto.']],
    checklist: ['Kumpleto ang Data safety at tugma sa privacy policy.', 'May content rating.', 'Tama ang target audience.', 'May test credentials kung may login.', 'Walang hindi kailangang permissions.'],
    links: [['Data safety section', 'https://support.google.com/googleplay/android-developer/answer/10787469'], ['Content ratings', 'https://support.google.com/googleplay/android-developer/answer/9898843'], ['Target audience and content', 'https://support.google.com/googleplay/android-developer/answer/9867159'], ['Permissions and APIs that access sensitive info', 'https://support.google.com/googleplay/android-developer/answer/9888170'], ['App access (test credentials)', 'https://support.google.com/googleplay/android-developer/answer/9859455']],
    shots: ['App content list', 'Data safety form', 'Content rating questionnaire'] },

  { id: 'p8l4', t: 'I-upload ang AAB at internal testing', min: 10,
    objective: 'Mag-upload ng unang release at i-test ito sa internal testing track.',
    accounts: ['Play Console'], prep: ['Signed AAB (p7l3).', 'Listahan ng internal testers (emails).'],
    body: `
<p><b>Testing tracks:</b></p>
${tbl(['Track', 'Para saan', 'Testers'], [
  ['Internal testing', 'Mabilis na test ng team mo', 'Hanggang 100 testers (email list)'],
  ['Closed testing', 'Mas malawak na test; ito ang required para sa production access ng bagong personal accounts', 'Email lists o Google Groups'],
  ['Open testing', 'Public beta sa Play Store', 'Kahit sino'],
  ['Production', 'Live sa lahat', 'Lahat ng users']
])}
<p><b>Release notes</b>: maikling "What's new." Bawat bagong upload, tataas ang <b>version code</b>.</p>`,
    steps: [{ t: 'Internal testing → Create new release', d: 'Test and release → Testing → Internal testing → Create new release.' }, { t: 'Play App Signing', d: 'Kung tinanong, i-accept ang Play App Signing (recommended).' }, { t: 'I-upload ang AAB', d: 'I-drag ang .aab file. Hintayin ang processing.' }, { t: 'Release name at notes', d: 'Example: 1.0.0 (1). Notes: "First internal test."' }, { t: 'Testers', d: 'Testers tab → gumawa ng email list → idagdag ang emails → i-copy ang opt-in link.' }, { t: 'Review at rollout', d: 'Save → Review release → ayusin ang errors/warnings → Start rollout.' }, { t: 'Install bilang tester', d: 'Buksan ang opt-in link sa phone (naka-login sa tester Google account) → Accept → Download sa Play.' }],
    expected: 'Na-install mo ang app mula sa Google Play via internal testing.',
    prompts: [],
    trouble: [['"Version code already used"', 'Taasan ang version code sa build tool at i-rebuild ang AAB.'], ['Hindi makita ng tester ang app', 'Dapat parehong Google account ang naka-login sa Play Store at ang nasa tester list, at dapat na-accept ang opt-in link. Puwedeng ilang minuto bago lumabas.'], ['Errors sa Review release', 'Basahin isa-isa. Madalas: kulang na App content declarations o target API level.']],
    checklist: ['Na-upload ang AAB.', 'May internal testers list.', 'Na-rollout ang internal release.', 'Na-install ko ang app mula sa Play.'],
    links: [['Set up an open, closed, or internal test', 'https://support.google.com/googleplay/android-developer/answer/9845334'], ['Prepare and roll out a release', 'https://support.google.com/googleplay/android-developer/answer/9859348']],
    shots: ['Internal testing → Create new release', 'AAB upload area', 'Testers tab na may opt-in link'] },

  { id: 'p8l5', t: 'Closed testing: 12 testers, 14 days (bagong personal accounts)', min: 14,
    objective: 'Maipasa ang closed testing requirement nang tama at honest, at mangolekta ng useful feedback.',
    accounts: ['Play Console (personal account)', 'Google Groups (optional para sa tester group)'], prep: ['Feedback form at bug tracker (p6l3).', 'Recruitment messages (Module 9).'],
    body: `
<div class="callout"><b>Current requirement (Play Console Help, checked Dec 2026):</b> Ang <b>personal developer accounts na ginawa pagkatapos ng November 13, 2023</b> ay kailangang mag-run ng <b>closed test na may at least 12 testers na naka-opt-in nang tuloy-tuloy nang at least 14 days</b> bago makapag-apply para sa production access. Kapag nag-opt out ang tester at bumalik, kailangan ulit ng 14 consecutive days para mabilang siya. Nagbabago ang policies, kaya laging i-check ang ${A(PLAY_HELP + '/answer/14151465', 'official page')}.</div>
<p><b>Hindi lang bilang ang tinitingnan.</b> Sa application, tatanungin ka tungkol sa <b>engagement</b> ng testers (ginamit ba nila ang features?), feedback na nakuha mo, at <b>ano ang binago mo</b> dahil dito. Kaya kailangan ng <b>totoong testers na talagang gumagamit</b>.</p>
<p><b>Paano mag-recruit (legit):</b> pamilya at kaibigan na may Android, target users mula sa validation interviews mo, at developer communities (Module 9) kung saan nagtutulungan nang <b>totoong nagte-test</b>. <b>Huwag bumili</b> ng "12 testers" services o fake opt-ins: labag ito sa diwa ng requirement, hindi ka makakakuha ng useful feedback, at puwedeng magkaproblema ang account mo.</p>
<p><b>Paano i-maintain ang 14 days:</b> I-track sa Sheet ang opt-in date ng bawat tester. Mag-recruit ng <b>15 to 20</b> para may buffer kung may mag-opt out. Mag-message ng maikling task tuwing ilang araw para gamitin nila ang app.</p>`,
    steps: [
      { t: 'Gumawa ng tester group', d: `Google Groups (${A('https://groups.google.com')}) → Create group → hal. "pila-testers" → idagdag o i-invite ang testers. O gumamit ng email list sa Play Console.` },
      { t: 'Gumawa ng closed testing track', d: 'Test and release → Testing → Closed testing → Create track (o gamitin ang default "Closed testing - Alpha").' },
      { t: 'I-set ang testers', d: 'Testers tab → piliin ang Google Group (i-paste ang group email) o email lists → Save. Ilagay ang feedback URL/email.' },
      { t: 'Gumawa ng release', d: 'Create new release → i-promote ang build mula internal o mag-upload → Review → Start rollout. Hintayin ang review ng closed track.' },
      { t: 'I-share ang opt-in link', d: 'I-copy ang "Join on Android" / opt-in link at i-send sa testers kasama ang install guide (template sa baba).' },
      { t: 'Gabayan ang installation', d: 'Tester: buksan ang link sa Android phone → Become a tester → Download it on Google Play → Install.' },
      { t: 'Tester tracker', d: 'Sheet: Name | Google email | Opt-in date | Day 14 date | Used app? | Feedback given?' },
      { t: 'Mangolekta ng feedback at mag-fix', d: 'Weekly tasks + feedback form. Mag-release ng update (taasan ang version code) habang tumatakbo ang test. Hindi nire-reset ng updates ang bilang ng testers.' },
      { t: 'Bantayan ang dashboard', d: 'Ipinapakita ng Play Console ang progress ng requirement sa Dashboard.' }
    ],
    expected: '12+ testers na tuloy-tuloy na opted-in nang 14+ days, may naka-document na feedback at improvements.',
    prompts: [{ t: 'Tester install guide (i-send sa testers)', p: `Hi [name]! Salamat sa pag-tulong mag-test ng [App name]. 🙏

Paano mag-join (Android lang, 2 minutes):
1. Sa Android phone mo, siguraduhing naka-login ang Play Store sa Gmail na binigay mo sa akin: [email].
2. Buksan ang link na ito sa phone: [OPT-IN LINK]
3. I-tap ang "Become a tester."
4. I-tap ang "Download it on Google Play," tapos Install.

Importante: Huwag munang i-uninstall o mag-leave sa test nang at least 14 days. 😊
Every ilang araw, magse-send ako ng maikling task (2 to 5 minutes).
Feedback form: [link]

Salamat ulit!` }, { t: 'Weekly tester task', p: `Hi testers! Task #[number] para sa [App name] (3 minutes):
1. [Specific na gagawin, hal. "Mag-book ng appointment para sa susunod na Sabado."]
2. [Second task, hal. "Buksan ang My bookings at i-check kung tama."]
Tapos i-share sa form kung may nakakalito o error: [form link]
Salamat, malaking tulong kayo! 💜` }],
    resources: ['doc:play-checklist'],
    trouble: [['Kulang ang testers sa day 14', 'Hindi automatic na pumapasa. Mag-recruit pa; ang bagong testers ay kailangang mag-complete din ng 14 consecutive days.'], ['May tester na nag-opt out', 'Kaya may buffer (15 to 20). Kung bumalik siya, bagong 14 days ang kailangan.'], ['Hindi makita ng tester ang "Become a tester"', 'Naka-login dapat sa Google account na nasa group o list. Kung Google Group, dapat member na siya.']],
    checklist: ['May closed testing track at tester group.', 'At least 12 (ideally 15+) totoong testers ang opted-in.', '14 consecutive days na na-track.', 'May feedback na naka-document.', 'May update na na-release base sa feedback.'],
    links: [['App testing requirements for new personal developer accounts', PLAY_HELP + '/answer/14151465'], ['Set up an open, closed, or internal test', 'https://support.google.com/googleplay/android-developer/answer/9845334'], ['Google Groups', 'https://groups.google.com']],
    shots: ['Closed testing track page', 'Testers tab na may Google Group', 'Opt-in page na nakikita ng tester', 'Dashboard progress ng testing requirement'] },

  { id: 'p8l6', t: 'Production access, review, rejections at resubmission', min: 12,
    objective: 'Mag-apply ng production access, mag-submit para sa review, at hawakan nang maayos ang rejections.',
    accounts: ['Play Console'], prep: ['Natapos ang closed test requirement.', 'Notes ng feedback at changes.'],
    body: `
<p><b>Apply for production</b> (Dashboard). Ayon sa official help, may 3 parts ang application:</p>
<ol><li><b>About your closed test</b>: gaano kadali nag-recruit ng testers, engagement nila (ginamit ba ang features, tugma ba sa expected production use), at summary ng feedback at paano kinolekta.</li>
<li><b>About your app</b>: target audience, value na binibigay, at estimated installs sa first year (hindi public ang sagot).</li>
<li><b>Production readiness</b>: anong binago mo dahil sa closed test, at paano mo nasabing ready na.</li></ol>
<p>Karaniwang na-rereview within <b>7 days</b> (puwedeng mas matagal). Puwedeng sabihan kang ituloy ang closed test kung kulang ang testers o engagement. <b>Walang automatic approval</b> kahit tapos ang 14 days.</p>
<p><b>Pagkatapos ma-approve:</b> Production → Create new release → i-promote ang tested build → Countries/regions → Review → Start rollout → <b>Send for review</b> (sa Publishing overview). Puwedeng gumamit ng <b>Managed publishing</b> para ikaw ang pipindot kung kailan live pagkatapos ma-approve.</p>
<p><b>Kung ma-reject:</b></p>
<ol><li>Basahin ang email at ang Policy status / Inbox sa Play Console. Hanapin ang <b>exact policy</b> na binanggit.</li><li>Ayusin ang app o listing (hindi lang ang wording).</li><li>Taasan ang version code kung binago ang app, i-upload, at i-resubmit.</li><li>Kung sa tingin mo mali ang decision, may <b>appeal</b> process. Maging maikli, factual at magalang.</li></ol>
<p>Nagbabago ang Play policies. I-check ang Policy Center bago bawat major update.</p>`,
    steps: [{ t: 'Apply for production', d: 'Dashboard → Apply for production → sagutin ang 3 sections gamit ang notes mo.' }, { t: 'Production release', d: 'Pagka-approve: Production → Create new release → Add from library (tested build).' }, { t: 'Countries', d: 'Piliin ang countries/regions (example: Philippines muna).' }, { t: 'Send for review', d: 'Publishing overview → Send changes for review.' }, { t: 'Rejection demo', d: 'Ipakita kung saan makikita ang rejection reason at paano mag-resubmit.' }],
    expected: 'Na-submit ang production application/release; alam mo ang gagawin sa rejection.',
    prompts: [{ t: 'Production access answers (draft)', p: `Tulungan akong i-draft ang sagot sa Google Play production access application. Gamitin LANG ang facts na ito, huwag mag-imbento:
- Closed test: [ilang testers, paano na-recruit, ilang araw]
- Engagement: [ano ang ginawa ng testers, ilang feedback]
- Feedback summary: [top issues]
- Changes ko: [list ng fixes at updates, with versions]
- Target audience at value: [describe]
- Estimated first-year installs: [range na realistic]
- Paano ko nasabing ready: [tests, crash-free, etc.]
Isulat nang maikli, honest at specific.` }, { t: 'Rejection response', p: `Na-reject ang app ko sa Google Play. Ito ang message:
[i-paste]
1. Ipaliwanag sa simpleng Taglish kung ano ang problema at anong policy.
2. Ano ang exact na dapat kong ayusin sa app, listing o declarations?
3. Kung sa tingin ko mali ang decision, gumawa ng maikli at magalang na appeal draft.
Sabihin na i-verify ko pa rin sa official Policy Center.` }],
    resources: ['doc:play-checklist'],
    trouble: [['Sinabihan na ituloy ang closed test', 'Dagdagan ang engaged testers at mga tasks, mag-release ng improvements, at mag-apply ulit kapag may mas malinaw na ebidensya.'], ['Rejected dahil sa "Minimum functionality" o webview-only', 'Dagdagan ang tunay na app value (offline, notifications, features na hindi lang copy ng website), at siguraduhing gumagana lahat.']],
    checklist: ['Na-submit ang production access application.', 'Na-approve at na-send for review ang production release.', 'Alam ko kung saan makikita ang rejection reasons at paano mag-resubmit o mag-appeal.'],
    links: [['App testing requirements (production access)', PLAY_HELP + '/answer/14151465'], ['Publishing overview / managed publishing', 'https://support.google.com/googleplay/android-developer/answer/9859751'], ['Policy Center', 'https://play.google/developer-content-policy/'], ['Appeals', 'https://support.google.com/googleplay/android-developer/answer/2477981']],
    shots: ['Apply for production form', 'Publishing overview → Send for review', 'Policy status / rejection email example'] }
]},

// ======================= MODULE 9 =======================
{ n: 9, t: 'Finding Testers and Developer Communities', d: 'Curated directory ng PH developer communities, paano sumali, mag-introduce, humingi ng feedback, at mag-recruit ng legit testers.',
  lessons: [
  { id: 'p9l1', t: 'Paano sumali at makisali sa developer communities', min: 8,
    objective: 'Makasali sa tamang communities at maging respetadong member (hindi spammer).',
    accounts: ['Facebook, Discord, Meetup o LinkedIn depende sa community'], prep: ['Buksan ang Community Directory (tab sa Pahina Pro).'],
    body: `
<p><b>Tamang mindset:</b> <b>Give first.</b> Tumulong, mag-test ng app ng iba, mag-share ng natutunan. Tsaka ka humingi.</p>
<ol><li><b>Basahin ang rules</b> at pinned posts bago mag-post.</li>
<li><b>Mag-introduce</b> gamit ang template (nasa Directory). Maikli: sino ka, ano ang binubuo mo, ano ang kaya mong itulong.</li>
<li><b>Mag-observe ng 1 week.</b> Tingnan kung paano humihingi ng feedback ang iba at kung may "feedback threads."</li>
<li><b>Mag-ambag:</b> sagutin ang tanong na alam mo, mag-test ng app ng iba at magbigay ng detalyadong feedback.</li>
<li><b>Humingi ng feedback nang tama:</b> isang link, malinaw na tanong ("Nakakalito ba ang booking flow?"), at salamat.</li></ol>
<p><b>Bawal:</b> spam sa maraming groups, DM sa strangers nang walang permiso, "test for test" na opt-in lang pero hindi gumagamit, bayad na reviews o ratings.</p>`,
    steps: [{ t: 'Pumili ng 2 communities sa Directory', d: 'Isang PH community + isang official forum.' }, { t: 'Sumali at basahin ang rules', d: 'Screenshot ng rules para hindi makalimutan.' }, { t: 'Mag-post ng introduction', d: 'Gamit ang template.' }, { t: 'Mag-ambag ng 1 helpful comment', d: 'Bago humingi ng kahit ano.' }],
    expected: 'Member ka na ng 2 communities, naka-introduce, at may 1 helpful na contribution.',
    prompts: [], trouble: [['Hindi na-approve ang join request', 'Sagutin ang membership questions nang buo at totoo. Ang iba ay naka-manual approval.']],
    checklist: ['Nakasali sa 2 communities.', 'Nabasa ang rules.', 'Nakapag-introduce.', 'Nakatulong sa iba bago humingi.'],
    links: [], shots: [] },

  { id: 'p9l2', t: 'Paano mag-recruit ng legit testers (at paano maging mabuting tester)', min: 8,
    objective: 'Makakuha ng 15 to 20 totoong testers para sa closed test nang hindi nagsi-spam.',
    accounts: [], prep: ['Closed testing opt-in link (p8l5).'],
    body: `
<p><b>Sources ng legit testers (in order):</b></p>
<ol><li>Target users na na-interview mo sa validation (pinaka-valuable ang feedback nila).</li><li>Pamilya at kaibigan na may Android at <b>gagamit talaga</b>.</li><li>Developer communities na may feedback o testing threads, kung saan <b>nagte-test din kayo ng apps ng isa't isa nang totoo</b>.</li><li>Client o business na pinaggawan mo (staff nila).</li></ol>
<p><b>Ano ang "legit tester":</b> ini-install, ginagamit ang main features, at nagbibigay ng kahit maikling feedback. Hindi lang nag-o-opt in.</p>
<p><b>Kapag nag-test ka ng app ng iba:</b> gamitin ang main features, at mag-report ng: device, steps, nangyari, suggestion. Ganito rin ang gusto mong matanggap.</p>`,
    steps: [{ t: 'Gumawa ng tester target list', d: '20 pangalan sa Sheet, may source.' }, { t: 'I-send ang personal na invite', d: 'Gamitin ang recruitment message (nasa Directory).' }, { t: 'Community post', d: 'Isang post lang, sa tamang thread, sumusunod sa rules.' }, { t: 'I-track ang opt-ins', d: 'Tester tracker mula sa p8l5.' }],
    expected: '15 to 20 committed testers na alam ang gagawin.',
    prompts: [], trouble: [['Maraming "sige" pero kaunti ang nag-opt in', 'Mag-follow up nang isang beses after 2 days, may direct link at 3-step guide.']],
    checklist: ['May target list ng 20.', 'Na-send ang invites.', 'Naka-track ang opt-ins at dates.'],
    links: [], shots: [] }
]},

// ======================= MODULE 10 =======================
{ n: 10, t: 'App Portfolio and Monetization', d: 'Ipakita ang apps mo, gumawa ng demo, mag-offer ng app-building services na may malinaw na scope at costs, at maintindihan ang monetization options. Walang income guarantees.',
  lessons: [
  { id: 'p10l1', t: 'Portfolio at product demo: ipakita ang value ng app mo', min: 9,
    objective: 'Gumawa ng portfolio entry at 60 to 90-second demo video para sa app mo.',
    accounts: ['Pahina Academy Portfolio (Toolkit)', 'Screen recorder (built-in sa phone o laptop)'], prep: ['Live app o Play Store listing.'],
    body: `
<p><b>Portfolio entry formula (case study):</b> Problem → Users → Solution (app) → Key features (3) → Tech (simple) → Result o learning (totoo lang) → Links (live/Play/demo video).</p>
<p><b>Demo video (60 to 90 seconds):</b></p>
<ol><li>0 to 10s: Problema sa isang linya.</li><li>10 to 60s: Ipakita ang main flow (totoong screen recording).</li><li>60 to 80s: 1 to 2 standout features.</li><li>Huling 10s: para kanino at paano ka makokontak.</li></ol>
<p><b>Ipaliwanag ang value</b> sa salita ng client: oras na natipid, errors na nabawasan, inquiries na hindi na nawawala. <b>Huwag mag-imbento ng results</b>. Kung test pa lang, sabihin: "Sa closed test, 15 testers ang nag-book nang walang tulong."</p>`,
    steps: [{ t: 'I-record ang screen', d: 'Android: Quick settings → Screen record. iPhone: Control Center → Screen Recording. Laptop: built-in recorder o free tool.' }, { t: 'I-edit nang simple', d: 'Cut ng dead time, add captions.' }, { t: 'I-upload', d: 'YouTube (unlisted o public).' }, { t: 'Portfolio entry', d: 'Academy Toolkit → Portfolio → magdagdag ng project gamit ang formula.' }],
    expected: 'Portfolio entry na may demo video at links.',
    prompts: [{ t: 'Case study writer', p: `Gumawa ng portfolio case study para sa app ko. Facts lang ang gamitin:
Problem: [ ], Users: [ ], Solution: [ ], Features: [ ], Tech: [ ], Results o learnings: [totoo lang], Links: [ ].
Format: title, 1-line summary, at 6 short sections. Walang exaggeration at walang made-up numbers.` }],
    trouble: [], checklist: ['May demo video.', 'May portfolio case study.', 'Walang made-up results.'],
    links: [], shots: [] },

  { id: 'p10l2', t: 'Mag-offer ng app-building services: scope, costs at expectations', min: 11,
    objective: 'Makagawa ng malinaw na service offer na may scope, timeline, hosting at maintenance costs.',
    accounts: [], prep: ['Cost & Requirements Directory (Foundation section).'],
    body: `
<p><b>Sample service offers (examples lang, hindi standard price o guaranteed income):</b></p>
${tbl(['Package', 'Kasama', 'Hindi kasama'], [
  ['<b>Starter Web App</b>', 'MVP web app (hanggang 5 screens), Google Sheets o Firebase, deploy sa free host, 2 revision rounds, 14-day bug fix', 'Play Store, payments, custom domain fee'],
  ['<b>PWA + Login</b>', 'Starter + PWA install + login + admin screen + security rules + testing checklist', 'Native features, Play Store'],
  ['<b>Play Store Launch Assist</b>', 'Packaging (AAB), listing text at graphics, Data safety guide, closed test coordination', 'US$25 fee (client ang magbabayad sa sariling account), approval guarantee']
])}
<p><b>Scope discussion (mga tanong sa client):</b> Sino ang users? Anong 3 bagay ang dapat magawa sa unang version? May login ba? Saan galing ang data? Sino ang mag-a-update ng content? May deadline ba? Sino ang may-ari ng accounts?</p>
<p><b>Costs na dapat alam ni client (i-estimate gamit ang official pricing pages):</b> domain (yearly), hosting (free hanggang may limit), database (free tier, then usage), Play Console US$25 one-time, Apple US$99/year kung iOS, paid APIs (SMS, maps), at <b>maintenance</b> mo (monthly o per request).</p>
<p><b>Set expectations in writing:</b> walang "guaranteed approval" sa Play Store, free plans may limits, may maintenance ang apps (OS updates, policy changes, target API level updates), at future improvements = bagong quote.</p>`,
    steps: [{ t: 'Gumawa ng package one-pager', d: 'Sa Google Docs: 3 packages, kasama/hindi kasama, timeline.' }, { t: 'Gumawa ng cost estimate sheet', d: 'Columns: Item | Free/Paid | One-time o recurring | Estimate | Official link | Who pays.' }, { t: 'Scope call role-play', d: 'Gamitin ang mga tanong.' }],
    expected: 'Service one-pager + cost estimate template + scope questions.',
    prompts: [{ t: 'Proposal for an app project', p: `Gumawa ng maikling proposal para sa app project:
Client: [ ], Problem: [ ], MVP features: [ ], Platform: [web app/PWA/Play Store], Timeline: [ ], My fee: [ ], Payment terms: [hal. 50% downpayment].
Isama: scope (kasama at hindi kasama), timeline, revisions, client responsibilities (content, accounts, fees), third-party costs table (with "check official pricing" note), maintenance option, at "no guarantee of Play Store approval or sales."
Professional pero simple.` }],
    trouble: [['Gusto ni client ng "lahat"', 'Ibalik sa MVP: "Unahin po natin ang 3 features na pinaka-kailangan. Pag gumagana na at may users, saka natin dagdagan (bagong quote)."']],
    checklist: ['May service packages ako na may "hindi kasama."', 'May cost estimate template.', 'May written na expectations (approval, limits, maintenance).'],
    links: [], shots: [] },

  { id: 'p10l3', t: 'Monetization options at future improvements', min: 9,
    objective: 'Maintindihan ang paraan para kumita ang isang app at ang trade-offs, nang walang income promises.',
    accounts: [], prep: [],
    body: `
${tbl(['Option', 'Paano', 'Trade-offs'], [
  ['Service fee (build for clients)', 'Bayad sa pag-build at maintenance', 'Pinaka-direct para sa beginners; oras mo ang limit'],
  ['One-time paid app', 'Bayad bago i-download', 'Mahirap sa PH market; "Free" na app ay hindi na mapapalitan ng Paid'],
  ['Subscription', 'Monthly/yearly access', 'Kailangan ng tuloy-tuloy na value at support'],
  ['In-app purchases', 'Digital items o premium features', 'Sa Play Store, ang digital goods ay dapat dumaan sa Google Play Billing (may service fee)'],
  ['Ads', 'Ad network sa app', 'Kailangan ng maraming users; nakakaapekto sa experience at Data safety'],
  ['Licensing / white-label', 'Ibenta ang parehong app sa maraming businesses', 'Kailangan ng setup at support per client']
])}
<p><b>Future improvements roadmap:</b> I-collect ang feedback, i-rank (impact vs effort), at maglabas ng maliliit na updates. Bawat update: test → release notes → monitor.</p>
<p><b>Honest reminder:</b> Walang guaranteed na kita o sales ang kahit anong app. Ang skills mo sa pag-build, pag-plan at pag-publish ang pinaka-matibay na asset.</p>`,
    steps: [{ t: 'Piliin ang monetization model ng app mo', d: 'At isulat ang dahilan.' }, { t: 'Gumawa ng roadmap', d: 'Now / Next / Later.' }],
    expected: 'Isang monetization choice at simpleng roadmap.',
    prompts: [{ t: 'Monetization check', p: `App ko: [describe], users: [ ], market: Philippines.
Ikumpara ang monetization options (service fee, one-time, subscription, in-app purchase, ads, licensing) para sa app na ito.
Isama ang Google Play rules na dapat sundin (Play Billing para sa digital goods), trade-offs, at kung ano ang dapat i-test muna. Walang income promises.` }],
    trouble: [], checklist: ['Alam ko ang monetization options at trade-offs.', 'May roadmap ako.'],
    links: [['Google Play Payments policy', 'https://support.google.com/googleplay/android-developer/answer/9858738'], ['Play Billing', 'https://developer.android.com/google/play/billing']], shots: [] }
]}
];

export const PRO = {
  title: 'PAHINA PRO — From Idea to Published App',
  tagline: 'Gumawa ng totoong app gamit ang AI, i-deploy sa web, at i-publish sa Google Play, step by step.',
  price: { amount: 499, currency: 'PHP', label: '₱499 one-time' },
  includes: ['10 modules, 33 lessons (screen-recorded video bawat lesson, idinadagdag habang nire-record)', 'Downloadable step-by-step guides (Save as PDF)', 'Copy-paste prompts sa bawat lesson', 'Sample app files ("Pila" booking PWA)', 'App Idea Library (30 ideas)', 'Community directory + tester recruitment templates', 'App Planning Worksheet, App Testing Checklist, Google Play Publishing Checklist'],
  modules,
  ideaCategories: IDEA_CATEGORIES, ideas: IDEAS,
  communities: COMMUNITIES, communityTemplates: COMMUNITY_TEMPLATES,
  docs: DOCS, files: FILES
};
