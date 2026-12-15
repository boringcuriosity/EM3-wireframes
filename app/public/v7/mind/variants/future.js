/* A day ahead (?state=future&date=y-m-d, opened from the calendar or the › arrow, up to a year out):
   the plan is there to read, nothing on it can be logged. The score sits empty at 0, the parts that only
   exist once a day has happened (what shaped the score, last night, extra breathing) stand down, and a
   tap on any plan row says when it opens instead of ticking it. (8 Dec 2026) */
(function () {
  if (window.VKIND !== "future") return;
  var day = window.S.day;   /* "Thu, 17 Sep" */
  window.MDFUT = { day: day, line: "You can’t log anything on a future date. Come back on " + day + " to log your activities." };
  document.body.classList.add("fut");
  /* whatever else paints the hero (the day state, the sleep flow), a day ahead stays at 0 */
  var NOPLAN = /^(noplan|free)/.test(new URLSearchParams(location.search).get("state") || "");
  var put = window.setHeroScore;
  if (put && !NOPLAN) window.setHeroScore = function () { put(0); };   /* no plan: the lock stays, v7/future/say.js speaks */
  if (window.S.hero && !NOPLAN) window.S.hero.score = 0;
  var st = document.createElement("style");
  st.textContent =
    "body.fut #railSect,body.fut .ksect,body.fut #svCard,body.fut #blib{display:none!important}" +
    /* no ticks at all on a day ahead: the rows are only the plan to read */
    "body.fut #mdRoot .tickbtn{display:none!important}" +
    ".futp{margin:0 0 20px;font:400 14px/20px Roboto,sans-serif;color:var(--g-600,#475467)}";
  document.head.appendChild(st);

  function sheet() {
    var el = window.GFOpenSheet("mdFut", "Opens on " + day,
      '<p class="futp">You can’t log anything on a future date. Come back on ' + day + ' to log this activity.</p>' +
      '<button class="md-save" data-futok="1">Okay</button>');
    el.querySelector("[data-futok]").onclick = function () { window.closeSheets(); };
  }
  /* capture first, so plan.js, the mood sheet and the tick never see the tap; Rhythm breakdown still opens */
  document.addEventListener("click", function (e) {
    var root = document.getElementById("mdRoot");
    if (!root || !root.contains(e.target) || e.target.closest(".minfo")) return;
    if (!e.target.closest(".tickbtn,.ly-rb,[data-tiprow]")) return;
    e.preventDefault(); e.stopPropagation(); sheet();
  }, true);
})();
