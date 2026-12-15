/* A free user's score area on Eat, Move and Mind (v7/free-score/index.html). Free users have no program, so no score,
   and today the stage is simply hidden. Under ?state=free|freeempty&vfree=N the top shows what the score is, locked,
   with one way into the care programs:
     1  locked orb + one line + a text link        (same as a no-plan user, different words)
     2  a sample score behind frosted glass + line + link
     3  locked orb + the three scores in one card + button
     4  no orb: one slim row, tap to learn
     5  locked orb + what the score looks at, as chips + link
     6  locked orb inside an offer card + filled button
     7  no orb on the stage: one horizontal card, locked score left, words and a button right
   The page keeps the stage for 1, 2, 3, 5, 6 (eat.html, move/index.html, mind/index.html: VFREE). (15 Dec 2026) */
(function () {
  var Q = new URLSearchParams(location.search), V = Q.get("vfree"), ST = Q.get("state") || "";
  if (!V || !/^free/.test(ST)) return;
  var P = location.pathname.indexOf("/move/") > -1 ? "move" : location.pathname.indexOf("/mind/") > -1 ? "mind" : "eat";
  var PIL = {
    eat: { n: "Nutrition sufficiency", c: "var(--brand-600)", w: "var(--brand-50)", what: "how well your meals feed your body each day", plan: "your meals", looks: ["Protein", "Carbs", "Fats", "Calories"], head: "Know how well you eat, every day", ask: "How well are you eating?" },
    move: { n: "Momentum", c: "var(--in-600)", w: "var(--in-50)", what: "how well you keep moving through the day", plan: "your workouts", looks: ["Workouts", "Small moves", "Steps"], head: "Know how well you move, every day", ask: "How well are you moving?" },
    mind: { n: "Rhythm", c: "var(--gold-600)", w: "var(--gold-50)", what: "how steady your sleep and self care are", plan: "your sleep and self care", looks: ["Sleep quality", "Self care"], head: "Know how steady your days are", ask: "How steady are your days?" }
  };
  var me = PIL[P];
  var HZ = (Q.get("hz") || "a").toLowerCase();   /* 7's looks: 1 to 5 (v7/free-score/index.html#v7looks), none = the first card */

  var CHEV = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-left:2px"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
  var LOCK = function (s, c) { return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'; };
  /* the real locked score (the Cloud Drop gauge with its padlock, as a no-plan user sees it), framed at its own 390 x 264 and scaled down to sz */
  var ORB = "/v7/r3/heroes/cloud/index.html?build=35&embed=1&k=.88&er=.102&ey=-.095&y=.03&v=Cloud%20Drop&intro=murmuration&lock=lit";
  function ring(c, sz, still) {
    var k = sz / 252;   /* ponytail: the gauge with its pearls is about 252px across in its frame, measured by eye */
    return '<span class="fr" style="width:' + sz + "px;height:" + sz + 'px;overflow:hidden;border-radius:50%"><iframe src="' + (still ? ORB.replace("&intro=murmuration", "&still=1") : ORB) + '" tabindex="-1" aria-hidden="true" style="position:absolute;left:' + (sz / 2 - 195 * k) + "px;top:" + (sz / 2 - 124 * k) + "px;width:390px;height:264px;border:0;background:transparent;pointer-events:none;transform:scale(" + k + ');transform-origin:0 0"></iframe></span>';
  }
  var link = function (t) { return '<button type="button" class="flink" data-free="go">' + (t || "Explore care programs") + CHEV + "</button>"; };

  var css = document.createElement("style");
  css.textContent =
    ".fcard{margin:16px 16px 0;padding:14px 16px;border-radius:16px;background:#F5F8FF;font:400 14px/22px Roboto,sans-serif;color:#475467;letter-spacing:.2px;position:relative;z-index:2}" +
    ".fcard b{color:#101828;font-weight:600}" +
    "[data-fmount]>.fcard{margin-top:4px}" +   /* under the orb, as close as the no-plan line sits */
    ".flink{display:inline-flex;align-items:center;border:0;background:none;padding:0;font:500 14px/22px Roboto,sans-serif;color:#299D6B;cursor:pointer;white-space:nowrap}" +
    ".fbtn{display:flex;align-items:center;justify-content:center;width:100%;height:44px;margin-top:14px;border-radius:12px;font:600 14px Roboto,sans-serif;cursor:pointer}" +
    ".fbtn.o{border:1px solid #299D6B;background:#fff;color:#299D6B}.fbtn.f{border:0;background:#299D6B;color:#fff}" +
    ".fr{position:relative;display:inline-block;flex-shrink:0}.fr svg{display:block}.fr i{position:absolute;inset:0;display:grid;place-items:center}" +
    /* 2: a sample behind glass */
    "body.vf2 #heroWrap{position:relative}" +
    ".fglass{position:absolute;left:50%;top:50%;width:150px;height:150px;transform:translate(-50%,-56%);border-radius:50%;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);background:rgba(255,255,255,.35);display:grid;place-items:center;z-index:3;pointer-events:none}" +
    ".fglass span{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#fff;box-shadow:0 1px 3px rgba(16,24,40,.08);font:600 12px Roboto,sans-serif;color:#344054}" +
    /* 3: the trio */
    ".ftrio{display:flex;gap:8px;margin-top:12px}.ftrio div{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px 10px;border-radius:14px;background:#fff;border:1px solid #EAECF0;font:500 12px/16px Roboto,sans-serif;color:#667085;text-align:center}" +
    ".ftrio div.me{border-color:#D1E0FF;color:#101828}" +
    /* 4: one slim row */
    ".frow{display:flex;align-items:center;gap:12px;margin:16px 16px 0;padding:12px 14px;border-radius:16px;background:#F5F8FF;cursor:pointer;font-family:Roboto,sans-serif}" +
    ".frow .t{flex:1}.frow .t b{display:block;font:600 14px/20px Roboto,sans-serif;color:#101828}.frow .t span{display:block;font:400 12px/18px Roboto,sans-serif;color:#667085}.frow .cv{color:#98A2B3}" +
    /* 7: one horizontal card, the locked score left, words and a button right */
    ".fhz{display:flex;align-items:center;gap:12px;margin:16px 16px 0;padding:12px 16px 12px 8px;border-radius:20px;background:linear-gradient(180deg,#F5F8FF 0%,#fff 100%);border:1px solid #E0EAFF;font:400 13px/19px Roboto,sans-serif;color:#475467}" +
    ".fhz .t{flex:1;min-width:0}.fhz .t b{display:block;margin-bottom:2px;font:600 15px/22px Roboto,sans-serif;color:#101828}" +
    ".fhz .fr{cursor:pointer}" +
    ".fhz .flink{font-size:13px;line-height:19px}" +
    /* 7's looks (?hz=1..5), each one short: a name, one plain line, one text link */
    ".hz{margin:16px 16px 0;font-family:Roboto,sans-serif;position:relative;z-index:2}" +
    ".hz .lb{display:block;font-size:12px;line-height:16px;color:#667085}" +
    ".hz .nm{display:block;font-size:15px;line-height:22px;font-weight:600;color:#101828}" +
    ".hz .go{display:inline-flex;align-items:center;color:#299D6B;font-size:14px;line-height:20px;font-weight:600;flex:none;border:0;background:none;padding:0;cursor:pointer;font-family:inherit}" +
    ".hz .fr{cursor:pointer}" +
    /* 1: the coach card, with its strip tucked behind */
    ".hz1 .cd{position:relative;z-index:1;display:flex;align-items:center;gap:12px;padding:10px 16px 10px 8px;border-radius:24px;background:linear-gradient(#F5F8FF,#fff 45%);border:1px solid #E0EAFF;box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px -8px rgba(16,24,40,.12)}" +
    ".hz1 .tl{display:flex;align-items:center;gap:8px;width:100%;margin-top:-16px;padding:26px 12px 10px 16px;border:0;border-radius:0 0 24px 24px;background:#F5F8FF;font:400 13px/20px Roboto,sans-serif;color:#475467;cursor:pointer;text-align:left}" +
    ".hz1 .tl .grow{flex:1}" +
    /* 2: the score as art, running off the top right corner */
    ".hz2{overflow:hidden;min-height:132px;padding:18px 16px;border-radius:24px;background:linear-gradient(135deg,#fff 40%,#F5F8FF);border:1px solid #E0EAFF}" +
    ".hz2 .t{position:relative;z-index:1;max-width:66%}.hz2 h3{white-space:nowrap;margin:0 0 6px;font:600 17px/24px Roboto,sans-serif;color:#101828}.hz2 p{margin:0 0 10px;font:400 13px/19px Roboto,sans-serif;color:#475467}" +
    ".hz2 .fr{position:absolute;right:-26px;top:50%;margin-top:-64px}" +
    /* 3: a question first */
    ".hz3{display:flex;align-items:center;gap:12px;padding:12px 16px 12px 6px;border-radius:24px;background:#fff;border:1px solid #EAECF0;box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px -8px rgba(16,24,40,.12)}" +
    ".hz3 h3{margin:0 0 4px;font:600 16px/22px Roboto,sans-serif;color:#101828}.hz3 p{margin:0;font:400 13px/19px Roboto,sans-serif;color:#475467}.hz3 .go{font-size:13px;line-height:19px}" +
    /* 4: the score in a panel of its own */
    ".hz4{display:flex;align-items:stretch;overflow:hidden;border-radius:24px;border:1px solid #E0EAFF;background:#fff}" +
    ".hz4 .pn{display:grid;place-items:center;width:112px;flex:none;background:#F5F8FF}.hz4 .t{flex:1;padding:16px;display:flex;flex-direction:column;justify-content:center}.hz4 .go{margin-top:8px;align-self:flex-start}" +
    /* 5: one row, Explore at the end */
    ".hz5{display:flex;align-items:center;gap:10px;padding:6px 16px 6px 4px;border-radius:24px;background:linear-gradient(#F5F8FF,#fff 45%);border:1px solid #E0EAFF}.hz5 .t{flex:1;min-width:0}" +
    /* 5: what the score looks at */
    ".fchips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 8px}.fchips span{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;background:#fff;border:1px solid #E4E7EC;font:500 12px/16px Roboto,sans-serif;color:#475467}" +
    /* 6: the offer card wraps the orb */
    "body.vf6 #stage{margin:8px 16px 0;border-radius:24px;background:linear-gradient(180deg,#F5F8FF 0%,#fff 100%);border:1px solid #E0EAFF;padding-bottom:4px}" +
    ".foffer{margin:0 32px;padding:0 0 18px;text-align:center;font:400 14px/21px Roboto,sans-serif;color:#475467;position:relative;z-index:2}" +
    ".foffer h3{margin:0 0 4px;font:600 16px/24px Roboto,sans-serif;color:#101828}";
  document.head.appendChild(css);
  document.body.classList.add("vf" + V);

  var LINE = "<b>" + me.n + "</b> shows " + me.what + ". It comes with a care program, where a coach plans " + me.plan + ". ";
  var html = {
    "1": '<div class="fcard">' + LINE + link() + "</div>",
    "2": '<div class="fcard"><b>A sample of your ' + me.n + ".</b> With a care program, your coach plans " + me.plan + ", and you see your own score here every day. " + link() + "</div>",
    "3": '<div class="fcard"><b>A care program gives you three daily scores.</b> Each shows how your day is going, against the plan your coach makes for you.' +
      '<div class="ftrio">' + ["eat", "move", "mind"].map(function (k) { return '<div class="' + (k === P ? "me" : "") + '">' + ring(PIL[k].c, 44) + PIL[k].n + "</div>"; }).join("") + "</div>" +
      '<button type="button" class="fbtn o" data-free="go">Explore care programs</button></div>',
    "4": '<div class="frow" data-free="learn" role="button" tabindex="0">' + ring(me.c, 40) + '<div class="t"><b>Your ' + me.n + " score</b><span>Comes with a care program. Tap to learn more.</span></div><span class=\"cv\">" + CHEV + "</span></div>",
    "5": '<div class="fcard"><b>Your ' + me.n + " score looks at</b>" +
      '<div class="fchips">' + me.looks.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" +
      "It checks each against the plan your coach makes for you, as part of a care program. " + link() + "</div>",
    "7": ({
      "1": '<div class="hz hz1"><div class="cd">' + ring(me.c, 72) + '<span class="t"><span class="lb">Your daily score</span><span class="nm">' + me.n + "</span></span></div>" +
        '<button type="button" class="tl" data-free="go">' + LOCK(16, "#475467") + '<span class="grow">Comes with a care program</span><span class="go">Explore' + CHEV + "</span></button></div>",
      "2": '<div class="hz hz2"><div class="t"><h3>' + me.ask + "</h3><p>Get your daily " + me.n + " score with a care program.</p>" + link("Learn more").replace("flink", "flink go") + "</div>" + ring(me.c, 144) + "</div>",
      "3": '<div class="hz hz3">' + ring(me.c, 92) + '<div class="t"><h3>' + me.ask + "</h3><p>Your daily " + me.n + " score comes with a care program. " + link("Explore").replace("flink", "flink go") + "</p></div></div>",
      "4": '<div class="hz hz4"><div class="pn">' + ring(me.c, 100) + '</div><div class="t"><span class="lb">Your daily score</span><span class="nm">' + me.n + '</span><span class="lb" style="margin-top:2px">Comes with a care program</span>' + link("Explore programs").replace("flink", "flink go") + "</div></div>",
      "5": '<div class="hz hz5">' + ring(me.c, 64) + '<div class="t"><span class="nm">' + me.n + '</span><span class="lb">Comes with a care program</span></div>' + link("Explore").replace("flink", "flink go") + "</div>"
    })[HZ] || '<div class="fhz">' + ring(me.c, 108) + '<div class="t"><b>Your ' + me.n + " score</b>Shows " + me.what + ". Comes with a care program. " + link("Explore programs") + "</div></div>",
    "6": '<div class="foffer"><h3>' + me.head + "</h3>Your " + me.n + " score comes with a care program, against a plan your coach makes for you." +
      '<button type="button" class="fbtn f" data-free="go">Explore care programs</button></div>'
  }[V];
  if (!html) return;

  function mount() {
    var stage = document.getElementById("stage"); if (!stage || document.querySelector("[data-fmount]")) return;
    var box = document.createElement("div"); box.setAttribute("data-fmount", V); box.innerHTML = html;
    if (V === "6") stage.appendChild(box);   /* inside the card, under the orb */
    else stage.parentNode.insertBefore(box, stage.nextSibling);
    if (V === "2") { var hw = document.getElementById("heroWrap"); if (hw) { var g = document.createElement("div"); g.className = "fglass"; g.innerHTML = "<span>" + LOCK(14, "#344054") + "Sample</span>"; hw.appendChild(g); } }
    /* the next block was pulled up to meet a bare plate; our card sits there now */
    var t = box.nextElementSibling; if (t) t.classList.remove("tight");
  }
  mount(); setTimeout(mount, 600);

  /* the orb and every link open one sheet: what this page's score is, how it works, and a sticky Explore programs (15 Dec).
     In the app the button opens the care programs. */
  var others = ["eat", "move", "mind"].filter(function (k) { return k !== P; }).map(function (k) { return PIL[k].n; }).join(" and ");
  /* what each score does for you, in plain words (15 Dec) */
  var GIVES = {
    eat: ["See if your meals give your body enough protein, carbs, fats and calories, not just what you ate",
          "Spot what is missing while there is still time in the day to fix it",
          "Watch small changes to your plate add up, week after week"],
    move: ["See how active your day really was, from workouts to small moves and steps",
           "Know when a day has been slow, so a short walk can still turn it around",
           "Build a moving habit you can watch grow"],
    mind: ["See how steady your sleep and self care are, night after night",
           "Notice which habits leave you rested and calm",
           "Keep a routine that helps you feel like yourself"]
  }[P];
  var T = "font-family:Roboto,sans-serif;";
  /* the house arrow, as on the other sheets' primary buttons (eat.html ARR) */
  var ARR = '<svg class="arr" style="width:18px;height:18px;flex-shrink:0;transform:scaleX(-1)" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path fill="currentColor" d="M9.409 3.444c-.015-.015-.473-.13-1.018-.255s-.997-.208-1.004-.185-.064.401-.125.84c-.124.882-.424 1.911-.744 2.555-1 2.006-2.791 3.334-4.964 3.68L1 10.165v1.773l.502.084c3.286.551 5.429 3.008 5.83 6.686.026.24.057.436.069.436.11 0 1.947-.443 1.982-.478.025-.025.006-.25-.042-.5-.531-2.765-2.053-5.015-4.027-5.955l-.474-.226 9.74-.018 6.16-.01v-1.794l-6.176-.011-9.717-.018.598-.303c1.552-.786 2.78-2.328 3.503-4.397.206-.59.517-1.934.46-1.99"/></svg>';
  var ARROW = '<span aria-hidden="true" style="position:absolute;left:0;top:2.5px;width:16px;height:16px;background:url(/v7/r3/assets/trend-bullet.svg) no-repeat center/16px"></span>';
  var STEP = function (n, t) { return '<li style="display:flex;gap:12px;align-items:flex-start"><span style="flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#F5F8FF;border:1px solid #E0EAFF;' + T + 'font-weight:600;font-size:12px;color:#444CE7">' + n + "</span><span>" + t + "</span></li>"; };
  function sheet() {
    var el = window.GFOpenSheet("freeScore", "Your " + me.n + " score",
      /* the locked score as the other score sheets draw it: a plain white bubble with the padlock (eat.html .ebub.lock), no pearls */
      '<div style="display:flex;justify-content:center;padding:10px 0 16px"><div style="width:100px;height:100px;border-radius:50%;display:grid;place-items:center;' +
        'background:radial-gradient(circle at 34% 26%,rgba(255,255,255,.95) 0 10%,rgba(255,255,255,0) 32%),radial-gradient(circle at 50% 50%,#F9FAFB 0 50%,#F2F4F7 75%,#E4E7EC 100%);' +
        'box-shadow:inset 0 -6px 14px rgba(16,24,40,.08),0 10px 24px -12px rgba(16,24,40,.25),0 0 0 1px #EAECF0"><div id="fsLock" style="width:62%;height:62%"></div></div></div>' +
      '<p style="margin:0 0 20px;text-align:center;' + T + 'font-size:16px;line-height:24px;font-weight:600;color:#101828">' + me.head + "</p>" +
      '<h5 style="margin:0 0 10px;' + T + 'font-size:14px;line-height:20px;font-weight:600;color:#101828">What it does for you</h5>' +
      '<ul style="list-style:none;margin:0 0 20px;padding:0;display:flex;flex-direction:column;gap:10px;' + T + 'font-size:14px;line-height:21px;color:#475467">' +
        GIVES.map(function (g) { return '<li style="position:relative;padding-left:24px">' + ARROW + g + "</li>"; }).join("") + "</ul>" +
      '<h5 style="margin:0 0 10px;' + T + 'font-size:14px;line-height:20px;font-weight:600;color:#101828">How it works</h5>' +
      '<ol style="list-style:none;margin:0 0 20px;padding:0;display:flex;flex-direction:column;gap:10px;' + T + 'font-size:14px;line-height:21px;color:#475467">' +
        STEP(1, "Your coach makes a plan for " + me.plan + ".") + STEP(2, "Each log fills your score through the day, from 0 to 100.") + STEP(3, "Reach 80 or more and the day earns a medal.") + "</ol>" +
      '<p style="margin:0;padding:12px 14px;border-radius:12px;background:#F9FAFB;' + T + 'font-size:13px;line-height:19px;color:#475467">Comes with a care program, along with ' + others + ". Until then, you can keep logging here.</p>");
    /* the button stays put while the explainer scrolls; the house primary, with its depth (eat.html .sheet .ok) */
    var f = document.createElement("div");
    f.style.cssText = "flex-shrink:0;padding:12px 16px calc(20px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #F2F4F7";
    f.innerHTML = '<button type="button" class="fok" style="width:100%;height:48px;margin:0 0 7px;border:0;border-radius:12px;background:#299D6B;color:#fff;' + T + 'font-size:16px;font-weight:600;box-shadow:0 7px 0 #2A805A;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px">Explore programs' + ARR + '</button>';
    el.appendChild(f);
    f.querySelector(".fok").onclick = function () { window.closeSheets(); };
    /* the padlock plays once and holds, as in the other score sheets */
    var lk = el.querySelector("#fsLock"), R = "/v7/r3/assets/";
    var go = function () {
      if (!window.lottie || !window.GF_LOCK || lk.firstChild) return;
      var a = lottie.loadAnimation({ container: lk, renderer: "svg", loop: false, autoplay: false, animationData: window.GF_LOCK });
      a.addEventListener("DOMLoaded", function () { matchMedia("(prefers-reduced-motion: reduce)").matches ? a.goToAndStop(a.totalFrames - 1, true) : setTimeout(function () { a.play(); }, 350); });
    };
    if (window.lottie && window.GF_LOCK) return go();
    var need = [window.lottie ? null : R + "lottie_light.min.js", window.GF_LOCK ? null : R + "lock-anim.js"].filter(Boolean), left = need.length;
    need.forEach(function (u) { var sc = document.createElement("script"); sc.src = u; sc.onload = function () { if (!--left) go(); }; document.head.appendChild(sc); });
  }
  document.addEventListener("click", function (e) {
    var hit = e.target.closest && (e.target.closest("[data-free]") || e.target.closest(".fr"));
    if (!hit || hit.closest(".sheet") || !window.GFOpenSheet) return;
    e.stopPropagation(); e.preventDefault(); sheet();
  }, true);
})();
