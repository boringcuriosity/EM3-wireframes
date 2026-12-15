/* Onboarding layer on the Program tab (new Home only). Off unless ?onb= is set, so Home stays exactly as it is.
   The steps, sheets and toast are the onboarding prototype AS IT IS (Tatvacare-design-team/goodflip-onboarding-prototype, 9 Dec):
   its own rendered markup per state and its own stylesheet (a/onb/proto.json), shown in an isolated layer so neither side's CSS
   leaks. Changes on top, as asked: Home's tabs and bottom nav stay; the plan card, Back/language bar, app step and Kaira bar are
   hidden; the Figma Program Overview header (5419:6271) sits above. Counts read of 3.
   ?onb= welcome | s0 | lab | ms | sample | report | docb | done   ?obp= diabetes | pcos
   ponytail: states are the prototype's captured screens, advanced along the recommended path; refine each one later. */
(() => {
  const q = new URLSearchParams(location.search), SC = q.get('onb');
  if (!SC || q.get('ver') === 'old') return;
  const B = document.body; B.dataset.onb = '1';
  const TITLE = { lab: 'Lab test booked', ms: 'Metabolic Score completed', doc: 'Consultation booked', coach: 'Coach consultation booked' };
  // each step's state on its own (panel: ?ol= ?ocs= ?om= ?od=); old ?onb= moments still set them
  const DEF = { lab: ['booked', 'none', 'none'], ms: ['booked', 'done', 'none'], sample: ['sample', 'done', 'none'], report: ['report', 'done', 'none'], docb: ['report', 'done', 'booked'], done: ['report', 'done', 'done'] }[SC] || ['none', 'none', 'none'];
  const ST = { lab: q.get('ol') || DEF[0], ms: q.get('om') || DEF[1], doc: q.get('od') || DEF[2] };   // lab: none|booked|sample|report  ms: none|done  doc: none|booked|done
  const SRC = { 2: { none: 'sx2', booked: 'booked', sample: 'smp', report: 'rweb' }, 3: { none: 'sx2', done: 'scored' }, 5: { none: 'sx2', booked: 'dweb', done: 'dc80' } };
  // step 2, the habit coach call (?ocs=): todo | booked (assessment done) | skip (booked, assessment skipped) | live (call time) | done
  let CS = q.get('ocs') || (SC === 'done' ? 'done' : SC === 'docb' ? 'booked' : 'todo');   // off hides the step
  const N = () => CS === 'off' ? 3 : 4;
  let CB = { coach: 'Himval Pandya', day: ['Thu', 10], slot: '10:30 AM' };
  const PROG = q.get('obp') === 'pcos'
    ? { icon: 'a/onb/pcos-ribbon.png', name: 'PCOS Management', color: '#F178B6', plan: 'GoodFlip Lite 6+1 Months - PCOS Management', dates: '9 Dec - 9 Jul' }
    : { logo: '../home-new/a/program-diabetes.png', name: 'Diabetes Management', plan: 'GoodFlip Lite 3 Months - Diabetes Care', dates: '9 Dec - 9 Mar' };

  const css = `
  body[data-onb][data-tab="prog"] main > :not([data-sec="onb"]) { display: none !important; }   /* while onboarding, the Program tab is only the steps */
  /* refined sheets, GoodFlip language: title top left, circle X top right, no handle, max 90%; one sheet at a time is rebuilt here (lab test first) */
  .gsc { position: fixed; inset: 0; z-index: 2147481000; background: rgba(16,24,40,.45); opacity: 0; pointer-events: none; transition: opacity .3s; }
  .gsc.on { opacity: 1; pointer-events: auto; }
  .gsh { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147481001; max-width: 390px; margin: 0 auto; max-height: 90%; overflow-y: auto; padding: 24px 16px 30px; border-radius: 24px 24px 0 0;
    background: #fff; transform: translateY(105%); transition: transform .4s cubic-bezier(.2,.8,.2,1); font-family: Roboto, sans-serif; color: #101828; }
  .gsh.on { transform: none; }
  .gsh .x { position: absolute; z-index: 3; right: 16px; top: 20px; width: 28px; height: 28px; border: 0; border-radius: 50%; background: #98A2B3; display: grid; place-items: center; cursor: pointer; } .gsh .x svg { width: 14px; height: 14px; }
  .gsh .hd { display: flex; gap: 12px; padding-right: 40px; } .gsh .hd img { width: 44px; height: 44px; flex-shrink: 0; object-fit: contain; }
  .gsh h3 { margin: 2px 0 0; font: 700 18px/24px Roboto, sans-serif; } .gsh .hd p { margin: 4px 0 0; font: 400 15px/22px Roboto, sans-serif; color: #475467; }
  .gsh .tr { margin-top: 20px; padding: 14px; border-radius: 12px; background: #FFFAEB; box-shadow: inset 0 0 0 1px #FEF0C7; }
  .gsh .tr .lk { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; } .gsh .tr .lk img { width: 32px; height: 32px; padding: 4px; border-radius: 8px; background: #fff; object-fit: contain; box-shadow: 0 1px 2px rgba(16,24,40,.08); } .gsh .tr .lk span { font-size: 13px; color: #98A2B3; }
  .gsh .tr p { margin: 0; font: 400 14px/21px Roboto, sans-serif; color: #344054; } .gsh .tr b { font-weight: 600; color: #101828; }
  .gsh .cap { margin: 20px 0 10px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .gsh .labs { display: flex; align-items: center; justify-content: space-around; gap: 16px; padding: 14px 12px 6px; } .gsh .labs img { height: 22px; width: auto; max-width: 26%; object-fit: contain; }
  /* Why it matters: no box, a small gold spark and two lines */
  .gsh .why { display: flex; gap: 12px; align-items: flex-start; margin-top: 20px; padding: 12px 14px; border-radius: 12px; background: #F2F4F7; }
  .gsh .why .sk { width: 32px; height: 32px; flex-shrink: 0; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(181,71,8,.12); display: grid; place-items: center; } .gsh .why .sk svg { width: 18px; height: 18px; }
  .gsh .why b { display: block; font: 600 14px/20px Roboto, sans-serif; color: #101828; } .gsh .why span { display: block; margin-top: 2px; font: 400 14px/20px Roboto, sans-serif; color: #344054; }
  .gsh h4 { margin: 24px 0 12px; font: 600 15px/20px Roboto, sans-serif; color: #101828; }
  .gsh .parts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .gsh .parts div { padding: 12px; border-radius: 12px; background: #fff; border: 1px solid #EAECF0; }
  .gsh .parts b { display: flex; align-items: center; gap: 8px; font: 600 14px/20px Roboto, sans-serif; color: #101828; } .gsh .parts b img { width: 14px; height: 14px; flex-shrink: 0; }   /* the score part orbs (exported 9 Dec) */
  .gsh .parts span { display: block; margin-top: 4px; padding-left: 22px; font: 400 13px/18px Roboto, sans-serif; color: #667085; }
  /* Welcome sheet: the program card from the Program tab header, a soft green glow, a gentle rise-in */
  .gsh.wl { text-align: center; padding-top: 28px; background: radial-gradient(120% 60% at 50% 0%, #E6FAF1 0%, #F3FCF8 45%, #fff 75%); }
  .gsh.wl .bdg { position: relative; width: 72px; height: 72px; margin: 0 auto; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 0 0 8px rgba(41,157,107,.06); animation: wlIn .6s cubic-bezier(.2,.8,.2,1) both; }
  .gsh.wl .bdg img { width: 48px; height: 48px; object-fit: contain; }
  .gsh.wl .bdg i { position: absolute; width: 7px; height: 7px; border-radius: 50%; animation: wlIn .8s .15s cubic-bezier(.2,.8,.2,1) both; }
  .gsh.wl .hi { margin-top: 22px; font: 500 16px/22px Roboto, sans-serif; color: #299D6B; }
  .gsh.wl h2 { margin: 6px 0 0; font: 600 26px/32px "Playfair Display", serif; color: #101828; letter-spacing: -.2px; }
  .gsh.wl .wpc { position: relative; overflow: hidden; margin-top: 20px; padding: 16px 18px; border-radius: 18px; text-align: left; border: 1.5px solid transparent;
    background: linear-gradient(180deg, #fff 0%, #FAFBFD 100%) padding-box, linear-gradient(135deg, #fff 0%, #C9EBD9 38%, #E4E7EC 62%, #D6DDFB 100%) border-box; }
  .gsh.wl .wpc::after { content: ''; position: absolute; right: 0; top: 0; width: 160px; height: 100%; background: #D6DDFB; opacity: .3; pointer-events: none;
    -webkit-mask: url(a/onb/peacock-card.svg) right -95px top -95px / 190px 190px no-repeat; mask: url(a/onb/peacock-card.svg) right -95px top -95px / 190px 190px no-repeat; }
  .gsh.wl .wpc > * { position: relative; z-index: 1; }
  .gsh.wl .wpc .tp { display: flex; align-items: center; justify-content: space-between; gap: 8px; } .gsh.wl .wpc .tp > img { height: 20px; width: auto; }
  .gsh.wl .wpc .tp .on { display: inline-flex; align-items: center; gap: 6px; font: 500 13px/18px Roboto, sans-serif; color: #2A805A; } .gsh.wl .wpc .tp .on::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #2E9A6A; }
  .gsh.wl .wpc .tp .nmx { display: inline-flex; align-items: center; gap: 6px; font: 600 15px/20px Roboto, sans-serif; } .gsh.wl .wpc .tp .nmx img { height: 20px; }
  .gsh.wl .wpc b { display: block; margin-top: 12px; font: 600 16px/22px Roboto, sans-serif; color: #101828; }
  .gsh.wl .wpc small { display: flex; align-items: center; gap: 6px; margin-top: 12px; padding-top: 12px; border-top: 1px dashed #E4E7EC; font: 400 13px/18px Roboto, sans-serif; color: #667085; } .gsh.wl .wpc small svg { width: 14px; height: 14px; flex: none; }
  /* confetti: one burst when the sheet opens */
  .gsh.wl .cf { position: absolute; left: 50%; top: 64px; width: 0; height: 0; pointer-events: none; z-index: 2; }
  .gsh.wl .cf i { position: absolute; width: 6px; height: 10px; border-radius: 2px; opacity: 0; animation: cf 1.6s var(--d) cubic-bezier(.2,.7,.3,1) forwards; }
  @keyframes cf { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(var(--r)); } }
  @media (prefers-reduced-motion: reduce) { .gsh.wl .cf { display: none; } }
  .gsh.wl .sub { margin: 20px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .gsh.wl .go { margin-top: 24px; }
  @keyframes wlIn { from { opacity: 0; transform: translateY(8px) scale(.96); } }
  @media (prefers-reduced-motion: reduce) { .gsh.wl .bdg, .gsh.wl .bdg i { animation: none; } }
  /* Confirm your details sheet (before Visit Health) */
  .gsh .ct { margin: 0 -16px; padding: 0 56px 16px 16px; border-bottom: 1px solid #EAECF0; font: 700 20px/28px Roboto, sans-serif; color: #101828; }
  .gsh .cd { margin: 16px 0 4px; font: 400 15px/22px Roboto, sans-serif; color: #475467; }
  .gsh .fl { display: block; margin: 16px 0 6px; font: 500 14px/20px Roboto, sans-serif; color: #344054; }
  .gsh .fi { display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 16px; border: 1px solid #D0D5DD; border-radius: 12px; font: 400 16px Roboto, sans-serif; color: #101828; } .gsh .fi svg { width: 22px; height: 22px; flex: none; }
  .gsh .gd { display: grid; gap: 10px; }
  .gsh .gd label { display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 16px; border: 1px solid #EAECF0; border-radius: 12px; font: 500 16px Roboto, sans-serif; color: #101828; cursor: pointer; }
  .gsh .gd input { width: 20px; height: 20px; margin: 0; accent-color: #444CE7; } .gsh .gd label:has(input:checked) { border-color: #444CE7; background: #F5F8FF; }
  .gsh .bt2 { display: flex; gap: 12px; margin-top: 24px; } .gsh .bt2 .go { margin-top: 0; flex: 1.3; }
  .gsh .gh { flex: 1; height: 48px; border: 1px solid #299D6B; border-radius: 12px; background: #fff; box-shadow: 0 6px 0 #D1FADF, 0 6px 0 1px #299D6B; color: #299D6B; font: 500 16px Roboto, sans-serif; cursor: pointer; }
  /* Visit Health lab booking page, drawn as their app looks (purple, Inter) */
  .vh { position: fixed; inset: 0; z-index: 2147482500; max-width: 390px; margin: 0 auto; background: #fff; overflow-y: auto; padding: 54px 0 110px; font-family: Inter, -apple-system, Roboto, sans-serif; color: #1D1B3A;
    transform: translateX(100%); transition: transform .34s cubic-bezier(.2,.8,.2,1); } .vh.on { transform: none; }
  .vh .vtb { display: flex; align-items: center; gap: 18px; height: 52px; padding: 0 18px; font-size: 20px; } .vh .vtb button { border: 0; background: none; padding: 4px; cursor: pointer; display: grid; } .vh .vtb svg { width: 26px; height: 26px; }
  .vh .vbn { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 120px; padding: 0 18px; background: #7152FF; color: #fff; font-size: 24px; line-height: 32px; font-weight: 700; }
  .vh .vbn span { flex: none; padding: 8px 14px; border-radius: 99px; background: #fff; color: #7152FF; font-size: 13px; line-height: 16px; font-weight: 700; }
  .vh .vbd { padding: 18px 18px 0; } .vh .vlb { margin: 16px 0 6px; font-size: 13px; font-weight: 600; color: #555; }
  .vh .vsl { position: relative; } .vh .vsl > button { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; height: 36px; padding: 0 14px 0 18px; border: 1.5px solid #8A7FD6; border-radius: 9px; background: #fff; font: 600 15px Inter, -apple-system, Roboto, sans-serif; color: #222; cursor: pointer; text-align: left; }
  .vh .vsl.vop > button { border: 2px solid #3D6FD8; } .vh .vsl > button::after { content: ''; margin-left: auto !important; border: 5px solid transparent; border-top: 6px solid #666; margin-top: 5px; } .vh .vsl.vop > button::after { border-top-color: transparent; border-bottom: 6px solid #666; margin: -5px 0 0; }
  .vh .vmn { display: none; position: absolute; left: 0; right: 0; top: 42px; z-index: 2; padding: 6px 0; background: #fff; box-shadow: 0 6px 14px rgba(0,0,0,.22); } .vh .vsl.vop .vmn { display: block; }
  .vh .vmn button { display: block; width: 100%; padding: 13px 16px; border: 0; background: #fff; text-align: left; font: 400 15px Roboto, sans-serif; color: #222; cursor: pointer; } .vh .vmn button:first-child { background: #E0E0E0; }
  .vh .vpk { display: none; } .vh.vpk2 .vpk { display: block; }
  .vh .vinf { display: flex; gap: 6px; margin-top: 18px; padding: 16px 14px; border-radius: 12px; background: #F7F7F8; font-size: 13px; line-height: 18px; color: #4A90D9; } .vh .vinf svg { width: 14px; height: 14px; flex: none; margin-top: 2px; }
  .vh h4 { margin: 24px 0 10px; font-size: 15px; font-weight: 600; color: #1D1B3A; } .vh .vtx { margin: 0; font-size: 14px; line-height: 21px; color: #333; }
  .vh h4 em { font-style: normal; font-weight: 500; color: #3D5FC4; padding-left: 10px; margin-left: 8px; border-left: 1px solid #E4E4E4; }
  .vh .vbx { padding: 14px 16px; border-radius: 12px; background: #F7F7F8; font-size: 14px; line-height: 21px; color: #222; } .vh .vbx p { margin: 0 0 8px; } .vh .vbx p:last-child { margin: 0; } .vh .vbx.vhw p { margin-bottom: 18px; }
  .vh .vbk { display: none; position: fixed; left: 0; right: 0; bottom: 0; max-width: 390px; margin: 0 auto; padding: 12px 12px 30px; background: linear-gradient(180deg, rgba(255,255,255,0), #fff 30%); } .vh.vpk3 .vbk { display: block; }
  .vh .vbk button { width: 100%; height: 52px; border: 0; border-radius: 14px; background: #7152FF; color: #fff; font: 700 16px Inter, -apple-system, Roboto, sans-serif; cursor: pointer; }
  .gsh .help { margin: 28px 0 0; text-align: center; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .gsh .go { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 48px; margin-top: 16px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 6px 0 #2A805A;
    color: #fff; font: 600 16px Roboto, sans-serif; cursor: pointer; transition: transform .2s ease-out, box-shadow .2s ease-out; } .gsh .go:active { transform: translateY(4px); box-shadow: 0 2px 0 #2A805A; } .gsh .go svg { width: 18px; height: 18px; }
  .onb .nh { display: flex; align-items: center; gap: 16px; padding: 0 16px 6px; }
  .onb .nh > div:first-child { flex: 1; min-width: 0; }
  .onb .nh h2 { margin: 0; font: 600 26px/32px "Playfair Display", serif; color: #101828; letter-spacing: -.2px; }
  .onb .nh p { margin: 6px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  /* progress: three arcs, one per step, that fill green as steps finish; the count sits inside */
  /* Progress: a small three-part ring, Roboto count inside */
  .onb .sp { position: relative; width: 52px; height: 52px; flex-shrink: 0; }
  .onb .sp svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
  .onb .sp circle { fill: none; stroke-width: 5; stroke: #EAECF0; } .onb .sp .pg { stroke: #299D6B; stroke-linecap: round; stroke-dasharray: 0 170; transition: stroke-dasharray .6s cubic-bezier(.2,.8,.2,1); }
  .onb .sp b { position: absolute; inset: 0; display: grid; place-items: center; font: 600 16px/1 Roboto, sans-serif; color: #101828; } .onb .sp b small { font: inherit; color: #98A2B3; }
  .onb { display: flex; flex-direction: column; }
  .onb .ph { position: relative; height: 128px; margin-bottom: 22px; text-align: center; padding-top: 14px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 390 219' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='54' x2='0' y2='219' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%23F3FCF8'/%3E%3Cstop offset='1' stop-color='%23E6FAF1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M390 189H316L315.998 189.006H332.158C326.77 189.15 316.881 192.007 311.168 202.177L306.924 213.754C305.768 216.905 302.768 219 299.412 219H90.7656C87.3225 219 84.2658 216.797 83.1768 213.53L75 189H0V0H390V189ZM81 207C76.1923 193.321 64.7455 189.412 58.4355 189.032L57.8418 189.006H75L81 207Z' fill='url(%23g)'/%3E%3C/svg%3E") top center / 100% 100% no-repeat; }
  .onb .ph .act { display: inline-flex; align-items: center; gap: 8px; font: 400 16px/22px Roboto, sans-serif; color: #039855; }
  .onb .ph .act i { width: 10px; height: 10px; border-radius: 50%; background: #039855; }
  .onb .ph .act { font-size: 14px; line-height: 18px; } .onb .ph .act i { width: 8px; height: 8px; }
  .onb .ph .nm { display: flex; justify-content: center; align-items: center; gap: 6px; margin-top: 4px; height: 28px; font: 600 20px/26px Roboto, sans-serif; }
  .onb .ph .nm img { height: 24px; width: auto; } .onb .ph .nm img.lg { height: 26px; }
  .onb .ph .pl { margin-top: 4px; font: 600 15px/20px Roboto, sans-serif; color: #101828; padding: 0 16px; }

  /* habit coach: the assessment sheet (live app's "Get an earlier coach appointment", in our sheet rules) */
  .gsh .fc { display: inline-flex; align-items: center; gap: 6px; margin-top: 14px; padding: 5px 12px 5px 6px; border-radius: 999px; background: linear-gradient(90deg, #FFF8E0, #FEF1C7); box-shadow: inset 0 0 0 1px #FDE8A4; font: 600 13px/18px Roboto, sans-serif; color: #7A5A00; } .gsh .fc img { width: 20px; height: 20px; }
  .gsh .gh.wide { display: block; width: 100%; flex: none; margin-top: 20px; }
  /* full-screen pages: the assessment and a step's progress, GoodFlip header, white page */
  .opg { position: fixed; inset: 0; z-index: 2147482500; max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; padding-top: 54px; font-family: Roboto, sans-serif; color: #101828;
    transform: translateX(100%); transition: transform .34s cubic-bezier(.2,.8,.2,1); } .opg.on { transform: none; }
  .opg button { font-family: inherit; cursor: pointer; }
  .opg .oh { flex: none; display: flex; align-items: center; gap: 14px; height: 56px; padding: 0 16px; border-bottom: 1px solid #EAECF0; font-size: 18px; } .opg .oh button { border: 0; background: none; padding: 2px; display: grid; } .opg .oh svg { width: 24px; height: 24px; }
  .opg .oh em { margin-left: auto; font: 500 14px Roboto, sans-serif; font-style: normal; color: #667085; }
  .opg .ob2 { flex: 1; overflow-y: auto; padding: 20px 16px 28px; }
  .opg .bar { height: 4px; border-radius: 2px; background: #EAECF0; overflow: hidden; } .opg .bar i { display: block; height: 100%; background: #299D6B; transition: width .4s cubic-bezier(.2,.8,.2,1); }
  .opg h2 { margin: 24px 0 6px; font: 600 22px/28px "Playfair Display", serif; } .opg .qs { margin: 0 0 20px; font-size: 14px; color: #667085; }
  .opg .op { display: block; width: 100%; margin-bottom: 10px; padding: 14px 16px; border: 1px solid #EAECF0; border-radius: 12px; background: #fff; text-align: left; font-size: 16px; color: #101828; transition: border-color .2s, background .2s; }
  .opg .op:active, .opg .op.sel { border-color: #299D6B; background: #E6FAF1; }
  .opg .dn { text-align: center; padding-top: 48px; } .opg .dn .ck { width: 64px; height: 64px; margin: 0 auto; border-radius: 50%; background: #E6FAF1; display: grid; place-items: center; } .opg .dn .ck svg { width: 30px; height: 30px; }
  .opg .dn p { margin: 8px 0 0; color: #475467; font-size: 15px; line-height: 22px; }
  .opg .go { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 48px; margin-top: 24px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 6px 0 #2A805A; color: #fff; font: 600 16px Roboto, sans-serif; } .opg .go svg { width: 18px; height: 18px; }
  .opg .gh2 { display: block; width: 100%; height: 46px; margin-top: 16px; border: 1px solid #299D6B; border-radius: 12px; background: #fff; box-shadow: 0 5px 0 #D1FADF; color: #299D6B; font: 600 15px Roboto, sans-serif; }
  .opg .hero { display: flex; align-items: center; gap: 12px; } .opg .hero img { width: 48px; height: 48px; object-fit: contain; flex: none; }
  .opg .hero b { display: block; font: 600 17px/22px Roboto, sans-serif; } .opg .hero span { display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; padding: 2px 9px; border-radius: 999px; background: #E6FAF1; color: #2A805A; font: 600 12px/18px Roboto, sans-serif; }
 
  .opg .stp { margin: 24px 0 8px; }
  .opg .s { position: relative; display: grid; grid-template-columns: 20px 1fr; gap: 12px; padding-bottom: 18px; }
  .opg .s::before { content: ''; position: absolute; left: 9px; top: 22px; bottom: 2px; width: 2px; background: #EAECF0; } .opg .s:last-child::before { display: none; } .opg .s.done::before { background: #299D6B; }
  .opg .s .d { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #D0D5DD; background: #fff; display: grid; place-items: center; position: relative; z-index: 1; }
  .opg .s.done .d { background: #299D6B; border-color: #299D6B; } .opg .s.done .d svg { width: 12px; height: 12px; }
  .opg .s.cur .d { border-color: #299D6B; } .opg .s.cur .d::after { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #299D6B; }
  .opg .s b { display: block; font: 600 15px/20px Roboto, sans-serif; color: #98A2B3; } .opg .s.done b, .opg .s.cur b { color: #101828; }
  .opg .s small { display: block; margin-top: 2px; font: 400 13px/18px Roboto, sans-serif; color: #667085; } .opg .s.cur small { color: #2A805A; }
  .opg .s .in { margin-top: 10px; padding: 8px 14px; border: 1px solid #299D6B; border-radius: 10px; background: #fff; color: #299D6B; font: 600 13px Roboto, sans-serif; }
  /* lab test and doctor details, as the live app draws them (15 Dec, from the real screens) */
  .opg.rd { background: #F6F7F8; } .opg.rd .oh { background: #fff; font: 400 20px Roboto, sans-serif; color: #101828; } .opg.rd .ob2 { padding: 20px 20px 28px; }
  .rd .rc { position: relative; overflow: hidden; display: grid; grid-template-columns: 28px 1fr; gap: 16px; padding: 18px 20px 20px; border: 1px solid #EAECF0; border-radius: 16px; background: #fff; }
  .rd .rc::after { content: ''; position: absolute; right: -70px; bottom: -70px; width: 190px; height: 190px; background: var(--wm); opacity: .12; -webkit-mask: url(a/onb/assets/web/peacock-card.svg) center/contain no-repeat; mask: url(a/onb/assets/web/peacock-card.svg) center/contain no-repeat; pointer-events: none; }
  .rd .rc > svg { width: 28px; height: 28px; margin-top: 2px; } .rd .rc > div { position: relative; z-index: 1; min-width: 0; }
  .rd .rk { font: 600 12px/16px Roboto, sans-serif; letter-spacing: .3px; color: #98A2B3; } .rd .rk i { font-style: normal; color: var(--ac); }
  .rd .rn { margin: 8px 0 12px; font: 700 19px/25px Roboto, sans-serif; color: #101828; }
  .rd .rw { display: flex; align-items: center; gap: 22px; font: 600 15px/20px Roboto, sans-serif; color: #344054; } .rd .rw span, .rd .rp { display: inline-flex; align-items: center; gap: 6px; } .rd .rw svg, .rd .rp svg { width: 16px; height: 16px; flex: none; }
  .rd .rp { display: flex; margin-top: 8px; font: 400 15px/20px Roboto, sans-serif; color: #667085; } .rd .rp.np { padding-left: 22px; }
  .rd .rt { display: table; margin-top: 12px; padding: 5px 12px; border-radius: 8px; background: #E6FAF1; font: 600 13px/18px Roboto, sans-serif; color: #2A805A; }
  .rd .sc { margin-top: 16px; padding: 20px 22px 8px; border-radius: 20px; background: #fff; box-shadow: 0 2px 8px rgba(16,24,40,.06); } .rd .sc h4 { margin: 0 0 18px; font: 700 18px/24px Roboto, sans-serif; color: #101828; }
  .rd .tl { position: relative; display: grid; grid-template-columns: 30px 1fr; gap: 14px; padding-bottom: 20px; }
  .rd .tl::before { content: ''; position: absolute; left: 14px; top: 30px; bottom: 0; width: 2px; background: #E4E7EC; } .rd .tl:last-child::before { display: none; }
  .rd .tl .d { width: 30px; height: 30px; box-sizing: border-box; border-radius: 50%; border: 2px solid #E4E7EC; background: #fff; display: grid; place-items: center; position: relative; z-index: 1; }
  .rd .tl.on .d, .rd .tl.ok .d { border: 0; background: var(--dt); } .rd .tl.on .d::after { content: ''; width: 9px; height: 9px; border-radius: 50%; background: #fff; } .rd .tl.ok .d svg { width: 14px; height: 14px; }
  .rd .tl b { display: block; padding-top: 4px; font: 400 17px/22px Roboto, sans-serif; color: #98A2B3; } .rd .tl.on b, .rd .tl.ok b { font-weight: 700; color: #101828; }
  .rd .tl em { display: block; margin-top: 4px; font: 400 14px/18px Roboto, sans-serif; font-style: normal; color: var(--dt); } .rd .tl small { display: block; margin-top: 4px; font: 400 14px/18px Roboto, sans-serif; color: #667085; }
  .rd .gh2 { height: 48px; margin-top: 20px; } .rd .cx { display: block; width: 100%; height: 48px; margin-top: 18px; border: 0; border-radius: 12px; background: #D92D20; box-shadow: 0 5px 0 #A51C15; color: #fff; font: 600 16px Roboto, sans-serif; }
  .rd .nt2 { margin: 20px 8px 0; text-align: center; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .opg .rows { border: 1px solid #EAECF0; border-radius: 12px; } .opg .rows div { display: flex; justify-content: space-between; gap: 16px; padding: 12px 14px; font-size: 14px; } .opg .rows div + div { border-top: 1px solid #EAECF0; }
  .opg .rows span { color: #667085; flex: none; } .opg .rows b { font-weight: 500; text-align: right; }
  .opg .nt { margin: 14px 0 0; font-size: 13px; line-height: 18px; color: #667085; text-align: center; }
  .onb .ph .dt { margin-top: 4px; font: 400 13px/18px Roboto, sans-serif; color: #98A2B3; }
  /* a step's options (three dots): a short action list in the sheet language */
  .gsh .hd.mh { align-items: center; } .gsh .hd.mh img { width: 40px; height: 40px; } .gsh .hd.mh h3 { margin: 0; }
  /* the step's pictogram stands on its own, as on the step card, with a soft pool of light under it */
  .gsh .hd.mh .mpic { flex: none; width: 52px; height: 52px; border-radius: 50%; background: radial-gradient(circle at 50% 60%, #EEF4FF 0%, #F5F8FF 55%, rgba(245,248,255,0) 72%); display: grid; place-items: center; }
  .gsh .hd.mh .mpic img { width: 40px; height: 40px; mix-blend-mode: multiply; filter: drop-shadow(0 3px 4px rgba(16,24,40,.08)); } .gsh .hd.mh p { margin: 2px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .gsh .acts { margin-top: 20px; border: 1px solid #EAECF0; border-radius: 16px; overflow: hidden; background: #fff; box-shadow: 2px 2px 0 #F2F4F7; }   /* the app's letterpress card */
  .gsh .acts button { display: flex; align-items: center; gap: 14px; width: 100%; padding: 16px 14px; border: 0; background: #fff; text-align: left; font-family: Roboto, sans-serif; cursor: pointer; transition: background-color .2s ease-out; }
  .gsh .acts button + button { position: relative; } .gsh .acts button + button::before { content: ""; position: absolute; top: 0; left: 68px; right: 14px; height: 1px; background: #F2F4F7; }   /* the divider starts at the words */ .gsh .acts button:active { background: #F9FAFB; }
  .gsh .acts .ai { flex: none; width: 40px; height: 40px; border-radius: 12px; background: #F9FAFB; box-shadow: inset 0 0 0 1px #EAECF0; display: grid; place-items: center; } .gsh .acts .ai svg { width: 20px; height: 20px; }
  .gsh .acts b { display: block; font: 600 15px/22px Roboto, sans-serif; color: #101828; } .gsh .acts small { display: block; margin-top: 2px; font: 400 13px/18px Roboto, sans-serif; color: #667085; }
  .gsh .acts .cv { flex: none; width: 18px; height: 18px; margin-left: auto; }
  /* skip a step: who should, a gentle note, an optional upload, then confirm */
  .gsh.sw > * { animation: gsw .35s cubic-bezier(.2,.8,.2,1) both; } @keyframes gsw { from { opacity: 0; transform: translateY(6px); } }
  @media (prefers-reduced-motion: reduce) { .gsh.sw > * { animation: none; } }
  .gsh .chk { margin: 20px 0 0; padding: 0; list-style: none; display: grid; gap: 10px; }
  .gsh .chk li { display: flex; gap: 12px; align-items: flex-start; padding: 12px 14px; border-radius: 12px; border: 1px solid #EAECF0; }
  .gsh .chk .ci { flex: none; width: 24px; height: 24px; border-radius: 50%; background: #E6FAF1; display: grid; place-items: center; margin-top: 1px; } .gsh .chk .ci svg { width: 14px; height: 14px; }
  .gsh .chk b { display: block; font: 600 15px/22px Roboto, sans-serif; color: #101828; } .gsh .chk span { display: block; margin-top: 2px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .gsh .chk .or { display: block; margin: -2px 0; text-align: center; font: 500 12px/16px Roboto, sans-serif; color: #98A2B3; letter-spacing: .4px; }
  .gsh .nb { margin-top: 16px; padding: 12px 14px; border-radius: 12px; background: #FFFAEB; box-shadow: inset 0 0 0 1px #FEF0C7; font: 400 14px/20px Roboto, sans-serif; color: #344054; } .gsh .nb b { font-weight: 600; color: #101828; }
  .gsh .upl { display: flex; align-items: center; gap: 12px; width: 100%; margin-top: 16px; padding: 12px 14px; border: 1px dashed #D0D5DD; border-radius: 12px; background: #fff; text-align: left; font-family: Roboto, sans-serif; cursor: pointer; transition: border-color .25s ease-out, background-color .25s ease-out; }
  .gsh .upl .ai { flex: none; width: 36px; height: 36px; border-radius: 10px; background: #EEF4FF; display: grid; place-items: center; transition: background-color .25s ease-out; } .gsh .upl .ai svg { width: 20px; height: 20px; }
  .gsh .upl b { display: block; font: 500 15px/20px Roboto, sans-serif; color: #101828; } .gsh .upl small { display: block; margin-top: 2px; font: 400 13px/18px Roboto, sans-serif; color: #667085; }
  .gsh .upl.ok { border-style: solid; border-color: #A6E3C4; background: #F3FCF8; cursor: default; } .gsh .upl.ok .ai { background: #E6FAF1; }
  .gsh .bt2.sk .gh { flex: 1; } .gsh .bt2.sk .go { flex: 1; }
  /* the skip sheet */
  .gsh .skw .sk-ic { width: 52px; height: 52px; border-radius: 16px; background: #F3FCF8; box-shadow: inset 0 0 0 1px #D1F2E2; display: grid; place-items: center; margin-bottom: 14px; }
  .gsh .skw .sk-ic img { width: 34px; height: 34px; object-fit: contain; mix-blend-mode: multiply; }
  .gsh .skw h3 { margin: 2px 0 0; padding-right: 40px; font: 700 20px/28px Roboto, sans-serif; color: #101828; }
  .gsh .skw .sk-sub { margin: 4px 0 0; font: 400 15px/22px Roboto, sans-serif; color: #475467; }
  .gsh .sk-list { margin: 20px 0 0; padding: 4px 16px; list-style: none; border-radius: 16px; background: #F9FAFB; }
  .gsh .sk-list li { display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; }
  .gsh .sk-list .ci { flex: none; width: 24px; height: 24px; border-radius: 50%; background: #E6FAF1; display: grid; place-items: center; margin-top: 1px; } .gsh .sk-list .ci svg { width: 14px; height: 14px; }
  .gsh .sk-list b { display: block; font: 600 15px/22px Roboto, sans-serif; color: #101828; } .gsh .sk-list li > div > span { display: block; margin-top: 2px; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .gsh .sk-list .sk-or { padding: 0; align-items: center; gap: 10px; } .gsh .sk-list .sk-or::before, .gsh .sk-list .sk-or::after { content: ""; flex: 1; height: 1px; background: #EAECF0; }
  .gsh .sk-list .sk-or span { font: 500 12px/16px Roboto, sans-serif; color: #98A2B3; text-transform: uppercase; letter-spacing: .5px; }
  .gsh .sk-nb { display: flex; gap: 10px; align-items: flex-start; margin: 16px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #475467; }
  .gsh .sk-nb b { font-weight: 600; color: #101828; } .gsh .sk-bi { flex: none; width: 20px; height: 20px; margin-top: 0; } .gsh .sk-bi svg { width: 20px; height: 20px; }
`;
  const sty = document.createElement('style'); sty.textContent = css; document.head.append(sty);

  // the prototype's own page shell (html.nw66, body.mw.mw-solo.fullp, its stage) in a same-page frame, so all its rules match as they do there
  const CUT = `html, body { margin: 0 !important; background: transparent !important; overflow: hidden !important; }
  .wrap, main#play { padding: 0 !important; margin: 0 !important; min-height: 0 !important; height: auto !important; display: block !important; }
  #stage { padding: 0 !important; margin: 0 !important; height: auto !important; min-height: 0 !important; display: block !important; }
  #stage > .ph { height: auto !important; box-shadow: none !important; border-radius: 0 !important; background: transparent !important; margin: 0 !important; }
  #stage .scr, #stage .site, #stage .e26, #stage .jw48 { position: relative !important; inset: auto !important; top: auto !important; height: auto !important; min-height: 0 !important; max-height: none !important; overflow: visible !important; background: transparent !important; }
  .sbg, .hd59, .ps68, .jb48, .k5p, #mwp, .jh48 { display: none !important; }   /* its header is redrawn in Home (title, line, progress) */
  html, body, .wrap, main#play, #stage, .st, #stage > .ph, #stage .scr, #stage .site, #stage .e26, #stage .jw48 { background: #fff !important; background-image: none !important; }
  #stage .site::before, #stage .site::after, #stage .e26::before, #stage .e26::after, #stage .jw48::before, #stage .jw48::after { display: none !important; }
  #stage .jl48 > li .cd48 { border-top-left-radius: 0 !important; }   /* step cards: sharp top left corner */
  #stage .e26 { padding-top: 0 !important; } #stage .jl48 { margin-top: 0 !important; padding-top: 2px !important; }
  #stage .jl48::before { top: var(--rt, 65px) !important; }
  #stage .cm70.cs80 { display: none !important; }   /* the meet-your-coaches card: a completion sheet takes its place */
  /* peacock pattern on every step card (it hid behind the card fill on two), fading out towards its inner edges */
  #stage .jl48 > li .cd48 { isolation: isolate; }
  #stage .jl48 > li .cd48::before { -webkit-mask: url(a/onb/assets/web/peacock-card.svg) calc(100% + 95px) -95px / 190px 190px no-repeat, radial-gradient(120px 110px at 100% 0, rgba(0,0,0,.8) 20%, transparent 100%) !important;
    -webkit-mask-composite: source-in !important; mask-composite: intersect !important; opacity: .3 !important; display: block !important; content: "" !important; position: absolute !important; top: 0 !important; right: 0 !important; width: 152px !important; height: 133px !important; background: #D6DDFB !important; z-index: -1 !important; pointer-events: none; border-radius: 0 inherit 0 0; }
  #stage .jw48 { padding-top: 6px !important; margin-top: 0 !important; } #stage .jh48 { margin-top: 0 !important; }
  .jl48 > li[data-k48="1"] { display: none !important; }   /* no app step: the person is already in the app */
  .tp58 { display: none !important; }`;
  const LAYCUT = `html, body { margin: 0 !important; background: transparent !important; overflow: hidden !important; height: 100% !important; }
  .wrap, main#play, #stage { padding: 0 !important; margin: 0 !important; height: 100% !important; min-height: 0 !important; display: block !important; }
  #stage > .ph { height: 100% !important; box-shadow: none !important; border-radius: 0 !important; background: transparent !important; margin: 0 !important; }
  #stage .scr, #stage .site, .wrap, main#play, #stage, .st { height: 100% !important; background: transparent !important; } .k5p, .jb48, #mwp { display: none !important; }`;
  const Z = 390 / 360;   // their screen is 360 wide; ours is 390
  const shell = (inner, scr, cut) => `<!doctype html><html lang="en" class="nw66" style="${P.htmlStyle}"><head><meta charset="utf-8"><base href="${location.href.replace(/[^/]*$/, '')}">${P.fonts.join('')}<style>${P.css}</style><style>${cut}</style></head>
    <body class="mw mw-solo fullp"><div class="wrap"><main id="play"><div class="st phn bleed" id="stage"><div class="ph full" style="zoom:${Z};--sw:360px"><div class="scr ${scr}">${inner}</div></div></div></main></div></body></html>`;

  const arc = i => { const r = 27, c = 32, a0 = (i * 120 + 6) * Math.PI / 180, a1 = ((i + 1) * 120 - 6) * Math.PI / 180;
    return `M ${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)}`; };
  const prog = n => { const sp = sec.querySelector('.sp'); if (!sp) return; sp.setAttribute('aria-label', `${n} of ${N()} steps done`);
    sp.querySelector('.pg').style.strokeDasharray = `${n / N() * 169.6} 170`; sp.querySelector('b').innerHTML = `<span>${n}<small>/${N()}</small></span>`; sp.classList.toggle('all', n === N()); };
  const sec = document.createElement('section');
  sec.className = 'onb'; sec.dataset.in = 'prog'; sec.dataset.sec = 'onb'; sec.dataset.label = 'Onboarding';
  document.querySelector('main.scroll').prepend(sec);
  const nameRow = PROG.logo ? `<img class="lg" src="${PROG.logo}" alt="${PROG.name}">` : `<img src="${PROG.icon}" alt=""><span style="color:${PROG.color}">${PROG.name}</span>`;
  sec.innerHTML = `<div class="ph"><span class="act"><i></i>Active</span><div class="nm">${nameRow}</div><div class="pl">${PROG.plan}</div><div class="dt">${PROG.dates}</div></div>
    <div class="nh"><div><h2>Your next steps</h2><p>Start with the recommended step, or pick the one that suits you.</p></div>
      <div class="sp" role="img" aria-label="0 of ${N()} steps done"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27"/><circle class="pg" cx="32" cy="32" r="27"/></svg><b><span>0<small>/${N()}</small></span></b></div></div>`;
  const fr = document.createElement('iframe'); fr.title = 'Your next steps'; fr.style.cssText = 'display:block;width:100%;border:0;height:600px;background:transparent'; fr.setAttribute('allowtransparency', 'true'); sec.append(fr);
  const ox = document.createElement('iframe'); ox.title = 'Step sheet'; ox.className = 'obx'; ox.style.cssText = 'position:fixed;inset:0;z-index:2147482000;width:100%;height:100%;border:0;max-width:390px;margin:0 auto;display:none;background:transparent'; document.body.append(ox);
  // the toast in the prototype's own markup and look, drawn in Home's layer so it sits at the top of the screen
  if (!window.toast) document.head.append(Object.assign(document.createElement('script'), { src: 'toast.js' }));
  document.head.append(Object.assign(document.createElement('script'), { src: 'msflow.js' }));   // the Metabolic Score journey
  document.head.append(Object.assign(document.createElement('script'), { src: 'docflow.js' }));   // Visit Health doctor booking
  const tw = document.createElement('iframe'); tw.title = 'Step done'; tw.style.cssText = 'position:fixed;left:0;right:0;top:56px;z-index:2147483000;width:100%;max-width:390px;height:96px;margin:0 auto;border:0;display:none;background:transparent;pointer-events:none'; document.body.append(tw);

  let P = null, toastT = 0, open = null;
  const DOCI = 'a/onb/p/doctor-consult.png', LABI = 'a/onb/p/04adafdf97d8.png';   // GoodFlip's own doctor pictogram (qa-consult, white lifted to transparent)
  const fix = h => h.replace(/a\/onb\/p\/07dcab4c428b\.png/g, DOCI).replace(/Priya/g, 'Md Shaheer').replace(/(\d) of 4 (steps )?done/g, (m, n, x) => `${Math.max(0, n - 1)} of ${N()} ${x || ''}done`);
  function ring(doc) {   // the prototype's ring, recounted for four steps (lab, habit coach, score, doctor)
    const ls = [...doc.querySelectorAll('.jl48 > li')].filter(l => l.dataset.k48 !== '1'), n = ls.filter(l => /zdone|zbook/.test(l.className)).length;
    const rg = doc.querySelector('.rg80'); if (rg) { rg.setAttribute('aria-label', `${n} of ${N()} steps done`); const c = 2 * Math.PI * 19.5;
      rg.querySelectorAll('circle[stroke-dasharray]').forEach(x => x.setAttribute('stroke-dasharray', `${(c * n / N()).toFixed(2)} ${c.toFixed(2)}`));
      [...rg.querySelectorAll('*')].forEach(t => { if (!t.children.length && /^\d\/4$/.test(t.textContent.trim())) t.textContent = `${n}/${N()}`; }); }
    doc.querySelectorAll('.pg70').forEach(p => { if (p.lastChild && p.lastChild.nodeType === 3) p.lastChild.textContent = `${n} of ${N()} done`; });
    return n;
  }
  const fit = () => { try { const d = fr.contentDocument; const jl = d.querySelector('.jl48'), dt = jl && [...jl.querySelectorAll('.dt48')].find(e => e.offsetHeight); if (dt) { const r = dt.getBoundingClientRect(), z = r.height / dt.offsetHeight; jl.style.setProperty('--rt', ((r.top - jl.getBoundingClientRect().top + r.height / 2) / z | 0) + 'px'); }   // the rail starts at the first dot, not under a tag that may not be there
      fr.style.height = Math.ceil(d.querySelector('.jw48').getBoundingClientRect().height * 1) + 16 + 'px'; } catch (e) {} };
  function page(toast) {
    fr.onload = () => { const d = fr.contentDocument; compose(d); addCoach(d); recommend(d); const n = ring(d); prog(n);
      if (!n) { const w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) if (t.nodeValue.trim() === 'Recommended next') t.nodeValue = t.nodeValue.replace('Recommended next', 'Start here'); }   // nothing done yet: the first step says Start here (GPO copy)
      fit(); setTimeout(fit, 300); setTimeout(fit, 1200);
      d.addEventListener('click', e => {
        const mo = e.target.closest('[data-more]'), oc = e.target.closest('[data-oc]');
        if (mo || oc) { e.preventDefault(); e.stopPropagation(); return mo ? more(mo.dataset.more) : coachAct(oc.dataset.oc); }   // a step's three dots, and the coach step's own buttons
        const b = e.target.closest('button'), li = b && b.closest('.jl48 > li');
        if (b && /Book coach sessions/.test(b.textContent)) { e.preventDefault(); (parent !== window ? parent.postMessage('onb:home', '*') : (location.href = HOME_TOUR)); return; }   // onboarding done: the Home lab with the coach tour
        if (!li) return; e.preventDefault(); e.stopPropagation();
        const k = { 2: 'labs', 3: 'tms', 5: 'tdc' }[li.dataset.k48]; if (k) sheet(k); }, true);
      if (toast) showToast(toast, n);
      if (n === N()) setTimeout(() => sheet('fin'), toast ? 1800 : 700); };   // every step done: the completion sheet
    fr.srcdoc = shell(fix(P.states.sx2.site), 'dk54', CUT);   // the frame; compose() swaps each step in
  }
  function showToast(t, n) { window.toast && toast(`${t}. ${n} of ${N()} steps done`); }   // the standard top toast (toast.js)
  // refined in Home's language (9 Dec): the lab test sheet. The other sheets are still the prototype's, until each is redone
  const gsc = document.createElement('div'); gsc.className = 'gsc'; const gsh = document.createElement('div'); gsh.className = 'gsh'; gsh.setAttribute('role', 'dialog');
  document.body.append(gsc, gsh);
  const ARR = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const HOME_TOUR = 'index.html?prog=diabetes&devs=bca&plans=eat%2Cmove%2Cmind&tab=prog&nxs=nut:book,phy:book,psy:book,lab:booked,doc:booked&cbk=1&tour=1';   // onboarding done: Home lab, coach tour
  const NATIVE = {
    labs: () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <div class="hd"><img src="a/onb/p/04adafdf97d8.png" alt=""><div><h3>Book your lab test</h3><p>Your doctor needs this report. It's free with your plan.</p></div></div>
      <div class="tr"><div class="lk"><img src="a/onb/gf-mark-2x.png" alt="GoodFlip"><span>×</span><img src="a/onb/lp-visit.png" alt="Visit Health"></div>
        <p>You'll book on <b>Visit Health</b>, our official partner. Their page looks a little different, but you're in the right place.</p></div>
      <p class="cap">While booking, you'll pick from top labs like these.</p>
      <div class="labs"><img src="a/onb/lp-healthians.png" alt="Healthians"><img src="a/onb/lp-thyrocare.png" alt="Thyrocare"><img src="a/onb/lp-redcliffe.png" alt="Redcliffe Labs"></div>
      <p class="help">Need help? Come back here and ask Kaira.</p>
      <button class="go" data-gnext="conf">Book on Visit Health ${ARR}</button>` };
  const MSI = 'a/onb/p/1a3a563d7e0d.png';   // the prototype's Metabolic Score pictogram
  NATIVE.tms = () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <div class="hd"><img src="${MSI}" alt=""><div><h3>Check your Metabolic Score</h3><p>Your metabolic health in one score. Takes about 2 min.</p></div></div>
      <div class="why"><div><b>Why it matters</b><span>It spots health risks early and shapes your care plan.</span></div></div>
      <h4>What goes into your score</h4>
      <div class="parts"><div style="background:#EEF4FF;border-color:#444CE7"><b><img src="a/onb/orb/profile.svg" alt="">Profile</b><span>You and your family history</span></div><div style="background:#EEFFFF;border-color:#44E7E7"><b><img src="a/onb/orb/wellness.svg" alt="">Wellness</b><span>How you feel and any symptoms</span></div>
        <div style="background:#FFFBEE;border-color:#E7C144"><b><img src="a/onb/orb/habit.svg" alt="">Habits</b><span>Your food, sleep and activity</span></div><div style="background:#E6FAF1;border-color:#299D6B"><b><img src="a/onb/orb/diagnostic.svg" alt="">Diagnostic</b><span>Added from your lab report</span></div></div>
      <p class="help">Need help? Come back here and ask Kaira.</p>
      <button class="go" data-gms>Take my score ${ARR}</button>`;
  NATIVE.tdc = () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <div class="hd"><img src="${DOCI}" alt=""><div><h3>Talk to your doctor</h3><p>Your doctor reviews your health and plans your program with you. It's free with your plan.</p></div></div>
      <div class="tr"><div class="lk"><img src="a/onb/gf-mark-2x.png" alt="GoodFlip"><span>×</span><img src="a/onb/lp-visit.png" alt="Visit Health"></div>
        <p>You'll book on <b>Visit Health</b>, our official partner. Their page looks a little different, but you're in the right place.</p></div>
      <div class="why"><div><b>Not sure which specialist to pick?</b><span>Choose <b style="display:inline;font-weight:600">Endocrinologist</b>. They're the best fit for your program.</span></div></div>
      <p class="help">Need help? Come back here and ask Kaira.</p>
      <button class="go" data-gnext="conf" data-for="doc">Book on Visit Health ${ARR}</button>`;
  const CONF = () => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2 + Math.random() * .3, d = 90 + Math.random() * 90;
    return `<i style="background:${['#299D6B', '#3FB884', '#E7C144', '#444CE7', '#F178B6', '#44E7E7'][i % 6]};--x:${Math.cos(a) * d | 0}px;--y:${Math.sin(a) * d * .7 + 60 | 0}px;--r:${Math.random() * 540 - 270 | 0}deg;--d:${(Math.random() * .15).toFixed(2)}s"></i>`; }).join('');   // ponytail: random burst, fine for a lab
  NATIVE.fin = () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <div class="bdg"><img src="a/onb/care-program.png" alt=""></div><span class="cf" aria-hidden="true">${CONF()}</span>
      <p class="hi">Onboarding complete</p><h2>Yay! You're all set</h2>
      <p class="sub">You've successfully completed your GoodFlip<br>program onboarding. Here's what you can do next.</p>
      <button class="go" data-ghome>Show me what's next ${ARR}</button>`;
  NATIVE.wel = () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <div class="bdg"><img src="a/onb/care-program.png" alt=""></div>
      <span class="cf" aria-hidden="true">${CONF()}</span>
      <p class="hi">Welcome, Md Shaheer</p>
      <h2>Your program is ready</h2>
      <div class="wpc"><div class="tp">${PROG.logo ? `<img src="${PROG.logo}" alt="${PROG.name}">` : `<span class="nmx" style="color:${PROG.color}"><img src="${PROG.icon}" alt="">${PROG.name}</span>`}<span class="on">Active</span></div>
        <b>${PROG.plan}</b><small><svg viewBox="0 0 24 24" fill="none" stroke="#98A2B3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>${PROG.dates}</small></div>
      <p class="sub">Just a few quick steps to get started.<br>We'll guide you through each one.</p>
      <button class="go" data-gx>See my steps ${ARR}</button>`;
  NATIVE.conf = () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <h3 class="ct">Confirm your details</h3>
      <p class="cd">Please confirm your date of birth and gender to continue with your booking.</p>
      <span class="fl">Name</span><div class="fi">Md Shaheer</div>
      <span class="fl">Date of Birth</span><div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="#667085" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 3v3M16 3v3"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" stroke-width="2.4"/></svg>07/12/1996</div>
      <span class="fl">Gender</span><div class="gd"><label><input type="radio" name="gg" checked>Male</label><label><input type="radio" name="gg">Female</label></div>
      <div class="bt2"><button class="gh" data-gx>Cancel</button><button class="go" data-gvh>Confirm &amp; Continue</button></div>`;
  // Visit Health's lab booking page, as their app draws it. Back (or Book Now) marks the lab test booked for the demo.
  let vh, gfor = 'lab';   // gfor: which Visit Health flow the Confirm details sheet leads into
  function openVH() {
    vh = document.createElement('div'); vh.className = 'vh'; vh.innerHTML = `<div class="vtb"><button data-vb aria-label="Back"><svg viewBox="0 0 24 24" fill="none" stroke="#1D1B3A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m6-6-6 6 6 6"/></svg></button>Lab Tests</div>
      <div class="vbn">Book Your Health Checkup<span>My Orders</span></div>
      <div class="vbd"><div class="vlb">Select Member</div><div class="vsl" data-sl="m"><button></button><div class="vmn"><button data-v="Md Shaheer">Md Shaheer</button></div></div>
        <div class="vpk"><div class="vlb">Select Package</div><div class="vsl" data-sl="p"><button></button><div class="vmn"><button data-v="GOODFLIP GLP Onboarding Package">GOODFLIP GLP Onboarding Package</button><button data-v="GOODFLIP GLP Mid Assessment Package">GOODFLIP GLP Mid Assessment Package</button></div></div></div>
        <div class="vdt" hidden><div class="vinf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Reports will be shared within 24-72hrs after checkup is completed</div>
          <h4>Why to book this package ?</h4><p class="vtx">Book this package to get a basic understanding of your current vitals</p>
          <h4>When to book this package ?</h4><p class="vtx">This package is part of a routine health check-up</p>
          <h4>Tests<em>12</em></h4><div class="vbx"><p>HbA1c (Glycosylated Hemoglobin)</p><p>Blood Sugar Glucose - Fasting</p><p>Creatinine</p><p>Estimated Glomerular Filtration Rate (eGFR) Test</p><p>Alanine amino Transferase - (ALT / SGPT)</p><p>Aspartate Aminotransferase (AST/SGOT)</p><p>Bilirubin (Total, Direct &amp; Indirect )</p></div>
          <h4>Prerequisites</h4><div class="vbx">Do not eat or drink anything other than water for 8-12 hours before the test.</div>
          <h4>How it works</h4><div class="vbx vhw"><p>Confirm your order via visit app</p><p>Your order will be confirmed based on a slot of your choice</p><p>A phlebotomist will be assigned to collect your sample by an NABL approved lab</p><p>Post sample collection, your reports will be put under processing</p></div></div></div>
      <div class="vbk"><button data-vb>Book Now</button></div>`;
    document.body.append(vh); requestAnimationFrame(() => requestAnimationFrame(() => vh.classList.add('on')));
    vh.addEventListener('click', e => {
      if (e.target.closest('[data-vb]')) { vh.classList.remove('on'); setTimeout(() => vh.remove(), 360); ST.lab = 'booked'; setTimeout(() => page(TITLE.lab), 380); return; }
      const sl = e.target.closest('.vsl'), opt = e.target.closest('.vmn button');
      if (opt) { sl.classList.remove('vop'); sl.firstElementChild.textContent = opt.dataset.v; vh.classList.add(sl.dataset.sl === 'm' ? 'vpk2' : 'vpk3'); if (sl.dataset.sl === 'p') vh.querySelector('.vdt').hidden = false; return; }
      vh.querySelectorAll('.vsl.vop').forEach(o => o !== sl && o.classList.remove('vop')); if (sl) sl.classList.toggle('vop');
    });
  }
  // Kaira's speech bubble beside the floating button: once, after a few seconds, unless a sheet or flow is open.
  // Focus: the screen dims softly around the button, the button glows in Kaira's indigo and teal, Kaira types, then speaks.
  function kbub() {
    const f = document.getElementById('kfab'); if (!f || !f.getClientRects().length || gsh.classList.contains('on') || document.querySelector('.vh, .zms, .dq')) return;
    const st = document.createElement('style'); st.textContent = `
      .kdim { position: fixed; inset: 0; z-index: 59; pointer-events: none; opacity: 0; transition: opacity .6s ease-out;
        background: radial-gradient(220px 220px at var(--kx) var(--ky), rgba(16,24,40,0) 0%, rgba(16,24,40,0) 22%, rgba(16,24,40,.32) 100%); } .kdim.on { opacity: 1; }
      .kglo { position: fixed; z-index: 59; width: 60px; height: 60px; border-radius: 50%; pointer-events: none; opacity: 0; transition: opacity .5s ease-out;
        box-shadow: 0 0 0 0 rgba(68,76,231,.45), 0 0 28px 8px rgba(68,231,231,.35); animation: kglo 2.4s ease-in-out infinite; } .kglo.on { opacity: 1; }
      @keyframes kglo { 0%, 100% { box-shadow: 0 0 0 0 rgba(68,76,231,.35), 0 0 24px 6px rgba(68,231,231,.28); } 50% { box-shadow: 0 0 0 10px rgba(68,76,231,0), 0 0 36px 12px rgba(68,231,231,.42); } }
      .kbub { position: fixed; z-index: 61; max-width: 236px; padding: 14px 34px 14px 16px; border: 1.5px solid transparent; border-radius: 18px 18px 6px 18px;
        background: linear-gradient(#fff, #fff) padding-box, linear-gradient(135deg, #444CE7, #8098F9 45%, #44E7E7) border-box;
        box-shadow: 0 14px 34px -8px rgba(68,76,231,.35), 0 0 24px rgba(68,231,231,.18); font: 400 14px/20px Roboto, sans-serif; color: #475467;
        transform-origin: 100% 100%; opacity: 0; transform: translateY(8px) scale(.94); transition: opacity .35s ease-out, transform .5s cubic-bezier(.2,.8,.2,1); cursor: pointer; }
      .kbub.on { opacity: 1; transform: none; }
      .kbub .kn { display: block; margin-bottom: 2px; font: 700 11px/14px Roboto, sans-serif; letter-spacing: .8px; background: linear-gradient(90deg, #444CE7, #3BB8C9); -webkit-background-clip: text; background-clip: text; color: transparent; }
      .kbub b { display: block; font-weight: 600; color: #101828; }
      .kbub .ktx { display: none; } .kbub.said .ktx { display: block; animation: ktx .4s ease-out; } @keyframes ktx { from { opacity: 0; transform: translateY(3px); } }
      .kbub .kty { display: flex; gap: 4px; height: 20px; align-items: center; } .kbub.said .kty { display: none; }
      .kbub .kty i { width: 6px; height: 6px; border-radius: 50%; background: #8098F9; animation: kty 1s ease-in-out infinite; } .kbub .kty i:nth-child(2) { animation-delay: .15s; } .kbub .kty i:nth-child(3) { animation-delay: .3s; }
      @keyframes kty { 0%, 100% { opacity: .3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-2px); } }
      .kbub button { position: absolute; right: 9px; top: 9px; width: 20px; height: 20px; border: 0; border-radius: 50%; background: #F2F4F7; color: #667085; font-size: 11px; line-height: 20px; padding: 0; cursor: pointer; }
      @media (prefers-reduced-motion: reduce) { .kbub, .kbub .ktx, .kdim, .kglo { transition: opacity .2s linear; transform: none; animation: none; } }`;
    document.head.append(st);
    const r = f.getBoundingClientRect(), mk = c => Object.assign(document.createElement('div'), { className: c });
    const dim = mk('kdim'), glo = mk('kglo'), b = mk('kbub');
    dim.style.setProperty('--kx', r.left + r.width / 2 + 'px'); dim.style.setProperty('--ky', r.top + r.height / 2 + 'px');
    Object.assign(glo.style, { left: r.left + r.width / 2 - 30 + 'px', top: r.top + r.height / 2 - 30 + 'px' });
    b.setAttribute('role', 'status');
    b.innerHTML = '<span class="kn">KAIRA</span><span class="kty" aria-hidden="true"><i></i><i></i><i></i></span><span class="ktx"><b>Hey, have a question?</b>Ask me anything about your steps. I\'m here to help.</span><button aria-label="Close">✕</button>';
    b.style.right = innerWidth - r.left + 10 + 'px'; b.style.bottom = innerHeight - r.bottom + 12 + 'px';
    document.body.append(dim, glo, b);
    requestAnimationFrame(() => { dim.classList.add('on'); glo.classList.add('on'); b.classList.add('on'); });
    setTimeout(() => b.classList.add('said'), 1100);
    const bye = () => { [dim, glo, b].forEach(e => e.classList.remove('on')); setTimeout(() => [dim, glo, b].forEach(e => e.remove()), 600); };
    b.onclick = bye; f.addEventListener('click', bye, { once: true }); setTimeout(bye, 10000);
  }

  // ---- step 2: habit coach consultation (14 Dec). Book → assessment sheet → (assessment) → slots → booked; call time → Join Zoom; done.
  const CK = '<svg class="ck70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
  const CLK = '<svg class="ck70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';   // our pill, a clock for the call time
  const COIN = '../home-new/a/flicoin-icon.png', CPIC = 'a/coach-video.png';
  const when = () => `${CB.day[0]}, ${CB.day[1]} Dec, ${CB.slot}`;
  const OCSS = `.jl48 .tt48 b { font-weight: 600 !important; color: #1D2939 !important; }   /* step titles: semibold, a step off black */
    .jl48 > li .cd48 { position: relative; } .jl48 > li[data-k48="c"] .ca70 { margin-left: 0 !important; } .jl48 > li[data-k48="c"] .tt48 b { white-space: normal !important; overflow: visible !important; text-overflow: clip !important; }   /* the long title wraps to two lines */
    .gdt { position: absolute; right: 6px; top: 6px; z-index: 3; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: none; display: grid; place-items: center; cursor: pointer; color: #667085; transition: background-color .2s ease-out; }
    .gdt:hover, .gdt:active { background: rgba(16,24,40,.05); } .gdt svg { display: block; width: 20px; height: 20px; }   /* a step's options: details, reschedule, already done */
    .jl48 > li:has(.gdt) .tl70, .jl48 > li:has(.gdt) .tt48 > b { padding-right: 26px; }
    /* steps with a tag (booked, done, skipped): pictogram top-left, beside the first line of the title; open steps keep the title centred on it (15 Dec) */
    html.nw66 .ph .e26.v253 .jl48 > li.ux70:has(.tl70) .ct48:not(#_):not(#_):not(#_):not(#_) { align-items: flex-start; } html.nw66 .ph .e26.v253 .jl48 > li.ux70:has(.tl70) .ct48 > .ic48:not(#_):not(#_):not(#_):not(#_) { align-self: flex-start; margin-top: 0; }
    /* skipped: a neutral tag and a grey tick on the rail, the card stays white */
    html.nw66 .ph .e26.v253 .jl48 li.ux70 .pl70.pk80:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) { box-sizing: border-box; height: auto; padding: 4px 8px; gap: 4px; border: 1px solid #D0D5DD; border-radius: 8px; background: #F9FAFB; box-shadow: none; color: #475467; font-size: 12px; line-height: 1.2; font-weight: 400; letter-spacing: .25px; }
    html.nw66 .ph .jl48 li.ux70 .pl70.pk80 .ck70:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) { display: block; width: 12px; height: 12px; color: #667085; flex: none; }
    html.nw66 .ph .pl70.pk80:not(#_):not(#_):not(#_):not(#_):not(#_)::after { animation: none; display: none; }
    .jl48 li.zskip .dt48:not(#_) { background-color: #98A2B3 !important; box-shadow: 0 0 0 1.5px #98A2B3 !important; } .jl48 li.zskip .cd48:not(#_) { background: #fff !important; }
    .msb { display: block; height: 4px; margin-top: 8px; border-radius: 2px; background: #EAECF0; overflow: hidden; } .msb i { display: block; height: 100%; background: #299D6B; }
    .oc-nd { display: flex; align-items: center; gap: 8px; width: 100%; margin-top: 12px; padding: 10px 12px; border-radius: 10px; background: #FFFAEB; box-shadow: inset 0 0 0 1px #FEF0C7; font: 500 13px/18px Roboto, sans-serif; color: #344054; text-align: left; cursor: pointer; }
    .oc-nd img { width: 18px; height: 18px; flex: none; } .oc-nd span { margin-left: auto; color: #B54708; font-size: 18px; line-height: 1; }`;
  function coachLi() {
    const ic = `<span class="ic48"><img decoding="sync" class="il" src="${CPIC}" alt=""></span>`, sty = 'style="--ti:#FEF0C7;--tx:#7A2E0E"';
    if (CS === 'todo') return `<li class="znext ux70" data-k48="c" ${sty}><div class="cd48"><i class="dt48"></i><div class="ct48">${ic}<div class="tt48"><b>Book your habit coach consultation</b><span class="su48">Your coach helps you turn your plan into small daily habits.</span><span class="dl70">Free with your plan · 30 min video call</span></div></div><div class="ca70"><button class="sb o" data-oc="book">Book consultation</button></div></div></li>`;
    const tag = CS === 'done' ? `<span class="pl70 pd80">${CK}Done</span>` : CS === 'live' ? `<span class="pl70 pb80">${CLK}Starts in 5 min</span>` : `<span class="pl70 pb80">${CK}Booked</span>`;
    const lines = CS === 'done' ? `<p>Talked to ${CB.coach} on ${CB.day[0]}, ${CB.day[1]} Dec</p>` : `<p>${when()}</p><p class="s2">Video call with ${CB.coach}</p>`;
    const more = CS === 'skip' ? `<button class="oc-nd" data-oc="assess"><img src="${COIN}" alt="">Take the assessment so your coach can prepare. Earn 50 FlipCoins<span>›</span></button>`
      : CS === 'live' ? '<div class="ca70"><button class="sb p" data-oc="join">Join Zoom</button></div>' : '';
    return `<li class="${CS === 'done' ? 'zdone' : 'zbook'} ux70 dc74" data-k48="c" ${sty}><div class="cd48"><i class="dt48"></i><div class="ct48">${ic}<div class="tt48"><span class="tl70"><b>Book your habit coach consultation</b>${tag}</span><div class="gs74">${lines}</div></div></div>${more}</div></li>`;
  }
  const LI = {}, liOf = (st, k) => (LI[st] = LI[st] || new DOMParser().parseFromString(fix(P.states[st].site), 'text/html')).querySelector(`.jl48 > li[data-k48="${k}"]`).outerHTML;
  function compose(d) {   // each step's card from the prototype state that has it in the chosen state
    [2, 3, 5].forEach(k => { const li = d.querySelector(`.jl48 > li[data-k48="${k}"]`), s = ({ 2: ST.lab, 3: ST.ms, 5: ST.doc })[k], st = SRC[k][s];
      if (li && s === 'skip') li.outerHTML = skipLi(k); else if (li && st) li.outerHTML = liOf(st, k); });
  }
  // a step the person skipped (own report or prescription, or support booked it): counts as done, neutral Skipped tag
  const SKP = '<svg class="ck70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h12m-4-5 5 5-5 5M20 6v12"/></svg>';
  function skipLi(k) {
    const x = new DOMParser().parseFromString(liOf('sx2', k), 'text/html').querySelector('li'), t = k === 2 ? 'lab' : 'doc';
    const ln = UP[t] ? (t === 'lab' ? 'Your lab report is uploaded' : 'Your prescription is uploaded') : 'You marked this as already done';
    return `<li class="zdone zskip ux70 dc74" data-k48="${k}" style="${x.getAttribute('style')}"><div class="cd48"><i class="dt48"></i><div class="ct48">${x.querySelector('.ic48').outerHTML}<div class="tt48"><span class="tl70"><b>${x.querySelector('.tt48 b').textContent}</b><span class="pl70 pk80">${SKP}Skipped</span></span><div class="gs74"><p>${ln}</p></div></div></div></div></li>`;
  }
  function recommend(d) {   // one tag: the first step not done, in order
    d.querySelectorAll('.jl48 .yh48').forEach(t => t.remove());
    const ls = [...d.querySelectorAll('.jl48 > li')].filter(l => l.dataset.k48 !== '1');
    ls.forEach(l => { if (l.classList.contains('znow')) { l.classList.replace('znow', 'znext'); l.classList.remove('rc70'); l.querySelectorAll('.ca70 .sb.p').forEach(b => b.classList.replace('p', 'o')); } });
    const nx = ls.find(l => !/zdone|zbook/.test(l.className)); if (!nx) return;
    nx.classList.replace('znext', 'znow'); nx.classList.add('rc70'); nx.querySelectorAll('.ca70 .sb.o').forEach(b => b.classList.replace('o', 'p'));
    nx.insertAdjacentHTML('afterbegin', '<span class="yh48">Recommended next</span>');
  }
  const DOTS = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4.5" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="15.5" cy="10" r="1.6"/></svg>';
  function addCoach(d) {   // into the prototype's list, after the lab test; lab, coach and doctor steps get three dots for their options
    const lab = d.querySelector('.jl48 > li[data-k48="2"]'); if (!lab) return;
    d.head.append(Object.assign(d.createElement('style'), { textContent: OCSS }));
    if (CS !== 'off') lab.insertAdjacentHTML('afterend', coachLi());
    d.querySelectorAll('.jl48 > li').forEach(li => { const t = { 2: 'lab', c: 'coach', 5: 'doc' }[li.dataset.k48];
      if (t && (t !== 'coach' || /zbook|zdone/.test(li.className))) li.querySelector('.cd48').insertAdjacentHTML('beforeend', `<button class="gdt" data-more="${t}" aria-label="More options">${DOTS}</button>`); });
  }
  function coachAct(a) {
    if (a === 'book') return sheet('asm');
    if (a === 'assess') return openAssess(() => { CS = 'booked'; page(); window.toast && toast('Assessment done. 50 FlipCoins added'); });
    if (a === 'join') return window.toast && toast('Opening Zoom', 'info');   // ponytail: the call itself is outside the lab
  }
  function bookCoach(assessed) {
    if (assessed && window.toast) toast('Assessment done. 50 FlipCoins added');
    const go = () => window.openCoachBook('hab', b => { CB = b; CS = assessed ? 'booked' : 'skip'; page(TITLE.coach); });
    window.openCoachBook ? go() : setTimeout(go, 300);
  }
  NATIVE.asm = () => `<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>
      <h3 class="ct">Get an earlier coach appointment</h3>
      <p class="cd">Take a short assessment first. Your coach gets to know your health and goals before the call, and you may get an earlier slot. Takes about 2 min.</p>
      <span class="fc"><img src="${COIN}" alt="">Complete it and earn 50 FlipCoins</span>
      <button class="go" data-gas>Take assessment ${ARR}</button>
      <button class="gh wide" data-gskip>Continue without assessment</button>`;
  // three dots on a step: booked or done → details (and reschedule while booked); not done yet → I already have this; skipped → undo
  let MT = 'lab'; const UP = {};
  const STEPN = { lab: 'Lab test', coach: 'Habit coach consultation', doc: 'Doctor consultation' };
  const XB = '<button class="x" data-gx aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="m4.5 4.5 7 7m0-7-7 7"/></svg></button>';
  const SV = (d, c = '#475467') => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = { det: '<path d="M4 6h16M4 12h16M4 18h10"/>', res: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', own: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>' };
  const CV = SV('<path d="m9 6 6 6-6 6"/>', '#98A2B3').replace('<svg', '<svg class="cv"');
  function more(t) { MT = t; sheet('more'); }
  NATIVE.more = () => {
    const s = MT === 'coach' ? CS : ST[MT], pic = { lab: LABI, coach: CPIC, doc: DOCI }[MT];
    const row = (a, b, sm) => `<button data-gact="${a}"><span class="ai">${SV(IC[a], '#475467')}</span><span><b>${b}</b><small>${sm}</small></span>${CV}</button>`;
    const rows = s === 'none' ? row('own', 'I already have this', MT === 'lab' ? 'My own recent report, or support booked my test' : 'A valid prescription, or support booked my call')
      : MT !== 'coach' && s === 'skip' ? row('undo', 'Undo skip', 'Bring this step back to your list')
      : MT !== 'coach' ? row('det', 'View more details', s === 'booked' ? 'Status, timing, reschedule or cancel' : 'Status, timing and what comes next')   /* lab and doctor: one row, the rest lives on the details page (15 Dec) */
      : row('det', 'View more details', 'Progress, timing and what comes next') + (/^(booked|skip)$/.test(s) ? row('res', 'Reschedule', 'Pick another day or time') : '');
    /* the step's pictogram beside its name and a friendly question; options in one white card, neutral icons (15 Dec) */
    return `${XB}<div class="hd mh"><span class="mpic"><img src="${pic}" alt=""></span><div><h3>${STEPN[MT]}</h3><p>What would you like to do?</p></div></div><div class="acts">${rows}</div>`;
  };
  const TK = SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '#299D6B').replace('stroke-width="1.8"', 'stroke-width="2.6"');
  /* skipping a step (15 Dec): title top left, close top right, the two reasons in one quiet card, a soft nudge, two buttons. No upload here */
  NATIVE.skp = () => {
    const lab = MT === 'lab', it = (b, sm) => `<li><span class="ci">${TK}</span><div><b>${b}</b><span>${sm}</span></div></li>`;
    const BULB = SV('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z"/>', '#B54708');
    return `${XB}<div class="skw"><h3>Skip the ${lab ? 'lab test' : 'doctor consultation'}?</h3><p class="sk-sub">You can skip it if either of these is true for you.</p>
      <ul class="sk-list">${lab ? it('You have a recent lab report', 'Your own report, still valid') : it('You have a valid prescription', 'From your doctor and not expired')}
        <li class="sk-or" aria-hidden="true"><span>or</span></li>${it('Support already booked it', `GoodFlip support booked your ${lab ? 'lab test' : 'consultation'} for you`)}</ul>
      <p class="sk-nb"><span class="sk-bi">${BULB}</span><span><b>Not sure?</b> Keep this step. ${lab ? 'Your doctor and your Metabolic Score both use this report.' : "Your care plan is built on your doctor's advice."}</span></p>
      <div class="bt2 sk"><button class="gh" data-gx>Keep this step</button><button class="go" data-gskp>Yes, skip it</button></div></div>`;
  };
  const upOk = () => `<div class="upl ok"><span class="ai">${TK}</span><span><b>${MT === 'lab' ? 'Lab report' : 'Prescription'} uploaded</b><small>${MT === 'lab' ? 'my-lab-report.pdf' : 'prescription.pdf'}</small></span></div>`;
  const BK = '<svg viewBox="0 0 24 24" fill="none" stroke="#101828" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m6-6-6 6 6 6"/></svg>';
  function pageEl(html) { const el = document.createElement('div'); el.className = 'opg'; el.innerHTML = html; document.body.append(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on'))); return el; }
  const shut = el => { el.classList.remove('on'); setTimeout(() => el.remove(), 360); };
  // the Success Assessment, one question at a time (the live app's is longer; three stand in for it)
  const QS = [['What do you most want help with?', 'Your coach starts here.', ['Eating at the right times', 'Moving more each day', 'Sleeping better', 'Managing stress']],
    ['How active are you on most days?', 'No right answer, just where you are today.', ['Mostly sitting', 'Some walking', 'Active most days', 'I work out often']],
    ['What gets in the way most?', 'Your coach plans around it.', ['Busy work days', 'Late nights', 'Eating out', 'Low motivation']]];
  function openAssess(cb) {
    let i = 0; const el = pageEl('');
    const draw = () => { el.innerHTML = i < QS.length
      ? `<div class="oh"><button data-ob aria-label="Back">${BK}</button>Success Assessment<em>${i + 1}/${QS.length}</em></div><div class="ob2"><div class="bar"><i style="width:${i / QS.length * 100}%"></i></div>
          <h2>${QS[i][0]}</h2><p class="qs">${QS[i][1]}</p>${QS[i][2].map(o => `<button class="op" data-op>${o}</button>`).join('')}</div>`
      : `<div class="oh"><button data-ob aria-label="Back">${BK}</button>Success Assessment</div><div class="ob2"><div class="bar"><i style="width:100%"></i></div>
          <div class="dn"><div class="ck"><svg viewBox="0 0 24 24" fill="none" stroke="#299D6B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
          <h2>All done</h2><p>Your coach will read this before your call.</p><span class="fc" style="display:inline-flex;align-items:center;gap:6px;margin-top:16px;padding:5px 12px 5px 6px;border-radius:999px;background:linear-gradient(90deg,#FFF8E0,#FEF1C7);box-shadow:inset 0 0 0 1px #FDE8A4;font:600 13px/18px Roboto;color:#7A5A00"><img src="${COIN}" alt="" style="width:20px;height:20px">+50 FlipCoins</span></div>
          <button class="go" data-odone>${CS === 'todo' ? 'Pick a time' : 'Done'} ${ARR}</button></div>`; };
    el.addEventListener('click', e => {
      if (e.target.closest('[data-ob]')) { if (i > 0 && i < QS.length) { i--; return draw(); } return shut(el); }
      const o = e.target.closest('[data-op]'); if (o) { o.classList.add('sel'); setTimeout(() => { i++; draw(); }, 220); return; }
      if (e.target.closest('[data-odone]')) { shut(el); setTimeout(cb, 300); }
    });
    draw();
  }
  // a booked step's progress: what happened, what is next, the details; back returns to the steps
  /* lab test and doctor: the live app's detail screen, exactly (15 Dec). Today in the lab is 7 Dec */
  function rdetail(t) {
    const lab = t === 'lab', I = (d, c, w = 1.6) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const CAL = I('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4M8 14h.01"/>', '#344054', 1.8), CLK = I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', '#344054', 1.8);
    const HOUSE = I('<path d="M4 11 12 4l8 7v8.5a.5.5 0 0 1-.5.5h-15a.5.5 0 0 1-.5-.5Z"/>', '#98A2B3', 1.6), TICK = I('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '#fff', 3);
    const n = lab ? ({ booked: 0, sample: 2, report: 4 }[ST.lab] ?? 0) : ST.doc === 'done' ? 1 : 0;
    const list = lab ? ['Booked', 'Confirmed', 'Sample collected', 'Report in progress', 'Report ready'] : ['Requested', 'Consultation completed'];
    const at = lab ? ['7 Dec 2026, 4:06 PM', '7 Dec 2026, 6:30 PM', '12 Dec 2026, 11:20 AM', '12 Dec 2026, 4:00 PM', '14 Dec 2026, 10:15 AM'] : ['7 Dec 2026, 4:18 PM', '15 Dec 2026, 4:50 PM'];
    const done = n === list.length - 1 && (lab ? ST.lab === 'report' : ST.doc === 'done');
    const tl = list.map((x, i) => i < n || (i === n && done) ? `<div class="tl ok"><span class="d">${TICK}</span><div><b>${x}</b><small>${at[i]}</small></div></div>`
      : i === n ? `<div class="tl on"><span class="d"></span><div><b>${x}</b><em>In progress</em><small>${at[i]}</small></div></div>` : `<div class="tl"><span class="d"></span><div><b>${x}</b></div></div>`).join('');
    const c = lab ? { ac: '#F5A524', dt: '#FDB022', wm: '#FDB022', k: 'DIAGNOSTIC', d: 'IN 5 DAYS', nm: 'Diagnostic test', day: 'Sat, 12 Dec', tm: '11:00 AM', pl: `<div class="rp">${HOUSE}Home collection</div>`, tag: list[n],
        ic: I('<path d="M9 3h6M10 3v6.5L4.8 18.2A1.8 1.8 0 0 0 6.3 21h11.4a1.8 1.8 0 0 0 1.5-2.8L14 9.5V3"/><path d="M6.5 15h11"/><circle cx="10" cy="17.5" r=".6" fill="#F5A524"/><circle cx="13.5" cy="16.8" r=".6" fill="#F5A524"/>', '#F5A524', 1.6) }
      : { ac: '#8098F9', dt: '#8098F9', wm: '#A4BCFD', k: 'DOCTOR', d: 'IN 8 DAYS', nm: 'Dr. Ananya Rao', day: 'Tue, 15 Dec', tm: '4:30 PM', pl: '<div class="rp np">Video consult</div>', tag: done ? 'Completed' : 'Requested',
        ic: I('<path d="M6 3.5v5a4.5 4.5 0 0 0 9 0v-5"/><circle cx="6" cy="3.5" r="1.3"/><circle cx="15" cy="3.5" r="1.3"/><path d="M10.5 13v2.5a4.5 4.5 0 0 0 9 0V14"/><circle cx="19.5" cy="12.3" r="1.8"/>', '#7A5AF8', 1.6) };
    const open = !done && (lab ? n < 2 : true);   // reschedule and cancel while the test or call is still ahead
    const el = pageEl(`<div class="oh"><button data-ob aria-label="Back">${BK}</button>${lab ? 'Diagnostic Test' : 'Doctor Consultation'}</div><div class="ob2">
      <div class="rc" style="--ac:${c.ac};--wm:${c.wm}">${c.ic}<div><div class="rk"><i>${c.k}</i>· ${c.d}</div><div class="rn">${c.nm}</div>
        <div class="rw"><span>${CAL}${c.day}</span><span>${CLK}${c.tm}</span></div>${c.pl}<span class="rt">${c.tag}</span></div></div>
      <div class="sc" style="--dt:${c.dt}"><h4>Status</h4>${tl}</div>
      ${open ? '<button class="gh2" data-dx>Reschedule</button><button class="cx" data-dx>Cancel appointment</button><p class="nt2">Cancellations are only allowed more than 4 hours before the scheduled appointment time.</p>' : ''}</div>`);
    el.classList.add('rd');
    el.addEventListener('click', e => { if (e.target.closest('[data-ob]')) return shut(el); if (e.target.closest('[data-dx]')) return window.toast && toast('Not built in the lab yet', 'info'); });
  }
  function detail(t) {
    if (t !== 'coach') return rdetail(t);
    const S = (b, sm, st, extra = '') => `<div class="s ${st}"><span class="d">${st === 'done' ? '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span><div><b>${b}</b><small>${sm}</small>${extra}</div></div>`;
    const steps = (list, n) => list.map((x, i) => S(x[0], x[1], i < n ? 'done' : i === n ? 'cur' : '', i === n ? x[2] || '' : '')).join('');
    const rows = r => `<div class="rows">${r.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>`;
    let h;
    if (t === 'lab') {
      const n = { booked: 1, sample: 3 }[ST.lab] ?? 4;
      h = { ti: 'Lab test', pic: 'a/onb/p/04adafdf97d8.png', nm: 'GoodFlip Onboarding Package', tag: n === 4 ? 'Report ready' : n === 3 ? 'Sample collected' : 'Booked',
        st: steps([['Booked', 'Sat, 12 Dec, 11 AM–12 PM'], ['Phlebotomist assigned', 'We share their name and number a day before'], ['Sample collected', 'At home on Sat, 12 Dec'], ['Report ready', n === 4 ? 'Ready in the GoodFlip app' : 'Report by Mon, 14 Dec']], n),
        rw: rows([['Lab', 'Thyrocare'], ['Where', 'Home collection'], ['Tests', '12 tests'], ['Before the test', 'No food for 8 to 12 hours, water is fine']]),
        ac: n < 4 ? '<button class="gh2" data-dx>Reschedule</button>' : `<button class="go" data-dx>View report ${ARR}</button>` };
    } else if (t === 'coach') {
      const n = CS === 'done' ? 4 : CS === 'skip' ? 1 : 2;
      h = { ti: 'Habit coach consultation', pic: CPIC, nm: CB.coach, tag: CS === 'done' ? 'Done' : CS === 'live' ? 'Starts in 5 min' : 'Booked',
        st: steps([['Booked', when()], ['Success Assessment', CS === 'skip' ? 'Not taken yet. It helps your coach prepare.' : 'Done · 50 FlipCoins earned', `<button class="in" data-dass>Take assessment · earn 50 FlipCoins</button>`],
          ['Video call', `${when()} · 30 min on Zoom`, CS === 'live' ? '<button class="in" data-djoin>Join Zoom</button>' : ''], ['Habit plan from your coach', 'Shared in the app after the call']], n),
        rw: rows([['Coach', `${CB.coach}, Habit Coach`], ['When', when()], ['How', 'Zoom video call, 30 min'], ['Language', 'English, Hindi']]),
        ac: CS === 'live' ? `<button class="go" data-djoin>Join Zoom ${ARR}</button>` : CS === 'done' ? '' : '<button class="gh2" data-dx>Reschedule</button><p class="nt">Join Zoom shows here 10 min before the call.</p>' };
    } else {
      const n = ST.doc === 'done' ? 3 : 1;
      h = { ti: 'Doctor consultation', pic: DOCI, nm: 'Dr. Ananya Rao', tag: n === 3 ? 'Done' : 'Booked',
        st: steps([['Booked', 'Tue, 15 Dec, 4:30 PM'], ['Video call', 'On Visit Health, 15 min'], ['Your care plan', 'Your doctor shares it after the call']], n),
        rw: rows([['Doctor', 'Dr. Ananya Rao, Endocrinologist'], ['When', 'Tue, 15 Dec, 4:30 PM'], ['How', 'Video call on Visit Health']]),
        ac: n < 3 ? '<button class="gh2" data-dx>Reschedule</button>' : '' };
    }
    const el = pageEl(`<div class="oh"><button data-ob aria-label="Back">${BK}</button>${h.ti}</div><div class="ob2">
      <div class="hero"><img src="${h.pic}" alt=""><div><b>${h.nm}</b><span>${h.tag}</span></div></div>
      <div class="stp">${h.st}</div>${h.rw}${h.ac}</div>`);
    el.addEventListener('click', e => {
      if (e.target.closest('[data-ob]')) return shut(el);
      if (e.target.closest('[data-djoin]')) return window.toast && toast('Opening Zoom', 'info');
      if (e.target.closest('[data-dass]')) { shut(el); return setTimeout(() => coachAct('assess'), 300); }
      if (e.target.closest('[data-dx]')) return window.toast && toast('Not built in the lab yet', 'info');
    });
  }
  const gclose = () => { gsh.classList.remove('on'); gsc.classList.remove('on'); };
  gsc.addEventListener('click', gclose);
  gsh.addEventListener('click', e => {
    if (e.target.closest('[data-ghome]')) { (parent !== window ? parent.postMessage('onb:home', '*') : (location.href = HOME_TOUR)); return; }
    if (e.target.closest('[data-gx]')) return gclose();
    const ga = e.target.closest('[data-gact]'); if (ga) { const a = ga.dataset.gact;
      if (a === 'own') return sheet('skp');
      gclose();
      if (a === 'det') return setTimeout(() => detail(MT), 250);
      if (a === 'undo') { ST[MT] = 'none'; return setTimeout(() => { page(); window.toast && toast(`${STEPN[MT]} is back in your steps`); }, 350); }
      return window.toast && toast('Not built in the lab yet', 'info'); }
    if (e.target.closest('[data-gup]')) { UP[MT] = 1; e.target.closest('[data-gup]').outerHTML = upOk(); return; }
    if (e.target.closest('[data-gskp]')) { gclose(); ST[MT] = 'skip'; return setTimeout(() => page(`${STEPN[MT]} skipped`), 350); }
    if (e.target.closest('[data-gas]')) { gclose(); return setTimeout(() => openAssess(() => bookCoach(true)), 200); }
    if (e.target.closest('[data-gskip]')) { gclose(); return setTimeout(() => bookCoach(false), 200); }
    const nx = e.target.closest('[data-gnext]'); if (nx) { gfor = nx.dataset.for || 'lab'; return sheet(nx.dataset.gnext); }
    if (e.target.closest('[data-gms]')) { gclose(); return setTimeout(() => window.openMS && openMS(() => { ST.ms = 'done'; page(TITLE.ms); }), 200); }
    if (e.target.closest('[data-gvh]')) { gclose(); return setTimeout(gfor === 'doc' ? () => window.openDoc && openDoc(() => { ST.doc = 'booked'; page(TITLE.doc); }) : openVH, 200); }
    const g = e.target.closest('[data-ggo]'); if (!g) return; gclose();
    const step = g.dataset.ggo; ST[step] = { lab: 'booked', ms: 'done', doc: 'booked' }[step]; setTimeout(() => page(TITLE[step]), 350);
  });
  function sheet(k) {   // k: wel | labs | tms | tdc
    if (NATIVE[k]) { gsh.classList.toggle('wl', k === 'wel' || k === 'fin'); gsh.classList.remove('sw'); if (k === 'skp' && gsh.classList.contains('on')) { void gsh.offsetWidth; gsh.classList.add('sw'); }   /* options → skip: the content eases in place */ gsh.innerHTML = NATIVE[k](); gsc.classList.add('on'); requestAnimationFrame(() => gsh.classList.add('on')); return; }
    open = k; ox.style.display = 'block';
    ox.onload = () => ox.contentDocument.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b && /See my steps|Book on Visit Health|Take my score/.test(b.textContent)) {
        const s = open; close(); const step = { labs: 'lab', tms: 'ms', tdc: 'doc' }[s]; if (!step) return;
        ST[step] = { lab: 'booked', ms: 'done', doc: 'booked' }[step]; setTimeout(() => page(TITLE[step]), 350); return;
      }
      if (!e.target.closest('.dlg') || (b && b.querySelector('svg') && !b.textContent.trim())) close();
    }, true);
    ox.srcdoc = shell(`<div class="site">${fix(P.states[k].lay)}</div>`, 'dm54', LAYCUT);
  }
  const close = () => { open = null; ox.style.display = 'none'; ox.removeAttribute('srcdoc'); };

  fetch('a/onb/proto.json').then(r => r.json()).then(d => {
    P = d; page();
    const pg = document.querySelector('[data-go="prog"]'); if (pg && B.dataset.tab !== 'prog') pg.click();
    if (SC === 'welcome') setTimeout(() => sheet('wel'), 500);
    // setTimeout(kbub, 4000);   // Kaira offers help a few seconds in: paused 14 Dec, on request
  });
})();
