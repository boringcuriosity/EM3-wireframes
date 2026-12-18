/* Ripples: rings of orbs spread out from behind the arrow, like a drop in still water.
   Each ring is born small and bright and fades as it widens. */
(function () {
  PORTAL.pair('orbripple', 'Ripples', 'drop', function (c, o) {
    var cx = o.w * .86, cy = o.h * .42, max = Math.hypot(o.w, o.h) * .9, step = 46, speed = 22 * (1 + .8 * o.pulse);
    for (var k = 0; k < 9; k++) {
      var rad = (o.t * speed + k * step) % (step * 9);
      if (rad < 18 || rad > max) continue;
      var life = 1 - rad / max, n = Math.max(8, Math.round(rad * 6.28 / 24)), orbR = 1.2 + 4.2 * life;
      for (var j = 0; j < n; j++) {
        var ang = j / n * 6.2832 + rad * .004;
        var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad * .82;
        if (x < -8 || x > o.w + 8 || y < -8 || y > o.h + 8) continue;
        PORTAL.orb(c, x, y, orbR, Math.min(1, rad / 40) * (.25 + .75 * life) * PORTAL.quiet(x, y, o.w, o.h, .3), o.light);
      }
    }
  });
})();
