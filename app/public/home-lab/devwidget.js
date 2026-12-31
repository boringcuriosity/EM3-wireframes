/* Live device data on Today and Program, so CGM and Ring users see their numbers without switching to Devices (?dvw=).
   Shows only for users with a CGM or Ring (?devs=), never on the Devices tab. Tap opens Devices (the lab has no device detail screen).
   Readings are plain values, never judged: no "in range", no status colours. ?dvst=stale previews a missing reading.
   Pictures are the device cards' own (a/dev-cgm.png, dev-ring.png). Values match the Devices tab: 112 mg/dL, heart rate 104 bpm. */
(function () {
  const q = new URLSearchParams(location.search), v = q.get('dvw') === 'off' ? '' : q.get('dvw') || 'c';   // C, pills above the nav, is the default (16 Dec); ?dvw=off hides them
  const devs = (q.get('devs') || '').split(',');
  const cgm = devs.includes('cgm'), ring = devs.includes('ring'), both = cgm && ring;
  if (!v || !(cgm || ring) || q.get('ver') === 'old') return;
  document.body.dataset.dvw = v;
  if (q.get('dvqa')) document.body.dataset.dvqa = q.get('dvqa');   // Q with two devices: fan (default) | split | stack | swap
  if (q.get('dvq')) document.body.dataset.dvq = q.get('dvq');   // Q fill: navy | smoke | ink (default white glass)
  const stale = q.get('dvst') === 'stale';
  const gv = stale ? '---' : '112';
  const arrow = '';   // no trend arrows: plain values only (14 Dec)
  const ic = { cgm: 'a/dev-cgm.png', ring: '../home-new/a/dev-ring.png' };
  const im = d => `<span class="dv-im"><img src="${ic[d]}" alt=""></span>`;
  const val = (d, unit = true) => d === 'cgm'
    ? `<span class="dv-k${stale ? ' st' : ''}">${im('cgm')}<b>${gv}</b>${unit && !stale ? '<small>mg/dL</small>' : ''}${arrow}</span>`
    : `<span class="dv-k">${im('ring')}<b>104</b>${unit ? '<small>bpm</small>' : ''}</span>`;
  const chev = '<svg class="dv-ch" viewBox="0 0 24 24" fill="none" stroke="#98A2B3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m10 7 5 5-5 5"/></svg>';
  const spark = '<svg class="dv-sp" viewBox="0 0 120 32" preserveAspectRatio="none"><defs><linearGradient id="dwf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#299D6B" stop-opacity=".18"/><stop offset="1" stop-color="#299D6B" stop-opacity="0"/></linearGradient></defs><path d="M0 22 C12 21 18 26 28 24 S44 10 56 14 S72 25 84 19 S102 9 116 11 V32 H0Z" fill="url(#dwf)"/><path d="M0 22 C12 21 18 26 28 24 S44 10 56 14 S72 25 84 19 S102 9 116 11" fill="none" stroke="#299D6B" stroke-width="1.6" stroke-linecap="round"/><circle cx="116" cy="11" r="2.8" fill="#299D6B"/></svg>';
  const pulse = '<svg class="dv-sp dv-hr" viewBox="0 0 120 32" preserveAspectRatio="none"><path d="M0 20 H30 L36 20 L40 8 L45 28 L50 14 L54 20 H82 L88 20 L92 6 L97 29 L102 15 L106 20 H120" fill="none" stroke="#6172F3" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  const tile = d => d === 'cgm'
    ? `<span class="dv-t"><span class="hd">${im('cgm')}<small>Glucose</small></span><span class="nv"><b>${gv}</b>${stale ? '<small>14 min ago</small>' : `<small>mg/dL</small>${arrow}`}</span>${stale ? '' : spark}</span>`
    : `<span class="dv-t rg"><span class="hd">${im('ring')}<small>Heart rate</small></span><span class="nv"><b>104</b><small>bpm</small></span>${pulse}</span>`;
  const HTML = {
    // A. Capsule at the end of the greeting row; Milind steps aside while it shows
    a: `<button class="dvw dv-a${both ? ' two' : ''}" aria-label="Open devices">${cgm ? val('cgm', !both) : ''}${ring ? val('ring', !both) : ''}</button>`,
    // B. Widget tiles above Quick actions (iOS widget feel): the number big, a quiet trace under it
    b: `<section class="block dv-b" data-in="today prog"><h2 class="sec-t">Your readings</h2><button class="dvw dv-tw${both ? ' two' : ''}" aria-label="Open devices">${cgm ? tile('cgm') : ''}${ring ? tile('ring') : ''}</button></section>`,
    // C. Live card above the nav and Kaira, as wide as both (Swiggy's live order card); steps away while you scroll down
    c: `<div class="dv-c">${cgm ? `<button class="dvw dv-pl" data-dv="cgm" aria-label="Glucose ${gv} mg/dL, open devices">${val('cgm')}${chev}</button>` : ''}${ring ? `<button class="dvw dv-pl" data-dv="ring" aria-label="Heart rate 104 bpm, open devices">${val('ring')}${chev}</button>` : ''}</div>`,   // one plain pill per device (14 Dec)
    // D. Round bubbles at the top of the page (Oura's rail), scrolls with the page
    d: `<section class="block dv-d" data-in="today prog"><button class="dvw dv-dr" aria-label="Open devices">${cgm ? `<span class="dv-bu"><i><b>${gv}</b>${arrow}</i><small>Glucose</small></span><span class="dv-bu"><i><b>78%</b></i><small>Time in range</small></span>` : ''}${ring ? `<span class="dv-bu rg"><i><b>104</b></i><small>Heart rate</small></span>` : ''}</button></section>`,
    // E. Round gauges floating left above the nav
    e: `<button class="dvw dv-e" aria-label="Open devices">${cgm ? `<span class="dv-gg"><b>${gv}</b><small>mg/dL</small></span>` : ''}${ring ? '<span class="dv-gg rg"><b>104</b><small>bpm</small></span>' : ''}</button>`,
    // K. A round reading among the top bar's icons (chat, bell, profile): the top bar never scrolls away; two devices take turns
    k: `<button class="dvw dv-kp${both ? ' two' : ''}" aria-label="Open devices">${cgm ? `<span><b>${gv}</b><small>mg/dL</small></span>` : ''}${ring ? '<span class="rg"><b>104</b><small>bpm</small></span>' : ''}</button>`,
    // I. Live trace in the greeting: a faint glucose line runs behind "Hi, Md Shaheer" and ends in the reading
    i: `<button class="dvw dv-i" aria-label="Open devices">${spark}<span class="lb">${cgm ? `<b>${gv}</b>${both ? '' : '<small>mg/dL</small>'}${arrow}` : ''}${both ? '<em>·</em>' : ''}${ring ? `<b>104</b>${both ? '' : '<small>bpm</small>'}` : ''}</span></button>`,
    // S. One quiet line of type under the greeting, nothing boxed
    s: `<button class="dvw dv-s" aria-label="Open devices">${cgm ? `<span>Glucose <b>${gv}</b> mg/dL${arrow}</span>` : ''}${both ? '<em>·</em>' : ''}${ring ? '<span>Heart rate <b>104</b> bpm</span>' : ''}</button>`,
    // Q. Peek from the right edge above Kaira (Instagram's Instants): a tilted glass card mostly tucked off screen, showing the device and its number;
    //    it tucks further in while you scroll down and peeks back out when you stop or scroll up. With both, two cards fan out: glucose in front, heart rate tucked behind and above, both numbers readable.
    q: (() => {
      const A = q.get('dvqa') || 'fan';
      const card = (d, cls = '') => `<span class="pk ${d === 'cgm' ? 'cg' : 'rg'} ${cls}"><img src="${ic[d]}" alt=""><b>${d === 'cgm' ? gv : '104'}</b><small>${d === 'cgm' ? (stale ? '' : 'mg/dL') : 'bpm'}</small></span>`;
      const row = d => `<span class="rw"><img src="${ic[d]}" alt=""><b>${d === 'cgm' ? gv : '104'}</b><small>${d === 'cgm' ? (stale ? '' : 'mg/dL') : 'bpm'}</small></span>`;
      if (!both) return `<button class="dvw dv-q" aria-label="Open devices">${card(cgm ? 'cgm' : 'ring')}</button>`;
      // split: one taller card, glucose on top, heart rate below a hairline
      if (A === 'split') return `<button class="dvw dv-q two a-split" aria-label="Open devices"><span class="pk">${row('cgm')}<i class="hl"></i>${row('ring')}</span></button>`;
      // stack: two smaller cards one above the other, a small gap, nothing hidden
      if (A === 'stack') return `<button class="dvw dv-q two a-stack" aria-label="Open devices">${card('ring', 'bk')}${card('cgm')}</button>`;
      // swap: one card that changes between glucose and heart rate every few seconds, two dots say there is more
      if (A === 'swap') return `<button class="dvw dv-q two a-swap" aria-label="Open devices"><span class="pk">${row('cgm')}${row('ring')}<span class="dt"><i></i><i></i></span></span></button>`;
      return `<button class="dvw dv-q two" aria-label="Open devices">${card('ring', 'bk')}${card('cgm')}</button>`;
    })()
  }[v];
  if (!HTML) return;
  const css = document.createElement('style');
  css.textContent = `
  body[data-tab="dev"] .dvw, body[data-tab="dev"] .dv-d, body[data-tab="dev"] .dv-b { display: none !important; }
  body[data-page="progress"] .dv-q, body[data-page="more"] .dv-q { display: none !important; }   /* the Instants peek stays off the Progress and More pages */
  .dvw { font-family: Roboto, sans-serif; color: #101828; cursor: pointer; }
  .dv-ar { width: 13px; height: 13px; color: #475467; flex: none; }
  .dv-k { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
  .dv-im { flex: none; width: 24px; height: 24px; border-radius: 50%; background: #EEF4FF; box-shadow: inset 0 0 0 1px #E0EAFF; display: grid; place-items: center; overflow: hidden; margin-right: 2px; }
  .dv-im img { width: 17px; height: 17px; object-fit: contain; }
  .dv-k b { font: 700 14px/1 Manrope, Roboto, sans-serif; color: #101828; font-variant-numeric: tabular-nums; } .dv-k small { font: 500 11px/1 Roboto, sans-serif; color: #98A2B3; }
  .dv-k.st b { color: #98A2B3; letter-spacing: 1px; }
  .dv-sep { width: 1px; height: 18px; background: #E4E7EC; }
  .dv-ch { width: 18px; height: 18px; margin-left: auto; flex: none; }

  /* A */
  body[data-dvw="a"] .hb .mil, body[data-dvw="i"] .hb .mil, body[data-dvw="s"] .hb .mil { display: none !important; } body[data-dvw="a"] .hb .hello { display: flex; align-items: center; padding-right: 0; }
  .dv-a { margin-left: auto; display: inline-flex; align-items: center; gap: 10px; height: 32px; padding: 0 10px 0 4px; border-radius: 999px; border: 1px solid #EAECF0; background: #fff; box-shadow: 0 1px 2px rgba(16,24,40,.05); }
  .dv-a.two .dv-k + .dv-k { padding-left: 10px; border-left: 1px solid #F2F4F7; }

  /* B. widget tiles */
  .dv-tw { display: grid; grid-template-columns: 1fr; gap: 12px; width: 100%; padding: 10px 16px 0; text-align: left; } .dv-tw.two { grid-template-columns: 1fr 1fr; }
  .dv-t { position: relative; display: flex; flex-direction: column; gap: 10px; min-height: 104px; padding: 12px 12px 0; border-radius: 16px; overflow: hidden;
    background: linear-gradient(180deg, #F5F8FF, #fff 55%); border: 1px solid #E0EAFF; box-shadow: 2px 2px 0 #E0EAFF; }
  .dv-t .hd { display: flex; align-items: center; gap: 6px; } .dv-t .hd small { font: 500 12px/16px Roboto, sans-serif; color: #475467; }
  .dv-t .nv { display: flex; align-items: baseline; gap: 4px; } .dv-t .nv b { font: 700 26px/1 Manrope, Roboto, sans-serif; color: #101828; letter-spacing: -.5px; font-variant-numeric: tabular-nums; }
  .dv-t .nv small { font: 500 12px/1 Roboto, sans-serif; color: #98A2B3; } .dv-t .nv .dv-ar { align-self: center; }
  .dv-t .dv-sp { display: block; width: calc(100% + 24px); height: 30px; margin: auto -12px 0; }
  .dv-tw:not(.two) .dv-t { flex-direction: row; flex-wrap: wrap; align-items: flex-end; min-height: 84px; padding-bottom: 12px; } .dv-tw:not(.two) .dv-t .hd { width: 100%; }
  .dv-tw:not(.two) .dv-t .dv-sp { position: absolute; right: 0; bottom: 0; width: 55%; height: 52px; margin: 0; }
  .dv-sl { display: flex; align-items: flex-end; gap: 3px; height: 30px; margin-top: auto; padding-bottom: 8px; } .dv-sl i { flex: 1; border-radius: 3px 3px 0 0; background: linear-gradient(180deg, #A4BCFD, #E0EAFF); }
  .dv-tw:not(.two) .dv-t.rg .dv-sl { position: absolute; right: 12px; bottom: 0; width: 45%; }

  /* C. live card above nav + Kaira */
  .dv-c { position: fixed; z-index: 49; left: max(16px, calc((100vw - 390px) / 2 + 16px)); bottom: calc(78px + var(--gf-home-h, 0px)); display: flex; gap: 8px; transition: transform .5s cubic-bezier(.32,.72,0,1), opacity .3s ease; }
  .dv-pl { display: inline-flex; align-items: center; gap: 2px; height: 36px; padding: 0 6px 0 6px; border-radius: 999px; border: 1px solid #B2CCFF; background: linear-gradient(180deg, #fff, #F8FAFF); box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(16,24,40,.06), 0 4px 10px -4px rgba(16,24,40,.12); }   /* a crisper indigo stroke and a soft neutral lift over busy cards (31 Dec) */
  .dv-pl .dv-ch { margin-left: 0; width: 16px; height: 16px; }
  body.navhide .dv-c { transform: translate(var(--dvx, 0px), 52px) scale(.8); opacity: 0; pointer-events: none; transition: transform .45s cubic-bezier(.32,.72,0,1), opacity .2s ease .3s; }   /* slides down behind the nav, then goes once tucked */

  /* D. bubbles */
  .dv-d { padding-top: 12px; } .dv-dr { display: flex; gap: 10px; width: 100%; padding: 0 16px; overflow-x: auto; scrollbar-width: none; text-align: center; }
  .dv-bu { display: grid; justify-items: center; gap: 6px; flex: none; width: 76px; } .dv-bu small { font: 500 11px/14px Roboto, sans-serif; color: #667085; white-space: nowrap; }
  .dv-bu i { display: flex; align-items: center; justify-content: center; gap: 2px; width: 64px; height: 64px; border-radius: 50%; font-style: normal; background: linear-gradient(180deg, #fff, #F5F8FF); box-shadow: inset 0 0 0 1px #E0EAFF, 0 2px 6px rgba(16,24,40,.05); }
  .dv-bu b { font: 700 15px/1 Manrope, Roboto, sans-serif; color: #101828; white-space: nowrap; } .dv-bu.rg b { font-size: 13px; } .dv-bu .dv-ar { width: 12px; height: 12px; }

  /* E. gauges */
  .dv-e { position: fixed; z-index: 60; left: max(16px, calc((100vw - 390px) / 2 + 16px)); bottom: calc(78px + var(--gf-home-h, 0px)); display: flex; gap: 8px; transition: transform .5s cubic-bezier(.32,.72,0,1); }
  body.navhide .dv-e { transform: translateY(14px); }
  .dv-gg { display: grid; place-content: center; justify-items: center; width: 52px; height: 52px; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,255,255,.96) 80%, transparent 82%), conic-gradient(from 200deg, #6CE9A6, #299D6B, #6CE9A6); box-shadow: 0 8px 20px -8px rgba(16,24,40,.3); }
  .dv-gg.rg { background: radial-gradient(closest-side, rgba(255,255,255,.96) 80%, transparent 82%), conic-gradient(from 200deg, #C7D7FE, #6172F3, #C7D7FE); }
  .dv-gg b { font: 700 14px/1 Manrope, Roboto, sans-serif; color: #101828; } .dv-gg small { font: 500 9px/1 Roboto, sans-serif; color: #667085; margin-top: 2px; }

  /* K. round reading among the top bar icons */
  .dv-kp { position: relative; display: inline-grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: #fff; flex: none; padding: 0;
    box-shadow: inset 0 0 0 1.5px #E0EAFF, 0 1px 2px rgba(16,24,40,.05); }
  .dv-kp::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 210deg, transparent 0 62%, #299D6B 100%); -webkit-mask: radial-gradient(closest-side, transparent 88%, #000 90%); mask: radial-gradient(closest-side, transparent 88%, #000 90%); }
  .dv-kp span { grid-area: 1 / 1; display: grid; justify-items: center; line-height: 1; } .dv-kp span.rg + span, .dv-kp .rg { } 
  .dv-kp b { font: 800 12px/1 Manrope, Roboto, sans-serif; color: #101828; letter-spacing: -.2px; } .dv-kp small { font: 500 7px/1 Roboto, sans-serif; color: #98A2B3; margin-top: 1px; white-space: nowrap; }
  .dv-kp.two span { animation: dwTurn 8s cubic-bezier(.4,0,.2,1) infinite; } .dv-kp.two span + span { animation-delay: -4s; }
  @keyframes dwTurn { 0%, 42% { opacity: 1; transform: none; } 50%, 92% { opacity: 0; transform: translateY(-4px); } 100% { opacity: 1; transform: none; } }

  /* I. live trace in the greeting */
  body[data-dvw="i"] .hb .hello { position: relative; display: flex; align-items: center; padding-right: 0; }
  .dv-i { margin-left: auto; flex: none; display: inline-flex; align-items: center; gap: 6px; height: 32px; } body[data-dvw="i"] .hb .hello { white-space: nowrap; }
  .dv-i .dv-sp { position: absolute; left: 0; right: 0; top: -6px; width: 100%; height: 40px; opacity: .55; pointer-events: none; }
  .dv-i .dv-sp path:first-of-type { opacity: .6; }
  .dv-i .lb { position: relative; display: inline-flex; align-items: baseline; gap: 3px; padding: 4px 8px; border-radius: 999px; background: rgba(255,255,255,.85); }
  .dv-i .lb b { font: 700 15px/1 Manrope, Roboto, sans-serif; color: #101828; } .dv-i .lb small { font: 500 11px/1 Roboto, sans-serif; color: #98A2B3; } .dv-i .lb em { font-style: normal; color: #D0D5DD; margin: 0 4px; }
  .dv-i .lb .dv-ar { align-self: center; }

  /* S. one quiet line */
  .dv-s { display: flex; align-items: center; gap: 8px; margin: 4px 16px 0; font: 400 13px/18px Roboto, sans-serif; color: #667085; }
  .dv-s span { display: inline-flex; align-items: center; gap: 3px; } .dv-s b { font: 700 13px/18px Manrope, Roboto, sans-serif; color: #101828; } .dv-s em { font-style: normal; color: #D0D5DD; }
  body.stuck .dv-s { display: none; }

  /* Q. Instants-style peek */
  .dv-q { position: fixed; z-index: 60; right: max(0px, calc((100vw - 390px) / 2)); bottom: calc(124px + var(--gf-home-h, 0px)); width: 92px; height: 104px; padding: 0; overflow: visible; background: none;
    transform: translateX(46px) rotate(-8deg); transform-origin: 100% 100%; transition: transform .6s cubic-bezier(.32,.72,0,1); }
  .dv-q .pk { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 4px; padding: 0 0 0 12px; border-radius: 22px;
    background: linear-gradient(160deg, rgba(255,255,255,.96), rgba(245,248,255,.9)); -webkit-backdrop-filter: blur(16px) saturate(1.6); backdrop-filter: blur(16px) saturate(1.6);
    box-shadow: 0 12px 28px -10px rgba(16,24,40,.35), inset 0 0 0 1px #C7D7FE, inset 0 0 0 2px rgba(255,255,255,.9); }
  .dv-q img { width: 22px; height: 22px; object-fit: contain; margin-bottom: 2px; }
  .dv-q b { font: 800 17px/1 Manrope, Roboto, sans-serif; color: #101828; letter-spacing: -.3px; font-variant-numeric: tabular-nums; } .dv-q small { font: 500 9px/1 Roboto, sans-serif; color: #98A2B3; }
  /* two devices: the back card sits higher and tilts a little more, its top half (picture and number) clear of the front card */
  .dv-q.two { height: 104px; } .dv-q .pk.bk { justify-content: flex-start; padding-top: 9px; gap: 3px; transform: translate(16px, -80px) rotate(-6deg); transform-origin: 100% 100%; opacity: .97;
    background: linear-gradient(160deg, rgba(248,250,255,.96), rgba(238,244,255,.92)); transition: transform .6s cubic-bezier(.32,.72,0,1); }
  body.navhide .dv-q.two .pk.bk { transform: translate(12px, -72px) rotate(-4deg); }
  body.navhide .dv-q { transform: translateX(72px) rotate(-8deg); }
  .dv-q:active { transform: translateX(40px) rotate(-6deg); }
  /* Q fills (?dvq=): quiet, minimal, enough contrast to read on a white page */
  body[data-dvq="navy"] .dv-q .pk { background: linear-gradient(160deg, #344054, #1D2939 60%, #101828); box-shadow: 0 12px 28px -10px rgba(16,24,40,.7), inset 0 1px 0 rgba(255,255,255,.12); }
  body[data-dvq="smoke"] .dv-q .pk { background: rgba(16,24,40,.62); -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4); box-shadow: 0 12px 28px -10px rgba(16,24,40,.5), inset 0 0 0 1px rgba(255,255,255,.14); }
  body[data-dvq="ink"] .dv-q .pk { background: #fff; -webkit-backdrop-filter: none; backdrop-filter: none; box-shadow: inset 0 0 0 1px #101828, 3px 3px 0 #101828; }
  body[data-dvq="navy"] .dv-q b, body[data-dvq="smoke"] .dv-q b { color: #fff; } body[data-dvq="navy"] .dv-q small, body[data-dvq="smoke"] .dv-q small { color: rgba(255,255,255,.7); }
  /* two-device arrangements */
  .dv-q .rw { display: flex; flex-direction: column; align-items: flex-start; gap: 3px; }
  .dv-q.a-split { height: 150px; } .dv-q.a-split .pk { justify-content: center; gap: 10px; }
  .dv-q.a-split .hl { display: block; width: 30px; height: 1px; background: currentColor; opacity: .14; font-style: normal; }
  .dv-q.a-stack .pk { height: 82px; inset: auto 0 0 0; } .dv-q.a-stack .pk img { width: 20px; height: 20px; }
  .dv-q.a-stack .pk.bk { transform: translateY(-90px); padding-top: 0; justify-content: center; }
  body.navhide .dv-q.a-stack .pk.bk { transform: translateY(-90px); }
  .dv-q.a-swap .pk { justify-content: center; } .dv-q.a-swap .rw { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); animation: dvSwap 8s cubic-bezier(.4,0,.2,1) infinite; }
  .dv-q.a-swap .rw + .rw { animation-delay: -4s; }
  @keyframes dvSwap { 0%, 44% { opacity: 1; transform: translateY(-50%); } 50%, 94% { opacity: 0; transform: translateY(calc(-50% - 10px)); } 100% { opacity: 1; transform: translateY(-50%); } }
  .dv-q.a-swap .dt { position: absolute; left: 12px; bottom: 10px; display: flex; gap: 4px; } .dv-q.a-swap .dt i { width: 4px; height: 4px; border-radius: 2px; background: currentColor; opacity: .25; animation: dvDot 8s steps(1) infinite; }
  .dv-q.a-swap .dt i + i { animation-delay: -4s; } @keyframes dvDot { 0% { opacity: .7; width: 10px; } 50% { opacity: .25; width: 4px; } }
  .dv-q .pk { color: #101828; } body[data-dvq="navy"] .dv-q .pk, body[data-dvq="smoke"] .dv-q .pk { color: #fff; }
  /* one indigo shimmer across the peek when it first appears, then it rests */
  .dv-q .pk { overflow: hidden; isolation: isolate; }
  .dv-q .pk::after { content: ''; position: absolute; inset: -60%; z-index: 1; pointer-events: none; background: linear-gradient(225deg, transparent 40%, rgba(97,114,243,0) 42%, rgba(97,114,243,.24) 50%, rgba(97,114,243,0) 58%, transparent 60%);
    transform: translate(25%, -30%); animation: dvShine 2.6s cubic-bezier(.45,0,.25,1) .9s 1 both; }
  .dv-q .pk.bk::after { animation-delay: .6s; }   /* the higher card goes first, so the light runs down the fan */
  body[data-dvq="navy"] .dv-q .pk::after, body[data-dvq="smoke"] .dv-q .pk::after { background: linear-gradient(225deg, transparent 40%, rgba(128,152,249,0) 42%, rgba(128,152,249,.34) 50%, rgba(128,152,249,0) 58%, transparent 62%); }
  @keyframes dvShine { to { transform: translate(-45%, 30%); } }   /* top right to bottom left, across the half that peeks out */
  @media (prefers-reduced-motion: reduce) { .dv-q .pk::after { animation: none; display: none; } }
  @media (prefers-reduced-motion: reduce) { .dv-q { transition: none; } .dv-q.a-swap .rw { animation: none; } .dv-q.a-swap .rw + .rw { display: none; } }
  @media (prefers-reduced-motion: reduce) { .dv-kp.two span { animation: none; } .dv-kp.two span + span { display: none; } }
  `;
  document.head.append(css);
  const tpl = document.createElement('template'); tpl.innerHTML = HTML.trim(); const el = tpl.content.firstChild;
  const hello = document.querySelector('.hb .hello');
  if (v === 'a' || v === 'i') hello.append(el);
  else if (v === 's') hello.after(el);
  else if (v === 'k') document.querySelector('.top .r').prepend(el);
  else if (v === 'b') { const qa = document.querySelector('[data-sec="quick"]'); qa ? qa.before(el) : document.querySelector('main.scroll').prepend(el); }
  else if (v === 'd') document.querySelector('main.scroll').prepend(el);
  else document.querySelector('.col').append(el);
  if (v === 'c') {   // where the shrunk nav's centre is, so the pills tuck in under its middle (nav shrink: translateX(8.5px) scale(.77) around its centre)
    const nav = document.querySelector('.tabs');
    const fit = () => { if (document.body.classList.contains('navhide')) return; const n = nav.getBoundingClientRect(), p = el.getBoundingClientRect(); el.style.left = (n.left + n.width / 2 - p.width / 2) + 'px'; el.style.setProperty('--dvx', '8.5px'); };   // centred over the nav (14 Dec), so the tuck is straight down
    requestAnimationFrame(fit); addEventListener('resize', fit); new ResizeObserver(fit).observe(el);   // also when the pills appear (e.g. opened on Devices, then Today), 16 Dec
  }
  // C pills open their own detail page: the Figma screens as pictures (ponytail: static exports, rebuild in code if they need to be interactive)
  //   Ring: GoodFlip ring designs 8773:74254 · CGM: CGM Integration 130:3753. Back: the screen's own Back (top left), or Escape.
  const dd = document.createElement('style');
  dd.textContent = `.dvd { position: fixed; inset: 0; z-index: 200; overflow-y: auto; background: #fff; scrollbar-width: none; transform: translateX(100%); transition: transform .4s cubic-bezier(.32,.72,0,1); }
    .dvd.on { transform: none; } .dvd img { display: block; width: 100%; } .dvd .bk { position: absolute; left: 0; top: 40px; width: 96px; height: 48px; border: 0; background: none; cursor: pointer; }
    .dvd .nv { position: sticky; bottom: 0; } .dvd .bk.end { top: 0; height: 100%; width: 72px; }   /* the ring screen's bottom bar stays put: its Back is there */`;
  document.head.append(dd);
  const page = document.createElement('div'); page.className = 'dvd'; document.body.append(page);
  const openDev = k => { page.innerHTML = `<img src="a/dev-detail-${k}.jpg" alt="${k === 'cgm' ? 'Glucose' : 'Ring'} details"><button class="bk" aria-label="Back"></button>${k === 'ring' ? '<div class="nv"><img src="a/dev-detail-ring-nav.jpg" alt=""><button class="bk end" aria-label="Back"></button></div>' : ''}`; page.scrollTop = 0; requestAnimationFrame(() => page.classList.add('on')); };
  page.addEventListener('click', e => { if (e.target.closest('.bk')) page.classList.remove('on'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') page.classList.remove('on'); });
  document.addEventListener('click', e => { const p = e.target.closest('.dv-pl[data-dv]'); if (!p) return; e.stopImmediatePropagation(); openDev(p.dataset.dv); }, true);
  document.addEventListener('click', e => { if (!e.target.closest('.dvw')) return; const t = document.querySelector('[data-go="dev"]'); t && t.click(); scrollTo({ top: 0, behavior: 'smooth' }); });
})();
