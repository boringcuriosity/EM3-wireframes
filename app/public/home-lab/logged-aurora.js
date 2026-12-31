/* The standard Logged moment (31 Dec): Aurora rise from home-lab/log-anim.html, on the real Home.
   Soft mint and green lights drift up from the bottom and pool into a light wash, a tick settles and draws, "Logged" rises,
   it holds a beat, then clears back to the day. GFLogged.play({ land }) calls land() as the wash starts to clear, so the
   day's own changes (ticks, score climb) play in view as the light lifts off them. Tap anywhere to clear early. */
(function () {
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => cl((t - a) / (b - a));
  const eOut = x => 1 - Math.pow(1 - x, 3), eIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const HOLD = 2.1, OUT = .7;   // seconds: covered with the tick by about 1.2s, clears from 2.1s over 0.7s

  const css = document.createElement('style');
  css.textContent = `
    .lga { position: fixed; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 390px; z-index: 60; overflow: hidden; }
    .lga canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
    .lga .msg { position: absolute; left: 0; right: 0; top: 42%; display: grid; justify-items: center; gap: 14px; pointer-events: none; }
    .lga .disc { width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; background: #299D6B; box-shadow: 0 10px 28px -8px rgba(41,157,107,.55), 0 0 0 6px rgba(255,255,255,.55); opacity: 0; }
    .lga .disc path { fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 24; stroke-dashoffset: 24; }
    .lga b { font: 600 20px/1 Roboto, sans-serif; color: #054F31; letter-spacing: -.2px; opacity: 0; }`;
  document.head.append(css);

  function play(o) {
    const host = document.createElement('div'); host.className = 'lga'; host.setAttribute('role', 'status'); host.setAttribute('aria-label', 'Logged');
    host.innerHTML = '<canvas></canvas><div class="msg"><span class="disc"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b></b></div>';
    document.body.append(host);
    const cv = host.querySelector('canvas'), x = cv.getContext('2d'), disc = host.querySelector('.disc'), tick = host.querySelector('path'), word = host.querySelector('b');
    word.textContent = (o && o.text) || 'Logged'; host.setAttribute('aria-label', word.textContent);   // e.g. 2 foods logged, 1 small move logged, 3 activities logged
    const r = host.getBoundingClientRect(), W = r.width, H = r.height, d = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t0 = null, landed = false, outAt = HOLD;
    const land = () => { if (landed) return; landed = true; o && o.land && o.land(); };
    host.addEventListener('click', () => { if (t0 != null) outAt = Math.min(outAt, (performance.now() - t0) / 1000); });   // tap clears it now
    try { navigator.vibrate && navigator.vibrate(10); } catch (e) {}

    const blob = (cx, cy, rr, c, a) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, rr); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); };
    const frame = now => {
      if (t0 == null) t0 = now;
      const t = reduce ? Math.max(1.3, (now - t0) / 1000) : (now - t0) / 1000;
      const p = eOut(seg(t, 0, 1.1)), out = eIO(seg(t, outAt, outAt + OUT));
      if (t >= outAt) land();
      x.clearRect(0, 0, W, H); x.globalAlpha = 1 - out;
      const top = H * (1 - p * 1.25), g = x.createLinearGradient(0, top, 0, H);   // the wash follows the lights up
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(236,253,243,1)'); g.addColorStop(1, 'rgba(209,250,223,1)');
      x.fillStyle = g; x.fillRect(0, top, W, H - top);
      [[.2, '108,233,166', .55, 1], [.75, '50,213,131', .4, .8], [.45, '166,244,197', .6, 1.2], [.6, '41,157,107', .25, .9]].forEach(([fx, c, a, s], i) =>
        blob(W * fx + Math.sin(t * .6 + i * 2) * 18, H + 160 - p * (H * (.55 + i * .08)) + Math.sin(t * .9 + i) * 10, W * .62 * s, c, a));
      x.globalAlpha = 1;
      const k = eOut(seg(t, .55, .95)), w = eOut(seg(t, .8, 1.2));
      disc.style.opacity = k * (1 - out); disc.style.transform = `scale(${.7 + .3 * k})`;   // settles in, no overshoot
      tick.style.strokeDashoffset = 24 * (1 - eOut(seg(t, .75, 1.1)));
      word.style.opacity = w * (1 - out); word.style.transform = `translateY(${(1 - w) * 8}px)`;
      if (out >= 1) { host.remove(); o && o.done && o.done(); return; }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  window.GFLogged = { play };
})();
