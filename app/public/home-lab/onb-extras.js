/* Onboarding extras under the steps, on the Program tab only (they live in section[data-sec="onb"], after the steps frame).
   ?oor= Orders strip: a slim way into orders, in place of the floating order bar.   j (default, 15 Dec) | e | a | b | d | f h i k (kept, hidden from the panel)
   ?oul= What unlocks after: one card, refined from the mint card (15 Dec).          a | b | c | d
   When every step is done (onb.js marks .sp with .all) the root gets data-open and the locks let go, nothing is retitled. */
(() => {
  const q = new URLSearchParams(location.search), SC = q.get('onb');
  if (!SC || SC === 'home' || q.get('ver') === 'old') return;
  const sec = document.querySelector('section[data-sec="onb"]'); if (!sec) return;
  const OR = q.get('oor') || 'j', UL = q.get('oul') || 'd';

  const CH = '<svg class="ox-ch" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const LK = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.6" fill="currentColor"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  // what opens up: the real Quick actions pictograms, plus Live sessions from GoodFlip Services
  const F = [
    ['a/qa-appointments.png', 'Appointments', 'Book and join calls with your care team'],
    ['a/qa-assessments.png', 'Assessments', 'Check in on how you are doing'],
    ['a/svc-live.png', 'Live sessions', 'Join live classes with experts'],
    ['a/qa-medicine.png', 'Medicines', 'Order medicines and get reminders'],
  ];
  const ORD = [['a/dev-bca.png', 'f'], ['../home-new/a/Lab-tests.png', '']];   // [picture, class]: the scale is a photo, so it fills its square

  const css = `
  .ox { font-family: Roboto, sans-serif; color: #101828; -webkit-tap-highlight-color: transparent; }
  .ox button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: left; }
  .ox img { mix-blend-mode: multiply; object-fit: contain; }
  .ox-or { display: flex; align-items: center; gap: 12px; width: 100%; transition: transform .2s cubic-bezier(.33,1,.68,1), background-color .2s; }
  .ox-or .ox-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .ox-or b { font-size: 14px; line-height: 20px; font-weight: 500; } .ox-or small { font-size: 12px; line-height: 16px; color: #667085; }
  .ox-ch { width: 16px; height: 16px; flex-shrink: 0; color: #98A2B3; }
  .ox-orw { padding: 0 16px; }
  /* no extra space at the end: the Program tab already leaves 112px for the floating nav (15 Dec) */
  .ox-dv { height: 1px; margin: 24px 16px; border: 0; background: #EAECF0; } .ox-dv0 { margin-top: 8px; }   /* the steps frame ends with 16px, so 24px above the line here too */

  /* A. Hairline row: the orders pictogram, two lines, a chevron, between two hairlines. Quietest */
  .ox-or-a { height: 56px; border-top: 1px solid #EAECF0 !important; border-bottom: 1px solid #EAECF0 !important; }
  .ox-or-a img { width: 32px; height: 32px; }
  .ox-or-a:active { background: #F9FAFB; }

  /* B. Soft pill: indigo-50 capsule, pictogram on a white disc */
  .ox-or-b { height: 48px; padding: 0 14px 0 6px !important; border-radius: 24px; background: #EEF4FF !important; }
  .ox-or-b .ox-d { width: 36px; height: 36px; border-radius: 50%; background: #fff; display: grid; place-items: center; flex-shrink: 0; }
  .ox-or-b .ox-d img { width: 26px; height: 26px; }
  .ox-or-b .ox-tx { flex-direction: row; align-items: baseline; justify-content: space-between; gap: 8px; }
  .ox-or-b small { color: #444CE7; font-weight: 500; } .ox-or-b .ox-ch { color: #444CE7; }
  .ox-or-b:active { background: #E0EAFF !important; }

  /* D. Text link: one centred green line, no box at all */
  .ox-or-d { height: 48px; justify-content: center; gap: 8px; }
  .ox-or-d img { width: 24px; height: 24px; }
  .ox-or-d b { color: #2A805A; } .ox-or-d .ox-ch { color: #2A805A; margin-left: -4px; }

  /* E. Action tile: the Quick actions card language (indigo-200 edge, 2px offset shadow), presses in like they do */
  .ox-or-e { height: 56px; padding: 0 14px 0 10px !important; border-radius: 12px; background: #fff !important; border: 1px solid #C7D7FE !important; box-shadow: 2px 2px 0 #C7D7FE; transition: transform .15s cubic-bezier(.33,1,.68,1), box-shadow .15s cubic-bezier(.33,1,.68,1); }
  .ox-or-e img { width: 36px; height: 36px; }
  .ox-or-e:active { transform: translate(2px, 2px); box-shadow: 0 0 0 #C7D7FE; }

  /* F to I: the Action tile with a little context on what orders hold (15 Dec). Same edge, shadow and press as E */
  .ox-or-f, .ox-or-h, .ox-or-i { min-height: 64px; padding: 12px 14px 12px 10px !important; border-radius: 12px; background: #fff !important; border: 1px solid #C7D7FE !important; box-shadow: 2px 2px 0 #C7D7FE; transition: transform .15s cubic-bezier(.33,1,.68,1), box-shadow .15s cubic-bezier(.33,1,.68,1); }
  .ox-or-f:active, .ox-or-h:active, .ox-or-i:active { transform: translate(2px, 2px); box-shadow: 0 0 0 #C7D7FE; }
  .ox-or-f > img, .ox-or-h > img, .ox-or-i > img { width: 36px; height: 36px; flex-shrink: 0; }
  /* H: the three kinds as quiet words with dots, not chips, so nothing looks tappable on its own */
  .ox-kinds { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; font-size: 12px; line-height: 16px; color: #667085; }
  .ox-kinds em { width: 3px; height: 3px; border-radius: 50%; background: #98A2B3; font-style: normal; }

  /* what unlocks: shared */
  .ox-ul { padding: 0 16px; }   /* the steps frame already ends with 16px, so the card sits 16px under the last step */
  .ox-h { margin: 0; font: 600 16px/24px Roboto, sans-serif; color: #101828; }
  .ox-p { margin: 4px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .ox-lk { display: grid; place-items: center; color: #98A2B3; transition: opacity .5s cubic-bezier(.33,1,.68,1), transform .5s cubic-bezier(.33,1,.68,1); }
  .ox-lk svg { width: 12px; height: 12px; }
  .ox[data-open] .ox-lk { opacity: 0; transform: scale(.6); }

  /* all four (15 Dec, from Mobbin refs: mymind, Buddy, Greenlight): Roboto only; the pictograms are bare art with no tile, border,
     shadow or chevron, so nothing looks tappable; one small lock in the overline that lets go when every step is done */
  .ox-cd { position: relative; overflow: hidden; isolation: isolate; border-radius: 16px; }
  .ox-ov { display: flex; align-items: center; gap: 6px; margin: 0; font: 500 12px/16px Roboto, sans-serif; letter-spacing: .3px; color: #826E2D; }
  .ox-ov .ox-lk { color: #B49A4B; } .ox-ov .ox-lk svg { width: 12px; height: 12px; }
  .ox-cd .ox-h { margin-top: 6px; font: 600 17px/24px Roboto, sans-serif; letter-spacing: -.1px; color: #101828; }
  .ox-cd .ox-p { margin-top: 6px; font: 400 14px/21px Roboto, sans-serif; color: #475467; }
  .ox-art { display: block; width: 40px; height: 40px; }

  /* A. Quiet centre: a soft lilac wash at the top fading to white, four pictograms side by side, words centred under them */
  .ox-ul-a .ox-cd { padding: 24px 20px 22px; text-align: center; background: linear-gradient(180deg, #F3F5FF 0%, #fff 62%); box-shadow: inset 0 0 0 1px #EEF0F6; }
  .ox-ul-a .ox-arts { display: flex; justify-content: center; gap: 14px; margin-bottom: 16px; }
  .ox-ul-a .ox-ov { justify-content: center; }

  /* B. Two by two: the four names as a quiet grid of small pictogram + word, no rows, no lines */
  .ox-ul-b .ox-cd { padding: 20px; background: #fff; box-shadow: inset 0 0 0 1px #EAECF0; }
  .ox-ul-b .ox-g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; margin-top: 16px; padding-top: 16px; border-top: 1px dashed #EAECF0; }
  .ox-ul-b .ox-g2 span { display: flex; align-items: center; gap: 8px; font: 400 14px/20px Roboto, sans-serif; color: #344054; }
  .ox-ul-b .ox-g2 img { width: 24px; height: 24px; flex-shrink: 0; }

  /* C. One sentence: the pictograms sit inside the line, like words, so the card reads as a note, not a menu */
  .ox-ul-c .ox-cd { padding: 20px; background: linear-gradient(135deg, #FFFCF2 0%, #fff 55%); box-shadow: inset 0 0 0 1px #F4EBD0; }
  .ox-ul-c .ox-sn { margin: 10px 0 0; font: 400 16px/28px Roboto, sans-serif; color: #344054; }
  .ox-ul-c .ox-w { white-space: nowrap; }   /* a pictogram never parts from its word */
  .ox-ul-c .ox-sn b { font-weight: 500; color: #101828; }
  .ox-ul-c .ox-sn img { display: inline-block; width: 22px; height: 22px; vertical-align: -5px; margin: 0 2px 0 1px; }

  /* D. Horizon (refined 15 Dec): no overline, a plain heading and one line on the left; on the right the four pictograms in a soft rising arc
     over a faint lilac glow, gently tilted, partly off the bottom edge: decoration only */
  .ox-ul-d .ox-cd { min-height: 168px; padding: 20px; background: linear-gradient(180deg, #fff 35%, #F3F6FF 100%); }   /* no border, so it reads as information, not a button (15 Dec) */
  .ox-ul-d .ox-h { margin-top: 0; max-width: none; font-size: 18px; line-height: 25px; text-wrap: balance; } .ox-ul-d .ox-p { margin-top: 8px; max-width: 228px; text-wrap: pretty; }   /* the heading takes the full width above the grid; the line under it runs up to the grid, 12px clear */   /* the words get the room the right side leaves */
  .ox-ul-d .ox-h, .ox-ul-d .ox-p { position: relative; z-index: 1; }
  /* the visual (15 Dec): a 2x2 grid of soft indigo squares tucked a little past the bottom right corner, one pictogram in each. Flat, no border, no shadow,
     no press state: a picture, not four buttons */
  .ox-ul-d .ox-hz { position: absolute; right: -18px; bottom: -18px; display: grid; grid-template-columns: 58px 58px; gap: 4px; pointer-events: none; }   /* no opacity or z-index: either would isolate it and break the multiply that drops the pictograms' white */
  .ox-ul-d .ox-hz i { width: 58px; height: 58px; border-radius: 15px; display: grid; place-items: center; }
  .ox-ul-d .ox-hz i { background: #EEF4FF; }   /* one indigo tint for all four */
  .ox-ul-d .ox-hz img { width: 40px; height: 40px; }
  @media (prefers-reduced-motion: reduce) { .ox *, .ox { transition: none !important; } }`;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));

  // the orders strip
  // static: what is inside an order is not known here, so no counts or contents (15 Dec)
  const OT = '<b>View your orders</b>';
  const OF = {
    e: `<img src="a/qa-orders.png" alt=""><span class="ox-tx">${OT}</span>${CH}`,
    a: `<span class="ox-ic"><img src="a/qa-orders.png" alt=""></span><span class="ox-tx">${OT}</span>${CH}`,
    b: `<span class="ox-d"><img src="a/qa-orders.png" alt=""></span><span class="ox-tx">${OT}</span>${CH}`,
    d: `<img src="a/qa-orders.png" alt="">${OT}${CH}`,
    // with context: whatever the program includes (devices, kits, supplements) arrives as an order
    f: `<img src="a/qa-orders.png" alt=""><span class="ox-tx">${OT}<small>Devices, kits and supplements</small></span>${CH}`,
    h: `<img src="a/qa-orders.png" alt=""><span class="ox-tx">${OT}<span class="ox-kinds">Devices<em></em>Test kits<em></em>Supplements</span></span>${CH}`,
    i: `<img src="a/qa-orders.png" alt=""><span class="ox-tx"><b>Track what your program sends you</b><small>Devices, kits and supplements, in one place</small></span>${CH}`,
    // the one-line tile (f), in plainer words: you track your orders here, and devices, kits and supplements live here (15 Dec)
    j: `<img src="a/qa-orders.png" alt=""><span class="ox-tx"><b>Track your orders</b><small>Your program’s devices, kits and supplements</small></span>${CH}`,
    k: `<img src="a/qa-orders.png" alt=""><span class="ox-tx"><b>Track your orders here</b><small>Devices, kits, supplements and more</small></span>${CH}`,
  };
  // what unlocks after
  const lock = `<span class="ox-lk">${LK}</span>`;
  const OV = `<p class="ox-ov"><span class="ox-lk">${LK}</span>After all the steps above</p>`;
  const LINE = 'Appointments, assessments, live sessions, medicine orders and more, all in one place.';
  const art = f => `<img class="ox-art" src="${f[0]}" alt="">`;
  const HD = 'Finish the above steps to unlock your full program benefits';
  const UF = {
    a: `<div class="ox-cd"><div class="ox-arts" aria-hidden="true">${F.map(art).join('')}</div>${OV}<h3 class="ox-h">Your full program opens up</h3><p class="ox-p">${LINE}</p></div>`,
    b: `<div class="ox-cd">${OV}<h3 class="ox-h">Your full program opens up</h3>
        <div class="ox-g2">${['Appointments', 'Assessments', 'Live sessions', 'Medicine orders'].map((t, i) => `<span><img src="${F[i][0]}" alt="">${t}</span>`).join('')}</div></div>`,
    c: `<div class="ox-cd">${OV}<p class="ox-sn">Your full program opens up: ${['appointments', 'assessments', 'live sessions', 'medicine orders'].map((t, i) => `<span class="ox-w"><img src="${F[i][0]}" alt=""><b>${t}</b></span>`).join(', ')} and more.</p></div>`,
    d: `<div class="ox-cd"><h3 class="ox-h">${HD}</h3><p class="ox-p">It includes assessments, live sessions, medicine ordering and more, all in one place.</p><div class="ox-hz" aria-hidden="true">${F.map(f => `<i><img src="${f[0]}" alt=""></i>`).join('')}</div></div>`,
  };

  const wrap = document.createElement('div'); wrap.className = 'ox';
  // order (15 Dec, revised): the steps, a hairline, orders as a utility, a hairline, then the unlock card last
  if (UF[UL] || OF[OR]) wrap.insertAdjacentHTML('beforeend', '<hr class="ox-dv ox-dv0">');
  if (OF[OR]) wrap.insertAdjacentHTML('beforeend', `<div class="ox-orw"><button class="ox-or ox-or-${'jk'.includes(OR) ? 'f' : OR}" aria-label="View your orders">${OF[OR]}</button></div>`);
  if (UF[UL] && OF[OR]) wrap.insertAdjacentHTML('beforeend', '<hr class="ox-dv">');
  if (UF[UL]) wrap.insertAdjacentHTML('beforeend', `<div class="ox ox-ul ox-ul-${UL}" role="group" aria-label="What opens up after these steps">${UF[UL]}</div>`);
  sec.append(wrap);

  const or = wrap.querySelector('.ox-or');
  if (or) or.addEventListener('click', () => { const b = document.querySelector('[data-qk="oh"]'); b ? b.click() : window.toast && toast('Opening your orders'); });

  // every step done: the locks let go
  const ul = wrap.querySelector('.ox-ul');
  const sync = () => { const sp = sec.querySelector('.sp'); if (ul) ul.toggleAttribute('data-open', !!(sp && sp.classList.contains('all'))); };
  new MutationObserver(sync).observe(sec, { subtree: true, attributes: true, attributeFilter: ['class'] }); sync();
})();
