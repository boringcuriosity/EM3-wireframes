/* Progress tab page (Figma mD3xcSH2ke79pmL7yfnJtd, 1599:39450 "metabolic score page").
   Injected next to the More page; shown by the Progress nav tab (data-page="progress") or ?page=progress.
   Assets live in a/progress/. Class prefix: pg- */
(() => {
  const A = 'a/progress/';
  const css = `
  .progpg { display: none; flex: 1; padding: 0 0 calc(172px + var(--gf-home-h, 0px)); background: #fff; font-family: Roboto, sans-serif; letter-spacing: .25px; color: #101828; }
  body[data-ver="new"][data-page="progress"] .progpg { display: block; animation: swapR .42s var(--glide); }
  body[data-ver="new"][data-page="progress"] .hb, body[data-ver="new"][data-page="progress"] main.scroll,
  body[data-ver="new"][data-page="progress"] .top, body[data-ver="new"][data-page="progress"] .fab { display: none !important; }
  body[data-ver="new"][data-page="progress"] { --top: #fff !important; }
  .progpg p { margin: 0; }

  /* Tabs (1599:39559) */
  .pg-tabs { position: relative; z-index: 2; display: flex; align-items: center; height: 56px; padding-top: 12px; background: #fff;
    box-shadow: 0 4px 8px -2px #1018281a, 0 2px 4px -2px #1018280f; }
  .pg-tab { flex: none; width: 135px; height: 44px; padding: 0 16px; display: flex; justify-content: center; border: 0; background: none; font: 400 16px/1.5 Roboto, sans-serif; letter-spacing: .25px; color: #101828; cursor: pointer; }
  .pg-tab:not(:last-child) { margin-right: -7.5px; }
  .pg-tab:first-child { justify-content: flex-start; }
  .pg-tab > span { display: flex; flex-direction: column; height: 44px; }
  .pg-tab .pg-clip { flex: 1; display: flex; align-items: center; justify-content: center; }
  .pg-tab .pg-pill { display: flex; align-items: center; gap: 4px; padding: 4px 12px; border-radius: 24px; background: #e6faf1; font-weight: 700; color: #1d4d38; }
  .pg-tab .pg-pill img { width: 16px; height: 16px; display: block; }
  .pg-tab .pg-ind { height: 5px; display: flex; justify-content: center; }
  .pg-tab .pg-ind img { width: 47.54%; height: 5px; display: block; }

  /* Assessment stepper (1599:39582) */
  .pg-steps { background: #eef4ff; padding: 12px 16px 4px; }
  .pg-stepper { position: relative; width: 358px; height: 62px; margin: 0 auto; }
  .pg-step { position: absolute; top: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; font-size: 14px; line-height: 1.2; }
  .pg-step i { box-sizing: border-box; width: 24px; height: 24px; border-radius: 20px; border: 2px solid #444ce7; background: #fff; display: grid; place-items: center; font: 700 12px/1.2 Roboto, sans-serif; font-style: normal; color: #444ce7; }
  .pg-step.s1 { left: 74px; transform: translateX(-50%); width: 116px; font-weight: 700; color: #101828; }
  .pg-step.s2 { left: 197px; width: 145px; color: #667085; }
  .pg-step.s2 i { border-color: #d0d5dd; color: #667085; }
  .pg-stepper .pg-line { position: absolute; left: 98px; top: 10px; width: 148px; height: 2px; display: block; }
  .pg-wave { height: 16px; background: url(${A}wave.svg) repeat-x 0 0 / 40px 16px; }

  /* Kaira card (1599:39453) */
  .pg-body { padding-top: 24px; }
  .pg-kaira { position: relative; box-sizing: border-box; width: 358px; height: 116px; margin: 0 auto; padding: 12px; overflow: hidden; border: 4px solid transparent;   /* 16px from the outer edge, Figma strokes sit inside */ border-radius: 0 24px 24px 24px;
    background: linear-gradient(#fff, #fff) padding-box, linear-gradient(180deg, #455ce7, #44d6e7) border-box; }
  .pg-kaira .pg-pat { position: absolute; left: -4px; top: -42px; width: 356.088px; height: 131px; object-fit: cover; pointer-events: none; }
  .pg-kaira .pg-row { position: relative; display: flex; align-items: flex-start; gap: 8px; }
  .pg-kaira .pg-row img { flex: none; width: 42px; height: 42px; border-radius: 21px; }
  .pg-kaira .pg-row p, .pg-flip p { font-size: 14px; line-height: 1.5; color: #101828; }

  /* Metabolic score (1599:39485) */
  .pg-score { display: flex; flex-direction: column; align-items: center; padding: 24px 16px 0; overflow: hidden; }
  .pg-score .pg-sc { flex: none; display: flex; flex-direction: column; align-items: center; gap: 4px; width: 390px; }
  .pg-score .pg-ringbox { position: relative; width: 390px; height: 212px; }
  .pg-score .pg-main { position: absolute; left: 115px; top: 37.39px; width: 160px; height: 160px; text-align: center; }
  .pg-score .pg-mesh { position: absolute; inset: 0; border-radius: 160px; overflow: hidden; }
  .pg-score .pg-mesh img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .pg-score .pg-mesh::after { content: ""; position: absolute; inset: 0; border-radius: 160px; background: radial-gradient(circle closest-side, rgba(255,255,255,0), #fff); }
  .pg-score .pg-unlock { position: absolute; left: calc(50% + .5px); top: 13.61px; transform: translateX(-50%); white-space: nowrap; font: 700 14px/1.5 Roboto, sans-serif; letter-spacing: .25px; }
  .pg-score .pg-ms { position: absolute; left: 50%; top: 34.61px; transform: translateX(-50%); white-space: nowrap; font: 600 24px/32px "Playfair Display", serif; letter-spacing: .25px; color: #101828; }
  .pg-score .pg-ms span { display: block; } .pg-score .pg-ms span:first-child { color: #2d3282; }
  .pg-score .pg-know { position: absolute; left: 80px; top: 122.61px; transform: translateX(-50%); white-space: nowrap; font: 700 14px/1.2 Roboto, sans-serif; letter-spacing: .25px; color: #299d6b; text-decoration: underline; text-underline-position: from-font; text-decoration-skip-ink: none; }
  .pg-score .pg-ring { position: absolute; left: calc(50% + 1px); top: -13px; width: 222px; height: 222px; transform: translateX(-50%); object-fit: cover; pointer-events: none; }
  .pg-score .pg-made { width: 100%; padding-bottom: 8px; text-align: center; font-size: 14px; line-height: 1.5; color: #667085; }
  .pg-tiles { display: flex; justify-content: center; gap: 8px; width: 358px; }
  .pg-tile { box-sizing: border-box; width: 80px; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; padding: 7px; overflow: hidden; border: 1px solid; border-radius: 16px;   /* Figma strokes sit inside the 8px padding */
    box-shadow: 0 4px 8px -2px #1018281a, 0 2px 4px -2px #1018280f; }
  .pg-tile .pg-dot { width: 14px; height: 14px; border-radius: 20.317px; }
  .pg-tile .pg-lock { align-self: stretch; display: flex; }
  .pg-tile .pg-lock span { position: relative; width: 27.429px; height: 32px; overflow: hidden; }
  .pg-tile .pg-lock img { position: absolute; left: -19.428px; top: 0; width: 91.681px; height: 54.857px; max-width: none; display: block; }
  .pg-tile p { align-self: stretch; font-size: 12px; line-height: 1.2; color: #475467; }
  .pg-tile.t1 { background: #e6faf1; border-color: #299d6b; } .pg-tile.t1 .pg-dot { background: linear-gradient(-45deg, #05603a 16.071%, #12b76a 83.929%); }
  .pg-tile.t2 { background: #eff; border-color: #44e7e7; } .pg-tile.t2 .pg-dot { background: linear-gradient(-45deg, #2da6a6 16.071%, #61f3f3 83.929%); }
  .pg-tile.t3 { background: #fffbee; border-color: #e7c144; } .pg-tile.t3 .pg-dot { background: linear-gradient(-45deg, #a68a2d 16.071%, #f3d161 83.929%); }
  .pg-tile.t4 { background: #eef4ff; border-color: #444ce7; } .pg-tile.t4 .pg-dot { background: linear-gradient(-45deg, #2d31a6 16.071%, #6172f3 83.929%); }

  /* Section headings: Playfair with indigo accent words */
  .pg-h { width: 358px; margin: 0 auto; font: 600 24px/32px "Playfair Display", serif; letter-spacing: .25px; color: #101828; white-space: pre-wrap; }
  .pg-h em { font-style: normal; color: #2d3282; }

  /* Goals (1599:39487) */
  .pg-goals { display: flex; flex-direction: column; align-items: center; gap: 16px; margin-top: 60px; }
  .pg-flip { width: 390px; padding: 0 16px; box-sizing: border-box; display: flex; gap: 8px; align-items: flex-start; }
  .pg-flip img { flex: none; width: 32px; height: 32px; border-radius: 21px; }
  .pg-all { position: relative; width: 364px; height: 495px; }
  .pg-goal { position: absolute; box-sizing: border-box; width: 280px; height: 192px; border: 4px solid var(--c); border-radius: 24px; background: var(--c); overflow: hidden; }
  .pg-goal.g1 { --c: #2d8282; --t: #eff; --s: #c7fefe; --a: #35cdcd; --b: #2d8282; left: 0; top: 0; }
  .pg-goal.g2 { --c: #444ce7; --t: #eef4ff; --s: #c7d7fe; --a: #3538cd; --b: #444ce7; left: 84px; top: 147px; }
  .pg-goal.g3 { --c: #cda935; --t: #fffbee; --s: #fef1c7; --a: #e7c144; --b: #cda935; left: 0; top: 303px; }
  .pg-goal .pg-sd { position: absolute; left: 50%; bottom: -104px; width: 280px; height: 160px; overflow: hidden; transform: translateX(-50%) rotate(180deg); }
  .pg-goal.g3 .pg-sd { bottom: -116px; }
  .pg-goal .pg-sd i { position: absolute; left: -321.75px; top: -457.86px; width: 923.496px; height: 616.864px; transform: rotate(180deg); border-radius: 14395.887px 14395.887px 0 0;
    background: var(--t); box-shadow: inset 0 0 14.396px 0 #0000000f; }
  .pg-goal .pg-gh { position: absolute; left: 12px; top: 12px; width: 248px; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; color: #fff; }
  .pg-goal.g3 .pg-gh { top: 20px; }
  .pg-goal .pg-gi { width: 40px; height: 40px; border-radius: 100px; background: var(--s); display: grid; place-items: center; }
  .pg-goal .pg-gi img { width: 24px; height: 24px; display: block; }
  .pg-goal h4 { margin: 0; font: 600 20px/26px Roboto, sans-serif; letter-spacing: .25px; }
  .pg-goal p { font-size: 12px; line-height: 1.5; }
  .pg-goal .pg-tag { position: absolute; left: 150px; top: 8px; padding: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--a), var(--b)); font: 700 12px/1.2 Roboto, sans-serif; letter-spacing: .25px; white-space: nowrap; }

  /* After the score: Metabolic Kickstarter (1599:39528) */
  .pg-after { display: flex; flex-direction: column; align-items: center; gap: 16px; margin-top: 60px; }
  .pg-ks { position: relative; width: 358px; height: 311px; border-radius: 16px; overflow: hidden; background: linear-gradient(180deg, #fff, #8cafff); }
  .pg-ks > * { position: absolute; }
  .pg-ks .pg-ksbg { left: -669.97px; top: -764.32px; width: 1713.11px; height: 1713.11px; max-width: none; }
  .pg-ks .pg-ksfade { left: 0; top: 0; width: 358px; height: 206px; background: linear-gradient(180deg, #fff, rgba(255,255,255,0)); }
  .pg-ks .pg-kst { left: 85px; top: 33px; width: 187px; height: 88px; object-fit: fill; }
  .pg-ks .pg-kscopy { left: 179px; top: 137px; width: 324px; transform: translateX(-50%); text-align: center; font-size: 14px; line-height: 1.5; color: #101828; }
  .pg-ks .pg-ksbtn { left: calc(50% + .5px); top: 203px; transform: translateX(-50%); box-sizing: border-box; width: 243px; height: 48px; padding: 0; border: 1px solid #299d6b; border-radius: 8px; background: #cbf0e0; cursor: pointer; }
  .pg-ks .pg-ksbtn span { display: flex; justify-content: center; align-items: center; box-sizing: border-box; width: 100%; padding: 12px 16px; border: 1px solid #299d6b; border-radius: 8px;
    background: #fff; font: 700 14px/1.2 Roboto, sans-serif; letter-spacing: .25px; color: #299d6b; }
  .pg-ks .pg-ico { display: grid; place-items: center; }
  .pg-ks .pg-ico img { object-fit: cover; display: block; }

  /* Sticky CTA above the floating glass nav (1599:39624) */
  .pg-cta { display: none; position: fixed; z-index: 49; left: max(16px, calc((100vw - 390px) / 2 + 16px)); width: min(358px, calc(100vw - 32px)); bottom: calc(75px + var(--gf-home-h, 0px)); height: 41px;
    box-sizing: border-box; padding: 12px 16px; border: 0; border-radius: 8px; background: #299d6b; box-shadow: 0 7px 0 #2a805a;
    align-items: center; justify-content: center; gap: 6px; font: 700 14px/1.2 Roboto, sans-serif; letter-spacing: .25px; color: #fff; cursor: pointer; }
  .pg-cta i { position: relative; flex: none; width: 16px; height: 16px; }
  .pg-cta i img { position: absolute; left: -2px; top: 0; width: 20px; height: 21.332px; max-width: none; display: block; }
  body[data-ver="new"][data-page="progress"] .pg-cta { display: flex; }
  body[data-ver="new"]:not([data-bnav="g"])[data-page="progress"] .pg-cta { bottom: calc(76px + var(--gf-home-h, 0px)); }
  /* shrinks with the floating nav: spans the shrunk nav plus Kaira (about 276px, centred), a little slimmer, sits lower like the nav */
  body[data-ver="new"][data-bnav="g"]:not([data-pgc]) .pg-cta { transition: left .5s cubic-bezier(.32,.72,0,1), width .5s cubic-bezier(.32,.72,0,1), height .5s cubic-bezier(.32,.72,0,1), transform .5s cubic-bezier(.32,.72,0,1), font-size .5s cubic-bezier(.32,.72,0,1), box-shadow .5s cubic-bezier(.32,.72,0,1); }
  body[data-ver="new"][data-bnav="g"]:not([data-pgc]).navhide .pg-cta { left: calc(max(16px, calc((100vw - 390px) / 2 + 16px)) + 41px); width: calc(min(358px, 100vw - 32px) - 82px); height: 36px; font-size: 13px; box-shadow: 0 5px 0 #2a805a; transform: translateY(15px); }
  `;

  const icon = (src, wrap, inner, rot, pos) =>
    `<div class="pg-ico" style="${pos};width:${wrap}px;height:${wrap}px"><img src="${A}${src}" alt="" style="width:${inner}px;height:${inner}px${rot ? `;transform:rotate(${rot}deg)` : ''}"></div>`;
  const tile = (n, name, lock) => `<div class="pg-tile t${n}"><i class="pg-dot"></i><div class="pg-lock"><span><img src="${A}${lock}" alt=""></span></div><p>${name}</p></div>`;
  const goal = (n, ic, title, copy) => `<div class="pg-goal g${n}"><div class="pg-sd"><i></i></div>
      <div class="pg-gh"><span class="pg-gi"><img src="${A}${ic}" alt=""></span><h4>${title}</h4><p>${copy}</p><span class="pg-tag">With AI Insights</span></div></div>`;
  const deeper = 'Which focus on deeper changes that set you up for sustainable health improvements.';

  const html = `
  <nav class="pg-tabs" aria-label="Progress sections">
    <button class="pg-tab" aria-current="page"><span><span class="pg-clip"><span class="pg-pill"><img src="${A}trophy.svg" alt="">Achieve</span></span><span class="pg-ind"><img src="${A}tab-indicator.svg" alt=""></span></span></button>
    <button class="pg-tab"><span><span class="pg-clip">Vitals</span></span></button>
    <button class="pg-tab"><span><span class="pg-clip">Devices</span></span></button>
  </nav>
  <div class="pg-steps"><div class="pg-stepper">
    <img class="pg-line" src="${A}step-line.svg" alt="">
    <div class="pg-step s1"><i>1</i>Get your Metabolic Score</div>
    <div class="pg-step s2"><i>2</i>Unlock your free Kickstarter program</div>
  </div></div>
  <div class="pg-wave"></div>
  <div class="pg-body">
    <div class="pg-kaira">
      <img class="pg-pat" src="${A}kaira-pattern.png" alt="">
      <div class="pg-row"><img src="${A}kaira-hex.png" alt=""><p>Hi, I’m <b>Kaira</b>, your <b>AI health companion</b>. The first step in your metabolic journey is understanding where you stand. <b>Take your metabolic score now!</b></p></div>
    </div>
    <div class="pg-score"><div class="pg-sc">
      <div class="pg-ringbox">
        <div class="pg-main">
          <div class="pg-mesh"><img src="${A}score-mesh.png" alt=""></div>
          <p class="pg-ms"><span>Metabolic</span><span>Score?</span></p>
          <p class="pg-unlock">Unlock Your</p>
          <a class="pg-know" href="#">Know More</a>
        </div>
        <img class="pg-ring" src="${A}score-ring.gif" alt="">
      </div>
      <p class="pg-made">The score is made up of 4 elements:</p>
      <div class="pg-tiles">${tile(1, 'Biomarker Score', 'lock-biomarker.svg')}${tile(2, 'Wellness Score', 'lock-wellness.svg')}${tile(3, 'Habit Score', 'lock-habit.svg')}${tile(4, 'Profile Score', 'lock-profile.svg')}</div>
    </div></div>
    <section class="pg-goals">
      <h3 class="pg-h">Discover&nbsp; Your <em>Personalised Goals </em>and<em> AI powered insights</em></h3>
      <div class="pg-flip"><img src="${A}kaira-hex.png" alt=""><p>Based on your metabolic score, you’ll get <b>personalised goals and meaningful insights</b>. Here are the kinds of goals you’ll see next</p></div>
      <div class="pg-all">
        ${goal(1, 'goal-tasklist.svg', 'Short-Term Goals', 'Designed to show you quick, meaningful progress as you build momentum')}
        ${goal(2, 'goal-target.svg', 'Long-Term Goals', deeper)}
        ${goal(3, 'goal-brain.svg', 'Behavioural Goals', deeper)}
      </div>
    </section>
    <section class="pg-after">
      <h3 class="pg-h">What comes <em>after</em> your metabolic score?</h3>
      <div class="pg-ks">
        <img class="pg-ksbg" src="${A}ks-bg.svg" alt="">
        <i class="pg-ksfade"></i>
        <button class="pg-ksbtn"><span>View Details</span></button>
        <img class="pg-kst" src="${A}ks-title.png" alt="Metabolic Kickstarter">
        <p class="pg-kscopy">Your very own Metabolic Kickstarter, personalised just for you, and offered <b>completely free</b></p>
        ${icon('ks-icon1.png', 114.401, 80.894, -45, 'left:272px;top:233.999px')}
        ${icon('ks-icon2.png', 123.257, 94.386, -22.43, 'left:287.38px;top:154.743px')}
        ${icon('ks-icon3.png', 89, 89, 0, 'left:-29px;top:173px')}
        ${icon('ks-icon6.png', 91, 91, 0, 'left:85px;top:262.04px')}
        ${icon('ks-icon5.png', 140.047, 104.004, 27.21, 'left:-42px;top:221.003px')}
        ${icon('ks-icon4.png', 91.039, 72, -71.61, 'left:172.96px;top:262.001px')}
      </div>
    </section>
  </div>`;

  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));
  const more = document.getElementById('more');
  const sec = Object.assign(document.createElement('section'), { className: 'progpg', id: 'progress', innerHTML: html });
  sec.setAttribute('aria-label', 'Progress');
  (more ? more.after(sec) : document.body.appendChild(sec));
  const cta = Object.assign(document.createElement('button'), { className: 'pg-cta', innerHTML: `Get Your Metabolic Score<i><img src="${A}arrow-right.svg" alt=""></i>` });
  sec.after(cta);
  sec.querySelector('.pg-tabs').addEventListener('click', e => e.target.closest('.pg-tab') && e.preventDefault());
  sec.querySelector('.pg-know').addEventListener('click', e => e.preventDefault());

  // the Progress nav tab opens this page; ?page=progress opens it on load
  const tab = document.querySelector('.tabs .tab img[src*="tab-progress"]')?.closest('.tab');
  if (tab) {
    tab.dataset.page = 'progress';
    if (new URLSearchParams(location.search).get('page') === 'progress' && document.body.dataset.ver === 'new') { tab.click(); window.__tindPlace && window.__tindPlace(true); }
  }
})();
