/* Score orbit: the score hero's ring, big, rising from the right edge. Pearls light up to the pillar's
   score (54 for Eat, 40 Move, 49 Mind), the rest stay as faint beads, and the lit end breathes. */
(function () {
  PORTAL.pair('orbgauge', 'Score orbit', 'blur', function (c, o) {
    var cx = o.w * .97, cy = o.h * .5, rad = o.h * .58, n = 42, lit = o.score / 100;
    for (var j = 0; j < n; j++) {
      var k = j / (n - 1), ang = Math.PI * .62 + k * Math.PI * .76 + Math.sin(o.t * .25) * .02;   /* an arc facing left */
      var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad * 1.05, big = j % 2 === 0;
      if (k <= lit) {
        var head = Math.max(0, 1 - (lit - k) * 12), r = (big ? 4.6 : 2.4) * (1 + .35 * head * (.6 + .4 * Math.sin(o.t * 2)));
        PORTAL.orb(c, x, y, r, PORTAL.quiet(x, y, o.w, o.h, .35), o.light);
      } else {
        c.fillStyle = o.light ? 'rgba(16,24,40,.12)' : 'rgba(255,255,255,.14)';
        c.beginPath(); c.arc(x, y, big ? 2.6 : 1.4, 0, 6.2832); c.fill();
      }
    }
    for (var i = 0; i < 70; i++) {   /* a faint outer orbit */
      var a2 = i / 70 * 6.2832 - o.t * .03, x2 = cx + Math.cos(a2) * rad * 1.45, y2 = cy + Math.sin(a2) * rad * 1.5;
      if (x2 < 0 || y2 < 0 || y2 > o.h) continue;
      PORTAL.orb(c, x2, y2, 1.3, .5, o.light);
    }
  });
})();
