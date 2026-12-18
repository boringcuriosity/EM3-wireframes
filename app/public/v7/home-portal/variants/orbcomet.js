/* Comet: a bright pearl travels round a wide orbit from the right edge, its tail of shrinking orbs behind it;
   faint pearls mark the path. */
(function () {
  PORTAL.pair('orbcomet', 'Comet', 'drop', function (c, o) {
    var cx = o.w * .9, cy = o.h * .5, rx = o.h * .62, ry = o.h * .46, n = 60;
    var pos = function (a) { return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
    for (var j = 0; j < n; j++) { var p = pos(j / n * 6.2832); PORTAL.orb(c, p[0], p[1], 1.1, .35, o.light); }
    [0, Math.PI].forEach(function (off) {   /* two comets, opposite each other */
      var head = o.t * .55 * (1 + o.pulse) + off;
      for (var k = 0; k < 18; k++) {
        var p2 = pos(head - k * .075), f = 1 - k / 18;
        PORTAL.orb(c, p2[0], p2[1], 1.4 + 4.6 * f * f, f * PORTAL.quiet(p2[0], p2[1], o.w, o.h, .35), o.light);
      }
    });
  });
})();
