/* Next action portal as Today's hero (sidebar "Today: hero", ?nph=). It takes the place of the hero and the
   Eat, Move, Mind tiles. Home's own hero (.hscene, or .fh for free users and before a plan) and tiles (.vStrip)
   stay in the page, hidden, and keep doing the work: they pick the next action from the time and what is left,
   scroll to and light up its card, and after a log glide back up and count the scores. The portal mirrors them.
   The component itself: /v7/home-portal/ (component.css, portal.js, variants/). */
(function () {
  // Spiral is the default hero (18 Dec); ?nph=off brings back today's hero and tiles. The old Home (?ver=old) and the
  // "hero and tiles as one piece" studies (?hx=) keep their own hero.
  var q = new URLSearchParams(location.search), key = q.get('nph') || 'orbspiral';
  if (key === 'off' || q.get('ver') === 'old' || q.get('hx')) return;
  var MAP = { liquid: ['liquid', 0, ''], 'liquid-full': ['liquid', 1, ''], orbdrift: ['orbdrift', 1, ''], orbspiral: ['orbspiral', 1, ''], 'orbspiral-light': ['orbspiral-light', 1, ''], 'orbspiral-inline': ['orbspiral', 1, 'inline'], 'orbspiral-glass': ['orbspiral-glass', 1, ''] };   // -glass: frosted glass on a soft colour mesh (31 Dec); &ngl=a|b|c adds an attention treatment   // -light: the pillar's palest tint as the window (22 Dec)
  var cfg = MAP[key]; if (!cfg) return;
  var variant = cfg[0], full = cfg[1], cta = cfg[2], FREE = q.get('prog') === 'none', d = document, BASE = '/v7/home-portal/';
  var css = d.createElement('link'); css.rel = 'stylesheet'; css.href = BASE + 'component.css'; d.head.appendChild(css);
  var hide = d.createElement('style'); hide.textContent = '#todo .hscene, #todo .fh, #todo .vStrip, .hscene, .ashp { display: none !important; } .np-noarr .np-go { display: none !important; } .np-more { all: unset; position: relative; display: none; align-items: center; gap: 4px; margin-top: 12px; padding: 7px 10px 7px 14px; border-radius: 999px; background: linear-gradient(180deg, rgba(255,255,255,.26), rgba(255,255,255,.08)); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 0 0 1px rgba(255,255,255,.22), inset 0 -8px 14px rgba(255,255,255,.05), 0 8px 20px -8px rgba(0,0,0,.45); -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6); font: 500 13px/18px Roboto, sans-serif; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.2); cursor: pointer; pointer-events: auto; } .np-noarr .np-more { display: inline-flex; } .np-more svg { width: 14px; height: 14px; opacity: .8; } .np-light .np-more { color: #101828; text-shadow: none; background: linear-gradient(180deg, rgba(255,255,255,.96), rgba(255,255,255,.62)); box-shadow: inset 0 1px 0 #fff, inset 0 0 0 .5px rgba(16,24,40,.1), 0 6px 14px -8px rgba(16,24,40,.3); }';   /* the light heroes: an ink label on white glass */ d.head.appendChild(hide);

  var slot = d.createElement('div'); slot.className = 'np-slot' + (full ? ' np-full' : '') + (cta ? ' np-cta-' + cta : ''); slot.id = 'np-slot';
  { const g = q.get('ngl'); if (g) slot.classList.add('np-gl-' + g);   // glass refinements: clear, frost, liquid; c floating card (31 Dec)
    if (g === 'liquid') {   // the lens: edges of a pane push what is behind them outward; the centre (neutral 128,128) stays still
      const map = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="r"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="100" height="100" fill="url(#r)"/><rect width="100" height="100" fill="url(#g)" style="mix-blend-mode:screen"/><rect x="14" y="22" width="72" height="56" rx="16" fill="#808000" filter="url(#b)"/></svg>');
      d.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="np-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="' + map + '" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
    } }
  { const tone = q.get('nphc'); if (tone && tone !== 'ink') slot.classList.add('np-tone-' + tone); }   // the window's colour: ink, the near black, by default (21 Dec); ?nphc=forest | indigo | slate tries a design-system tone
  if (q.get('em3t') === '1') { slot.classList.add('np-noscores'); slot.dataset.ph = 150; }   // Eat, Move, Mind live in the tiles below: the hero drops its score row and gets shorter
  slot.style.margin = full ? '-4px -16px 10px' : '12px 0 10px';   // full width: flush under the Today, Program, Devices tabs
  slot.innerHTML = '<div class="np-portal" id="np-portal"><div class="np-win" id="np-win"><canvas id="np-gl"></canvas></div>' +
    '<div class="np-body"><img class="np-pic" id="np-pic" src="' + BASE + 'img/eat.png" alt="">' +
    '<div class="np-qrow"><p class="np-q" id="np-q"></p><button class="np-go" id="np-go" aria-label="Go to it"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button></div>' +
    '<div class="np-scores" id="np-scores"></div></div></div>';

  var PI = { eat: 0, move: 1, mind: 2 }, lastQ = null, first = true, go = function () {};
  function ask(i, text, end, nopic) {
    if (text === lastQ) return; lastQ = text;
    if (first || !window.PORTAL.ask) { first = false; return window.PORTAL.ask(i, text, end, nopic); }
    setTimeout(function () { window.PORTAL.ask(i, text, end, nopic); }, 500);   // after a log: the score starts climbing, then the next action arrives (quicker again, 31 Dec)
  }
  // The questions, from the Hero logic doc (home-lab/hero-logic.html): one per meal and per part of the day (Shaheer, 31 Dec).
  // Any other meal falls back to Home's own line, What did you have for {meal name}? The day done: one of seven lines, no pictogram, no button.
  var POOL = {
    pre: ['What did you have for morning snack?'],
    bf: ['What did you have for breakfast?'],
    lunch: ['What did you have for lunch?'],
    snack: ['What did you have for evening snack?'],
    dinner: ['What did you have for dinner?'],
    bed: ['What did you have for bedtime snack?'],
    'move.morning': ['Ready to get moving this morning?'],
    'move.afternoon': ['Shall we get moving this afternoon?'],
    'move.evening': ['Shall we move a little this evening?'],
    'move.night': ['Ready for a workout before you rest?'],
    'mind.morning': ['Let’s start your day with some calm activity?'],
    'mind.afternoon': ['Ready to log your moments of self-care?'],
    'mind.evening': ['Ready to log your calm evening activities?'],
    'mind.night': ['Ready to log your wind-down tasks?'],
    done: ['Good job! We are proud of you ❤️', 'You did it all today. So proud of you ❤️', 'Everything done! Rest well tonight ❤️', 'You showed up for yourself today ❤️',
      'You took great care of yourself today ❤️', 'All done for today. Well done ❤️', 'A full day done. Cheers to you ❤️']
  };
  // ponytail: "random once a day" = a hash of today's date and the slot, so it holds all day with nothing stored
  // questions use each pool's first line by default (Shaheer, 18 Dec); ?npq=day brings back the daily random pick. The done lines stay random.
  var DAILY = q.get('npq') === 'day';
  function pickOf(slotKey) {
    var arr = POOL[slotKey]; if (!arr) return null;
    if (slotKey !== 'done' && !DAILY) return arr[0];
    var s = new Date().toDateString() + slotKey, h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return arr[Math.abs(h) % arr.length];
  }
  // which meal or part of the day Home's hero is on, from its scene: icons/meals/bg/bf.webp, icons/move/bg/morning.webp ...
  function slotOf(h) {
    var m = (h.getAttribute('style') || '').match(/icons\/(meals|move|mind)\/bg\/(\w+)/); if (!m) return null;
    return m[1] === 'meals' ? m[2] : m[1] + '.' + m[2];
  }
  function sync() {
    var t = d.getElementById('todo'); if (!t) return;
    var h = t.querySelector('.hscene'), fh = t.querySelector('.fh'), anchor = h || fh || t.querySelector('.vStrip');
    if (anchor && (!slot.isConnected || slot.nextElementSibling !== anchor)) anchor.parentNode.insertBefore(slot, anchor);   // re-renders drop it: put it back on top
    flush();
    if (!window.PORTAL || !window.PORTAL.ask) return;
    // the three cells, as Home's tiles have them: a score, locked (no plan for it yet), or free (no program)
    var full = 0, scored = 0;
    ['eat', 'move', 'mind'].forEach(function (k) {
      var s = t.querySelector('.vStrip .p-' + k); if (!s) return;
      if (s.classList.contains('m-free')) return PORTAL.cell(PI[k], 'free', { eat: 'Log meals', move: 'Track moves', mind: 'Unwind' }[k]);
      if (s.classList.contains('m-lock')) return PORTAL.cell(PI[k], 'lock');
      var pc = s.querySelector('.pct'); if (!pc) return; var n = parseInt(pc.textContent, 10) || 0;
      scored++; if (n >= 100) full++; PORTAL.score(PI[k], n);
    });
    // the question: Home's next action, or Home's static line when there is nothing to tap
    slot.classList.toggle('np-noarr', !h && !FREE);   // program before a plan: the line stands alone, no arrow (30 Dec); free users keep theirs
    if (h) {
      var h3 = h.querySelector('h3'), who = h.querySelector('.who'), pil = PI[(who && who.dataset.pil) || 'eat'];
      // every score at 100: nothing left to ask, so the hero celebrates and goes still
      // the day done (hero-logic: Milind with his arms crossed, no button)
      if ((scored && full === scored) || h.classList.contains('dim')) { go = function () {}; PORTAL.setStatic(true); PORTAL.setFigure('a/milind-move.webp'); return ask(0, pickOf('done'), true, true); }
      PORTAL.setStatic(false); PORTAL.setFigure(null);
      go = function () { var b = d.querySelector('#todo .hscene [data-hero="go"]'); if (b) b.click(); };
      return ask(pil, pickOf(slotOf(h)) || (h3 ? h3.textContent.replace(/\s+/g, ' ').trim() : ''), false);
    }
    // free users and before a plan: Home's hero is static (Milind and one line pointing below), so the portal is too
    go = function () {}; PORTAL.setStatic(true); PORTAL.setFigure('a/milind-free-move.webp');   // as Home's static hero: Milind, the line, an arrow pointing below
    var f3 = fh && fh.querySelector('h3');
    if (!FREE && !info.on) { info.on = 1; var qe = d.getElementById('np-q'); info(); qe && new MutationObserver(info).observe(qe, { childList: true }); }   // the line can render late or re-render: put the (i) back each time
    ask(0, f3 ? f3.textContent.replace(/\s+/g, ' ').trim() : (FREE ? 'Start tracking your day here' : 'Lift your metabolism with EM3 framework'), false, true);
  }
  // full width sits flush under the tabs whatever Today's top padding is (4px, 14px for free users); that padding can
  // land after the portal does, so it is checked again while the screen settles. ponytail: timed rechecks, not an observer
  // the (i) after the line before a plan: opens the EM3 framework sheet on Home
  // before a plan: a small glass pill under the line, What is EM3?, opens the EM3 framework sheet on Home (a pill reads as tappable, an (i) did not)
  function info() {
    var row = d.querySelector('#np-portal .np-qrow'); if (!row || row.querySelector('.np-more')) return;
    var b = d.createElement('button'); b.className = 'np-more';
    b.innerHTML = 'What is EM3?<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg>';
    b.addEventListener('click', function (e) { e.stopPropagation(); window.em3Sheet && window.em3Sheet(); });
    row.appendChild(b);
  }
  function flush() { var t = d.getElementById('todo'); if (!full || !t) return; var mt = -parseFloat(getComputedStyle(t).paddingTop) + 'px'; if (slot.style.marginTop !== mt) slot.style.marginTop = mt; }
  [300, 1000, 2500].forEach(function (ms) { setTimeout(flush, ms); });
  function load(src, cb) { var s = d.createElement('script'); s.src = src; s.onload = cb; d.body.appendChild(s); }
  var tries = 0;
  (function wait() {
    var todo = d.getElementById('todo');
    if (!todo || !todo.querySelector('.vStrip')) { if (tries++ < 80) setTimeout(wait, 120); return; }
    sync();
    new MutationObserver(function (recs) { if (recs.every(function (r) { return slot.contains(r.target); })) return; sync(); })
      .observe(todo, { childList: true, subtree: true, characterData: true });
    load(BASE + 'portal.js', function () {
      load(BASE + 'variants/' + variant.replace(/-(light|glass)$/, '') + '.js', function () {   // a light variant lives in its dark sibling's file
        PORTAL.bridge.go = function () { go(); };
        sync(); PORTAL.start(variant);
      });
    });
  })();
})();
