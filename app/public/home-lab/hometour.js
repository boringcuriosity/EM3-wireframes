/* Home tooltip tour: the top tabs, the Program section, Quick actions and the bottom nav, as a spotlight that glides between
   them with a card. Started from the lab panel (postMessage {t:'htour', card, edge, intro, steps}) or with ?htour=1&htc=&hte=&htin=1&hts=prog.
   Card: w white (default), g white with Milind as the guide, d dark, v visual on top, b visual below with 1 of N, m compact with a pictogram. Edge: h white hairline (default), g green glow.
   intro: a welcome bottom sheet first. Steps whose part this user does not have are skipped. Classes are ht* (Home owns .tab, .card…). */
(function () {
  const STEPS = [
    // step 1 for every user (31 Dec): the top navigation, Today, Program and Devices, as one map before any chapter
    { sel: '#folders', top: true, v: 'nav', t: 'Your three main tabs', b: 'Today to track your day, Program for your care and Devices for your readings. Switch anytime from the top.' },
    // each tab then opens its own chapter: the tab step switches to it, its inside steps follow
    { sel: '#folders [data-go="today"]', top: true, tab: 'today', v: 'today', t: 'Today', b: 'Your day at a glance. See what to eat, how to move and how you feel, and log it as you go.' },
    // the three scores, one at a time, on the hero's score row (30 Dec)
    { sel: '#np-scores .np-sc:nth-child(1)', tab: 'today', lift: true, v: 'eat', t: 'Log what you eat', b: 'Nutrition Sufficiency is a score that shows how well your meals match your coach’s plan.' },
    { sel: '#np-scores .np-sc:nth-child(2)', tab: 'today', lift: true, v: 'move', t: 'Log how you move', b: 'Momentum is a score that shows how you spread your workouts, steps and small moves through the day.' },
    { sel: '#np-scores .np-sc:nth-child(3)', tab: 'today', lift: true, v: 'mind', t: 'Log how you feel', b: 'Rhythm is a score that shows how well you sleep and care for yourself.' },
    // free and device users: no score, but they log meals, track moves and steps, log sleep and breathe (30 Dec)
    { sel: '#np-scores .np-sc:nth-child(1)', tab: 'today', lift: true, v: 'feat', t: 'Log what you eat', b: 'Understand the calories, protein, carbs and fats in what you eat, and how your food fuels your body.' },
    { sel: '#np-scores .np-sc:nth-child(2)', tab: 'today', lift: true, v: 'fmove', t: 'Log how you move', b: 'See how active you are, the steps you take and the calories you burn through the day.' },
    { sel: '#np-scores .np-sc:nth-child(3)', tab: 'today', lift: true, v: 'fmind', t: 'Log how you feel', b: 'See how well you sleep, and use breathing exercises to calm your mind and body.' },
    { sel: '.dwn .dw-c:has([data-layopen])', drawer: true, v: 'lay', t: 'Change Today’s layout', b: 'Group your day by time, morning to night, or by Eat, Move and Mind. Change it here anytime.' },   // step 2 of the welcome tour (23 Dec): Change layout lives in the side menu
    { sel: '#folders [data-go="prog"]', top: true, tab: 'prog', v: 'prog', t: 'Program', b: 'Your care plan lives here, with your next steps and upcoming appointments.' },
    { sel: '#folders [data-go="dev"]', top: true, tab: 'dev', v: 'dev', t: 'Devices', b: 'Connect your smart devices and see their readings in one place.' },
    // the program section, one tab at a time (seg: the tab the tour opens first)
    { sel: '.psx', seg: 'p', top: true, tab: 'prog', v: 'psp', t: 'Your Program', b: 'Everything about your program lives here: what it includes, your care team and all its details.' },
    { sel: '.psx', seg: 'n', top: true, tab: 'prog', v: 'psn', t: 'Next Actions', b: 'Things waiting for you show up here, like ordering medicines and due consultations.' },
    { sel: '.psx', seg: 'u', top: true, tab: 'prog', v: 'psu', t: 'Upcoming Appointments', b: 'Once you book a coach consultation, it shows here.' },
    // Quick actions, one tile at a time
    { sel: '[data-sec="quick"] .qt-care', tab: 'prog', v: 'qcp', t: 'Care programs', b: 'Programs for diabetes, PCOS, liver health and weight loss, led by doctors and coaches.' },   // free and device users only (16 Dec)
    { sel: '[data-sec="quick"] .qt[data-qk="ap"]', tab: 'prog', v: 'qap', t: 'Appointments', b: 'See your diagnostic tests and doctor consultations, past and upcoming.' },
    { sel: '[data-sec="quick"] .qt[data-qk="oh"]', tab: 'prog', v: 'qoh', t: 'Orders', b: 'Track your devices, diagnostic tests and medicines from order to delivery.' },
    { sel: '[data-sec="quick"] .qt:has(img.as)', tab: 'prog', v: 'qas', t: 'Assessments', b: 'Short check-ins that help your coach understand you better.' },
    { sel: '[data-sec="quick"] .qt[data-href="meds.html"]', tab: 'prog', v: 'qmd', t: 'Log medicines', b: 'Set reminders for your medicines and mark each dose as you take it.' },
    { sel: '[data-sec="plive"]', tab: 'prog', v: 'live', t: 'Live Sessions', b: 'Join live sessions with doctors and coaches, or see what is coming up next.' },   // every user (16 Dec)
    // the bottom nav, one tab at a time (Home, Progress, More), each with a small picture of what it holds
    { sel: '.tabs .tab:has(img[src*="tab-home"])', nav: true, v: 'home', t: 'Home', b: 'Where you start every day: Today, your Program and your Devices.' },
    { sel: '.tabs .tab:has(img[src*="tab-progress"])', nav: true, v: 'progress', t: 'Progress', b: 'See how you are doing over time, from your scores to your trends.' },
    { sel: '.tabs .tab[data-page="more"]', nav: true, v: 'more', t: 'More', b: 'Health scans, symptom tracking, AI lab reports and more, all in one place.' }];
  // pictures for each step: muted mini mocks on a soft tint, cropped at the edge, never pressable (no buttons, chevrons or lift)
  const R = '../home-new/a/';
  const bars = (...w) => w.map(n => `<i style="width:${n}%"></i>`).join('');
  const row = (img, a, b2) => `<span class="hvr"><img src="${img}" alt=""><span class="hvb">${bars(a, b2)}</span></span>`;
  // the three scores as their real screens show them (30 Dec): the live Cloud Drop in the pillar's colours (mounted by mountDrop
  // once the card is drawn), then the "What shaped your score?" glass tiles with their own glyphs and filling liquid
  const tile = ([g, n, v, of, f]) => `<span class="hs-t"><span class="hs-pool"><i style="height:${f}%"></i></span><span class="hs-tt"><i class="hs-gl ${g}"></i>${n}</span><b>${v}</b><small>${of}</small></span>`;
  const score = (p, sc, tiles) => `<span class="hs hs-${p}"><span class="hs-drop" data-p="${p}" data-s="${sc}"></span><span class="hs-tiles" style="grid-template-columns:repeat(${tiles.length},1fr)">${tiles.map(tile).join('')}</span></span>`;
  const CHK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const HOURS = [0, 0, 0, 0, 0, 0, 1, 2, 10, 14, 4, 2, 3, 6, 8, 3, 2, 0, 0, 0];   // steps by hour, as the Your steps card draws them
  const fv = {
    eat: `<span class="fv"><span class="fv-card"><span class="fv-h"><b>Breakfast</b></span>
      <span class="fv-row"><span class="fv-ic"><img src="a/pic-nutrition.png" alt=""></span><span class="fv-w"><b>Vegetable Poha</b><small>1 bowl</small></span><i>248 kcal</i></span>
      <span class="fv-row"><span class="fv-ic"><img src="a/pic-nutrition.png" alt=""></span><span class="fv-w"><b>Green tea</b><small>1 cup</small></span><i>2 kcal</i></span></span>
      <span class="hs-tiles fv-tiles" style="grid-template-columns:repeat(3,1fr)">${[['glyph-protein', 'Protein', '12<small>g</small>', 30], ['glyph-carbs', 'Carbs', '58<small>g</small>', 55], ['glyph-fats', 'Fats', '9<small>g</small>', 35]].map(([g, n, v, f]) => `<span class="hs-t fv-t"><span class="hs-pool"><i style="height:${f}%"></i></span><span class="hs-tt"><i class="hs-gl ${g}"></i>${n}</span><b>${v}</b></span>`).join('')}</span></span>`,
    move: `<span class="fv"><span class="fv-card"><span class="fv-h"><span class="fv-big in">5,080<small>steps</small></span></span>
      <span class="fv-bars">${HOURS.map(v => `<i style="height:${v ? Math.max(8, v / 14 * 100) : 4}%"${v ? '' : ' class="z"'}></i>`).join('')}</span></span>
      <span class="fv-card fv-line"><span class="fv-ic"><i class="hs-gl hs-g-walk"></i></span><span class="fv-w"><b>Brisk walk</b><small>30 min · 120 kcal</small></span></span></span>`,
    mind: `<span class="fv"><span class="fv-card"><span class="fv-h"><span class="fv-big au">7h 20m<small>of sleep</small></span></span>
      <span class="fv-sl"><span><i class="hs-gl hs-g-sleep"></i>Slept <b>10:50 PM</b></span><span>Woke up <b>6:10 AM</b></span></span><span class="fv-track"><i></i></span></span>
      <span class="fv-card fv-line"><span class="fv-ic au"><img src="a/pic-mind.png" alt=""></span><span class="fv-w"><b>Box breathing</b><small>5 min</small></span></span></span>` };
  const VIS = {
    feat: ['w', fv.eat], fmove: ['w', fv.move], fmind: ['w', fv.mind],
    eat: ['w', score('eat', 54, [['glyph-protein', 'Protein', '43<small>g</small>', 'of 95g', 45], ['glyph-carbs', 'Carbs', '121<small>g</small>', 'of 238g', 51], ['glyph-fats', 'Fats', '32<small>g</small>', 'of 63g', 51]])],
    move: ['w', score('move', 40, [['hs-g-workout', 'Workout', '55', 'of 118 kcal', 47], ['hs-g-moves', 'Small moves', '1', 'of 5', 20], ['hs-g-steps', 'Steps', '5,080', 'of 10,000', 51]])],
    mind: ['w', score('mind', 49, [['hs-g-sleep', 'Sleep quality', '55%', 'of 100%', 55], ['hs-g-care', 'Self-care', '35%', 'of 100%', 35]])],
    today: ['m', `<span class="hvs hq hq-td">${[['a/pic-nutrition.png', 'Morning snack', '6:00–7:00 AM', 'Done', 'ok'], ['a/pic-movement.png', 'Move', '6 AM to 12 PM', '4 of 7'], ['a/pic-mind.png', 'Mind', 'Suggested 7:00 AM', '2 of 3']].map(([i, t, w, n, k]) => `<span class="hq-tc"><img src="${i}" alt=""><span><b>${t}</b><small>${w}</small></span><em class="${k || ''}">${n}</em></span>`).join('')}</span>`],
    // Change layout: the two ways Today can be grouped, side by side, with a swap badge between them (23 Dec)
    lay: ['i', `<span class="hvduo hvly"><span class="hvcd"><small>By time of day</small><span class="ly-t">${['<path class="b" d="M6.5 16.5a5.5 5.5 0 0 1 11 0z"/><path d="M3 16.5h18M8 20h8M12 4.5v2.5M5.6 8.1l1.6 1.6M18.4 8.1l-1.6 1.6"/>', '<circle class="b" cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>', '<path class="b" d="M7 14.5a5 5 0 0 1 10 0z"/><path d="M3 14.5h18M6 18h12M9 21h6M12 4.5v2M6.3 7.3l1.4 1.4M17.7 7.3l-1.4 1.4"/>', '<path class="b" d="M15.5 3.5A8.5 8.5 0 1 0 20.5 15 6.5 6.5 0 0 1 15.5 3.5Z"/>'].map((d, k) => `<i class="${k ? '' : 'on'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg></i>`).join('')}</span><span class="ly-l">${row('a/pic-nutrition.png', 64, 40)}${row('a/pic-movement.png', 56, 34)}</span></span><span class="ly-sw"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14m-4-4 4 4-4 4M20 16H6m4-4-4 4 4 4"/></svg></span><span class="hvcd"><small>By Eat, Move, Mind</small><span class="ly-t">${['nutrition', 'movement', 'mind'].map((n, k) => `<i class="${k ? '' : 'on'}"><img src="a/pic-${n}.png" alt=""></i>`).join('')}</span><span class="ly-l"><span class="hvl">${bars(80, 52)}</span><span class="hvl">${bars(70, 44)}</span></span></span></span>`],
    nav: ['m', `<span class="hvs hq-nav"><span class="hn-band">${[['a/pic-today-new.png', 'Today', 'Track', 'hn-sm'], ['a/pic-care-programs.png', 'Program', 'Your care'], ['a/pic-devices.png', 'Devices', 'Readings']].map(([i, t, w, k], n) => `<span class="hn-t${n ? '' : ' on'}"><img class="${k || ''}" src="${i}" alt=""><span><b>${t}</b><small>${w}</small></span></span>`).join('')}</span><span class="hn-sk"><i style="width:72%"></i><i style="width:52%"></i><i style="width:64%"></i></span></span>`],   // the top of the screen as it looks: the three tabs on their band, the page below (31 Dec)
    prog: ['g', `<span class="hvs"><span class="hvh"><img src="a/pic-care-programs.png" alt=""><span class="hvb">${bars(70, 40)}</span></span><span class="hvl">${bars(92, 76, 84)}</span></span>`],
    dev: ['i', `<span class="hvs">${row('a/dev-cgm.png', 60, 36)}${row(R + 'dev-ring.png', 52, 30)}${row('a/dev-bca.png', 56, 32)}</span>`],
    psx: ['g', `<span class="hvs"><span class="hvp"><i class="on"></i><i></i><i></i></span><span class="hvl">${bars(88, 70)}</span><span class="hvl">${bars(80, 56)}</span></span>`],
    psp: ['g', `<span class="hvs hq hq-pg"><small class="hq-k">Inside your program</small><span class="hq-ic"><i><svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="4" fill="#8098F9"/><path d="M2 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5Z" fill="#8098F9"/><circle cx="18" cy="17" r="4.2" fill="#444CE7" stroke="#fff" stroke-width="1.4"/><path d="m16.2 17 1.3 1.3 2.4-2.6" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span><b>Start a check-in</b><small>Share your latest health updates</small></span></span><span class="hq-ic"><i><svg viewBox="0 0 24 24" fill="none" stroke="#6172F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4M20 4l-4 4M15 6l3 3M14.5 7.5 6 16l-1 3 3-1 8.5-8.5M9 10l2 2M7 12l2 2M2 22l3-3"/></svg></i><span><b>Order Medicine</b><small>1 / 4 delivered</small><em class="hq-pb"><u></u></em></span></span></span>`],
    // Next Actions, drawn like the Upcoming picture (15 Dec): a stack of cards, the front one today's green medicine order card
    psn: ['g', `<span class="hvs hq hq-na"><b class="hq-h">Initiate Your Medicine Order</b><small class="hq-d">Submit your prescription to order your medicines.</small><span class="hq-cta" aria-hidden="true"></span></span>`],
    psu: ['g', `<span class="hvs hq hq-up2"><span class="hvr hq-row"><img class="hq-av" src="${R}coach-1.jpg" alt=""><span class="hq-who"><small>Your Eat Coach</small><b>Vrushali Atavale</b></span></span><span class="hq-slot"><em><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm13 8H4v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9Z"/></svg>12 Jan, 2026</em><em><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm1 5h-2v6l5 3 1-1.7-4-2.3V7Z"/></svg>03:00 PM</em></span><small class="hq-ln">Joining link will appear here when the session starts</small></span>`],
    // Appointments, as the real list card (30 Dec): category tag, title, lab, date and time, status chip, green chevron, peacock watermark
    qap: ['m', `<span class="hvs hq hq-apr"><span class="hq-at"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5.5 9.5A1.6 1.6 0 0 0 5.9 21h12.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3"/><path d="M7.5 15h9"/></svg>DIAGNOSTIC</span><b class="hq-an">Diagnostic test</b><small class="hq-al">Redcliffe Labs</small><span class="hq-aw"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>Mon, 4 Jan<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>8:00 AM</span><em class="hq-as">Booked</em><i class="hq-ach"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m10 8 4 4-4 4"/></svg></i></span>`],
    qoh: ['g', `<span class="hvs hq">${[['a/dev-bca.png', 'GoodFlip Smart Scale', 'Arrives Tue, 16 Dec'], ['a/dev-cgm.png', 'GoodFlip CGM', 'Out for delivery']].map(([i, l, w]) => `<span class="hvr hq-row"><span class="hq-pic"><img src="${i}" alt=""></span><span class="hq-who"><b>${l}</b><small>${w}</small></span></span>`).join('')}</span>`],
    qas: ['i', `<span class="hvs hq"><span class="hq-bar"><i style="width:60%"></i></span><b class="hq-t">How active are you on most days?</b><span class="hq-ops"><i>Some walking</i><i class="on">Active most days</i></span></span>`],
    qcp: ['g', `<span class="hvs hq hq-cp">${['diabetes', 'pcos', 'liver', 'weight'].map(n => `<img src="a/cp/${n}.webp" alt="">`).join('')}</span>`],   // the four programs we sell, from the store cards
    live: ['m', `<span class="hvs hq hq-lv2">${[['coach-2', 'Diabetologist', 'Dr. Ritu Mehta', '<i></i>LIVE', 'on'], ['coach-4', 'Physiotherapist', 'Dr. Nabil Khan', '12 DEC', '']].map(([im, r, n, tg, on]) => `<span class="hvr hq-row"><img class="hq-av" src="${R}${im}.jpg" alt=""><span class="hq-who"><small>${r}</small><b>${n}</b></span><em class="hq-tg ${on}">${tg}</em></span>`).join('')}</span>`],   // one live now, one upcoming (16 Dec)
    // Log medicines, as the real Medication Logs screen (30 Dec): Logged today with Log Now, then the logged dose card
    qmd: ['m', `<span class="hvs hq hq-med"><span class="hq-mh"><small>LOGGED TODAY · 1</small><em>+ Log Now</em></span><span class="hq-mc"><i class="hq-mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v15"/></svg></i><span class="hq-mw"><b>Metformin <u>500 mg</u></b><small>1 tablet <i>•</i> <svg viewBox="0 0 24 24" fill="none" stroke="#12B76A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>8:30 AM</small></span><span class="hq-bin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10.5 10.5v6M13.5 10.5v6"/></svg></span></span></span>`],
    home: ['m', `<span class="hvs"><span class="hvf"><span><img src="a/pic-today-new.png" alt=""></span><span><img src="a/pic-care-programs.png" alt=""></span><span><img src="a/pic-devices.png" alt=""></span></span><span class="hvl">${bars(90, 64)}</span><span class="hvl">${bars(76, 50)}</span></span>`],
    progress: ['i', `<span class="hvduo"><span class="hvcd hvms2"><small>Metabolic Score</small><span class="ring"><img src="${R}outerFrame.webp" alt=""><b>365</b></span><span class="sc"><i class="d">88</i><i class="h">89</i><i class="w">93</i><i class="p">95</i></span></span><span class="hvcd hvvi"><small>Vitals</small><span class="hvvt"><span class="ic"><img src="a/dev-cgm.png" alt=""></span><span class="tx">${bars(80, 50)}</span></span><span class="hvvt"><span class="ic"><img src="a/ic-heart-rate.svg" alt=""></span><span class="tx">${bars(70, 44)}</span></span><span class="hvvt"><span class="ic"><img src="a/ic-muscle.svg" alt=""></span><span class="tx">${bars(76, 40)}</span></span></span></span>`],
    more: ['g', `<span class="hvduo hvmo2">${[['Virtual Health Scan', 'a/more/vhs-face.png', 'f'], ['Track your symptoms', R + 'symptom-home.webp', 's'], ['AI Lab Reports', 'a/more/lab-art.png', 'l']].map(([t, i, k]) => `<span class="hvcd hvmc2 k-${k}"><b>${t}</b><img src="${i}" alt=""></span>`).join('')}</span>`]
  };
  const PIC = { feat: 'a/pic-nutrition.png', fmove: 'a/pic-movement.png', fmind: 'a/pic-mind.png', eat: 'a/pic-nutrition.png', move: 'a/pic-movement.png', mind: 'a/pic-mind.png', lay: 'a/pic-today-new.png', qcp: 'a/pic-care-programs.png', live: 'a/prog/live_sessions_icon.webp', today: 'a/pic-today-new.png', prog: 'a/pic-care-programs.png', dev: 'a/pic-devices.png', psx: 'a/pic-care-programs.png', psp: 'a/pic-care-programs.png', psn: 'a/pic-care-programs.png', psu: 'a/qa-appointments.png', quick: 'a/qa-appointments.png', qap: 'a/qa-appointments.png', qoh: 'a/qa-orders.png', qas: 'a/qa-assessments.png', qmd: 'a/qa-medicine.png', home: 'a/pic-today-new.png', progress: 'a/pic-steps-2.png', more: 'a/pic-measure.png' };
  // each pillar's Cloud Drop theme, as move/index.html and v7/mind/index.html set it on their window (Eat keeps the built-in green and "Sufficient")
  const DROP = {
    eat: null,
    move: { word: 'Momentum', orb: { colors: { '#246649': '#444CE7', '#79CCA8': '#8098F9', '#ABE6CC': '#A4BCFD', '#59B38C': '#6172F3', '0.160784 0 0 0 0 0.615686 0 0 0 0 0.419608': '0.502 0 0 0 0 0.596 0 0 0 0 0.976' }, shadow: [.176, .196, .51], introSky: ['indigo', 'indigosoft'] } },
    mind: { word: 'Rhythm', orb: { colors: { '#246649': '#A68A2D', '#79CCA8': '#F9DD80', '#ABE6CC': '#FDE8A4', '#59B38C': '#E7C144', '0.160784 0 0 0 0 0.615686 0 0 0 0 0.419608': '0.906 0 0 0 0 0.757 0 0 0 0 0.267' }, shadow: [.3, .25, .1], introSky: ['gold', 'mist'], gauge: [[.953, .82, .38], [.804, .663, .208]], tint: { grey: '.98' } } } };
  const mountDrop = lock => { const d = c && c.querySelector('.hs-drop'); if (!d || d.firstChild) return; const t = DROP[d.dataset.p];
    window.HERO_WORD = t ? t.word : undefined; window.HERO_ORB = t ? t.orb : undefined;   // the frame reads these from its parent as it starts
    const f = document.createElement('iframe'); f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.title = '';
    f.src = '/v7/r3/heroes/cloud/index.html?build=35&embed=1&k=.88&er=.102&ey=-.095&y=.03&v=Cloud%20Drop&still=1' + (lock ? '&lock=lit' : '&score=' + d.dataset.s); d.append(f); };   // no plan yet: the gauge's own padlock
  const vis = S => { const V = VIS[S.v]; return V ? `<div class="hv hv-${V[0]}" aria-hidden="true">${V[1]}</div>` : ''; };
  const EASE = 'cubic-bezier(.32,.72,0,1)';
  const st = document.createElement('style');
  st.textContent = `
  .htx { position: fixed; inset: 0; z-index: 2147482300; background: transparent; transition: background-color .4s ease; } .htx.dim { background: rgba(16,24,40,.55); }
  .hts { position: fixed; left: 0; top: 0; z-index: 2147482301; border-radius: 22px; pointer-events: none; opacity: 0;
    box-shadow: 0 0 0 9999px rgba(16,24,40,.6), 0 0 0 2px rgba(255,255,255,.9);
    transition: transform .55s ${EASE}, width .55s ${EASE}, height .55s ${EASE}, border-radius .55s ${EASE}, opacity .4s ease; }
  .hts.on { opacity: 1; }
  .hte-g .hts { box-shadow: 0 0 0 9999px rgba(16,24,40,.6), 0 0 0 2px #6CE9A6, 0 0 18px 4px rgba(108,233,166,.55); }
  .hte-g .hts.on { animation: htGlow 2.4s ease-in-out .6s infinite; }
  @keyframes htGlow { 50% { box-shadow: 0 0 0 9999px rgba(16,24,40,.6), 0 0 0 2px #6CE9A6, 0 0 26px 8px rgba(108,233,166,.35); } }

  .htc { position: fixed; left: 16px; right: 16px; z-index: 2147482302; max-width: 358px; margin: 0 auto; padding: 18px 18px 14px; border-radius: 20px; background: #fff;
    box-shadow: 0 18px 40px -12px rgba(16,24,40,.35), 0 0 0 1px rgba(16,24,40,.04); font-family: Roboto, sans-serif; color: #101828;
    opacity: 0; transform: translateY(8px) scale(.98); transition: opacity .28s ease, transform .45s ${EASE}; }
  .htc.on { opacity: 1; transform: none; }
  .htc::before { content: ''; position: absolute; left: var(--ax, 50%); width: 14px; height: 14px; background: inherit; border-radius: 3px; transform: translateX(-50%) rotate(45deg); }
  .htc.dn::before { top: -6px; } .htc.up::before { bottom: -6px; }
  .htc .htk { font: 500 12px/16px Roboto, sans-serif; letter-spacing: .4px; color: #299D6B; }
  .htc h4 { margin: 4px 0 0; font: 600 17px/24px Roboto, sans-serif; } .htc p { margin: 6px 0 16px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .htx2 { position: absolute; z-index: 3; right: 14px; top: 14px; width: 28px; height: 28px; border: 0; border-radius: 50%; background: #98A2B3; display: grid; place-items: center; cursor: pointer; } .htx2 svg { width: 14px; height: 14px; }
  .htc .htk, .htc h4, .htgd { margin-right: 36px; } .htc-d .htx2 { background: #475467; }   /* the sheet's grey circle X closes the tour (no Skip) */
  .htf { display: flex; align-items: center; gap: 8px; }
  .htd { display: flex; gap: 6px; flex: 1; } .htd i { width: 6px; height: 6px; border-radius: 3px; background: #D0D5DD; transition: width .35s ${EASE}, background-color .35s ease; } .htd i.on { width: 18px; background: #299D6B; }
  .htg { height: 36px; padding: 0 10px; border: 0; background: none; font: 500 14px Roboto, sans-serif; color: #667085; cursor: pointer; }
  .htn { height: 38px; padding: 0 18px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 4px 0 #2A805A; color: #fff; font: 600 14px Roboto, sans-serif; cursor: pointer;
    transition: transform .15s ease-out, box-shadow .15s ease-out; } .htn:active { transform: translateY(3px); box-shadow: 0 1px 0 #2A805A; }
  /* card g: Milind as the guide, his face in a ring beside the title */
  .htgd { display: flex; align-items: center; gap: 12px; margin-bottom: 2px; }
  .htgd .av { width: 44px; height: 44px; flex: none; border-radius: 50%; background: #E6FAF1 url(a/milind-free-namaste.webp) 58% 6% / 190% no-repeat; box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #A6F4C5; }
  .htgd h4 { margin: 2px 0 0; }
  /* card d: dark */
  .htc-d .htc { background: #101828; color: #fff; box-shadow: 0 18px 40px -12px rgba(16,24,40,.6); }
  .htc-d .htc .htk { color: #6CE9A6; } .htc-d .htc p { color: #D0D5DD; } .htc-d .htg { color: #98A2B3; } .htc-d .htd i { background: #475467; } .htc-d .htd i.on { background: #6CE9A6; }
  .htc-d .htn { background: #fff; color: #101828; box-shadow: 0 4px 0 #D0D5DD; }

  /* visuals: a tinted panel with a muted mini mock, cropped at the right and bottom (mint m, gold g, indigo i) */
  .hv:has(.hq-nav), .htc-b .hv:has(.hq-nav) { height: auto; }
  .hv > .hq-nav { position: relative !important; left: auto !important; right: auto !important; top: auto !important; bottom: auto !important; display: block !important; margin: 14px 14px 0; padding: 0 !important; border-radius: 14px 14px 0 0 !important; overflow: hidden; background: #fff !important; border: 1px solid rgba(16,24,40,.06) !important; border-bottom: 0 !important; }
  .hn-band { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; padding: 10px 8px 0; background: linear-gradient(180deg, #D1FADF, #ECFDF3); }
  .hn-t { display: flex; align-items: center; gap: 5px; min-width: 0; padding: 6px 6px 7px; border-radius: 10px 10px 0 0; background: rgba(255,255,255,.55); }
  .hn-t.on { background: #fff; }
  .hn-t img { flex: none; width: 22px; height: 22px; object-fit: contain; } .hn-t img.hn-sm { width: 18px; height: 18px; margin: 0 2px; }   /* the Today pictogram fills its box, so it is drawn a size down to match the others */
  .hn-t b { display: block; font: 600 10.5px/13px Roboto, sans-serif; color: #101828; } .hn-t small { display: block; font: 400 9px/11px Roboto, sans-serif; color: #667085; white-space: nowrap; }
  .hn-sk { display: flex; flex-direction: column; gap: 7px; padding: 12px 12px 14px; } .hn-sk i { display: block; height: 7px; border-radius: 4px; background: #F2F4F7; }
  .hv { position: relative; overflow: hidden; height: 128px; background: #ECFDF3; } .hv-g { background: #FFF8E6; } .hv-i { background: #EEF2FF; }
  .hv > span { position: absolute; left: 22px; right: -18px; top: 20px; bottom: -14px; border-radius: 14px 14px 0 0; background: #fff; border: 1px solid rgba(16,24,40,.06); border-bottom: 0; padding: 14px 16px; }
  .hvs { display: flex; flex-direction: column; gap: 10px; }
  /* one picture per program tab and per quick action: muted, never pressable */
  .hq { gap: 9px; } .hq b, .hq small, .hq em { font-style: normal; }
  .hq-k { font: 600 10px/13px Roboto, sans-serif; letter-spacing: .5px; text-transform: uppercase; color: #667085; }
  .hq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; } .hq-grid span { display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 10px; background: #F9FAFB; font: 500 11px/13px Roboto, sans-serif; color: #344054; }
  .hq-grid img { width: 22px; height: 22px; object-fit: contain; flex: none; }
  .hq-li { display: flex; align-items: center; gap: 8px; font: 500 12px/16px Roboto, sans-serif; color: #344054; } .hq-li img { width: 22px; height: 22px; object-fit: contain; flex: none; }
  .hq-up img { width: 28px; height: 28px; } .hq-up .hq-av { width: 28px !important; height: 28px !important; } .hq-up .hq-who { gap: 3px; } .hq-up .hq-who b { font-size: 12px; } .hq-up .hq-when { align-self: flex-start; padding: 2px 8px; font-size: 10px; white-space: nowrap; }
  .hv:has(.hq-up2), .htc-b .hv:has(.hq-up2) { height: 150px; } .hv:has(.hq-na), .htc-b .hv:has(.hq-na) { height: 112px; } .hv:has(.hq-li), .htc-b .hv:has(.hq-li) { height: 96px; } .hq:has(.hq-li) { gap: 12px; padding: 16px 18px !important; }   /* one row now: a shorter picture with more air around it (15 Dec) */ .hv:has(.hq-pg), .htc-b .hv:has(.hq-pg) { height: 150px; }   /* room for the whole list */
  .hq-cl { display: flex; flex-wrap: wrap; gap: 5px; } .hq-cl span { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px 3px 4px; border-radius: 999px; background: #F2F4F7; font: 500 10.5px/14px Roboto, sans-serif; color: #344054; } .hq-cl img { width: 16px; height: 16px; object-fit: contain; }
  .hq-li.due { color: #B42318; } .hq-li .hq-av { width: 22px !important; height: 22px !important; }
  /* Upcoming Consultations: two more coach cards stacked behind the clear one, so it reads as a list of sessions (15 Dec) */
  .hv:has(.hq-up2)::before, .hv:has(.hq-up2)::after, .hv:has(.hq-na)::before, .hv:has(.hq-na)::after { content: ""; position: absolute; z-index: 0; height: 60px; border-radius: 14px 14px 0 0; background: #fff; border: 1px solid rgba(16,24,40,.10); border-bottom: 0; box-shadow: 0 -1px 4px rgba(16,24,40,.05); }
  .hv:has(.hq-up2)::before, .hv:has(.hq-na)::before { left: 48px; right: 8px; top: 6px; background: #FBFBFC; } .hv:has(.hq-up2)::after, .hv:has(.hq-na)::after { left: 35px; right: -5px; top: 15px; background: #FDFDFD; }
  .hv:has(.hq-na)::before, .hv:has(.hq-na)::after { border-color: #D1FADF; background: #F6FEF9; }
  .hv > .hq-up2, .hv > .hq-na { z-index: 1; top: 25px; box-shadow: 0 -2px 6px rgba(16,24,40,.04); }
  .hv > .hq-na { gap: 6px; border-color: #A6F4C5 !important; background: linear-gradient(#ECFDF3, #fff 75%) !important; }
  .hq-na .hq-h { font: 700 13px/17px Roboto, sans-serif; color: #101828; } .hq-na .hq-d { font: 400 11px/15px Roboto, sans-serif; color: #667085; }
  .hq-na .hq-cta { align-self: flex-start; width: 110px; height: 18px; margin-top: 4px; border-radius: 999px; background: #CBF0E0; }   /* the button as a quiet shape: a picture, not something to tap (15 Dec) */
  .hq-up2 .hq-who small { color: #98A2B3 !important; font-weight: 400 !important; font-size: 10.5px; } .hq-up2 .hq-who b { font-size: 13px; color: #101828; }
  .hq-cp { flex-direction: row !important; flex-wrap: nowrap; gap: 8px !important; padding: 14px 0 14px 16px !important; } .hq-cp img { width: 78px; height: 78px; flex: none; border-radius: 12px; box-shadow: 0 2px 6px rgba(16,24,40,.10); }
  .hv:has(.hq-lv2), .htc-b .hv:has(.hq-lv2) { height: 128px; } .hq-lv2 { gap: 10px !important; padding-top: 14px !important; padding-bottom: 14px !important; } .hq-lv2 .hq-row + .hq-row { padding-top: 10px; border-top: 1px solid #F2F4F7; } .hq-tg { margin-left: auto; flex: none; display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 6px; background: #F2F4F7; color: #475467; font: 700 9.5px/14px Roboto, sans-serif; font-style: normal; letter-spacing: .3px; } .hq-tg.on { background: #FEF3F2; color: #D92D20; } .hq-tg i { width: 5px; height: 5px; border-radius: 50%; background: #F04438; }
  .hq-lv { display: flex; align-items: center; gap: 6px; } .hq-lv i { width: 6px; height: 6px; border-radius: 50%; background: #F04438; flex: none; }
  .hq-slot { display: flex; gap: 6px; padding: 5px 6px 5px 8px; border: 1px solid #FEF0C7; border-left: 3px solid #E7C144; border-radius: 8px; } .hq-slot em { display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 4px; background: #FEF0C7; color: #826E2D; font: 600 10.5px/14px Roboto, sans-serif; font-style: normal; } .hq-slot svg { width: 11px; height: 11px; }
  .hq-ln { font: 400 10.5px/14px Roboto, sans-serif; color: #98A2B3; }
  .htws .htg { box-shadow: none !important; border: 0 !important; background: none !important; }   /* Maybe later: plain text */
  .hq-ph { align-items: center; gap: 4px; text-align: center; background: linear-gradient(180deg, #F3FCF8, #fff 85%) !important; }
  .hq-tb { align-self: flex-end; display: flex; gap: 5px; margin: -4px -4px 2px 0; } .hq-tb em { display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 8px; border-radius: 999px; background: #fff; box-shadow: 0 1px 4px rgba(16,24,40,.1); font: 500 10.5px/1 Roboto, sans-serif; font-style: normal; color: #101828; } .hq-tb em.g { width: 22px; padding: 0; justify-content: center; } .hq-tb svg { width: 11px; height: 11px; }
  .hq-ph .hq-lg { height: 18px; } .hq-ph .hq-t { font-size: 11.5px; } .hq-dd { font: 400 10px/13px Roboto, sans-serif; color: #98A2B3; }
  .hq-pi { display: inline-flex; align-items: center; gap: 5px; margin-top: 4px; padding: 4px 10px; border-radius: 999px; background: #A6D9C1; color: #fff; font: 500 10.5px/14px Roboto, sans-serif; } .hq-pi svg { width: 11px; height: 11px; }
  .hq-pg { gap: 7px; } .hv > .hq-pg { right: 22px; }   /* the white panel stops short of the edge too, same inset as its left (15 Dec) */ .hq-ic { display: flex; align-items: center; gap: 9px; padding: 7px 9px; border-radius: 10px; background: #F5F8FF; box-shadow: inset 0 0 0 1px #C7D7FE; }
  .hq-ic > i { flex: none; width: 28px; height: 28px; border-radius: 7px; background: #E0EAFF; display: grid; place-items: center; } .hq-ic > i svg { width: 18px; height: 18px; }
  .hq-ic > span { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; } .hq-ic b { font: 600 11.5px/15px Roboto, sans-serif; color: #101828; } .hq-ic small { font: 400 10.5px/13px Roboto, sans-serif; color: #667085; }
  .hq-pb { display: block; height: 3px; margin-top: 3px; border-radius: 2px; background: #EAECF0; overflow: hidden; } .hq-pb u { display: block; width: 25%; height: 100%; background: #299D6B; }
  .hv:has(.hq-td), .htc-b .hv:has(.hq-td) { height: 156px; }
  .hv > .hq-td { left: 32px; right: 32px; } .hq-td { gap: 6px; background: none !important; border: 0 !important; padding: 0 !important; }
  .hq-tc { position: relative; display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 12px; overflow: hidden; background: linear-gradient(100deg, #fff 55%, #F4F5FC); box-shadow: inset 0 0 0 1px #E4E7EC, 0 2px 0 #E4E7EC; }
  .hq-tc::before { content: ''; position: absolute; left: 30%; right: 30%; top: 0; height: 1.5px; background: linear-gradient(90deg, transparent, #6172F3, transparent); }   /* the indigo glint on top, as the Today cards */
  .hq-tc img { width: 22px; height: 22px; object-fit: contain; flex: none; }
  .hq-tc > span { flex: 1; min-width: 0; display: flex; flex-direction: column; } .hq-tc b { font: 600 12px/15px Roboto, sans-serif; color: #101828; } .hq-tc small { font: 400 10.5px/13px Roboto, sans-serif; color: #667085; }
  .hq-tc em { flex: none; padding: 2px 8px; border-radius: 999px; background: #fff; font: 500 10.5px/14px Roboto, sans-serif; font-style: normal; color: #475467; } .hq-tc em.ok { color: #2A805A; font-weight: 600; }
  .hq-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; } .hq-lg { height: 20px; width: auto; }
  .hq-ok { display: inline-flex; align-items: center; gap: 5px; font: 500 11px/14px Roboto, sans-serif; color: #2A805A; } .hq-ok::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #2E9A6A; }
  .hq-t { font: 600 13px/17px Roboto, sans-serif; color: #344054; }
  .hq-dt { display: flex; align-items: center; gap: 6px; padding-top: 8px; border-top: 1px dashed #E4E7EC; font: 400 11px/14px Roboto, sans-serif; color: #667085; } .hq-dt svg { width: 12px; height: 12px; }
  .hq-n { flex: none; width: 18px; height: 18px; border-radius: 50%; background: #D92D20; color: #fff; font: 700 11px/18px Roboto, sans-serif; text-align: center; }
  .hq-cta { display: block; width: 116px; height: 22px; border-radius: 11px; background: #A6E3C4; }
  .hq-row { gap: 10px; } .hq-av { width: 36px !important; height: 36px !important; border-radius: 50%; object-fit: cover !important; }
  .hq-who { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; } .hq-who small { font: 500 10px/13px Roboto, sans-serif; color: #8A6116; } .hq-who b { font: 600 12.5px/16px Roboto, sans-serif; color: #344054; }
  .hq-row .hq-who small { color: #667085; font-weight: 400; } .hq-row:has(.hq-av) .hq-who small { color: #8A6116; font-weight: 500; }
  .hq-when { align-self: flex-start; padding: 4px 10px; border-radius: 999px; background: #EEF4FF; color: #3538CD; font: 600 11px/14px Roboto, sans-serif; }
  .hq-ap { display: flex; align-items: center; gap: 10px; } .hq-ap + .hq-ap { padding-top: 9px; border-top: 1px solid #F2F4F7; }
  .hq-cal { flex: none; width: 34px; height: 36px; border-radius: 8px; background: #ECFDF3; display: grid; place-content: center; text-align: center; } .hq-cal small { font: 600 8px/10px Roboto, sans-serif; color: #2A805A; letter-spacing: .4px; } .hq-cal b { font: 700 14px/16px Roboto, sans-serif; color: #101828; }
  .hq-pic { flex: none; width: 36px; height: 36px; border-radius: 10px; background: #F2F4F7; display: grid; place-items: center; } .hq-pic img { width: 28px !important; height: 28px !important; mix-blend-mode: multiply; }   /* the picture's white square melts into the tile */
  .hq-trk { display: flex; gap: 3px; } .hq-trk i { flex: 1; height: 4px; border-radius: 2px; background: #EAECF0; } .hq-trk i.on { background: #299D6B; }
  .hq-bar { display: block; height: 4px; border-radius: 2px; background: #EAECF0; overflow: hidden; } .hq-bar i { display: block; height: 100%; background: #6172F3; }
  .hq-ops { display: flex; gap: 6px; } .hq-ops i { padding: 5px 10px; border-radius: 8px; border: 1px solid #EAECF0; font: 400 11px/14px Roboto, sans-serif; font-style: normal; color: #475467; white-space: nowrap; } .hq-ops i.on { border-color: #A4BCFD; background: #EEF4FF; color: #3538CD; }
  .hq-doses { display: flex; gap: 8px; } .hq-doses span { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px 4px 5px; border-radius: 999px; background: #F2F4F7; font: 500 11px/14px Roboto, sans-serif; color: #667085; }
  .hq-doses i { width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid #D0D5DD; background: #fff; } .hq-doses .on { background: #ECFDF3; color: #2A805A; } .hq-doses .on i { border-color: #299D6B; background: #299D6B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4L18 8'/%3E%3C/svg%3E") center / 10px no-repeat; }
  .hvr { display: flex; align-items: center; gap: 10px; } .hvr img { width: 26px; height: 26px; object-fit: contain; flex: none; }
  .hvb, .hvl { display: flex; flex-direction: column; gap: 5px; flex: 1; } .hvb i, .hvl i, .hvp i { display: block; height: 6px; border-radius: 3px; background: #EAECF0; } .hvb i:first-child { background: #D0D5DD; }
  .hvh { display: flex; align-items: center; gap: 10px; } .hvh img { width: 34px; height: 34px; }
  .hvp { display: flex; gap: 6px; } .hvp i { width: 56px; height: 14px; border-radius: 7px; } .hvp i.on { background: #D1FADF; }
  .hv > .hvq { display: grid; grid-template-columns: repeat(4, 56px); gap: 12px; align-content: start; }
  .hvq span, .hvt span, .hvf span { display: grid; place-items: center; aspect-ratio: 1; border-radius: 14px; background: #F2F4F7; } .hvq img { width: 38px; height: 38px; }
  .hv > .hvt { display: grid; grid-template-columns: repeat(4, 52px); gap: 10px; align-content: start; } .hvt img { width: 34px; height: 34px; object-fit: contain; }
  .hvf { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .hvf span { aspect-ratio: auto; height: 34px; border-radius: 10px; } .hvf img { width: 24px; height: 24px; }
  .hvg { flex-direction: row !important; align-items: center; gap: 14px !important; } .hvg svg { flex: 1; height: 64px; }
  .hvr2 { width: 60px; height: 60px; flex: none; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(closest-side, #fff 76%, transparent 78%), conic-gradient(#6172F3 0 .78turn, #E0EAFF 0); } .hvr2 b { font: 700 16px/1 Manrope, Roboto, sans-serif; color: #344054; }
  /* Home: the three folder pictures at one optical size (Today's art fills its frame more) */
  .hvf span:first-child img { width: 20px; height: 20px; }
  /* Progress: Metabolic Score ring and its four scores, then Vitals cards */
  .hvpg { gap: 8px !important; } .hvms { display: flex; align-items: center; gap: 10px; }
  .hvms .ring { position: relative; flex: none; width: 52px; height: 52px; display: grid; place-items: center; } .hvms .ring img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hvms .ring b { position: relative; font: 700 14px/1 'Playfair Display', Georgia, serif; color: #101828; }
  .hvms .sc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; flex: 1; } .hvms .sc span { height: 34px; border-radius: 8px; display: grid; place-items: center; font: 700 12px/1 'Playfair Display', Georgia, serif; color: #344054; }
  .hvms .d { background: #ECFDF3; box-shadow: inset 0 0 0 1px #A6F4C5; } .hvms .d i { width: 8px; height: 8px; border-radius: 50%; background: #12B76A; }
  .hvms .h { background: #FFFAEB; box-shadow: inset 0 0 0 1px #FEDF89; } .hvms .w { background: #ECFDFF; box-shadow: inset 0 0 0 1px #A5F0FC; } .hvms .p { background: #EEF4FF; box-shadow: inset 0 0 0 1px #C7D7FE; }
  .hvvt { display: flex; align-items: center; gap: 8px; } .hvvt .ic { flex: none; width: 26px; height: 26px; border-radius: 7px; background: #D1FADF; display: grid; place-items: center; } .hvvt .ic img { width: 16px; height: 16px; object-fit: contain; }
  .hvvt .tx, .hvmc .tx { flex: 1; display: grid; gap: 4px; } .hvvt b, .hvmc b { font: 600 11px/14px Roboto, sans-serif; color: #475467; } .hvvt .tx i, .hvmc .tx i { display: block; height: 5px; border-radius: 3px; background: #EAECF0; }
  /* two-up mini cards on the tint, cropped at the right and bottom (Progress, More) */
  .hv:has(.hvms2), .htc-b .hv:has(.hvms2) { height: 150px; }
  .hv > .hvduo { left: 18px; right: auto; top: 16px; bottom: -16px; display: flex; gap: 10px; padding: 0; background: none; border: 0; border-radius: 0; }
  .hvcd { flex: none; width: 138px; padding: 10px 12px; border-radius: 14px; background: #fff; box-shadow: inset 0 0 0 1px rgba(16,24,40,.06); display: flex; flex-direction: column; }
  .hvcd > small { font: 600 10px/14px Roboto, sans-serif; color: #667085; letter-spacing: .2px; }
  .hvms2 { align-items: center; } .hvms2 > small { align-self: flex-start; }
  .hvms2 .ring { position: relative; width: 58px; height: 58px; margin: 6px 0 10px; display: grid; place-items: center; } .hvms2 .ring img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hvms2 .ring b { position: relative; font: 700 16px/1 'Playfair Display', Georgia, serif; color: #101828; }
  .hvms2 .sc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; width: 100%; }
  .hvms2 .sc i { height: 24px; border-radius: 6px; display: grid; place-items: center; font: 700 10px/1 'Playfair Display', Georgia, serif; font-style: normal; color: #344054; }
  .hvms2 .sc .d { background: #ECFDF3; box-shadow: inset 0 0 0 1px #A6F4C5; } 
  .hvms2 .sc .h { background: #FFFAEB; box-shadow: inset 0 0 0 1px #FEDF89; } .hvms2 .sc .w { background: #ECFDFF; box-shadow: inset 0 0 0 1px #A5F0FC; } .hvms2 .sc .p { background: #EEF4FF; box-shadow: inset 0 0 0 1px #C7D7FE; }
  .hvvi { gap: 9px; } .hvvi .hvvt .tx { gap: 4px; } .hvvi .ic { width: 24px; height: 24px; }
  .hvduo.hvmo2 { gap: 8px; } .hvmc2 { width: 92px; gap: 6px; padding: 9px 10px 0; overflow: hidden; } .hvmc2 b { font: 600 10.5px/13px Roboto, sans-serif; color: #344054; min-height: 26px; }
  .hvmc2 img { display: block; width: calc(100% + 20px); height: 86px; margin: 0 -10px; object-fit: cover; object-position: center top; border-top: 1px solid #F2F4F7; } .hvmc2.k-s img { object-fit: contain; border: 0; padding: 4px 6px 10px; } .hvmc2.k-l img { object-position: left top; } .hvmc2.k-f img { object-position: center 22%; }
  /* Change layout: two mini Todays, folder tabs on top (the chosen one indigo, as on Today), a green swap badge between */
  .hv:has(.hvly), .htc-b .hv:has(.hvly) { height: 140px; }
  .hv > .hvly { left: 16px; gap: 14px; } .hvly .hvcd { width: 136px; gap: 8px; }
  .ly-t { display: flex; gap: 3px; } .ly-t i { flex: 1; height: 24px; display: grid; place-items: center; border-radius: 8px 8px 0 0; border: 1px solid #E4E7EC; border-bottom: 0; color: #98A2B3; }
  .ly-t i.on { border-color: #C7D7FE; background: linear-gradient(180deg, #E0EAFF, #F5F8FF); color: #2D3282; } .ly-t i.on .b { fill: currentColor; fill-opacity: .18; }
  .ly-t svg { width: 13px; height: 13px; } .ly-t img { width: 14px; height: 14px; object-fit: contain; }
  .ly-l { display: flex; flex-direction: column; gap: 8px; margin-top: -4px; padding-top: 8px; border-top: 1px solid #C7D7FE; }
  .ly-l .hvr img { width: 18px; height: 18px; }
  .ly-sw { position: absolute; left: 128px; top: 46px; z-index: 1; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #299D6B; color: #fff; box-shadow: 0 0 0 3px #EEF2FF, 0 4px 10px rgba(41,157,107,.35); }
  .ly-sw svg { width: 16px; height: 16px; }
  /* the three scores, as their screens: the Cloud Drop (its own frame, scaled), then the glass tiles on a faint indigo ground */
  .hv:has(.hs), .htc-b .hv:has(.hs) { height: auto; background: #F6FEF9; margin-bottom: 12px; overflow: hidden; } .htc .hv:has(.hs-move) { background: #F5F8FF; } .htc .hv:has(.hs-mind) { background: #FFFCF5; }   /* a faint pillar tint per score */
  .hv > .hs { position: static; display: flex; flex-direction: column; gap: 6px; padding: 0 !important; border: 0 !important; background: none !important; }
  .hs-drop { position: relative; display: block; height: 94px; overflow: hidden; }
  .hs-drop iframe { position: absolute; left: 50%; top: 4px; width: 358px; height: 264px; border: 0; background: transparent; transform: translateX(-50%) scale(.41); transform-origin: 50% 0; pointer-events: none; }
  .hs-tiles { display: grid; gap: 6px; padding: 8px 8px 12px; border-radius: 16px 16px 0 0; background: linear-gradient(to bottom, #EEF4FF, rgba(238,244,255,0)); }
  .hs-t { position: relative; display: flex; flex-direction: column; height: 58px; padding: 7px 8px; border-radius: 13px; overflow: hidden; background: rgba(255,255,255,.75); box-shadow: inset 0 0 0 1px rgba(164,188,253,.55); }
  .hs-pool { position: absolute; inset: 3px; border-radius: 10px; overflow: hidden; } .hs-pool i { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(to top, #EEF4FF, #C7D7FE); }
  .hs-t > *:not(.hs-pool) { position: relative; }
  .hs-tt { display: flex; align-items: center; gap: 4px; font: 400 10px/13px Roboto, sans-serif; color: #475467; white-space: nowrap; }
  .hs-gl { flex: none; width: 12px; height: 12px; background: linear-gradient(to bottom, #475467, #101828); -webkit-mask: center / contain no-repeat; mask: center / contain no-repeat; }
  .hs-t b { margin-top: auto; font: 700 15px/1 Roboto, sans-serif; color: #2D3282; } .hs-t b small { font: 500 10px/1 Roboto, sans-serif; margin-left: 1px; }
  .hs-t > small { margin-top: 2px; font: 400 9.5px/12px Roboto, sans-serif; color: #475467; white-space: nowrap; }
  .hs-g-workout { -webkit-mask-image: url(/v7/icons/move/activity-filled.svg); mask-image: url(/v7/icons/move/activity-filled.svg); }
  .hs-g-moves { -webkit-mask-image: url(/v7/icons/move/sm/ds-exercise.svg); mask-image: url(/v7/icons/move/sm/ds-exercise.svg); }
  .hs-g-steps { -webkit-mask-image: url(/v7/icons/move/steps-filled.svg); mask-image: url(/v7/icons/move/steps-filled.svg); }
  .hs-g-sleep { -webkit-mask-image: url(/mind/icons/moon.svg); mask-image: url(/mind/icons/moon.svg); }
  .hs-g-care { -webkit-mask-image: url(/mind/icons/care.svg); mask-image: url(/mind/icons/care.svg); }
  /* free users' logging cards: the real Today cards, small and still */
  .hv:has(.fv), .htc-b .hv:has(.fv) { height: auto; background: #FFFAEB; overflow: hidden; }
  .hv > .fv { position: static; display: flex; flex-direction: column; gap: 8px; padding: 10px !important; border: 0 !important; background: none !important; border-radius: 0 !important; }
  .fv-card { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px #EAECF0, 0 1px 2px rgba(16,24,40,.04); }
  .fv-h { display: flex; align-items: center; justify-content: space-between; } .fv-h > b { font: 600 13px/17px Roboto, sans-serif; color: #101828; }
  .fv em.ok { display: inline-flex; align-items: center; gap: 3px; font: 600 10.5px/14px Roboto, sans-serif; font-style: normal; color: #2A805A; background: #ECFDF3; padding: 2px 8px 2px 6px; border-radius: 999px; } .fv em.ok svg { width: 11px; height: 11px; }
  .fv-row, .fv-line { display: flex; align-items: center; gap: 9px; } .fv-line { flex-direction: row; }
  .fv-ic { flex: none; width: 28px; height: 28px; border-radius: 8px; background: #ECFDF3; display: grid; place-items: center; } .fv-ic img { width: 20px; height: 20px; object-fit: contain; }
  .fv-ic.in { background: #EEF4FF; } .fv-ic.in .hs-gl { width: 15px; height: 15px; background: #444CE7; } .fv-ic.au { background: #FFFAEB; } .fv-ic .hs-g-walk { width: 16px; height: 16px; background: #039855; -webkit-mask-image: url(/v7/icons/move/walk.svg); mask-image: url(/v7/icons/move/walk.svg); }
  .fv-w { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; } .fv-w b { font: 500 12px/16px Roboto, sans-serif; color: #101828; } .fv-w small { font: 400 10.5px/14px Roboto, sans-serif; color: #667085; }
  .fv-row > i { font: 500 11px/14px Roboto, sans-serif; font-style: normal; color: #475467; }
  .fv-tiles { margin: 0 -2px; padding: 6px 4px 4px; } .fv-t { height: 46px; } .fv-t b { margin-top: auto; }
  .fv-big { font: 700 22px/1 Roboto, sans-serif; letter-spacing: -.3px; } .fv-big small { font: 400 11.5px Roboto, sans-serif; color: #667085; margin-left: 5px; letter-spacing: 0; }
  .fv-big.in { color: #3538CD; } .fv-big.au { color: #8A6116; }
  .fv-bars { display: flex; align-items: flex-end; gap: 2px; height: 40px; } .fv-bars i { flex: 1; border-radius: 2px 2px 0 0; background: #A4BCFD; } .fv-bars i.z { background: #E4E7EC; border-radius: 1px; }
  .fv-sl { display: flex; gap: 14px; font: 400 10.5px/14px Roboto, sans-serif; color: #475467; } .fv-sl span { display: inline-flex; align-items: center; gap: 4px; } .fv-sl b { font-weight: 600; color: #101828; } .fv-sl .hs-gl { width: 11px; height: 11px; }
  .fv-track { position: relative; height: 8px; border-radius: 4px; background: #F2F4F7; } .fv-track i { position: absolute; left: 20%; width: 52%; top: 0; bottom: 0; border-radius: 4px; background: linear-gradient(90deg, #E7C144, #8A6116); }
  /* Appointments, as the real card */
  .hv:has(.hq-apr), .htc-b .hv:has(.hq-apr) { height: 142px; }
  .hv > .hq-apr { right: 22px; gap: 4px !important; padding: 12px 14px !important; background: #fff !important; box-shadow: 0 1px 2px rgba(16,24,40,.05); overflow: hidden; }
  .hq-apr::after { content: ''; position: absolute; right: -30px; bottom: -40px; width: 110px; height: 118px; background: #D1FADF; opacity: .55; pointer-events: none;
    -webkit-mask: url(a/peacock-mask.svg) center / contain no-repeat; mask: url(a/peacock-mask.svg) center / contain no-repeat; }   /* the real card's faint peacock */
  .hq-at { display: flex; align-items: center; gap: 5px; font: 600 9.5px/12px Roboto, sans-serif; letter-spacing: .4px; color: #DC9A1F; } .hq-at svg { width: 14px; height: 14px; color: #E2A93B; }
  .hq-an { font: 600 14px/18px Roboto, sans-serif; color: #101828; } .hq-al { font: 400 11px/14px Roboto, sans-serif; color: #667085; }
  .hq-aw { display: flex; align-items: center; gap: 4px; font: 400 11px/14px Roboto, sans-serif; color: #475467; } .hq-aw svg { width: 12px; height: 12px; color: #667085; } .hq-aw svg + svg, .hq-aw svg:nth-of-type(2) { margin-left: 8px; }
  .hq-as { align-self: flex-start; margin-top: 3px; padding: 2px 8px; border-radius: 6px; background: #ECFDF3; font: 600 10.5px/15px Roboto, sans-serif; font-style: normal; color: #2A805A; }
  .hq-ach { position: absolute; right: 12px; top: 12px; width: 18px; height: 18px; border-radius: 50%; background: #2A805A; display: grid; place-items: center; } .hq-ach svg { width: 12px; height: 12px; }
  /* Log medicines, as the real Medication Logs screen */
  .hv > .hq-med { gap: 10px !important; padding: 12px 14px !important; background: #FFFFFF !important; }
  .hq-mh { display: flex; align-items: center; justify-content: space-between; } .hq-mh small { font: 600 10px/13px Roboto, sans-serif; letter-spacing: .5px; color: #667085; }
  .hq-mh em { font: 600 10.5px/14px Roboto, sans-serif; font-style: normal; color: #2A805A; background: #D1FADF; padding: 4px 10px; border-radius: 999px; }
  .hq-mc { display: flex; align-items: center; gap: 10px; padding: 10px 10px 10px 10px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px #EAECF0, 0 1px 2px rgba(16,24,40,.05); }
  .hq-mi { flex: none; width: 34px; height: 34px; border-radius: 9px; background: #E0E7FF; color: #444CE7; display: grid; place-items: center; } .hq-mi svg { width: 16px; height: 16px; }
  .hq-mw { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; } .hq-mw b { font: 600 13px/17px Roboto, sans-serif; color: #101828; }
  .hq-mw b u { text-decoration: none; margin-left: 4px; padding: 1px 6px; border-radius: 6px; background: #EEF2FF; font: 500 10.5px/14px Roboto, sans-serif; color: #444CE7; }
  .hq-mw small { display: flex; align-items: center; gap: 4px; font: 500 11px/14px Roboto, sans-serif; color: #344054; } .hq-mw small i { font-style: normal; color: #D0D5DD; } .hq-mw small svg { width: 11px; height: 11px; }
  .hq-bin { flex: none; width: 26px; height: 26px; border-radius: 50%; box-shadow: inset 0 0 0 1px #EAECF0; display: grid; place-items: center; color: #667085; } .hq-bin svg { width: 13px; height: 13px; }
  /* More: its cards, listed */
  .hvmo { gap: 8px !important; } .hvmc { display: flex; align-items: center; gap: 10px; padding: 6px 8px 6px 10px; border-radius: 10px; background: #F9FAFB; box-shadow: inset 0 0 0 1px #F2F4F7; }
  .hvmc img { flex: none; width: 34px; height: 26px; object-fit: contain; }
  .htc-d .hv > span { background: #1D2939; border-color: rgba(255,255,255,.06); }
  /* card v: visual on top (Meet in Gmail, Front) */
  .htc-v .htc { padding: 0; overflow: visible; } .htc-v .hv { border-radius: 20px 20px 0 0; }
  .htc-v .htc.dn::before { background: var(--cb, #fff); } .htc-v .htin { padding: 16px 18px 14px; }
  .htc-v .htx2 { background: rgba(255,255,255,.9); box-shadow: 0 0 0 1px rgba(16,24,40,.06); } .htc-v .htx2 svg { stroke: #475467; }
  .htc-v .htc .htk, .htc-v .htc h4 { margin-right: 0; }
  /* card b: visual below the text, steps as 1 of N with Skip / Back and Continue (Dribbble 1 of 4) */
  .htc-b .htc { padding: 18px 18px 16px; } .htc-b .htc h4 { margin-top: 0; } .htc-b .hv { margin: 0 0 16px; border-radius: 14px; height: 120px; }
  .htc-b .htx2 { background: #F2F4F7; } .htc-b .htx2 svg { stroke: #475467; }
  .htc-b .htfn { flex: 1; font: 400 13px Roboto, sans-serif; color: #667085; }
  .htc-b .htg { height: 38px; padding: 0 14px; border-radius: 12px; box-shadow: inset 0 0 0 1px #D0D5DD; color: #344054; font-weight: 600; }
  /* card m: compact, a small pictogram at the left of the words */
  .htc-m .htc { padding: 14px 14px 12px; } .htc-m .htmw { display: flex; gap: 12px; align-items: flex-start; margin-right: 34px; }
  .htc-m .htmw > img { width: 44px; height: 44px; flex: none; padding: 6px; border-radius: 14px; background: #ECFDF3; object-fit: contain; }
  .htc-m .htc h4 { margin: 0; font-size: 16px; line-height: 22px; } .htc-m .htc p { margin: 2px 0 12px; font-size: 13px; line-height: 18px; } .htc-m .htc .htk, .htc-m .htc h4 { margin-right: 0; }
  .htc-m .htx2 { width: 24px; height: 24px; right: 12px; top: 12px; } .htc-m .htx2 svg { width: 12px; height: 12px; }
  .htc-m .htn { height: 34px; padding: 0 14px; font-size: 13px; }

  /* the welcome bottom sheet (sheet rules: title top left, grey circle X top right, no handle, max 90% height) */
  .htws { position: fixed; left: 50%; bottom: 0; z-index: 2147482303; width: 100%; max-width: 390px; max-height: 90vh; overflow-y: auto; padding: 22px 16px 26px; border-radius: 24px 24px 0 0;
    background: #fff; font-family: Roboto, sans-serif; transform: translate(-50%, 100%); transition: transform .5s ${EASE}; }
  .htws.on { transform: translate(-50%, 0); }
  .htws .x { position: absolute; right: 16px; top: 20px; width: 28px; height: 28px; border: 0; border-radius: 50%; background: #98A2B3; display: grid; place-items: center; cursor: pointer; } .htws .x svg { width: 14px; height: 14px; }
  .htws h3 { margin: 2px 48px 0 0; font: 600 22px/28px "Playfair Display", serif; color: #101828; }
  .htws .sub { margin: 6px 0 16px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  /* the art recreates the app splash from real assets: a light stage, the peacock pattern low behind Milind (his splash photo),
     and the four EM3 squircles in Milky Glass with their pictograms. Milind rises, then the squircles glide out from behind his head into their arc */
  .htws .art { position: relative; height: 292px; margin-bottom: 18px; border-radius: 20px; overflow: hidden; isolation: isolate;
    background: radial-gradient(90% 85% at 50% 100%, #DDF6E9 0%, #EEFBF4 50%, #F7FDFA 100%); }
  .htws .art .pea { position: absolute; left: 50%; bottom: -96px; width: 300px; aspect-ratio: 390 / 420; transform: translateX(-50%); background: #79CCA8; opacity: .3; z-index: 0;
    -webkit-mask: url(a/peacock-mask.svg) center / contain no-repeat, radial-gradient(ellipse closest-side, #000 55%, rgba(0,0,0,.55) 85%, transparent 100%); -webkit-mask-composite: source-in;
    mask: url(a/peacock-mask.svg) center / contain no-repeat, radial-gradient(ellipse closest-side, #000 55%, rgba(0,0,0,.55) 85%, transparent 100%); mask-composite: intersect; }
  .htws .art .mil { position: absolute; left: 50%; bottom: -70px; height: 300px; transform: translateX(-50%); z-index: 2; filter: drop-shadow(0 10px 18px rgba(16,24,40,.14)); }
  .htws .art .sq { position: absolute; left: var(--x); top: var(--y); z-index: 1; width: 78px; height: 78px; border-radius: 22px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    background: linear-gradient(160deg, rgba(255,255,255,.92), rgba(222,247,234,.78)); border: 1px solid rgba(255,255,255,.95);
    box-shadow: 0 12px 24px -10px rgba(42,128,90,.35), inset 0 1px 0 #fff, inset 0 -6px 12px rgba(121,204,168,.18);
    -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); transform: rotate(var(--r)); }
  .htws .art .sq img { width: 38px; height: 38px; object-fit: contain; } .htws .art .sq b { font: 500 11px/14px Roboto, sans-serif; color: #2A805A; }
  .htws.on .art .mil { animation: htMil .7s ${EASE} .25s both; }
  .htws.on .art .sq { animation: htSq .75s ${EASE} both; animation-delay: var(--d); }
  @keyframes htMil { from { opacity: 0; transform: translate(-50%, 60px); } }
  @keyframes htSq { from { opacity: 0; left: 140px; top: 70px; transform: rotate(0) scale(.5); } }
  .htws .htn { display: block; width: 100%; height: 48px; font-size: 16px; box-shadow: 0 6px 0 #2A805A; } .htws .htg { display: block; width: 100%; margin-top: 8px; height: 44px; font-size: 15px; color: #299D6B; font-weight: 600; }
  body.htouring .fab, body.htouring #kfab { pointer-events: none; }
  @media (prefers-reduced-motion: reduce) { .hts, .htc, .htws { transition: opacity .2s linear !important; } .hts, .htws .art * { animation: none !important; } }`;
  document.head.append(st);
  if (!document.querySelector('link[href*="glyph-masks"]')) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/v7/icons/glyph-masks.css' }));   // Protein, Carbs, Fats glyphs

  let CARD = 'b', i = 0, steps = [], x, s, c, dwOpened = false;
  // the side menu: a step with drawer: true opens it (as the ☰ button does) and points at a row inside; leaving the step closes it
  const drawer = on => { const d = document.getElementById('dw'); if (!d || (!on && !dwOpened)) return; d.classList.toggle('on', on); d.setAttribute('aria-hidden', !on); dwOpened = on; };
  const main = () => document.querySelector('main.scroll');
  const tab = t => { if (!t || document.body.dataset.tab === t) return; const b = document.querySelector(`#folders [data-go="${t}"]`); b && b.click(); };
  const end = () => { drawer(false); [x, s, c, document.querySelector('.htws')].forEach(e => e && e.remove()); x = s = c = null;
    document.body.classList.remove('htouring', 'htc-w', 'htc-g', 'htc-d', 'htc-v', 'htc-b', 'htc-m', 'hte-h', 'hte-g'); removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') end(); if (!c) return; if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft' && i) go(i - 1); };
  const CLOSE = '<button class="htx2" data-hs aria-label="Close tour"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>';
  const foot = () => `<div class="htf"><span class="htd">${steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span>${i > 0 ? '<button class="htg" data-hb>Back</button>' : ''}<button class="htn" data-hn>${i < steps.length - 1 ? 'Next' : 'Got it'}</button></div>`;
  const body = S => {
    const n = `<span class="htk">${i + 1} of ${steps.length}</span>`;
    if (CARD === 'g') return `<div class="htgd"><span class="av" aria-hidden="true"></span><div>${n}<h4>${S.t}</h4></div></div><p>${S.b}</p>`;
    if (CARD === 'v') return `${vis(S)}<div class="htin">${n}<h4>${S.t}</h4><p>${S.b}</p>${foot()}</div>`;
    if (CARD === 'b') return `<h4>${S.t}</h4><p>${S.b}</p>${vis(S)}${footB()}`;
    if (CARD === 'm') return `<div class="htmw"><img src="${PIC[S.v] || PIC.today}" alt=""><div>${n}<h4>${S.t}</h4><p>${S.b}</p></div></div>`;
    return `${n}<h4>${S.t}</h4><p>${S.b}</p>`;
  };
  const footB = () => `<div class="htf"><span class="htfn">${i + 1} of ${steps.length}</span>${i > 0 ? '<button class="htg" data-hb>Back</button>' : '<button class="htg" data-hs>Skip</button>'}<button class="htn" data-hn>${i < steps.length - 1 ? 'Continue' : 'Got it'}</button></div>`;
  const card = S => CLOSE + body(S) + (CARD === 'v' || CARD === 'b' ? '' : foot());
  const place = () => {
    const S = steps[i], el = document.querySelector(S.sel); if (!el) return;
    const r = el.getBoundingClientRect(), pad = S.nav ? 2 : S.pill ? 4 : 8, H = innerHeight, vh = Math.min(r.height, H * .46);
    const L = r.left - pad, T = r.top - pad, Wd = r.width + pad * 2, Ht = vh + pad * 2;
    Object.assign(s.style, { width: Wd + 'px', height: Ht + 'px', transform: `translate(${L}px, ${T}px)`, borderRadius: S.nav || S.pill ? '999px' : '22px' }); s.classList.add('on');
    const ch = Math.max(c.offsetHeight, 180), below = T + Ht + ch + 12 < H; c.className = 'htc ' + (below ? 'dn' : 'up');
    const hv = c.querySelector('.hv'); if (hv) c.style.setProperty('--cb', getComputedStyle(hv).backgroundColor);
    c.style.top = below ? T + Ht + 14 + 'px' : 'auto'; c.style.bottom = below ? 'auto' : H - T + 14 + 'px';
    const cr = c.getBoundingClientRect(); c.style.setProperty('--ax', Math.max(26, Math.min(cr.width - 26, r.left + r.width / 2 - cr.left)) + 'px');
    requestAnimationFrame(() => c.classList.add('on'));
  };
  const go = n => {
    if (n >= steps.length) return end(); if (n < 0) return;
    i = n; const S = steps[i];
    if (S.nav) document.body.classList.remove('navhide');
    drawer(!!S.drawer);
    tab(S.tab);
    if (S.seg) { const b = document.querySelector(`.psx .qtab[data-pt="${S.seg}"]`); b && b.click(); }   // open that tab of the program section
    const lk = S.v && ['eat', 'move', 'mind'].includes(S.v) && document.querySelector(S.sel)?.dataset.st === 'lock';   // no plan yet: say when the score starts
    c.classList.remove('on'); setTimeout(() => { c.innerHTML = card(lk ? { ...S, b: S.b + ' Unlocks once your coach sets your plan.' } : S); mountDrop(lk); }, 180);
    const el = document.querySelector(S.sel);
    if (S.top) { const m = main(); m && m.scrollTo({ top: 0, behavior: 'smooth' }); scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (S.lift && el) scrollTo({ top: scrollY + Math.max(0, el.getBoundingClientRect().bottom + 420 - (innerHeight - 80)), behavior: 'smooth' });   // score steps: lift just enough that a ~400px card ends above the tab bar (ponytail: fixed estimate, measure the card if heights vary a lot)
    else if (el && !S.nav) el.scrollIntoView({ block: S.drawer ? 'nearest' : 'center', behavior: 'smooth' });   // inside the side menu: scroll only as far as needed
    setTimeout(place, n === 0 && !S.nav ? 160 : 480);   // the first step does not wait for a scroll
  };
  const click = e => { if (e.target.closest('[data-hn]')) go(i + 1); else if (e.target.closest('[data-hb]')) go(i - 1); else if (e.target.closest('[data-hs]')) end(); };
  function start(o) {
    end(); CARD = ['w', 'g', 'd', 'v', 'b', 'm'].includes(o.card) ? o.card : 'b'; i = 0;   // E, picture below the words, is the default
    const back = document.body.dataset.tab;
    /* steps: 'prog' (the Home tour after onboarding) runs five Program steps in this order (15 Dec):
       Next Actions, Upcoming Consultations, Appointments, Orders, then Your Program */
    /* FTUX per kind of user (16 Dec, home-lab/ftux-variations.html): the steps in order, and words that fit that user ([step, title, body]) */
    // 31 Dec: the welcome sheet, then the top navigation as one step, then one chapter per tab in the order that fits the user:
    // program users Program, Devices, Today; free users Today, Devices, Program; device users Devices, Program, Today. Bottom nav last.
    const PROG = ['prog', 'psp', 'psn', 'psu', 'qap', 'qoh', 'qas', 'qmd', 'live'], END = ['home', 'progress', 'more'];
    const EXP = ['prog', 'Program', 'Explore care programs led by doctors and coaches, made for your health goals.'];
    const EXPL = [EXP, 'qcp', 'qap', 'qoh', 'qmd', 'live'];   // Program for someone without one: explore, then what they can still use
    const FTODAY = [['today', 'Today', 'Log what you eat, how you move and how you feel, and watch your day add up.'], 'feat', 'fmove', 'fmind', 'lay'];
    const ALL = ['nav', ...PROG, 'dev', 'today', 'eat', 'move', 'mind', 'lay', ...END];   // program user; steps this user does not have drop out on their own
    const FT = {
      prog: ['psn', 'psu', 'qoh', ['today', 'Today', 'Log your meals, movement and mood here. Your plan shows up once your coaches assign it.'], 'dev', 'prog'],   // right after onboarding (onboarding.html): what needs them now, then the top tabs (16 Dec)
      pna: ALL,   // program user with Next Actions
      plan: ALL,   // program user, plans assigned, nothing to act on: Next Actions drops out
      free: ['nav', ...FTODAY, 'dev', ...EXPL, ...END],   // free user
      dev: ['nav', ['dev', 'Devices', 'Your connected devices and their latest readings, all in one place.'], ...EXPL, ...FTODAY, ...END] };   // device user without a program: Devices first, where they land
    const SPEC = FT[o.steps], ORDER = SPEC && SPEC.map(x => Array.isArray(x) ? x[0] : x), WORDS = {}; (SPEC || []).forEach(x => { if (Array.isArray(x)) WORDS[x[0]] = { t: x[1], b: x[2] }; });
    const only = ORDER && (S => ORDER.includes(S.v));
    steps = (ORDER ? ORDER.map(v => Object.assign({}, STEPS.find(S => S.v === v), WORDS[v] || {})) : STEPS).filter(S => { if (only && !only(S)) return false; const was = document.body.dataset.tab; if (S.tab) document.body.dataset.tab = S.tab; const el = document.querySelector(S.sel), ok = el && el.getClientRects().length; document.body.dataset.tab = was; return ok && (!S.seg || document.querySelector(`.psx .qtab[data-pt="${S.seg}"]`)); });
    if (ORDER && steps.length !== o.last && (o.try || 0) < 8) return setTimeout(() => start({ ...o, try: (o.try || 0) + 1, last: steps.length }), 250);   // Home may still be drawing (e.g. inside the deck): look again until the count holds, so the tab checks do not flicker for long
    if (!steps.length) return;
    document.body.classList.add('htouring', 'htc-' + CARD, 'hte-' + (o.edge === 'g' ? 'g' : 'h')); addEventListener('keydown', key);
    x = Object.assign(document.createElement('div'), { className: 'htx' }); s = Object.assign(document.createElement('div'), { className: 'hts' });
    document.body.append(x, s);
    const run = () => { x.classList.remove('dim'); c = Object.assign(document.createElement('div'), { className: 'htc' }); c.setAttribute('role', 'dialog'); document.body.append(c); c.addEventListener('click', click); go(0); };
    if (!o.intro) return run();
    const X = '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg>';
    const w = Object.assign(document.createElement('div'), { className: 'htws', innerHTML: `<button class="x" data-skip0 aria-label="Close">${X}</button>
      <h3>Welcome to New GoodFlip</h3><p class="sub">Everything you need for your health, in one place.</p>
      <div class="art" aria-hidden="true"><span class="pea"></span>
        <span class="sq" style="--x:58px;--y:22px;--r:-10deg;--d:.75s"><img src="a/pic-movement.png" alt=""><b>Move</b></span>
        <span class="sq" style="--x:222px;--y:18px;--r:9deg;--d:.85s"><img src="a/pic-mind.png" alt=""><b>Mind</b></span>
        <span class="sq" style="--x:24px;--y:128px;--r:-13deg;--d:.95s"><img src="a/pic-nutrition.png" alt=""><b>Eat</b></span>
        <span class="sq" style="--x:256px;--y:124px;--r:13deg;--d:1.05s"><img src="a/pic-measure.png" alt=""><b>Measure</b></span>
        <img class="mil" src="a/milind-move.webp" alt=""></div>
      <button class="htn" data-go1>Show me around</button>` });
    w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Welcome to New GoodFlip');
    x.classList.add('dim'); document.body.append(w); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on')));
    const close = then => { w.classList.remove('on'); setTimeout(() => { w.remove(); then(); }, 420); };
    w.addEventListener('click', e => { if (e.target.closest('[data-skip0]')) return close(end); if (e.target.closest('[data-go1]')) close(run); });
    x.addEventListener('click', () => document.body.contains(w) && close(end));
  }
  addEventListener('resize', () => c && place());
  addEventListener('message', e => { if (e.data && e.data.t === 'htour') start(e.data); });
  const q = new URLSearchParams(location.search);
  // side menu, Support: Take a quick tour (23 Dec) replays the welcome tour for this kind of user, once the menu has slid away
  document.addEventListener('click', e => { if (!e.target.closest('[data-tour]')) return; const none = q.get('prog') === 'none', k = q.get('hts') || (none ? (q.get('devs') ? 'dev' : 'free') : 'pna');
    setTimeout(() => start({ card: q.get('htc'), edge: q.get('hte'), steps: k === 'prog' ? 'pna' : k }), 380); });
  if (q.get('htour')) addEventListener('load', () => setTimeout(() => start({ card: q.get('htc'), edge: q.get('hte'), intro: q.get('htin') === '1', steps: q.get('hts') }), 100));   // the tour arrives right away (15 Dec)
})();
