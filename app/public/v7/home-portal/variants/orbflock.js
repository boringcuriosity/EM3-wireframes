/* Murmuration: a flock of orbs wheels through the right side of the window, stretching and gathering
   like starlings at dusk, after the Cloud Drop hero's own murmuration intro. */
(function () {
  var N = 70, R = PORTAL.rand(3), f = [];
  for (var i = 0; i < N; i++) f.push({ a: R() * 6.28, d: Math.sqrt(R()), lag: R() * 1.2, r: 1.4 + R() * 3.8 });
  PORTAL.pair('orbflock', 'Murmuration', 'wave', function (c, o) {
    f.forEach(function (p) {
      var t = o.t * .42 - p.lag;
      var hx = o.w * (.74 + .16 * Math.sin(t * .9)), hy = o.h * (.48 + .22 * Math.sin(t * 1.3 + 1));   /* the flock's heading */
      var stretch = 1.6 + .8 * Math.sin(t * .7), spread = (52 + 22 * Math.sin(t * .5)) * (1 + .6 * o.pulse);
      var x = hx + Math.cos(p.a + t * .8) * p.d * spread * stretch, y = hy + Math.sin(p.a + t * .8) * p.d * spread * .6;
      PORTAL.orb(c, x, y, p.r, .4 + .6 * (1 - p.d) * PORTAL.quiet(x, y, o.w, o.h, .4), o.light);
    });
  });
})();
