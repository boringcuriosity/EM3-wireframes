/* Orb waves: a dotted-waves field (after React Bits' Dotted Waves) drawn with the score heroes' own orbs.
   Blobs of orbs swell and drift across the window; behind the question they shrink to fine dots so it reads. */
(function () {
  function ss(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function field(x, y, t) {
    var v = .5 + .5 * Math.sin(x * 4.2 + t * .5 + 1.8 * Math.sin(y * 3.3 - t * .35)) * Math.cos(y * 3.6 - t * .4 + 1.5 * Math.cos(x * 2.4 + t * .28));
    return ss(.32, .94, v);
  }
  function quiet(x, y) { return 1 - .68 * (1 - ss(.55, .8, x)) * (1 - ss(.5, .66, y)); }
  function draw(c, o) { PORTAL.dots(c, { w: o.w, h: o.h, t: o.t, gap: 19, rmin: .9, rmax: 5.2 + 1.2 * o.pulse, light: o.light }, field, quiet); }
  PORTAL.add('orbwave', { name: 'Orb waves', swap: 'blur', draw: draw });
  PORTAL.add('orbwave-light', { name: 'Orb waves, light', swap: 'blur', draw: draw, light: true });
})();
