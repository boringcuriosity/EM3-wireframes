/* Sunrise: half rings of orbs rise from the bottom right corner like a rising sun, slowly breathing outwards. */
(function () {
  PORTAL.pair('orbrise', 'Sunrise', 'drop', function (c, o) {
    var cx = o.w * .84, cy = o.h * 1.02;
    for (var k = 0; k < 6; k++) {
      var rad = 34 + k * 30 + 6 * Math.sin(o.t * .8 - k * .6) + 10 * o.pulse, n = Math.round(rad * 3.1416 / 17);
      for (var j = 0; j <= n; j++) {
        var ang = Math.PI + j / n * Math.PI, x = cx + Math.cos(ang) * rad * 1.15, y = cy + Math.sin(ang) * rad;
        if (x < -6 || x > o.w + 6) continue;
        var r = Math.max(1, 4.6 - k * .65), a = (1 - k * .13) * (.75 + .25 * Math.sin(o.t * 1.5 + j * .5 - k));
        PORTAL.orb(c, x, y, r, a * PORTAL.quiet(x, y, o.w, o.h, .3), o.light);
      }
    }
  });
})();
