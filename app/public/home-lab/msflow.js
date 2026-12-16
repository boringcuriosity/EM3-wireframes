/* Metabolic Score journey for the onboarding lab, drawn as the live app shows it (screenshots, 9 Dec):
   Your Profile (5 questions, the focus question dropped 15 Dec) → Profile result → Your Wellness (5 questions) → Wellness result.
   Full screen over Home, only a Back header. openMS(done): done() runs on "Proceed to Habit Score" (habit screens not built yet). */
(function () {
  const A = 'a/onb/ms/', ORB = 'a/onb/orb/';
  const st = document.createElement('style');
  st.textContent = `
  .zms { position: fixed; inset: 0; z-index: 2147482500; max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; padding-top: 54px; font-family: Roboto, sans-serif; color: #101828;
    transform: translateX(100%); transition: transform .34s cubic-bezier(.2,.8,.2,1); } .zms.zon { transform: none; }
  .zms .zhb { flex: none; display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 16px; background: #fff; font-size: 20px; } .zms .zhb button { border: 0; background: none; padding: 2px; display: grid; cursor: pointer; } .zms .zhb svg { width: 28px; height: 28px; }
  .zms .zhb .zor { margin-left: auto; width: 26px; height: 26px; } .zms .zhb.zln { border-bottom: 1px solid #EAECF0; }
  .zms .zpb { flex: none; height: 4px; margin: 0 16px 10px; border-radius: 2px; background: #E4E7EC; } .zms .zpb i { display: block; height: 100%; border-radius: 2px; background: #2E9E6F; transition: width .4s cubic-bezier(.2,.8,.2,1); }
  .zms .zbd { flex: 1; overflow-y: auto; } .zms .zbd.zpr { background: #EEF4FF; } .zms .zbd.zwl { background: #EEFFFF; }
  .zms .zft { flex: none; padding: 10px 16px 28px; background: #fff; }
  .zms .zgb { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 48px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 6px 0 #2A805A; color: #fff; font: 600 17px Roboto, sans-serif; cursor: pointer; } .zms .zgb svg { width: 22px; height: 22px; }
  /* focus */
  .zms .zhdr { position: relative; height: 112px; background: linear-gradient(180deg, #F8F9FC, #fff); } .zms .zhdr img.zl, .zms .zhdr img.zr { position: absolute; top: 28px; width: 42%; height: 26px; object-fit: contain; } .zms .zhdr img.zl { left: 0; object-position: left; } .zms .zhdr img.zr { right: 0; object-position: right; }
  .zms .zhdr .zkx { position: absolute; left: 50%; top: 22px; width: 38px; transform: translateX(-50%); filter: drop-shadow(0 0 12px rgba(68,76,231,.25)); }
  .zms .zft1 { margin: 0 16px; text-align: center; font: 700 22px/30px Roboto, sans-serif; } .zms .zft1 + p { margin: 6px 12px 0; text-align: center; font: 400 14px/20px Roboto, sans-serif; color: #101828; }
  .zms .zarc { height: 40px; margin-top: 18px; background: radial-gradient(60% 100% at 50% 100%, #fff 98%, transparent 100%), linear-gradient(#F7F8FA, #F7F8FA); }
  .zms .zfo { display: grid; gap: 14px; padding: 8px 16px 0; }
  .zms .zfo button { display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 10px 14px; border: 1px solid #E0E4FC; border-radius: 14px; background: #EEF4FF; box-shadow: 0 3px 0 #444CE7; text-align: left; font: 400 16px/22px Roboto, sans-serif; color: #2D31A6; cursor: pointer; }
  .zms .zfo img { width: 44px; height: 44px; flex: none; } .zms .zfo span { flex: 1; } .zms .zfo i { flex: none; width: 22px; height: 22px; border-radius: 50%; background: #444CE7; display: grid; place-items: center; } .zms .zfo i svg { width: 14px; height: 14px; }
  .zms .zfnote { margin: 22px 16px 24px; padding-top: 12px; border-top: 1px solid #F2F4F7; text-align: center; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  /* questions */
  .zms .zqs { display: grid; gap: 14px; padding: 16px 16px 24px; }
  .zms .zdn { margin: 0 12px; padding: 14px 16px; border-radius: 14px; background: #fff; box-shadow: 0 1px 3px rgba(16,24,40,.06); } .zms .zdn p { margin: 0; font: 400 14px/20px Roboto, sans-serif; } .zms .zdn b { display: inline-block; margin-top: 6px; font: 600 16px Roboto, sans-serif; color: #475467; }
  .zms .zdn button { margin-left: 12px; border: 0; background: none; padding: 0; font: 600 14px Roboto, sans-serif; color: #299D6B; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; } .zms .zdn button svg { width: 16px; height: 16px; }
  .zms .zqc { position: relative; overflow: hidden; padding: 20px 18px 22px; border-radius: 18px; background: #fff; box-shadow: 0 2px 6px rgba(16,24,40,.06); }
  .zms .zqc::after { content: ''; position: absolute; right: 0; bottom: 0; width: 56px; height: 52px; background: url(${A}question_card_img.svg) no-repeat right bottom / contain; opacity: .7; pointer-events: none; }
  .zms .zqh { display: flex; gap: 14px; align-items: flex-start; font: 700 18px/25px Roboto, sans-serif; } .zms .zqh img { width: 24px; flex: none; margin-top: 1px; }
  .zms .zin { display: flex; align-items: center; gap: 10px; width: 100%; height: 46px; margin-top: 14px; padding: 0 14px; border: 1px solid #D0D5DD; border-radius: 10px; font: 400 16px Roboto, sans-serif; color: #101828; background: #fff; box-sizing: border-box; outline: 0; } .zms .zin:focus-within, .zms input.zin:focus { border-color: #444CE7; }
  .zms .zin input { flex: 1; min-width: 0; border: 0; outline: 0; font: inherit; background: none; }
  .zms .zsb { display: block; width: 46%; height: 42px; margin: 16px auto 0; border: 0; border-radius: 10px; background: #299D6B; box-shadow: 0 5px 0 #2A805A; color: #fff; font: 600 15px Roboto, sans-serif; cursor: pointer; }
  .zms .ztg { display: flex; width: max-content; margin: 12px auto 0; padding: 3px; border-radius: 99px; background: #F2F4F7; box-shadow: inset 0 0 0 1px #D0D5DD; } .zms .ztg button { padding: 5px 22px; border: 0; border-radius: 99px; background: none; font: 500 15px Roboto, sans-serif; color: #475467; cursor: pointer; } .zms .ztg button.zon { background: #fff; color: #299D6B; box-shadow: 0 1px 2px rgba(16,24,40,.1); }
  .zms .ztwo { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; padding-top: 14px; border-top: 1px dashed #D0D5DD; } .zms .ztwo label { font: 400 14px Roboto, sans-serif; color: #344054; } .zms .ztwo .zin { margin-top: 6px; }
  .zms .zch { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; } .zms .zch button { display: inline-flex; align-items: center; gap: 10px; height: 38px; padding: 0 16px 0 12px; border: 1px solid #EAECF0; border-radius: 99px; background: #fff; font: 400 15px Roboto, sans-serif; color: #344054; cursor: pointer; }
  .zms .zch button::before { content: ''; width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid #344054; box-sizing: border-box; }
  /* result */
  .zms .zrt { margin: 14px 16px 0; font: 600 28px/36px "Playfair Display", serif; }
  .zms .zorbs { position: relative; width: 358px; height: 330px; margin: 8px auto 0; background: url(${A}score_bg.webp) center / 100% 100% no-repeat; }
  .zms .zob { position: absolute; display: grid; place-items: center; align-content: center; text-align: center; border-radius: 50%; } .zms .zob img.zbg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .zms .zob > *:not(.zbg) { position: relative; } .zms .zob b { font: 700 42px/1 "Playfair Display", serif; font-variant-numeric: lining-nums; color: #1D2468; } .zms .zob.zsm b { font-size: 24px; }
  .zms .zob span { margin-top: 4px; font: 400 14px/17px Roboto, sans-serif; color: #1D2468; opacity: .8; } .zms .zob.zsm span { font-size: 12px; line-height: 14px; } .zms .zob svg { width: 16px; height: 16px; }
  .zms .zhw { text-align: center; font: 400 15px/22px Roboto, sans-serif; color: #344054; } .zms .zhw a { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; color: #299D6B; text-decoration: none; } .zms .zhw svg { width: 18px; height: 18px; }
  .zms .zka { margin: 22px 16px 20px; padding: 18px; border-radius: 18px; background: #EEF4FF; } .zms .zka h5 { display: flex; align-items: center; gap: 12px; margin: 0; font: 600 20px Roboto, sans-serif; } .zms .zka h5 img { width: 26px; }
  .zms .zka p { margin: 10px 0 12px; font: 400 15px/22px Roboto, sans-serif; color: #344054; } .zms .zka a { display: inline-flex; align-items: center; gap: 6px; font: 600 16px Roboto, sans-serif; color: #299D6B; text-decoration: none; } .zms .zka a svg { width: 18px; height: 18px; }`;
  document.head.append(st);

  const ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
  const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="#344054" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m6-6-6 6 6 6"/></svg>';
  const PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M15 4.5 19.5 9 8 20.5H3.5V16z"/></svg>';
  const LOCK = '<svg viewBox="0 0 24 24" fill="#1D2468" opacity=".8"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>';
  const KX = `<img src="${A}kaira.svg" alt="">`;
  const F3 = ['Never/Sometimes', 'Often', 'All the time'];
  const PART = {
    pr: { title: 'Your Profile', orb: 'profile', qs: [
      { q: 'What is your name?', t: 'text', v: 'Md Shaheer' }, { q: 'What is your age?', t: 'date', v: '1996-12-07' },
      { q: 'What is your height?(cm)', t: 'height' }, { q: 'What is your weight?(kg)', t: 'text', v: '70' },
      { q: 'Do you have a family history of Obesity?', t: 'chips', o: ['Yes', 'No'] }] },
    wl: { title: 'Your Wellness', orb: 'wellness', qs: [
      { q: 'Do you feel gut issues like frequent constipation / indigestion / bloating / Acidity & Gas or abdominal Discomfort?', t: 'chips', o: F3 },
      { q: 'How often do you feel unusually tired?', t: 'chips', o: F3 },
      { q: 'Do you consistently follow mindful eating practices (a way of eating that involves being aware of your senses, feelings, and thoughts while eating)?', t: 'chips', o: F3 },
      { q: 'Do you feel stressed or find it difficult to manage stress effectively in your daily life?', t: 'chips', o: F3 },
      { q: 'Do you follow a balanced nutritional diet - protein-rich food like legumes, paneer, chicken or complex carbs like millets, brown rice, quinoa?', t: 'chips', o: ['Never/Rarely', 'Sometimes', 'Often'] }] } };
  const RES = {
    pr: { t: "Kudos! You're making great progress.", big: 'profile', s: { profile: 85 }, k: 'Your score indicates a low risk of Obesity, suggesting a strong potential for diabetes remission with appropriate dietary and lifestyle modifications.', next: 'Proceed to Wellness Score' },
    wl: { t: "Awesome! You're almost there", big: 'wellness', s: { profile: 85, wellness: 78 }, k: 'Your wellness score indicates a high risk for obesity. Multiple lifestyle factors, such as poor diet, low physical activity, inadequate sleep, or high stress, may be contributing to weight gain and metabolic issues. Immediate intervention with a structured health plan is recommended to prevent obesity-related complications.', next: 'Proceed to Habit Score' } };
  const ORBS = [['profile', 'Profile Score', 'colour_indigo'], ['wellness', 'Wellness Score', 'colour_teal'], ['habit', 'Habit Score', 'colour_gold'], ['diagnostic', 'Diagnostic Score', 'colour_green']];
  const LAYOUT = {   // left, top, size in px inside the 358px-wide orb area; the part just scored is the big one
    pr: { profile: [42, 24, 172], wellness: [228, 52, 100], habit: [70, 214, 100], diagnostic: [228, 214, 100] },
    wl: { profile: [70, 52, 100], wellness: [176, 18, 172], habit: [70, 214, 100], diagnostic: [228, 214, 100] } };

  window.openMS = done => {
    const el = document.createElement('div'); el.className = 'zms'; document.body.append(el);
    const S = ['pr', 'r:pr', 'wl', 'r:wl'];   // screens in order; the focus question is not asked here (15 Dec), focus() kept for later
    let at = 0; const ans = { pr: [], wl: [] }, cur = { pr: 0, wl: 0 }; let unit = 'ft';
    const head = (t, orb, n) => `<div class="zhb"><button data-back aria-label="Back">${BACK}</button>${t}${orb ? `<img class="zor" src="${ORB}${orb}.svg" alt="">` : ''}</div>` + (n != null ? `<div class="zpb"><i style="width:${n * 100}%"></i></div>` : '');
    const focus = () => `<div class="zhb zln"><button data-back aria-label="Back">${BACK}</button>Back</div><div class="zbd">
      <div class="zhdr"><img class="zl" src="${A}kaira-header-left.webp" alt=""><img class="zr" src="${A}kaira-header-right.webp" alt=""><img class="zkx" src="${A}kaira.svg" alt=""></div>
      <h2 class="zft1">What should we focus on first for your metabolic score?</h2><p>Don't worry if more than one applies. Just pick the one that best describes you today</p>
      <div class="zarc"></div><div class="zfo">${[['weight', 'I find it hard to manage my weight'], ['sugar', 'I notice sugar spikes or energy crashes'], ['liver', 'I feel bloated or heavy after meals'], ['pcos', "I've seen changes in my periods cycle, skin, or hair"], ['none', 'None of these, just continue to my score']]
        .map(([k, t]) => `<button data-go><img src="${A}f-${k}.webp" alt=""><span>${t}</span><i><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg></i></button>`).join('')}</div>
      <p class="zfnote">Your overall Metabolic score won't be limited by this choice</p></div>`;
    const input = q => q.t === 'chips' ? `<div class="zch">${q.o.map(o => `<button data-ch="${o}">${o}</button>`).join('')}</div>`
      : q.t === 'height' ? `<div class="ztg"><button data-u="ft" class="${unit === 'ft' ? 'zon' : ''}">Feet</button><button data-u="cm" class="${unit === 'cm' ? 'zon' : ''}">Cm</button></div>`
        + (unit === 'ft' ? `<div class="ztwo"><label>Feet (ft)<input class="zin" data-f value="5" inputmode="numeric"></label><label>Inches (In)<input class="zin" data-i value="7" inputmode="numeric"></label></div>` : `<input class="zin" data-c value="170" inputmode="numeric">`) + `<button class="zsb" data-sb>Submit</button>`
      : q.t === 'date' ? `<label class="zin"><svg width="20" height="20" viewBox="0 0 24 24" fill="#667085"><path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zm-2 8v10h14V10zm2 2h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-8 4h2v2H7zm4 0h2v2h-2z"/></svg><input type="date" data-v value="${q.v}"></label><button class="zsb" data-sb>Submit</button>`
      : `<input class="zin" data-v value="${q.v}"><button class="zsb" data-sb>Submit</button>`;
    const quiz = p => { const P = PART[p], n = P.qs.length, a = ans[p], all = a.filter(x => x != null).length === n;
      return head(P.title, P.orb, a.filter(x => x != null).length / n) + `<div class="zbd z${p}"><div class="zqs">
        ${P.qs.map((q, i) => a[i] != null && i !== cur[p] ? `<div class="zdn"><p>${q.q}</p><b>${a[i]}</b><button data-ed="${i}">Edit ${PEN}</button></div>` : '').join('')}
        ${!all || cur[p] < n ? `<div class="zqc"><div class="zqh">${KX}<span>${P.qs[cur[p]].q}</span></div>${input(P.qs[cur[p]])}</div>` : ''}</div></div>`
        + (all && cur[p] >= n ? `<div class="zft"><button class="zgb" data-go>Proceed ${ARR}</button></div>` : ''); };
    const result = p => { const R = RES[p];
      const orbs = ORBS.map(([id, lab, col]) => { const big = id === R.big, [l, t, z] = LAYOUT[p][id], v = R.s[id];
        return `<div class="zob ${big ? '' : 'zsm'}" style="left:${l}px;top:${t}px;width:${z}px;height:${z}px"><img class="zbg" src="${A}${col}.svg" alt="">${v != null ? `<b>${v}</b>` : LOCK}<span>${big ? lab : lab.replace(' ', '<br>')}</span></div>`; }).join('');
      return `<div class="zhb"><button data-back aria-label="Back">${BACK}</button></div><div class="zbd"><h2 class="zrt">${R.t}</h2><div class="zorbs">${orbs}</div>
        <p class="zhw">Want to know more about your score?<br><a href="#" data-no>How It Works? ${ARR}</a></p>
        <div class="zka"><h5>${KX}Kaira's Analysis</h5><p>${R.k}</p><a href="#" data-no>Know More ${ARR}</a></div></div>
        <div class="zft"><button class="zgb" data-go>${R.next} ${ARR}</button></div>`; };
    const draw = () => { const s = S[at]; el.innerHTML = s === 'focus' ? focus() : s.startsWith('r:') ? result(s.slice(2)) : quiz(s); };
    const close = () => { el.classList.remove('zon'); setTimeout(() => el.remove(), 360); };
    const answer = v => { const p = S[at], P = PART[p]; ans[p][cur[p]] = v; let nx = cur[p] + 1; while (nx < P.qs.length && ans[p][nx] != null) nx++; cur[p] = nx; draw(); el.querySelector('.zbd').scrollTop = 1e5; };
    el.addEventListener('click', e => {
      const t = e.target;
      if (t.closest('[data-no]')) return e.preventDefault();
      if (t.closest('[data-back]')) { if (at === 0) { close(); return setTimeout(done, 380); } at--; return draw(); }   // going in and coming back marks it done, as the diagnostic test does (16 Dec)
      if (t.closest('[data-go]')) { if (at === S.length - 1) { close(); return setTimeout(done, 380); } at++; return draw(); }
      const ed = t.closest('[data-ed]'); if (ed) { cur[S[at]] = +ed.dataset.ed; return draw(); }
      const u = t.closest('[data-u]'); if (u) { unit = u.dataset.u; return draw(); }
      const ch = t.closest('[data-ch]'); if (ch) return answer(ch.dataset.ch);
      if (t.closest('[data-sb]')) { const q = el.querySelector('.zqc'), v = q.querySelector('[data-v]');
        return answer(v ? v.value || '-' : unit === 'ft' ? `${q.querySelector('[data-f]').value} Ft ${q.querySelector('[data-i]').value} In` : `${q.querySelector('[data-c]').value} Cm`); }
    });
    draw(); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('zon')));
  };
})();
