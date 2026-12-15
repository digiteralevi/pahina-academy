// Pahina Pro extras (SERVER-ONLY): App Idea Library, community directory, printable checklists, sample app files.

export const IDEA_CATEGORIES = [
  ['edu', 'Education and teachers'], ['prod', 'Productivity and organization'], ['ops', 'Small business operations'],
  ['book', 'Booking and appointments'], ['inv', 'Inventory and orders'], ['fin', 'Personal finance and budgeting'],
  ['content', 'Content creation'], ['comm', 'Community and membership'], ['health', 'Health and wellness'], ['local', 'Local services and marketplaces']
];

// [name, cat, user, problem, features, type, tech, accounts, level, hosting, limits]
const I = (name, cat, user, problem, features, type, tech, accounts, level, hosting, limits) => ({ name, cat, user, problem, features, type, tech, accounts, level, hosting, limits });
const FB = 'Firebase (Auth + Firestore)', GS = 'Google Sheets + Forms/Apps Script', ST = 'Static HTML/JS + localStorage';
const WEB = 'GitHub + Cloudflare Pages (o Vercel/Netlify)', WEBPLAY = 'Web first (Cloudflare Pages), then PWA packaged sa Google Play';

export const IDEAS = [
  // Education
  I('Quiz Reviewer for Classes', 'edu', 'Teachers at students (Grade 4 to college)', 'Paulit-ulit na paper quizzes; walang mabilis na practice sa phone.', ['Teacher creates quiz', 'Students answer via link', 'Auto-score', 'Results table para sa teacher'], 'PWA', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Data ng minors: kunin ang minimum (walang full name kung hindi kailangan), at kung ita-target ang bata sa Play Store, may Families Policy requirements.'),
  I('Class Attendance Tracker', 'edu', 'Teachers at tutorial centers', 'Attendance sa papel; mahirap mag-summary per month.', ['Class list', 'Tap present/absent/late', 'Monthly summary', 'Export to Sheets'], 'PWA', GS + ' o ' + FB, ['Google', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEB, 'Personal data ng students; Restricted sharing. Offline sync ay dagdag complexity.'),
  I('Tutor Session Booking + Notes', 'edu', 'Freelance tutors at their parents', 'Schedule at bayad nasa chat; nakakalimutan ang progress ng student.', ['Booking slots', 'Session notes per student', 'Payment status (manual)', 'Parent view link'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Kailangan ng login at permissions (parent sees own child only). Walang online payment sa MVP.'),
  // Productivity
  I('Team Task Board (Kanban)', 'prod', 'Small teams (3 to 10 tao)', 'Tasks nawawala sa group chat.', ['Boards at columns', 'Assign at due date', 'Comments', 'Login per member'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Vercel/Cloudflare'], 'Intermediate', WEB, 'Maraming existing free tools (Trello, Google Tasks); dapat may malinaw na niche reason para gumawa ng bago.'),
  I('Personal Habit Tracker', 'prod', 'Students at freelancers', 'Gustong mag-build ng habits pero walang simpleng tracker.', ['Daily checklist', 'Streaks', 'Reminders (browser)', 'Offline'], 'PWA', ST, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Data nasa isang device lang (localStorage); mawawala kung na-clear ang browser. Notifications limitado sa ilang browsers.'),
  I('Meeting Notes + Action Items', 'prod', 'VAs at small business owners', 'Nakakalimutan ang napag-usapan at sino ang gagawa.', ['Notes per meeting', 'Action items with owner', 'Weekly summary', 'Share link'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Kung gagamit ng AI summary, may API cost at privacy concerns (huwag ipadala ang sensitive data).'),
  // Small business operations
  I('Utang (Credit) List for Sari-sari Stores', 'ops', 'Sari-sari store owners', 'Listahan ng utang sa notebook; nawawala o nagkakamali.', ['Customer list', 'Add utang/bayad', 'Balance per customer', 'Offline'], 'PWA', ST + ' (MVP), later ' + FB, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Pera ang data: kailangan ng backup. localStorage lang = risk kapag nasira ang phone.'),
  I('Daily Sales Logger', 'ops', 'Food stalls at small shops', 'Walang malinaw na daily sales; hirap malaman ang kita.', ['Quick sale entry', 'Daily/weekly totals', 'Expenses', 'Simple chart'], 'PWA', GS, ['Google', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEB, 'Hindi ito accounting o tax software. Huwag mag-claim ng BIR compliance.'),
  I('Staff Shift Scheduler', 'ops', 'Small restaurants at shops na may 5 to 20 staff', 'Schedule sa group chat; nagkakagulo sa swaps.', ['Weekly schedule', 'Staff view own shifts', 'Swap requests', 'Owner approval'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Kailangan ng roles at permissions. Push notifications ay dagdag setup.'),
  // Booking
  I('Salon/Barbershop Booking (Pila)', 'book', 'Salons, barbershops, nail spas', 'Booking sa Messenger; double booking at no-shows.', ['Services at prices', 'Date/time slots', 'Owner dashboard', 'Status updates'], 'PWA', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Ito ang sample app ng Module 4. SMS reminders ay may bayad (third-party SMS provider).'),
  I('Clinic Appointment Requests', 'book', 'Small dental/medical clinics', 'Phone at chat lang ang booking; walang record.', ['Request slot', 'Clinic confirms', 'Patient info (minimum)', 'Calendar view'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Health info = sensitive personal information sa Data Privacy Act. Kunin lang ang minimum, strong security, at huwag mag-store ng medical records sa MVP.'),
  I('Venue/Court Reservation', 'book', 'Basketball courts, function rooms, resorts', 'Reservations sa notebook; conflicts at walang downpayment tracking.', ['Calendar availability', 'Reservation form', 'Downpayment status (manual GCash ref)', 'Admin approval'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Online payments need a payment provider (fees, business verification). MVP: manual reference number lang.'),
  // Inventory and orders
  I('Small Shop Inventory', 'inv', 'Online sellers at small shops', 'Hindi alam kung ilan pa ang stock; overselling.', ['Products at stock', 'Stock in/out', 'Low stock alert', 'Export'], 'PWA', FB + ' o ' + GS, ['Google', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Kung maraming staff ang sabay nag-a-update, kailangan ng real database (hindi Sheets).'),
  I('Pre-order Form + Order Tracker', 'inv', 'Home bakers at food sellers', 'Orders sa comments at chat; may nakakalimutan.', ['Order form with date', 'Order list with status', 'Daily prep summary', 'Customer lookup by phone'], 'Web app', GS, ['Google', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEB, 'Personal data ng customers sa Sheet: Restricted sharing. Walang online payment sa MVP.'),
  I('Supplier Purchase Orders', 'inv', 'Restaurants at mini-groceries', 'Orders sa supplier via text; walang record ng presyo.', ['Supplier list', 'Create PO', 'Price history', 'Received status'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Business data: kailangan ng login at backups.'),
  // Personal finance
  I('Sahod Budget Planner', 'fin', 'Young professionals at freelancers', 'Ubos ang sahod bago ang next payday.', ['Income per payday', 'Budget categories', 'Expense entry', 'Remaining per category'], 'PWA', ST, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Hindi financial advice. Kung may sync o login, ang financial data ay sensitive: mahigpit na security.'),
  I('Paluwagan Tracker', 'fin', 'Groups na may paluwagan', 'Gulo sa kung sino na ang nakatanggap at sino ang hindi pa nagbabayad.', ['Members at schedule', 'Payment checklist per round', 'Who receives next', 'Group view link'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Tracker lang ito, hindi hawak ang pera. Huwag mag-handle ng pondo ng ibang tao (regulated). Linawin sa app.'),
  I('Bills Reminder', 'fin', 'Households', 'Nakakalimutan ang due dates (kuryente, tubig, internet).', ['Bills list with due dates', 'Upcoming list', 'Mark as paid', 'Calendar export (.ics)'], 'PWA', ST, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Push reminders ay limitado sa web; calendar export ang pinaka-reliable na reminder.'),
  // Content creation
  I('Content Calendar for SMMs', 'content', 'Social media managers', 'Plans nasa iba-ibang docs; hirap i-share kay client.', ['Monthly calendar', 'Post drafts at status', 'Client review link', 'Captions library'], 'Web app', FB, ['Google', 'Firebase', 'Cloudinary', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Auto-posting sa Facebook/Instagram ay nangangailangan ng Meta API approval at review. MVP: planning lang.'),
  I('Caption + Hashtag Bank', 'content', 'Content creators', 'Paulit-ulit na sinusulat ang parehong captions.', ['Save captions by topic', 'Search', 'Copy button', 'Tags'], 'PWA', ST, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEB, 'Kung magdadagdag ng AI generation, may API cost at dapat nasa backend ang API key.'),
  I('Client Asset Request Portal', 'content', 'Designers at SMMs', 'Hinahabol ang client para sa logo, photos at info.', ['Checklist ng assets per client', 'Upload links (Cloudinary/Drive)', 'Status per item', 'Reminder message templates'], 'Web app', FB + ' + Cloudinary', ['Google', 'Firebase', 'Cloudinary', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Public upload = security risk. Gumamit ng signed uploads o naka-restrict na upload preset.'),
  // Community
  I('Membership Directory for Orgs', 'comm', 'Churches, alumni groups, clubs', 'Member list sa Excel; outdated contact info.', ['Member profiles', 'Self-update via login', 'Admin approval', 'Search'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEB, 'Personal data ng members: consent, privacy notice, at members-only access.'),
  I('Event RSVP + Check-in', 'comm', 'Event organizers at small communities', 'Manual na listahan ng attendees; mabagal ang check-in.', ['RSVP form', 'QR code per attendee', 'Check-in scanner (camera)', 'Attendance count'], 'PWA', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEBPLAY, 'Camera scanning sa web ay gumagana sa karamihan ng phones pero i-test sa iba-ibang devices.'),
  I('Homeowners Association Announcements', 'comm', 'HOAs at condo admins', 'Announcements nawawala sa group chats.', ['Announcements feed', 'Dues status per unit (manual)', 'Concern/report form', 'Admin posts'], 'PWA', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Intermediate', WEBPLAY, 'Push notifications sa web ay limitado; ang Android app packaging ay puwedeng makatulong pero kailangan ng Play Console.'),
  // Health and wellness
  I('Workout Log', 'health', 'Gym-goers at beginners', 'Hindi naaalala ang weights at reps last week.', ['Exercises', 'Sets/reps/weight log', 'Progress per exercise', 'Offline'], 'PWA', ST, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Huwag magbigay ng medical advice. Data nasa device lang sa MVP.'),
  I('Water + Sleep Tracker', 'health', 'Students at office workers', 'Gustong bantayan ang basic habits.', ['Daily water count', 'Sleep hours', 'Weekly chart', 'Simple goals'], 'PWA', ST, ['GitHub', 'Cloudflare Pages'], 'Beginner', WEBPLAY, 'Wellness tracker lang, hindi medical device. Iwasan ang health claims sa store listing.'),
  I('Wellness Coach Client Check-ins', 'health', 'Fitness at wellness coaches', 'Check-ins sa chat; hirap makita ang progress ng client.', ['Weekly check-in form', 'Client progress view', 'Coach notes', 'Login per client'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Advanced', WEB, 'Health-related personal data: sensitive. Strong permissions, consent, at walang diagnosis features.'),
  // Local services and marketplaces
  I('Barangay Services Directory', 'local', 'Residents ng isang barangay o subdivision', 'Hindi alam kung sino ang tubero, electrician o labandera sa malapit.', ['Directory by category', 'Contact buttons', 'Submit a listing (admin approval)', 'Search'], 'PWA', GS + ' o ' + FB, ['Google', 'GitHub', 'Cloudflare Pages'], 'Beginner', WEB, 'Kailangan ng consent ng listed providers at moderation. Hindi official government app.'),
  I('Pabili / Errand Requests', 'local', 'Small delivery or errand runners', 'Requests sa chat; mahirap i-track kung sino ang hawak.', ['Request form', 'Runner assignment', 'Status updates', 'Customer tracking link'], 'Web app', FB, ['Google', 'Firebase', 'GitHub', 'Cloudflare Pages'], 'Advanced', WEB, 'Live location tracking at payments ay advanced at may cost; may legal at safety considerations sa delivery services.'),
  I('Local Freelancer Marketplace (Mini)', 'local', 'Freelancers at clients sa isang city', 'Mahirap maghanap ng verified local freelancers.', ['Profiles', 'Service listings', 'Inquiry form', 'Admin verification'], 'Web app', FB + ' (o Supabase)', ['Google', 'Firebase', 'Cloudinary', 'GitHub', 'Cloudflare Pages'], 'Advanced', WEB, 'Marketplaces need moderation, trust and safety, at dispute handling. Huwag hawakan ang bayad sa MVP (no escrow).')
];

export const COMMUNITIES = [
  { name: 'Icreatechs', url: 'https://icreatechs.com', kind: 'Community platform para sa Filipino startups at tech builders',
    members: 'Filipino founders, indie builders at developers na may binubuong products.',
    learn: 'Paano mag-pitch ng project, launch tips (may launch checklist sa resources), at feedback mula sa ibang builders.',
    join: 'Buksan ang icreatechs.com at hanapin ang "Join the community." Nakalista sa site ang Discord server, Facebook group at app nila. Puwede ring mag-submit ng startup/project sa submit page.',
    intro: 'Sa builder profile o sa community channel: sino ka, ano ang app mo, at anong feedback ang hinahanap mo.',
    feedback: 'Gamitin ang showcase o pitch features ng site para ipakita ang app, at humingi ng specific na feedback.',
    testers: 'Ibang builders na nagte-test ng apps ng isa\'t isa. Mag-alok na i-test din ang app nila nang totoo.',
    rules: 'Sundin ang community rules na nasa site at channels. Walang spam, walang paulit-ulit na self-promo.' },
  { name: 'App Builders PH', url: 'https://appbuildersph.com', kind: 'Directory ng apps na gawa ng Filipino developers',
    members: 'Filipino developers at indie makers na nagli-list ng apps nila; users na naghahanap ng local apps.',
    learn: 'Makita kung anong klase ng apps ang ginagawa ng ibang Pinoy builders, paano nila ini-present, at mag-inspire para sa sariling app.',
    join: 'Buksan ang appbuildersph.com. Basahin ang Directory Guidelines at Terms sa site bago mag-submit ng app listing.',
    intro: 'Ang listing mo ang "introduction": malinaw na app name, description, at totoong screenshots.',
    feedback: 'Directory ito, hindi chat group. Gamitin ito para ma-discover ang app mo at para makita ang makers na puwede mong i-contact nang magalang.',
    testers: 'I-list ang app kapag may public link o Play Store listing na. Para sa closed testing, mas angkop ang community groups.',
    rules: 'Sundin ang Directory Guidelines (totoong apps, totoong info).' },
  { name: 'PWA Pilipinas', url: 'https://pwapilipinas.org', kind: 'Community para sa Progressive Web App enthusiasts, developers at designers sa Pilipinas',
    members: 'Web developers, designers at students na interesado sa PWAs at modern web.',
    learn: 'PWA best practices (manifest, service workers, offline), events at roadshows, at mga talk mula sa community.',
    join: 'Sundan ang socials na nakalista sa pwapilipinas.org (Facebook, LinkedIn, YouTube, GitHub, at iba pa) at abangan ang events. Contact: hi@pwapilipinas.org.',
    intro: 'Sa Facebook page/group o events: maikling intro at ang PWA na binubuo mo.',
    feedback: 'Pinakamaganda sa events o kapag may open call for feedback; ipakita ang Lighthouse results at humingi ng specific na tips.',
    testers: 'Web devs na makakapag-test ng PWA install at offline behavior.',
    rules: 'Sundin ang community at event code of conduct.' },
  { name: 'Philippine Android Developers Community', url: 'https://www.meetup.com/philippine-android-developers-community/', kind: 'Community ng Android developers sa Pilipinas (Meetup group)',
    members: 'Android developers (Kotlin/Java), students at tech professionals.',
    learn: 'Android development, Play Store publishing experiences, at meetups.',
    join: 'Buksan ang Meetup page at i-click ang Join. Tingnan muna kung may recent events para malaman kung active pa ito.',
    intro: 'Sa Meetup group discussions o sa events: sino ka at ano ang app mo.',
    feedback: 'Sa meetups o discussion threads; magdala ng specific na tanong (example: AAB signing, target API).',
    testers: 'Android devs na may iba-ibang devices; mag-alok din ng tulong sa kanila.',
    rules: 'Sundin ang Meetup at group rules. Walang spam sa members.' },
  { name: 'FlutterFlow Developers Group Manila', url: 'https://www.meetup.com/ffdg-manila/', kind: 'Official-style FlutterFlow Developer Group (FFDG) chapter sa Manila',
    members: 'FlutterFlow at Flutter builders, low-code developers, students.',
    learn: 'Pag-build ng cross-platform apps gamit ang FlutterFlow, hackathons at workshops.',
    join: 'Buksan ang Meetup page at i-click ang Join. Abangan ang events at hackathons.',
    intro: 'Sa events o group: intro + anong app ang binubuo mo sa FlutterFlow o Flutter.',
    feedback: 'Sa workshops at hackathons; ipakita ang app at magtanong ng specific.',
    testers: 'Mga builders na sanay mag-test ng mobile apps sa Android at iOS.',
    rules: 'Sundin ang event at Meetup rules.' },
  { name: 'GDG Manila (Google Developer Groups)', url: 'https://gdg.community.dev/gdg-manila', kind: 'Google Developer Group chapter (may iba pang GDG chapters sa PH)',
    members: 'Developers na gumagamit ng Google technologies: Android, Firebase, Flutter, Web, AI.',
    learn: 'DevFest, workshops at talks tungkol sa Android, Firebase at web.',
    join: 'Buksan ang chapter page at i-click ang Join. Hanapin din ang GDG chapter na malapit sa\'yo sa gdg.community.dev.',
    intro: 'Sa events: maikling intro at ang ginagawa mo.',
    feedback: 'Networking sa events; magtanong sa speakers at members.',
    testers: 'Developers na may iba-ibang devices; mag-volunteer din bilang tester nila.',
    rules: 'Google Developer Groups Community Guidelines at event code of conduct.' },
  { name: 'Flutter Philippines', url: 'https://flutter.ph', kind: 'Community ng Flutter developers sa Pilipinas',
    members: 'Flutter developers at learners.',
    learn: 'Flutter at cross-platform mobile development, events.',
    join: 'Buksan ang flutter.ph at sundan ang links ng community nila.',
    intro: 'Sa community channels: intro + app mo.',
    feedback: 'Specific technical questions at app demos.',
    testers: 'Mobile devs na makakapag-test sa Android at iOS.',
    rules: 'Sundin ang community rules.' },
  { name: 'Google Play Console Help Community (official)', url: 'https://support.google.com/googleplay/android-developer/community', kind: 'Official na support forum ng Google Play Console',
    members: 'Developers sa buong mundo, Product Experts at Google staff.',
    learn: 'Sagot sa Play Console issues: verification, testing requirement, rejections, policy questions.',
    join: 'Mag-sign in gamit ang Google Account at i-click ang "Ask a question" o mag-search muna ng existing threads.',
    intro: 'Hindi kailangan ng intro. Diretso sa malinaw na tanong na may detalye (walang personal o account secrets).',
    feedback: 'Para sa Play Console at policy problems, hindi para sa app feedback.',
    testers: 'Hindi lugar para mag-recruit ng testers.',
    rules: 'Google community guidelines; huwag mag-post ng personal info, keys o account IDs na sensitive.' }
];

export const COMMUNITY_TEMPLATES = [
  { t: 'Sample introduction post', p: `Hi everyone! 👋 Ako si [Name], [VA/SMM/student] from [city].
Nag-aaral akong mag-build ng apps gamit ang AI at nagsimula ako sa [App name], isang [one-line description] para sa [target users].
Natututo pa ako sa [hal. Firebase security rules / PWA / Play Store publishing].
Kung may kailangan kayong tester para sa Android o web app, happy to help. 😊
Salamat sa pag-welcome!` },
  { t: 'Sample beta tester recruitment message', p: `Hi [community name]! 🙏 Naghahanap ako ng 15 Android users na puwedeng mag-test ng [App name] nang 14 days (closed test sa Google Play).

Ano ang app: [one-line description]
Ano ang gagawin mo: i-install via Play Store link, gamitin ang app 2 to 3 beses a week (5 minutes), at sumagot sa maikling feedback form.
Ano ang kapalit: buong credit sa "Thank you testers" page, at ite-test ko rin nang totoo ang app mo kung kailangan mo. 💜

Hindi ako naghahanap ng opt-in lang. Gusto ko ng totoong feedback para gumanda ang app.
Kung game ka, i-comment ang "Interested" o i-DM ako ng Gmail na gamit mo sa Play Store.
(Kung bawal ang ganitong post dito, paki-sabihan ako at buburahin ko. Salamat!)` },
  { t: 'How to request feedback (template)', p: `Hi! Puwede po bang humingi ng feedback sa [App name]? 🙂
Link: [link]
Specific na tanong: [hal. "Nakakalito ba ang booking flow sa unang subok?"]
Device ko: [phone/browser]. 3 minutes lang po ito.
Salamat, at kung may app kayo na kailangan ng tester, sabihan n'yo lang ako!` }
];

const ck = items => '<ul class="ck">' + items.map(x => `<li>${x}</li>`).join('') + '</ul>';
export const DOCS = {
  'planning-worksheet': { t: 'App Planning Worksheet', html: `
<p>I-fill out bago mag-build. Tapos gamitin ang Master AI Prompt (Module 3, Lesson 3) para gawing App Requirements Document.</p>
<h2>1. Idea</h2><div class="box">App name:<br><br>One-line purpose:<br><br></div>
<h2>2. Target users</h2><div class="box">"Mga ______ sa ______ na ______ at nahihirapan sa ______."<br><br>Roles (customer, staff, admin):<br><br></div>
<h2>3. Problem at validation</h2><div class="box">Problem statement:<br><br>Ilang tao ang na-interview: ____ &nbsp; Current workaround nila:<br><br>Desisyon: ☐ Ituloy ☐ Baguhin ☐ Itigil</div>
<h2>4. Features (MoSCoW)</h2><table><tr><th>Must</th><th>Should</th><th>Could</th><th>Won't (for now)</th></tr><tr><td><br><br><br></td><td></td><td></td><td></td></tr></table>
<h2>5. User journey</h2><div class="box">1. ______ → 2. ______ → 3. ______ → 4. ______ → 5. ______</div>
<h2>6. Screens</h2><table><tr><th>Screen</th><th>Purpose</th><th>Fields</th><th>Buttons → saan pupunta</th></tr><tr><td><br><br></td><td></td><td></td><td></td></tr><tr><td><br><br></td><td></td><td></td><td></td></tr><tr><td><br><br></td><td></td><td></td><td></td></tr></table>
<h2>7. Data</h2><div class="box">Storage: ☐ Wala ☐ localStorage ☐ Google Sheets ☐ Firebase ☐ Supabase<br>Things at fields (example: Booking: name, phone, date...):<br><br><br></div>
<h2>8. Login at permissions</h2><div class="box">Login type: ☐ Wala ☐ Google ☐ Email/password<br>Sino ang puwedeng magbasa/magsulat ng ano:<br><br></div>
<h2>9. Integrations/APIs</h2><div class="box"><br></div>
<h2>10. Platform at hosting</h2><div class="box">☐ Web app ☐ PWA ☐ Google Play later &nbsp; Host: ☐ Cloudflare Pages ☐ Vercel ☐ Netlify</div>
<h2>11. Costs at risks</h2><div class="box">May bayad na service ba? ______ &nbsp; Personal/sensitive data? ______</div>
<h2>12. Acceptance criteria (Tapos na kapag...)</h2><div class="box"><br><br><br></div>` },
  'testing-checklist': { t: 'App Testing Checklist', html: `
<p>Gawin bago bawat release. I-check lang kapag talagang na-test mo.</p>
<h2>Functional</h2>${ck(['Bawat Must-have feature ay pasado sa acceptance criteria.', 'Na-test ang lumang features pagkatapos ng huling change (regression).', 'Tama ang data na naka-save (na-check sa database/Sheet).'])}
<h2>Mobile at screen sizes</h2>${ck(['360px (maliit na Android)', '390 to 430px (karaniwang phone)', '768px (tablet)', '1280px+ (laptop)', 'Totoong Android phone (Chrome)', 'iPhone/Safari kung kaya', 'Hindi natatakpan ng keyboard ang inputs', 'Buttons at least 44px tall'])}
<h2>Forms at login</h2>${ck(['Blank submit → malinaw na error', 'Maling format (phone, email) → error', 'Sobrang habang text at special characters', 'Double-tap ng submit → isang entry lang', 'Login, logout, login ulit', 'Ibang account → hindi nakikita ang data ng iba', 'Naka-logout → protected pages naka-lock'])}
<h2>Errors at network</h2>${ck(['Walang internet → friendly message', 'Slow 4G → may loading state', 'Server/permission error → friendly message, walang raw code'])}
<h2>Performance</h2>${ck(['Lighthouse (Mobile) na-run at na-review', 'Images optimized (Cloudinary f_auto,q_auto, tamang size)', 'Unang screen naglo-load nang mabilis sa mobile data'])}
<h2>Accessibility</h2>${ck(['May label ang bawat input', 'Sapat ang contrast ng text', 'Nagagamit gamit ang keyboard (Tab)', 'May alt text ang images', 'Hindi kulay lang ang nagpapakita ng status'])}
<h2>Security at privacy</h2>${ck(['Walang secret keys sa frontend o repo', 'Production security rules (hindi test mode)', 'Privacy notice/policy ay tugma sa data na kinukuha', 'May backup ng data at code'])}
<h2>Feedback at bugs</h2>${ck(['May feedback form', 'Bugs naka-log na may severity', 'Critical at High bugs naayos bago release'])}` },
  'play-checklist': { t: 'Google Play Publishing Checklist', html: `
<p>Base sa official Play Console Help (checked Dec 2026). Nagbabago ang requirements: i-verify ang bawat item sa links sa Pahina Pro Module 8. Walang guaranteed approval.</p>
<h2>A. Account</h2>${ck(['18+ at may Google Account na naka-2-Step Verification', 'Napili ang Personal o Organization account (Organization: business docs, D-U-N-S kung hinihingi)', 'Bayad ang US$25 one-time fee (card sa sariling pangalan, hindi prepaid)', 'Identity verification approved', 'Contact (email/phone) verified', 'Device verification gamit ang Play Console app (personal accounts)'])}
<h2>B. App build</h2>${ck(['Final package name (hindi na mababago)', 'Version code tumataas bawat upload', 'Signed AAB', 'Upload keystore + passwords naka-backup (hindi sa public repo)', 'Play App Signing enabled', 'Pasado sa current target API level requirement', 'assetlinks.json live (kung TWA)', 'Gumagana sa totoong Android phone'])}
<h2>C. Store listing</h2>${ck(['App name (≤30 chars)', 'Short description (≤80 chars)', 'Full description (≤4,000 chars), walang misleading claims', 'App icon 512×512 PNG', 'Feature graphic 1024×500', 'At least 2 phone screenshots (totoong screens)', 'Category at contact details'])}
<h2>D. App content (Policy and programs)</h2>${ck(['Privacy policy URL (public, tugma sa app)', 'App access: test credentials kung may login', 'Ads declaration', 'Content rating questionnaire', 'Target audience and content', 'Data safety form (kasama ang third-party SDKs), tugma sa privacy policy', 'Sensitive permissions: tinanggal ang hindi kailangan, declared ang kailangan', 'Iba pang declarations na hinihingi para sa app mo'])}
<h2>E. Testing</h2>${ck(['Internal testing release na-install mula sa Play', 'Closed testing track at tester group (Google Group o email list)', 'Personal account na ginawa after Nov 13, 2023: at least 12 testers, opted-in nang tuloy-tuloy nang at least 14 days', 'Tester tracker (opt-in dates)', 'Feedback na-collect at naka-document', 'Updates na-release base sa feedback', 'Walang biniling testers o fake opt-ins'])}
<h2>F. Production</h2>${ck(['Apply for production: closed test, app info, production readiness (honest, specific)', 'Production release na may tested build', 'Countries/regions napili', 'Send for review', 'Plan kung ma-reject: basahin ang policy, ayusin, resubmit o appeal'])}
<h2>G. After launch</h2>${ck(['I-monitor ang Android vitals, crashes at reviews', 'Sumagot sa reviews nang magalang', 'I-update ang Data safety kapag may bagong data o SDK', 'Bantayan ang Policy updates at target API deadlines'])}` }
};

// ---------- Sample app "Pila" (booking PWA, localStorage version) ----------
const PILA_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pila • Glow Studio</title>
<meta name="theme-color" content="#7c3aed">
<link rel="manifest" href="manifest.webmanifest">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top"><a href="#home" class="brand">Glow Studio</a><span class="sub">Book in 30 seconds</span></header>
<main id="app" aria-live="polite"></main>
<nav class="tabs" aria-label="Main">
  <a href="#home" data-tab="home">Services</a>
  <a href="#mine" data-tab="mine">My bookings</a>
  <a href="#owner" data-tab="owner">Owner</a>
</nav>
<script src="app.js"></script>
<script>if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');</script>
</body>
</html>
`;
const PILA_CSS = `/* Pila sample app: mobile-first */
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1a1626;background:#f7f5fc;padding-bottom:76px}
.top{background:#7c3aed;color:#fff;padding:14px 18px}.brand{color:#fff;font-weight:800;font-size:20px;text-decoration:none}.sub{display:block;opacity:.85;font-size:14px}
main{max-width:640px;margin:0 auto;padding:16px}
.card{background:#fff;border:1px solid #e6e0f5;border-radius:14px;padding:14px 16px;margin:10px 0}
.row{display:flex;justify-content:space-between;align-items:center;gap:10px}
.btn{display:inline-block;min-height:44px;padding:10px 18px;border:0;border-radius:12px;background:#7c3aed;color:#fff;font-weight:700;font-size:16px;cursor:pointer;text-decoration:none}
.btn.ghost{background:#efe9fd;color:#5b21b6}.btn:disabled{opacity:.5}
label{display:block;font-weight:600;margin:12px 0 4px}input,select,textarea{width:100%;min-height:44px;padding:10px;border:1px solid #cfc6e6;border-radius:10px;font:inherit;background:#fff}
:focus-visible{outline:3px solid #a78bfa;outline-offset:2px}
.err{color:#b91c1c;font-size:14px;min-height:20px}
.slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;margin-top:6px}
.slots button{min-height:44px;border:1px solid #cfc6e6;border-radius:10px;background:#fff;font:inherit}
.slots button.on{background:#7c3aed;color:#fff;border-color:#7c3aed}.slots button:disabled{opacity:.35;text-decoration:line-through}
.tabs{position:fixed;left:0;right:0;bottom:0;display:flex;background:#fff;border-top:1px solid #e6e0f5}
.tabs a{flex:1;text-align:center;padding:14px 4px;color:#5b5670;text-decoration:none;font-weight:600}.tabs a.on{color:#7c3aed;box-shadow:inset 0 3px 0 #7c3aed}
.tag{font-size:12px;font-weight:700;padding:2px 8px;border-radius:99px;background:#efe9fd;color:#5b21b6}
.muted{color:#6b6580;font-size:14px}
`;
const PILA_JS = `// Pila sample app (Pahina Pro, Module 4). Version 1: data in localStorage (this phone only).
// Module 4 Lesson 4 moves this to Firebase so the owner sees bookings from every customer.
const SERVICES = [
  { id: 'cut', name: 'Haircut', price: 250, minutes: 30 },
  { id: 'color', name: 'Hair color', price: 1200, minutes: 120 },
  { id: 'spa', name: 'Hair spa', price: 450, minutes: 60 }
];
const KEY = 'pila_bookings';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const peso = n => '₱' + Number(n).toLocaleString('en-PH');
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
const save = list => localStorage.setItem(KEY, JSON.stringify(list));
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); };
const SLOTS = []; for (let m = 9 * 60; m <= 17 * 60; m += 30) SLOTS.push(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));
const taken = (date) => load().filter(b => b.date === date && b.status !== 'Cancelled').map(b => b.time);

function home() {
  return '<h1>Services</h1>' + SERVICES.map(s => \`<div class="card row"><div><b>\${esc(s.name)}</b><div class="muted">\${peso(s.price)} • \${s.minutes} min</div></div><a class="btn" href="#book/\${s.id}">Book</a></div>\`).join('');
}

function book(id) {
  const s = SERVICES.find(x => x.id === id) || SERVICES[0];
  return \`<h1>Book: \${esc(s.name)}</h1><p class="muted">\${peso(s.price)} • \${s.minutes} min</p>
  <form id="f" novalidate>
    <label for="date">Date</label><input type="date" id="date" min="\${tomorrow()}" value="\${tomorrow()}" required><div class="err" id="e-date"></div>
    <label>Time</label><div class="slots" id="slots"></div><div class="err" id="e-time"></div>
    <label for="name">Name</label><input id="name" maxlength="60" autocomplete="name" required><div class="err" id="e-name"></div>
    <label for="phone">Mobile number</label><input id="phone" inputmode="numeric" placeholder="09XXXXXXXXX" maxlength="11" required><div class="err" id="e-phone"></div>
    <label for="notes">Notes (optional)</label><textarea id="notes" rows="2" maxlength="200"></textarea>
    <p><button class="btn" id="go" type="submit">Confirm booking</button></p>
  </form>\`;
}

function drawSlots(sel) {
  const date = $('#date').value, t = taken(date);
  $('#slots').innerHTML = SLOTS.map(x => \`<button type="button" data-t="\${x}" class="\${x === sel ? 'on' : ''}" \${t.includes(x) ? 'disabled aria-disabled="true"' : ''}>\${x}</button>\`).join('');
}

function bindBook(id) {
  let time = '';
  drawSlots();
  $('#date').addEventListener('change', () => { time = ''; drawSlots(); });
  $('#slots').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || b.disabled) return; time = b.dataset.t; drawSlots(time); });
  $('#f').addEventListener('submit', e => {
    e.preventDefault();
    const v = { date: $('#date').value, name: $('#name').value.trim(), phone: $('#phone').value.trim(), notes: $('#notes').value.trim() };
    const errs = {
      date: !v.date || v.date < tomorrow() ? 'Pumili ng date simula bukas.' : '',
      time: !time ? 'Pumili ng oras.' : taken(v.date).includes(time) ? 'May naka-book na sa oras na ito.' : '',
      name: v.name.length < 2 ? 'Ilagay ang pangalan mo.' : '',
      phone: !/^09\\d{9}$/.test(v.phone) ? 'Format: 09XXXXXXXXX (11 digits).' : ''
    };
    for (const k in errs) $('#e-' + k).textContent = errs[k];
    if (Object.values(errs).some(Boolean)) return;
    $('#go').disabled = true;
    const s = SERVICES.find(x => x.id === id) || SERVICES[0];
    const b = { id: Date.now().toString(36), service: s.name, date: v.date, time, name: v.name, phone: v.phone, notes: v.notes, status: 'New', createdAt: new Date().toISOString() };
    save([b, ...load()]);
    localStorage.setItem('pila_mine', JSON.stringify([b.id, ...JSON.parse(localStorage.getItem('pila_mine') || '[]')]));
    location.hash = 'done/' + b.id;
  });
}

function done(id) {
  const b = load().find(x => x.id === id);
  if (!b) return home();
  return \`<h1>Booked! 🎉</h1><div class="card"><b>\${esc(b.service)}</b><div>\${esc(b.date)} • \${esc(b.time)}</div><div class="muted">\${esc(b.name)} • \${esc(b.phone)}</div></div><a class="btn ghost" href="#home">Book another</a>\`;
}

function mine() {
  const ids = JSON.parse(localStorage.getItem('pila_mine') || '[]');
  const list = load().filter(b => ids.includes(b.id));
  return '<h1>My bookings</h1>' + (list.length ? list.map(b => \`<div class="card row"><div><b>\${esc(b.service)}</b><div class="muted">\${esc(b.date)} • \${esc(b.time)}</div></div><span class="tag">\${esc(b.status)}</span></div>\`).join('') : '<p class="muted">Wala ka pang booking.</p>');
}

function owner() {
  // NOTE: no login yet. Module 4 Lesson 4 + Module 5 Lesson 2 add Google sign-in and security rules.
  const list = load();
  return '<h1>Owner</h1><p class="muted">Sample lang: walang login pa sa version na ito.</p>' + (list.length ? list.map(b => \`<div class="card"><div class="row"><b>\${esc(b.date)} \${esc(b.time)}</b><select data-id="\${b.id}" aria-label="Status">\${['New', 'Confirmed', 'Done', 'Cancelled'].map(s => \`<option \${s === b.status ? 'selected' : ''}>\${s}</option>\`).join('')}</select></div><div>\${esc(b.service)} • \${esc(b.name)} • \${esc(b.phone)}</div>\${b.notes ? \`<div class="muted">\${esc(b.notes)}</div>\` : ''}</div>\`).join('') : '<p class="muted">Wala pang bookings.</p>');
}

function route() {
  const [v, arg] = location.hash.slice(1).split('/');
  const view = { book: () => book(arg), done: () => done(arg), mine, owner }[v] || home;
  $('#app').innerHTML = view();
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === (v || 'home') || (a.dataset.tab === 'home' && (v === 'book' || v === 'done'))));
  if (v === 'book') bindBook(arg);
  window.scrollTo(0, 0);
}
// Owner status changes (one listener for the whole app)
$('#app').addEventListener('change', e => { const s = e.target.closest('select[data-id]'); if (!s) return; save(load().map(b => b.id === s.dataset.id ? { ...b, status: s.value } : b)); });
addEventListener('hashchange', route);
route();
`;
const PILA_RULES = `rules_version = '2';
// Pila Firestore Security Rules (Pahina Pro Module 4 Lesson 4 + Module 5 Lesson 2).
// Replace OWNER_EMAIL_HERE with the owner's Google email. Publish in Firestore > Rules.
service cloud.firestore {
  match /databases/{database}/documents {
    function isOwner() {
      return request.auth != null
        && request.auth.token.email == "OWNER_EMAIL_HERE"
        && request.auth.token.email_verified == true;
    }
    function validBooking(d) {
      return d.keys().hasAll(['uid', 'service', 'date', 'time', 'name', 'phone', 'status', 'createdAt'])
        && d.name is string && d.name.size() >= 2 && d.name.size() <= 60
        && d.phone is string && d.phone.matches('^09[0-9]{9}$')
        && d.service is string && d.date is string && d.time is string
        && (!('notes' in d) || (d.notes is string && d.notes.size() <= 200));
    }
    match /bookings/{id} {
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.status == "New"
        && validBooking(request.resource.data);
      allow read: if request.auth != null && (resource.data.uid == request.auth.uid || isOwner());
      allow update: if isOwner()
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status'])
        && request.resource.data.status in ['New', 'Confirmed', 'Done', 'Cancelled'];
      allow delete: if false;
    }
  }
}
`;
const PILA_MANIFEST = JSON.stringify({
  name: 'Pila • Glow Studio', short_name: 'Pila', start_url: '.', scope: '.', display: 'standalone',
  background_color: '#ffffff', theme_color: '#7c3aed',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
  ]
}, null, 2) + '\n';
const PILA_SW = `// Pila service worker: caches the app shell so it opens offline.
// Change CACHE every time you deploy a new version.
const CACHE = 'pila-v1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // never cache Firebase or other APIs
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).catch(() => caches.match('index.html'))));
});
`;
export const FILES = {
  'pila-index.html': { type: 'text/html', label: 'index.html', body: PILA_HTML },
  'pila-style.css': { type: 'text/css', label: 'style.css', body: PILA_CSS },
  'pila-app.js': { type: 'text/javascript', label: 'app.js', body: PILA_JS },
  'pila-manifest.webmanifest': { type: 'application/manifest+json', label: 'manifest.webmanifest (lagyan ng icon-192.png at icon-512.png)', body: PILA_MANIFEST },
  'pila-sw.js': { type: 'text/javascript', label: 'sw.js', body: PILA_SW },
  'pila-firestore.rules': { type: 'text/plain', label: 'Firestore security rules', body: PILA_RULES }
};
