/* Coach first-session booking from Your next steps (?cbk=1, set by the onboarding lab's Home moment), drawn from the app screens (9 Dec):
   slots → Confirm your appointment sheet → Appointments with "Appointment booked". Back to Home: the card turns Booked, slides out,
   and Home reloads with that coach under Upcoming, where the new card glows once. Bookings live in sessionStorage for the visit. */
(function () {
  const q = new URLSearchParams(location.search); if (!q.get('cbk') && !q.get('onb')) return;   // onboarding books its mind coach here too (openCoachBook)
  if (!window.toast) document.head.append(Object.assign(document.createElement('script'), { src: 'toast.js' }));
  const KEY = { 'Eat coach': 'nut', 'Move coach': 'phy', 'Mind coach': 'psy' };
  const C = { nut: ['Eat Coach', 'Vrushali Atavale'], phy: ['Move Coach', 'Bhavan Bhavsar'], psy: ['Mind Coach', 'Ananya Iyer'], hab: ['Mind Coach', 'Himval Pandya'] };
  const PH = { nut: 1, phy: 4, psy: 2, hab: 'hab' };   // each coach's photo in home-new/a
  const DAYS = [['Wed', 9], ['Thu', 10], ['Fri', 11], ['Sat', 12], ['Sun', 13], ['Mon', 14], ['Tue', 15]];   // ponytail: today is Wed 9 Dec 2026
  const SL = { MORNING: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'], AFTERNOON: ['12:30 PM', '2:00 PM', '3:30 PM'], EVENING: ['5:00 PM', '5:30 PM', '6:00 PM', '7:30 PM'] };
  const st = document.createElement('style');
  st.textContent = `
  .cb { position: fixed; inset: 0; z-index: 2147482500; max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; background: #F5F7F6; padding-top: 54px; font-family: Roboto, sans-serif; color: #1C211E;
    transform: translateX(100%); transition: transform .34s cubic-bezier(.2,.8,.2,1); } .cb.cbon { transform: none; }
  .cb button { font-family: inherit; cursor: pointer; }
  .cb .cbh { flex: none; display: flex; align-items: center; gap: 14px; height: 56px; padding: 0 18px; background: #fff; border-bottom: 1px solid #E4E9E6; font-size: 20px; } .cb .cbh button { border: 0; background: none; padding: 2px; display: grid; } .cb .cbh svg { width: 26px; height: 26px; }
  .cb .cbh em { margin-left: auto; font-style: normal; font-weight: 600; font-size: 17px; color: #299D6B; }
  .cb .cbb { flex: 1; overflow-y: auto; padding: 18px 18px 24px; }
  .cb .cbl { margin: 0 0 10px; font-size: 13px; font-weight: 500; letter-spacing: .8px; color: #8A918C; }
  .cb .cblang { display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 16px; border: 1px solid #E4E9E6; border-radius: 14px; background: #fff; font-size: 16px; font-weight: 600; }
  .cb .cblang span { margin-left: auto; padding: 3px 10px; border-radius: 99px; background: #E8F5EE; color: #299D6B; font-size: 13px; } .cb .cblang i { border: 6px solid transparent; border-top: 7px solid #555; margin-top: 6px; }
  .cb .cbas { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 14px; background: #EDF5F0; } .cb .cbas span { width: 40px; height: 40px; flex: none; border-radius: 50%; background: #3F9A6B; color: #fff; display: grid; place-items: center; font-size: 15px; font-weight: 700; }
  .cb .cbas p { margin: 0; font-size: 15px; line-height: 21px; color: #344054; } .cb .cbas b { color: #299D6B; font-weight: 600; }
  /* the app's slot screen (15 Dec screenshot): wider day tiles, taller times, the suggest block on the left */
  .cb .cbd button:not(#_) { width: 66px; height: 66px; border-radius: 14px; font-size: 14px; font-weight: 600; } .cb .cbd b:not(#_) { font-size: 19px; }
  .cb .cbs button:not(#_) { height: 44px; border-radius: 12px; font-size: 14px; }
  .cb .cbn:not(#_) { text-align: left; } .cb .cbn b:not(#_) { font-size: 19px; } .cb .cbn p:not(#_) { margin: 6px 0 14px; font-size: 15px; }
  .cb .cbm { display: flex; justify-content: space-between; align-items: baseline; margin: 22px 0 12px; font-size: 16px; font-weight: 700; } .cb .cbm span { color: #299D6B; font-weight: 600; }
  .cb .cbd { display: flex; gap: 8px; overflow-x: auto; margin: 0 -18px; padding: 0 18px 4px; scrollbar-width: none; } .cb .cbd::-webkit-scrollbar { display: none; }
  .cb .cbd button { flex: none; width: 58px; height: 62px; border: 1px solid #E4E9E6; border-radius: 12px; background: #fff; font-size: 13px; color: #333; display: grid; align-content: center; justify-items: center; gap: 0; }
  .cb .cbd b { font-size: 18px; color: #1C211E; } .cb .cbd i { width: 4px; height: 4px; border-radius: 50%; background: #C5CBC8; margin-top: 3px; }
  .cb .cbd .sel { border: 1.5px solid #299D6B; background: #EEF7F2; color: #299D6B; } .cb .cbd .sel b { color: #299D6B; } .cb .cbd .sel i { background: #299D6B; }
  .cb .cbp { margin: 20px 0 10px; font-size: 13px; font-weight: 500; letter-spacing: .8px; color: #8A918C; }
  .cb .cbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } .cb .cbs button { height: 38px; border: 1px solid #E4E9E6; border-radius: 10px; background: #fff; font-size: 13px; font-weight: 600; color: #1C211E; }
  .cb .cbs button.sel { border-color: #299D6B; color: #299D6B; background: #EEF7F2; }
  .cb .cbn { margin-top: 26px; padding-top: 18px; border-top: 1px solid #E4E9E6; text-align: center; } .cb .cbn b { display: block; font-size: 17px; } .cb .cbn p { margin: 4px 0 12px; font-size: 14px; color: #8A918C; }
  .cb .cbn button { padding: 9px 20px; border: 1.5px solid #299D6B; border-radius: 99px; background: none; font-size: 15px; font-weight: 600; color: #299D6B; }
  /* confirm sheet: the lab's sheet rules (title left, grey circle X, no handle) */
  .cb .cbsc { position: absolute; inset: 0; background: rgba(16,24,40,.45); display: flex; align-items: flex-end; animation: cbf .25s ease-out; } .cb .cbsh { width: 100%; padding: 22px 16px 28px; border-radius: 24px 24px 0 0; background: #fff; animation: cbu .32s cubic-bezier(.2,.8,.2,1); }
  @keyframes cbf { from { opacity: 0; } } @keyframes cbu { from { transform: translateY(40px); } }
  .cb .cbsh h3 { position: relative; margin: 0 0 16px; padding-right: 40px; font-size: 19px; font-weight: 700; } .cb .cbsh h3 button { position: absolute; right: 0; top: -2px; width: 28px; height: 28px; border: 0; border-radius: 50%; background: #98A2B3; color: #fff; font-size: 14px; }
  .cb .cbt { border: 1px solid #E7ECE9; border-radius: 12px; } .cb .cbt div { display: flex; justify-content: space-between; gap: 12px; padding: 13px 14px; font-size: 14px; } .cb .cbt div + div { border-top: 1px solid #E7ECE9; } .cb .cbt span { color: #8A918C; } .cb .cbt b { text-align: right; }
  .cb .cbx { margin: 14px 0 16px; font-size: 14px; line-height: 20px; color: #475467; }
  .cb .cbg { display: block; width: 100%; height: 48px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 6px 0 #2A805A; color: #fff; font-size: 16px; font-weight: 600; }
  .cb .cbo { display: block; width: 100%; height: 46px; margin-top: 14px; border: 1px solid #299D6B; border-radius: 12px; background: #fff; box-shadow: 0 5px 0 #D1FADF; color: #299D6B; font-size: 15px; font-weight: 600; }
  /* appointments */
  .cb .cbseg { display: flex; padding: 4px; border-radius: 99px; background: #EEF1EF; } .cb .cbseg span { flex: 1; padding: 9px 0; border-radius: 99px; text-align: center; font-size: 16px; font-weight: 600; color: #98A09B; } .cb .cbseg span.sel { background: #fff; color: #1C211E; box-shadow: 0 1px 3px rgba(0,0,0,.08); } .cb .cbseg em { font-style: normal; color: #299D6B; }
  .cb .cbch { display: flex; gap: 8px; margin: 14px 0 16px; } .cb .cbch span { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border: 1px solid #E4E9E6; border-radius: 99px; background: #fff; font-size: 14px; font-weight: 600; } .cb .cbch i { width: 9px; height: 9px; border-radius: 50%; }
  .cb .cbc { position: relative; overflow: hidden; padding: 16px 16px 16px 52px; border: 1px solid #E7ECE9; border-radius: 14px; background: #fff; animation: cbin .5s cubic-bezier(.2,.8,.2,1); } @keyframes cbin { from { opacity: 0; transform: translateY(10px); } }
  .cb .cbc::after { content: ''; position: absolute; right: -40px; bottom: -40px; width: 150px; height: 150px; border-radius: 50%; background: #EAF5EF; }
  .cb .cbc > * { position: relative; z-index: 1; } .cb .cbc > svg { position: absolute; left: 16px; top: 18px; width: 22px; height: 22px; }
  .cb .cbc small { display: block; font-size: 12px; font-weight: 700; letter-spacing: .5px; color: #299D6B; } .cb .cbc small span { color: #A0A7A3; }
  .cb .cbc b { display: block; margin-top: 6px; font-size: 19px; } .cb .cbc p { margin: 4px 0 8px; font-size: 14px; color: #8A918C; } .cb .cbc .cbw { display: flex; gap: 16px; font-size: 14px; font-weight: 700; } .cb .cbc .cbv { margin-top: 4px; font-size: 14px; color: #8A918C; }
  .cb .cbc .cbtag { display: inline-block; margin-top: 12px; padding: 5px 10px; border-radius: 8px; background: #E8F5EE; color: #299D6B; font-size: 13px; font-weight: 700; }
  .cb .cbc .cbgo { position: absolute; right: 14px; top: 14px; width: 26px; height: 26px; border: 1.5px solid #299D6B; border-radius: 50%; display: grid; place-items: center; color: #299D6B; font-size: 14px; }
  .cb .cbd2 { background: #F6F7F8; padding: 20px; }
  .cb .rc { position: relative; overflow: hidden; display: grid; grid-template-columns: 28px 1fr; gap: 16px; padding: 18px 20px 20px; border: 1px solid #EAECF0; border-radius: 16px; background: #fff; }
  .cb .rc::after { content: ''; position: absolute; right: -70px; bottom: -70px; width: 190px; height: 190px; background: #3FB884; opacity: .12; -webkit-mask: url(a/onb/assets/web/peacock-card.svg) center/contain no-repeat; mask: url(a/onb/assets/web/peacock-card.svg) center/contain no-repeat; pointer-events: none; }
  .cb .rc > div { position: relative; z-index: 1; } .cb .rav { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #F04438; margin-top: 2px; }
  .cb .rk { font: 600 12px/16px Roboto, sans-serif; letter-spacing: .3px; color: #299D6B; } .cb .rn { margin: 8px 0 0; font: 700 19px/25px Roboto, sans-serif; color: #101828; } .cb .rs { margin: 2px 0 10px; font: 400 15px/20px Roboto, sans-serif; color: #667085; }
  .cb .rw { display: flex; gap: 22px; font: 600 15px/20px Roboto, sans-serif; color: #344054; } .cb .rw span { display: inline-flex; align-items: center; gap: 6px; } .cb .rw svg { width: 16px; height: 16px; }
  .cb .rp { margin-top: 8px; padding-left: 22px; font: 400 15px/20px Roboto, sans-serif; color: #667085; } .cb .rt { display: table; margin-top: 12px; padding: 5px 12px; border-radius: 8px; background: #E6FAF1; font: 600 13px/18px Roboto, sans-serif; color: #2A805A; }
  .cb .sc { margin-top: 16px; padding: 20px 22px 8px; border-radius: 20px; background: #fff; box-shadow: 0 2px 8px rgba(16,24,40,.06); } .cb .sc h4 { margin: 0 0 18px; font: 700 18px/24px Roboto, sans-serif; color: #101828; }
  .cb .tl { position: relative; display: grid; grid-template-columns: 30px 1fr; gap: 14px; padding-bottom: 20px; } .cb .tl::before { content: ''; position: absolute; left: 14px; top: 30px; bottom: 0; width: 2px; background: #E4E7EC; } .cb .tl:last-child::before { display: none; }
  .cb .tl .d { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #E4E7EC; background: #fff; display: grid; place-items: center; } .cb .tl.ok .d { border: 0; background: #299D6B; } .cb .tl.ok .d svg { width: 14px; height: 14px; }
  .cb .tl b { display: block; padding-top: 4px; font: 400 17px/22px Roboto, sans-serif; color: #98A2B3; } .cb .tl.ok b { font-weight: 700; color: #101828; } .cb .tl small { display: block; margin-top: 4px; font: 400 14px/18px Roboto, sans-serif; color: #667085; }
  .cb .gh2 { display: block; width: 100%; height: 48px; margin-top: 20px; border: 1px solid #299D6B; border-radius: 12px; background: #fff; box-shadow: 0 5px 0 #D1FADF; color: #299D6B; font: 600 16px Roboto, sans-serif; }
  .cb .cx { display: block; width: 100%; height: 48px; margin-top: 18px; border: 0; border-radius: 12px; background: #D92D20; box-shadow: 0 5px 0 #A51C15; color: #fff; font: 600 16px Roboto, sans-serif; }
  .cb .nt2 { margin: 20px 8px 0; text-align: center; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .cb .cbfoot { flex: none; padding: 12px 16px 28px; background: #fff; border-top: 1px solid #E7ECE9; }
  /* Home: the card that was just booked */
  .r.cbdone { transition: transform .55s cubic-bezier(.4,0,.2,1) .7s, opacity .45s ease .75s; } .r.cbdone.cbgone { transform: translateX(110%); opacity: 0; }
  .r.cbdone .gf-verdict.warn { background: #ECFDF3 !important; color: #039855 !important; border-color: #A6F4C5 !important; }
  .r.cbnew { animation: cbglow 1.8s ease-out .3s 1 both; } @keyframes cbglow { 0% { box-shadow: 0 0 0 0 rgba(41,157,107,.55); } 60% { box-shadow: 0 0 0 10px rgba(41,157,107,0); } 100% { box-shadow: 0 0 0 0 rgba(41,157,107,0); } }`;
  document.head.append(st);
  const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="#1C211E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m6-6-6 6 6 6"/></svg>';
  const ARR = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-4px;margin-left:8px"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
  const store = () => { try { return JSON.parse(sessionStorage.getItem('gfCoachBooked') || '{}'); } catch (e) { return {}; } };

  function open(k, row, cb) {
    const [role, coach] = C[k]; let day = 0, slot = null, scr = 'slots', sheet = false;
    const AS = !((k === 'nut' || k === 'phy') && q.get('coa') === '0');   // coach already assigned: their own availability, no language step (15 Dec)
    const el = document.createElement('div'); el.className = 'cb'; document.body.append(el);
    const draw = () => {
      if (scr === 'slots') el.innerHTML = `<div class="cbh"><button data-cbx aria-label="Back">${BACK}</button>${role}<em>Refresh</em></div><div class="cbb">
        ${AS ? `<div class="cbas"><span>${coach.split(' ').map(w => w[0]).join('')}</span><p>Showing <b>${coach}</b>'s availability, your ${role} for this program.</p></div>` : '<p class="cbl">COACH LANGUAGE</p><div class="cblang">English, Hindi +2<span>4 of 4</span><i></i></div>'}
        <div class="cbm">December 2026 · Today 9<span>Pick a date</span></div>
        <div class="cbd">${DAYS.map(([w, d], i) => `<button data-day="${i}" class="${i === day ? 'sel' : ''}">${i === 0 ? 'Today' : i === 1 ? 'Tmrw' : w}<b>${d}</b><i></i></button>`).join('')}</div>
        ${Object.entries(SL).map(([p, ts]) => `<p class="cbp">${p}</p><div class="cbs">${ts.map(t => `<button data-slot="${t}" class="${t === slot ? 'sel' : ''}">${t}</button>`).join('')}</div>`).join('')}
        <div class="cbn"><b>None of these times work for you?</b><p>Tell us when you're free &amp; we'll open a slot</p><button>Suggest a slot</button></div></div>`
        + (sheet ? `<div class="cbsc" data-cbsc><div class="cbsh"><h3>Confirm your appointment<button data-cbno aria-label="Close">✕</button></h3>
          <div class="cbt"><div><span>When</span><b>${DAYS[day][0]}, ${DAYS[day][1]} Dec · ${slot}</b></div><div><span>Consultation</span><b>${role} · 30 min</b></div>${AS ? '' : '<div><span>Language</span><b>English, Hindi, Tamil, Kannada</b></div>'}</div>
          ${AS ? '<div style="height:18px"></div>' : `<p class="cbx">We'll assign an available ${role} the moment you confirm. They stay your ${role} for the rest of the program.</p>`}
          <button class="cbg" data-cbok>Confirm booking</button><button class="cbo" data-cbno>Pick another time</button></div></div>` : '');
      else {   // booked: straight to that consultation's details page, as the app's diagnostic and doctor pages (15 Dec)
        const I = (d, c, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
        el.innerHTML = `<div class="cbh"><button data-cbx aria-label="Back">${BACK}</button>${role}</div><div class="cbb cbd2">
          <div class="rc"><img class="rav" src="../home-new/a/coach-${PH[k] || 1}.jpg" alt=""><div><div class="rk">${role.toUpperCase()}</div><div class="rn">${coach}</div><div class="rs">${role}</div>
            <div class="rw"><span>${I('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4M8 14h.01"/>', '#344054')}${DAYS[day][0]}, ${DAYS[day][1]} Dec</span><span>${I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', '#344054')}${slot}</span></div>
            <div class="rp">Video consult</div><span class="rt">Confirmed</span></div></div>
          <div class="sc"><h4>Status</h4><div class="tl ok"><span class="d">${I('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '#fff', 3)}</span><div><b>Confirmed</b><small>9 Dec 2026, 4:12 PM</small></div></div><div class="tl"><span class="d"></span><div><b>Consultation completed</b></div></div></div>
          <button class="gh2" data-cbre>Reschedule</button><button class="cx" data-cbre>Cancel appointment</button><p class="nt2">Cancellations are only allowed more than 4 hours before the scheduled appointment time.</p></div>`;
      }
    };
    const close = () => { el.classList.remove('cbon'); setTimeout(() => el.remove(), 360); };
    el.addEventListener('click', e => {
      const t = e.target, c = s => t.closest(s);
      if (c('[data-cbre]')) return window.toast && toast('Not built in the lab yet', 'info');
      if (c('[data-cbx]')) { close(); if (scr === 'done') setTimeout(() => cb ? cb({ coach, role, day: DAYS[day], slot }) : moved(k, row), 380); return; }
      const d = c('[data-day]'); if (d) { day = +d.dataset.day; slot = null; return draw(); }
      const s = c('[data-slot]'); if (s) { slot = s.dataset.slot; sheet = true; return draw(); }
      if (c('[data-cbno]') || t.matches('[data-cbsc]')) { sheet = false; return draw(); }
      if (c('[data-cbok]')) { const b = store(); b[k] = { coach, day: DAYS[day], slot }; sessionStorage.setItem('gfCoachBooked', JSON.stringify(b));
        scr = 'done'; sheet = false; draw(); window.toast && toast('Appointment booked'); }
    });
    draw(); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('cbon')));
  }
  window.openCoachBook = (k, cb) => open(k, null, cb);   // onboarding's mind coach step: cb gets what was booked
  // back on Home: the card says Booked, slides away, and Home comes back with it under Upcoming
  function moved(k, row) {
    const tag = row.querySelector('.gf-verdict.warn'); if (tag) tag.lastChild.textContent = 'Booked';
    row.classList.add('cbdone'); requestAnimationFrame(() => row.classList.add('cbgone'));
    setTimeout(() => { const p = new URLSearchParams(location.search);
      p.set('nxs', (p.get('nxs') || '').split(',').map(x => x.split(':')[0] === k ? k + ':booked' : x).join(',')); p.delete('tour'); p.set('cbjust', k);
      location.replace(location.pathname + '?' + p); }, 1500);
  }
  // window capture runs before Home's own data-book handler, so only this flow opens
  addEventListener('click', e => { const r = e.target.closest && e.target.closest('button.r[data-book]'), k = r && KEY[(r.querySelector('.ey') || {}).textContent];
    if (!k) return; e.preventDefault(); e.stopImmediatePropagation(); open(k, r); }, true);
  addEventListener('load', () => {
    // booked coach cards show what was actually booked; the one just booked glows once in Upcoming
    // the diagnostic test and doctor booked during onboarding read as they were booked there
    const OB = { 'Diagnostic tests': ['Blood sample pickup', 'Sat, 12 Dec, 11 AM–12 PM at home'], 'Doctor': ['Dr. Mohammed Abdul Mujeeb Afzal', 'Wed, 16 Dec, 11:15 AM · Voice call'] };
    document.querySelectorAll('button.r.is-booked').forEach(r => { const o = OB[(r.querySelector('.ey') || {}).textContent]; if (!o) return;
      const n = r.querySelector('.tx b'), sm = r.querySelector('.tx small'); if (n) n.textContent = o[0]; if (sm) sm.lastChild.textContent = o[1]; });
    const b = store(), just = q.get('cbjust');
    document.querySelectorAll('button.r.is-booked').forEach(r => { const k = KEY[(r.querySelector('.ey') || {}).textContent], x = k && b[k]; if (!x) return;
      const n = r.querySelector('.tx b'), s = r.querySelector('.tx small'); if (n) n.textContent = x.coach;
      if (s) s.lastChild.textContent = `${x.day[1] === 10 ? 'Tomorrow' : x.day[0] + ', ' + x.day[1] + ' Dec'}, ${x.slot} · Video call`;
      if (k === just) setTimeout(() => { const tab = document.querySelector('[data-nxseg="u"]'); tab && tab.click(); r.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); r.classList.add('cbnew'); }, 900); });
  });
})();
