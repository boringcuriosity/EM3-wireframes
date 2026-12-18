/* Orbit: the score hero's ring of pearls, big and slow, rising from the right edge.
   Two rings turn in opposite directions; pearls alternate large and small like the hero's zigzag. */
(function () {
  PORTAL.pair('orbarc', 'Orbit', 'blur', function (c, o) {
    var cx = o.w * 1.02, cy = o.h * .5;
    [[o.h * .46, 40, .06, 1], [o.h * .72, 60, -.035, .75], [o.h * 1.0, 80, .02, .45]].forEach(function (ring) {
      var rad = ring[0], n = ring[1], spin = o.t * ring[2] * (1 + o.pulse);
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
