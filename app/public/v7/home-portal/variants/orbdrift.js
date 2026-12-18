/* Constellation: orbs at three depths drift slowly sideways like bokeh in a night sky; near ones are
   bigger, brighter and faster, far ones fine and dim. A few twinkle. */
(function () {
  var N = 46, R = PORTAL.rand(7), pts = [];
  for (var i = 0; i < N; i++) pts.push({ x: R(), y: R(), z: .25 + .75 * Math.pow(R(), 1.6), ph: R() * 6.28, tw: R() < .25 });
  PORTAL.pair('orbdrift', 'Constellation', 'blur', function (c, o) {
    pts.forEach(function (p) {
      var x = ((p.x + o.t * .03 * p.z * (1 + o.pulse)) % 1.1) * o.w * 1.1 - o.w * .05;
      var y = (p.y + .015 * Math.sin(o.t * .5 + p.ph)) * o.h;
      var r = 1 + p.z * 5.2, a = .25 + .75 * p.z;
      if (p.tw) a *= .55 + .45 * Math.sin(o.t * 1.6 + p.ph);
      PORTAL.orb(c, x, y, r, a * PORTAL.quiet(x, y, o.w, o.h, .35), o.light);
    });
  });
})();
