/* Progress: ways to hold the sticky action next to the floating glass nav (?pgc=). Default (no pgc) is Figma's full-width bar.
   pill   : the bar becomes a fully round pill in the nav's own shape, sitting just above it
   swapbar: Figma's full-width bar; scrolling down it drops into the nav's row while the nav steps away
   swap   : scrolling down, the nav steps away and the action takes its place; scrolling up, the nav comes back
   reveal : the action stays hidden until "Know More" scrolls away, then rises above the nav
   chip   : a short centred chip, lighter than a full bar
   kaira  : Kaira holds it: a green bubble rises from the Kaira button
   strip  : a glass strip docked on the nav, step 1 of 2 with a progress line and a Start button
   tray / ear / split / float / kask : strip + CTA together (today's "Know why this program is worth unlocking" over the button)
   inline : nothing sticky; the action sits in the page, right after Kaira's card */
(function () {
  const v = new URLSearchParams(location.search).get('pgc');
  const cta = document.querySelector('.pg-cta');
  if (!v || !cta) return;
  document.body.dataset.pgc = v;
  const arrow = cta.querySelector('i')?.outerHTML || '';
  // strip + CTA (the live app's Kickstarter state: "Know why this program is worth unlocking" over "Unlock Your Free Kickstarter")
  const INFO = '<svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="#fff"/><path d="M10 9v5" stroke="#3538CD" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="6.2" r="1.2" fill="#3538CD"/></svg>';
  const WHY = 'Know why this program is worth unlocking', UNL = `Unlock Your Free Kickstarter${arrow}`;
  if (['tray', 'ear', 'split', 'float', 'kask'].includes(v)) {
    document.body.dataset.pgcs = '1';
    if (v === 'tray') { cta.innerHTML = `<span class="pgw">${WHY}<i class="pgi-i">${INFO}</i></span><span class="pgb">${UNL}</span>`; }
    if (v === 'ear') { cta.innerHTML = `<span class="pgw">${WHY}<i class="pgi-i">${INFO}</i></span><span class="pgb">${UNL}</span>`; }
    if (v === 'split') { cta.innerHTML = `<span class="pgb">${UNL}</span><span class="pgw" aria-label="${WHY}"><i class="pgi-i">${INFO}</i></span>`; }
    if (v === 'float') { cta.innerHTML = `<span class="pgw">${WHY}<i class="pgi-i">${INFO}</i></span><span class="pgb">${UNL}</span>`; }
    if (v === 'kask') { cta.innerHTML = `<span class="pgb">${UNL}</span><span class="pgw">${WHY}</span>`; }
    cta.addEventListener('click', e => { if (e.target.closest('.pgw')) { e.stopPropagation(); window.toast && toast('Why this program is worth unlocking opens', 'info'); } });
  }
  if (v === 'chip') cta.innerHTML = `Get your score${arrow}`;
  if (v === 'kaira') cta.innerHTML = `<span>Get your Metabolic Score</span>${arrow}`;
  if (v === 'strip') cta.innerHTML = `<span class="pgs-tx"><small>Step 1 of 2</small><b>Get your Metabolic Score</b></span><span class="pgs-go">Start${arrow}</span><i class="pgs-bar"></i>`;
  if (v === 'inline') { const card = document.querySelector('.progpg .pg-kaira, .progpg [class*="pg-k"]'); const host = document.querySelector('.progpg .pg-score, .progpg [class*="pg-ms"]');
    cta.classList.add('pgi'); (card || host || document.querySelector('.progpg'))[card ? 'after' : 'prepend'](cta); }
  if (v === 'reveal') { const know = document.querySelector('.progpg .pg-know');
    if (know) new IntersectionObserver(([e]) => document.body.classList.toggle('pgc-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(know); }
  const NAVL = 'max(16px, calc((100vw - 390px) / 2 + 16px))';
  const css = document.createElement('style');
  css.textContent = `
  body[data-pgc] .pg-cta { transition: transform .5s cubic-bezier(.32,.72,0,1), opacity .3s ease, width .5s cubic-bezier(.32,.72,0,1), left .5s cubic-bezier(.32,.72,0,1); }
  /* pill: the nav's own shape */
  body[data-pgc="pill"] .pg-cta { height: 48px; border-radius: 999px; box-shadow: 0 4px 0 #2a805a, 0 10px 24px -8px rgba(31,77,58,.45); bottom: calc(76px + var(--gf-home-h, 0px)); }
  body[data-pgc="pill"].navhide .pg-cta { transform: translateY(14px); }
  /* swap: the action takes the nav's place while you scroll down */
  body[data-pgc="swap"] .pg-cta { height: 48px; border-radius: 999px; box-shadow: 0 4px 0 #2a805a; bottom: calc(76px + var(--gf-home-h, 0px)); }
  body[data-pgc="swap"][data-page="progress"].navhide .tabs { transform: translateY(140%) !important; opacity: 0; }
  body[data-pgc="swap"].navhide .pg-cta { transform: translateY(calc(72px - 4px)); width: calc(min(358px, 100vw - 32px) - 64px); }
  body[data-pgc="swap"][data-page="progress"].navhide .fab { transform: none !important; }
  /* swapbar: Figma's full-width bar stays as is; scrolling down, the nav steps away and the bar drops into its row (Kaira keeps its spot) */
  body[data-pgc="swapbar"] .pg-cta { transition: transform .5s cubic-bezier(.32,.72,0,1), width .5s cubic-bezier(.32,.72,0,1), height .5s cubic-bezier(.32,.72,0,1), box-shadow .5s cubic-bezier(.32,.72,0,1); }
  body[data-pgc="swapbar"][data-page="progress"].navhide .tabs { transform: translateY(140%) !important; opacity: 0; }
  body[data-pgc="swapbar"][data-page="progress"].navhide .fab { transform: none !important; }
  body[data-pgc="swapbar"].navhide .pg-cta { width: calc(min(358px, 100vw - 32px) - 66px); height: 48px; box-shadow: 0 6px 0 #2a805a; transform: translateY(66px); }
  /* reveal: hidden until Know More scrolls away */
  body[data-pgc="reveal"] .pg-cta { height: 48px; border-radius: 12px; box-shadow: 0 4px 0 #2a805a; bottom: calc(76px + var(--gf-home-h, 0px)); transform: translateY(24px); opacity: 0; pointer-events: none; }
  body[data-pgc="reveal"].pgc-on .pg-cta { transform: none; opacity: 1; pointer-events: auto; }
  /* chip: short and centred */
  body[data-pgc="chip"] .pg-cta { width: auto; left: 50%; height: 44px; padding: 0 20px; border-radius: 999px; transform: translateX(-50%); box-shadow: 0 4px 0 #2a805a, 0 10px 24px -8px rgba(31,77,58,.45); bottom: calc(80px + var(--gf-home-h, 0px)); }
  body[data-pgc="chip"].navhide .pg-cta { transform: translate(-50%, 14px); }
  /* kaira: a green bubble rises from the Kaira button, its tail pointing down at it */
  body[data-pgc="kaira"] .pg-cta { left: auto; right: max(16px, calc((100vw - 390px) / 2 + 16px)); width: auto; height: 44px; padding: 0 16px; border-radius: 22px 22px 6px 22px; bottom: calc(82px + var(--gf-home-h, 0px)); box-shadow: 0 10px 24px -8px rgba(31,77,58,.5); transform-origin: 100% 100%; animation: pgcRise .6s cubic-bezier(.32,.72,0,1) .5s both; }
  body[data-pgc="kaira"] .pg-cta::after { content: ''; position: absolute; right: 22px; bottom: -6px; width: 12px; height: 12px; background: #299d6b; transform: rotate(45deg); border-radius: 2px; }
  body[data-pgc="kaira"].navhide .pg-cta { transform: translateY(12px) scale(.9); opacity: 0; pointer-events: none; }
  @keyframes pgcRise { from { transform: translateY(16px) scale(.6); opacity: 0; } }
  /* strip: glass, docked on the nav, step and progress */
  body[data-pgc="strip"] .pg-cta { height: 52px; padding: 0 6px 0 14px; justify-content: space-between; border-radius: 18px; background: rgba(255,255,255,.78); -webkit-backdrop-filter: blur(18px) saturate(1.6); backdrop-filter: blur(18px) saturate(1.6);
    box-shadow: 0 10px 30px -8px rgba(16,24,40,.22), inset 0 0 0 1px rgba(255,255,255,.8), inset 0 0 0 1.5px #E0EAFF; color: #101828; bottom: calc(78px + var(--gf-home-h, 0px)); overflow: hidden; }
  .pgs-tx { display: grid; text-align: left; gap: 2px; } .pgs-tx small { font: 500 11px/14px Roboto, sans-serif; color: #667085; letter-spacing: 0; } .pgs-tx b { font: 600 14px/18px Roboto, sans-serif; color: #101828; letter-spacing: 0; }
  .pgs-go { display: inline-flex; align-items: center; gap: 4px; height: 38px; padding: 0 14px; border-radius: 12px; background: #299d6b; box-shadow: 0 3px 0 #2a805a; color: #fff; font: 700 13px/1 Roboto, sans-serif; }
  .pgs-bar { position: absolute !important; left: 0; bottom: 0; width: 50% !important; height: 3px !important; background: linear-gradient(90deg, #6CE9A6, #299d6b); border-radius: 0 3px 3px 0; }
  /* shrinks with the nav: spans the shrunk nav plus Kaira (about 276px, centred), slims to one line, sits lower like the nav */
  body[data-pgc="strip"] .pg-cta { transition: transform .5s cubic-bezier(.32,.72,0,1), width .5s cubic-bezier(.32,.72,0,1), left .5s cubic-bezier(.32,.72,0,1), height .5s cubic-bezier(.32,.72,0,1), border-radius .5s cubic-bezier(.32,.72,0,1); }
  body[data-pgc="strip"] .pgs-tx small, body[data-pgc="strip"] .pgs-go { transition: max-height .4s ease, opacity .3s ease, height .5s cubic-bezier(.32,.72,0,1), padding .5s cubic-bezier(.32,.72,0,1), font-size .5s cubic-bezier(.32,.72,0,1); } body[data-pgc="strip"] .pgs-tx small { max-height: 14px; overflow: hidden; }
  body[data-pgc="strip"].navhide .pg-cta { left: calc(max(16px, calc((100vw - 390px) / 2 + 16px)) + 41px); width: calc(min(358px, 100vw - 32px) - 82px); height: 42px; border-radius: 15px; transform: translateY(15px); }
  body[data-pgc="strip"].navhide .pgs-tx small { max-height: 0; opacity: 0; } body[data-pgc="strip"].navhide .pgs-tx b { font-size: 13px; }
  body[data-pgc="strip"].navhide .pgs-go { height: 30px; padding: 0 11px; font-size: 12px; }
  /* inline: in the page, not sticky */
  body[data-pgc="inline"] .pg-cta.pgi { position: static; width: calc(100% - 32px); margin: 20px 16px 4px; height: 48px; border-radius: 12px; box-shadow: 0 4px 0 #2a805a; }
  /* ---- strip + CTA ---- */
  body[data-pgcs] .pg-cta { height: auto; padding: 0; background: none; box-shadow: none; color: #fff; }
  body[data-pgcs][data-page="progress"] .pg-cta { display: block; }
  .pgb { display: flex; align-items: center; justify-content: center; gap: 6px; height: 44px; border-radius: 10px; background: #299d6b; box-shadow: 0 6px 0 #2a805a; font: 700 14px/1 Roboto, sans-serif; letter-spacing: .25px; color: #fff; }
  .pgw { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: #fff; font: 600 13px/18px Roboto, sans-serif; letter-spacing: .1px; background: linear-gradient(90deg, #2D31A6, #444CE7 55%, #6172F3); }
  .pgi-i { display: grid; place-items: center; width: 20px; height: 20px; flex: none; } .pgi-i svg { width: 20px; height: 20px; }
  /* tray: today's app, as one floating glass card above the nav: indigo strip on top, the button inside */
  body[data-pgc="tray"] .pg-cta { border-radius: 20px; overflow: hidden; background: rgba(255,255,255,.86); -webkit-backdrop-filter: blur(18px) saturate(1.6); backdrop-filter: blur(18px) saturate(1.6); box-shadow: 0 12px 30px -10px rgba(16,24,40,.28), inset 0 0 0 1px rgba(255,255,255,.8); bottom: calc(76px + var(--gf-home-h, 0px)); }
  body[data-pgc="tray"] .pgw { height: 38px; padding: 0 12px 0 16px; } body[data-pgc="tray"] .pgb { margin: 10px 10px 16px; }
  body[data-pgc="tray"].navhide .pg-cta { transform: translateY(15px); } body[data-pgc="tray"] .pgw { transition: height .4s cubic-bezier(.32,.72,0,1), opacity .3s ease; } body[data-pgc="tray"].navhide .pgw { height: 0; opacity: 0; }
  /* ear: the strip shrinks to a small indigo tab on the button's top edge */
  body[data-pgc="ear"] .pg-cta { bottom: calc(80px + var(--gf-home-h, 0px)); overflow: visible; }
  body[data-pgc="ear"] .pgw { position: absolute; left: 50%; transform: translateX(-50%); white-space: nowrap; bottom: 100%; height: 26px; padding: 0 6px 0 10px; border-radius: 10px 10px 0 0; font-size: 12px; } body[data-pgc="ear"] .pgi-i, body[data-pgc="ear"] .pgi-i svg { width: 16px; height: 16px; }
  body[data-pgc="ear"] .pgb { border-radius: 10px; } body[data-pgc="ear"].navhide .pg-cta { transform: translateY(15px); }
  /* split: the strip becomes an info button at the end of the bar */
  body[data-pgc="split"][data-page="progress"] .pg-cta { display: flex !important; } body[data-pgc="split"] .pg-cta { gap: 8px; bottom: calc(80px + var(--gf-home-h, 0px)); }
  body[data-pgc="split"] .pgb { flex: 1; } body[data-pgc="split"] .pgw { flex: none; width: 44px; height: 44px; justify-content: center; padding: 0; border-radius: 10px; box-shadow: 0 6px 0 #2D31A6; }
  body[data-pgc="split"] .pgi-i, body[data-pgc="split"] .pgi-i svg { width: 22px; height: 22px; } body[data-pgc="split"].navhide .pg-cta { transform: translateY(15px); }
  /* float: the strip is a slim indigo pill over the button; it steps away while you scroll down, the button stays */
  body[data-pgc="float"] .pg-cta { bottom: calc(80px + var(--gf-home-h, 0px)); overflow: visible; }
  body[data-pgc="float"] .pgw { position: absolute; left: 50%; bottom: calc(100% + 10px); transform: translateX(-50%); height: 32px; padding: 0 6px 0 14px; border-radius: 999px; white-space: nowrap; font-size: 12px; box-shadow: 0 8px 20px -8px rgba(53,56,205,.6); transition: transform .5s cubic-bezier(.32,.72,0,1), opacity .3s ease; }
  body[data-pgc="float"].navhide .pgw { transform: translate(-50%, 16px); opacity: 0; pointer-events: none; } body[data-pgc="float"].navhide .pg-cta { transform: translateY(15px); }
  /* kask: the button sits above the nav; the strip's line comes from Kaira as a speech bubble, so the bottom keeps one bar */
  body[data-pgc="kask"] .pg-cta { bottom: calc(80px + var(--gf-home-h, 0px)); overflow: visible; }
  body[data-pgc="kask"] .pgw { position: fixed; right: max(16px, calc((100vw - 390px) / 2 + 16px)); bottom: calc(142px + var(--gf-home-h, 0px)); max-width: 200px; padding: 10px 12px; border-radius: 16px 16px 4px 16px; font-size: 12px; line-height: 16px; box-shadow: 0 10px 24px -8px rgba(53,56,205,.55); animation: pgcRise .6s cubic-bezier(.32,.72,0,1) .6s both; transform-origin: 100% 100%; }
  body[data-pgc="kask"].navhide .pgw { opacity: 0; transform: translateY(10px) scale(.9); transition: opacity .3s ease, transform .4s cubic-bezier(.32,.72,0,1); } body[data-pgc="kask"].navhide .pg-cta { transform: translateY(15px); }
  body[data-pgc="inline"][data-page="progress"] .pg-cta.pgi { display: flex; }
  body:not([data-page="progress"]) .pg-cta { display: none !important; }   /* every look stays on the Progress page only */
  @media (prefers-reduced-motion: reduce) { body[data-pgc] .pg-cta { transition: none; animation: none; } }
  `;
  document.head.append(css);
})();
