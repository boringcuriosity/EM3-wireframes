/* Plan PDF access on the Eat, Move and Mind detail pages. Off unless ?pdf= is set.
   ?pdf=a  heading link: "View plan" beside the plan section title
   ?pdf=b  plan file row at the end of the plan section (recommended)
   ?pdf=c  icon button in the title row, beside the Earn chip
   ?pdf=d  coach card at the end of the page: View plan and Message
   ?pdfnew=1 marks a plan the coach just updated · ?pdfopen=1 opens the viewer · ?pdfscroll=1 scrolls the component into view
   Hidden for ?state=noplan* and free*, since there is no plan to open.
   ponytail: one injected file so the three page files stay untouched apart from the script tag. */
(function () {
  var Q = new URLSearchParams(location.search), V = Q.get("pdf");
  if (!V) return;
  var st = Q.get("state") || "";
  if (/^(noplan|free)/.test(st)) return;
  var NEW = Q.get("pdfnew") === "1";
  var P = location.pathname.indexOf("/move/") > -1 ? "move" : location.pathname.indexOf("/mind/") > -1 ? "mind" : "eat";
  var C = {
    eat: {t: "Your diet plan", w: "Diet plan", role: "Your Eat coach", src: "/v7/plan-pdf/diet.html", sec: function () { var h = document.getElementById("secTitle"); return h && h.closest(".sect"); }},
    move: {t: "Your workout plan", w: "Workout plan", role: "Your Move coach", src: "/v7/coach-exercise/plan-pdf.html?plan=simple", sec: function () { return byH2("Your move plan"); }},
    mind: {t: "Your mind plan", w: "Mind plan", role: "Your Mind coach", src: "/v7/coach-mind/plan-pdf.html?plan=sample", sec: function () { return document.getElementById("mdRoot"); }}
  }[P];
  var COACH = {eat: "Vrushali Athavale", move: "Bhavan Bhavsar", mind: "Himval Pandya"}[P], DATE = "2 Dec", DV = Q.get("dv");
  var KIND = {eat: "diet", move: "exercise", mind: "mind"}[P], TILL = "15 Dec", FROM = "15 Nov";
  var INI = COACH.split(" ").map(function (w) { return w[0]; }).join("");
  var FIRST = COACH.split(" ")[0], ROLEW = {eat: "Nutritionist", move: "Physiotherapist", mind: "Psychologist"}[P];
  function byH2(txt) { var h = [].filter.call(document.querySelectorAll(".sec h2"), function (x) { return x.textContent.trim() === txt; })[0]; return h && h.closest(".sect"); }

  var DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14"/></svg>';
  var SH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>';
  var CHAT = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path fill="currentColor" d="M10 1.667a8.333 8.333 0 1 1-3.823 15.74l-3.188.889a1.042 1.042 0 0 1-1.283-1.284l.89-3.185A8.333 8.333 0 0 1 10 1.667m0 1.25a7.083 7.083 0 0 0-6.19 10.53l.126.226-.927 3.32 3.322-.927.225.125A7.083 7.083 0 1 0 10 2.916m-2.708 7.916h3.748a.625.625 0 0 1 .085 1.245l-.085.005H7.292a.625.625 0 0 1-.085-1.244zh3.748zm0-2.916h5.42a.625.625 0 0 1 .085 1.244l-.085.005h-5.42a.625.625 0 0 1-.085-1.244zh5.42z"/></svg>';
  /* the plain document mark Shaheer picked for the plan strip (12) */
  var DOC2 = '<svg class="doc2" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M8.75 11.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5zm0 2.75a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5zm0 2.75a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5zm4.835-14.414 5.829 5.828A2 2 0 0 1 20 9.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h6.172q.042.001.082.007.03.005.059.007c.215.015.427.056.624.138.057.024.112.056.166.087l.05.029.047.024a1 1 0 0 1 .081.044c.078.053.148.116.219.18l.036.03zM18 20.5a.5.5 0 0 0 .5-.5V10H14a2 2 0 0 1-2-2V3.5H6a.5.5 0 0 0-.5.5v16a.5.5 0 0 0 .5.5zm-.622-12L13.5 4.621V8a.5.5 0 0 0 .5.5z"/></svg>';
  var PDFI = '<img src="/v7/plan-pdf/pdf.webp" alt="" width="20" height="20">';

  var css = document.createElement("style");
  css.textContent = [
    ".pp-new{display:inline-block;width:8px;height:8px;border-radius:50%;background:#F04438;flex:none}",
    ".pp-pill{font:600 11px/16px Roboto,sans-serif;color:#B42318;background:#FEF3F2;border:1px solid #FECDCA;border-radius:999px;padding:1px 8px;flex:none}",
    /* a: heading link */
    ".pp-a{display:inline-flex;align-items:center;gap:6px;margin-left:auto;border:0;background:none;padding:6px 0;color:#299D6B;font:600 14px/20px Roboto,sans-serif;cursor:pointer}",
    ".pp-a svg{width:18px;height:18px}",
    /* b: file row, the quiet grey card the coach card uses */
    ".pp-b{display:flex;align-items:center;gap:12px;width:100%;margin:16px 0 0;padding:12px;border-radius:var(--r-md,12px);background:var(--g-50,#F9FAFB);border:1px solid var(--g-200,#EAECF0);text-align:left;cursor:pointer;font-family:inherit}",
    ".pp-b .ic{width:40px;height:40px;border-radius:10px;background:#fff;border:1px solid var(--g-200,#EAECF0);display:grid;place-items:center;flex:none}",
    ".pp-b .ic img{width:22px;height:22px}",
    ".pp-b .t{flex:1;min-width:0;display:flex;flex-direction:column}",
    ".pp-b .t b{display:flex;align-items:center;gap:8px;font-size:14px;line-height:20px;color:var(--g-900,#101828)}",
    ".pp-b .t span{font-size:12px;line-height:18px;color:var(--g-500,#667085)}",
    ".pp-b>svg{width:20px;height:20px;color:var(--g-400,#98A2B3);flex:none}",
    /* c: title row icon */
    ".pp-c{position:relative;width:36px;height:36px;border-radius:50%;border:1px solid var(--g-200,#EAECF0);background:#fff;display:grid;place-items:center;color:var(--g-700,#344054);cursor:pointer;flex:none;margin-left:auto;margin-right:8px}",
    ".pp-c svg{width:20px;height:20px}",
    ".pp-c .pp-new{position:absolute;top:2px;right:2px;border:2px solid #fff;width:10px;height:10px}",
    ".pp-c+.earnchip{margin-left:0!important}",
    /* d: coach card */
    ".pp-d{margin:24px 16px 8px;border-radius:var(--r-md,12px);background:var(--g-50,#F9FAFB);border:1px solid var(--g-200,#EAECF0);overflow:hidden}",
    ".pp-d .who{display:flex;align-items:center;gap:12px;padding:12px}",
    ".pp-d .av{width:40px;height:40px;border-radius:50%;background:var(--in-100,#E0E7FF);color:var(--in-900,#312E81);font:700 13px Roboto,sans-serif;display:grid;place-items:center;flex:none}",
    ".pp-d .who b{display:block;font-size:14px;line-height:20px;color:var(--g-900,#101828)} .pp-d .who span{font-size:12px;color:var(--g-500,#667085)}",
    ".pp-d .acts{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--g-200,#EAECF0)}",
    ".pp-d .acts button{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border:0;background:#fff;color:var(--g-700,#344054);font:600 14px Roboto,sans-serif;cursor:pointer}",
    ".pp-d .acts button+button{border-left:1px solid var(--g-200,#EAECF0)}",
    ".pp-d .acts svg,.pp-d .acts img{width:20px;height:20px}",
    /* viewer sheet */
    ".pp-meta{display:flex;align-items:center;gap:8px;margin:-4px 0 12px;font-size:13px;color:var(--g-500,#667085)}",
    ".pp-prev{height:min(52vh,460px);overflow-y:auto;border-radius:12px;background:#E4E7EC;border:1px solid var(--g-200,#EAECF0);padding:8px}",
    ".pp-prev .pg{width:100%;overflow:hidden;border-radius:4px;background:#fff;box-shadow:0 1px 3px rgba(16,24,40,.1)}",
    ".pp-prev iframe{border:0;width:794px;transform-origin:0 0;display:block;pointer-events:none}",
    ".pp-foot{display:grid;grid-template-columns:1fr 1.4fr;gap:12px;margin-top:16px}",
    ".pp-foot button{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:12px;font:600 15px Roboto,sans-serif;cursor:pointer}",
    ".pp-foot .s{border:1px solid var(--g-300,#D0D5DD);background:#fff;color:var(--g-700,#344054)}",
    ".pp-foot .p{border:0;background:#299D6B;color:#fff;box-shadow:0 4px 0 #2A805A}",
    ".pp-foot svg{width:20px;height:20px}",
    ".pp-note{margin:12px 0 0;font-size:12px;color:var(--g-500,#667085);text-align:center}",
    /* D, simpler cards (?dv=1..6). Shared: page gutter, white card, hairline, initials avatar like .ecoach */
    ".dv{margin:24px 16px 8px;font-family:inherit}",
    ".dv .av{width:44px;height:44px;border-radius:50%;background:var(--in-100,#E0E7FF);color:var(--in-900,#312E81);font:700 14px Roboto,sans-serif;display:grid;place-items:center;flex:none}",
    ".dv .nm{font-size:15px;line-height:20px;font-weight:600;color:var(--g-900,#101828)}",
    ".dv .rl{font-size:13px;line-height:18px;color:var(--g-500,#667085)}",
    ".dv button{font-family:inherit;cursor:pointer}",
    ".dv svg,.dv img{width:20px;height:20px;flex:none}",
    /* 1 one line, two round icon buttons */
    ".dv1{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;border-radius:16px;background:#fff;border:1px solid var(--g-200,#EAECF0)}",
    ".dv1 .tx{flex:1;min-width:0}",
    ".dv1 .ib{width:44px;height:44px;border-radius:50%;border:0;background:var(--g-100,#F2F4F7);color:var(--g-700,#344054);display:grid;place-items:center}",
    ".dv1 .ib:active{background:var(--g-200,#EAECF0)}",
    /* 2 centred portrait, two pills */
    ".dv2{text-align:center;padding:24px 16px 20px;border-radius:20px;background:linear-gradient(180deg,#F2FBF7 0%,#fff 70%);border:1px solid var(--g-200,#EAECF0)}",
    ".dv2 .av{width:64px;height:64px;font-size:20px;margin:0 auto 10px;box-shadow:0 0 0 4px #fff}",
    ".dv2 .rl{display:block;margin-top:2px}",
    ".dv2 .row{display:flex;justify-content:center;gap:8px;margin-top:16px}",
    ".dv2 .pl{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--g-300,#D0D5DD);background:#fff;color:var(--g-800,#1D2939);font-size:14px;font-weight:600}",
    /* 3 a line from the coach, text actions */
    ".dv3{padding:16px;border-radius:16px;background:var(--g-50,#F9FAFB)}",
    ".dv3 .hd{display:flex;align-items:center;gap:10px}",
    ".dv3 .av{width:36px;height:36px;font-size:12px}",
    ".dv3 q{display:block;margin:12px 0 0;font-size:15px;line-height:22px;color:var(--g-800,#1D2939);quotes:none}",
    ".dv3 .row{display:flex;gap:20px;margin-top:14px}",
    ".dv3 .tl{display:inline-flex;align-items:center;gap:6px;border:0;background:none;padding:6px 0;color:#299D6B;font-size:14px;font-weight:600}",
    /* 4 header, two list rows */
    ".dv4{border-radius:16px;background:#fff;border:1px solid var(--g-200,#EAECF0);overflow:hidden}",
    ".dv4 .hd{display:flex;align-items:center;gap:12px;padding:14px}",
    ".dv4 .rw{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:0 14px;border:0;border-top:1px solid var(--g-100,#F2F4F7);background:#fff;text-align:left;color:var(--g-800,#1D2939);font-size:14px;font-weight:500}",
    ".dv4 .rw>span:not(.lead){flex:1} .dv4 .rw small{font-size:12px;color:var(--g-500,#667085);font-weight:400}",
    ".dv4 .rw .chv{width:18px;height:18px;color:var(--g-400,#98A2B3)}",
    ".dv4 .rw .lead{flex:none;width:32px;height:32px;border-radius:10px;background:var(--g-50,#F9FAFB);display:grid;place-items:center}",
    ".dv4 .rw .lead img,.dv4 .rw .lead svg{width:18px;height:18px}",
    /* 5 coach and the plan, side by side */
    ".dv5{display:flex;align-items:center;gap:14px;padding:14px;border-radius:16px;background:#fff;border:1px solid var(--g-200,#EAECF0)}",
    ".dv5 .stk{position:relative;width:56px;height:52px;flex:none}",
    ".dv5 .stk .pg{position:absolute;right:0;top:0;width:38px;height:48px;border-radius:6px;background:#fff;border:1px solid var(--g-200,#EAECF0);box-shadow:0 2px 6px rgba(16,24,40,.08);display:grid;place-items:center}",
    ".dv5 .stk .pg img{width:20px;height:20px}",
    ".dv5 .stk .av{position:absolute;left:0;bottom:0;width:32px;height:32px;font-size:11px;box-shadow:0 0 0 3px #fff}",
    ".dv5 .tx{flex:1;min-width:0}",
    ".dv5 .tx .nm{font-size:14px}",
    ".dv5 .row{display:flex;gap:8px;margin-top:8px}",
    ".dv5 .pv{height:32px;padding:0 12px;border-radius:999px;border:0;background:#E6FAF1;color:#1E7A52;font-size:13px;font-weight:600}",
    ".dv5 .ms{height:32px;padding:0 12px;border-radius:999px;border:1px solid var(--g-200,#EAECF0);background:#fff;color:var(--g-700,#344054);font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px}",
    ".dv5 .ms svg{width:16px;height:16px}",
    /* 6 glass strip, signature line */
    ".dv6{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 12px;border-radius:999px;background:rgba(255,255,255,.7);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid var(--g-200,#EAECF0);box-shadow:0 8px 24px -12px rgba(16,24,40,.18)}",
    ".dv6 .av{width:40px;height:40px;font-size:13px}",
    ".dv6 .tx{flex:1;min-width:0;font-size:13px;line-height:18px;color:var(--g-600,#475467)}",
    ".dv6 .tx b{color:var(--g-900,#101828);font-weight:600}",
    ".dv6 .pv{height:40px;padding:0 16px;border-radius:999px;border:0;background:#299D6B;color:#fff;font-size:14px;font-weight:600}",
    ".dv6 .ib{width:40px;height:40px;border-radius:50%;border:1px solid var(--g-200,#EAECF0);background:#fff;color:var(--g-700,#344054);display:grid;place-items:center}",
    /* 7 to 11: coach card with the plan tucked behind it, as the Last night card's sync strip (#F5F8FF, -16px, 24px corners) */
    ".tk{position:relative;margin:16px 0 0}",
    ".tk .cd{position:relative;z-index:1;display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;border-radius:24px;background:linear-gradient(#F5F8FF,#fff 45%);border:1px solid #E0EAFF;box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px -8px rgba(16,24,40,.12)}",
    ".tk .av{width:44px;height:44px;border-radius:50%;background:var(--in-100,#E0E7FF);color:var(--in-900,#312E81);font:700 14px Roboto,sans-serif;display:grid;place-items:center;flex:none;position:relative}",
    ".tk .tx{flex:1;min-width:0;display:flex;flex-direction:column}",
    ".tk .lb{font-size:12px;line-height:16px;color:var(--g-500,#667085)}",
    ".tk .nm{font-size:15px;line-height:22px;font-weight:600;color:var(--g-900,#101828)}",
    ".tk button{font-family:inherit;cursor:pointer}",
    ".tk .ch{width:44px;height:44px;border-radius:50%;border:1px solid var(--g-200,#EAECF0);background:#fff;color:var(--g-700,#344054);display:grid;place-items:center;flex:none}",
    ".tk .ch svg{width:20px;height:20px}",
    ".tk .tl{display:flex;align-items:center;gap:10px;width:100%;margin-top:-16px;padding:26px 14px 10px 16px;border:0;border-radius:0 0 24px 24px;background:#F5F8FF;text-align:left;font-size:13px;line-height:18px;color:var(--g-700,#344054)}",
    ".tk .tl img{width:18px;height:18px;flex:none} .tk .tl .grow{flex:1;min-width:0}",
    ".tk .tl .go{color:#299D6B;font-weight:600;flex:none}",
    ".tk .tl .chv{width:18px;height:18px;color:var(--g-400,#98A2B3);flex:none}",
    /* 8: green family */
    ".tk8 .cd{background:linear-gradient(#F2FBF7,#fff 45%);border-color:#D1F0E1}",
    ".tk8 .ch{border:0;background:#E6FAF1;color:#1E7A52}",
    ".tk8 .tl{background:#F2FBF7}",
    /* 9: message as a labelled pill, the plan as a pill in the strip */
    ".tk9 .ms{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--g-300,#D0D5DD);background:#fff;color:var(--g-800,#1D2939);font-size:14px;font-weight:600;flex:none}",
    ".tk9 .ms svg{width:18px;height:18px}",
    ".tk9 .tl{background:var(--g-50,#F9FAFB);padding:24px 10px 10px 16px}",
    ".tk9 .tl .pdf{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;background:#fff;border:1px solid var(--g-200,#EAECF0);color:var(--g-800,#1D2939);font-weight:600;flex:none}",
    ".tk9 .tl .pdf img{width:16px;height:16px}",
    /* 10: the strip carries how far into the plan you are */
    ".tk10 .av::after{content:'';position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:#12B76A;border:2px solid #fff}",
    ".tk10 .ch{border:0;background:none;width:40px}",
    ".tk10 .tl{flex-wrap:wrap;row-gap:8px;padding-bottom:12px}",
    ".tk10 .bar{flex-basis:100%;height:4px;border-radius:4px;background:#E0EAFF;overflow:hidden}",
    ".tk10 .bar i{display:block;height:100%;width:87%;border-radius:4px;background:#299D6B}",
    /* 11: the plan strip is the hero, the coach card sits on it quietly */
    ".tk11 .cd{background:#fff;border-color:var(--g-200,#EAECF0);box-shadow:none;padding:12px 12px 12px 14px}",
    ".tk11 .av{width:40px;height:40px;font-size:13px}",
    ".tk11 .tl{background:#1E7A52;color:#fff;padding:28px 16px 14px}",
    ".tk11 .tl .go{color:#fff;display:inline-flex;align-items:center;gap:4px}",
    ".tk11 .tl .go svg{width:16px;height:16px}",
    ".tk11 .tl .ic{width:28px;height:28px;border-radius:8px;background:rgba(255,255,255,.14);display:grid;place-items:center;flex:none}",
    ".tk11 .tl .ic svg{width:16px;height:16px;color:#fff}",
    /* 12: its own section; 9's Message pill; the strip names the plan and its dates, View with a chevron */
    ".pp-own{margin-top:40px}",   /* the gap the plan section keeps above its own label */
    ".pp-own .tk{margin:0}",
    ".tk12 .ms{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--g-300,#D0D5DD);background:#fff;color:var(--g-800,#1D2939);font-size:14px;font-weight:600;flex:none}",
    ".tk12 .ms svg{width:18px;height:18px}",
    ".tk12 .tl{background:#F5F8FF;padding:28px 12px 12px 16px;gap:10px}",   /* the steps card's sync strip */
    ".tk12 .tl .doc2{width:20px;height:20px;flex:none;color:var(--g-700,#344054)}",
    ".tk12 .tl .grow{font-size:13px;line-height:20px;color:var(--g-600,#475467);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".tk12 .tl .grow b{font-weight:600;color:var(--g-800,#1D2939)}",
    ".tk12 .tl .grow .dot{display:inline-block;width:3px;height:3px;border-radius:50%;background:var(--g-400,#98A2B3);vertical-align:middle;margin:0 8px}",
    ".tk12 .tl .go{display:inline-flex;align-items:center;gap:2px;color:#299D6B;font-size:14px;font-weight:600}",
    ".tk12 .tl .go svg{width:18px;height:18px}",
    ".pp-chat{position:fixed;top:0;bottom:0;left:50%;width:100%;max-width:390px;height:100%;border:0;border-top:54px solid #fff;box-sizing:border-box;z-index:80;background:#F2F2F2;transform:translate(-50%,0) translateX(100%);transition:transform .3s cubic-bezier(.22,1,.36,1)}",
    ".pp-chat.on{transform:translate(-50%,0)}"
  ].join("\n");
  document.head.appendChild(css);

  var sub = "From " + COACH.split(" ")[0] + " · Updated " + DATE;
  /* View opens the plan full screen, over the bottom nav, as the live app's Diet Plan page does:
     back and title, share at the right, "Page 1 of N" and "Saved in Records", the PDF on grey, Download PDF pinned at the bottom */
  var BACK = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>';
  var SHR = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4m-7.6 6.8 7.6 4.4"/></svg>';
  var PCSS = document.createElement("style");
  PCSS.textContent =
    ".pp-full{position:fixed;top:0;bottom:0;left:50%;width:100%;max-width:390px;z-index:90;display:flex;flex-direction:column;background:#fff;font-family:Roboto,sans-serif;transform:translate(-50%,0) translateX(100%);transition:transform .3s cubic-bezier(.22,1,.36,1)}" +
    ".pp-full.on{transform:translate(-50%,0)}" +
    ".pp-full .hd{display:flex;align-items:center;gap:12px;padding:54px 16px 12px;color:#101828}" +
    ".pp-full .hd h1{flex:1;margin:0;font:600 20px/28px Roboto,sans-serif}" +
    ".pp-full .hd button{display:grid;place-items:center;width:40px;height:40px;margin:-8px;border:0;background:none;color:#101828;cursor:pointer}" +
    ".pp-full .bd{flex:1;overflow-y:auto;background:#F2F4F7;padding:0 16px 24px}" +
    ".pp-full .chips{position:sticky;top:0;z-index:1;display:flex;justify-content:center;gap:8px;padding:16px 0 12px;background:#F2F4F7}" +
    ".pp-full .chips span{padding:6px 14px;border-radius:999px;font:500 14px/20px Roboto,sans-serif}" +
    ".pp-full .chips .pgn{border:1px solid #D0D5DD;background:#fff;color:#344054}" +
    ".pp-full .chips .sv{background:#299D6B;color:#fff}" +
    ".pp-full .pg{overflow:hidden;border-radius:8px;background:#fff;box-shadow:0 1px 3px rgba(16,24,40,.08)}" +
    ".pp-full .pg iframe{border:0;width:794px;transform-origin:0 0;display:block;pointer-events:none}" +
    ".pp-full .ft{padding:12px 16px 28px;background:#fff;border-top:1px solid #EAECF0}" +
    ".pp-full .ft button{width:100%;height:52px;border:0;border-radius:12px;background:#299D6B;color:#fff;font:600 16px Roboto,sans-serif;cursor:pointer}";
  document.head.appendChild(PCSS);
  function view() {
    var el = document.createElement("div"); el.className = "pp-full"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", C.w);
    el.innerHTML = '<div class="hd"><button type="button" class="bk" aria-label="Back">' + BACK + "</button><h1>" + C.w.replace(" plan", " Plan") + '</h1><button type="button" aria-label="Share">' + SHR + "</button></div>" +
      '<div class="bd"><div class="chips"><span class="pgn">Page 1 of 1</span><span class="sv">Saved in Records</span></div>' +
      '<div class="pg"><iframe title="' + C.w + '" src="' + C.src + '" scrolling="no"></iframe></div></div>' +
      '<div class="ft"><button type="button">Download PDF</button></div>';
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("on"); }); });
    el.querySelector(".bk").onclick = function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 320); };
    var f = el.querySelector("iframe"), box = el.querySelector(".pg"), bd = el.querySelector(".bd"), pgn = el.querySelector(".pgn"), k = 1, N = 1;
    f.onload = function () {
      try {
        var d = f.contentDocument, s = d.createElement("style");
        s.textContent = ".bar,.topbar,.toolbar{display:none!important} body{background:#fff!important;margin:0!important}";
        d.head.appendChild(s);
        k = box.clientWidth / 794; var h = d.documentElement.scrollHeight;
        f.style.height = h + "px"; f.style.transform = "scale(" + k + ")"; box.style.height = Math.ceil(h * k) + "px";
        N = Math.max(1, Math.round(h / 1123));   /* ponytail: pages counted as A4 heights (794 x 1123), not read from the PDF */
        pgn.textContent = "Page 1 of " + N;
      } catch (e) {}
    };
    bd.addEventListener("scroll", function () { pgn.textContent = "Page " + Math.min(N, Math.floor(bd.scrollTop / (1123 * k)) + 1) + " of " + N; });
  }

  function makeD(n) {
    var d = document.createElement("div"); d.className = "dv dv" + n;
    var AV = '<span class="av">' + INI + '</span>', who = '<span class="nm">' + COACH + '</span>';
    var VIEW = function (cls, label) { return '<button type="button" class="' + cls + '" data-pp="view">' + label + "</button>"; };
    var MSG = function (cls, label) { return '<button type="button" class="' + cls + '" data-pp="msg">' + label + "</button>"; };
    if (n === "1") d.innerHTML = AV + '<span class="tx">' + who + '<span class="rl" style="display:block">' + C.role + "</span></span>" +
      VIEW("ib", DOC.replace("<svg", '<svg role="img" aria-label="View plan"')) + MSG("ib", CHAT.replace("<svg", '<svg role="img" aria-label="Message"'));
    if (n === "2") d.innerHTML = AV + who + '<span class="rl">' + ROLEW + " · " + C.role.replace("Your ", "your ") + "</span>" +
      '<div class="row">' + VIEW("pl", DOC + "View plan") + MSG("pl", CHAT + "Message") + "</div>";
    if (n === "3") d.innerHTML = '<div class="hd">' + AV + "<span>" + who + '<span class="rl" style="display:block">' + C.role + "</span></span></div>" +
      "<q>I have updated your " + C.w.toLowerCase() + " for this month. Have a look, and message me if anything feels hard to follow.</q>" +
      '<div class="row">' + VIEW("tl", DOC + "View plan") + MSG("tl", CHAT + "Message " + FIRST) + "</div>";
    if (n === "4") d.innerHTML = '<div class="hd">' + AV + "<span>" + who + '<span class="rl" style="display:block">' + C.role + "</span></span></div>" +
      VIEW("rw", '<span class="lead">' + PDFI + "</span><span>" + C.t + "<br><small>PDF · Updated " + DATE + "</small></span>" + CHEV.replace("<svg", '<svg class="chv"')) +
      MSG("rw", '<span class="lead">' + CHAT + "</span><span>Message " + FIRST + "</span>" + CHEV.replace("<svg", '<svg class="chv"'));
    if (n === "5") d.innerHTML = '<span class="stk"><span class="pg">' + PDFI + "</span>" + AV + '</span><span class="tx"><span class="nm">' + C.t + '</span><span class="rl" style="display:block">From ' + FIRST + " · Updated " + DATE + "</span>" +
      '<span class="row">' + VIEW("pv", "View plan") + MSG("ms", CHAT + "Message") + "</span></span>";
    if (n === "6") d.innerHTML = AV + '<span class="tx"><b>' + FIRST + "</b> made your " + C.w.toLowerCase() + "</span>" + VIEW("pv", "View plan") + MSG("ib", CHAT.replace("<svg", '<svg role="img" aria-label="Message ' + FIRST + '"'));
    if (+n >= 7) {
      d.className = "tk tk" + n;
      var lbl = '<span class="lb">Your ' + KIND + ' coach</span><span class="nm">' + COACH + "</span>";
      var chBtn = '<button type="button" class="ch" data-pp="msg" aria-label="Message ' + FIRST + '">' + CHAT + "</button>";
      var top = '<div class="cd">' + AV + '<span class="tx">' + lbl + "</span>" + (n === "9" || n === "12" ? '<button type="button" class="ms" data-pp="msg">' + CHAT + "Message</button>" : chBtn) + "</div>";
      var full = "View full " + KIND + " plan";
      var tail = {
        "7": '<button type="button" class="tl" data-pp="view">' + PDFI + '<span class="grow">Full ' + KIND + " plan till " + TILL + '</span><span class="go">View</span></button>',
        "8": '<button type="button" class="tl" data-pp="view">' + PDFI + '<span class="grow">' + full + " till " + TILL + "</span>" + CHEV.replace("<svg", '<svg class="chv"') + "</button>",
        "9": '<div class="tl"><span class="grow">Your plan runs till ' + TILL + '</span><button type="button" class="pdf" data-pp="view">' + PDFI + "View PDF</button></div>",
        "10": '<button type="button" class="tl" data-pp="view"><span class="grow">Day 26 of 30 · till ' + TILL + '</span><span class="go">View plan</span><span class="bar"><i></i></span></button>',
        "12": '<button type="button" class="tl" data-pp="view">' + DOC2 + '<span class="grow"><b>Your ' + KIND + ' plan</b><span class="dot" aria-hidden="true"></span>' + FROM + " to " + TILL + '</span><span class="go">View' + CHEV + "</span></button>",
        "11": '<button type="button" class="tl" data-pp="view"><span class="ic">' + DOC + '</span><span class="grow">' + full + "<br><span style=\"opacity:.8;font-size:12px\">Till " + TILL + ' · PDF</span></span><span class="go">Open' + CHEV + "</span></button>"
      }[n];
      d.innerHTML = top + tail;
    }
    return d;
  }
  /* Message opens the same coach chat as Move's "Request to add this workout" */
  function chat() {
    var f = document.createElement("iframe"); f.className = "pp-chat"; f.title = "Chat with your coaches";
    f.src = "/v7/coach-chat.html?s=thread&embed=1"; document.body.appendChild(f);
    requestAnimationFrame(function () { requestAnimationFrame(function () { f.classList.add("on"); }); });
    function done(e) { if (e.source !== f.contentWindow || !e.data || e.data.type !== "coach-chat") return; if (e.data.action === "back") { window.removeEventListener("message", done); f.classList.remove("on"); setTimeout(function () { f.remove(); }, 320); } }
    window.addEventListener("message", done);
  }

  function make() {
    var b;
    if (V === "a") { b = document.createElement("button"); b.className = "pp-a"; b.type = "button"; b.innerHTML = (NEW ? '<span class="pp-new"></span>' : "") + DOC + "View plan"; }
    if (V === "b") { b = document.createElement("button"); b.className = "pp-b"; b.type = "button";
      b.innerHTML = '<span class="ic">' + PDFI + '</span><span class="t"><b>' + C.t + (NEW ? '<span class="pp-pill">New</span>' : "") + "</b><span>PDF · " + sub + "</span></span>" + CHEV; }
    if (V === "c") { b = document.createElement("button"); b.className = "pp-c"; b.type = "button"; b.setAttribute("aria-label", C.t + ", PDF"); b.innerHTML = DOC + (NEW ? '<span class="pp-new"></span>' : ""); }
    if (V === "d" && DV) { b = makeD(DV); }
    else if (V === "d") { b = document.createElement("div"); b.className = "pp-d";
      b.innerHTML = '<div class="who"><span class="av">' + INI + '</span><span><b>' + COACH + "</b><span>" + C.role + (NEW ? " · New plan" : "") + "</span></span></div>" +
        '<div class="acts"><button type="button" data-pp="view">' + PDFI + 'View plan</button><button type="button" data-pp="msg">' + CHAT + "Message</button></div>"; }
    b.setAttribute("data-pp-root", "");
    b.addEventListener("click", function (e) {
      var m = e.target.closest("[data-pp]");
      if (m && m.dataset.pp === "msg") return chat();
      if (DV && !m) return;   /* the simpler coach cards only act on their buttons */
      view();
    });
    return b;
  }

  function place() {
    if (document.querySelector("[data-pp-root]")) return true;
    var sec = C.sec();
    if (V === "a") { var head = sec && sec.querySelector(".sec"); if (!head) return false; var cnt = head.querySelector("#secCount"); if (cnt) cnt.style.display = "none"; head.appendChild(make()); return true; }
    if (V === "b") { if (!sec) return false; var stp = sec.querySelector(".mv-steps"); stp ? sec.insertBefore(make(), stp) : sec.appendChild(make()); return true; }
    if (V === "c") { var row = document.querySelector(".eatline"); if (!row) return false; var ec = row.querySelector(".earnchip"); ec ? row.insertBefore(make(), ec) : row.appendChild(make()); return true; }
    if (V === "d" && DV === "12") {
      /* the last section on the page, after steps (Move) and the breathing library (Mind), just above the footer art */
      var ft12 = document.querySelector(".gf-footer"); if (!ft12) return false;
      var own = document.createElement("div");
      own.className = "gut sect pp-own"; own.setAttribute("data-pp-root", "");
      own.innerHTML = '<div class="sec"><h2>Your coach</h2></div>';
      var card = make(); card.removeAttribute("data-pp-root"); own.appendChild(card);
      ft12.parentNode.insertBefore(own, ft12);
      return true;
    }
    if (V === "d" && +DV >= 7) { if (!sec) return false; var st2 = sec.querySelector(".mv-steps"); st2 ? sec.insertBefore(make(), st2) : sec.appendChild(make()); return true; }
    if (V === "d") { var ft = document.querySelector(".gf-footer"); if (!ft) return false; ft.parentNode.insertBefore(make(), ft); return true; }
  }
  /* scroll only this page's own scroller, never the doc it may be framed in */
  function toCenter(r) {
    var sc = r.parentElement;
    while (sc && sc !== document.body) { var o = getComputedStyle(sc).overflowY; if ((o === "auto" || o === "scroll") && sc.scrollHeight > sc.clientHeight) break; sc = sc.parentElement; }
    var y = r.getBoundingClientRect().top - innerHeight / 2 + r.offsetHeight / 2;
    if (sc && sc !== document.body) sc.scrollTop += y; else window.scrollBy(0, y);
  }
  /* the pages re-render their sections, so put it back whenever it goes missing */
  var tries = 0;
  function tick() {
    if (place() && !tick.done) {
      tick.done = true;
      if (Q.get("pdfscroll") === "1") [600, 1500, 2500, 4000].forEach(function (ms) { setTimeout(function () { var r = document.querySelector("[data-pp-root]"); if (r) toCenter(r); }, ms); });
      if (Q.get("pdfopen") === "1") setTimeout(view, 1200);
    }
  }
  new MutationObserver(function () {
    var r = document.querySelector("[data-pp-root]");
    if (!r) return tick();
    /* Mind adds its breathing library late (later still inside a frame), right above the footer art,
       so it can land under "Your coach": move our section back to just above the footer */
    if (r.classList.contains("pp-own")) { var ft = document.querySelector(".gf-footer"); if (ft && r.nextElementSibling !== ft) ft.parentNode.insertBefore(r, ft); }
  }).observe(document.body, {childList: true, subtree: true});
  var iv = setInterval(function () { tick(); if (tick.done || ++tries > 40) clearInterval(iv); }, 250);
})();
