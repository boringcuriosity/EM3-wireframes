/* Your Program section, exactly as the live app draws it (v7/home-program-section-variations.html, MyTatvaCore + MyTatva-RN, 25 Nov 2026):
   tabs Your Program · Upcoming Consultations · Next Actions · Live Sessions over one sideways rail. Diabetes Management only (no MySaathi or
   partner CGM). ?pss=a..i picks the scenario from the panel's "Your Program section" group. Replaces the band's chips and rail. */
(function () {
  const band = document.querySelector('[data-sec="program"]'); if (!band) return;
  if (new URLSearchParams(location.search).get('ver') === 'old') return;   // old Home (deck's Home today slide) keeps its original program rail, no Live Sessions card
  if (new URLSearchParams(location.search).get('onb')) return;   // the onboarding layer keeps its own layout; Home after onboarding uses this section
  const q = new URLSearchParams(location.search), S = 'abcdefghijk'.includes(q.get('pss') || '-') ? q.get('pss') : 'a';
  const REF = '../v7/img/home-ref/', IMG = 'https://aztatvaprodstorage.blob.core.windows.net/goodflip/';
  const st = document.createElement('style');
  st.textContent = `
  .psx .qone-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .psx .qtabs { position: relative; display: flex; gap: 10.71px; padding: 10.71px 16px 2px; overflow-x: auto; scrollbar-width: none; scroll-padding-left: 16px; } .psx .qtabs::-webkit-scrollbar { display: none; }
  .psx .qtab { position: relative; flex: none; padding: 5.97px 8.57px; border-radius: 10.97px; border: 1px solid #F2F4F7; background: #F9FAFB; font: 400 13.16px/15.80px Roboto, sans-serif; color: #98A2B3; cursor: pointer; }
  .psx .qtab.qon { background: #fff; border-color: #299D6B; color: #299D6B; font-weight: 700; }
  .psx .qtab .qbg { position: absolute; top: -9.55px; left: -4.29px; width: 17.14px; height: 17.14px; border-radius: 50%; background: #F2F4F7; padding: 1px; box-sizing: border-box; z-index: 10; display: flex; }
  .psx .qtab .qbg b { flex: 1; border-radius: 50%; background: #D92D20; color: #fff; font: 700 10.71px/15px Roboto, sans-serif; text-align: center; letter-spacing: 0; }
  .psx .qtabs { padding-top: 14px; }
  .psx .qlist { position: relative; display: flex; gap: 14px; padding: 0 16px 4.78px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-left: 16px; scrollbar-width: none; } .psx .qlist::-webkit-scrollbar { display: none; }
  .psx .qslot, .psx .qmwrap { flex: none; width: 316.07px; scroll-snap-align: start; }
  .psx .qlist::after, .psx .qtabs::after { content: ''; flex: 0 0 2px; }   /* keeps 16px after the last card and tab */
  .psx .qslot { height: 199.63px; padding: 8px 0 11.94px; box-sizing: border-box; } .psx .qmwrap { display: flex; flex-direction: column; } .psx .qmwrap .qslot { padding-bottom: 0; height: 191.63px; }
  .psx .qcard { height: 100%; box-sizing: border-box; border: 1px solid; border-radius: 19.11px; overflow: hidden; box-shadow: 2px 3px 0 0 #D5D5D5; position: relative; text-align: left; }
  .psx .qcard.qmain { border-color: #299D6B; background: #E6FAF1; display: flex; flex-direction: column; cursor: pointer; }
  .psx .qmain .qtop { flex: 1; position: relative; padding: 10.71px 17.14px; } .psx .qmain .qtop > .qwm { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: .9; } .psx .qmain .qtop > *:not(.qwm) { position: relative; z-index: 3; }
  .psx .qmain .qsrow { display: flex; align-items: center; margin-bottom: 14.33px; } .psx .qmain .qdot { width: 8.57px; height: 8.57px; border-radius: 5.36px; margin: 1.19px 5.36px 0 0; flex: none; }
  .psx .qmain .qstx { flex: 1; font: 400 13.16px/15.80px Roboto, sans-serif; } .psx .qmain .qsrow img { width: 22px; height: 22px; }
  .psx .qmain .qlg { display: block; height: 24.14px; margin: 9.55px 0 7.16px -4.29px; } .psx .qmain .qpn { font: 400 13.16px/15.80px Roboto, sans-serif; color: #1A1C1E; }
  .psx .qmain .qbot { background: #2E9E6F; padding: 9.55px 17.14px; display: flex; align-items: center; } .psx .qmain .qbot span { flex: 1; font: 400 13.16px/15.80px Roboto, sans-serif; color: #fff; }
  .psx .qmain .qbot img { width: 31.07px; height: 25.71px; object-fit: contain; border-radius: 15px; }
  .psx .qshare { display: flex; align-items: center; justify-content: space-between; gap: 6.43px; padding: 4.78px 0 0 2.14px; } .psx .qshare .qm { flex: 1; min-width: 0; font: 400 12.07px/14.26px Roboto, sans-serif; color: #667085; letter-spacing: 0; }
  .psx .qshare .qc { display: flex; align-items: center; gap: 4.29px; flex: none; font: 700 12.07px/14.26px Roboto, sans-serif; color: #299D6B; letter-spacing: 0; } .psx .qshare .qc img { width: 15px; height: 15px; }
  .psx .qcard.qsec { background: #fff; } .psx .qsec .qin { height: 100%; border-radius: 17.55px; overflow: hidden; position: relative; }
  .psx .qsec .qwm2 { position: absolute; right: -8px; bottom: -8.14px; width: 128px; height: 126px; z-index: 1; }
  .psx .qsec .qts { position: relative; z-index: 3; height: 100%; box-sizing: border-box; padding: 10.71px 17.14px; display: flex; flex-direction: column; justify-content: space-between; }
  .psx .qsec .qh { font: 800 15.36px/15.80px Roboto, sans-serif; margin-bottom: 14.33px; } .psx .qsec .qcb { display: flex; flex-direction: column; align-items: flex-start; gap: 19.11px; } .psx .qsec .qcr { display: flex; align-items: center; gap: 8.57px; }
  .psx .qsec .qcr img { height: 34.29px; width: 34.29px; border-radius: 21.43px; object-fit: cover; background: #E4E7EC; } .psx .qsec .qcr img.qwide { width: 83.57px; object-fit: contain; margin-bottom: 4.29px; background: none; border-radius: 0; }
  .psx .qsec .qcl { font: 400 13.16px/15.80px Roboto, sans-serif; color: #667085; } .psx .qsec .qcn { font: 700 17.55px/21.06px Roboto, sans-serif; color: #101828; } .psx .qsec .qcd { font: 400 15.36px/18.43px Roboto, sans-serif; color: #667085; }
  .psx .qsec .qft { font: 400 13.16px/15.80px Roboto, sans-serif; color: #667085; } .psx .qsec .qsh { font: 700 17.55px/21.06px Roboto, sans-serif; color: #101828; margin-bottom: 4.78px; }
  .psx .qsec .qd { font: 400 13.16px/19.75px Roboto, sans-serif; color: #101828; opacity: .55; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .psx .qsec .qcta { align-self: flex-start; margin-top: 16.71px; display: inline-flex; align-items: center; gap: 4.29px; background: #299D6B; padding: 4.78px 12.86px; border-radius: 19.11px; font: 700 13.16px/15.80px Roboto, sans-serif; color: #fff; white-space: nowrap; cursor: pointer; } .psx .qsec .qcta img { width: 14px; height: 14px; }
  /* booked diagnostic test and doctor consultation (home-lab/next-actions-states.html, 15 Dec): today's card, pictogram and name, green chevron, date strip, a step tag */
  .psx .qsec .qts.nx { justify-content: flex-start; gap: 14px; padding: 14px 17px; }
  .psx .nx .nxr { display: flex; align-items: center; gap: 9px; } .psx .nx .nxp { width: 34px; height: 34px; flex: none; border-radius: 50%; background: #F9FAFB; box-shadow: inset 0 0 0 1px #F2F4F7; display: grid; place-items: center; } .psx .nx .nxp img { width: 24px; height: 24px; object-fit: contain; mix-blend-mode: multiply; }
  .psx .nx .nxt { flex: 1; min-width: 0; } .psx .nx .nxl { font: 400 13px/16px Roboto, sans-serif; color: #667085; } .psx .nx .nxn { font: 600 16px/21px Roboto, sans-serif; color: #344054; }
  .psx .nx .nxg { flex: none; align-self: flex-start; width: 22px; height: 22px; border-radius: 50%; background: #299D6B; display: grid; place-items: center; } .psx .nx .nxg svg { width: 13px; height: 13px; }
  .psx .nx .nxf { display: flex; align-items: center; gap: 8px; font: 400 13px/16px Roboto, sans-serif; color: #667085; }
  .psx .nx .nxtag { display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 8px; font: 500 12px/14.4px Roboto, sans-serif; color: #039855; border: .6px solid #039855; background: linear-gradient(112.6deg, #D1FADF 3%, #ECFDF3 20%, #ECFDF3 80%, #D1FADF 97%); } .psx .nx .nxtag svg { width: 11px; height: 11px; }
  .psx .qslot[data-t="n"] .qwm2 { -webkit-mask-image: radial-gradient(circle at 100% 100%, #000 45%, rgba(0,0,0,.35) 75%, transparent 100%); mask-image: radial-gradient(circle at 100% 100%, #000 45%, rgba(0,0,0,.35) 75%, transparent 100%); }   /* Next Actions: the peacock fades out from its corner (15 Dec) */
  .psx .qslot[data-t="n"] .qts { padding-bottom: 16px; }   /* Next Actions: the button sits a little higher (15 Dec) */
  .psx [data-cbk] { cursor: pointer; } .psx [data-cbk] .qcb { gap: 0; } .psx [data-cbk] .qh { max-width: 240px; margin-bottom: 15px; white-space: normal; overflow: visible; text-overflow: clip; line-height: 19px; } .psx [data-cbk] .qd { margin-top: 8px; } .psx [data-cbk] .qcta { margin-top: auto; } .psx [data-cbk] .qts { justify-content: flex-start; }
  .psx .qpic { width: 34.29px; height: 34.29px; flex: none; border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 1px #D1FADF; display: grid; place-items: center; } .psx .qsec .qcr .qpic img { width: 24px; height: 24px; border-radius: 0; background: none; object-fit: contain; }
  .psx .un .qcl { font-weight: 700; font-size: 15px; color: #101828; } .psx .un .qcn { font: 400 13px/16px Roboto, sans-serif; color: #98A2B3; margin-top: 2px; }   /* not assigned: role first, 'Assigned after booking' small below (doc option 3, 15 Dec) */
  .psx .qsbar { display: flex; align-items: stretch; border-radius: 12px; border: 1px solid #FEF1C7; background: #fff; align-self: stretch; } .psx .qsbar > i { width: 12px; flex: none; border-radius: 10px 0 0 10px; background: #E7C144; }
  .psx .qsbar .qct { flex: 1; padding: 8.57px; } .psx .qsbar .qbds { display: flex; gap: 8px; flex-wrap: wrap; }
  .psx .qsbar .qbd { display: flex; align-items: center; gap: 6px; padding: 2.14px 6.43px; border-radius: 8px; background: #FEF1C7; color: #826E2D; font: 700 13.16px/15.80px Roboto, sans-serif; } .psx .qsbar .qbd svg { width: 15px; height: 15px; }
  body[data-psx][data-ver="new"][data-user="member"][data-tab="prog"] [data-sec="refer"] { display: block !important; }   /* the Refer & Earn card stays on with this section; the share line under the card is gone */
  body[data-psx] [data-sec="quick"] { margin-top: -10px !important; }   /* Quick actions sits a little closer to the program section */
  body[data-psx] [data-sec="next"],
  body[data-psx] [data-sec="program"] #chips, body[data-psx] [data-sec="program"] #rail, body[data-psx] [data-sec="program"] .refer { display: none !important; }`;
  document.head.append(st);
  const CAL = '<svg viewBox="0 0 14 14" fill="currentColor"><path d="M12.25 4.958v5.396c0 1.047-.849 1.896-1.896 1.896H3.646A1.896 1.896 0 0 1 1.75 10.354V4.958h10.5ZM10.354 1.75c1.047 0 1.896.849 1.896 1.896v.437H1.75v-.437c0-1.047.849-1.896 1.896-1.896h6.708Z"/></svg>';
  const CLK = '<svg viewBox="0 0 14 14" fill="currentColor"><path d="M1 6.667a5.667 5.667 0 1 1 11.333 0A5.667 5.667 0 0 1 1 6.667ZM6.667 0a6.667 6.667 0 1 0 0 13.333A6.667 6.667 0 0 0 6.667 0Zm-.005 3.099a.5.5 0 0 0-.995.068v4l.005.067a.5.5 0 0 0 .495.433h2.666l.068-.004a.5.5 0 0 0-.068-.996H6.667v-3.5l-.005-.068Z"/></svg>';
  const C = { red: ['#FEF3F2', '#FECDCA'], yel: ['#FFFAEB', '#FEF1C7'], grey: ['#F9FAFB', '#F2F4F7'], grn: ['#ECFDF3', '#A6F4C5'], up: ['#FFFFFF', '#FEF1C7'], live: ['rgba(207,247,211,1)', 'rgba(52,199,89,1)'] };
  const face = n => `<img src="../home-new/a/coach-${n}.jpg" alt="">`;   // the app uses the coach's real photo
  const main = ({ st = 'Active', col = '#039855', share = '' }) => {
    const card = `<div class="qslot"><div class="qcard qmain" data-href="program.html${location.search}"><div class="qtop"><img class="qwm" src="${REF}GoodflipLogoBG.svg" alt=""><div class="qsrow"><span class="qdot" style="background:${col}"></span><span class="qstx qone-line" style="color:${col}">${st}</span><img src="${REF}NavigationArrow.svg" alt=""></div><img class="qlg" src="../home-new/a/program-diabetes.png" alt="Diabetes Management"><div class="qpn qone-line">GoodFlip Lite 3 Months - Diabetes Care</div></div><div class="qbot"><span class="qone-line">Md Shaheer</span><img src="${REF}gf-logo-silver.webp" alt=""></div></div></div>`;
    return share ? `<div class="qmwrap" data-t="p">${card}<div class="qshare"><span class="qm qone-line">${share}</span><span class="qc"><img src="${REF}referral_invite_arrow.webp" alt="">Share</span></div></div>` : card.replace('<div class="qslot">', '<div class="qslot" data-t="p">'); };
  const sec = ({ t, c = 'grey', h = '', tc = '#F57C00', coach = null, sh = '', d = '', cta = '', sb = '', ft = '' }) => { const [bg, b] = C[c];
    const ch = coach ? `<div class="qcb"><div class="qcr">${coach.img}${coach.l || coach.n ? `<div>${coach.l ? `<div class="qcl qone-line">${coach.l}</div>` : ''}${coach.n ? `<div class="qcn qone-line">${coach.n}</div>` : ''}</div>` : ''}</div>${coach.d ? `<div class="qcd qone-line">${coach.d}</div>` : ''}${sb}${ft ? `<div class="qft">${ft}</div>` : ''}</div>` : '';
    return `<div class="qslot" data-t="${t}"><div class="qcard qsec" style="border-color:${b}"><div class="qin" style="background:linear-gradient(${bg},#FFFFFF)"><img class="qwm2" src="${REF}GoodflipSecondaryCard.svg" alt=""><div class="qts">${h ? `<div class="qh qone-line" style="color:${tc}">${h}</div>` : ''}${ch}${sh ? `<div class="qsh qone-line">${sh}</div>` : ''}${d ? `<div class="qd">${d}</div>` : ''}${cta ? `<span class="qcta" data-say="${cta}">${cta}<img src="${REF}ArrowRightIcon.svg" alt=""></span>` : ''}</div></div></div></div>`; };
  const NXCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const NXGO = '<svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6.5 4.5 3.5 3.5-3.5 3.5"/></svg>';
  const nx = o => `<div class="qslot" data-t="u"><div class="qcard qsec" style="border-color:#FEF1C7" role="button" aria-label="${o.n}, ${o.tag}"><div class="qin" style="background:#fff"><img class="qwm2" src="${REF}GoodflipSecondaryCard.svg" alt=""><div class="qts nx">` +
    `<div class="nxr"><span class="nxp"><img src="${o.pic}" alt=""></span><span class="nxt">${o.l ? `<div class="nxl">${o.l}</div>` : ''}<div class="nxn qone-line">${o.n}</div></span><span class="nxg" aria-hidden="true">${NXGO}</span></div>` +
    sbar(o.dt, o.tm) + `<div class="nxf"><span class="nxtag">${NXCK}${o.tag}</span>${o.ft}</div></div></div></div></div>`;
  const COA = q.get('coa') !== '0';
  const firstC = (k, p, img, n, pic) => sec({ t: 'n', c: 'grn', h: `Book your first ${p} Coach consultation`, tc: '#101828', coach: { img: COA ? face(img) : `<span class="qpic"><img src="${pic}" alt=""></span>`, l: `Your ${p} Coach`, n: COA ? n : 'Assigned after booking' }, cta: 'Book consultation' }).replace('<div class="qcard qsec"', `<div class="qcard qsec${COA ? '' : ' un'}" data-cbk="${k}" role="button"`);
  const sbar = (dt, tm) => `<div class="qsbar"><i></i><div class="qct"><div class="qbds"><span class="qbd">${CAL}${dt}</span><span class="qbd">${CLK}${tm}</span></div></div></div>`;
  // cards, by tab (u upcoming, n next actions, l live), copy as the backend sends it
  const K = {
    upZoom: sec({ t: 'u', c: 'up', coach: { img: face(1), l: 'Your Eat Coach', n: 'Vrushali Atavale' }, sb: sbar('12 Dec, 2026', '03:00 PM'), cta: 'Join Your Zoom Session' }),
    upNoLink: sec({ t: 'u', c: 'up', coach: { img: face(4), l: 'Your Move Coach', n: 'Bhavan Bhavsar' }, sb: sbar('14 Dec, 2026', '11:00 AM'), ft: 'Joining link will appear here when the session starts' }),
    // after onboarding: the mind coach call booked during onboarding, same coach and time as onb.js CB (Figma Program Overview 1557:28818, 15 Dec)
    upHab: sec({ t: 'u', c: 'up', coach: { img: '<img src="../home-new/a/coach-hab.jpg" alt="">', l: 'Your Mind Coach', n: 'Himval Pandya' }, sb: sbar('10 Dec, 2026', '10:30 AM'), ft: 'Joining link will appear here when the session starts' }),
    upLab: nx({ pic: 'a/onb/p/04adafdf97d8.png', l: 'Your health check', n: 'Diagnostic test', dt: '12 Dec, 2026', tm: '8:00 AM', tag: 'Booked', ft: 'Home collection' }),   // labelled like the coach and doctor cards (15 Dec)
    // variation B of next-actions-coach-booking.html (15 Dec): today's green journey card, heading, coach row, one line of why, Book session
    // ?coa=0: no coach yet, the pillar pictogram stands in and 'Assigned after booking' sits under the role
    firstNut: firstC('nut', 'Eat', 1, 'Vrushali Atavale', 'a/pic-nutrition.png'),
    firstPhy: firstC('phy', 'Move', 4, 'Bhavan Bhavsar', 'a/pic-movement.png'),
    upDoc: nx({ pic: 'a/onb/p/doctor-consult.png', l: 'Your doctor', n: 'Dr. Mohammed Afzal', dt: '16 Dec, 2026', tm: '11:15 AM', tag: 'Requested', ft: 'Video consult' }),
    upEmpty: sec({ t: 'u', c: 'grey', coach: { img: `<img class="qwide" src="${IMG}noUpcomingSession.webp" alt="" onerror="this.style.visibility='hidden'">` }, sh: 'No upcoming sessions', d: 'It is recommended to connect with your coaches every 15 days for your assessments', cta: 'Book Your Session Now' }),
    due: (img, l, n) => sec({ t: 'n', c: 'red', h: 'Consultation due', tc: '#D92D20', coach: { img: face(img), l, n, d: 'Last Session: 14 days ago' }, cta: 'Your next session is due' }),
    expired: sec({ t: 'n', c: 'grey', h: 'Your program has expired!', tc: '#101828', d: 'Your program has expired. Tap to chat with our team to renew your program', cta: 'Renew Program' }),
    hold: sec({ t: 'n', c: 'yel', h: 'Your Program is on Hold', tc: '#DC6803', d: 'Your Plan will be activated post completion of payment.', cta: 'Complete Payment' }),
    lab: sec({ t: 'n', c: 'grn', h: 'Book Your Diagnostic Test', tc: '#101828', d: 'Your lab results help us understand your current health and create a personalized care plan tailored to you.', cta: 'Book Diagnostic Test' }),
    docReports: sec({ t: 'n', c: 'grn', h: 'Book Your Doctor Consultation', tc: '#101828', d: 'Your doctor will review your reports, explain the findings, and recommend the next steps for your treatment.', cta: 'Book Consultation' }),
    docOnly: sec({ t: 'n', c: 'grn', h: 'Book Your Doctor Consultation', tc: '#101828', d: 'Meet with your doctor to discuss your health, assess your condition, and receive a treatment plan designed for your goals.', cta: 'Book Consultation' }),
    med: sec({ t: 'n', c: 'grn', h: 'Initiate Your Medicine Order', tc: '#101828', d: 'Submit your prescription to order the medication included in your care program.', cta: 'Initiate Medicine Order' }),   // shortened so it fits two lines (15 Dec)
    liveNow: sec({ t: 'l', c: 'live', h: 'Live Now', tc: 'rgba(217,45,32,1)', coach: { img: face(2), l: 'Diabetologist', n: 'Dr. Ritu Mehta' }, d: 'Sweet Smarts: Managing Your Sugar Through the Festive Season with Dr. Ritu Mehta', cta: 'Join Session' }),
    liveNext: sec({ t: 'l', c: 'live', h: 'Upcoming : 12th December', tc: '#101828', coach: { img: face(4), l: 'Physiotherapist', n: 'Dr. Nabil Khan' }, d: 'Move Better, Feel Better: Live Exercise Session with Dr. Nabil Khan', cta: 'View Session' }) };
  const REFER = 'Refer a friend. Get up to 15% cashback as FlipCoins';
  // scenarios: Your Program card, then the cards in backend order; a tab with no cards is dropped
  const SC = {
    a: { main: {}, cards: [K.upEmpty, K.med, K.liveNow, K.liveNext] },   // first visit, lab and doctor booked: book a coach (No upcoming sessions) and start the medicine order; only cards the app has today
    j: { main: {}, cards: [K.upEmpty, K.lab] },
    k: { main: {}, cards: [K.med, K.firstNut, K.firstPhy, K.upHab, K.upLab, K.upDoc, K.liveNext] },   // after onboarding: medicine order, first Eat and Move coach sessions; Upcoming holds the mind coach, diagnostic test and doctor (15 Dec)   // after onboarding: coach, lab and doctor all booked, in that order   // right after onboarding: the mind coach call is booked, the medicine order is next   // new member, lab to book
    b: { main: {}, cards: [K.upEmpty, K.liveNext] },   // lab booked, report not ready: the quiet gap
    c: { main: {}, cards: [K.upEmpty, K.due(1, 'Your Eat Coach', 'Vrushali Atavale'), K.docReports, K.liveNext] },
    d: { main: { st: 'Active · Pause Scheduled' }, cards: [K.upZoom, K.upNoLink, K.due(2, 'Your Mind Coach', 'Ananya Iyer'), K.liveNow, K.liveNext] },
    e: { main: { st: 'Active · Renewal scheduled' }, cards: [K.upZoom, K.med, K.liveNext] },
    f: { main: {}, cards: [K.upEmpty, K.docOnly] },   // doctor-only plan
    g: { main: { st: 'Paused', col: '#DC6803' }, cards: [K.due(1, 'Your Eat Coach', 'Vrushali Atavale')] },   // the app still shows due coaches when paused
    h: { main: { st: 'On Hold', col: '#DC6803' }, cards: [K.upEmpty, K.hold] },
    i: { main: { st: 'Expired', col: '#98A2B3' }, cards: [K.expired] } };
  /* a first session booked here (assess.js → coachflow.js, kept for the visit): its card leaves Next Actions and the coach joins Upcoming */
  const BK = (q.get('bk') || '').split(','), BKD = (() => { try { return JSON.parse(sessionStorage.getItem('gfCoachBooked') || '{}'); } catch (e) { return {}; } })();
  if (S === 'k') [['nut', 'firstNut', 1, 'Your Eat Coach'], ['phy', 'firstPhy', 4, 'Your Move Coach']].forEach(([k, key, img, l]) => { const b = BK.includes(k) && BKD[k]; if (!b) return;
    const c = SC.k.cards; c.splice(c.indexOf(K[key]), 1); c.push(sec({ t: 'u', c: 'up', coach: { img: face(img), l, n: b.coach }, sb: sbar(`${b.day[1]} Dec, 2026`, b.slot), ft: 'Joining link will appear here when the session starts' })); });
  if (S === 'k' && BK.includes('med')) SC.k.cards.splice(SC.k.cards.indexOf(K.med), 1);   // order sent: no dose is AVAILABLE, so the card goes (as E2's rule)
  const sc0 = SC[S], hasNow = sc0.cards.includes(K.liveNow), hasNext = sc0.cards.includes(K.liveNext);
  const ORD = { n: 0, u: 1 }, tOf = c => (c.match(/data-t="(\w)"/) || [])[1];
  const sc = { main: sc0.main, cards: sc0.cards.filter(c => tOf(c) !== 'l').sort((x, y) => ORD[tOf(x)] - ORD[tOf(y)]) }, TABS = [['p', 'Your Program'], ['n', 'Next Actions'], ['u', 'Upcoming Appointments']];   // after onboarding it holds the diagnostic test too   // order: Your Program, Next Actions, Upcoming Consultations   // Live Sessions moved below Your Metabolic Score
  const tcount = t => sc.cards.filter(c => c.includes(`data-t="${t}"`)).length;
  const badge = t => t === 'p' ? 0 : t === 'u' ? sc.cards.filter(c => c.includes('data-t="u"') && !c.includes('No upcoming sessions')).length : tcount(t);
  const tabs = TABS.filter(([t]) => t === 'p' || tcount(t));
  const wrap = document.createElement('div'); wrap.className = 'psx';
  wrap.innerHTML = `<div class="qtabs" role="tablist">${tabs.map(([t, l], i) => `<button class="qtab ${i ? '' : 'qon'}" role="tab" data-pt="${t}">${badge(t) ? `<span class="qbg"><b>${badge(t)}</b></span>` : ''}${l}</button>`).join('')}</div>
    <div class="qlist">${main(sc.main)}${sc.cards.join('')}</div>`;
  band.querySelector('.hi').after(wrap); document.body.dataset.psx = '1';
  if (q.get('bkt') && q.get('bkt') !== 'med') { const k = q.get('bkt'), u = new URLSearchParams(location.search); u.delete('bkt'); history.replaceState(null, '', '?' + u);
    const say = () => window.toast ? toast('Consultation booked successfully') : setTimeout(say, 200); setTimeout(say, 400); }   // back on Home after booking: the toast
  const mark = k => { const u = new URLSearchParams(location.search); u.set('bk', [...new Set([...BK.filter(Boolean), k])].join(',')); u.set('bkt', k); location.replace('?' + u); };   // Home comes back with that card moved on
  wrap.addEventListener('click', e => { const c = e.target.closest('[data-cbk]'); if (c && window.openCoachAssess) { e.stopPropagation(); openCoachAssess(c.dataset.cbk, () => mark(c.dataset.cbk)); return; }
    const m = e.target.closest('.qslot'); if (m && m.querySelector('[data-say="Initiate Medicine Order"]') && window.openMedOrder) { e.stopPropagation(); openMedOrder(() => mark('med')); } }, true);
  // Live Sessions: a slim card below Your Metabolic Score, with only what the app's live cards carry (status, coach photo, role, name,
  // session title, Join or View). ?plv=a slim rows (default) | b title first | c photo tiles | d sideways rail.
  const PAST = q.get('plvs') === 'past' || q.get('lv') === 'past';   // nothing live or upcoming: the latest past session; recordings are not kept, so no play mark (31 Dec, as the live app)
  if (hasNow || hasNext || PAST) {
    const D = [];
    if (hasNow) D.push({ live: true, st: 'Live Now', img: 2, role: 'Diabetologist', name: 'Dr. Ritu Mehta', t: 'Sweet Smarts: Managing Sugar in the Festive Season', cta: 'Join Session' });
    if (hasNext) D.push({ live: false, st: 'Upcoming : 12th December', img: 4, role: 'Physiotherapist', name: 'Dr. Nabil Khan', t: 'Move Better, Feel Better: Live Exercise Session', cta: 'View Session' });
    const V = ['a', 'c', 'e', 'f'].includes(q.get('plv')) ? q.get('plv') : 'd';
    // ?lvpast: how the card says it is over. a ENDED tag (default) | b ENDED over 10 DEC in the tag | c faded photo, date tag | d Last session by the heading | e Held on 10 Dec under the title | f date tag only
    const LP = ['b', 'c', 'd', 'e', 'f'].includes(q.get('lvpast')) ? q.get('lvpast') : 'a';
    if (PAST) D.length = 0, D.push({ past: true, tag: LP === 'a' ? 'ENDED' : LP === 'b' ? 'ENDED<br>10 DEC' : '10 DEC', img: 1, role: 'Eat Coach', name: 'Vrushali Atavale', t: 'Smart Swaps: Eating Well Through the Winter', cta: 'View details' });
    const one = PAST ? D[0] : q.get('plvs') === 'up' || !hasNow ? D[D.length - 1] : D[0];   // one session: live when there is one, else the upcoming one (?plvs=up shows the upcoming state)
    const ph = x => `<img src="../home-new/a/coach-${x.img}.jpg" alt="">`, ARR = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const stl = x => `<span class="lvs ${x.live ? 'on' : ''}">${x.live ? '<i></i>' : ''}${x.st}</span>`;
    const GO = '<img class="lvgo" src="../home-new/a/nav-arrow.svg" alt="">';   // the program card's green circle chevron: the whole card opens the session
    const PLAY = '';   // no recordings are kept: the photo stays a photo
    const REC = LP === 'e' ? '<span class="lvrec">Held on 10 Dec</span>' : '';
    const who = x => `<span class="lvrole">${x.role}</span><b class="lvnm">${x.name}</b><small class="two">${x.t}</small>`;   // coach first, session title as the subtext
    const row = {
      // A. Quiet row: ring on the photo, title then coach
      a: x => `<div class="lvk lva ${x.live ? 'on' : ''}" data-say="${x.cta}">${GO}<span class="lvav">${ph(x)}</span><div class="lvx">${stl(x)}<b>${x.t}</b><small>${x.name} · ${x.role}</small></div></div>`,
      // C. Indigo wash, title first: status, the session title, coach in a small footer
      c: x => `<div class="lvk lvi ${x.live ? 'on' : ''}" data-say="${x.cta}"><span class="lvpk"></span>${GO}${stl(x)}<b class="lvtt two">${x.t}</b><div class="lvf">${ph(x)}<small>${x.name} · ${x.role}</small></div></div>`,
      // D. Square photo with a tag, coach first
      d: x => `<div class="lvk lvm ${x.live ? 'on' : ''}${x.past ? ' past' : ''}" data-say="${x.cta}">${GO}<span class="lvph">${ph(x)}${x.past ? PLAY : ''}<em>${x.live ? '<i></i>LIVE' : x.tag || '12 DEC'}</em></span><div class="lvx">${who(x)}${x.past ? REC : ''}</div></div>`,
      // E. Indigo wash, coach first: round photo with the state ring, role, name, title
      e: x => `<div class="lvk lvi lve2 ${x.live ? 'on' : ''}" data-say="${x.cta}"><span class="lvpk"></span>${GO}${stl(x)}<div class="lvrow"><span class="lvav">${ph(x)}</span><div class="lvx">${who(x)}</div></div></div>`,
      // F. Indigo wash with the square photo: D on the indigo card
      f: x => `<div class="lvk lvi lvm ${x.live ? 'on' : ''}${x.past ? ' past' : ''}" data-say="${x.cta}"><span class="lvpk"></span>${GO}<span class="lvph">${ph(x)}${x.past ? PLAY : ''}<em>${x.live ? '<i></i>LIVE' : x.tag || '12 DEC'}</em></span><div class="lvx">${who(x)}${x.past ? REC : ''}</div></div>` }[['c', 'd', 'e', 'f'].includes(V) ? V : 'a'];
    const SH = ['a', 'b', 'd'].includes(q.get('plsh')) ? q.get('plsh') : 'c', RC = q.get('plrc') === 'n' ? 'n' : 'g';   // D: shadow look, role colour (g dark golden, n neutral)
    const ls = document.createElement('section'); ls.className = 'block'; ls.dataset.in = 'today prog'; ls.dataset.sec = 'plive'; ls.dataset.label = 'Live Sessions'; ls.dataset.sh = SH; ls.dataset.rc = RC;
    ls.dataset.lp = PAST ? LP : '';
    ls.innerHTML = `<h2 class="sec-t lvhd"><span>Live Sessions${PAST && LP === 'd' ? '<em class="lvlast">Last session</em>' : ''}</span><a data-href="live.html${location.search}">View all<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a></h2>` + `<div class="lvc">${row(one)}</div>`;
    const anchor = document.querySelector('[data-sec="score"]'); if (anchor) one.live ? anchor.before(ls) : anchor.after(ls);   // live now goes above Your Metabolic Score, upcoming below
    const ls2 = document.createElement('style'); ls2.textContent = `
      [data-sec="plive"][data-lp="b"] .lvph em { text-align: center; line-height: 13px; padding-top: 3px; padding-bottom: 3px; }
      [data-sec="plive"] .lvdt { color: #667085; font-weight: 400; }
      [data-sec="plive"][data-lp="e"] small.two { -webkit-line-clamp: 1; }
      [data-sec="plive"][data-lp="c"] .lvph img { filter: grayscale(.65) brightness(1.04); opacity: .85; }
      [data-sec="plive"] .lvlast { margin-left: 8px; padding: 2px 8px; border-radius: 999px; background: #F2F4F7; font: 500 12px/18px Roboto, sans-serif; font-style: normal; color: #475467; vertical-align: 2px; }
      [data-sec="plive"] .lvhd { display: flex !important; align-items: center; justify-content: space-between; }
      [data-sec="plive"] .lvhd a { display: inline-flex; align-items: center; gap: 2px; font: 600 14px/20px Roboto, sans-serif; color: #299D6B; cursor: pointer; text-decoration: none; } [data-sec="plive"] .lvhd a svg { width: 16px; height: 16px; }
      [data-sec="plive"] .lvc { display: block !important; margin: 0 16px; padding: 0 !important; background: none !important; border: 0 !important; box-shadow: none !important; border-radius: 0 !important; }
      [data-sec="plive"] .lvx { flex: 1; min-width: 0; display: block !important; }
      [data-sec="plive"] .lvx b, [data-sec="plive"] .lvt b { display: block; margin-top: 2px; font: 500 15px/21px Roboto, sans-serif; color: #101828; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      [data-sec="plive"] b.two { overflow: hidden; white-space: normal; display: -webkit-box !important; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
      [data-sec="plive"] small { display: block; margin-top: 2px; font: 400 13px/18px Roboto, sans-serif; color: #667085; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      [data-sec="plive"] .lvs { display: inline-flex; align-items: center; gap: 6px; font: 500 12px/16px Roboto, sans-serif; color: #667085; } [data-sec="plive"] .lvs.on { color: #D92D20; }
      [data-sec="plive"] .lvs i { width: 6px; height: 6px; border-radius: 50%; background: #F04438; animation: lvp 1.8s ease-out infinite; }
      @keyframes lvp { 0% { box-shadow: 0 0 0 0 rgba(240,68,56,.45); } 70% { box-shadow: 0 0 0 6px rgba(240,68,56,0); } 100% { box-shadow: 0 0 0 0 rgba(240,68,56,0); } }
      [data-sec="plive"] .lvb { flex: none; height: 32px; padding: 0 16px; border: 0; border-radius: 999px; background: #299D6B; color: #fff; font: 500 14px Roboto, sans-serif; cursor: pointer; }
      [data-sec="plive"] .lvb.o { background: #ECFDF3; color: #1F7A53; }
      [data-sec="plive"] .lvk { position: relative; overflow: hidden; border-radius: 16px; background: #fff; border: 1px solid #EAECF0; cursor: pointer; }
      [data-sec="plive"] .lvgo { position: absolute; right: 12px; top: 12px; width: 22px; height: 22px; z-index: 2; }
      [data-sec="plive"] .lvk .lvx { padding-right: 26px; }
      [data-sec="plive"] .lvrole { display: block; font: 500 12px/16px Roboto, sans-serif; color: #6172F3; letter-spacing: .1px; }
      [data-sec="plive"] .lvnm { display: block; margin-top: 1px; font: 600 16px/22px Roboto, sans-serif; color: #101828; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      [data-sec="plive"] small.two { margin-top: 4px; white-space: normal; display: -webkit-box !important; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      /* A */
      [data-sec="plive"] .lva { display: flex !important; align-items: center; gap: 12px; padding: 12px 14px; }
      [data-sec="plive"] .lvav { flex: none; width: 46px; height: 46px; padding: 2px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px #C7D7FE; } [data-sec="plive"] .on .lvav { box-shadow: inset 0 0 0 1.5px #F04438; }
      [data-sec="plive"] .lvav img { display: block; width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
      /* indigo wash (C, E, F): a calm indigo card with the faded peacock, as on the pillar cards */
      [data-sec="plive"] .lvi { background: linear-gradient(180deg, #F4F7FF 0%, #FAFBFF 50%, #FFFFFF 100%); border-color: #E0EAFF; }
      [data-sec="plive"] .lvi.lvm { background: linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 60%); }   /* F: the lightest wash */
      [data-sec="plive"] .lvpk { position: absolute; right: 0; top: 0; width: 160px; height: 140px; background: #C7D7FE; opacity: .28; pointer-events: none;
        -webkit-mask: url(a/onb/assets/web/peacock-card.svg) right -95px top -95px / 190px 190px no-repeat, radial-gradient(120px 110px at 100% 0, rgba(0,0,0,.85) 20%, transparent 100%); -webkit-mask-composite: source-in; mask-composite: intersect; }
      [data-sec="plive"] .lvi > *:not(.lvpk):not(.lvgo) { position: relative; }
      /* C */
      [data-sec="plive"] .lvi:not(.lvm):not(.lve2) { display: block !important; padding: 14px 16px; } [data-sec="plive"] .lvtt { margin: 6px 0 12px; padding-right: 20px; font: 500 15px/21px Roboto, sans-serif; color: #101828; }
      [data-sec="plive"] .lvf { display: flex !important; align-items: center; gap: 8px; } [data-sec="plive"] .lvf img { width: 24px; height: 24px; border-radius: 50%; object-fit: cover; } [data-sec="plive"] .lvf small { flex: 1; min-width: 0; margin: 0; }
      /* D, F */
      [data-sec="plive"] .lvm { display: flex !important; align-items: center; gap: 12px; padding: 10px 14px 10px 10px; }
      [data-sec="plive"] .lvph { position: relative; flex: none; width: 72px; height: 72px; } [data-sec="plive"] .lvph img { width: 100%; height: 100%; border-radius: 12px; object-fit: cover; }
      [data-sec="plive"] .lvph em { position: absolute; left: 5px; bottom: 5px; padding: 2px 7px; border-radius: 6px; background: #8A6116; font: 700 11px/15px Roboto, sans-serif; font-style: normal; letter-spacing: .4px; color: #fff; } [data-sec="plive"] .lvm.on .lvph em { background: #F04438; }
      [data-sec="plive"][data-rc="n"] .lvph em { background: #475467; }
      [data-sec="plive"] .lvph em { display: inline-flex; align-items: center; gap: 5px; } [data-sec="plive"] .lvph em i { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: lvblink 1.2s ease-in-out infinite; }
      @keyframes lvblink { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }
      @media (prefers-reduced-motion: reduce) { [data-sec="plive"] .lvph em i { animation: none; } }
      /* role label: dark golden (default) or neutral */
      [data-sec="plive"][data-rc="g"] .lvm .lvrole { color: #8A6116; font-weight: 600; } [data-sec="plive"][data-rc="n"] .lvm .lvrole { color: #667085; font-weight: 500; }
      /* D shadows: a soft lift (default) | b layered float | c design-system offset | d photo glow */
      [data-sec="plive"][data-sh="a"] .lvk { border-color: #EEF0F3; box-shadow: 0 1px 2px rgba(16,24,40,.04), 0 6px 16px -6px rgba(16,24,40,.10); }
      [data-sec="plive"][data-sh="b"] .lvk { border-color: #F2F4F7; box-shadow: 0 1px 1px rgba(16,24,40,.03), 0 4px 8px -2px rgba(16,24,40,.05), 0 16px 32px -12px rgba(16,24,40,.14); }
      [data-sec="plive"][data-sh="c"] .lvk { border-color: #C7D7FE; box-shadow: 2px 2px 0 #C7D7FE; }   /* the action cards: indigo-200 edge, 2px offset */
      [data-sec="plive"][data-sh="d"] .lvk { border-color: #EEF0F3; box-shadow: 0 6px 16px -8px rgba(16,24,40,.12); } [data-sec="plive"][data-sh="d"] .lvph img { box-shadow: 0 8px 16px -6px rgba(138,97,22,.35); }
      /* E */
      [data-sec="plive"] .lve2 { display: block !important; padding: 12px 14px 14px; } [data-sec="plive"] .lvrow { display: flex !important; align-items: center; gap: 12px; margin-top: 10px; } [data-sec="plive"] .lve2 .lvav { width: 52px; height: 52px; }
      /* past: the date tag in neutral grey and a quiet Session ended line (no recordings, so no play mark); the title keeps one line so the card holds its height */
      [data-sec="plive"] .lvm.past .lvph em { background: #475467; }
      [data-sec="plive"] .lvplay { position: absolute; left: 50%; top: 42%; z-index: 1; width: 28px; height: 28px; transform: translate(-50%, -50%); border-radius: 50%; background: rgba(16,24,40,.45); box-shadow: 0 0 0 1.5px rgba(255,255,255,.85); display: grid; place-items: center; -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); }
      [data-sec="plive"] .lvplay svg { width: 16px; height: 16px; margin-left: 1px; } [data-sec="plive"] .lvm.past .lvph em { z-index: 1; }
      [data-sec="plive"] .lvrec { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; font: 500 12.5px/18px Roboto, sans-serif; color: #667085; } [data-sec="plive"] .lvrec svg { width: 15px; height: 15px; }
      @media (prefers-reduced-motion: reduce) { [data-sec="plive"] .lvs i { animation: none; } }`;
    document.head.append(ls2);
  }
  // tap a tab: the rail jumps to its first card; swipe the rail: the tab follows
  const list = wrap.querySelector('.qlist'), on = t => { const row = wrap.querySelector('.qtabs'); wrap.querySelectorAll('.qtab').forEach(b => { b.classList.toggle('qon', b.dataset.pt === t); if (b.dataset.pt === t) row.scrollTo({ left: b.offsetLeft - 16, behavior: 'smooth' }); }); };
  wrap.querySelector('.qtabs').addEventListener('click', e => { const b = e.target.closest('[data-pt]'); if (!b) return; on(b.dataset.pt);
    const c = list.querySelector(`[data-t="${b.dataset.pt}"]`); list.scrollTo({ left: c.offsetLeft - 16, behavior: 'smooth' }); });
  // anything in Next Actions: Home opens with the rail on the first action and that tab on
  { const n = list.querySelector('[data-t="n"]'); if (n) { on('n'); requestAnimationFrame(() => { list.scrollLeft = n.offsetLeft - 16; }); } }
  list.addEventListener('scroll', () => { const x = list.scrollLeft + 40; let cur = 'p'; list.querySelectorAll('[data-t]').forEach(c => { if (c.offsetLeft - 16 <= x) cur = c.dataset.t; }); on(cur); }, { passive: true });
})();
