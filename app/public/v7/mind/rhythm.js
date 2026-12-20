/* Mind: the Rhythm score, worked out from the cards in mind/plan.js with the Mind deck weights (mind/sandbox-simple.html):
     Sleep duration 25 the main sleep and naps together (decided 16 Nov 2026): full at the coach's target; drops to zero
                       when short by 3 h; past target + 1 h, loses 20% an hour, so a long nap can cost points
     Consistency   25  bedtime and wake time each: full within 30 min of the plan, none past 2 h, early or late alike.
                       Judged on the main sleep only (mind/sleep-rule.js): naps never move it, and one under 3 h asleep
                       gives 0. The coach's window may sit in the day, for a night-shift sleeper
     Wind-down     20  each task done earns its share
     Breathing     10  each exercise done earns its share
     Me-time       10  any one task is enough
     Mood          10  checking in counts; the answer never does
   The day starts at 0: last night counts once it is logged. The line under the score names what a gain came from,
   as Move's does (move/momentum.js), and never shows a minus. */
(function () {
  var M = window.MDPLAN; if (!M) return;
  var P = M.P, S = M.S;

  /* every sleep session we hold for today: the night's pieces (S.segs, or bed to wake) and any naps (S.naps, from
     variants/sleep.js). mind/sleep-rule.js picks the night out of them and scores it, naps adding to the hours.
     ?naps=night (doc only) counts the night alone, the rule before 16 Nov 2026 */
  var NIGHT = M.Q && M.Q.get("naps") === "night";
  function night() {
    var on = M.logged(), list = !on ? [] : (S.segs || [{ bed: S.bed, wake: S.wake }]).slice();
    (S.naps || []).forEach(function (x) { list = list.concat(x.segs || [x]); });
    return window.MDSLEEP.score(list, P, { bed: M.bedM(P.bed), wake: M.wakeM(P.wake) }, { night: NIGHT });
  }
  function parts() {
    var sl = night(), slept = sl.slept;
    var n = function (k) { return P[k].filter(function (x, i) { return S[k][i]; }).length; };
    return {
      hours: sl.hours, window: sl.window, sleep: sl,
      wd: P.wd.length ? n("wd") / P.wd.length : 0,
      br: P.br.length ? n("br") / P.br.length : 0,
      me: n("me") ? 1 : 0,
      mood: S.vm ? S.vm.filter(Boolean).length / (S.vmSlots || 1) : S.mood >= 0 ? 1 : 0,   /* two check-ins: each earns half */
      raw: { slept: slept, wd: n("wd"), care: (n("br") ? 1 : 0) + (n("me") ? 1 : 0) + (S.mood >= 0 ? 1 : 0),
        ontime: sl.judged ? (Math.abs(sl.db) <= P.tol) + (Math.abs(sl.dw) <= P.tol) : 0,
        self: n("wd") + n("br") + (n("me") ? 1 : 0) + (S.vm ? S.vm.filter(Boolean).length : S.mood >= 0 ? 1 : 0) }
    };
  }
  /* only the parts the coach's plan has count. A part left out shares its points with the rest of its own group, so
     Sleep quality stays 70 and Self-care stays 30 on every plan (decided 17 Nov 2026; before, all parts scaled up) */
  var GROUPS = [["hours", "window", "wd"], ["br", "me", "mood"]];
  function weights() {
    var has = { wd: P.wd.length, br: P.br.length, me: P.me.length }, w = {};
    GROUPS.forEach(function (g) {
      var on = g.filter(function (k) { return !(k in has) || has[k]; }), full = 0, part = 0;
      g.forEach(function (k) { full += P.w[k]; }); on.forEach(function (k) { part += P.w[k]; });
      on.forEach(function (k) { w[k] = P.w[k] * full / part; });
    });
    return w;
  }
  function score() {
    if (M.noplan) return null;
    var p = parts(), w = weights(), tot = 0;
    Object.keys(w).forEach(function (k) { tot += w[k] * p[k]; });
    return Math.round(tot);
  }

  /* "What shaped your score?": the coach's three targets. Sleep hours against the target; the sleep window as bedtime and
     wake time, each on time or not (of 2); self-care as every activity done, wind-down included for now */
  /* the sleep window in words: on time, or how far off (the later of bedtime and wake), the plan under it */
  function windowTile() {
    var on = M.logged(), plan = "Plan " + M.niceS(P.bed).replace(":00", "") + "<br>to " + M.niceS(P.wake).replace(":00", "");
    if (!on) return { v: "Not logged", of: plan, pct: 0 };
    var sl = night(); if (!sl.judged) return { v: "Under 3 h", of: plan, pct: 0 };   /* too short a night to judge the window */
    var db = sl.db, dw = sl.dw, off = Math.abs(db) >= Math.abs(dw) ? db : dw;
    var gap = function (m) { m = Math.round(Math.abs(m)); var h = Math.floor(m / 60), x = m % 60; return h ? h + "h" + (x ? " " + x + "m" : "") : x + " min"; };
    return { v: Math.abs(off) <= P.tol ? "On time" : gap(off) + (off > 0 ? " late" : " early"), of: plan, pct: parts().window };
  }
  var selfT = function () { return P.wd.length + P.br.length + (P.me.length ? 1 : 0) + (S.vmSlots || 1); };
  /* before a plan there are no targets, so no tiles (hidden below); the array stays valid for anything that reads it */
  function bedTile() { return M.logged() ? { v: M.nice(S.bed), of: "last night", pct: 0 } : { v: "Not logged", of: "last night", pct: 0 }; }
  if (M.noplan) {
    window.MOVEPART.splice(0, 3, { cls: "glyph-sleep", name: "Sleep hours", T: 0, unit: " h" }, { cls: "glyph-clock", name: "Went to bed", T: 0, unit: "", txt: bedTile });
    /* before a plan the tiles stand down: the night card already says what last night was */
    var g2 = document.createElement("style"); g2.textContent = "#railSect{display:none !important}"; document.head.appendChild(g2);
  } else window.MOVEPART.splice(0, 3,   /* in place: the screen's rail already holds this array */
    { cls: "glyph-sleep", name: "Sleep hours", T: P.hours, unit: " h" },
    { cls: "glyph-clock", name: "Sleep window", T: 2, unit: "", txt: windowTile },
    { cls: "glyph-care", name: "Self-care", T: selfT(), unit: "" });
  function live() { var r = parts().raw; return [Math.round(r.slept * 10) / 10, r.ontime, r.self]; }
  window.MV = function (i) { return live()[i]; };
  /* the Rhythm sheet: built before this file runs, so its score and three tiles are filled in each time it opens, from the same live numbers */
  window.MVSHEET = function (sheet) {
    var b = sheet.querySelector(".ebub b"), sc = score();
    if (b && sc != null) b.innerHTML = Math.round(sc) + "<sup>%</sup>";
    var ch = sheet.querySelector(".echips"); if (!ch) return;
    ch.innerHTML = window.MOVEPART.map(function (n, i) {
      var t = n.txt ? n.txt() : null, v = live()[i];
      return '<div><span class="top"><span class="' + n.cls + ' eglyph"></span>' + n.name + "</span>" +
        (t ? "<b>" + t.v + "<small>" + t.of.replace("<br>", " ") + "</small></b>" : "<b>" + v + "<small> of " + n.T + n.unit + "</small></b>") + "</div>";
    }).join("");
  };

  /* before a plan there is no score: the hero keeps its padlock and nothing is set */
  var last = M.noplan ? null : window.MDFUT ? 0 : score() || 0, said = false;   /* a day ahead sits at 0 (variants/future.js) */
  (function first(tries) {
    if (M.noplan) { if (window.paintMacros) tiles(); else if (tries < 50) setTimeout(function () { first(tries + 1); }, 100); return; }   /* the two tiles, painted once the rail can be */
    if (window.setHeroScore && last != null) { window.setHeroScore(last); return; }
    if (tries < 50) setTimeout(function () { first(tries + 1); }, 100);
  })(0);

  /* the line under the score: a nudge before anything, then the gain and where it came from */
  /* the line waits for something to say; before a plan the unlock line is already there (SAY_LOCK), so it stays */
  if (!M.noplan) { var hide = document.createElement("style"); hide.textContent = "#cm:not(.said){display:none}"; document.head.appendChild(hide); }
  /* the gain lines, one fixed sentence per cause, and the KAIRA sheet behind them live in mind/rhythm-say.js (MDSAY, MDKAIRA) */
  function intro() {
    var cm = document.getElementById("cm"); if (!cm || !window.GFSay || !window.GFSay.show || M.noplan) return;
    cm.classList.add("said");
    window.GFSay.show(window.MDFUT ? { lead: window.MDFUT.line, rest: "", delta: "", tone: "calm" } : M.logged()
      ? { lead: "Keep going through your day to grow your Rhythm.", rest: "", delta: "", tone: "calm" }
      : { lead: "Log last night’s sleep to start today’s Rhythm.", rest: "", delta: "", tone: "calm" });
  }
  /* on a slow page (the case doc loads many screens at once) the line can be ready before its card: wait for the card, never drop the line (17 Nov 2026) */
  function say(d, n, tries) {
    var cm = document.getElementById("cm");
    if (!cm || !window.GFSay || !window.GFSay.show) { if ((tries || 0) < 100) setTimeout(function () { say(d, n, (tries || 0) + 1); }, 150); return; }
    if (d <= 0) return intro();
    cm.classList.add("said"); cm.dataset.gain = "1";
    window.GFSay.show(window.MDSAY ? window.MDSAY.line(d, n, M.cause)
      : { lead: "Your Rhythm went up by " + d + "%.", rest: "", delta: "+" + d + "%", tone: "up" });
  }
  (function wait(n) { if (document.getElementById("cm") && window.GFSay && window.GFSay.show) { if (!said0()) intro(); } else if (n < 200) setTimeout(function () { wait(n + 1); }, 100); })(0);
  function said0() { var cm = document.getElementById("cm"); return cm && cm.classList.contains("said") && cm.dataset.gain; }

  var t = 0, coinDay = Object.keys(M.S.br || {}).some(function (k) { return M.S.br[k]; });   /* breathing already done at load earned today's coin earlier */
  function update() {
    if (window.MDFUT) return;   /* nothing is logged on a day ahead */
    var n = score();
    tiles();   /* before a plan the tiles still follow what is logged; there is just no score */
    if (n == null) return;
    var d = n - last; if (!d) return;
    last = n;
    if (window.S && window.S.hero) window.S.hero.score = n;
    if (window.setHeroScore) window.setHeroScore(n, d > 0 ? d : 0);   /* no step down and no minus on the score */
    /* FlipCoins: the day's first breathing exercise that counts earns the coin; the toast shows the moment it lands, as on Move */
    var br = Object.keys(M.S.br || {}).some(function (k) { return M.S.br[k]; });
    if (br && !coinDay && d > 0 && window.MD_COINS && window.GFFlipcoin) window.GFFlipcoin.show();
    coinDay = coinDay || br;
    clearTimeout(t); t = setTimeout(function () { say(d, n); if (window.MVMEDAL) window.MVMEDAL(); }, 2400 + (d > 0 && window.MDWIN_HOLD ? window.MDWIN_HOLD() : 0));   /* after a full moment, the line waits for the score to climb first */
  }
  function tiles() {
    if (!window.paintMacros) return;
    if (!M.noplan) { window.MOVEPART[0].T = P.hours; window.MOVEPART[2].T = selfT(); }
    window.paintMacros(null, "");
  }
  window.MDRHYTHM = { score: score, parts: parts, night: night, update: update, weights: weights };
  /* the screen's date sheet and medal read today's score from Move's object; Mind answers for it */
  window.MVMOM = { score: score, gain: function () { return 0; }, logged: function () {} };
  setTimeout(tiles, 300);
})();
