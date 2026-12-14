/* Order in progress, floating above the bottom nav (?obar=), like Swiggy, Zomato, Blinkit and Zepto's live order bar. Light mode only.
   Statuses are the app's own (v7/order-history-today.html). ?obs= picks the order: ship (default), ofd, lab, med, two, fail, done.
   GoodFlip deliveries take days, not minutes, so the headline is a day, not a countdown.
   View (or a tap on the bar) opens Order History. The X does not hide at once: it slides the bar left to show Remove,
   as EM3's log bar does (v7/r3/assets/plan-tray.js), and closes itself after 4s. Hidden on Progress (it has its own sticky action). */
(function () {
  const q = new URLSearchParams(location.search), v = q.get('obar');
  if (!v || q.get('ver') === 'old') return;
  const S = {   // [picture, headline, status, item, step of 5, tone, second picture]
    ship: ['a/dev-bca.png', 'Arrives Tue, 16 Dec', 'Shipped', 'GoodFlip Smart Scale', 3],
    ofd:  ['a/dev-bca.png', 'Arriving today', 'Out for delivery', 'GoodFlip Smart Scale', 4],
    lab:  ['../home-new/a/Lab-tests.png', 'Sample pickup, 8 to 9 AM', 'Phlebotomist assigned', 'Metabolic Health Panel', 2],
    med:  ['a/svc-meds-jar-pill.png', 'Dose 2 is with the pharmacy', 'With pharmacy', 'Wegovy 0.5 mg', 1],
    fail: ['a/dev-bca.png', 'We couldn’t deliver it', 'Delivery failed', 'GoodFlip Smart Scale', 4, 'err'],
    done: ['a/dev-bca.png', 'Delivered today', 'Delivered', 'GoodFlip Smart Scale', 5, 'ok'],
  };
  const k = q.get('obs');
  const [pic, head, st, item, step, tone = '', pic2] = S[k] || S.ship;
  const M = { two: ['ship', 'lab'], three: ['ship', 'lab', 'med'] }[k], O = M && M.map(x => S[x]), mv = q.get('obm') || 'sum';   // more than one order: ?obm= sum | plus | stack | rot
  const sub = M ? `${M.length} orders in progress` : `${st} · ${item}`;
  const cta = k === 'fail' ? 'Reschedule' : k === 'lab' ? 'Track' : 'View';
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>';
  let th = `<span class="ob-th">${pic2 ? `<img class="b2" src="${pic2}" alt="">` : ''}<img src="${pic}" alt=""></span>`;
  let txt = `<span class="ob-tx"><b>${head}</b></span>`;   // one line; the picture says what it is
  if (M && mv === 'sum') {   // one line for all: their pictures in a pile, the count as the headline
    th = `<span class="ob-th ob-pile">${O.map(o => `<img src="${o[0]}" alt="">`).join('')}</span>`;
    txt = `<span class="ob-tx"><b>${O.length} orders on the way</b></span>`;
  } else if (M && mv === 'plus') {   // the soonest order leads, the rest as +n
    txt = `<span class="ob-tx ob-row"><b>${head}</b><em>+${O.length - 1}</em></span>`;
  } else if (M && mv === 'rot') {   // takes turns, one order every 3s, with a quiet 1/n
    th = `<span class="ob-th ob-rot">${O.map((o, i) => `<img${i ? '' : ' class="on"'} src="${o[0]}" alt="">`).join('')}</span>`;
    txt = `<span class="ob-tx ob-rot">${O.map((o, i) => `<b${i ? '' : ' class="on"'}>${o[1]}</b>`).join('')}</span><span class="ob-n">1/${O.length}</span>`;
  }
  const end = `<span class="ob-go" role="button">${cta}</span><span class="ob-x" role="button" aria-label="Show remove">${X}</span>`;
    const FACE = {
    a: `${th}${txt}${end}`,                                     // A. White card (Zomato's cart bar)
    c: `${th}${txt}${end}`,                                     // C. Mint card, green headline (Blinkit, in light)
    d: `${th}${txt}${end}`,                                     // D. Glass cap sitting on the nav, shrinks with it
    e: `${th}<span class="ob-open">${txt}${end}</span>`, // E. Round chip above Kaira, tap to open
    f: `${th}<span class="ob-tx"><b>${head}</b></span>${end}`,  // F. Island: short white pill, folds to a dot on scroll
  };
  if (!FACE[v]) return;
  document.body.dataset.obar = v;
  const ease = 'cubic-bezier(.32,.72,0,1)';
  const css = document.createElement('style');
  css.textContent = `
  .ob { position: fixed; z-index: 58; left: max(16px, calc((100vw - 390px) / 2 + 16px)); width: min(358px, calc(100vw - 32px)); bottom: calc(72px + var(--gf-home-h, 0px)); height: 48px; font-family: Roboto, sans-serif;
    transition: left .5s ${ease}, width .5s ${ease}, height .5s ${ease}, transform .5s ${ease}, opacity .3s ease-out; }
  .ob.gone { opacity: 0; transform: translateY(24px) scale(.96); pointer-events: none; }
  body:not([data-tab="prog"]) .ob, body[data-page]:not([data-page="home"]) .ob { display: none !important; }   /* Program tab only */
  .ob-rm { position: absolute; inset: 0 0 0 auto; width: 150px; display: flex; align-items: center; justify-content: flex-end; padding-right: 20px; border: 0; border-radius: 18px; background: #FEF3F2; color: #D92D20; font: 600 15px/1 Roboto, sans-serif; cursor: pointer; opacity: 0; transition: opacity .2s ease-out; }
  .ob.open .ob-rm { opacity: 1; }
  .ob-fl { position: relative; height: 100%; display: flex; align-items: center; gap: 10px; padding: 0 4px 0 8px; border-radius: 18px; overflow: hidden; background: #fff; color: #101828; cursor: pointer;
    box-shadow: 0 0 0 1px rgba(16,24,40,.04), 0 2px 10px -2px rgba(16,24,40,.12);   /* short and even, so it does not fall on the nav */ transition: transform .32s cubic-bezier(.2,0,0,1), border-radius .5s ${ease}; }
  .ob.open .ob-fl { transform: translateX(-96px); }
  .ob-th { position: relative; flex: none; width: 34px; height: 34px; border-radius: 10px; background: #F2F4F7; display: grid; place-items: center; transition: width .4s, height .4s; }
  .ob-th img { width: 28px; height: 28px; object-fit: contain; transition: width .4s, height .4s; }
  .ob-th img.b2 { position: absolute; width: 22px; height: 22px; right: -5px; top: -5px; padding: 2px; border-radius: 8px; background: #fff; box-shadow: 0 1px 3px rgba(16,24,40,.18); }
  .ob-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .ob-tx b { font: 600 14px/18px Roboto, sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* small CTA: our squared button with its lip, sized down */
  .ob-go { flex: none; height: 30px; padding: 0 14px; margin-bottom: 3px; border-radius: 8px; background: #299D6B; box-shadow: 0 3px 0 #2A805A; color: #fff; font: 700 13px/30px Roboto, sans-serif; letter-spacing: .2px; }
  .ob-go:active { transform: translateY(3px); box-shadow: none; }
  /* more than one order */
  .ob-th.ob-pile { width: auto; background: none; display: flex; padding-left: 2px; }
  .ob-th.ob-pile img { width: 32px; height: 32px; padding: 3px; border-radius: 50%; background: #F2F4F7; box-shadow: 0 0 0 2px #fff; object-fit: contain; }
  .ob-th.ob-pile img + img { margin-left: -12px; }
  .ob-tx.ob-row { flex-direction: row; align-items: center; gap: 6px; } .ob-tx.ob-row b { min-width: 0; }
  .ob-tx.ob-row em { flex: none; padding: 2px 7px; border-radius: 999px; background: #F2F4F7; color: #475467; font: 600 12px/16px Roboto, sans-serif; font-style: normal; }
  .ob-th.ob-rot img, .ob-tx.ob-rot b { position: absolute; opacity: 0; transform: translateY(10px); transition: opacity .35s ease-out, transform .45s ${ease}; }
  .ob-th.ob-rot img.on, .ob-tx.ob-rot b.on { opacity: 1; transform: none; } .ob-th.ob-rot img.out, .ob-tx.ob-rot b.out { opacity: 0; transform: translateY(-10px); }
  .ob-th.ob-rot img { inset: 0; margin: auto; } .ob-tx.ob-rot { position: relative; height: 18px; } .ob-tx.ob-rot b { left: 0; right: 0; top: 0; }
  .ob-n { flex: none; font: 500 12px/1 Roboto, sans-serif; color: #98A2B3; font-variant-numeric: tabular-nums; }
  .ob-bk { position: absolute; left: 10px; right: 10px; top: -8px; height: 100%; border-radius: 18px; background: #F9FAFB; box-shadow: 0 0 0 1px rgba(16,24,40,.1), 0 2px 8px -2px rgba(16,24,40,.1); }
  .ob-bk + .ob-bk { left: 22px; right: 22px; top: -15px; z-index: -1; background: #F2F4F7; }
  .ob-x { flex: none; width: 28px; height: 40px; margin-left: -6px; display: grid; place-items: center; color: #98A2B3; }
  .ob-x svg { width: 18px; height: 18px; }
  /* shrinks with the floating nav: narrower, shorter, the status line folds away */

  /* C. Mint */
  .ob-c .ob-fl { background: linear-gradient(100deg, #E6FAF1, #fff 70%); box-shadow: inset 0 0 0 1px #CBF0E0, 0 2px 10px -2px rgba(41,157,107,.18); }
  .ob-c .ob-th { background: #fff; } .ob-c .ob-tx b { color: #1F4D3A; }
  .ob-c.err .ob-fl { background: linear-gradient(100deg, #FEF3F2, #fff 70%); box-shadow: inset 0 0 0 1px #FEE4E2, 0 2px 10px -2px rgba(217,45,32,.16); } .ob-c.err .ob-tx b { color: #912018; }
  /* D. Glass cap on the nav: the nav overlaps its foot, so the two read as one piece */
  .ob-d { width: min(282px, calc(100vw - 108px)); bottom: calc(46px + var(--gf-home-h, 0px)); height: 78px; transform-origin: 50% calc(100% + 42px); }
  .ob-d .ob-fl { padding: 0 2px 22px 8px; gap: 8px; border-radius: 20px 20px 0 0; background: linear-gradient(180deg, rgba(255,255,255,.94), rgba(236,240,255,.88)); -webkit-backdrop-filter: blur(16px) saturate(1.6); backdrop-filter: blur(16px) saturate(1.6); box-shadow: inset 0 0 0 1px #C7D7FE; }
  .ob-d .ob-rm { bottom: 22px; border-radius: 20px 20px 0 0; }
  .ob-d .ob-th { width: 34px; height: 34px; } .ob-d .ob-th img { width: 28px; height: 28px; }
  .ob-d .ob-go { height: 28px; line-height: 28px; padding: 0 10px; font-size: 12px; } .ob-d .ob-x { width: 26px; }
  /* E. Round chip above Kaira */
  .ob-e { left: auto; right: max(16px, calc((100vw - 390px) / 2 + 16px)); width: 48px; height: 48px; }
  .ob-e .ob-fl { padding: 0; border-radius: 26px; box-shadow: inset 0 0 0 1px #EAECF0, 0 2px 10px -2px rgba(16,24,40,.12); }
  .ob-e .ob-th { margin-left: 7px; width: 34px; height: 34px; border-radius: 50%; } .ob-e .ob-th img { width: 28px; height: 28px; }
  .ob-e .ob-open { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; padding-right: 4px; opacity: 0; transition: opacity .25s; }
  .ob-e.wide { width: min(358px, calc(100vw - 32px)); height: 48px; } .ob-e.wide .ob-fl { border-radius: 18px; } .ob-e.wide .ob-open { opacity: 1; transition-delay: .15s; }
  /* scrolling down hides it; scrolling up brings it back */
  .ob { z-index: 49; }   /* under the nav (50), so it can slip in behind it */
  body.navhide .ob { opacity: 0; transform: translate(-8px, 18px) scale(.92); pointer-events: none; transition: transform .45s ${ease}, opacity .3s ease-out; }   /* sinks toward the nav as it fades */
  body.navhide .ob-f { transform: translate(calc(-50% - 8px), 18px) scale(.92); } body.navhide .ob-e { transform: translate(-8px, 18px) scale(.92); }
  /* F. Island */
  .ob-f { left: 50%; width: auto; height: 44px; transform: translateX(-50%); }
  .ob-f .ob-fl { padding: 0 2px 0 4px; gap: 8px; border-radius: 22px; box-shadow: inset 0 0 0 1px #EAECF0, 0 2px 10px -2px rgba(16,24,40,.12); }
  .ob-f .ob-rm { border-radius: 22px; }
  .ob-f .ob-th { width: 36px; height: 36px; border-radius: 50%; } .ob-f .ob-th img { width: 28px; height: 28px; } .ob-f .ob-tx b { font-size: 13px; }
  .ob-f .ob-go { height: 28px; line-height: 28px; padding: 0 12px; font-size: 12px; border-radius: 14px; box-shadow: 0 2px 0 #2A805A; }
  .ob-e .b2, .ob-f .b2 { display: none; }
  .ob.err .ob-th { background: #FEF3F2; }
  /* the device peek (Q) steps up so the two never overlap */
  body[data-obar]:not([data-obar="d"]) .dv-q { bottom: calc(132px + var(--gf-home-h, 0px)); }
  @media (prefers-reduced-motion: reduce) { .ob, .ob * { transition: none !important; } }
  `;
  document.head.append(css);
  const el = document.createElement('div');
  el.className = `ob ob-${v} ${tone}`;
  el.innerHTML = `<button class="ob-rm" tabindex="-1">Remove</button><div class="ob-fl" role="button" aria-label="${head}. ${sub}. Open order">${FACE[v]}</div>`;
  if (M && mv === 'stack') el.insertAdjacentHTML('afterbegin', '<span class="ob-bk"></span>'.repeat(Math.min(O.length - 1, 2)));   // the others peek out behind, like a notification stack
  document.querySelector('.col').append(el);
  if (M && mv === 'rot' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let i = 0; const n = O.length, sets = [...el.querySelectorAll('.ob-rot')].map(r => [...r.children]);
    setInterval(() => { const j = (i + 1) % n; sets.forEach(c => { c.forEach(x => x.classList.remove('out')); c[i].classList.replace('on', 'out'); c[j].classList.add('on'); }); i = j; el.querySelector('.ob-n').textContent = `${j + 1}/${n}`; }, 3000);
  }
  let t;
  const peek = open => { el.classList.toggle('open', open); el.querySelector('.ob-rm').tabIndex = open ? 0 : -1; clearTimeout(t); if (open) t = setTimeout(() => peek(false), 4000); };   // closes itself, as EM3's log bar does
  el.addEventListener('click', e => {
    if (e.target.closest('.ob-rm')) { peek(false); el.classList.add('gone'); return toast('Removed till the next update', 'info'); }   // ponytail: returns on the next status change; the lab has no status feed
    if (e.target.closest('.ob-x')) return peek(!el.classList.contains('open'));
    if (el.classList.contains('open')) return peek(false);
    if (v === 'e' && !el.classList.contains('wide')) return el.classList.add('wide');
    const oh = document.querySelector('[data-qk="oh"]'); oh ? oh.click() : toast('Opens Order History', 'info');
  });
})();
