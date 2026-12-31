/* Spiral: pearls wind out from behind the arrow along a slowly turning golden spiral, growing as they go. */
(function () {
  var ang = 0, last = null, done = 0, lastMix = 1, TURN = 1.25;   /* the angle builds up frame by frame, never jumps */
  var ease = function (k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  PORTAL.pair('orbspiral', 'Spiral', 'wave', function (c, o) {
    var dt = last == null ? 0 : Math.min(.05, Math.max(0, o.t - last)); last = o.t;
    ang -= dt * .18;   /* turns right to left (anticlockwise) */
    /* on a change the whole spiral turns together, about 70 degrees, easing in and out over the colour change */
    var mix = o.mix == null ? 1 : o.mix;
    if (mix < lastMix) done += TURN * ease(lastMix); lastMix = mix;   /* a new change: bank the turn so far, so it carries on without a jump */
    var cx = o.w * .86, cy = o.h * .42, n = 90, spin = ang - done - TURN * ease(mix), breathe = 1 + .1 * o.pulse * o.pulse;   /* on a change the spiral breathes out and settles */
    /* soft glows in the pillar's colour so the window has depth: behind the spiral, low on the left, a faint wash at the top */
    var glow = function (x, y, r, rgb, al) { var g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(' + rgb.join(',') + ',' + al + ')'); g.addColorStop(1, 'rgba(' + rgb.join(',') + ',0)'); c.fillStyle = g; c.fillRect(0, 0, o.w, o.h); };
    var br = 1 + .15 * Math.sin(o.t * .6) + .3 * o.pulse;   /* breathes slowly, swells on a change */
    glow(cx, cy, o.h * .95 * br, o.col, o.light ? .16 : .32);
    glow(o.w * .08, o.h * 1.05, o.h * .9, o.col2, o.light ? .12 : .14);
    glow(o.w * .35, -o.h * .25, o.h * .8, o.col2, o.light ? .1 : .07);   /* turns right to left (anticlockwise) */
    for (var j = 1; j < n; j++) {
      var a = j * 2.39996 + spin, rad = 7 * Math.sqrt(j) * 2.1 * breathe;   /* golden angle, sunflower spacing */
      var x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
      if (x < -6 || x > o.w + 6 || y < -6 || y > o.h + 6) continue;
      var r = 1 + 4 * Math.min(1, j / n * 1.6), a2 = .35 + .65 * (1 - j / n);
      var mk = Math.max(0, Math.min(1, mix * 1.7 - j / n * .7));   /* the new colour starts at the heart and spreads out along the arms */
      PORTAL.orb(c, x, y, r, a2 * PORTAL.quiet(x, y, o.w, o.h, .3), o.light, ease(mk));
    }
  });
  PORTAL.V.orbspiral.blur = PORTAL.V['orbspiral-light'].blur = true;   /* frosted Eat, Move, Mind row */
  /* a skin on the same layout (31 Dec): glass, frosted panes on a soft colour mesh */
  ['glass'].forEach(function (k) { var l = PORTAL.V['orbspiral-light']; PORTAL.add('orbspiral-' + k, { name: 'Spiral, ' + k, swap: l.swap, draw: l.draw, light: true, blur: true, skin: k }); });
})();
