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
          id: 'm1l2', t: 'Can you post it on TikTok too? Scope creep and how to charge for it', min: 8, live: true,
          video: 'https://youtu.be/0u0t9n3ui-E',
          key: 'Saying yes isn\'t the problem. A yes with no price and nothing in writing is.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>You've been a salon's social media manager for 3 months: 12 Facebook posts a month for $400. Then one day:</p>
<blockquote>"Can you post it on TikTok too? It's the same content anyway."</blockquote>
<p>The next week: "Can you reply to our DMs too when you have time?" Then: "Can you also edit reels for my personal page?"</p>
<p>This is <b>scope creep</b>: the work grows little by little, but the pay stays the same. Most clients don't mean any harm. They just don't see the hours behind each "just add this."</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Because your real hourly rate drops, even though your fee looks the same:</p>
<ul><li><b>Month 1:</b> $400 for 20 hours = <b>$20 an hour</b>.</li><li><b>Month 3:</b> $400 for 36 hours = <b>about $11 an hour</b>.</li></ul>
<p>Most people react in one of two ways, and both lose:</p>
<ul><li><b>"Sure, no problem!"</b> with no extra pay. You end up burned out, and you start to resent the client.</li><li><b>"That's not included."</b> You're right, but you look hard to work with, and you miss out on extra income.</li></ul>
<p>A strategist says yes, but with a price, and in writing.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li><b>Go back to your scope.</b> What did you actually agree on? If nothing is in writing, now is the time to write it down.</li><li><b>Count the extra hours.</b> TikTok isn't copy and paste: each video needs to be re-edited to vertical (9:16), with its own captions and audio, then posted, and someone has to watch the comments. Write down the hours for each task, then multiply by your hourly rate.</li><li><b>Say yes, with 2 options.</b> Option A: an add-on with a price. Option B: swap something in the current scope, same price. Let the client choose.</li><li><b>Put the new scope in writing before you start.</b> One message is enough: what's included, how much, and when it starts. No extra work until it's in writing.</li><li><b>Make an add-on menu.</b> The next time someone asks you to "just add" something, you already have an answer and a price. No more figuring it out on the spot.</li></ol>
<h3><span>4</span>Real example</h3>
<p>Mika manages social media for a salon: $400 a month for 12 FB posts. The owner messages her:</p>
<blockquote>"Can you post it on TikTok too? It's the same content anyway."</blockquote>
<p><b>Losing reply (don't do this):</b></p>
<blockquote class="bad">"Sure, no problem!"</blockquote>
<p>Mika counted the hours: re-editing to vertical 3 hours, captions and audio 2 hours, posting 1 hour, comments 2 hours. <b>8 hours a month.</b> 8 × $20 = $160.</p>
<p><b>Strategist reply (do this):</b></p>
<blockquote class="good">"Yes, we can do that! TikTok works a bit differently from Facebook, though: each video needs to be re-edited to vertical, with its own captions and audio, and someone has to watch the comments. That's about 8 hours a month. Here are two options: (A) a TikTok add-on, 8 videos a month, for +$160. (B) We swap 4 of the FB posts for 4 TikTok videos, same price. Which works better for you? Once you pick, I'll update our scope and we can start next Monday."</blockquote>
<p>The owner picked A. Mika sent a confirmation: "Just confirming: starting Monday, your plan includes 8 TikTok videos a month. Your new monthly rate is $560. DM replies and reels aren't included yet, but I'm happy to quote them."</p>
<p>No apologies, no drama. A price, options, and everything in writing.</p>
<h3><span>5</span>Your turn</h3>`,
          actions: [
            'Write down the current scope for one client (or a practice client): what\'s included, how often, and what isn\'t included.',
            'Work out your hourly rate: your monthly fee divided by the hours you actually work each month.',
            'Make an add-on menu with 3 items, each with a price, and save it in your phone\'s Notes.'
          ],
          quiz: {
            q: [
              { q: 'Your client says: "Can you post it on TikTok too? It\'s the same content anyway." It isn\'t in your scope. What\'s the best reply?',
                o: ['"Sure, no problem!"', '"That\'s not included in what you\'re paying for."', '"Yes, we can do that! It\'s extra work, so here are 2 options: a +$160 a month add-on, or we swap 4 FB posts for it, same price."', '(Just do it quietly so the client stays happy.)'],
                a: 2,
                w: ['Kind, but you pay for it with your time. Your hourly rate drops.', 'You\'re right, but you look hard to work with and miss out on extra income.', 'Yes! You said yes, with a price, and the client gets to choose.', 'That\'s still scope creep, and you\'ll only end up resenting it.'] },
              { q: 'You\'re paid $400 a month. The work used to take 20 hours. Now, after all the "just add this" requests, it takes 36 hours. What\'s your hourly rate now?',
                o: ['$20', '$15', 'About $11', '$40'],
                a: 2,
                w: ['That was your rate back when it was 20 hours.', 'Not low enough. $400 ÷ 36 = about $11.', 'Yes! $400 ÷ 36 hours = about $11. You lost almost half.', 'It\'s the other way around. More hours means a lower hourly rate.'] },
              { q: 'Your client agrees to the TikTok add-on. What should you do before you start?',
                o: ['Start right away, to be fast.', 'Put the new scope in one message: what\'s included, how much, and when it starts.', 'Wait for payment before talking to the client again.', 'Post a sample on the client\'s TikTok first.'],
                a: 1,
                w: ['Risky. Without anything in writing, you may remember the deal differently.', 'Yes! One clear message, so you both agree on the same thing.', 'You still need a clear agreement on scope and price.', 'Nothing is agreed in writing yet. Scope first, then work.'] },
              { q: 'Why is it good to have an add-on menu ready?',
                o: ['So you look expensive.', 'So you already have a price when someone asks you to "just add" something, and you don\'t have to decide on the spot.', 'So the client stops asking for more.', 'So you can raise your prices whenever you want.'],
                a: 1,
                w: ['That\'s not the point. The point is a clear answer.', 'Yes! Saying yes is easier when you already know the price.', 'Clients will keep asking, and that\'s fine. Now you have an answer.', 'The menu is there to make things clear, not to surprise the client.'] }
            ],
            written: {
              prompt: 'You manage social media for a bakery: $300 a month for 10 FB posts. The client says: "Can you reply to our DMs too? Not many people message us anyway." Their Inbox shows about 25 messages a day. Write your reply to the client.',
              rubric: ['Says yes in a friendly way, with no blame and no over-apologizing.', 'Explains why this is extra work (the hours or the number of messages).', 'Gives 2 options: an add-on with a price, or a swap within the current scope.', 'Has a next step: you\'ll put the new scope in writing before you start.']
            }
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
    { n: 2, t: 'Hanap ng client sa Google Maps', when: 'Week 2', d: 'Paano maghanap ng local business na kailangan ng website, step by step.', ch: 'Pumili ng 1 prospect', pf: 'Prospect research sheet', lessons: [
        {
          id: 'm2l1', t: 'Find clients on Google Maps', min: 6, live: true,
          video: 'https://youtu.be/CY86iQan3Nw',
          key: 'Research first, message later. 5 good prospects beat 50 random ones.',
          body: `
<h3><span>1</span>What is it?</h3>
<p><a href="https://www.google.com/maps" target="_blank" rel="noopener">Google Maps</a> is a free list of every local business near you: clinics, salons, gyms, tutoring centers, restaurants. A lot of them still don't have a website. That's your opportunity.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>These businesses already have customers and a budget. Their address, reviews and phone number are all in one place, so you can tell right away if they're legit. No guessing.</p>
<h3><span>3</span>How do you do it?</h3>
<ol><li><b>Search: niche + city.</b> Example: <a href="https://www.google.com/maps/search/dental+clinic+near+Marikina" target="_blank" rel="noopener"><i>dental clinic near Marikina</i></a>. Stick to one niche for now.</li><li><b>Check the listing.</b> No Website button? Green flag. 20+ reviews? They have real customers. New photos or reviews in the last few months? They're active.</li><li><b>Check their <a href="https://www.facebook.com" target="_blank" rel="noopener">Facebook</a> or <a href="https://www.instagram.com" target="_blank" rel="noopener">Instagram</a>.</b> Look for a clear problem: every price question gets "PM sent," no booking link or a broken one, slow replies to comments.</li><li><b>Score it, 0 to 4.</b> 1 point each: no website, 20+ reviews, active, a problem you can fix. 3 or 4 = good prospect. 0 to 2 = skip for now.</li><li><b>Put it in a <a href="https://sheets.new" target="_blank" rel="noopener">Google Sheet</a>.</b> Columns: Business name, Maps link, Facebook page, Reviews, Website (yes/no), Score, Observation.</li></ol>
<p>The <b>observation</b> is the most important column: one specific thing you saw. Not "their page looks bad." More like: "No booking link, so people can only book through DMs." You'll use it in your first message later.</p>
<h3><span>4</span>Real example</h3>
<p>Search: <a href="https://www.google.com/maps/search/dental+clinic+near+Marikina" target="_blank" rel="noopener"><i>dental clinic near Marikina</i></a>. You find a clinic (sample only) with 42 reviews, 4.8 stars, and no website. On Facebook, the comments are full of "how much?" and "can I book an appointment?"</p>
<ul><li><b>Score:</b> 4 out of 4.</li><li><b>Observation:</b> "Lots of people ask about prices and schedules in the comments, but there's no booking page."</li></ul>
<p>Quick tips: research first, message later. And don't collect 50 prospects. This isn't a shopping cart you have to fill.</p>
<h3><span>5</span>Your turn</h3>
<p><b>Make your Prospect research sheet</b> (5 minutes, free):</p>
<ol><li><b>Open a new sheet.</b> Sign in to your Google account, then click <a href="https://sheets.new" target="_blank" rel="noopener"><b>sheets.new</b></a> (or type it in your browser's address bar). A blank sheet opens.</li><li><b>Name it.</b> Click "Untitled spreadsheet" at the top left and type <i>Prospect research sheet - Dental clinics Marikina</i> (use your own niche and city).</li><li><b>Add the column titles in row 1.</b> Click each cell and type:
<div style="overflow-x:auto"><table><tr><th>A1</th><th>B1</th><th>C1</th><th>D1</th><th>E1</th><th>F1</th><th>G1</th></tr><tr><td>Business name</td><td>Maps link</td><td>Facebook page</td><td>Reviews</td><td>Website?</td><td>Score</td><td>Observation</td></tr></table></div></li><li><b>Make row 1 stay on top.</b> Click the number <b>1</b> on the left to select the row, press <b>Ctrl+B</b> (Mac: <b>Cmd+B</b>) to make it bold, then go to <b>View &gt; Freeze &gt; 1 row</b>.</li><li><b>Add your first business in row 2.</b>
<ul><li><b>Business name:</b> copy it from the <a href="https://www.google.com/maps" target="_blank" rel="noopener">Google Maps</a> listing.</li><li><b>Maps link:</b> on the listing, click <b>Share &gt; Copy link</b>, then paste it here.</li><li><b>Facebook page:</b> search the business name on <a href="https://www.facebook.com" target="_blank" rel="noopener">Facebook</a>, open their page, copy the link from the address bar.</li><li><b>Reviews:</b> the number in brackets next to the stars, e.g. 44.</li><li><b>Website?:</b> type <i>No</i> if there's no Website button on the listing, <i>Yes</i> if there is.</li><li><b>Score:</b> a number from 0 to 4 (1 point each: no website, 20+ reviews, active, a problem you can fix).</li><li><b>Observation:</b> one specific thing you saw, e.g. <i>No booking link, so people can only book through DMs.</i></li></ul></li><li><b>Repeat</b> for 5 to 10 businesses, one row each.</li><li><b>Put your best prospects on top.</b> Click any cell in column F, then go to <b>Data &gt; Sort sheet &gt; Sort sheet by column F (Z to A)</b>. The highest scores move up.</li><li><b>Mark your #1.</b> Click the row number of your best prospect, click the paint bucket icon, and pick yellow.</li><li><b>Get the link for your portfolio.</b> Click <b>Share</b> (top right), under General access choose <b>Anyone with the link</b> as <b>Viewer</b>, then click <b>Copy link</b>.</li></ol>
<p>Your sheet should look like this:</p>
<div style="overflow-x:auto"><table><tr><th>Business name</th><th>Maps link</th><th>Facebook page</th><th>Reviews</th><th>Website?</th><th>Score</th><th>Observation</th></tr><tr><td>Smile Bright Dental (sample)</td><td>maps.app.goo.gl/...</td><td>facebook.com/...</td><td>42</td><td>No</td><td>4</td><td>Lots of people ask about prices and schedules in the comments, but there's no booking page.</td></tr></table></div>`,
          actions: [
            'Make your Prospect research sheet: go to sheets.new and add the 7 column titles in row 1 (steps above).',
            'Search one niche + your city on Google Maps and add 5 to 10 businesses, one row each.',
            'Score all of them (0 to 4), sort by Score, and mark your #1 prospect in yellow. Don\'t message them yet.',
            'Copy the Share link (Anyone with the link, Viewer). This is your Portfolio item: Prospect research sheet.'
          ],
          quiz: {
            q: [
              { q: 'You search "salon near Pasig" and get 40 results. What do you do first?', o: ['Message all 40 right away, more messages means more clients.', 'Open each result and check: website, number of reviews, and whether they\'re active.', 'Pick the one with the highest star rating and message them.', 'Pick the one closest to your house.'], a: 1, w: ['That\'s spam, and you don\'t know yet who actually needs you. Research first, message later.', 'Yes! Check the listing first so you only spend time on businesses that fit.', 'A high rating alone doesn\'t tell you if they need a website. They might already have a great one.', 'Distance doesn\'t matter much. You can work with them online.'] },
              { q: 'Which listing is the best prospect?', o: ['4.9 stars, 3 reviews, no website, last review 2 years ago.', '4.6 stars, 85 reviews, no website, new photos last week, Facebook comments full of unanswered "how much?"', '4.8 stars, 200 reviews, a great website with online booking.', 'Marked "Permanently closed" on Google Maps.'], a: 1, w: ['No website, but only 3 reviews and no activity in 2 years. They might not even be open.', 'Yes! Real customers, active, no website, and a clear problem you can fix. That\'s a 4 out of 4.', 'They already have what you\'d sell them. Skip for now.', 'They\'re closed. No business, no client.'] },
              { q: 'Which is the best observation for your Prospect research sheet?', o: ['"Their page is ugly."', '"They need a website."', '"Customers ask for prices in the Facebook comments, but every reply just says \'PM sent,\' and there\'s no price list or booking link."', '"Their business isn\'t doing well."'], a: 2, w: ['Too vague, and it sounds like an insult if you use it in a message.', 'True maybe, but it doesn\'t say why. Every business "needs a website" in your eyes.', 'Yes! It\'s specific, it\'s something you actually saw, and you can use it in your first message.', 'You don\'t know that, and it\'s not something you can see from the outside.'] },
              { q: 'A gym: no website, 12 reviews, last review 8 months ago, and the booking link on their Facebook is broken. What\'s their score?', o: ['4 out of 4, good prospect.', '3 out of 4, good prospect.', '2 out of 4, skip for now.', '0 out of 4.'], a: 2, w: ['Count again: they don\'t have 20+ reviews, and they\'re not active.', 'Close, but they don\'t have 20+ reviews and their last review was 8 months ago.', 'Yes! 1 point for no website, 1 point for the broken link. No point for reviews or activity. Skip for now.', 'They get 1 point for no website and 1 for a problem you can fix.'] }
            ],
            written: { prompt: 'Pick one real business from your own Google Maps search. Write its row for your Prospect research sheet: business name, number of reviews, website (yes/no), score out of 4 with the reason for each point, and one specific observation.', rubric: ['It\'s a real business I found on Google Maps.', 'My score has a reason for each point (no website, 20+ reviews, active, a problem I can fix).', 'My observation is specific and something I actually saw on their listing or page.', 'I haven\'t messaged them yet. Research first, message later.'] }
          }
        }
      ] },
    { n: 3, t: 'Client brief at website audit', when: 'Week 2', d: 'Ano ang itatanong, ano ang i-che-check, at paano isusulat ang simple brief.', ch: 'Isulat ang brief', pf: 'Website audit report', lessons: [
        {
          id: 'm3l1', t: 'Client brief + website audit', min: 7, live: true,
          video: 'https://youtu.be/4gbWEGwy_Fo',
          key: 'Owners don\'t buy websites. They buy fixes. The audit shows the problem, the brief shows the fix.',
          body: `
<h3><span>1</span>What is it?</h3>
<ul><li><b>Website audit:</b> a quick health check of your prospect's online presence: their website, <a href="https://www.google.com/maps" target="_blank" rel="noopener">Google Maps</a> listing and Facebook page.</li><li><b>Client brief:</b> one page that says what you'll build, and why.</li></ul>
<p>Do the audit first. The problems you find go straight into the brief.</p>
<h3><span>2</span>Why does it matter?</h3>
<p>Business owners don't buy websites. They buy fixes to their problems. The audit shows the problem, with proof. The brief shows the fix. And your first message almost writes itself.</p>
<h3><span>3</span>How do you do it?</h3>
<p><b>The 6-check audit.</b> Each check is either <b>Pass</b> or <b>Fix</b>:</p>
<ol><li><b>5-second test.</b> Open their site. In 5 seconds, can you tell what they do, where they are, and how to book?</li><li><b>Mobile.</b> Open it on your phone. Is the text easy to read? Are the buttons easy to tap?</li><li><b>Speed.</b> Go to <a href="https://pagespeed.web.dev" target="_blank" rel="noopener">PageSpeed Insights</a>, paste their link, click <b>Analyze</b>. Check the <b>Performance</b> score on the <b>Mobile</b> tab. Under 50 = Fix.</li><li><b>Main button.</b> Is there one clear action, like "Book now" or "Message us"? Click it. Does it work?</li><li><b>Trust.</b> Reviews, real photos, prices or an FAQ. Would a stranger trust them?</li><li><b>Padlock.</b> Does the link start with <b>https</b>? If not, browsers show "Not secure." = Fix.</li></ol>
<p><b>No website?</b> Use the same checks on their Google listing and Facebook page: missing hours, no photos, no booking link, slow replies. Those all count.</p>
<p><b>The audit report.</b> For each check, write: Pass or Fix, what you saw, and how you'd fix it. End with your <b>top 3 fixes</b>. Keep it kind: "No booking button on mobile," not "Your site is terrible."</p>
<p><b>The brief: 6 questions, 1 page.</b></p>
<ol><li>What do they sell?</li><li>Who's their ideal customer?</li><li>What should visitors do? (book, call, buy)</li><li>What's broken right now? (from your audit)</li><li>What pages do they need?</li><li>Deadline and budget?</li></ol>
<p>You won't know everything yet, and that's fine. Fill in what you can from your research, and write <b>To ask</b> for the rest.</p>
<h3><span>4</span>Real example</h3>
<p>Smile Bright Dental (sample only):</p>
<div style="overflow-x:auto"><table><tr><th>Business</th><td>Smile Bright Dental, Marikina (dental clinic)</td></tr><tr><th>Goal</th><td>More online bookings</td></tr><tr><th>Audience</th><td>Families in Marikina</td></tr><tr><th>Main action</th><td>Book a checkup</td></tr><tr><th>Problems</th><td>No website; price questions pile up in Facebook comments</td></tr><tr><th>Pages</th><td>Home, Services with prices, Booking, FAQ</td></tr><tr><th>Deadline / budget</th><td>To ask</td></tr></table></div>
<p>Quick tips: always test on your phone, since most of their customers are on mobile. And keep the brief to 1 page. If it needs a scroll bar, it's a novel.</p>
<h3><span>5</span>Your turn</h3>
<p><b>Make your Website audit report</b> (Google Docs, free):</p>
<ol><li><b>Open a new doc.</b> Sign in to Google, then click <a href="https://docs.new" target="_blank" rel="noopener"><b>docs.new</b></a> (or type it in your browser's address bar). A blank doc opens.</li><li><b>Name it.</b> Click "Untitled document" at the top left and type <i>Website audit report - [business name]</i>.</li><li><b>Add a table.</b> Go to <b>Insert &gt; Table</b> and pick <b>4 columns x 7 rows</b> (move your mouse until the box says 4 x 7, then click).</li><li><b>Type the titles in row 1:</b> Check, Pass / Fix, What I saw, How to fix.</li><li><b>Type the 6 checks in the first column</b>, one per row: 5-second test, Mobile, Speed, Main button, Trust, Padlock.</li><li><b>Do each check and fill in the row.</b> For Speed, open <a href="https://pagespeed.web.dev" target="_blank" rel="noopener">PageSpeed Insights</a> in a new tab and write the Mobile Performance score, e.g. <i>38 on mobile</i>.</li><li><b>Under the table, type "Top 3 fixes"</b> and list the 3 most important fixes, 1 line each.</li><li><b>Get the link for your portfolio.</b> Click <b>Share</b> (top right), under General access choose <b>Anyone with the link</b> as <b>Viewer</b>, then click <b>Copy link</b>.</li></ol>
<p><b>Write your 1-page brief</b> (your challenge):</p>
<ol><li>Click <a href="https://docs.new" target="_blank" rel="noopener"><b>docs.new</b></a> again and name it <i>Client brief - [business name]</i>.</li><li>Type these 7 labels, each on its own line: <b>Business, Goal, Audience, Main action, Problems, Pages, Deadline / budget</b>. Tip: select them all and press <b>Ctrl+B</b> (Mac: <b>Cmd+B</b>) to make them bold.</li><li>Fill in each one from your research and your audit. For <b>Problems</b>, copy your top 3 fixes from the audit report.</li><li>Anything you don't know yet, write <b>To ask</b>.</li><li>Check it fits on 1 page. Done!</li></ol>`,
          actions: [
            'Run the 6-check audit on the prospect you picked in Module 2 (use PageSpeed Insights for Speed, and your phone for Mobile).',
            'Make your Website audit report in Google Docs with the 4-column table and your top 3 fixes (steps above).',
            'Write your 1-page client brief with the 7 labels. Write "To ask" for anything you don\'t know yet.',
            'Copy the Share link of your audit report (Anyone with the link, Viewer). This is your Portfolio item: Website audit report.'
          ],
          quiz: {
            q: [
              { q: 'You open your prospect\'s website. After 5 seconds you still can\'t tell where they are or how to book. What do you write for the 5-second test?', o: ['Pass, the site has nice colors.', 'Fix: "Can\'t find the location or a way to book on the first screen."', 'Fix: "The website is bad."', 'Skip it, that check doesn\'t matter much.'], a: 1, w: ['Colors don\'t pass the test. A visitor has to know what, where and how to book.', 'Yes! Fix, plus exactly what you saw. That\'s useful and kind.', 'It\'s a Fix, but "bad" doesn\'t say what\'s wrong, and it sounds like an insult.', 'It\'s one of the most important checks. Most visitors leave in seconds.'] },
              { q: 'PageSpeed Insights gives their site 34 on Mobile and 78 on Desktop. What do you write for Speed?', o: ['Pass, because 78 is good.', 'Fix: "34 on mobile, so it loads slowly on phones."', 'Pass, the average is about 56.', 'Skip it, speed is too technical for clients.'], a: 1, w: ['Most of their customers are on phones. Check the Mobile score.', 'Yes! Under 50 on mobile is a Fix, and you said it in plain words.', 'Don\'t average them. The Mobile score is the one that counts.', 'Just explain it simply: "slow on phones." Clients get that.'] },
              { q: 'Your prospect has no website, just a Google listing and a Facebook page. What do you do?', o: ['Skip the audit, there\'s nothing to check.', 'Audit their Google listing and Facebook page with the same 6 checks.', 'Build the website first, then do the audit.', 'Ask them for their website login.'], a: 1, w: ['There\'s a lot to check: hours, photos, booking link, reviews, replies.', 'Yes! Missing hours, no photos and no booking link all count as Fix.', 'The audit tells you what to build. Do it first.', 'You don\'t need any login. The audit uses only what anyone can see.'] },
              { q: 'You\'re writing the brief, but you don\'t know their budget or deadline yet. What do you write?', o: ['Guess a number so the brief looks complete.', 'Leave the whole brief for later.', '"To ask", and fill in the rest from your research.', 'Write "cheapest possible."'], a: 2, w: ['A wrong guess can cost you the client. Don\'t make it up.', 'You can do most of it now, from your research and audit.', 'Yes! You\'ll ask on your first call. The rest you can already fill in.', 'Never assume that. And it sets a low price before you\'ve even talked.'] }
            ],
            written: { prompt: 'Write the "Top 3 fixes" for the prospect you picked in Module 2. For each fix: what you saw, and how you\'d fix it, in 1 line.', rubric: ['Each fix comes from a real check I did (not a guess).', 'Each one says exactly what I saw, e.g. "No booking button on mobile."', 'Each one has a simple fix a client would understand.', 'It\'s kind: no insults like "your site is bad."'] }
          }
        }
      ] },
    { n: 4, t: 'Gawin ang demo website', when: 'Week 3', d: 'Mag-build ng demo para sa prospect mo, kahit wala kang coding skills.', ch: 'I-build ang demo', pf: 'Live demo website', lessons: [
        {
          id: 'm4l1', t: 'Build a premium demo website with Pahina', min: 8, live: true,
          video: 'https://youtu.be/t1LcwWs55Yg',
          key: 'Owners say yes to what they can see. Show them their own website, already built.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>A <b>demo website</b> is a real-looking website for your prospect, built <b>before</b> they pay. Their name, their services, their prices, their photos.</p>
<p>You'll build it with <b>Pahina Builder</b>. No coding, no design skills. About 15 minutes. As an Academy student you get it free (Student Demo).</p>
<h3><span>2</span>Why does it matter?</h3>
<p>"I can build you a website" is easy to ignore. A link to <i>their</i> website, already done, is not. When the owner sees their clinic name on a premium site, the question changes from "Do I need this?" to "How much?"</p>
<h3><span>3</span>How do you do it?</h3>
<p><b>Step 1: Open Pahina and connect your free Gemini key</b> (one time only, 2 minutes).</p>
<div class="card" data-pahina-access style="margin:10px 0 14px"></div>
<ol><li>In the box above, click <b>Get my Pahina access</b> (first time only), then <b>Open Pahina Builder</b>. Pahina opens in a new tab and remembers you on that device.</li><li>Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>, sign in with Gmail, click <b>Create API key</b>, then <b>Copy key</b>.</li><li>Back in Pahina, paste it in the <b>Gemini API Key</b> bar at the top. You'll see a green <b>Gemini key connected</b>. It's free.</li></ol>
<p><b>Step 2: Pick a sample niche kit.</b></p>
<ol><li>Click <b>Offer</b> on the left. At the top you'll see <b>Start from a sample niche kit</b>.</li><li>Click your prospect's niche: Dental clinic, Restaurant, Milk tea shop, Real estate, Pet grooming &amp; shop, or Travel agency.</li><li>Type your prospect's <b>Business name, City, Phone</b> and <b>Messenger link</b> (from your Module 2 sheet).</li><li>Click <b>Fill everything for me</b>. Pahina fills in about 25 fields and picks the premium <b>Pro</b> template for that niche. Done in 1 second.</li></ol>
<p><b>Step 3: Swap in their real details</b> (2 minutes, use your brief from Module 3).</p>
<ul><li><b>Prices:</b> Offer &gt; step 6 &gt; <b>Services &amp; Price List</b>. One per line: <i>Name | Price | Short description</i>.</li><li><b>Hours and address:</b> type what's on their Google listing.</li><li>Don't know something? Leave the sample. Just don't make up reviews or awards.</li></ul>
<p><b>Step 4: Add photos. This is the #1 thing that makes it look premium.</b></p>
<ol><li>Click <b>Assets</b>. Upload a <b>Hero Cover Image</b> (your best wide photo) and their <b>Logo</b> if they have one.</li><li>Under <b>Product Gallery</b>, upload 5 to 8 photos.</li><li><b>Name each photo</b> the way the kit says, like <i>smile patient</i>, <i>clinic reception</i>, <i>dental chair</i>. Type it in the box under the photo. This tells Pahina where each photo goes.</li></ol>
<p>Where to get photos: their Facebook page (for the demo only, ask before you publish), or free photos from <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a>. Sharp, bright photos only. Blurry photos make any website look cheap.</p>
<p><b>Step 5: Generate.</b> Click <b>Generate my page</b> at the bottom and wait 1 to 3 minutes. Grab a coffee.</p>
<p><b>Step 6: Check it like the owner will.</b></p>
<ul><li>Click <b>Mobile</b> at the top of the preview. Most of their customers will see it on a phone.</li><li>Spot a word you don't like? Click <b>Edit Text</b>, click the text, and type.</li><li>Click <b>Share demo link</b> (next to Preview). You get a link that opens on any phone. Share again after a change, and the same link shows the new version.</li></ul>
<p class="mute" style="font-size:14px">Your demo link is a <b>portfolio sample</b> and a <b>pitch</b>: it shows a "Demo / Portfolio sample" bar and a "Made with Pahina" badge, so it can't be the client's real website.</p>
<div class="key"><b>Client said yes?</b> Upgrade to the full Pahina Builder to publish their website on their own domain, with no demo bar or badge. <a href="https://www.messenger.com/t/118441451362301" target="_blank" rel="noopener">Message us to upgrade</a>. Your demo link stays as your portfolio sample.</div>
<h3><span>4</span>Real example</h3>
<p>Smile Bright Dental (sample only): Dental clinic kit, name and city typed in, 8 photos named <i>smile patient, clinic room, dental chair, teeth whitening</i> and so on. One Generate, and it's a dark navy and gold clinic website with treatments, prices, the dentist, HMO list and a Book button.</p>
<p class="mute" style="font-size:14px">Want it even better? Change one thing, then Generate again. Every version is saved in the <b>Versions</b> tab, so you can always go back.</p>
<h3><span>5</span>Your turn</h3>
<p><b>Build the demo for your prospect</b> (your challenge):</p>
<ol><li>Open Pahina, connect your Gemini key, and pick the kit that matches your prospect from Module 2.</li><li>Type their name, city, phone and Messenger, then click <b>Fill everything for me</b>.</li><li>Fix their prices and hours, using your brief.</li><li>Add a hero photo and 5 to 8 named gallery photos.</li><li>Generate, check it on Mobile, and fix any wrong words with Edit Text.</li><li>Click <b>Share demo link</b> and copy it. That's your Portfolio item: Live demo website.</li></ol>
<p>Don't send it to the prospect yet. In Module 7 you'll write the message that goes with it.</p>`,
          actions: [
            'Get your free Pahina access in Step 1, open Pahina, and connect your free Gemini key (Google AI Studio > Create API key > paste in the top bar).',
            'Pick the sample niche kit for your Module 2 prospect, type their details, and click Fill everything for me.',
            'Add a hero photo and 5 to 8 gallery photos, each named the way the kit says, then click Generate my page.',
            'Check it on Mobile, fix any wrong words, then click Share demo link and copy it: that\'s your Portfolio item: Live demo website.'
          ],
          quiz: {
            q: [
              { q: 'Your prospect is a dental clinic. What\'s the fastest way to start in Pahina?', o: ['Type every field from scratch so it\'s 100% original.', 'Click Offer > Dental clinic kit, type their name, city, phone and Messenger, then Fill everything for me.', 'Ask ChatGPT to write the whole website first.', 'Pick any random template and hope it fits.'], a: 1, w: ['That takes an hour. The kit does it in 1 second, and you still change what matters.', 'Yes! The kit fills about 25 fields and picks the premium Dental Pro template.', 'You\'d spend hours copying and fixing. The kit already has the strategy built in.', 'Each kit picks the Pro template made for that niche. That\'s why it looks premium.'] },
              { q: 'You uploaded 6 photos, but the dentist\'s photo shows up in the wrong section. What do you fix?', o: ['Upload more photos.', 'Name each photo the way the kit says, like "ana santos" for the dentist, then Generate again.', 'Switch to a different template.', 'Delete all the photos.'], a: 1, w: ['More photos won\'t help if Pahina can\'t tell which one is which.', 'Yes! The name tells Pahina where each photo goes.', 'The template is fine. The photo just needs a name.', 'Photos are what make it look premium. Keep them and name them.'] },
              { q: 'Which change makes the biggest difference to how premium the demo looks?', o: ['Adding more text.', 'Sharp, bright, real photos.', 'Using 5 different fonts.', 'Making the page longer.'], a: 1, w: ['More text usually makes it look busier, not better.', 'Yes! Great photos make any design look expensive. Blurry ones make it look cheap.', 'The Pro template already picked fonts that match. More fonts look messy.', 'Longer isn\'t better. Clear is better.'] },
              { q: 'You don\'t know the clinic\'s real reviews yet. What do you put in the demo?', o: ['Make up 3 five-star reviews so it looks complete.', 'Leave reviews out, and use only real info you found.', 'Copy reviews from another clinic.', 'Write "Best clinic in the Philippines!"'], a: 1, w: ['Fake reviews can lose you the client the moment they read them.', 'Yes! Empty is fine. Pahina hides sections that have no info.', 'That\'s not their review. Never copy.', 'A claim you can\'t prove looks fake to the owner.'] }
            ],
            written: { prompt: 'Paste your demo link (from Share demo link), and write 2 lines: what kit you used, and the one change you made that improved it most.', rubric: ['The link opens and works on my phone.', 'It has my prospect\'s real name, city and contact.', 'All photos are sharp and in the right sections.', 'Nothing is made up: no fake reviews, awards or numbers.'] }
          }
        }
      ] },
    { n: 5, t: 'Funnel basics', when: 'Week 3', d: 'Paano nagiging lead ang visitor: page, offer, form, follow-up.', ch: 'I-map ang funnel', pf: 'Funnel map', lessons: [] },
    { n: 6, t: 'Service package at presyo', when: 'Week 4', d: 'Gawing malinaw na package ang service mo, at paano mag-explain ng price.', ch: 'Isulat ang package', pf: 'Service package one-pager', lessons: [] },
    { n: 7, t: 'Outreach: i-send ang first email', when: 'Week 4', d: 'Responsible outreach, walang spam. I-send ang demo sa prospect mo.', ch: 'I-draft ang email', pf: 'Outreach sequence', lessons: [] },
    {
      n: 8, t: 'First Client Roadmap', when: 'Available na', open: true,
      d: 'From "wala pa akong client" to signed deal with downpayment. 7 short lessons, isang action per lesson, plus 1 bonus lesson sa tamang AI prompting.',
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
<ol><li>Buksan ang <a href="#rates">Rate calculator</a> (nasa Toolkit), piliin ang "Per package," at i-tick ang items. Tingnan ang "effective rate per hour."</li><li>Option A = core items. Option B = A plus 1 or 2 items (usually support o auto-reply email).</li><li>Buksan ang proposal template (Toolkit). I-fill gamit ang call notes mo.</li><li>I-send within 24 hours, kasama ang next step: "Reply GO, Option A or B."</li></ol>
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
        },
        {
          id: 'm8l8', t: 'Bonus: Tamang prompting sa ChatGPT at ibang AI', min: 14, live: true,
          video: 'https://youtu.be/NmRr9R0Xupg',
          key: 'Kasing-galing lang ng brief mo ang AI. Vague na prompt, generic na output. Kumpletong brief, draft na halos ready nang i-send.',
          body: `
<h3><span>1</span>What is it?</h3>
<p>Ang <b>prompt</b> ay ang instruction na tinatype mo sa ChatGPT, Claude, Gemini o kahit anong AI tool. Isipin mo ang AI na parang bagong VA na sobrang bilis magsulat, pero <b>walang alam</b> sa client mo: hindi niya kilala ang business, ang customers, ang presyo, ang tono ng page, at kung ano ang ayaw ni client.</p>
<p>Pag kulang ang sinabi mo, huhulaan niya ang lahat. At ang hula ng AI ay laging ang <b>"average" ng internet</b>: safe, generic, mahaba, at tunog-robot. Kaya pareho-pareho ang captions na nakikita mo online na nagsisimula sa "Indulge in..." o "Elevate your...".</p>
<p>Dalawang klase ng prompting:</p>
<ul><li><b>Vague prompting:</b> isang linya, walang context. "Gawan mo ako ng caption para sa bakery."</li><li><b>Expert prompting:</b> parang brief na ibibigay mo sa isang magaling na kasama. May role, context, task, format, limits at example.</li></ul>

<h3><span>2</span>Why does it matter?</h3>
<ul><li><b>Napapansin ni client ang generic na AI output.</b> Pag pareho ang tunog ng posts mo sa lahat ng page, ang iniisip niya: "Bakit pa kita babayaran, kaya ko rin 'yan."</li><li><b>Mas matagal ang revisions kaysa sa pagsulat.</b> Ang 10 segundong vague prompt ay nagiging 30 minutes na pag-edit. Ang 3 minutes na expert prompt ay draft na halos ready na.</li><li><b>Ang value mo ay ang alam mo, hindi ang pagta-type.</b> Ikaw ang may alam sa client, sa customers niya at sa numbers. Ang AI ay bilis lang. Pag pinagsama mo, doon ka nagiging strategist na may "assistant."</li></ul>
<p>Ang mga SMM at VA na magaling mag-prompt, hindi sila pinapalitan ng AI. Sila ang nakakahawak ng 2 to 3 clients nang hindi napupuyat.</p>

<h3><span>3</span>How do you do it?</h3>
<p>Gamitin ang <b>7 parts ng expert prompt</b>. Hindi mo kailangan laging lahat, pero mas marami, mas maganda ang lalabas.</p>
<div class="scroll"><table><thead><tr><th>Part</th><th>Tanong na sinasagot</th><th>Sample</th></tr></thead><tbody>
<tr><td><b>1. Role</b></td><td>Sino ang AI sa task na 'to?</td><td>"Ikaw ay SMM ng isang home bakery sa QC na 3 years nang nagsusulat ng Taglish captions."</td></tr>
<tr><td><b>2. Context</b></td><td>Ano ang business, sino ang customers, ano ang nangyayari?</td><td>"Pre-order lang, cut-off Thursday 6 PM. Customers: working moms sa QC, 25 to 40."</td></tr>
<tr><td><b>3. Task</b></td><td>Ano mismo ang gagawin? Isang malinaw na trabaho.</td><td>"Sumulat ng caption para sa bagong ube cheese pandesal."</td></tr>
<tr><td><b>4. Format</b></td><td>Ano ang itsura ng sagot?</td><td>"3 versions, tig-4 lines max, may hook sa first line, may CTA sa dulo."</td></tr>
<tr><td><b>5. Constraints</b></td><td>Ano ang bawal o limit?</td><td>"Walang 'indulge' o 'elevate.' Walang emoji. Huwag mag-imbento ng presyo o promo."</td></tr>
<tr><td><b>6. Example</b></td><td>May sample ba ng tono na gusto mo?</td><td>"Ganito ang tono ng page: [i-paste ang 1 lumang caption na pumatok]."</td></tr>
<tr><td><b>7. Iterate</b></td><td>Paano aayusin ang first draft?</td><td>"Version 2 ang pinakamalapit. Gawin mong mas maikli at mas casual."</td></tr>
</tbody></table></div>
<p><b>Pro move:</b> kung hindi mo pa alam lahat ng context, ipa-interview ka muna sa AI. Idagdag sa dulo ng prompt: <i>"Bago ka sumagot, tanungin mo muna ako ng hanggang 5 tanong na kailangan mo para gumanda ang output."</i></p>
<p><b>2 rules bago mag-copy-paste:</b></p>
<ol><li><b>Huwag i-paste ang private info.</b> Pangalan at number ng customers, address, passwords, GCash o bank details, at confidential na files ni client. Palitan ng "[Customer A]" o "[presyo]." Kung client docs, magpaalam muna kay client.</li><li><b>Ikaw pa rin ang editor.</b> Nag-iimbento minsan ang AI ng presyo, stats, testimonials at "guaranteed results." Basahin at i-check lahat bago i-post o i-send. Pag may mali, ikaw ang mananagot, hindi ang AI.</li></ol>

<h3><span>4</span>Real example</h3>
<p class="mute" style="font-size:14px">Tip: May <b>Taglish</b> at <b>English</b> version ang bawat prompt box dito. I-tap ang English kung international ang client mo, o kung mas sanay kang mag-prompt in English.</p>
<p>Si Mae, SMM ng <b>Crumbs by Tin</b>, isang home bakery sa QC, ₱7,000 a month. Ito ang 5 tasks na ginagawa niya every week, vague vs expert.</p>

<p class="vlab">Example 1: Caption</p>
<p><b>Vague prompt:</b></p>
<blockquote class="bad">"Gawan mo ako ng caption para sa ube pandesal."</blockquote>
<p><b>Lumabas:</b> "Indulge in the heavenly taste of our freshly baked Ube Pandesal! Soft, fluffy, and bursting with flavor, perfect for breakfast or merienda. Order now and treat yourself! #UbePandesal #Bakery #Yummy #SweetTooth"</p>
<p>Walang presyo, walang paano mag-order, English na pang-hotel, at puwedeng gamitin ng kahit anong bakery sa mundo.</p>
<p><b>Expert prompt:</b></p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Ikaw ay SMM ng Crumbs by Tin, isang home bakery sa Teachers Village, QC. Taglish ang page, casual at parang kapitbahay ang tono.

Context: Bagong product: ube cheese pandesal, 12 pcs for ₱180. Pre-order lang, cut-off every Thursday 6 PM, pick-up Saturday o via Lalamove. Karamihan ng customers ay working moms, 25 to 40, nag-o-order para sa baon at merienda ng pamilya.

Task: Sumulat ng FB caption para i-announce ang ube cheese pandesal.

Format: 3 versions. Max 4 short lines bawat isa. First line ay hook na pang-stop-scroll. Huling line ay CTA: mag-comment ng "ORDER" para ma-send ang form.

Constraints: Walang "indulge," "elevate," "heavenly." Walang emoji at hashtag. Huwag magdagdag ng promo o presyo na wala dito.

Example ng tono na pumatok dati: "Ubos na naman ang ensaymada by 10 AM. Kaya ngayong linggo, dinoble na namin."</pre><pre class="prompt" data-pl="en" hidden>You are the social media manager of Crumbs by Tin, a home bakery in Teachers Village, Quezon City. The page sounds casual and friendly, like a neighbor.

Context: New product: ube cheese pandesal, 12 pcs for PHP 180. Pre-order only, cut-off every Thursday 6 PM, pick-up on Saturday or via Lalamove. Most customers are working moms, 25 to 40, who order for their family's baon and merienda.

Task: Write a Facebook caption announcing the ube cheese pandesal.

Format: 3 versions. Max 4 short lines each. The first line is a scroll-stopping hook. The last line is the CTA: comment "ORDER" to get the order form.

Constraints: Write the captions in Taglish, because the customers are Filipino. No "indulge," "elevate," or "heavenly." No emojis or hashtags. Don't add any promo or price that isn't listed here.

Example of a caption that did well on the page: "Ubos na naman ang ensaymada by 10 AM. Kaya ngayong linggo, dinoble na namin."</pre></div>
<p><b>Lumabas (1 sa 3 versions):</b></p>
<blockquote class="good">"Yung baon na hindi na kailangang painitin.<br>Ube cheese pandesal, 12 pcs for ₱180.<br>Pre-order hanggang Thursday 6 PM, pick-up Saturday o Lalamove.<br>Comment ORDER at ise-send namin ang form."</blockquote>
<p>Bakit iba? Alam ng AI ang presyo, ang deadline, ang customer at ang tono. Kaya specific, at may malinaw na next step ang customer.</p>

<p class="vlab">Example 2: Reply kay client</p>
<p>Nag-message ang owner: "Mae, pa-post na rin sa TikTok ha, same rate na lang."</p>
<p><b>Vague prompt:</b></p>
<blockquote class="bad">"Paano ko sasabihin sa client na hindi kasama ang TikTok?"</blockquote>
<p><b>Lumabas:</b> Isang mahabang English letter na nagsisimula sa "Dear Valued Client, I hope this message finds you well..." at may 4 paragraphs. Masyadong formal para sa Messenger, at mukhang galit ka.</p>
<p><b>Expert prompt:</b></p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Ikaw ay experienced freelance SMM na magaling mag-handle ng clients nang friendly pero may boundaries.

Context: Client ko ang owner ng isang home bakery. ₱7,000/month ang rate ko para sa FB at IG: 12 posts a month at pag-reply sa comments. Ngayon gusto niyang idagdag ang TikTok "same rate na lang." Gusto ko siyang i-keep na client at ayokong ma-offend siya. Puwede kong gawin ang TikTok as add-on.

Task: Sumulat ng Messenger reply sa kanya.

Format: Max 5 short lines, Taglish, may "po." Isang malinaw na tanong sa dulo.

Constraints: Huwag mag-sorry nang sobra. Huwag maglagay ng exact na presyo ng add-on, sasabihin ko lang na magse-send ako ng quote. Walang emoji.</pre><pre class="prompt" data-pl="en" hidden>You are an experienced freelance social media manager who handles clients in a friendly way, with clear boundaries.

Context: My client owns a home bakery. My rate is PHP 7,000/month for Facebook and Instagram: 12 posts a month plus replying to comments. Now the owner wants to add TikTok "for the same rate." I want to keep this client and I don't want to offend them. I can do TikTok as an add-on.

Task: Write a Messenger reply to the owner.

Format: Max 5 short lines, in Taglish, with "po." End with one clear question.

Constraints: Don't over-apologize. Don't give an exact price for the add-on; just say I'll send a quote. No emojis.</pre></div>
<p><b>Lumabas:</b></p>
<blockquote class="good">"Thank you po sa tiwala, gusto ko rin pong ma-try ang TikTok para sa Crumbs! Sa current package po natin, FB at IG po ang sakop. Puwede ko pong idagdag ang TikTok as add-on, may sariling plan at video schedule. Send ko po ang quote bukas, okay lang po ba?"</blockquote>
<p>Bakit iba? Alam ng AI ang scope, ang goal mo (i-keep si client), at ang channel (Messenger, hindi email). Kaya maikli, magalang, at may boundary.</p>

<p class="vlab">Example 3: Content calendar</p>
<p><b>Vague prompt:</b></p>
<blockquote class="bad">"Gawan mo ako ng content calendar for December."</blockquote>
<p><b>Lumabas:</b> 31 araw ng "Day 1: Share a fun fact. Day 2: Behind the scenes. Day 3: Customer testimonial..." Walang kinalaman sa bakery, walang Christmas orders, at sobrang dami para sa 12-post package.</p>
<p><b>Expert prompt:</b></p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Ikaw ay content strategist ng isang home bakery sa QC na pre-order lang.

Context: Goal this December: mapuno ang Christmas pre-orders ng ube cheese pandesal, ensaymada at food tray bilang regalo. Cut-off ng Christmas orders: Dec 20. Package ko: 12 posts sa December, 3 posts a week (Mon, Wed, Fri). Pumapatok sa page: behind-the-scenes ng pagbe-bake at customer photos (may permiso).

Task: Gumawa ng December content calendar.

Format: Table na may columns: Date, Post type (photo/reel/carousel), Topic, Hook (first line), CTA. Eksaktong 12 rows.

Constraints: May at least 2 posts na nagpapaalala ng Dec 20 cut-off. Huwag mag-imbento ng discount. Taglish ang hooks.

Pagkatapos ng table, bigyan mo ako ng 1 line kung bakit ganito ang pagkakasunod-sunod.</pre><pre class="prompt" data-pl="en" hidden>You are the content strategist of a pre-order-only home bakery in Quezon City.

Context: Goal this December: fill up Christmas pre-orders for ube cheese pandesal, ensaymada, and food trays as gifts. Christmas order cut-off: Dec 20. My package: 12 posts in December, 3 posts a week (Mon, Wed, Fri). What performs well on the page: behind-the-scenes baking and customer photos (with permission).

Task: Create a December content calendar.

Format: A table with columns: Date, Post type (photo/reel/carousel), Topic, Hook (first line), CTA. Exactly 12 rows.

Constraints: At least 2 posts must remind followers of the Dec 20 cut-off. Don't make up discounts. Write the hooks in Taglish.

After the table, give me 1 line on why you ordered the posts this way.</pre></div>
<p><b>Lumabas:</b> Isang table na may 12 rows, Mon-Wed-Fri. Unang week ay "Paano namin ginagawa ang ensaymada" (reel), pangalawa ay gift ideas, at Dec 15 at Dec 19 ay may "5 araw na lang bago ang cut-off." May dahilan pa kung bakit nauuna ang behind-the-scenes bago ang hard sell.</p>
<p>Bakit iba? May goal, may deadline, may bilang ng posts, at alam ng AI kung ano ang pumapatok. Kaya plan na siya, hindi listahan ng random ideas.</p>

<p class="vlab">Example 4: Proposal</p>
<p><b>Vague prompt:</b></p>
<blockquote class="bad">"Gumawa ka ng proposal para sa SMM services."</blockquote>
<p><b>Lumabas:</b> 2-page na template na puno ng "[Client Name]," "We are a results-driven agency," at "Guaranteed 300% growth in engagement." Hindi ka agency, at bawal mangako ng ganyan.</p>
<p><b>Expert prompt:</b></p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Ikaw ay freelance SMM na sumusulat ng simple at malinaw na 1-page proposal para sa small business owners sa Pilipinas.

Context: Galing ako sa 15-min discovery call sa isang milk tea shop sa Marikina. Notes ko:
- Owner ang nagre-reply sa DMs, madalas gabi na. "Ang dami nagtatanong ng price pero hindi bumibili."
- 2 to 3 posts lang a week, walang schedule.
- Goal: mas maraming order sa weekdays.
- Budget: around ₱5,000 to ₱8,000 a month.

Task: Sumulat ng 1-page proposal.

Format: Sections: (1) "Ang sinabi n'yo" gamit ang words ng owner, (2) Option A at Option B na may kasama at presyo, (3) Timeline, (4) Next step: "Reply GO, Option A or B."
Option A: ₱6,000, 12 posts + saved replies. Option B: ₱8,000, Option A + weekly report at 4 reels.

Constraints: Taglish, simple. Walang "guaranteed," walang imbentong stats o past clients. Max 300 words.</pre><pre class="prompt" data-pl="en" hidden>You are a freelance social media manager who writes simple, clear 1-page proposals for small business owners in the Philippines.

Context: I just had a 15-minute discovery call with a milk tea shop in Marikina. My notes:
- The owner answers the DMs, often late at night. "So many people ask for the price but don't buy."
- Only 2 to 3 posts a week, no schedule.
- Goal: more orders on weekdays.
- Budget: around PHP 5,000 to PHP 8,000 a month.

Task: Write a 1-page proposal.

Format: Sections: (1) "What you told me," using the owner's own words, (2) Option A and Option B with inclusions and price, (3) Timeline, (4) Next step: "Reply GO, Option A or B."
Option A: PHP 6,000, 12 posts + saved replies. Option B: PHP 8,000, Option A + weekly report and 4 reels.

Constraints: Simple Taglish. No "guaranteed," no made-up stats or past clients. Max 300 words.</pre></div>
<p><b>Lumabas:</b> Isang 1-page proposal na nagsisimula sa "Sabi n'yo po, ang dami nagtatanong ng price pero hindi bumibili," tapos 2 malinaw na options at next step. Puwede nang i-paste sa proposal template mo sa Toolkit.</p>
<p>Bakit iba? Ginamit ng AI ang totoong call notes mo at ang presyo na <i>ikaw</i> ang nag-set. Ikaw ang strategist, siya ang taga-ayos ng words.</p>

<p class="vlab">Example 5: Rate quote</p>
<p><b>Vague prompt:</b></p>
<blockquote class="bad">"Magkano dapat singil ng SMM sa Pilipinas?"</blockquote>
<p><b>Lumabas:</b> "Rates vary depending on experience, scope, and location. Typically ₱5,000 to ₱50,000..." Sobrang lawak, walang basis, at hindi mo alam kung saan galing ang numbers.</p>
<p><b>Expert prompt:</b></p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Ikaw ay business coach ng mga freelancer. Tulungan mo akong i-compute ang rate ko gamit LANG ang numbers na ibibigay ko. Huwag kang gumamit ng market rates na hindi mo sigurado.

Context: Inquiry ng client: 12 FB posts a month + pag-reply sa comments, 1 page.
Oras ko bawat post (caption + design + scheduling): 1.5 hours.
Pag-reply sa comments: 20 minutes a day, 22 araw a month.
Monthly report: 1 hour.
Target ko: ₱350 per hour.

Task: I-compute ang total hours at ang monthly rate.

Format: Table: Item, Hours, Subtotal. Tapos total, at isang rounded na "quote price."
Pagkatapos, sumulat ng 3-line Messenger reply na nag-eexplain ng rate sa client, Taglish, walang sorry.</pre><pre class="prompt" data-pl="en" hidden>You are a business coach for freelancers. Help me compute my rate using ONLY the numbers I give you. Don't use market rates you're not sure about.

Context: Client inquiry: 12 Facebook posts a month + replying to comments, 1 page.
My time per post (caption + design + scheduling): 1.5 hours.
Replying to comments: 20 minutes a day, 22 days a month.
Monthly report: 1 hour.
My target: PHP 350 per hour.

Task: Compute the total hours and the monthly rate.

Format: A table: Item, Hours, Subtotal. Then the total, and a rounded "quote price."
After that, write a 3-line Messenger reply explaining the rate to the client, in Taglish, with no apology.</pre></div>
<p><b>Lumabas:</b> Table: posts 18 hours, replies mga 7.3 hours, report 1 hour, total mga 26.3 hours. Sa ₱350 per hour, mga ₱9,217, rounded quote ₱9,200. Plus isang maikling reply na "12 posts at daily replies sa comments po ang kasama, kaya ₱9,200 po a month."</p>
<p>Bakit iba? Hindi mo pinahulaan sa AI ang presyo mo. Ikaw ang nagbigay ng oras at target, at ang AI ang nag-compute at nag-ayos ng words. <b>Laging i-double check ang math.</b></p>

<p class="vlab">Kapag hindi pa tama ang lumabas: iterate</p>
<p>Hindi kailangang perfect ang first try. Huwag mag-umpisa ulit sa vague. Mag-follow up nang specific:</p>
<ul><li>"Version 2 ang pinakamalapit. Gawin mong mas maikli, 3 lines lang."</li><li>"Masyadong formal. Isulat ulit na parang nagme-Messenger ka sa kakilala."</li><li>"Tanggalin ang lahat ng claim na wala sa binigay ko."</li><li>"Ano pa ang kailangan mong malaman para gumanda 'to? Tanungin mo ako."</li></ul>

<p class="vlab">International client? English ang output</p>
<p>Same 7 parts pa rin. Pero sa foreign client, dagdagan mo ng 3 bagay:</p>
<ul><li><b>Anong klaseng English at tono.</b> "Natural US English" o "UK English," at "friendly but professional."</li><li><b>Currency at time zone.</b> "USD," "Client is in New York (EST)." Para tama ang presyo at oras sa output.</li><li><b>Mga stiff na phrase na iiwasan.</b> "Kindly," "revert back," "do the needful," "Dear Sir/Madam." Tama sa grammar, pero tunog-template sa foreign client.</li></ul>
<p>Puwede kang mag-prompt sa Taglish at humingi ng English na output. Ang mahalaga, kumpleto ang context.</p>
<p><b>Vague prompt:</b></p>
<blockquote class="bad">"Reply to my client, he wants another revision."</blockquote>
<p><b>Lumabas:</b> "Dear Sir/Madam, Kindly be informed that the revisions have already been consumed. Please revert back at your earliest convenience regarding additional charges." Tama ang grammar, pero malamig at parang naiinis ka.</p>
<p><b>Expert prompt:</b></p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Ikaw ay freelance web designer na nagwo-work with US small business owners at nagsusulat in natural, friendly US English.

Context: Client ko ay isang life coach sa Texas. Nag-agree kami in writing sa USD 500 landing page na may 2 rounds of revisions. Tapos na ang 2 rounds. Ngayon, gusto niya ng 3rd round para palitan ang layout at colors. Okay lang sa akin gawin as add-on: USD 60 per extra round.

Task: Sumulat ng email reply sa client.

Format: Max 5 short sentences. Warm, confident, hindi defensive. Isang simpleng tanong sa dulo.

Constraints: Iwasan ang stiff na phrases gaya ng "kindly," "revert back," "do the needful" at "Dear Sir/Madam." Huwag mag-sorry tungkol sa scope. Huwag mangako ng deadline, iko-confirm ko pag nag-reply na siya.</pre><pre class="prompt" data-pl="en" hidden>You are a freelance web designer who works with US small business owners and writes in natural, friendly US English.

Context: My client is a life coach in Texas. We agreed in writing on a USD 500 landing page with 2 rounds of revisions. Both rounds are done. Now the client wants a 3rd round to change the layout and colors. I'm happy to do it as an add-on: USD 60 per extra round.

Task: Write an email reply to the client.

Format: Max 5 short sentences. Warm and confident, not defensive. End with one simple question.

Constraints: Avoid stiff phrases like "kindly," "revert back," "do the needful," and "Dear Sir/Madam." Don't apologize for the scope. Don't promise a deadline; I'll confirm it once they reply.</pre></div>
<p><b>Lumabas:</b></p>
<blockquote class="good">"Hi Dana, thanks so much for the feedback! We've used the two revision rounds included in our agreement, and I'd love to help with the new layout and colors. I can do a third round as an add-on for USD 60. Want me to go ahead?"</blockquote>
<p>Bakit iba? Alam ng AI kung anong English, kung magkano, at kung ano ang scope. Kaya friendly, malinaw ang boundary, at may next step.</p>

<p class="vlab">Copy-ready template: pang-lahat ng task</p>
<p>I-save 'to sa Notes ng phone mo. Palitan lang ang laman ng [ ]. Piliin ang English kung English ang gusto mong gamitin.</p>
<div class="pbox"><div class="ptop"><div class="plang" role="group" aria-label="Language"><button type="button" data-pl="tl" class="on">Taglish</button><button type="button" data-pl="en">English</button></div><button class="copy" type="button">Copy</button></div><pre class="prompt" data-pl="tl">Role: Ikaw ay [anong expert, halimbawa: SMM ng isang (business type) sa (city)].

Context: [Ano ang business, ano ang ibinebenta, magkano, paano mag-order. Sino ang customers. Ano ang nangyayari ngayon o ano ang goal.]

Task: [Isang malinaw na gagawin.]

Format: [Ilang versions, gaano kahaba, table o list, anong language.]

Constraints: [Mga bawal na words, walang emoji, walang imbentong presyo o claims, tono.]

Example: [I-paste ang 1 sample ng tono na gusto mo, kung meron.]

Bago ka sumagot, tanungin mo muna ako ng hanggang 3 tanong kung may kulang na info.</pre><pre class="prompt" data-pl="en" hidden>Role: You are [what kind of expert, for example: social media manager for a (business type) in (city or country)].

Context: [What the business is, what it sells, how much, how to order. Who the customers are. What's happening now or what the goal is.]

Task: [One clear thing to do.]

Format: [How many versions, how long, table or list, and what language. For an international client: "natural US English" or "UK English."]

Constraints: [Banned words, no emojis, no made-up prices or claims, the tone you want.]

Example: [Paste 1 sample of the tone you want, if you have one.]

Before you answer, ask me up to 3 questions if any info is missing.</pre></div>

<p class="vlab">Try it now: Expert Prompt Studio</p>
<p>Don't want to type the 7 parts from scratch? Open the <a href="#prompts">Expert Prompt Studio</a> in the Toolkit. Pick the work (captions, video, image, VA tasks, websites and more), fill in the brief, and you get an expert prompt ready to copy. There's also a <a href="#prompts/check">Check</a> tab: paste an old prompt and see which of the 7 parts are missing. You can save your prompts to your own library too.</p>

<p class="vlab">Next level: ang Pahina VA Career Coach</p>
<p>Ito ang expert prompting na ginawang buong coach. Isang prompt lang, at nagiging personal VA coach mo ang ChatGPT, Claude o Gemini: 5-day full-focus bootcamp na may assessment, graded tasks, mock clients at Save Code para makapag-continue ka. <a href="https://pahina-va-coach.vercel.app" target="_blank" rel="noopener">Buksan at i-copy ang prompt dito</a>.</p>

<h3><span>5</span>Your turn</h3>`,
          actions: [
            'Kunin ang huling vague prompt na ginamit mo sa ChatGPT o ibang AI. Isulat ulit gamit ang 7 parts, tapos i-compare ang dalawang output.',
            'Gumawa ng "client brief" sa Notes ng phone mo para sa 1 client (o practice business): business, customers, presyo, paano mag-order, tono, at mga bawal. Ito ang ipe-paste mo sa Context tuwing magpo-prompt.',
            'I-save ang copy-ready template at gamitin sa susunod na caption o client reply mo. Mag-iterate ng at least 2 beses bago i-final.'
          ],
          quiz: {
            q: [
              { q: 'Kailangan mo ng caption para sa promo ng salon client mo. Alin ang prompt na magbibigay ng pinaka-usable na output?', o: ['"Gawan mo ako ng caption para sa salon."', '"Gawan mo ako ng viral na caption, yung papatok."', '"Ikaw ay SMM ng isang salon sa Cebu. Promo: hair rebond ₱1,500 hanggang Dec 31, booking via Messenger. Sumulat ng 3 versions, max 4 lines, Taglish, walang emoji, CTA na mag-message para mag-book."', '"Sumulat ka ng 50 captions para sa salon para may pagpipilian ako."'], a: 2, w: ['Walang context, kaya hula lang ng AI ang presyo, promo at tono. Generic ang lalabas.', 'Walang AI na makakapag-promise ng viral. Wala ring info tungkol sa promo.', 'Yes! May role, context, task, format at constraints. Specific ang lalabas at may malinaw na next step ang customer.', 'Dami lang, pero pareho pa ring generic dahil walang context. Mas matagal mo pang babasahin.'] },
              { q: 'Lumabas ang caption pero sobrang formal at mahaba. Ano ang best na next step?', o: ['Tanggapin na lang, AI naman ang gumawa.', 'Mag-follow up: "Masyadong formal. Isulat ulit, 3 lines lang, casual na Taglish, parang nagme-Messenger sa kakilala."', 'I-delete ang chat at i-type ulit ang parehong prompt.', 'Lumipat sa ibang AI tool kasi palpak ang ChatGPT.'], a: 1, w: ['Ikaw pa rin ang editor. Kung hindi bagay sa page, hindi pa tapos.', 'Yes! Iterate. Sinabi mo kung ano ang mali at kung ano ang gusto mo, kaya alam ng AI kung paano aayusin.', 'Same prompt, same klase ng sagot. Kailangan mong sabihin kung ano ang babaguhin.', 'Hindi tool ang problema. Kulang lang ang instruction.'] },
              { q: 'Alin dito ang HINDI mo dapat i-paste sa free ChatGPT o ibang AI tool?', o: ['Ang draft caption mo na gusto mong paikliin.', 'Ang call notes mo na walang personal info ng customers.', 'Ang Excel ni client na may pangalan, phone number at address ng mga customers niya.', 'Ang menu at presyo na naka-post na sa page ni client.'], a: 2, w: ['Okay lang, sarili mong draft \'yan.', 'Okay lang, basta walang pangalan, number o private na detalye ng ibang tao.', 'Yes! Private info \'yan ng ibang tao. Palitan ng [Customer A], o huwag nang isama. Magpaalam muna kay client bago mag-paste ng files niya.', 'Okay lang, public na \'yan.'] },
              { q: 'Gumawa ang AI ng proposal na may "Guaranteed 3x sales in 30 days" at "Trusted by 200+ clients." 2 pa lang ang clients mo. Ano ang gagawin mo?', o: ['I-send na lang, mukha namang professional.', 'Tanggalin ang lahat ng hindi totoo, at idagdag sa prompt: "Walang guarantee at walang imbentong stats o clients."', 'Palitan ng "Trusted by 50+ clients" para mas kapani-paniwala.', 'Itanong sa AI kung totoo ba.'], a: 1, w: ['Pag nahuli ni client, sira ang tiwala. At ikaw ang mananagot, hindi ang AI.', 'Yes! Ikaw ang editor. At sa constraints na, para hindi na maulit sa susunod.', 'Imbento pa rin \'yan, mas maliit lang.', 'Hindi alam ng AI ang totoong bilang ng clients mo. Ikaw lang ang may alam.'] }
            ],
            written: { prompt: 'Ang prompt mo dati: "Gawan mo ako ng content calendar para sa client ko." Client mo ay isang small gym sa Cavite (₱1,200 monthly membership, may free trial sa first visit, karamihan ng members ay office workers na nag-wo-workout after 6 PM). Isulat ulit ang prompt bilang expert prompt.', rubric: ['May Role at Context: anong business, offer, presyo at sino ang customers.', 'Malinaw ang Task at Format: ilang posts, anong buwan, table na may columns.', 'May Constraints: tono, language, walang imbentong claims o promo.', 'May Example o nag-request na magtanong muna ang AI bago sumagot.'] }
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
    { c: 'Scripts', t: 'tool', n: 'Expert Prompt Studio', d: 'Turn your brief into an expert prompt for ChatGPT, Claude or Gemini: captions, video, image, VA tasks, websites and more. Includes a quality check and a prompt library.', f: 'In-app', url: '#prompts' },
    { c: 'Scripts', t: 'script', n: 'AI prompt templates', d: 'Copy-ready prompts, Taglish at English, para sa captions, client replies, content calendar, proposal, rate quote at international clients.', f: 'In-app', url: '#lesson/m8l8' },
    { c: 'Scripts', t: 'script', n: '"I got it!" client messages', d: 'Ready replies pag may problem, delay o pagkakamali.', f: 'In-app', url: '#lesson/m1l2' },
    { c: 'Calculators', t: 'sheet', n: 'Rate at pricing calculator', d: 'Per hour o per package. Lalabas ang presyo, 50/50 split at effective hourly rate, sa PHP at USD.', f: 'In-app', url: '#rates' },
    { c: 'Calculators', t: 'sheet', n: 'Lead list tracker', d: 'Business, observation, date sent, reply, next follow-up.', f: 'Google Sheet', url: '' },
    { c: 'Guides', t: 'tool', n: 'Pahina VA Career Coach', d: 'Isang prompt na ginagawang personal VA coach ang ChatGPT, Claude o Gemini. 5-day full-focus bootcamp na may graded tasks at mock clients.', f: 'Free page', b: 'Open the coach', url: 'https://pahina-va-coach.vercel.app' },
    { c: 'Guides', t: 'doc', n: '30-day First Client plan', d: 'Week-by-week plan from niche to first proposal.', f: 'In-app', url: '#learn' }
  ]
};
