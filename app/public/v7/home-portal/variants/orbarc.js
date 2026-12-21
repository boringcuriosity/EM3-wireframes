/* Orbit: the score hero's ring of pearls, big and slow, rising from the right edge.
   Two rings turn in opposite directions; pearls alternate large and small like the hero's zigzag. */
(function () {
  var turn = [0, 0, 0], last = null;   /* each ring's turn builds up frame by frame, so a change never jumps */
  PORTAL.pair('orbarc', 'Orbit', 'blur', function (c, o) {
    var dt = last == null ? 0 : Math.min(.05, Math.max(0, o.t - last)); last = o.t;
    var cx = o.w * 1.02, cy = o.h * .5, ri = 0;
    [[o.h * .46, 40, .06, 1], [o.h * .72, 60, -.035, .75], [o.h * 1.0, 80, .02, .45]].forEach(function (ring) {
      var k = ri++; turn[k] += dt * ring[2] * (1 + .6 * o.pulse); var rad = ring[0] * (1 + .05 * o.pulse * o.pulse), n = ring[1], spin = turn[k];
      for (var j = 0; j < n; j++) {
        var ang = j / n * 6.2832 + spin, big = j % 2 === 0;
        var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
        if (x < -10 || y < -10 || y > o.h + 10) continue;
        var breathe = .85 + .15 * Math.sin(o.t * 1.2 + j);
        PORTAL.orb(c, x, y, (big ? 4.6 : 2) * breathe, ring[3] * PORTAL.quiet(x, y, o.w, o.h, .35), o.light);
      }
    });
  });
})();
