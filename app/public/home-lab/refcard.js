/* Refer & Earn card looks (?refv=). Default is P (gift steps out); ?refv=a keeps the old wallet card in screen.html.
   Every look shares G's language: art sits on the white card (no panel), FlipCoins live in the subtext,
   and the go is the green round chevron top right (Home's nav-arrow). Dashed "Visual" boxes are blank art slots.
   Sample copy to confirm with product: 500 a friend (F), "their own coach and plan" (C), "gift" (G). */
(function () {
  const v = new URLSearchParams(location.search).get('refv') || 'p';   // P, the gift stepping out, is the default (15 Dec); ?refv=a is the old wallet card
  const card = document.querySelector('.ref');
  if (v === 'a' || !card) return;
  document.body.dataset.refv = v;
  const coin = '<img class="rc-coin" src="../home-new/a/flicoin-icon.png" alt="">';
  const go = '<img class="go" src="../home-new/a/nav-arrow.svg" alt="">';
  const ph = (t, c = '') => `<span class="rph ${c}"><i>Visual</i>${t}</span>`;
  const tx = (h, s) => `<span class="tx"><b>${h}</b><span>${s}</span></span>`;
  const L = {
    g: `<img class="rg-art" src="a/pic-gift.png" alt="">${tx('Gift a healthier start', 'Share GoodFlip with someone you love and earn up to 2,500 FlipCoins')}${go}`,
    c: `${tx('Invite a loved one, you both win', '')}<span class="rc-s"><span><small>You get</small><b>${coin}Up to 2,500 FlipCoins</b></span><i>+</i><span><small>They get</small><b>Their own coach and plan</b></span></span>${go}`,
    d: `<span class="rd-av"><img src="a/avatar.webp" alt=""><img src="a/avatar-gold.webp" alt=""><b>+</b></span>${tx('Get healthy together', 'Bring your family along and earn up to 2,500 FlipCoins')}${go}`,
    f: `${tx('Your first 500 FlipCoins is one invite away', 'Earn up to 2,500 FlipCoins as loved ones join')}<span class="rf-lad">${[1, 2, 3, 4, 5].map(n => `<span class="${n === 1 ? 'nx' : ''}"><i>${coin}</i><small>${n * 500}</small></span>`).join('')}</span>${go}`,
    h: `${ph('Milind with a family, peacock pattern behind', 'rh-art')}${tx('Better health is better shared', 'Invite family and earn up to 2,500 FlipCoins')}${go}`,
    k: `<span class="rk-env"><span class="flap"></span><span class="seal">${coin}</span></span>${tx('Send a little care', 'Invite a loved one and earn up to 2,500 FlipCoins')}${go}`
  };
  // M to Q: the Eat meal card, exactly (v7/r3/eat.html .meal, .mh, .minfo, .lab, .chips, .acts); scenes are Eat's, as samples
  const scene = n => ` style="--scene:url(../v7/icons/meals/bg/${n}.webp?v=2)"`;
  const pill = t => `<span class="minfo">${coin}<span>${t}</span></span>`;
  const mh = (n, s, extra = '') => `<span class="mh"><span class="t"><span class="n">${n}</span><span class="s">${s}</span>${extra}</span></span>`;
  const SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>';
  const LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>';
  const acts = `<span class="acts"><span class="achip">${SHARE}Share invite</span><span class="achip">${LINK}Copy link</span></span>`;
  const M = {
    m: [`bf`, `${mh('Good habits run in families', 'Invite your family and earn up to 2,500 FlipCoins', pill('How it works'))}<span class="mbi">${acts}</span>`],
    n: [`snack`, `${mh('Better with friends', 'Share GoodFlip with a friend and earn up to 2,500 FlipCoins')}${go}`],
    o: [`dinner`, `${mh('Bring your loved ones along', 'Earn up to 2,500 FlipCoins as they join')}<span class="mbi"><span class="lab">Who will you invite?</span><span class="chips"><span class="chip on">Family</span><span class="chip">Friends</span><span class="chip">Colleagues</span></span>${acts}</span>`],
    p: [``, `<img class="rq-gift" src="a/pic-gift.png" alt="">${mh('Gift a healthier start', 'Invite and earn up to 2,500 FlipCoins')}${go}`],
    q: [`lunch`, `<img class="rq-gift" src="a/pic-gift.png" alt="">${mh('Gift a healthier start', 'Share GoodFlip with someone you love and earn up to 2,500 FlipCoins')}${go}`]
  };
  if (M[v]) { L[v] = M[v][1]; card.classList.add('rmeal'); if (M[v][0]) { card.classList.add('scene'); card.setAttribute('style', scene(M[v][0]).slice(8, -1)); } }
  if (!L[v]) return;
  card.innerHTML = L[v];
  const st = document.createElement('style');
  st.textContent = `
  body[data-refv] .ref { height: auto; min-height: 84px; padding: 16px 48px 16px 16px; gap: 12px; background: #fff; }
  body[data-refv] .ref .tx { flex: 1; min-width: 0; display: block; }
  body[data-refv] .ref .tx > b { display: block; font: 700 15px/22px Roboto, sans-serif; color: #101828; white-space: normal; }
  body[data-refv] .ref .tx > span { display: block; margin-top: 2px; font: 400 13px/18px Roboto, sans-serif; color: #475467; white-space: normal; }
  body[data-refv] .ref .tx > span:empty { display: none; }
  body[data-refv] .ref .go { top: 14px; right: 14px; width: 24px; height: 24px; }
  .rc-coin { width: 18px; height: 18px; vertical-align: -3px; }
  .rph { display: grid; place-content: center; gap: 2px; padding: 8px; border: 1.5px dashed #A4BCFD; border-radius: 10px; background: repeating-linear-gradient(135deg, #F5F8FF 0 8px, #EEF4FF 8px 16px); font: 400 11px/14px Roboto, sans-serif; color: #6172F3; text-align: center; }
  .rph i { font: 600 10px/1 Roboto, sans-serif; font-style: normal; letter-spacing: .6px; text-transform: uppercase; }

  /* G. Gift: the pictogram stands on the card itself */
  body[data-refv="g"] .ref { padding-left: 12px; }
  .rg-art { flex: none; width: 64px; height: 64px; margin: 0 4px; }

  /* C. You both win: title, then the two sides */
  body[data-refv="c"] .ref { flex-direction: column; align-items: stretch; gap: 12px; padding-right: 16px; }
  body[data-refv="c"] .ref .tx { padding-right: 32px; }
  .rc-s { position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 16px; }
  .rc-s > span { padding: 10px 12px; border-radius: 12px; background: #F9FAFB; }
  .rc-s > span:first-child { background: #FFFAEB; }
  .rc-s small { display: block; font: 400 12px/16px Roboto, sans-serif; color: #667085; }
  .rc-s b { display: block; white-space: normal; margin-top: 4px; font: 600 13px/18px Roboto, sans-serif; color: #101828; } .rc-s b img { display: inline; margin-right: 4px; }
  .rc-s > i { position: absolute; left: 50%; top: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px; display: grid; place-items: center; border-radius: 50%; background: #299D6B; color: #fff; font: 700 13px/1 Roboto, sans-serif; font-style: normal; box-shadow: 0 0 0 3px #fff; }

  /* D. Faces: two of you and an open seat */
  .rd-av { flex: none; display: flex; }
  .rd-av img, .rd-av b { width: 40px; height: 40px; border-radius: 50%; border: 2px solid #fff; object-fit: cover; } .rd-av > * + * { margin-left: -12px; }
  .rd-av b { display: grid; place-items: center; background: #ECFDF3; border: 1.5px dashed #6CE9A6; color: #299D6B; font: 500 18px/1 Roboto, sans-serif; }

  /* F. Milestone ladder */
  body[data-refv="f"] .ref { flex-direction: column; align-items: stretch; gap: 14px; padding-right: 16px; }
  body[data-refv="f"] .ref .tx { padding-right: 32px; }
  .rf-lad { position: relative; display: flex; justify-content: space-between; padding: 0 4px; }
  .rf-lad::before { content: ''; position: absolute; left: 22px; right: 22px; top: 13px; height: 2px; background: repeating-linear-gradient(90deg, #D0D5DD 0 6px, transparent 6px 10px); }
  .rf-lad > span { position: relative; display: grid; justify-items: center; gap: 4px; }
  .rf-lad i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #F2F4F7; box-shadow: 0 0 0 3px #fff; } .rf-lad i img { width: 16px; height: 16px; opacity: .45; filter: grayscale(1); }
  .rf-lad small { font: 500 11px/14px Roboto, sans-serif; color: #667085; }
  .rf-lad .nx i { background: #FEF0C7; box-shadow: 0 0 0 3px #fff, 0 0 0 4.5px #FEDF89; } .rf-lad .nx img { opacity: 1; filter: none; } .rf-lad .nx small { color: #B54708; font-weight: 700; }

  /* H. Story card, art slot on top */
  body[data-refv="h"] .ref { flex-direction: column; align-items: stretch; padding: 8px 8px 16px; gap: 14px; }
  body[data-refv="h"] .ref .tx { padding: 0 48px 0 8px; } body[data-refv="h"] .ref .go { top: auto; bottom: 22px; }
  .rh-art { height: 132px; }

  /* K. Envelope sealed with a coin */
  .rk-env { position: relative; flex: none; width: 60px; height: 42px; margin: 0 4px; border-radius: 6px; background: #FEF0C7; box-shadow: inset 0 0 0 1.5px #FEC84B; overflow: hidden; transform: rotate(-6deg); }
  .rk-env .flap { position: absolute; left: 0; right: 0; top: 0; height: 26px; background: #FEDF89; clip-path: polygon(0 0, 100% 0, 50% 100%); }
  .rk-env .seal { position: absolute; left: 50%; top: 14px; width: 22px; height: 22px; margin-left: -11px; display: grid; place-items: center; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(16,24,40,.2); } .rk-env .seal img { width: 16px; height: 16px; }

  /* M to Q. The Eat meal card, values copied from v7/r3/eat.html (variables resolved) */
  body[data-refv] .ref.rmeal { display: block; height: auto; min-height: 0; padding: 0; border-radius: 24px; border: 1px solid transparent; box-shadow: 2px 2px 0 #E4E7EC; overflow: visible;
    background: linear-gradient(180deg, #F5F8FF 0%, #fff 29%, #fff 100%) padding-box, conic-gradient(from 0deg, #444CE7 0deg, #E4E7EC 43deg, #E4E7EC 317deg, #444CE7 360deg) border-box; }
  body[data-refv] .ref.rmeal:active { box-shadow: 0 0 0 #E4E7EC; }
  .ref.rmeal.scene { isolation: isolate; }
  .ref.rmeal.scene::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 100%; max-height: 132px; z-index: -1; border-radius: inherit; opacity: .55;
    background: var(--scene) right top / auto 100% no-repeat;
    -webkit-mask: linear-gradient(90deg, transparent 18%, #000 62%), linear-gradient(180deg, #000 45%, transparent); -webkit-mask-composite: source-in; mask-composite: intersect; }
  .rmeal .mh { display: flex; align-items: flex-start; gap: 8px; padding: 16px; }
  .rmeal .mh .t { flex: 1; min-width: 0; display: block; }
  .rmeal .mh .n { display: block; font: 600 16px/22px Roboto, sans-serif; color: #101828; white-space: normal; }
  .rmeal .mh .s { display: block; margin-top: 2px; font: 400 12px/18px Roboto, sans-serif; color: #667085; white-space: normal; max-width: 230px; }
  .rmeal .minfo { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 4px; margin-top: 6px; height: 24px; padding: 0 10px 0 6px; border-radius: 9999px;
    border: 1px solid rgb(255 255 255 / .9); background: linear-gradient(180deg, rgb(255 255 255 / .85), rgb(255 255 255 / .35)); -webkit-backdrop-filter: blur(10px) saturate(1.6); backdrop-filter: blur(10px) saturate(1.6);
    box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 rgb(152 162 179 / .25), 0 2px 8px rgb(16 24 40 / .08); font: 500 12px/1 Roboto, sans-serif; letter-spacing: .25px; color: #1D2939; overflow: hidden; }
  .rmeal .minfo .rc-coin { width: 14px; height: 14px; vertical-align: 0; }
  .rmeal .minfo::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background: linear-gradient(105deg, transparent 35%, rgb(255 255 255 / .95) 50%, transparent 65%); background-size: 250% 100%; background-position: 150% 0; animation: rmShine 4.5s cubic-bezier(.4, 0, .2, 1) 1s infinite; }
  @keyframes rmShine { 0% { background-position: 150% 0; } 35%, 100% { background-position: -50% 0; } }
  @media (prefers-reduced-motion: reduce) { .rmeal .minfo::before { animation: none; } }
  .rmeal .mbi { display: block; margin: 0 16px; padding: 12px 0 16px; border-top: 1px solid rgb(234 236 240 / .35); }
  .rmeal:not(.scene) .mbi { border-top-color: #F2F4F7; }
  .rmeal .lab { display: block; margin: 0 0 8px; font: 600 12px/16px Roboto, sans-serif; letter-spacing: .7px; text-transform: uppercase; color: #667085; }
  .rmeal .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
  .rmeal .chip { display: inline-flex; align-items: center; height: 32px; padding: 0 14px; border-radius: 9999px; border: 1px solid #E4E7EC; background: #fff; font: 600 14px/18px Roboto, sans-serif; color: #344054; }
  .rmeal .chip.on { border-color: #299D6B; box-shadow: 0 0 0 1px #299D6B; color: #299D6B; }
  .rmeal .acts { display: flex; border: 1px solid #E4E7EC; border-radius: 12px; background: #fff; overflow: hidden; }
  .rmeal .achip { flex: 1; min-width: 0; display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 48px; padding: 0 12px; background: #fff; color: #2A805A; font: 600 14px/1 Roboto, sans-serif; white-space: nowrap; }
  .rmeal .achip + .achip { border-left: 1px solid #E4E7EC; } .rmeal .achip svg { width: 19px; height: 19px; flex-shrink: 0; }
  body[data-refv] .ref.rmeal .go { top: 16px; right: 16px; }
  body[data-refv="n"] .rmeal .mh { padding-right: 48px; }
  /* P, Q: the gift steps out of the card's top edge (round 2, "gift breaks the frame") */
  body[data-refv="p"] [data-sec="refer"] .sec-t + .ref, body[data-refv="q"] [data-sec="refer"] .sec-t + .ref { margin-top: 22px; }
  body[data-refv="p"] .rmeal .mh, body[data-refv="q"] .rmeal .mh { padding: 16px 16px 16px 104px; }
  .rq-gift { position: absolute; left: 16px; top: -10px; width: 76px; height: 76px; filter: drop-shadow(0 3px 4px rgb(16 24 40 / .07)); }   /* a soft contact shadow only */
  body[data-refv="p"] .rmeal .mh .n, body[data-refv="q"] .rmeal .mh .n { padding-right: 32px; }
  body[data-refv="p"] .rmeal .mh .s { max-width: none; white-space: nowrap; } body[data-refv="q"] .rmeal .mh .s { max-width: none; }
  `;
  document.head.append(st);
})();
