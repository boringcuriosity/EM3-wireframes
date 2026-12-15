/* A day ahead in Eat (?state=future&date=y-m-d, from the calendar or the › arrow, up to a year out).
   As Move (move/future.js) and Mind (v7/mind/variants/future.js): the coach's plan is there to read, nothing can be logged.
   The diary is read-only the way a past day is (STATES.future, diary.mode "past"); this hides what only a lived day has
   (what shaped the score, the KAIRA log card, the plan tray) and the ticks, and a tap on a food or tip says when the day opens.
   Option chips and "Nutrition breakdown" still work, so the user can read every option. The hero is /v7/future/orb.js. (14 Dec 2026) */
(function () {
  if (window.VKIND !== "future") return;
  var day = window.S && window.S.day;
  document.body.classList.add("fut");
  var st = document.createElement("style");
  st.textContent =
    "body.fut #railSect,body.fut #nutSect,body.fut .ksect,body.fut .pt,body.fut .textrow,body.fut .acts{display:none!important}" +
    /* no ticks at all: the rows are the plan to read, the text keeps its place */
    "body.fut #diary .tickbtn{display:none!important}" +
    "body.fut #diary .item{padding-left:0}" +
    ".futp{margin:0 0 20px;font:400 14px/20px Roboto,sans-serif;color:var(--g-600,#475467)}" +
    ".futok{width:100%;height:48px;border:0;border-radius:12px;background:#299D6B;color:#fff;font:600 15px Roboto,sans-serif;cursor:pointer}";
  document.head.appendChild(st);

  function sheet() {
    if (!window.GFOpenSheet) return;
    var el = window.GFOpenSheet("eatFut", "Opens on " + day,
      '<p class="futp">You can’t log anything on a future date. Come back on ' + day + " to log your meals.</p>" +
      '<button class="futok" type="button">Okay</button>');
    el.querySelector(".futok").onclick = function () { window.closeSheets(); };
  }
  /* capture first, so the tick, the food sheet and the tip never see the tap */
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#diary .item, #diary .tip");
    if (!t || e.target.closest(".askk, .tipmore")) return;
    e.stopPropagation(); e.preventDefault(); sheet();
  }, true);
})();
