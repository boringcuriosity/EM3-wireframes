/* Onboarding layer on the Program tab (new Home only). Off unless ?onb= is set, so Home stays exactly as it is.
   UX and copy: GPO - UX "Onboarding Flow UX and Copy Changes" (8 Dec). Look: the onboarding prototype (Tatvacare-design-team,
   9 Dec) in GoodFlip's own language. Plan header: Figma Program Overview 5419:6271. Three steps, no app step (the user is in the app).
   ?onb= welcome | s0 | checking | lab | sample | ms | report | done   ?obp= diabetes | pcos   ?lang= en | hi
   ponytail: bookings are faked (a short "checking" then booked); the app opens Visit Health and reads statuses from the API. */
(() => {
  const q = new URLSearchParams(location.search), SC = q.get('onb');
  if (!SC || q.get('ver') === 'old') return;
  const B = document.body, $ = s => document.querySelector(s);
  B.dataset.onb = '1';

  // where each scenario starts. lab: todo | checking | booked | sample | report; ms: todo | done; doc: todo | checking | booked
  const START = { welcome: ['todo', 'todo', 'todo', 1], s0: ['todo', 'todo', 'todo'], checking: ['checking', 'todo', 'todo'], lab: ['booked', 'todo', 'todo'],
    sample: ['sample', 'todo', 'todo'], ms: ['booked', 'done', 'todo'], report: ['report', 'done', 'todo'], done: ['report', 'done', 'booked'] }[SC] || ['todo', 'todo', 'todo', 1];
  const st = { lab: START[0], ms: START[1], doc: START[2] };
  const PROG = q.get('obp') === 'pcos'
    ? { icon: 'a/onb/pcos-ribbon.png', name: 'PCOS Management', color: '#F178B6', plan: 'GoodFlip Lite 6+1 Months - PCOS Management', short: 'PCOS care', dates: '9 Dec - 9 Jul' }
    : { logo: '../home-new/a/program-diabetes.png', name: 'Diabetes Management', plan: 'GoodFlip Lite 3 Months - Diabetes Care', short: 'diabetes care', dates: '9 Dec - 9 Mar' };

  const css = `
  body[data-onb][data-tab="prog"] main > [data-sec="program"], body[data-onb][data-tab="prog"] main > [data-sec="next"] { display: none !important; }
  .onb { display: flex; flex-direction: column; }
  body[data-onb] .fab { display: none !important; }   /* no Kaira button during onboarding, for now */
  /* plan header (Figma 5419:6271): a mint band with a notch, centred, not tappable */
  .onb .ph { position: relative; height: 219px; margin-bottom: -6px; text-align: center; padding-top: 44px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 390 219' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='54' x2='0' y2='219' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%23F3FCF8'/%3E%3Cstop offset='1' stop-color='%23E6FAF1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M390 189H316L315.998 189.006H332.158C326.77 189.15 316.881 192.007 311.168 202.177L306.924 213.754C305.768 216.905 302.768 219 299.412 219H90.7656C87.3225 219 84.2658 216.797 83.1768 213.53L75 189H0V0H390V189ZM81 207C76.1923 193.321 64.7455 189.412 58.4355 189.032L57.8418 189.006H75L81 207Z' fill='url(%23g)'/%3E%3C/svg%3E") top center / 100% 100% no-repeat; }
  .onb .ph .act { display: inline-flex; align-items: center; gap: 8px; font: 400 16px/22px Roboto, sans-serif; color: #039855; }
  .onb .ph .act i { width: 10px; height: 10px; border-radius: 50%; background: #039855; }
  .onb .ph .nm { display: flex; justify-content: center; align-items: center; gap: 6px; margin-top: 6px; height: 32px; font: 600 22px/28px Roboto, sans-serif; }
  .onb .ph .nm img { height: 28px; width: auto; } .onb .ph .nm img.lg { height: 30px; }
  .onb .ph .pl { margin-top: 6px; font: 600 17px/24px Roboto, sans-serif; color: #101828; padding: 0 16px; }
  .onb .ph .dt { margin-top: 10px; font: 400 15px/20px Roboto, sans-serif; color: #98A2B3; }
  /* Your next steps */
  .onb .hd { display: flex; align-items: center; gap: 12px; padding: 0 16px 16px; }
  .onb .hd > div:first-child { flex: 1; } .onb .hd h2 { margin: 0; font: 600 26px/32px "Playfair Display", serif; color: #101828; }
  .onb .hd p { margin: 6px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .onb .ring { position: relative; width: 52px; height: 52px; flex-shrink: 0; display: grid; place-items: center; font: 600 15px Roboto, sans-serif; color: #101828; }
  .onb .ring svg { position: absolute; inset: 0; transform: rotate(-90deg); } .onb .ring circle { fill: none; stroke-width: 4; }
  .onb .ring .tr { stroke: #EAECF0; } .onb .ring .pr { stroke: #299D6B; stroke-linecap: round; transition: stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1); }
  /* steps on an indigo line */
  .onb .steps { position: relative; padding: 0 16px 0 44px; display: flex; flex-direction: column; gap: 14px; }
  .onb .steps::before { content: ""; position: absolute; left: 25px; top: 24px; bottom: 40px; width: 2px; border-radius: 2px; background: linear-gradient(#C7D7FE, #E0EAFF); }
  .onb .st { position: relative; }
  .onb .st .dot { position: absolute; left: -26px; top: 22px; width: 16px; height: 16px; border-radius: 50%; background: #fff; border: 2px solid #C7D7FE; }
  .onb .st.is-rec .dot { border-color: #444CE7; box-shadow: 0 0 0 4px #E0EAFF; }
  .onb .st.is-done .dot { border: 0; background: #299D6B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.3l2.3 2.3 4.7-5' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 14px no-repeat; }
  .onb .tg { display: inline-block; margin: 0 0 8px; padding: 3px 10px; border-radius: 8px; background: #444CE7; color: #fff; font: 600 12px/16px Roboto, sans-serif; }
  .onb .cd { position: relative; overflow: hidden; padding: 16px; border-radius: 20px; background: #fff; border: 1px solid #E0EAFF; box-shadow: 2px 2px 0 #C7D7FE; }
  .onb .cd::after { content: ""; position: absolute; right: -40px; top: -40px; width: 170px; height: 170px; background: url(a/onb/peacock-card.svg) center / contain no-repeat; opacity: .14; pointer-events: none; }
  .onb .is-rec .cd { border-color: #C7D7FE; box-shadow: 2px 2px 0 #A4BCFD, 0 12px 24px -16px rgba(68,76,231,.35); }
  .onb .cd .tp { display: flex; align-items: center; gap: 12px; }
  .onb .cd .ic { width: 44px; height: 44px; flex-shrink: 0; border-radius: 12px; background: #F9FAFB; display: grid; place-items: center; } .onb .cd .ic img { width: 32px; height: 32px; object-fit: contain; }
  .onb .cd h3 { margin: 0; font: 600 17px/22px Roboto, sans-serif; color: #101828; }
  .onb .cd .obp { display: inline-flex; align-items: center; gap: 4px; margin-top: 4px; padding: 0 8px; height: 22px; border-radius: 8px; font: 500 12px/22px Roboto, sans-serif; }
  .onb .cd .obp.p-ok { background: #ECFDF3; color: #027A48; box-shadow: inset 0 0 0 1px #A6F4C5; } .onb .cd .obp.p-ok::before { content: "✓"; font-weight: 700; }
  .onb .cd .obp.p-bk { background: #ECFDF3; color: #039855; box-shadow: inset 0 0 0 1px #D1FADF; } .onb .cd .obp.p-bk::before { content: "✓"; font-weight: 700; }
  .onb .cd .obp.p-sc { background: #EEF4FF; color: #3538CD; box-shadow: inset 0 0 0 1px #C7D7FE; }
  .onb .cd .sub { margin: 10px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; } .onb .cd .det { margin: 6px 0 0; font: 500 14px/20px Roboto, sans-serif; color: #101828; }
  .onb .cd .ln { margin: 10px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #344054; } .onb .cd .ln + .ln { margin-top: 2px; color: #667085; }
  .onb .cd .chk { display: flex; align-items: center; gap: 8px; margin: 12px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .onb .cd .chk i { width: 16px; height: 16px; border-radius: 50%; border: 2px solid #D0D5DD; border-top-color: #299D6B; animation: obSpin .9s linear infinite; flex-shrink: 0; }
  @keyframes obSpin { to { transform: rotate(360deg); } }
  .onb .bt { display: inline-flex; align-items: center; gap: 6px; margin-top: 14px; height: 44px; padding: 0 18px; border-radius: 12px; font: 600 15px Roboto, sans-serif; transition: transform .2s ease-out, box-shadow .2s ease-out; }
  .onb .bt.pr { background: #299D6B; color: #fff; box-shadow: 0 5px 0 #2A805A; } .onb .bt.pr:active { transform: translateY(3px); box-shadow: 0 2px 0 #2A805A; }
  .onb .bt.sd { background: #fff; color: #2A805A; border: 1.5px solid #299D6B; box-shadow: 0 4px 0 #A6E3C4; } .onb .bt.sd:active { transform: translateY(3px); box-shadow: 0 1px 0 #A6E3C4; }
  .onb .alldone { margin: 18px 16px 0; padding: 18px 16px; border-radius: 20px; background: linear-gradient(160deg, #E6FAF1, #F3FCF8 60%, #fff); border: 1px solid #CBF0E0; }
  .onb .alldone .av { display: flex; } .onb .alldone .av img { width: 36px; height: 36px; border-radius: 50%; border: 2px solid #fff; margin-right: -8px; object-fit: cover; background: #fff; }
  .onb .alldone h3 { margin: 12px 0 0; font: 600 20px/26px "Playfair Display", serif; color: #101828; } .onb .alldone p { margin: 6px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .onb .alldone .bt { width: 100%; justify-content: center; }
  .onb .cd.flash { animation: obFlash 1.6s ease-out; } @keyframes obFlash { 0% { box-shadow: 0 0 0 3px #299D6B, 2px 2px 0 #C7D7FE; } 100% { box-shadow: 0 0 0 0 transparent, 2px 2px 0 #C7D7FE; } }
  /* sheets: mint, handle line, circle X top right, max 90% */
  .obs-scrim { position: fixed; inset: 0; z-index: 300; background: rgba(16,24,40,.45); opacity: 0; pointer-events: none; transition: opacity .3s; }
  .obs-scrim.on { opacity: 1; pointer-events: auto; }
  .obs { position: fixed; left: 0; right: 0; bottom: 0; z-index: 301; max-width: 390px; margin: 0 auto; max-height: 90%; overflow-y: auto; padding: 10px 16px 30px; border-radius: 24px 24px 0 0;
    background: linear-gradient(#F3FCF8, #fff 140px); transform: translateY(105%); transition: transform .4s cubic-bezier(.2,.8,.2,1); font-family: Roboto, sans-serif; color: #101828; }
  .obs.on { transform: none; }
  .obs .hl { width: 40px; height: 4px; margin: 0 auto 14px; border-radius: 2px; background: #D0D5DD; }
  .obs .x { position: absolute; right: 16px; top: 22px; width: 28px; height: 28px; border-radius: 50%; border: 0; background: #98A2B3; display: grid; place-items: center; cursor: pointer; } .obs .x svg { width: 14px; height: 14px; }
  .obs .sh { display: flex; gap: 12px; padding-right: 40px; } .obs .sh .ic { width: 44px; height: 44px; flex-shrink: 0; border-radius: 12px; background: #fff; box-shadow: 0 1px 3px rgba(16,24,40,.1); display: grid; place-items: center; } .obs .sh .ic img { width: 32px; height: 32px; object-fit: contain; }
  .obs h3 { margin: 0; font: 700 19px/26px Roboto, sans-serif; } .obs .sh p { margin: 4px 0 0; font: 400 15px/22px Roboto, sans-serif; color: #475467; }
  .obs .trust { margin-top: 18px; padding: 14px; border-radius: 16px; background: linear-gradient(135deg, #FFFAEB, #FEF7E0); border: 1px solid #FEDF89; }
  .obs .trust .lk { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; } .obs .trust .lk img { width: 36px; height: 36px; border-radius: 10px; background: #fff; padding: 5px; object-fit: contain; box-shadow: 0 1px 2px rgba(16,24,40,.08); } .obs .trust .lk span { color: #98A2B3; font-size: 14px; }
  .obs .trust p { margin: 0; font: 400 14px/21px Roboto, sans-serif; color: #344054; } .obs .trust b { font-weight: 600; color: #101828; }
  .obs .cap { margin: 18px 0 10px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .obs .labs { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .obs .labs img { height: 26px; width: auto; max-width: 30%; object-fit: contain; }
  .obs .why { margin-top: 16px; padding: 12px 14px; border-radius: 12px; background: #FFFAEB; border-left: 3px solid #F5C451; } .obs .why b { display: block; font: 600 14px/20px Roboto, sans-serif; color: #93370D; } .obs .why span { font: 400 14px/20px Roboto, sans-serif; color: #344054; }
  .obs h4 { margin: 18px 0 10px; font: 600 15px Roboto, sans-serif; }
  .obs .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .obs .tiles div { padding: 12px; border-radius: 12px; background: #F9FAFB; } .obs .tiles b { display: flex; align-items: center; gap: 6px; font: 600 14px Roboto, sans-serif; } .obs .tiles b i { width: 8px; height: 8px; border-radius: 50%; } .obs .tiles span { display: block; margin-top: 4px; font: 400 13px/18px Roboto, sans-serif; color: #667085; }
  .obs .tip { margin-top: 14px; padding: 12px 14px; border-radius: 12px; background: #EEF4FF; } .obs .tip b { display: block; font: 600 14px/20px Roboto, sans-serif; } .obs .tip span { font: 400 14px/20px Roboto, sans-serif; color: #344054; } .obs .tip strong { font-weight: 600; color: #3538CD; }
  .obs .go { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 50px; margin-top: 22px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 6px 0 #2A805A; color: #fff; font: 600 16px Roboto, sans-serif; cursor: pointer; transition: transform .2s ease-out, box-shadow .2s ease-out; }
  .obs .go:active { transform: translateY(4px); box-shadow: 0 2px 0 #2A805A; }
  /* welcome sheet */
  .obs.wel { text-align: center; padding-top: 10px; }
  .obs.wel .gi { width: 64px; height: 64px; margin: 8px auto 0; border-radius: 18px; background: #fff; box-shadow: 0 2px 8px rgba(16,24,40,.08); display: grid; place-items: center; } .obs.wel .gi img { width: 44px; height: 44px; object-fit: contain; }
  .obs.wel .hi { margin-top: 14px; font: 600 16px Roboto, sans-serif; color: #2A805A; }
  .obs.wel .lg { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 14px; font: 400 15px Roboto, sans-serif; color: #344054; }
  .seg { display: inline-flex; padding: 3px; border-radius: 999px; background: #F2F4F7; } .seg button { height: 32px; padding: 0 14px; border: 0; border-radius: 999px; background: none; font: 500 14px Roboto, sans-serif; color: #667085; cursor: pointer; }
  .seg button[aria-pressed="true"] { background: #fff; color: #2A805A; box-shadow: 0 1px 3px rgba(16,24,40,.12); font-weight: 600; }
  .obs.wel .chip { display: inline-flex; align-items: center; gap: 6px; margin-top: 18px; padding: 4px 12px 4px 6px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px #E4E7EC; font: 600 14px Roboto, sans-serif; }
  .obs.wel .chip img { height: 22px; width: auto; } .obs.wel .chip img.lg { height: 20px; }
  .obs.wel h2 { margin: 14px 8px 0; font: 600 28px/36px "Playfair Display", serif; } .obs.wel h2 em { font-style: italic; color: #299D6B; }
  .obs.wel .ln { margin: 10px 8px 0; font: 400 15px/22px Roboto, sans-serif; color: #475467; }
  /* step done toast: top, party popper, title and progress, X, 4 s */
  .obt { position: fixed; left: 50%; top: 62px; z-index: 320; width: calc(100% - 32px); max-width: 358px; display: flex; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 14px;
    background: #fff; border: 1px solid #D0D5DD; border-left: 4px solid #299D6B; box-shadow: 0 12px 24px -8px rgba(16,24,40,.18); transform: translate(-50%, -16px); opacity: 0; pointer-events: none; transition: opacity .25s, transform .35s cubic-bezier(.16,1,.3,1); font-family: Roboto, sans-serif; }
  .obt.on { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
  .obt .em { font-size: 26px; line-height: 1; } .obt.on .em { animation: obPop .6s cubic-bezier(.2,.8,.2,1); } @keyframes obPop { 0% { transform: scale(.3) rotate(-30deg); } 60% { transform: scale(1.15) rotate(8deg); } 100% { transform: none; } }
  .obt div { flex: 1; } .obt b { display: block; font: 600 15px/20px Roboto, sans-serif; color: #101828; } .obt span { font: 400 13px/18px Roboto, sans-serif; color: #667085; }
  .obt button { width: 28px; height: 28px; border: 0; background: none; color: #98A2B3; font-size: 18px; cursor: pointer; }
  @media (prefers-reduced-motion: reduce) { .onb .cd .chk i, .obt .em { animation: none; } }`;
  const sty = document.createElement('style'); sty.textContent = css; document.head.append(sty);

  const X = '<button class="x" data-obx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>';
  const ARR = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const logoChip = PROG.logo ? `<img class="lg" src="${PROG.logo}" alt="${PROG.name}">` : `<img src="${PROG.icon}" alt=""><span style="color:${PROG.color}">${PROG.name}</span>`;
  const nameRow = PROG.logo ? `<img class="lg" src="${PROG.logo}" alt="${PROG.name}">` : `<img src="${PROG.icon}" alt=""><span style="color:${PROG.color}">${PROG.name}</span>`;

  /* the section, first in the Program tab */
  const sec = document.createElement('section');
  sec.className = 'onb'; sec.dataset.in = 'prog'; sec.dataset.sec = 'onb'; sec.dataset.label = 'Onboarding';
  $('main.scroll').prepend(sec);

  const STEPS = [
    { k: 'lab', icon: 'a/onb/lab.png', title: 'Book your lab test', sub: 'A blood test that shows your doctor where your health stands today.', det: 'Report in 24–72 hours', btn: 'Book lab test' },
    { k: 'ms', icon: 'a/onb/metscore.png', title: 'Check your Metabolic Score', sub: 'A few quick questions to see how your metabolism is doing.', det: 'Takes about 2 min', btn: 'Take my score' },
    { k: 'doc', icon: 'a/onb/doctor.png', title: 'Talk to your doctor', sub: 'Your doctor reviews your health and plans your program with you.', det: 'Best booked once your lab report is ready.', btn: 'Book consultation' } ];
  const isDone = k => k === 'lab' ? ['booked', 'sample', 'report'].includes(st.lab) : k === 'ms' ? st.ms === 'done' : st.doc === 'booked';
  const doneN = () => STEPS.filter(s => isDone(s.k)).length;

  function body(s) {
    const v = st[s.k];
    if (v === 'checking') return `<p class="chk"><i></i>Checking your booking. This can take a few minutes.</p>`;
    if (s.k === 'lab' && v === 'booked') return `<p class="ln">Fri, 11 Dec, 11 AM–12 PM</p><p class="ln">Home collection by Thyrocare</p>`;
    if (s.k === 'lab' && v === 'sample') return `<p class="ln">Collected on Fri, 11 Dec</p><p class="ln">Report by Mon, 14 Dec</p>`;
    if (s.k === 'lab' && v === 'report') return `<p class="ln">Your report is ready</p><p class="ln">Collected on Fri, 11 Dec</p>`;
    if (s.k === 'ms' && v === 'done') return `<p class="ln">Your score: 218</p>${st.lab === 'report' ? '' : '<p class="ln">Completes with your lab report</p>'}`;
    if (s.k === 'doc' && v === 'booked') return `<p class="ln">Dr. Ananya Rao, Tue, 15 Dec, 4:30 PM</p><p class="ln">Video call</p>`;
    return null;
  }
  function pill(s) {
    const v = st[s.k];
    if (s.k === 'lab') return { booked: '<span class="obp p-bk">Booked</span>', sample: '<span class="obp p-sc">Sample collected</span>', report: '<span class="obp p-ok">Report ready</span>' }[v] || '';
    if (s.k === 'ms' && v === 'done') return '<span class="obp p-ok">Done</span>';
    if (s.k === 'doc' && v === 'booked') return '<span class="obp p-bk">Booked</span>';
    return '';
  }
  function render() {
    // recommended: lab, then score, then doctor; with a report on file and the score done, the doctor
    const rec = STEPS.find(s => !isDone(s.k) && st[s.k] !== 'checking');
    const n = doneN(), C = 2 * Math.PI * 22;
    sec.innerHTML = `
      <div class="ph"><span class="act"><i></i>Active</span><div class="nm">${nameRow}</div><div class="pl">${PROG.plan}</div><div class="dt">${PROG.dates}</div></div>
      <div class="hd"><div><h2>Your next steps</h2><p>Start with the recommended step, or pick the one that suits you.</p></div>
        <div class="ring" aria-label="${n} of 3 done"><svg viewBox="0 0 52 52"><circle class="tr" cx="26" cy="26" r="22"/><circle class="pr" cx="26" cy="26" r="22" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - n / 3)}"/></svg>${n}/3</div></div>
      <div class="steps">${STEPS.map(s => { const b = body(s), r = rec === s, d = isDone(s.k);
        return `<div class="st${r ? ' is-rec' : ''}${d ? ' is-done' : ''}" id="ob-${s.k}"><span class="dot"></span>${r ? `<span class="tg">${n === 0 && !STEPS.some(x => st[x.k] === 'checking') ? 'Start here' : 'Recommended next'}</span>` : ''}
          <div class="cd"><div class="tp"><span class="ic"><img src="${s.icon}" alt=""></span><div><h3>${s.title}</h3>${pill(s)}</div></div>
          ${b || `<p class="sub">${s.sub}</p><p class="det">${s.det}</p><button class="bt ${r ? 'pr' : 'sd'}" data-obopen="${s.k}">${s.btn}${r ? ARR : ''}</button>`}</div></div>`; }).join('')}</div>
      ${n === 3 ? `<div class="alldone"><div class="av"><img src="a/onb/coach-1.png" alt=""><img src="a/onb/coach-2.png" alt=""><img src="a/onb/coach-3.png" alt=""></div>
        <h3>You're all set. Next, meet your coaches.</h3><p>Book sessions with your diet, exercise and success coaches. They'll build your plan with you.</p>
        <button class="bt pr" data-say="Coach booking opens">Book coach sessions ${ARR}</button></div>` : ''}`;
  }

  /* sheets */
  const scrim = document.createElement('div'); scrim.className = 'obs-scrim'; scrim.dataset.obx = '';
  const sh = document.createElement('div'); sh.className = 'obs'; sh.setAttribute('role', 'dialog');
  document.body.append(scrim, sh);
  const TRUST = `<div class="trust"><div class="lk"><img src="a/onb/gf-mark-2x.png" alt="GoodFlip"><span>×</span><img src="a/onb/lp-visit.png" alt="Visit Health"></div>
    <p>You'll book on <b>Visit Health</b>, our official partner. Their page looks a little different, but you're in the right place.</p></div>`;
  const SHEET = {
    lab: () => `${X}<div class="hl"></div><div class="sh"><span class="ic"><img src="a/onb/lab.png" alt=""></span><div><h3>Book your lab test</h3><p>Your doctor needs this report. It's free with your plan.</p></div></div>
      ${TRUST}<p class="cap">While booking, you'll pick from top labs like these.</p>
      <div class="labs"><img src="a/onb/lp-healthians.png" alt="Healthians"><img src="a/onb/lp-thyrocare.png" alt="Thyrocare"><img src="a/onb/lp-redcliffe.png" alt="Redcliffe Labs"></div>
      <button class="go" data-obgo="lab">Book on Visit Health ${ARR}</button>`,
    ms: () => `${X}<div class="hl"></div><div class="sh"><span class="ic"><img src="a/onb/metscore.png" alt=""></span><div><h3>Check your Metabolic Score</h3><p>One score that shows where your metabolic health stands. Takes about 2 min.</p></div></div>
      <div class="why"><b>Why it matters</b><span>It spots health risks early and shapes your care plan.</span></div>
      <h4>What goes into your score</h4>
      <div class="tiles"><div><b><i style="background:#444CE7"></i>Profile</b><span>You and your family history</span></div><div><b><i style="background:#44E7E7"></i>Wellness</b><span>Your symptoms</span></div>
        <div><b><i style="background:#E7C144"></i>Habits</b><span>Your lifestyle</span></div><div><b><i style="background:#299D6B"></i>Diagnostic</b><span>Added from your lab report</span></div></div>
      <button class="go" data-obgo="ms">Take my score ${ARR}</button>`,
    doc: () => `${X}<div class="hl"></div><div class="sh"><span class="ic"><img src="a/onb/doctor.png" alt=""></span><div><h3>Talk to your doctor</h3><p>Your doctor reviews your health and plans your program with you. It's free with your plan.</p></div></div>
      ${TRUST}<div class="tip"><b>Not sure which specialist to pick?</b><span>Choose <strong>Endocrinologist</strong>. They're the best fit for your program.</span></div>
      <button class="go" data-obgo="doc">Book on Visit Health ${ARR}</button>`,
    welcome: () => `<div class="hl"></div><div class="gi"><img src="a/pic-care-programs.png" alt=""></div><div class="hi">Welcome, Md Shaheer</div>
      <div class="lg">Choose your language <span class="seg" role="group" aria-label="Language"><button data-oblang="en" aria-pressed="${q.get('lang') !== 'hi'}">English</button><button data-oblang="hi" aria-pressed="${q.get('lang') === 'hi'}">हिंदी</button></span></div>
      <div class="chip">${logoChip}</div>
      <h2>Your <em>Doctor-led</em> ${PROG.short} program is ready</h2>
      <p class="ln">Just a few quick steps to get started. We'll guide you through each one.</p>
      <button class="go" data-obx>See my steps ${ARR}</button>` };
  const open = k => { sh.className = 'obs' + (k === 'welcome' ? ' wel' : ''); sh.innerHTML = SHEET[k](); scrim.classList.add('on'); requestAnimationFrame(() => sh.classList.add('on')); };
  const close = () => { sh.classList.remove('on'); scrim.classList.remove('on'); };

  /* toast for the step that just completed, once */
  const T = document.createElement('div'); T.className = 'obt'; T.setAttribute('role', 'status'); document.body.append(T); let tt;
  const toast = title => { T.innerHTML = `<span class="em">🎉</span><div><b>${title}</b><span>${doneN()} of 3 steps done</span></div><button data-obtx aria-label="Close">×</button>`;
    T.classList.remove('on'); void T.offsetWidth; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => T.classList.remove('on'), 4000); };
  const land = (k, title) => { render(); toast(title); const c = document.querySelector('#ob-' + k + ' .cd'); if (c) { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); c.classList.add('flash'); } };

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-obopen]'); if (o) return open(o.dataset.obopen);
    if (e.target.closest('[data-obx]')) return close();
    if (e.target.closest('[data-obtx]')) return T.classList.remove('on');
    const lg = e.target.closest('[data-oblang]'); if (lg) { sh.querySelectorAll('[data-oblang]').forEach(b => b.setAttribute('aria-pressed', b === lg)); return; }   // ponytail: Hindi copy is out of scope (GPO doc); the choice is kept, the copy stays English
    const g = e.target.closest('[data-obgo]'); if (!g) return;
    const k = g.dataset.obgo; close();
    if (k === 'ms') { st.ms = 'done'; return setTimeout(() => land('ms', 'Metabolic Score completed'), 450); }
    st[k] = 'checking'; setTimeout(render, 350);   // back from Visit Health: the booking takes a moment to sync
    setTimeout(() => { st[k] = 'booked'; land(k, k === 'lab' ? 'Lab test booked' : 'Consultation booked'); }, 3200);
  });

  render();
  // open on the Program tab; the welcome sheet greets the first visit
  const pg = document.querySelector('[data-go="prog"]'); if (pg && B.dataset.tab !== 'prog') pg.click();
  if (START[3]) setTimeout(() => open('welcome'), 500);
})();
