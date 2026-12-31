/* Next action portal. Shared behaviour for every variant:
   the window opens from a line, the next action's pictogram and question arrive, scores count up.
   The next action changes on its own with the time of day and what is left (here: ?act=0|1|2, or &auto=1 to cycle).
   Each score opens its pillar's detail page.
   A variant (variants/<id>.js) gives its background (a WebGL shader `frag`, or a 2D `draw` for the orb dots)
   and its question swap style; `light: true` puts the window in light mode. */
(function () {
  var P = window.PORTAL = { V: {}, add: function (id, o) { this.V[id] = o; } };
  var Q = new URLSearchParams(window.NP_QS || location.search);
  var AUTO = Q.get('auto') === '1';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function hex(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }

  var PIL = [
    { name: 'Eat', pic: '/v7/home-portal/img/eat.png', href: '/v7/r3/eat.html', q: 'What did you have for breakfast?', score: 54, a: hex('#299D6B'), b: hex('#8FE0BB'), css: '#8FE0BB', tint: '#F3FCF8', orb: {} },
    { name: 'Move', pic: '/v7/home-portal/img/move.png', href: '/move/index.html', q: 'Ready for your morning workout?', score: 40, a: hex('#444CE7'), b: hex('#A4BCFD'), css: '#A4BCFD', tint: '#F5F8FF',
      orb: { '#246649': '#444CE7', '#79CCA8': '#8098F9', '#ABE6CC': '#A4BCFD', '#59B38C': '#6172F3', '0.160784 0 0 0 0 0.615686 0 0 0 0 0.419608': '0.502 0 0 0 0 0.596 0 0 0 0 0.976' } },
    { name: 'Mind', pic: '/v7/home-portal/img/mind.png', href: '/v7/mind/index.html', q: 'Ready to slow the afternoon down?', score: 49, a: hex('#CDA935'), b: hex('#FDE8A4'), css: '#FDE8A4', tint: '#FFFBEE',
      orb: { '#246649': '#A68A2D', '#79CCA8': '#F9DD80', '#ABE6CC': '#FDE8A4', '#59B38C': '#E7C144', '0.160784 0 0 0 0 0.615686 0 0 0 0 0.419608': '0.906 0 0 0 0 0.757 0 0 0 0 0.267' } }
  ];
  var PH = +(document.getElementById('np-slot') || {dataset:{}}).dataset.ph || 216;   /* a page can ask for a shorter hero (data-ph), e.g. with no score row */

  var $ = function (id) { return document.getElementById('np-' + id); };
  var slot = $('slot'), portal = $('portal'), qEl = $('q'), pic = $('pic'), go = $('go');
  portal.style.setProperty('--ph', PH + 'px');

  // ---- tiny tween
  var inOut = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var outC = function (t) { return 1 - Math.pow(1 - t, 3); };
  function tween(ms, fn, ease, done) {
    if (RM) { fn(1); if (done) done(); return; }
    var t0 = performance.now();
    (function step(now) {
      var k = Math.max(0, Math.min(1, (now - t0) / ms)); fn((ease || inOut)(k));   /* rAF's frame time can be earlier than t0: never run backwards */
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
  }

  // ---- state
  var A0 = +(Q.get('act') || 0) % 3;
  var S = { act: A0, open: 0, mix: 1, pulse: 0, from: A0, t0: performance.now() };

  // ---- scores: each opens its pillar's detail page
  var scores = $('scores');
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  PIL.forEach(function (p) {
    var c = document.createElement('a'); c.className = 'np-sc'; c.href = p.href;
    c.innerHTML = '<small>' + p.name + CHEV + '</small><b><span>0</span><sup>%</sup></b>';
    scores.appendChild(c);
  });
  function mark() {
    portal.style.setProperty('--pc', PIL[S.act].css);
    portal.style.setProperty('--pt', PIL[S.act].tint);
    portal.style.setProperty('--pa', ['#299D6B', '#444CE7', '#CDA935'][S.act]);   /* the pillar's main colour, for the em3 and glass skins */
    [].forEach.call(scores.children, function (c, i) { c.classList.toggle('on', i === S.act); });
  }

  // ---- question swaps, one style per variant
  function words(s, chars) {
    return s.split(' ').map(function (w) {
      return '<span class="np-w">' + (chars ? (w.match(/.[\uFE0F\u200D]?/gu) || []).map(function (c) {   /* keep emoji whole (❤️ = heart + its colour marker) */ return '<span class="np-c" style="display:inline-block">' + c + '</span>'; }).join('') : w) + '</span>';
    }).join(' ');
  }
  var IN = {
    blur: function (el) { el.animate([{ opacity: 0, filter: 'blur(12px)', transform: 'scale(1.02)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }); },
    drop: function (el) { el.animate([{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(-16px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }); },
    mask: function (el) {
      el.style.opacity = 1;
      tween(900, function (k) { var x = -30 + k * 160; el.style.webkitMaskImage = el.style.maskImage = 'linear-gradient(90deg,#000 ' + x + '%,transparent ' + (x + 30) + '%)'; }, outC,
        function () { el.style.webkitMaskImage = el.style.maskImage = 'none'; });
    },
    wave: function (el) {
      el.style.opacity = 1;
      [].forEach.call(el.querySelectorAll('.np-c'), function (c, i) {
        c.animate([{ opacity: 0, transform: 'translateY(18px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 480, delay: i * 8, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
      });
    },
    ink: function (el) { el.animate([{ opacity: 0, filter: 'blur(16px)', letterSpacing: '2px' }, { opacity: 1, filter: 'blur(0)', letterSpacing: '-.2px' }], { duration: 1000, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }); }
  };
  function setQ(p, mode, first) {
    var put = function () {
      qEl.getAnimations().forEach(function (an) { an.cancel(); });   /* clear the fade-out, or modes that animate letters leave the question invisible */
      if (qEl.contains(go)) qEl.parentNode.appendChild(go);   /* lift the arrow out before the text is replaced */
      qEl.innerHTML = words(p.q, mode === 'wave'); pic.src = p.pic;
      if (slot.classList.contains('np-cta-inline') || portal.classList.contains('np-static')) { var lw = qEl.querySelector('.np-w:last-child'); if (lw) lw.appendChild(go); }   /* the arrow rides on the last word, never on a line of its own */
      if (RM) { qEl.style.opacity = 1; pic.style.opacity = 1; return; }
      (IN[mode] || IN.blur)(qEl);
      pic.animate([{ opacity: 0, transform: 'scale(.82) translateY(6px)', filter: 'blur(6px) drop-shadow(0 6px 14px rgba(0,0,0,.45))' }, { opacity: 1, transform: 'none', filter: 'blur(0) drop-shadow(0 6px 14px rgba(0,0,0,.45))' }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
    };
    if (first || RM) return put();
    qEl.animate([{ opacity: 1 }, { opacity: 0, filter: 'blur(6px)' }], { duration: 160, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
    pic.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.9)' }], { duration: 160, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
    setTimeout(put, 170);
  }

  function pick(i) {
    if (i === S.act || S.open < 1) return;
    S.from = S.act; S.act = i; S.mix = 0; S.pulse = 1; mark();
    tween(1100, function (k) { S.mix = k; }, outC);
    setQ(PIL[i], P.cur.swap);
  }

  // ---- WebGL background
  var PRE = [
    'precision highp float;',
    'uniform vec2 uRes; uniform float uTime, uMix, uPulse, uTab, uOpen; uniform vec3 uA, uB, uPA, uPB; uniform vec2 uOrigin;',
    'const vec3 BASE = vec3(.035,.047,.066);',
    'vec3 cA(){return mix(uPA,uA,uMix);} vec3 cB(){return mix(uPB,uB,uMix);}',
    /* sin-free hash: sin() of large numbers is imprecise on phone GPUs (Apple, Mali) and flattens the pattern there */
    'float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}',
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}',
    'float grain(vec2 c){return (hash(c+fract(uTime*7.)*97.)-.5)*.03;}',
    ''].join('\n');
  function startGL(frag) {
    var cv = $('gl'), g = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!g) return;
    function sh(type, src) { var s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(s)); return s; }
    var pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, PRE + frag));
    g.linkProgram(pr); g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    var loc = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    var U = {}; ['uRes', 'uTime', 'uMix', 'uPulse', 'uTab', 'uOpen', 'uA', 'uB', 'uPA', 'uPB', 'uOrigin'].forEach(function (n) { U[n] = g.getUniformLocation(pr, n); });
    var dpr = Math.min(2, devicePixelRatio || 1), last = performance.now();
    (function frame(now) {
      var w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; g.viewport(0, 0, w, h); }
      var dt = Math.max(0, (now - last) / 1000); last = now;
      S.pulse *= Math.exp(-dt * 1.6);
      var a = PIL[S.act], b = PIL[S.from];
      g.uniform2f(U.uRes, w, h); g.uniform1f(U.uTime, RM ? 4 : (now - S.t0) / 1000);
      g.uniform1f(U.uMix, S.mix); g.uniform1f(U.uPulse, S.pulse); g.uniform1f(U.uTab, 0.); g.uniform1f(U.uOpen, S.open);
      g.uniform3fv(U.uA, a.a); g.uniform3fv(U.uB, a.b); g.uniform3fv(U.uPA, b.a); g.uniform3fv(U.uPB, b.b);
      g.uniform2f(U.uOrigin, 44 / portal.clientWidth, 1 - 42 / PH);  /* the pictogram: new colour floods out of it */
      g.drawArrays(g.TRIANGLES, 0, 3);
      if (!RM) requestAnimationFrame(frame);
    })(last);
  }

  // ---- 2D background: a grid of the score heroes' own orbs (v7/r3/heroes/cloud/orb.svg), recoloured per pillar
  //      the same way each pillar's hero recolours them (window.HERO_ORB in move/index.html, v7/mind/index.html)
  var SPR = [];
  function sprites(cb) {
    fetch('/v7/r3/heroes/cloud/orb.svg').then(function (r) { return r.text(); }).then(function (svg) {
      var left = PIL.length;
      PIL.forEach(function (p, i) {
        var t = svg; Object.keys(p.orb).forEach(function (k) { t = t.split(k).join(p.orb[k]); });
        var img = new Image(), cv = document.createElement('canvas'); cv.width = cv.height = 64;
        img.onload = function () { cv.getContext('2d').drawImage(img, 0, 0, 64, 64); SPR[i] = cv; if (!--left) cb(); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(t);
      });
    });
  }
  function lerp(a, b, k) { return a.map(function (x, i) { return Math.round((x + (b[i] - x) * k) * 255); }); }
  /* one dot per grid cell; field(x, y, t) gives 0..1, mask(x, y) dims it (e.g. behind the question).
     Small values draw as plain dots, larger ones as orbs, crossfading orb colours while the pillar changes */
  P.dots = function (c, o, field, mask) {
    var g = o.gap, k = S.mix, A = PIL[S.act], B = PIL[S.from];
    var dot = lerp(o.light ? B.a : B.b, o.light ? A.a : A.b, k);
    c.fillStyle = 'rgb(' + dot.join(',') + ')';
    for (var y = g / 2; y < o.h; y += g) for (var x = g / 2; x < o.w; x += g) {
      var f = field(x / o.h, y / o.h, o.t), m = mask ? mask(x / o.w, y / o.h) : 1;
      f = Math.max(0, Math.min(1, f)) * m; if (f < .04) continue;
      var r = o.rmin + (o.rmax - o.rmin) * f * f;
      if (r < 2.6) { c.globalAlpha = (o.light ? .35 : .3) + .5 * f; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); continue; }
      var d = r * 2;
      if (k < 1) { c.globalAlpha = 1 - k; c.drawImage(SPR[S.from], x - r, y - r, d, d); }
      c.globalAlpha = k; c.drawImage(SPR[S.act], x - r, y - r, d, d);
    }
    c.globalAlpha = 1;
  };
  /* one orb at x, y with radius r and opacity a; tiny ones draw as plain dots. Crossfades pillar colours */
  P.orb = function (c, x, y, r, a, light, mk) {   /* mk: this orb's own colour mix, so a variant can sweep the new colour through its orbs */
    if (a <= .01 || r < .3) return;
    var k = mk == null ? S.mix : mk, A = PIL[S.act], B = PIL[S.from];
    if (r < 2.2) {
      c.fillStyle = 'rgb(' + lerp(light ? B.a : B.b, light ? A.a : A.b, k).join(',') + ')';
      c.globalAlpha = a * (light ? .7 : .6); c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); c.globalAlpha = 1; return;
    }
    var d = r * 2;
    if (k < 1) { c.globalAlpha = a * (1 - k); c.drawImage(SPR[S.from], x - r, y - r, d, d); }
    c.globalAlpha = a * k; c.drawImage(SPR[S.act], x - r, y - r, d, d); c.globalAlpha = 1;
  };
  /* keeps the pictogram and question corner calm: 1 in the open, down to `low` behind the text */
  P.quiet = function (x, y, w, h, low) {
    var sx = Math.max(0, Math.min(1, (x / w - .5) / .25)), sy = Math.max(0, Math.min(1, (y / h - .5) / .18));
    var inside = (1 - sx) * (1 - sy); return 1 - (1 - (low == null ? .3 : low)) * inside;
  };
  P.rand = function (seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  /* a variant with a light sibling: id and id-light */
  P.pair = function (id, name, swap, draw) { P.add(id, { name: name, swap: swap, draw: draw }); P.add(id + '-light', { name: name + ', light', swap: swap, draw: draw, light: true }); };
  function start2D(v) {
    var cv = $('gl'), c = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), last = performance.now();
    sprites(function () {
      (function frame(now) {
        var w = cv.clientWidth, h = cv.clientHeight;
        if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
        var dt = Math.max(0, (now - last) / 1000); last = now; S.pulse *= Math.exp(-dt * 1.6);
        c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
        v.draw(c, { w: w, h: h, t: RM ? 4 : (now - S.t0) / 1000, pulse: S.pulse, mix: S.mix, light: !!v.light, score: PIL[S.from].score + (PIL[S.act].score - PIL[S.from].score) * S.mix,
          col: lerp(PIL[S.from].a, PIL[S.act].a, S.mix), col2: lerp(PIL[S.from].b, PIL[S.act].b, S.mix) });   /* the pillar's main and light colours, 0-255 */
        if (!RM) requestAnimationFrame(frame);
      })(last);
    });
  }

  // ---- opening
  P.start = function (id) {
    var v = P.cur = P.V[id] || P.V[Object.keys(P.V)[0]];
    if (v.light) slot.classList.add('np-light');
    if (v.skin) slot.classList.add('np-' + v.skin);   /* a skin restyles the same layout: em3, glass */
    if (v.draw) slot.classList.add('np-dots');
    if (v.blur) slot.classList.add('np-sblur');   /* frosted score row on a dots background */
    mark(); if (v.draw) start2D(v); else startGL(v.frag);
    qEl.style.opacity = 0;
    slot.style.overflow = 'hidden';
    var delay = RM ? 0 : 350;
    setTimeout(function () {
      tween(1150, function (k) { S.open = k; slot.style.height = (PH * k) + 'px'; }, inOut, function () { slot.style.overflow = 'visible'; });
      setTimeout(function () {
        setQ(PIL[S.act], v.swap, true);
        go.animate([{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 600, delay: 250, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }).onfinish = function () { go.style.opacity = 1; go.style.transform = 'none'; };   /* stays shown even when moved */
        [].forEach.call(scores.children, function (c, i) {
          c.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 300 + i * 90, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
          if (c.dataset.st && c.dataset.st !== 'score') return;   /* locked or free: no number to count */
          var n = c.querySelector('span'), to = PIL[i].score;
          if (!to) { paintN(c, 0); c.dataset.base = 0; return; }
          setTimeout(function () { tween(1000, function (k) { n.textContent = Math.round(to * k); }, outC, function () { paintN(c, PIL[i].score); c.dataset.base = PIL[i].score; }); }, 300 + i * 90);
        });
      }, RM ? 0 : 1000);
      setTimeout(function () { S.open = 1; if (AUTO) P.timer = setInterval(function () { pick((S.act + 1) % 3); }, 7000);   /* 7 s on each next action */ }, RM ? 0 : 1700);
    }, delay);
  };
  // ---- driven from outside (Home): P.bridge.go runs on a tap, P.ask sets the next action, P.score moves a score
  P.bridge = { go: null };
  portal.addEventListener('click', function (e) {
    if (e.target.closest('.np-sc') || portal.classList.contains('np-static')) return;   /* the scores keep their own links; a static hero does nothing */
    S.pulse = Math.max(S.pulse, .7);
    if (P.bridge.go) P.bridge.go();
  });
  P.ask = function (i, q, end, nopic) {   /* nopic: the all-done line stands alone, no pillar pictogram */
    PIL[i].q = q; go.style.visibility = end ? 'hidden' : ''; portal.classList.toggle('np-nopic', !!nopic);
    if (S.open < 1) { S.act = S.from = i; mark(); return; }
    if (i === S.act && qEl.textContent === q) return;
    var same = i === S.act; S.from = S.act; S.act = i; S.pulse = 1; mark();
    if (!same) { S.mix = 0; tween(1100, function (k) { S.mix = k; }, outC); }
    setQ(PIL[i], P.cur.swap);
  };
  /* a score cell shows a number; at zero, never 0%: a short line on how that pillar starts */
  var ZERO = ['Log a meal', 'Get moving', 'Take a pause'];
  function paintN(c, n) {
    var b = c.querySelector('b'), i = [].indexOf.call(scores.children, c); c.dataset.v = n; c.classList.toggle('np-zero', n === 0);
    if (n === 0) { b.innerHTML = '<em>' + ZERO[i] + '</em>'; return; }
    if (!b.querySelector('span')) b.innerHTML = '<span></span><sup>%</sup>';
    b.querySelector('span').textContent = n;
  }
  /* a hero with nothing to tap (free users, before a plan): the arrow stays as a quiet cue to look below */
  /* a figure standing on the score row at the right (Milind on the static heroes, as Home has him); null removes it */
  P.setFigure = function (src) {
    var f = portal.querySelector('.np-fig');
    if (!src) { if (f) f.remove(); portal.classList.remove('np-hasfig'); return; }
    if (f && f.getAttribute('src') === src) return;
    if (!f) { f = document.createElement('img'); f.className = 'np-fig'; f.alt = ''; f.setAttribute('aria-hidden', 'true'); portal.insertBefore(f, portal.querySelector('.np-body')); }
    f.src = src; portal.classList.add('np-hasfig');
  };
  P.setStatic = function (on) { portal.classList.toggle('np-static', !!on); go.setAttribute('aria-hidden', on ? 'true' : 'false'); go.tabIndex = on ? -1 : 0; };
  var LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  /* a cell that has no score: 'lock' (no plan for that pillar yet) or 'free' (no program: a line on what to do) */
  P.cell = function (i, st, line) {
    var c = scores.children[i]; if (c.dataset.st === st && c.dataset.line === line) return;
    c.dataset.st = st; c.dataset.line = line; c.classList.remove('np-zero');
    c.querySelector('b').innerHTML = st === 'lock' ? '<em class="np-lk">' + LOCK + 'Locked</em>' : '<em>' + line + '</em>';
  };
  /* a score that moved: the number follows, a +N% chip shows the gain and fades */
  P.score = function (i, n) {
    var c = scores.children[i];
    if (c.dataset.st && c.dataset.st !== 'score') c.dataset.base = '';
    c.dataset.st = 'score';
    if (!c.dataset.base) { PIL[i].score = n; if (S.open >= 1) { paintN(c, n); c.dataset.base = n; } return; }   /* before the opening count-up: just the starting value */
    if (+c.dataset.v === n) return;
    paintN(c, n); PIL[i].score = n;
    var gain = n - +c.dataset.base; if (gain <= 0) return;
    var chip = c.querySelector('.np-plus') || c.appendChild(Object.assign(document.createElement('i'), { className: 'np-plus' }));
    chip.textContent = '+' + gain + '%'; c.style.setProperty('--uc', PIL[i].css); c.classList.add('np-up'); S.pulse = Math.max(S.pulse, .8);
    clearTimeout(c._t); c._t = setTimeout(function () { c.dataset.base = n; c.classList.remove('np-up'); chip.remove(); }, 2600);
  };
})();
