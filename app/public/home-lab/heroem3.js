/* Hero + EM3 tiles as ONE piece on Today (?hx=). Built from GoodFlip's own parts: the hero scene itself, Milind cut-outs,
   the peacock pattern, and the EM3 glass bubble with its soft score glow (a/e3v-bubble.png, the tiles' aura arc).
   Reads the live question, CTA, pillar and scores; hides the two originals; taps go to their own actions.
   a Shelf: the hero as it is, a frosted shelf of three bubbles inside its foot
   b Halo: Milind centre stage, the three bubbles float around him (the welcome art)
   c Rising: the bubbles rise from the hero's bottom edge, cropped, like the tiles' dial
   d Necklace: a string of beads drapes across the card, three runs filled to each score
   e Bubbles rise: on the meal scene, each bubble floats higher the more that pillar is done */
(function () {
  const q = new URLSearchParams(location.search), v = q.get('hx');
  if (!v || q.get('ver') === 'old') return;
  document.body.dataset.hx = v;
  const COL = { eat: '#299D6B', move: '#444CE7', mind: '#CDA935' }, TINT = { eat: '#D6F3E4', move: '#E0E7FF', mind: '#FBEFC4' };
  const PIC = { eat: 'a/pic-nutrition.png', move: 'a/pic-movement.png', mind: 'a/pic-mind.png' }, NAME = { eat: 'Eat', move: 'Move', mind: 'Mind' };
  const K = ['eat', 'move', 'mind'];
  const css = document.createElement('style');
  css.textContent = `
  body[data-hx] #todo > .hscene:not(.hx-own), body[data-hx] #todo > .vStrip.e3v { display: none !important; }
  .hx { position: relative; margin: 12px 0 4px; font-family: Roboto, sans-serif; color: #101828; }
  .hx button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: inherit; }
  .hx h3 { margin: 0; font: 600 20px/1.2 'Playfair Display', Georgia, serif; color: #101828; cursor: pointer; }
  .hx .go { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px 0 16px; border-radius: 10px; background: #299D6B; box-shadow: 0 4px 0 #2A805A; color: #fff !important; font: 600 14px Roboto, sans-serif; white-space: nowrap; }
  .hx .go svg { width: 14px; height: 14px; }
  .hx .card { position: relative; isolation: isolate; overflow: hidden; border-radius: 24px; border: 1px solid #EAECF0; background: #fff; }
  .hx .pea { position: absolute; z-index: -1; background: #79CCA8; opacity: .18; pointer-events: none;
    -webkit-mask: url(a/peacock-mask.svg) center / contain no-repeat; mask: url(a/peacock-mask.svg) center / contain no-repeat; }
  /* the EM3 bubble: glass sphere, the score as a soft glow arc behind it */
  .hxo { position: relative; flex: none; width: var(--s, 64px); height: var(--s, 64px); display: grid; place-items: center; }
  .hxo svg { position: absolute; inset: -14%; width: 128%; height: 128%; overflow: visible; }
  .hxo img { position: absolute; inset: 6%; width: 88%; height: 88%; filter: drop-shadow(0 6px 10px rgba(16,24,40,.10)); }
  .hxo b { position: relative; font: 700 calc(var(--s, 64px) * .27)/1 'Playfair Display', Georgia, serif; color: #101828; } .hxo b small { font: 500 9px Roboto, sans-serif; margin-left: 1px; }
  .hxl { display: inline-flex; align-items: center; gap: 4px; font: 500 12px/16px Roboto, sans-serif; color: #344054; } .hxl img { width: 16px; height: 16px; }
  .hxb { display: flex; flex-direction: column; align-items: center; gap: 2px; }

  /* A. Shelf */
  .hx-a .hscene { margin-top: 0; }
  .hx-a .shelf { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(3, 1fr); padding: 10px 6px 12px;
    background: linear-gradient(180deg, #F9FAFB, #fff); }
  .hx-a .shelf button + button { border-left: 1px solid rgba(16,24,40,.06); }

  /* B. Halo */
  .hx-b .card { height: 336px; background: radial-gradient(90% 70% at 50% 100%, #DDF6E9 0%, #EEFBF4 52%, #fff 100%); }
  .hx-b .tx { position: relative; z-index: 3; padding: 18px 18px 0; text-align: center; } .hx-b .tx .go { margin-top: 10px; }
  .hx-b .pea { left: 50%; bottom: -110px; width: 320px; height: 320px; margin-left: -160px; opacity: .26; }
  .hx-b .mil { position: absolute; z-index: 1; left: 50%; bottom: -8px; height: 196px; transform: translateX(-50%); filter: drop-shadow(0 10px 18px rgba(16,24,40,.14)); }
  .hx-b .fl { position: absolute; z-index: 2; transform: translate(-50%, -50%); }
  .hx-b .fl .hxb { padding: 6px 8px 8px; border-radius: 20px; background: linear-gradient(160deg, rgba(255,255,255,.9), rgba(222,247,234,.7)); border: 1px solid rgba(255,255,255,.95);
    box-shadow: 0 12px 24px -12px rgba(42,128,90,.4), inset 0 1px 0 #fff; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }

  /* C. Rising */
  .hx-c .card { height: 232px; background: linear-gradient(180deg, #fff 0%, #F3FCF8 100%); }
  .hx-c .pea { right: -60px; top: -40px; width: 220px; height: 220px; }
  .hx-c .tx { position: relative; z-index: 2; padding: 16px 16px 0; max-width: 64%; } .hx-c .tx .go { margin-top: 10px; }
  .hx-c .pic { position: absolute; right: 18px; top: 18px; width: 76px; height: 76px; filter: drop-shadow(0 8px 14px rgba(16,24,40,.14)); transform: rotate(-6deg); }
  .hx-c .rise { position: absolute; left: 0; right: 0; bottom: -30px; display: grid; grid-template-columns: repeat(3, 1fr); justify-items: center; }
  .hx-c .rise .hxb { gap: 0; } .hx-c .rise .hxl { margin-bottom: -2px; }

  /* D. Necklace */
  .hx-d .card { height: 260px; background: radial-gradient(70% 80% at 80% 30%, var(--tint), #fff 70%); }
  .hx-d .tx { position: relative; z-index: 3; padding: 16px 16px 0; max-width: 60%; } .hx-d .tx .go { margin-top: 10px; }
  .hx-d .mil { position: absolute; z-index: 1; right: -18px; top: 6px; height: 200px; -webkit-mask: linear-gradient(90deg, transparent, #000 25%); mask: linear-gradient(90deg, transparent, #000 25%); }
  .hx-d svg.str { position: absolute; z-index: 2; left: 0; bottom: 0; width: 100%; height: 120px; overflow: visible; }
  .hx-d .tags { position: absolute; z-index: 3; left: 0; right: 0; bottom: 10px; display: grid; grid-template-columns: repeat(3, 1fr); justify-items: center; }
  .hx-d .tags button { display: inline-flex; align-items: baseline; gap: 4px; padding: 3px 10px; border-radius: 999px; background: rgba(255,255,255,.85); box-shadow: 0 2px 8px -4px rgba(16,24,40,.2); }
  .hx-d .tags b { font: 700 14px/1 'Playfair Display', Georgia, serif; } .hx-d .tags b small { font: 500 9px Roboto, sans-serif; }

  /* E. Bubbles rise */
  .hx-e .card { height: 272px; }
  .hx-e .card::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--scene) right 62% / cover no-repeat; opacity: .55; }
  .hx-e .card::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.7) 40%, rgba(255,255,255,.35) 100%); }
  .hx-e .tx { position: relative; z-index: 3; padding: 16px 16px 0; max-width: 70%; } .hx-e .tx .go { margin-top: 10px; }
  .hx-e .lane { position: absolute; bottom: 0; width: 33.33%; height: 150px; }
  .hx-e .lane::before { content: ''; position: absolute; left: 50%; bottom: 0; width: 1.5px; height: 100%; background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--c) 35%, transparent)); }
  .hx-e .lane .hxb { position: absolute; left: 50%; transform: translate(-50%, 50%); bottom: var(--h); animation: hxFloat 4s ease-in-out infinite; animation-delay: var(--d); }
  .hx-e .lane .hxl { padding: 1px 8px; border-radius: 999px; background: rgba(255,255,255,.85); }
  @keyframes hxFloat { 50% { transform: translate(-50%, calc(50% - 5px)); } }
  @media (prefers-reduced-motion: reduce) { .hx-e .lane .hxb { animation: none; } }
  `;
  document.head.append(css);

  const ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  let uid = 0;
  const orb = (k, p, s) => { const id = 'hxf' + (uid++), f = x => x.toFixed(2), A0 = 1.25 * Math.PI, SW = 1.5 * Math.PI, r = 36, pt = a => `${f(50 + r * Math.cos(a))} ${f(50 - r * Math.sin(a))}`;
    const d = `M${pt(A0)} A${r} ${r} 0 1 1 ${pt(A0 - SW)}`;
    return `<span class="hxo" style="--s:${s}px"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <path d="${d}" pathLength="100" fill="none" stroke="${COL[k]}" stroke-opacity=".4" stroke-width="12" stroke-linecap="round" stroke-dasharray="${p} 200" filter="url(#${id})"/>
      <path d="${d}" pathLength="100" fill="none" stroke="${COL[k]}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${p} 200"/></svg>
      <img src="a/e3v-bubble.png" alt=""><b>${p}<small>%</small></b></span>`; };
  const lab = k => `<span class="hxl"><img src="${PIC[k]}" alt="">${NAME[k]}</span>`;

  function read() {
    const h = document.querySelector('#todo > .hscene:not(.hx-own)'), s = document.querySelector('#todo > .vStrip.e3v'); if (!h || !s) return null;
    const P = {}; K.forEach(k => { const b = s.querySelector(`[data-pillar="${k}"]`); P[k] = b ? +((b.getAttribute('aria-label') || '').match(/(\d+)%/) || [0, 0])[1] : 0; });
    const pil = (h.querySelector('[data-pil]') || {}).dataset?.pil || 'eat';
    return { h, q: (h.querySelector('h3') || {}).textContent || '', cta: ((h.querySelector('.pill') || {}).textContent || 'Let’s log it').trim(),
      pil, pic: (h.querySelector('.hpic') || {}).src || PIC[pil], mil: `a/milind-${pil}.webp`, scene: h.style.getPropertyValue('--scene'), P };
  }
  function draw(D) {
    const P = D.P, go = `<button class="go" data-hxgo>${D.cta}${ARR}</button>`, h3 = `<h3 data-hxgo>${D.q}</h3>`;
    const tap = k => `data-hxp="${k}" aria-label="${NAME[k]} ${P[k]}%"`;
    switch (v) {
      case 'a': {   // the hero itself, the shelf joined to its foot as one frame
        const hs = D.h.cloneNode(true); hs.classList.add('hx-own'); hs.style.borderRadius = '24px 24px 0 0'; hs.style.borderBottom = '0';
        return `${hs.outerHTML}<div class="shelf" style="border:1px solid #EAECF0;border-top:1px dashed #E4E7EC;border-radius:0 0 24px 24px">${K.map(k => `<button class="hxb" ${tap(k)}>${orb(k, P[k], 54)}${lab(k)}</button>`).join('')}</div>`;
      }
      case 'b': { const at = { eat: [18, 66], move: [50, 49], mind: [82, 66] };
        return `<div class="card"><span class="pea"></span><div class="tx">${h3}${go}</div><img class="mil" src="${D.mil}" alt="">
          ${K.map(k => `<button class="fl" ${tap(k)} style="left:${at[k][0]}%;top:${at[k][1]}%"><span class="hxb">${orb(k, P[k], 50)}${lab(k)}</span></button>`).join('')}</div>`; }
      case 'c': return `<div class="card"><span class="pea"></span><img class="pic" src="${D.pic}" alt=""><div class="tx">${h3}${go}</div>
        <div class="rise">${K.map(k => `<button class="hxb" ${tap(k)}>${lab(k)}${orb(k, P[k], 92)}</button>`).join('')}</div></div>`;
      case 'd': {   // a draped string: 33 beads on a curve, three runs of 11; each run lights up to its score
        const N = 11, beads = [], W = 358, H = 120;
        K.forEach((k, j) => { for (let i = 0; i < N; i++) { const t = (j * N + i) / (3 * N - 1), x = 14 + t * (W - 28), y = 30 + Math.sin(t * Math.PI) * 52, r = 6.2 + Math.sin(t * Math.PI) * 2.4;
          beads.push(`<image href="a/e3v-orb-empty.svg" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>` + ((i + .5) / N <= P[k] / 100 ? `<image href="a/e3v-orb-${k}.svg" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>` : '')); } });
        return `<div class="card" style="--tint:${TINT[D.pil]}"><img class="mil" src="${D.mil}" alt=""><div class="tx">${h3}${go}</div>
          <svg class="str" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M14 30 Q ${W / 2} 134 ${W - 14} 30" fill="none" stroke="#D0D5DD" stroke-width="1"/>${beads.join('')}</svg>
          <div class="tags">${K.map(k => `<button ${tap(k)}><span class="hxl">${NAME[k]}</span><b style="color:${COL[k]}">${P[k]}<small>%</small></b></button>`).join('')}</div></div>`;
      }
      case 'e': return `<div class="card" style="--scene:${D.scene}"><div class="tx">${h3}${go}</div>
        ${K.map((k, i) => `<div class="lane" style="left:${i * 33.33}%;--c:${COL[k]}"><button class="hxb" ${tap(k)} style="--h:${18 + P[k] * .9}px;--d:${i * -1.3}s">${orb(k, P[k], 56)}${lab(k)}</button></div>`).join('')}</div>`;
    }
    return '';
  }
  function mount() {
    const todo = document.getElementById('todo'); if (!todo || todo.querySelector(':scope > .hx')) return;
    const D = read(); if (!D) return;
    const el = document.createElement('div'); el.className = `hx hx-${v}`; el.innerHTML = draw(D);
    D.h.before(el);
  }
  document.addEventListener('click', e => {
    const p = e.target.closest('.hx [data-hxp]'), g = e.target.closest('.hx [data-hxgo], .hx .hx-own [data-hero]');
    if (p) { e.preventDefault(); e.stopPropagation(); const b = document.querySelector(`#todo > .vStrip [data-pillar="${p.dataset.hxp}"]`); b && b.click(); }
    else if (g) { e.preventDefault(); e.stopPropagation(); const b = document.querySelector('#todo > .hscene:not(.hx-own) .pill'); b && b.click(); }
  }, true);
  const todo = document.getElementById('todo');
  if (todo) new MutationObserver(mount).observe(todo, { childList: true });   // Today re-renders; put the piece back each time
  mount(); addEventListener('load', mount);
})();
