/* Fizz: orbs rise from the bottom like bubbles in a glass, swaying as they go, fading before the question. */
(function () {
  var N = 52, R = PORTAL.rand(21), b = [];
  for (var i = 0; i < N; i++) b.push({ x: R(), s: .4 + R() * .6, off: R(), sw: R() * 6.28, r: 1.6 + R() * 4 });
  PORTAL.pair('orbfizz', 'Fizz', 'drop', function (c, o) {
    b.forEach(function (p) {
      var k = (p.off + o.t * .045 * p.s * (1 + .8 * o.pulse)) % 1;     /* 0 at the bottom, 1 at the top */
      var y = o.h * (1.05 - k * 1.1), x = (p.x + .025 * Math.sin(o.t * 1.1 + p.sw + k * 6)) * o.w;
      var a = Math.min(1, k * 6) * (1 - Math.max(0, (k - .55) / .4));   /* fade in at the bottom, out past the middle */
      PORTAL.orb(c, x, y, p.r * (.7 + .3 * (1 - k)), Math.max(0, a) * PORTAL.quiet(x, y, o.w, o.h, .25), o.light);
    });
  });
})();
