/* A day ahead in Move (?state=future&date=y-m-d, from the calendar or the › arrow, up to a year out).
   Like Mind (v7/mind/variants/future.js): the coach's plan is there to read, nothing can be logged.
   Exercise videos and "Movement breakdown" still open, so the user can get ready; a tap on anything
   that would log says when the day opens. Three ways to show it, ?vfut= (v7/move-future-day-options.html):
     a  Read the plan (default): Momentum at 0 with one line, the plan cards with no ticks, the steps goal.
     b  Plan at a glance: no score at all; a summary card on top, then the plan cards with no ticks.
     c  Locked day: today's page as is, every tick and log control shown locked. (9 Dec 2026) */
(function () {
  if (window.VKIND !== "future") return;
  var P = window.MVPLAN; if (!P) return;
  var V = new URLSearchParams(location.search).get("vfut") || "a";
  var day = window.S.day;   /* "Thu, 17 Sep" */
  var line = "This day hasn’t started yet. Have a look at your plan, and come back on " + day + " to log it.";
  document.body.classList.add("fut", "fut-" + V);

  /* a day ahead has happened in no way: nothing done, nothing logged, no steps */
  var D = P.S;
  D.done = [{}, {}, {}, {}]; D.at = [{}, {}, {}, {}]; D.tips = [[], [], [], []]; D.extra = [[], [], [], []]; D.steps = {}; D.logs = [];
  P.render();

  var css =
    /* every variant: nothing that logs */
    "body.fut .mv-else,body.fut .mv-add{display:none!important}" +
    /* no verdict on a day that has not happened ("Let's work on this" at 0 would scold) */
    "body.fut .vwrap{display:none!important}" +
    ".futp{margin:0 0 20px;font:400 14px/20px Roboto,sans-serif;color:var(--g-600,#475467)}" +
    /* a and b: no ticks at all, the rows are the plan to read; no score parts, no log card */
    "body.fut-a .mv-tb,body.fut-b .mv-tb{display:none!important}" +
    "body.fut-a #railSect,body.fut-b #railSect,body.fut-a .ksect,body.fut-b .ksect{display:none!important}" +
    "body.fut-b .mv-steps{display:none!important}" +
    /* b: no score at all */
    "body.fut-b #stage,body.fut-b #cm{display:none!important}" +
    /* c: the controls stay, locked */
    "body.fut-c .mv-tb{background:#F2F4F7!important;border-color:#D0D5DD!important}" +
    "body.fut-c .mv-tb .mv-tk{display:none}" +
    "body.fut-c .mv-tb::after{content:'';width:12px;height:12px;background:#98A2B3;-webkit-mask:var(--lock) center/contain no-repeat;mask:var(--lock) center/contain no-repeat}" +
    "body.fut-c .mv-tb{display:flex!important;align-items:center;justify-content:center;--lock:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z'/%3E%3C/svg%3E\")}" +
    "body.fut-c .ksect .kact,body.fut-c .mv-logbtn,body.fut-c [data-x=logsteps]{opacity:.45}" +
    "body.fut-c .mv-else,body.fut-c .mv-add{display:revert!important;opacity:.45}" +
    /* the steps goal card (a) and the summary card (b) */
    ".fut-goal{padding:16px!important}.fut-goal h3{margin:0 0 4px;font:600 16px/22px Roboto,sans-serif;color:#101828}.fut-goal p{margin:0;font:400 13.5px/20px Roboto,sans-serif;color:#475467}" +
    ".fut-card{margin:0 0 8px;border:1px solid #E4E7EC;border-radius:16px;background:#fff;padding:16px}" +
    ".fut-card h3{margin:0 0 4px;font:600 16px/22px Roboto,sans-serif;color:#101828}" +
    ".fut-card p{margin:0;font:400 13.5px/20px Roboto,sans-serif;color:#475467}" +
    ".fut-card ul{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}" +
    ".fut-card li{display:flex;justify-content:space-between;font:400 14px/20px Roboto,sans-serif;color:#344054}" +
    ".fut-card li b{font-weight:600;color:#101828}" +
    ".fut-sec{margin:28px 16px 10px;font:500 15px Roboto,sans-serif;color:#101828}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* what the plan asks for, from the coach's plan itself */
  var ex = 0, kcal = 0, min = 0, tips = 0;
  P.RT.forEach(function (rt) {
    ex += rt.ex.length; tips += rt.tips.length;
    rt.ex.forEach(function (id) { kcal += P.EX[id].kcal || 0; min += P.EX[id].min || 0; });
  });
  var goal = (window.MOVEPART && window.MOVEPART[2].T) || 10000;
  var fmt = function (n) { return n.toLocaleString("en-IN"); };

  var plan = document.querySelector(".mv-card");
  if (V === "a") {
    /* the steps count only exists once the day happens; its goal is part of the plan */
    var steps = document.querySelector(".mv-steps");
    if (steps) steps.innerHTML = '<div class="sec"><h2>Your steps</h2></div><div class="mv-sc fut-goal"><h3>Goal: ' + fmt(goal) + ' steps</h3><p>Your steps start counting on ' + day + '.</p></div>';
  }
  if (V === "b") {
    var b = document.createElement("div");
    b.innerHTML = '<div class="fut-card" style="margin-top:20px"><h3>Your plan for ' + day + '</h3><p>' + line + '</p><ul>' +
      '<li>Workouts<b>' + ex + ' exercises · ' + min + ' min</b></li>' +
      '<li>Calories to burn<b>' + kcal + ' kcal</b></li>' +
      '<li>Small moves<b>' + tips + '</b></li>' +
      '<li>Steps<b>' + fmt(goal) + '</b></li></ul></div>';
    b.className = "gut";
    var stage = document.getElementById("stage");
    stage.parentNode.insertBefore(b, stage);
  }

  /* the score: a day ahead sits at 0, with the one line where Momentum speaks (a and c) */
  if (V !== "b" && !P.noplan) {   /* no plan: the lock stays, v7/future/say.js speaks */
    var put = window.setHeroScore;
    if (put) window.setHeroScore = function () { put(0); };
    if (window.MVMOM) window.MVMOM.score = function () { return 0; };
    /* Momentum speaks again on its own clock; on a day ahead every line is this one */
    var G = window.GFSay;
    if (G && G.show) { var show = G.show; G.show = function () { return show.call(G, { lead: line, rest: "", delta: "", tone: "calm" }); }; }
    (function say(n) {
      var cm = document.getElementById("cm");
      if (window.setHeroScore) window.setHeroScore(0);
      if (cm && window.GFSay && window.GFSay.show) { cm.classList.add("said"); window.GFSay.show({ lead: line, rest: "", delta: "", tone: "calm" }); }
      else if (n < 40) setTimeout(function () { say(n + 1); }, 100);
    })(0);
  }

  function sheet() {
    var el = window.GFOpenSheet("mvFut", "Opens on " + day,
      '<p class="futp">This opens on ' + day + '. Come back then to log it.</p>' +
      '<button class="ok" data-futok="1">Okay</button>');
    el.querySelector("[data-futok]").onclick = function () { window.closeSheets(); };
  }
  /* capture first, so plan.js, log.js and the steps sheet never see the tap; videos and Movement breakdown still open */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tick],[data-tip],[data-tiprow],[data-x],[data-log],.mv-else button,.mv-add,.ksect .kact button,#heroWrap");
    if (!t || e.target.closest(".minfo,[data-vid]")) return;
    if (t.id === "heroWrap") return;   /* "What is Momentum?" still explains itself */
    e.preventDefault(); e.stopPropagation(); sheet();
  }, true);
})();
