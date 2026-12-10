/* Home tooltip tour after onboarding (?tour=1|2 starts at that step): a spotlight on the program card, then on Your next steps,
   where the three coach sessions wait to be booked. Off without ?tour. */
(function () {
  const q = new URLSearchParams(location.search), start = +q.get('tour');
  if (!start) return;
  const STEPS = [
    { sel: '.psx', pt: 'p', t: 'Your program lives here', b: 'Your plan, its dates and everything it includes. Tap the card any time to see what it covers.' },
    { sel: '.psx', t: 'Your next actions', b: 'What to do next for your program shows up here, the most important first.', pt: 'n' },
    { sel: '.psx', t: 'Upcoming consultations', b: 'Once you get your lab report, book your coach sessions here. Your booked sessions show up here too.', pt: 'u' }];
  const st = document.createElement('style');
  st.textContent = `
  .tsp { position: fixed; z-index: 2147482400; border-radius: 18px; box-shadow: 0 0 0 9999px rgba(16,24,40,.62); pointer-events: none; transition: all .4s cubic-bezier(.2,.8,.2,1); }
  .tsc { position: fixed; inset: 0; z-index: 2147482399; }
  .ttp { position: fixed; left: 16px; right: 16px; z-index: 2147482401; max-width: 358px; margin: 0 auto; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(16,24,40,.24); font-family: Roboto, sans-serif;
    opacity: 0; transform: translateY(6px); transition: opacity .3s ease-out, transform .35s cubic-bezier(.2,.8,.2,1); } .ttp.on { opacity: 1; transform: none; }
  .ttp::before { content: ''; position: absolute; left: var(--ax, 50%); width: 14px; height: 14px; background: #fff; transform: translateX(-50%) rotate(45deg); border-radius: 3px; }
  .ttp.dn::before { top: -6px; } .ttp.up::before { bottom: -6px; }
  .ttp h4 { margin: 0; font: 600 16px/22px Roboto, sans-serif; color: #101828; } .ttp p { margin: 6px 0 14px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .ttp .tf { display: flex; align-items: center; gap: 12px; } .ttp .tdots { display: flex; gap: 5px; flex: 1; } .ttp .tdots i { width: 6px; height: 6px; border-radius: 3px; background: #D0D5DD; transition: width .3s; } .ttp .tdots i.on { width: 16px; background: #299D6B; }
  .ttp .ts { border: 0; background: none; padding: 8px 4px; font: 500 14px Roboto, sans-serif; color: #667085; cursor: pointer; }
  .ttp .tn { height: 36px; padding: 0 16px; border: 0; border-radius: 10px; background: #299D6B; box-shadow: 0 4px 0 #2A805A; color: #fff; font: 600 14px Roboto, sans-serif; cursor: pointer; }
  body.touring .fab { visibility: hidden; }
  @media (prefers-reduced-motion: reduce) { .tsp, .ttp { transition: none; } }`;
  document.head.append(st);
  let i = Math.min(start, STEPS.length) - 1, sp, tp, sc;
  const end = () => { [sp, tp, sc].forEach(e => e && e.remove()); document.body.classList.remove('touring'); };
  const show = () => {
    const s = STEPS[i], el = document.querySelector(s.sel); if (!el) return end();
    if (s.tab) { const t = document.querySelector(`[data-nxseg="${s.tab}"]`); t && t.click(); }
    if (s.pt) { const t = document.querySelector(`[data-pt="${s.pt}"]`); t && t.click(); }   // Your Program section tabs   // Your next steps or Upcoming appointments, whichever this step is about
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(() => {
      const r = el.getBoundingClientRect(), pad = 6, H = innerHeight;
      Object.assign(sp.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: Math.min(r.height, H * .5) + pad * 2 + 'px' });
      tp.innerHTML = `<h4>${s.t}</h4><p>${s.b}</p><div class="tf"><span class="tdots">${STEPS.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span>${i < STEPS.length - 1 ? '<button class="ts" data-ts>Skip</button>' : ''}<button class="tn" data-tn>${i < STEPS.length - 1 ? 'Next' : 'Got it'}</button></div>`;
      const below = r.top + Math.min(r.height, H * .5) + 170 < H;
      tp.className = 'ttp ' + (below ? 'dn' : 'up');
      tp.style.top = below ? Math.min(r.top + Math.min(r.height, H * .5) + pad + 14, H - 200) + 'px' : 'auto';
      tp.style.bottom = below ? 'auto' : H - r.top + pad + 14 + 'px';
      tp.style.setProperty('--ax', '50%');
      requestAnimationFrame(() => tp.classList.add('on'));
    }, 450);
  };
  addEventListener('load', () => setTimeout(() => {
    sc = Object.assign(document.createElement('div'), { className: 'tsc' }); sp = Object.assign(document.createElement('div'), { className: 'tsp' }); tp = Object.assign(document.createElement('div'), { className: 'ttp' });
    tp.setAttribute('role', 'dialog'); document.body.append(sc, sp, tp); document.body.classList.add('touring');
    tp.addEventListener('click', e => { if (e.target.closest('[data-ts]')) return end(); if (e.target.closest('[data-tn]')) { if (++i >= STEPS.length) return end(); tp.classList.remove('on'); show(); } });
    show();
  }, 700));
})();
