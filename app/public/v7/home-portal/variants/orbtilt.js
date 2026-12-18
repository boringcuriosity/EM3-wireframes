/* Rings in 3D: two tilted orbits of pearls, like planetary rings; pearls swing to the front bigger and brighter,
   and to the back smaller and dim. */
(function () {
  PORTAL.pair('orbtilt', 'Rings in 3D', 'blur', function (c, o) {
    var cx = o.w * .8, cy = o.h * .44, items = [];
    [[o.h * .55, .32, -.35, 26, .35], [o.h * .8, .22, .28, 36, -.22]].forEach(function (rg) {
      var R = rg[0], squash = rg[1], tilt = rg[2], n = rg[3], spin = o.t * rg[4] * (1 + o.pulse);
      for (var j = 0; j < n; j++) {
        var a = j / n * 6.2832 + spin, ex = Math.cos(a) * R, ey = Math.sin(a) * R * squash, z = Math.sin(a);
        items.push({ x: cx + ex * Math.cos(tilt) - ey * Math.sin(tilt), y: cy + ex * Math.sin(tilt) + ey * Math.cos(tilt), z: z });
      }
    });
    items.sort(function (p, q) { return p.z - q.z; }).forEach(function (p) {
      var d = (p.z + 1) / 2;   /* 0 back, 1 front */
      PORTAL.orb(c, p.x, p.y, 1.6 + 4 * d, (.3 + .7 * d) * PORTAL.quiet(p.x, p.y, o.w, o.h, .3), o.light);
    });
  });
})();
