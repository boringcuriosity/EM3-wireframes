/* Orb tide: orbs rise from the bottom of the window like a slow tide, swelling at a rolling crest,
   and thin out to fine dots before the question. */
(function () {
  function ss(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function field(x, y, t) {   /* y here is 0 at the top, in window heights */
    var crest = .72 + .07 * Math.sin(x * 2.6 + t * .7) + .03 * Math.sin(x * 7.1 - t * 1.2);
    var body = ss(crest - .24, crest, y);                    /* water below the crest */
    var swell = .6 + .4 * Math.sin(x * 5 - t * 1.3 + y * 4);
    return body * swell + .35 * Math.exp(-Math.pow((y - crest) / .05, 2));   /* a brighter line of orbs on the crest */
  }
  function draw(c, o) { PORTAL.dots(c, { w: o.w, h: o.h, t: o.t, gap: 18, rmin: .9, rmax: 5 + 1.4 * o.pulse, light: o.light }, field); }
  PORTAL.add('orbtide', { name: 'Orb tide', swap: 'drop', draw: draw });
  PORTAL.add('orbtide-light', { name: 'Orb tide, light', swap: 'drop', draw: draw, light: true });
})();
