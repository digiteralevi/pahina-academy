// Course content. To add a lesson: add it to a module's `lessons` with live:true and a `body`.
// Lessons with live:false show as "Coming soon". Quiz is optional per lesson.
window.COURSE = {
  title: 'Website & Funnel Strategist',
  short: 'Website & Funnel Strategist (Core)',
  batch: 'Batch 1 • Dec 2026',
  modules: [
    {
      n: 1, t: 'Mindset ng Strategist', when: 'Week 1',
      d: 'Palitan ang panic, sisi at reklamo ng calm na "I got it!" reaction.',
      ch: 'Starting Mindset Check',
      lessons: [
        {
          id: 'm1l1', t: 'Bakit walang sales? Pag ikaw ang sinisisi ni client', min: 8, live: true,
          video: 'https://youtu.be/LlNdRQInu04',
          key: 'Ang posts mo ang nagdadala ng tao. Ang presyo, offer at bilis ng reply ang nagko-close ng sale.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Isa o dalawang buwan ka nang SMM ni client. Maganda ang posts, tumataas ang reach. Tapos isang araw:</p>
<blockquote>"Ang ganda ng posts mo pero wala namang benta. Sayang lang bayad ko."</blockquote>
<p>Masakit, kasi feeling mo ginawa mo naman lahat. Pero tingnan natin ang totoong daan ng isang sale. Tawag namin dito ang <b>sales chain</b>:</p>
<ol><li><b>Reach</b>: nakita ng tao ang post.</li><li><b>Interest</b>: nag-react, nag-comment, nag-click.</li><li><b>Inquiry</b>: nagtanong. ("HM po?" "Saan location?")</li><li><b>Reply</b>: may sumagot sa tanong, mabilis at malinaw.</li><li><b>Payment</b>: nag-order at nagbayad.</li></ol>
<p>Ang SMM, usually hawak ang <b>Reach, Interest at Inquiry</b>. Ang client, usually hawak ang <b>Reply at Payment</b>: presyo, offer, stocks, payment options, at kung gaano kabilis sumagot sa DMs.</p>

<h3><span>2</span>Why does it matter?</h3>
<p>Pag hindi mo alam kung saan naputol ang chain, dalawa lang ang mangyayari:</p>
<ul><li><b>Aakuin mo lahat.</b> Magso-sorry ka, magbibigay ng discount, at mukhang ikaw talaga ang problema. Madalas, ikaw pa rin ang mafa-fire.</li><li><b>Isisisi mo kay client.</b> "Hindi ko na po kasalanan 'yan." Tama ka man, talo ka pa rin kasi nawala ang tiwala.</li></ul>
<p>Ang strategist, hindi nagdedepensa at hindi naninisi. <b>Hinahanap niya kung saan naputol ang chain, gamit ang numbers.</b> Dito ka nagiging partner ni client, hindi lang "taga-post."</p>

<h3><span>3</span>How do you do it?</h3>
<ol><li><b>Huwag munang mag-defend.</b> Mag-reply ng kalmado at humingi ng oras: "Thank you po sa pag-share. I-check ko po kung saan tayo nawawalan ng orders. Babalikan ko po kayo bukas ng 3 PM."</li><li><b>Kunin ang numbers ng last 30 days.</b> Reach at engagement sa Meta Business Suite (Insights). Bilangin ang nagtanong ng price o location sa comments at Inbox. Tingnan kung ilan ang hindi nasagot within 1 day. Tanungin si client kung ilan ang orders.</li><li><b>Hanapin ang pinakamalaking bagsak.</b> Isulat ang 5 numbers nang magkakatabi. Kung saan pinakamalaki ang drop, doon ang problema.</li><li><b>Mag-propose ng 1 fix, at sabihin kung sino ang gagawa.</b> Isang fix lang muna, para malinaw kung umubra.</li><li><b>Magkasundo sa goal na kontrolado mo, in writing.</b> Halimbawa: "At least 60 inquiries sa price o order this month, may weekly report." Hindi "₱100,000 sales," kasi hindi mo hawak ang presyo at ang Inbox niya.</li></ol>

<h3><span>4</span>Real example</h3>
<p>Si Joy, SMM ng isang milk tea shop for 2 months, ₱6,000 a month. Nag-message ang owner:</p>
<blockquote>"Wala namang nagbabago sa sales. Parang sayang lang."</blockquote>
<p><b>Talo na reply (wag ganito):</b></p>
<blockquote class="bad">"Sorry po talaga, gagalingan ko pa po. Okay lang po kung bawasan n'yo muna ang bayad this month."</blockquote>
<p>Chineck ni Joy ang last 30 days: <b>18,400 reach, 312 comments at DMs, 140 ang nagtanong ng price o location, 61 sa kanila ang hindi nasagot within 1 day, 9 orders.</b> Kita mo kung saan bumagsak? Sa Reply.</p>
<p><b>Strategist reply (ganito):</b></p>
<blockquote class="good">"Thank you po sa pag-share, gusto ko rin pong tumaas ang sales. Chineck ko po ang numbers this month: 140 po ang nagtanong ng price o location, pero 61 ang hindi nasagot within a day. Dito po tayo nawawalan ng orders. Suggest ko po: gagawa ako ng saved replies na may price at order link, at pinned post na may menu. Try po natin for 2 weeks, tapos i-compare natin ang orders?"</blockquote>
<p>Walang sisi, may numbers, may next step. Note: "i-compare natin," hindi "guaranteed na tataas." Huwag mangako ng result na hindi mo hawak.</p>

<h3><span>5</span>Your turn</h3>`,
          actions: [
            'Isulat ang 5-step sales chain ng isang client mo (o ng practice business mo) at markahan kung alin ang hawak mo at alin ang hawak ni client.',
            'Kunin ang numbers ng last 30 days: reach, nagtanong, hindi nasagot within 1 day, at orders. Hanapin ang pinakamalaking bagsak.',
            'I-save sa Notes ng phone mo ang "Sales chain check" reply: thank you, numbers, saan bumagsak, 1 fix, at trial period.'
          ],
          quiz: {
            q: [
              { q: 'Isang buwan ka nang SMM. Nag-message si client: "Ang ganda ng posts pero walang sales." Ano ang best na first step?', o: ['Mag-sorry at mag-offer ng discount para hindi ka ma-fire.', 'Sabihing hindi mo na kasalanan kasi siya ang hindi nagre-reply.', 'Mag-reply nang kalmado, humingi ng oras, at i-check ang numbers ng bawat step ng sales chain.', 'Mag-post agad ng 5 promo posts para may benta bukas.'], a: 2, w: ['Inako mo ang problemang baka hindi naman sa\'yo. Mukha ka pang may kasalanan.', 'Baka tama ka, pero naninisi ka nang walang numbers. Mawawala ang tiwala.', 'Yes! Kalmado, may oras na binigay, at hahanapin mo kung saan talaga naputol ang chain.', 'Hula lang \'yan. Kung ang problema ay sa Reply, hindi \'yan maaayos ng dagdag na posts.'] },
              { q: 'Alin dito ang usually hawak ni client, hindi ng SMM?', o: ['Consistency ng posting schedule.', 'Call to action sa caption.', 'Presyo, offer at bilis ng pag-reply sa inquiries.', 'Design ng graphics.'], a: 2, w: ['Sa\'yo \'yan bilang SMM.', 'Sa\'yo rin \'yan. Ikaw ang nagsusulat ng caption.', 'Yes! Ito ang Reply at Payment steps. Puwede kang mag-suggest, pero si client ang may final say.', 'Sa\'yo \'yan, o sa designer mo.'] },
              { q: 'Last 30 days: 20,000 reach, 150 ang nagtanong ng price, 70 ang hindi nasagot within 1 day, 12 orders. Saan ang pinakamalaking problema?', o: ['Sa reach, kulang pa ang nakakakita.', 'Sa content, hindi interesting ang posts.', 'Sa Reply, halos kalahati ng nagtanong ay hindi nasagot agad.', 'Sa design ng logo.'], a: 2, w: ['20,000 reach at 150 inquiries, gumagana ang reach.', '150 ang nagtanong, so may interest. Hindi content ang pinakamahina.', 'Yes! 70 sa 150 ang naiwang walang sagot. Doon nawawala ang orders.', 'Walang numbers na nagtuturo diyan.'] },
              { q: 'Alin ang best na goal na isusulat ninyo ni client para sa next 30 days?', o: ['"₱100,000 sales next month."', '"Mag-viral ang page."', '"At least 60 inquiries sa price o order, may weekly report."', '"Mas maraming likes kaysa sa competitor."'], a: 2, w: ['Hindi mo hawak ang presyo, stocks at Inbox niya. Delikado mangako niyan.', 'Walang may kontrol diyan, at hindi \'yan sales.', 'Yes! Malinaw, nabibilang, at kontrolado mo. May weekly report pa para kita ang progress.', 'Vanity number \'yan, hindi siya laging nagiging benta.'] }
            ],
            written: { prompt: 'SMM ka ng isang online ukay shop. Sabi ni client: "Sayang lang bayad ko sa\'yo, konti pa rin ang benta." Last 30 days: 9,800 reach, 96 ang nag-comment ng "mine" o "HM," 40 ang hindi na-reply-an, 15 orders. Isulat ang reply mo kay client.', rubric: ['Kalmado, may thank you o acknowledgement, walang sisi.', 'May numbers mula sa sales chain.', 'Malinaw kung saan bumagsak (Reply).', 'May 1 specific na fix at trial period, walang guaranteed na result.'] }
          }
        },
        {
          id: 'm1l2', t: 'Panic Mode: pag may biglang problem', min: 7, live: true,
          key: 'Pag may biglang problem sa client, hindi yung problem ang sumisira ng trust. Yung reaction mo.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Ang panic ay automatic reaction ng body mo pag feeling mo may threat. Tawag dito ay stress response, or "fight-or-flight."</p>
<ul><li>Bibilis ang heartbeat mo.</li><li>Magiging tunnel vision ka. Problem lang ang nakikita mo, hindi yung solution.</li><li>Tatlo usually ang labas: <b>fight</b> (defensive na reply), <b>flight</b> (mag-o-offline), or <b>freeze</b> (nakatitig lang sa screen).</li></ul>
<p>Normal 'yan. Ang problem, hindi naman life-or-death ang website na down, pero ganun mag-react ang body mo.</p>

<h3><span>2</span>Why does it matter?</h3>
<p>Hindi nagbabayad si client para sa perfect na work. Nagbabayad siya para may <b>maaasahan</b> siya pag may sablay.</p>
<ul><li>Yung "Sorry po sorry po, hindi ko po alam" ang nagsasabi kay client na <i>walang may hawak</i>.</li><li>Yung walang reply for 3 hours, mas nakakatakot pa kaysa sa mismong problem.</li></ul>
<p>Kung ano ang nakita ng client sa'yo sa first 15 minutes ng problem, 'yun ang tatatak sa kanya.</p>

<h3><span>3</span>How do you do it?</h3>
<ol><li><b>Pause and breathe.</b> Slow inhale, mas mahabang exhale. 3 times. Huwag munang mag-reply.</li><li><b>I-name ang feeling.</b> "Kinakabahan ako kasi baka magalit siya."</li><li><b>3-Tanong Reset:</b> Ano ang totoong nangyari? Ano ang kontrolado ko? Ano ang next small step?</li></ol>
<p>Tapos i-send ang <b>"I got it!" message</b>: <b>Nakita ko</b> (alam mo na ang problem), <b>Ginagawa ko</b> (ano ang chine-check mo), <b>Babalikan kita</b> (specific na oras ng update).</p>
<p>Hindi mo kailangang alam na agad ang sagot para mag-reply. Kailangan mo lang ipakita na may may hawak.</p>

<h3><span>4</span>Real example</h3>
<p>11 PM, nag-message si client:</p>
<blockquote>"BAKIT DOWN ANG WEBSITE??? May ads kaming naka-run ngayon!!"</blockquote>
<p><b>Panic reply (wag ganito):</b></p>
<blockquote class="bad">"Hala sorry po!! Hindi ko po alam bakit, okay pa naman po kanina. Baka po sa hosting? Sorry po talaga."</blockquote>
<p><b>"I got it!" reply (ganito):</b></p>
<blockquote class="good">"Nakita ko na po. Chine-check ko na ngayon ang domain at hosting. Update ko po kayo within 15 minutes. Suggest ko rin po na i-pause muna ang ads para hindi masayang ang budget."</blockquote>
<p>After 12 minutes: expired pala ang domain. Nag-send ng renew steps, at naglagay ng renewal reminder para hindi na maulit. Walang drama, walang sisi, may next step.</p>

<h3><span>5</span>Your turn</h3>`,
          actions: [
            'Gumawa ng sarili mong "I got it!" template at i-save sa Notes ng phone mo.',
            'Isulat ang if-then plan mo: "Kapag naka-all caps si client, magbe-breathe muna ako 3 times bago mag-type."',
            'I-practice sa free ChatGPT o Claude: "Act as an angry client whose website is down. Message me in Taglish. Rate my reply using Nakita ko / Ginagawa ko / Babalikan kita."'
          ],
          quiz: {
            q: [
              { q: 'May 10 posts ka na naka-schedule para bukas. 8 PM ngayon, napansin mong mali ang price sa lahat ng graphics. Ano ang una mong gagawin?', o: ['I-message agad si client: "Sorry po, nagkamali po ako sa lahat ng posts, sobrang sorry po talaga."', 'I-unschedule muna lahat ng posts, ayusin ang graphics, tapos saka mag-message.', 'Hayaan na lang, baka hindi naman mapansin ng followers.', 'Sisihin si client kasi malabo yung brief niya.'], a: 1, w: ['Tama na mag-own up, pero sorry na walang plan, kakabahan lang si client.', 'Yes! Stop the damage muna, kaya mo gawin ngayon din. Tapos ayusin, tapos update na may solution na.', 'Flight mode \'yan, at mas malala pag nakita ng customers.', 'Kahit malabo ang brief, ang tanong ay "ano ang kaya kong ayusin ngayon?"'] },
              { q: 'Nag-message si client: "Hindi gumagana yung booking form! Ang dami nang customer na nagrereklamo!" Hindi mo pa alam kung bakit. Ano ang best reply?', o: ['"Hindi ko po alam bakit, okay naman po siya kahapon."', '(Hindi muna magre-reply hangga\'t hindi pa naaayos.)', '"Nakita ko na po. Tine-test ko na ngayon ang form at email settings. Update ko po kayo within 20 minutes."', '"Baka po sa phone ng customers n\'yo ang problem."'], a: 2, w: ['Honest, pero walang plan.', 'Yung silence ang pinakanakakatakot kay client.', 'Yes! "I got it!" message: Nakita ko, Ginagawa ko, Babalikan kita. Hindi mo kailangang alam agad ang sagot.', 'Naninisi ka na bago pa mag-check. Pag ikaw pala ang mali, sira ang trust.'] },
              { q: 'Nabasa mo ang galit na message ni client. Bumibilis ang heartbeat mo at gusto mo nang mag-type ng mahabang explanation. Ano ang tamang first step?', o: ['I-type na agad habang fresh pa, para mabilis ang reply.', 'Mag-breathe nang slow 3 times (mas mahaba ang exhale) at i-name ang feeling mo.', 'I-screenshot at i-send sa GC ng friends mo para may kakampi ka.', 'I-mute si client hanggang bukas.'], a: 1, w: ['Mabilis nga, pero defensive ang lalabas.', 'Yes! 1 to 2 minutes lang, pero ito ang pipigil sa kaba na siya ang mag-type ng reply mo.', 'Reklamo muna bago solution. Lesson 4 \'yan.', 'Flight mode, at lalo lang magagalit si client.'] },
              { q: 'Na-delete mo by accident ang Google Sheet ni client na may leads. Alin dito ang "totoong nangyari" (facts), hindi kwento ng isip mo?', o: ['"Tapos na ako. Ifa-fire na ako nito."', '"Lagi na lang akong palpak."', '"Na-delete ang sheet 10 minutes ago. Nasa Trash pa siya ng Google Drive at puwede pang i-restore."', '"Kasalanan ng Google, ang gulo ng interface."'], a: 2, w: ['Kwento ng takot \'yan: hinuhulaan mo ang future.', '"Lagi" na thinking. Hindi \'yan fact.', 'Yes! Facts lang: ano, kailan, ano ang puwedeng gawin. Nasa Trash pa ang file for 30 days.', 'Paninisi. Pag facts ang hawak mo, lumalabas agad ang solution.'] }
            ],
            written: { prompt: '9 AM, nag-message si client: "Bakit wala pang post ngayong araw? Sabi mo daily?" Nag-fail pala ang scheduled post kagabi. Isulat ang reply mo gamit ang Nakita ko / Ginagawa ko / Babalikan kita.', rubric: ['May "Nakita ko": inamin mong alam mo na ang problem, walang drama.', 'May "Ginagawa ko": specific na action.', 'May "Babalikan kita": may oras ng next update.', 'Isang "sorry po" lang, walang sisi.'] }
          }
        },
        {
          id: 'm1l3', t: 'Sino ang may kasalanan? Blame vs Ownership', min: 6, live: true,
          key: 'Hindi "sino ang may kasalanan" ang tanong. Ang tanong: "Ano ang part ko, at ano ang kaya kong ayusin ngayon?"',
          body: `
<h3><span>1</span>What is it?</h3>
<p><b>Blame</b> = pag may sablay, hanap agad ng sisisihin: si client, ang internet, ang app, si Canva.</p>
<p><b>Ownership</b> = tinitingnan mo kung ano ang part mo, kahit maliit, tapos inaayos mo 'yun.</p>
<p>Hindi ibig sabihin ng ownership na aakuin mo lahat. Ibig sabihin, ikaw ang unang kikilos.</p>

<h3><span>2</span>Why does it matter?</h3>
<ul><li>Pag naninisi ka, ang naririnig ni client: "Hindi ko 'to problema." Kahit tama ka pa.</li><li>Pag nag-own ka, ang naririnig niya: "May maaasahan ako dito."</li><li>Bonus: pag hinanap mo ang part mo, may matututunan ka. Pag puro sisi, wala.</li></ul>
<p>Ang clients na nagre-rehire at nagre-refer, 'yung mga VA na nag-o-own. Hindi 'yung laging may excuse.</p>

<h3><span>3</span>How do you do it?</h3>
<ol><li><b>Huminto bago mag-type ng excuse.</b> Pag ang first line mo ay "Kasi po...", burahin.</li><li><b>Hanapin ang part mo.</b> Tanong: "Ano ang puwede ko sanang ginawa para hindi nangyari 'to?" (Nag-double check? Nagtanong?)</li><li><b>I-send ang ownership message, 3 parts:</b><ul><li><b>Part ko:</b> isang line, walang drama.</li><li><b>Aayusin ko:</b> ano ang gagawin mo ngayon.</li><li><b>Para hindi maulit:</b> isang simpleng system.</li></ul></li></ol>

<h3><span>4</span>Real example</h3>
<p>Nag-post ka ng ad para sa client, pero mali ang link. Ang nagbigay ng maling link... si client mismo.</p>
<p><b>Blame reply (wag ganito):</b></p>
<blockquote class="bad">"Eh kayo po kasi ang nag-send ng link na 'yan, kinopya ko lang po."</blockquote>
<p>Technically tama. Pero ngayon nahihiya si client, at defensive na kayong dalawa.</p>
<p><b>Ownership reply (ganito):</b></p>
<blockquote class="good">"Napansin ko pong mali ang link sa ad, dapat na-test ko muna bago i-post. Napalitan ko na po, gumagana na. Starting today, kine-click ko na po lahat ng links bago mag-publish."</blockquote>
<p>Walang sinisi, pero hindi rin nag-OA ng sorry. At may bago kang system: test all links. Panalo.</p>

<h3><span>5</span>Your turn</h3>`,
          actions: [
            'Alalahanin ang huling sablay sa work mo. Isulat: ano ang part mo, kahit 10% lang.',
            'Isulat ang ownership message na sana ay na-send mo (Part ko / Aayusin ko / Para hindi maulit).',
            'Gumawa ng 1 "para hindi maulit" na habit para sa work mo (example: i-test ang lahat ng links bago mag-publish).'
          ],
          quiz: {
            q: [
              { q: 'Late ng 1 araw ang report mo kasi late din nag-send ng data si client. Nagtanong si client kung nasaan na ang report. Ano ang best reply?', o: ['"Kayo po kasi ang late nag-send ng data."', '"Sorry po! Ise-send ko na po ngayon by 2 PM. Next time po, ire-remind ko kayo 2 days before para sa data, para on time tayo pareho."', '(I-send na lang ang report nang walang message.)', '"Sorry po talaga, ang pangit ko pong VA."'], a: 1, w: ['Tama ka man, defensive ang dating at walang solution.', 'Yes! Inako ang part mo (hindi nag-remind), may oras, at may system para hindi maulit.', 'Parang may tinatago. Mas okay ang malinaw na update.', 'OA na sorry. Hindi nakakatulong kay client ang self-bash.'] },
              { q: 'Alin dito ang ownership mindset?', o: ['"Mabagal kasi ang internet namin."', '"Ano ang puwede ko sanang ginawa para hindi nangyari \'to?"', '"Hindi naman ako ang nag-set up nito."', '"Malas lang talaga."'], a: 1, w: ['Puwedeng totoo, pero excuse pa rin kung walang backup plan.', 'Yes! Hinahanap mo ang part mo, kaya may matututunan ka.', 'Hindi mo man setup, ikaw na ang may hawak ngayon.', 'Walang natututunan sa "malas lang."'] },
              { q: 'Ano ang 3 parts ng ownership message?', o: ['Sorry, sorry, sorry.', 'Part ko, Aayusin ko, Para hindi maulit.', 'Explanation, excuse, promise.', 'Sisi, solution, sorry.'], a: 1, w: ['Hindi nag-aayos ang sorry na walang plan.', 'Yes! Short, malinaw, at may system.', 'Mahabang explanation ay parang excuse pa rin.', 'Walang lugar ang sisi sa ownership.'] },
              { q: 'Nag-crash ang Canva habang nag-e-edit ka, at nawala ang 1 oras na work. Deadline mamayang 5 PM. Ano ang ownership na next step?', o: ['Mag-rant sa FB na pangit ang Canva.', 'I-check ang version history, ituloy ang work, at i-update si client kung kailangan ng konting extra time.', 'Sabihin kay client na hindi na aabot dahil sa Canva.', 'Hintayin na lang na bumalik ang file.'], a: 1, w: ['Reklamo muna bago solution. Lesson 4 \'yan.', 'Yes! Focus sa kaya mong gawin ngayon, at proactive ang update.', 'Sisi sa tool, at walang solution para kay client.', 'Freeze mode. May magagawa ka pa.'] }
            ],
            written: { prompt: 'Mali ang spelling ng name ng client sa newsletter na na-send mo sa 500 subscribers. Na-proofread naman sana ni client pero hindi niya napansin. Isulat ang ownership message mo kay client.', rubric: ['May "Part ko": inamin mo nang maikli, walang sisi kay client.', 'May "Aayusin ko": specific na gagawin (example: correction email).', 'May "Para hindi maulit": simpleng system.', 'Hindi OA ang sorry at hindi defensive.'] }
          }
        },
        { id: 'm1l4', t: 'Reklamo muna bago solution', min: 5 },
        { id: 'm1l5', t: 'Yung mga objection sa sarili mong isip', min: 6 },
        { id: 'm1l6', t: 'Pag nag-object si client', min: 6 },
        { id: 'm1l7', t: 'Ghosting, rejection at "seen"', min: 6 },
        { id: 'm1l8', t: 'Nagkamali ka sa client work', min: 6 },
        { id: 'm1l9', t: '"Hindi ko bet": feedback at revisions', min: 6 },
        { id: 'm1l10', t: '"Quick edit lang po": scope creep at boundaries', min: 6 },
        { id: 'm1l11', t: 'Money mindset: presyo, singil at late payment', min: 6 },
        { id: 'm1l12', t: 'Tech overwhelm: bagong tools at AI everyday', min: 5 },
        { id: 'm1l13', t: 'Employee mindset vs Business owner mindset', min: 6 },
        { id: 'm1l14', t: 'Comparison at burnout', min: 5 },
        { id: 'm1l15', t: 'Goals na talagang natutupad', min: 6 },
        { id: 'm1l16', t: 'Final situation assessment', min: 10 }
      ]
    },
    { n: 2, t: 'Hanap ng client sa Google Maps', when: 'Week 2', d: 'Paano maghanap ng local business na kailangan ng website, step by step.', ch: 'Pumili ng 1 prospect', pf: 'Prospect research sheet', lessons: [] },
    { n: 3, t: 'Client brief at website audit', when: 'Week 2', d: 'Ano ang itatanong, ano ang i-che-check, at paano isusulat ang simple brief.', ch: 'Isulat ang brief', pf: 'Website audit report', lessons: [] },
    { n: 4, t: 'Gawin ang demo website', when: 'Week 3', d: 'Mag-build ng demo para sa prospect mo, kahit wala kang coding skills.', ch: 'I-build ang demo', pf: 'Live demo website', lessons: [] },
    { n: 5, t: 'Funnel basics', when: 'Week 3', d: 'Paano nagiging lead ang visitor: page, offer, form, follow-up.', ch: 'I-map ang funnel', pf: 'Funnel map', lessons: [] },
    { n: 6, t: 'Service package at presyo', when: 'Week 4', d: 'Gawing malinaw na package ang service mo, at paano mag-explain ng price.', ch: 'Isulat ang package', pf: 'Service package one-pager', lessons: [] },
    { n: 7, t: 'Outreach: i-send ang first email', when: 'Week 4', d: 'Responsible outreach, walang spam. I-send ang demo sa prospect mo.', ch: 'I-draft ang email', pf: 'Outreach sequence', lessons: [] },
    {
      n: 8, t: 'First Client Roadmap', when: 'Available na', open: true,
      d: 'From "wala pa akong client" to signed deal with downpayment. 7 short lessons, isang action per lesson.',
      ch: 'Mock proposal at contract', pf: 'Proposal + contract set',
      lessons: [
        {
          id: 'm8l1', t: 'Pick a niche you can reach', min: 6, live: true,
          key: '"I build booking pages for dental clinics" beats "I do websites" every time.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Niche = isang type ng business na pagse-servan mo. Hindi "lahat ng small business," kundi "dental clinics sa Cebu" o "home bakers sa QC."</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Pag specific ka, mas madali gumawa ng sample, mas madaling hanapin ang leads, at mas mukha kang expert.</p>
<h3><span>3</span>How do you do it?</h3>
<p>Pumili ng niche na pasado sa 3 tests:</p>
<ol><li><b>May pera sila.</b> May physical shop o regular customers (clinics, salons, gyms, tutorial centers, restaurants).</li><li><b>May clear problem na kaya mong ayusin.</b> Puro "PM for price," walang booking, walang website.</li><li><b>Reachable mo.</b> Nasa FB, IG o Google Maps sila at sumasagot sa messages.</li></ol>
<p>Tapos isulat ang offer sentence mo: <b>"I help [niche] get [result] with [what you build]."</b></p>
<p><b>Local o international?</b> Piliin din ang market mo, kasi iba ang presyo at approach:</p>
<div class="scroll"><table><thead><tr><th></th><th>Local PH small business</th><th>International client</th></tr></thead><tbody>
<tr><td>Saan</td><td>Google Maps, local FB/IG pages</td><td>International FB groups, job boards</td></tr>
<tr><td>Currency</td><td>PHP (e.g. PHP 5,000 to 10,000 per landing page)</td><td>USD (e.g. USD 300 to 800 per landing page)</td></tr>
<tr><td>Good for</td><td>First 1 to 3 clients, mas madaling kausap</td><td>Mas mataas na bayad pag may 2+ portfolio pieces ka na</td></tr></tbody></table></div>
<p class="mute" style="font-size:14px">Sample ranges lang 'yan, hindi guarantee. Puwedeng mag-start sa local para sa first testimonial, tapos add international pag confident ka na sa English calls.</p>
<h3><span>4</span>Real example</h3>
<blockquote class="good">"I help dental clinics in Davao get more online bookings with a simple booking page."</blockquote>
<p>Clear, specific, walang buzzwords.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['Isulat ang 3 niche options mo at i-check sa 3 tests.', 'Pumili ng isa at isulat ang offer sentence mo.', 'Piliin kung local o international muna ang market mo.']
        },
        {
          id: 'm8l2', t: 'Build 1 proof project', min: 7, live: true,
          key: 'Isang solid na sample beats 10 random na practice sites.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Isang sample project na pang-show mo sa clients, para sa niche mo, kahit hindi pa paid.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Ang unang tanong ng client: "May sample ka?" Kung wala, kahit galing ka, mahirap mag-yes.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li>Pumili ng portfolio brief na pinakamalapit sa niche mo (nasa Toolkit).</li><li>I-build siya: landing page + form + thank-you page.</li><li>Isulat ang 3-line case summary: problem, ano ang ginawa mo, expected result.</li><li>Ilagay lahat sa 1 link (Google Drive folder, Canva site, o free portfolio page).</li></ol>
<h3><span>4</span>Real example</h3>
<blockquote class="good">"Problem: Smile Dental gets 30+ 'HM po?' DMs per week. Built: 1-page booking site with prices and a form that goes to Google Sheets. Expected result: less repetitive DMs, all bookings in one list."</blockquote>
<p>Note: "expected," hindi "guaranteed." Sample project 'to, kaya huwag mag-imbento ng results.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['Tapusin ang 1 portfolio brief this week.', 'I-share ang link sa 2 tao at ipa-test ang form.', 'Isulat ang 3-line case summary mo.']
        },
        {
          id: 'm8l3', t: 'Build your lead list', min: 6, live: true,
          key: 'Walang observation, hindi pasok sa list.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Isang Google Sheet ng businesses sa niche mo na puwede mong i-message.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Kung wala kang list, every day ka nagsisimula sa zero. Pag may list, open mo lang ang sheet at send.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li>Gumawa ng Google Sheet na may columns: Business, Page link, Contact person, Observation, Date sent, Reply?, Next follow-up.</li><li>Search sa Google Maps: "[niche] near [city]". Buksan ang bawat result, i-check ang FB/IG.</li><li>I-add lang ang may clear na problem (walang website, sirang link, "PM for price").</li><li>Magsulat ng 1 specific na observation per business. Ito ang gagamitin mo sa first message.</li></ol>
<h3><span>4</span>Real example</h3>
<p>Business: Glow Skin Clinic. Observation: "Walang prices sa page, 12 comments asking HM sa latest post." Ayan, may specific opener ka na.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['Gawin ang Google Sheet na may 7 columns.', 'Mag-add ng 10 businesses today (50 this week).', 'Siguraduhing may observation ang bawat isa.']
        },
        {
          id: 'm8l4', t: 'Outreach + follow-up', min: 7, live: true,
          key: 'Madalas, sa follow-up dumarating ang reply, hindi sa first message.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Pag-message sa businesses sa list mo, tapos pag-follow up kung walang reply.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Dito talaga nanggagaling ang first client. Busy lang sila, hindi ka ini-ignore personally.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li>Gamitin ang outreach scripts sa Toolkit.</li><li>Mag-send ng 10 messages a day. Laging may custom na observation.</li><li>Follow up sa Day 3 at Day 7. After that, stop.</li><li>I-update ang sheet mo araw-araw: Date sent, Reply?, Next follow-up.</li><li>Pag nag-reply, ang goal ay mag-book ng 15-min call. Hindi pa mag-quote.</li></ol>
<h3><span>4</span>Real example</h3>
<p>Day 1, nag-send ka ng 10. Day 3, 2 ang nag-reply ("Sige send mo"), 8 follow-ups ang na-send. Day 7, 1 pa ang nag-reply. So 3 conversations from 10 messages. Hindi laging ganito kaganda, pero ganito ang flow.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['Mag-send ng 10 messages today, lahat may custom observation.', 'I-set ang Day 3 at Day 7 follow-up sa sheet mo.', 'I-screenshot ang tracker mo (blur ang names) at i-share sa community.']
        },
        {
          id: 'm8l5', t: 'The discovery call', min: 7, live: true,
          key: 'Hindi mo puwedeng i-price ang hindi mo naiintindihan.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Isang 15 to 20-minute call (Google Meet, Messenger call, o phone) para malaman ang problem, goal at budget ni client.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Clients buy from people who listen. Mas marami kang tanong, mas mukha kang pro.</p>
<h3><span>3</span>How do you do it?</h3>
<p>Itanong 'tong 8, in order. Mag-notes. Mostly makinig ka lang.</p>
<ol><li>"Paano kayo nakakakuha ng customers ngayon?"</li><li>"Ano yung pinaka-nakakaubos ng oras ninyo pagdating sa inquiries?"</li><li>"Kung maayos na ito, ano ang itsura ng success after 3 months?"</li><li>"May website o page na ba kayo na gusto ninyong i-keep?"</li><li>"Sino ang magre-review at mag-a-approve ng work?"</li><li>"Kailan ninyo kailangan ito?"</li><li>"May budget range na ba kayo para dito?"</li><li>"Kung okay sa inyo, i-send ko yung proposal within 24 hours. Okay ba?"</li></ol>
<h3><span>4</span>Real example</h3>
<p>Sagot sa Q2: "Ako lang nagre-reply sa DMs after clinic hours, minsan 11pm na." Ayan ang pain. Sa proposal, ilagay mo 'yan word for word sa "What you told me" section.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['I-save ang 8 questions sa phone mo.', 'I-practice with a buddy: isa ang client, isa ang nagtatanong. Tapos palit.']
        },
        {
          id: 'm8l6', t: 'Price + proposal', min: 7, live: true,
          key: 'Their words, your offer.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Pag-compute ng price at pag-send ng 1-page proposal with 2 options.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Pag kulang ang price mo, mapapagod ka at mababa ang kita. Pag sobra at walang explanation, ghosted. Pinapakita ng proposal kung bakit worth it.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li>Buksan ang Pricing Calculator (Toolkit). I-tick ang items, tingnan ang "effective rate per hour."</li><li>Option A = core items. Option B = A plus 1 or 2 items (usually support o auto-reply email).</li><li>Buksan ang proposal template (Toolkit). I-fill gamit ang call notes mo.</li><li>I-send within 24 hours, kasama ang next step: "Reply GO, Option A or B."</li></ol>
<h3><span>4</span>Real example</h3>
<p>Calculator: landing page + form = PHP 6,000, 12 hours, PHP 500/hour. Option B adds auto-reply email: PHP 7,500. Pinili ni client ang B kasi "para hindi na ako nagre-reply ng 11pm."</p>
<p><b>Pricing tip:</b> First 1 to 3 clients, okay lang mas mababa para sa testimonial. Pero never libre, at laging may written scope. Taasan after every 2 to 3 projects.</p>
<p><b>International client?</b> Sa USD ka mag-price, English ang proposal, at PayPal o Wise ang payment (mag-buffer para sa fees). Same work, mas mataas ang price kasi ibang market.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['Gamit ang proof project mo bilang "client," gumawa ng 2-option proposal.', 'I-time ang sarili mo. Goal: under 20 minutes.']
        },
        {
          id: 'm8l7', t: 'Close + kickoff', min: 7, live: true,
          key: 'Setup first, build after. Walang downpayment, walang start.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Ang steps from "GO" ni client hanggang sa start ng work: agreement, downpayment at materials.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Maraming beginners nagsisimula agad mag-build pagka-"yes." Tapos walang downpayment, walang materials, at nagbabago ang scope. Ang 10 minutes na setup dito, saves you weeks of stress.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li>I-send ang Service Agreement (Toolkit) na naka-fill na sa piniling option.</li><li>I-send ang payment details para sa 50% downpayment. Magsisimula ang work pag received na.</li><li>I-send ang kickoff checklist: logo, 5 to 10 photos, price list, contact details at hours, access (naka-email nila, never sa'yo).</li><li>I-confirm ang timeline in 1 message.</li></ol>
<h3><span>4</span>Real example</h3>
<blockquote class="good">"Thank you, Doc! Attached ang agreement for Option B. Once signed, pa-send na lang ng 50% downpayment (PHP 3,750) via GCash [number]. Then ito yung checklist ng kailangan ko. Target launch natin is Dec 20, basta ma-receive ko ang materials by Dec 12."</blockquote>
<p>Kung nanahimik after "GO": follow up sa Day 2 at Day 5. Huwag i-start ang work hangga't walang downpayment.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: ['Isulat ang sarili mong closing message template at i-save sa Google Doc.', 'Gawin ang kickoff checklist mo, ready to copy-paste.', 'Sagutan ang module quiz sa baba.'],
          quiz: {
            q: [
              { q: 'Nag-reply ang client: "Magkano website?" Ano ang best reply?', o: ['"PHP 15,000 po."', '"Depende po, usually PHP 5,000 to 10,000 for a landing page. Puwede ba tayong mag-15-min call para ma-exact ko?"', '"Ikaw po, magkano budget mo?"', 'Seen lang muna para hindi mukhang desperate.'], a: 1, w: ['Hindi mo pa alam ang kailangan nila, baka sobra o kulang.', 'Yes! May range para hindi sila mag-ghost, plus may next step.', 'Puwede minsan, pero mukhang wala kang idea sa sarili mong price.', 'Haha, hindi. Mabilis lumamig ang leads.'] },
              { q: '20 messages sent, 0 replies after 3 days. Ano ang next step?', o: ['Quit, saturated na ang market.', 'I-send ang Day 3 follow-up, tapos i-check kung specific ang observation lines mo.', 'I-message sila ulit ng parehong message.', 'Ibaba ang price to PHP 1,000.'], a: 1, w: ['Too early. Maliit pa ang 20.', 'Yes! Follow-up muna, tapos i-improve ang opener.', 'Spammy, at walang nagbago sa offer.', 'Hindi pa nga nila alam ang price mo, so hindi price ang problem.'] },
              { q: 'Sabi ng client: "GO, Option B!" Ano ang unang gagawin mo?', o: ['Start building agad para mabilis.', 'I-send ang agreement + downpayment details + kickoff checklist.', 'Mag-celebrate sa FB story with their business name.', 'Hintayin silang mag-send ng materials.'], a: 1, w: ['Risky. Walang downpayment, walang materials.', 'Yes! Setup first, build after.', 'Celebrate, yes. Pero magpaalam muna bago i-post ang client.', 'Hindi nila alam ang kailangan mo. Ikaw ang mag-lead.'] },
              { q: 'Mid-project, sabi ni client: "Pa-add naman ng online store." Wala \'to sa agreement. Ano ang best?', o: ['Gawin na lang, para happy si client.', '"Hindi po puwede."', '"Puwede po! Wala siya sa current scope, kaya magse-send ako ng separate quote. Tapusin muna natin ang landing page para on time ang launch."', 'I-ignore ang message.'], a: 2, w: ['Scope creep. Pagod ka, same pay.', 'Too harsh, sayang ang extra project.', 'Yes! Friendly, clear, at may extra income pa.', 'Never.'] }
            ],
            written: { prompt: 'Isulat ang first outreach message na ise-send mo sa isang totoong business sa niche mo. Isama ang business name, 1 specific observation, ano ang ginagawa mo in 1 sentence, at isang maliit na tanong.', rubric: ['May specific observation (hindi generic na "Ganda ng page ninyo!").', 'Offer in 1 sentence, walang jargon.', 'Nagtatapos sa maliit at madaling tanong (hindi "Hire me?").', 'Wala pang price, at tunog tao, hindi robot.'] }
          }
        }
      ]
    }
  ],
  toolkit: [
    // url: '' means "coming soon". Add a Google Docs/Sheets "make a copy" link to make it live.
    { c: 'Templates', t: 'doc', n: 'Website proposal template', d: 'Fill-in-the-blanks proposal na may 2 options, scope, timeline at presyo.', f: 'Google Doc', url: '' },
    { c: 'Templates', t: 'doc', n: 'Sample service agreement', d: 'Plain-English agreement: scope, revisions, payment, ownership. Hindi legal advice.', f: 'Google Doc', url: '' },
    { c: 'Templates', t: 'doc', n: 'Portfolio project briefs', d: '4 ready briefs: dental booking page, bakery order funnel, business audit, coach lead magnet.', f: 'Google Doc', url: '' },
    { c: 'Scripts', t: 'script', n: 'Outreach script bank', d: 'FB, IG at email outreach, follow-ups, at replies pag sinabing "mahal."', f: 'Google Doc', url: '' },
    { c: 'Scripts', t: 'script', n: '"I got it!" client messages', d: 'Ready replies pag may problem, delay o pagkakamali.', f: 'In-app', url: '#lesson/m1l2' },
    { c: 'Calculators', t: 'sheet', n: 'Project pricing calculator', d: 'I-tick ang items, lalabas ang price, 50/50 split at effective hourly rate. May USD tab.', f: 'Google Sheet', url: '' },
    { c: 'Calculators', t: 'sheet', n: 'Lead list tracker', d: 'Business, observation, date sent, reply, next follow-up.', f: 'Google Sheet', url: '' },
    { c: 'Guides', t: 'doc', n: '30-day First Client plan', d: 'Week-by-week plan from niche to first proposal.', f: 'In-app', url: '#learn' }
  ]
};
