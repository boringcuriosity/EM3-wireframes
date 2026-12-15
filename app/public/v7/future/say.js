/* A day ahead on Eat, Move and Mind (up to a year out). The score orb is left as each state already draws it, and it does
   not open. One plain, friendly line under it says what this future day is, per scenario (v7/future-day-variants.html):
     plan     program user, the plan covers the day: 0%, plan to read          ?state=future
     rest     Move only, the plan has the day off (?off=ens): 0%, nothing to do ?state=future&off=ens
     gap      program user, the plan ends before the day: lock                 ?state=noplanempty&gap=1 (&pend=16 Sep)
     noplan   program user waiting for a first plan: lock                       ?state=noplanempty
     free     no program: no score at all                                       ?state=freeempty (Mind: free)
     ended    the program has ended: no score                                   ?state=freeempty&ended=1 (&pended=10 Sep)
   No links. noplan keeps the lock and its line; free and ended have no score and no line. All three show the day's
   slots as plain cards, nothing to tap or log: Eat's meals, Move's and Mind's morning to night. (15 Dec 2026) */
(function () {
  if (window.VKIND !== "future") return;
  var Q = new URLSearchParams(location.search), ST = Q.get("state") || "";
  var P = location.pathname.indexOf("/move/") > -1 ? "move" : location.pathname.indexOf("/mind/") > -1 ? "mind" : "eat";
  var NOUN = {eat: "meals", move: "workouts", mind: "activities"}[P];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var V = window.VIEW || {}, long = "", ahead = 1;
  try {
    var t = Date.UTC(V.y, V.m - 1, V.d);
    long = DAYS[new Date(t).getUTCDay()] + ", " + V.d + " " + MONTHS[V.m - 1];      /* Thursday, 17 September */
    ahead = Math.round((t - window.TODAY_TS) / 86400000);
  } catch (e) {}
  var away = ahead <= 1 ? "tomorrow" : ahead + " days away";
  var lead = "<b>" + long + " is " + away + ".</b> ";

  var FREE = /^free/.test(ST), ENDED = FREE && Q.get("ended") === "1";
  var NOPLAN = !FREE && (/^noplan/.test(ST) || !!(window.MVPLAN && window.MVPLAN.noplan));
  var GAP = NOPLAN && Q.get("gap") === "1";
  var REST = P === "move" && !FREE && !NOPLAN && window.MVOFF && window.MVOFF.all;
  var KIND = ENDED ? "ended" : FREE ? "free" : GAP ? "gap" : NOPLAN ? "noplan" : REST ? "rest" : "plan";

  var line = {
    plan: "<b>Planning ahead?</b> " + long + " is " + away + ". Look through your plan now, and log your " + NOUN + " on the day.",
    rest: "<b>" + long + " is a rest day in your plan.</b> Nothing is planned, so take it easy. You can still log a walk on the day.",
    gap: "<b>Your current plan runs till " + (Q.get("pend") || "16 Sep") + ".</b> Your coach will plan the days after it at your next consultation.",
    noplan: lead + "There’s no plan for this day yet. Your coach will assign one after your consultation.",
    free: "", ended: ""   /* no score, so no commentary either */
  }[KIND];

  var css = document.createElement("style");
  css.textContent =
    "body.futsay #heroWrap{pointer-events:none;cursor:default}" +   /* the orb stays as drawn, it just does not open */
    /* nothing to read or log on this day: the plan, log and lived-day areas stand down */
    "body.futnp #railSect,body.futnp #nutSect,body.futnp .ksect,body.futnp #mdRoot,body.futnp #blib,body.futnp #svCard{display:none!important}" +
    /* the slots stay as plain cards to look at: no add buttons, nothing opens */
    "body.futnp #diary .plus,body.futnp .mv-add,body.futnp .mv-else{display:none!important}" +
    /* no program, so no steps goal either (15 Dec) */
    "body.fut-free .mv-steps,body.fut-ended .mv-steps{display:none!important}" +
    "body.futnp #diary,body.futnp .mv-card,body.futnp .mv-steps,body.futnp .futmd{pointer-events:none}" +
    /* Mind has no empty slots of its own, so it gets Move's morning to night cards (move/plan.css .mv-card) */
    ".futmd .sec{margin:0 0 16px}.futmd .sec h2{margin:0;font:400 14px/16.8px Roboto,sans-serif;letter-spacing:.25px;color:#101828}" +
    ".futmd .c{margin-bottom:16px;padding:16px;border-radius:16px;border:1px solid transparent;box-shadow:2px 2px 0 #EAECF0;" +
    "background:linear-gradient(180deg,#F5F8FF 0%,#fff 29%,#fff 100%) padding-box,conic-gradient(from 0deg,#444CE7 0deg,#EAECF0 43deg,#EAECF0 317deg,#444CE7 360deg) border-box}" +
    ".futmd .n{font:600 16px/22px Roboto,sans-serif;color:#101828}.futmd .s{margin-top:2px;font:400 12px/18px Roboto,sans-serif;color:#667085}";
  document.head.appendChild(css);
  document.body.classList.add("futsay", "fut-" + KIND);
  if (KIND !== "plan" && KIND !== "rest") document.body.classList.add("futnp");

  if (P === "mind" && KIND !== "plan" && KIND !== "rest") {
    var at = document.querySelector(".gut.sect:has(#secTitle)");
    if (at) at.insertAdjacentHTML("beforebegin", '<div class="gut sect futmd" aria-label="Your day"><div class="sec"><h2>Your day</h2></div>' +
      [["Morning", "6 AM to 12 PM"], ["Afternoon", "12 PM to 4 PM"], ["Evening", "4 PM to 8 PM"], ["Night", "8 PM to 11 PM"]]
        .map(function (r) { return '<div class="c"><div class="n">' + r[0] + '</div><div class="s">' + r[1] + "</div></div>"; }).join("") + "</div>");
  }

  /* free or program ended: the trackers still work without a goal, so each shows as an empty card (Move: steps, Mind: sleep) (15 Dec) */
  if ((KIND === "ended" || KIND === "free") && P !== "eat") {
    var tk = P === "move" ? ["Your steps", "Steps", "Your steps count here on " + (window.S && S.day || "the day") + "."]
                          : ["Your sleep", "Sleep", "Your sleep will be shown here on " + (long.replace(/ (\w{3})\w+$/, " $1") || "the day") + "."];
    /* Move: under the day's cards. Mind: sleep comes first, above Your day */
    var after = P === "move" ? (document.querySelector(".gut.sect:has(.mv-card)")) : document.querySelector(".futmd");
    if (after) after.insertAdjacentHTML(P === "move" ? "afterend" : "beforebegin", '<div class="gut sect futmd"><div class="sec"><h2>' + tk[0] + '</h2></div><div class="c"><div class="n">' + tk[1] + '</div><div class="s">' + tk[2] + "</div></div></div>");
  }

  function paint() {
    if (!line) { var cm0 = document.getElementById("cm"); if (cm0) cm0.style.display = "none"; return; }
    var tx = document.querySelector("#cm .tx");
    if (!tx) return;
    if (tx.getAttribute("data-fut") !== line) { tx.innerHTML = line; tx.setAttribute("data-fut", line); }
    var cm = document.getElementById("cm"); if (cm) cm.classList.add("on");
  }
  /* the pages write their own line late, so put ours back a few times while they settle; data-fut stops it looping */
  [0, 300, 900, 1800, 3000, 4500].forEach(function (ms) { setTimeout(paint, ms); });
})();
