/* Coach assessment before the first coach session (15 Dec). One flow for Home's Next Actions (Eat, Move) and onboarding (Mind):
   sheet "Get an earlier coach appointment" → Take assessment → intro (the live app's Mind & Behaviour screen) → Begin check-in →
   agree–disagree statements → All done → pick a time (coachflow.js openCoachBook). Continue without assessment → pick a time.
   window.openCoachAssess(k, cb)  k: nut | phy | hab ; cb(booking) after the slot is confirmed
   window.openAssessOnly(p, cb)   p: mind | eat | move ; cb() after the last answer (onboarding's "take it later" path)
   ponytail: only the first part's questions are drawn (Eat's are the app's; Move and Mind are stand-ins); the intro states the real count. */
(() => {
  const AG = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'];
  /* the live app's three intro screens (15 Dec): copy, counts and colours as they are. k: accent, chip bg, chip text, button, depth */
  const P = {
    mind: { t: 'Mind & Behaviour', s: 'A gentle look at how you’re coping, day to day', n: 26, m: 7, k: ['#7A5AF8', '#EFEDFB', '#5B45D6', '#7B6CF0', '#5B45D6'],
      b: 'This is a reflection on your emotional balance, motivation, routines, stress, sleep and how engaged you feel with your health.',
      c: [['smile', 'Emotional Well-being'], ['star', 'Motivation & Goals'], ['clock', 'Self-Management'], ['pulse', 'Stress Coping'], ['moon', 'Sleep Regulation'], ['bulb', 'Health Insight']],
      f: ['There are no right or wrong answers, just answer honestly for the last couple of weeks.', 'Everything is a tap. You’ll slide along an agree–disagree scale, one thought at a time.', 'You can pause whenever you like and pick up exactly where you left off.'],
      pic: 'a/pic-mind.png', left: 7, skip: 1, pq: [
        { sub: 'Let’s start with how you’ve been feeling in yourself.', q: ['I am generally able to maintain emotional balance in my day-to-day life.', 'Even when health-related challenges arise, I can manage my mood reasonably well.',
          'When I feel emotionally low, I take active steps to improve my mood rather than waiting for it to pass.', 'When I feel overwhelmed by my health situation, I struggle to find my emotional footing again.'].map(t => [t, 'sc']) },
        { sub: 'Now, a little about what keeps you moving.', q: [['I feel motivated to work towards improving my health and daily habits.', 'sc']] }] },
    eat: { t: 'Diet & Nutrition', s: 'How you eat, drink and fuel your day', n: 54, m: 27, k: ['#299D6B', '#E3F4EB', '#1E7A50', '#299D6B', '#1F7A52'],
      b: 'A quick look at your eating patterns, the foods you reach for, and how you hydrate, so your plan fits your real routine.',
      c: [['doc', 'Work & Family'], ['ruler', 'Body Measurements'], ['target', 'Goals'], ['link', 'Medical History : Co-morbidities'], ['doc', 'Medical History'], ['pen', 'Medication'], ['run', 'Lifestyle'], ['fork', 'Food Frequency'], ['doc', 'Kitchen Habits']],
      f: ['Answer for a typical week, a good estimate is plenty.', 'Every answer is a tap, slide or a quick +/−.', 'Pause anytime; your answers are saved as you go.'],
      pic: 'a/pic-nutrition.png', left: 12, dark: 1, pq: [{ q: [['What is your marital status?', ['Single', 'Married', 'Widowed', 'Divorced', 'Separated', 'Prefer not to say']],
        ['Which of the following best describes your family structure?', ['Nuclear (Couple with children)', 'Couple (Without children)', 'Joint or Extended Family (Living with parents, in-laws, or other relatives)', 'Single Parent (Living with children)', 'Single / Living Alone', 'Living with Roommates / Flatmates', 'Prefer not to say']],
        ['What is your current work status?', ['Full-Time (Office)', 'Full-Time (Work from Home)', 'Hybrid (Office & Home)', 'Part-Time', 'Self-Employed / Business', 'Homemaker', 'Student', 'Retired', 'Not Currently Working']]] }] },
    move: { t: 'Movement', s: 'How you move, and what gets in the way', n: 11, m: 5, k: ['#E5891A', '#FDF0DE', '#B86B0C', '#E8891C', '#BF6D0B'],
      b: 'A snapshot of how active you are, the ways you like to move, and the things that get in the way, so we can build around your life.',
      c: [['steps', 'Current Activity'], ['steps', 'Daily Movement & Sitting'], ['run', 'Pain & Physical Comfort']],
      f: ['Think about a normal week for you, not your best week.', 'It’s all taps and sliders, quick and honest is best.', 'Pause anytime and resume right where you left off.'],
      pic: 'a/pic-shoe-1.png', left: 5, pq: [{ q: [['How would you describe your activity on most days?', ['Mostly sitting', 'Lightly active', 'Moderately active', 'Very active']],   /* Move and Mind questions: stand-ins until we have the app's */
        ['How many days a week do you exercise?', ['None', '1–2 days', '3–4 days', '5 or more days']], ['What kind of movement do you enjoy?', ['Walking', 'Yoga', 'Gym', 'Sports', 'Dancing', 'None yet']]] }] } };
  const PIL = { nut: 'eat', phy: 'move', hab: 'mind', psy: 'mind' };
  const S = (d, c = '#7A5AF8', w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = { smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9.5 9.5h.01M14.5 9.5h.01"/>', star: '<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8Z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>', moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z"/>',
    doc: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>', ruler: '<rect x="2.5" y="8.5" width="19" height="7" rx="1.5"/><path d="M6.5 8.5v3M10 8.5v2M13.5 8.5v3M17 8.5v2"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    pen: '<path d="M4 20l4-1 10-10-3-3L5 16Z"/>', run: '<circle cx="14" cy="4.5" r="1.8"/><path d="M8 21l3-6 3 2v4M7 12l3-3 4 1 2 4h3"/>', fork: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',
    steps: '<path d="M8 3c1.7 0 2.5 2 2.5 4.5S9.5 12 8 12 5.5 10 5.5 7.5 6.3 3 8 3ZM6 14h4v2a2 2 0 0 1-4 0ZM16 8c1.7 0 2.5 2 2.5 4.5S17.5 17 16 17s-2.5-2-2.5-4.5S14.3 8 16 8ZM14 19h4v.5a2 2 0 0 1-4 0Z"/>',
    hist: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6M3.5 4v4h4"/><path d="M12 7.5V12l3 2"/>', pause: '<path d="M9 6v12M15 6v12"/>' };
  const BK = S('<path d="M20 12H4m6-6-6 6 6 6"/>', '#101828', 1.8), X = S('<path d="m7 7 10 10M17 7 7 17"/>', '#fff', 2.2), ARR = S('<path d="M5 12h14m-5-5 5 5-5 5"/>', 'currentColor', 2.2);
  const COIN = '../home-new/a/flicoin-icon.png';
  const st = document.createElement('style');
  st.textContent = `
  .asx, .asx * { box-sizing: border-box; } .asx button { font-family: inherit; cursor: pointer; }
  .asc { position: fixed; inset: 0; z-index: 2147482400; max-width: 390px; margin: 0 auto; background: rgba(16,24,40,.45); opacity: 0; transition: opacity .25s ease-out; } .asc.on { opacity: 1; }
  .ash { position: absolute; left: 0; right: 0; bottom: 0; max-height: 90%; overflow-y: auto; padding: 24px 20px 28px; border-radius: 24px 24px 0 0; background: #fff; font-family: Roboto, sans-serif; transform: translateY(100%); transition: transform .32s cubic-bezier(.2,.8,.2,1); }
  .asc.on .ash { transform: none; }
  .ash .x { position: absolute; right: 16px; top: 16px; width: 32px; height: 32px; border: 0; border-radius: 50%; background: #98A2B3; display: grid; place-items: center; } .ash .x svg { width: 16px; height: 16px; }
  .ash h3 { margin: 0 44px 8px 0; font: 700 20px/28px Roboto, sans-serif; color: #101828; } .ash p { margin: 0; font: 400 15px/22px Roboto, sans-serif; color: #475467; }
  .ash .fc { display: inline-flex; align-items: center; gap: 6px; margin-top: 14px; padding: 5px 12px 5px 6px; border-radius: 999px; background: linear-gradient(90deg, #FFF8E0, #FEF1C7); box-shadow: inset 0 0 0 1px #FDE8A4; font: 600 13px/18px Roboto, sans-serif; color: #7A5A00; } .ash .fc img { width: 20px; height: 20px; }
  .ash .go { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 48px; margin-top: 22px; border: 0; border-radius: 12px; background: #299D6B; box-shadow: 0 6px 0 #2A805A; color: #fff; font: 600 16px Roboto, sans-serif; } .ash .go svg { width: 18px; height: 18px; }
  .ash .gh { display: block; width: 100%; height: 48px; margin-top: 18px; border: 1px solid #299D6B; border-radius: 12px; background: #fff; box-shadow: 0 5px 0 #D1FADF; color: #299D6B; font: 600 16px Roboto, sans-serif; }   /* the secondary depth button */
  .asp { position: fixed; inset: 0; z-index: 2147482450; max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; background: #F5F6F8; padding-top: 54px; font-family: Roboto, sans-serif; color: #101828; transform: translateX(100%); transition: transform .34s cubic-bezier(.2,.8,.2,1); } .asp.on { transform: none; }
  .asp .hd { flex: none; display: flex; align-items: flex-start; gap: 14px; padding: 12px 20px 14px 16px; background: #fff; border-bottom: 1px solid #EAECF0; }
  .asp .hd button { border: 0; background: none; padding: 4px; margin-top: 2px; display: grid; } .asp .hd button svg { width: 24px; height: 24px; }
  .asp .hd b { display: block; font: 700 22px/28px Roboto, sans-serif; } .asp .hd small { display: block; margin-top: 2px; font: 500 13px/18px Roboto, sans-serif; color: #667085; } .asp .hd em { margin-left: auto; padding-top: 4px; font: 600 14px Roboto, sans-serif; font-style: normal; color: var(--ac); }
  .asp .bd { flex: 1; overflow-y: auto; padding: 20px 18px 24px; }
  .asp .akb { display: flex; gap: 12px; align-items: flex-start; } .asp .akb img { width: 28px; height: 32px; flex: none; margin-top: 2px; }
  .asp .akb p { flex: 1; min-width: 0; margin: 0; padding: 14px 16px; border: 1px solid #EAECF0; border-radius: 18px; background: #fff; font: 400 15px/22px Roboto, sans-serif; color: #667085; }
  .asp .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 20px; } .asp .tiles div { padding: 16px 8px; border: 1px solid #EAECF0; border-radius: 16px; background: #fff; text-align: center; font: 700 15px/20px Roboto, sans-serif; }
  .asp .tiles svg { display: block; width: 22px; height: 22px; margin: 0 auto 8px; }
  .asp h4 { margin: 28px 0 14px; font: 700 20px/26px Roboto, sans-serif; }
  .asp .chips { margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; } .asp .chips span { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 999px; background: var(--cb); color: var(--ct); font: 600 14px/18px Roboto, sans-serif; } .asp .chips svg { width: 16px; height: 16px; }
  .asp ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 14px; } .asp li { display: grid; grid-template-columns: 30px 1fr; gap: 12px; font: 400 15px/22px Roboto, sans-serif; color: #667085; }
  .asp li > i { width: 30px; height: 30px; border-radius: 50%; background: var(--cb); color: var(--ct); display: grid; place-items: center; font: 600 14px Roboto, sans-serif; font-style: normal; } .asp li b { color: #101828; font-weight: 600; }
  .asp .earn { display: inline-flex; align-items: center; gap: 8px; margin-top: 22px; padding: 6px 14px 6px 8px; border-radius: 999px; background: linear-gradient(#fff, #fff) padding-box, linear-gradient(90deg, #299D6B, #E7C144) border-box; border: 2px solid transparent; font: 600 14px/18px Roboto, sans-serif; } .asp .earn img { width: 20px; height: 20px; }
  .asp .ft { flex: none; padding: 12px 18px 24px; background: #F5F6F8; }
  .asp .pp { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 50px; border: 0; border-radius: 12px; background: var(--bt); box-shadow: 0 6px 0 var(--bd); color: #fff; font: 500 17px Roboto, sans-serif; } .asp .pp svg { width: 18px; height: 18px; }
  .asp .pp:disabled { background: #D0D5DD; box-shadow: 0 6px 0 #B9C0CB; }
  /* the check-in, the app's Kaira chat (15 Dec): pause, title, answer count; part bars, part chip, time left; questions as Kaira bubbles, options as cards, answers as dark pills */
  .asp .chh { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; background: #fff; border-bottom: 1px solid #EAECF0; }
  .asp .pz { width: 40px; height: 40px; border-radius: 50%; border: 1px solid #EAECF0; background: #fff; display: grid; place-items: center; } .asp .pz svg { width: 18px; height: 18px; }
  .asp .ctt { display: flex; align-items: center; gap: 8px; font: 700 19px/24px Roboto, sans-serif; } .asp .ctt img { width: 24px; height: 27px; }
  .asp .stk { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; background: #E3F4EB; color: #1E7A50; font: 700 15px Roboto, sans-serif; } .asp .stk svg { width: 13px; height: 13px; }
  .asp .cpg { flex: none; padding: 12px 16px; background: #fff; border-bottom: 1px solid #EAECF0; }
  .asp .segs { display: flex; gap: 4px; } .asp .segs i { flex: 1; height: 6px; border-radius: 3px; background: #EAECF0; position: relative; overflow: hidden; } .asp .segs i b { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 3px; background: var(--bt); transition: width .4s cubic-bezier(.2,.8,.2,1); }
  .asp .prw { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; } .asp .pch { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; background: var(--cb); color: var(--ct); font: 700 15px Roboto, sans-serif; } .asp .pch svg { width: 14px; height: 14px; }
  .asp .plf { font: 500 13px Roboto, sans-serif; color: #98A2B3; }
  .asp .cht { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
  .asp .kq { display: flex; gap: 10px; align-items: flex-start; margin-top: 4px; } .asp .kq img { width: 24px; height: 27px; flex: none; margin-top: 4px; } .asp .kq p { margin: 0; padding: 10px 14px; border: 1px solid #EAECF0; border-radius: 16px; background: #fff; font: 400 16px/22px Roboto, sans-serif; color: #101828; }
  .asp .ua { align-self: flex-end; display: inline-flex; align-items: center; gap: 10px; max-width: 85%; padding: 9px 14px; border: 0; border-radius: 14px; background: #101828; color: #fff; font: 500 15px/21px Roboto, sans-serif; text-align: left; } .asp .ua svg { width: 13px; height: 13px; flex: none; opacity: .6; }
  .asp .opt { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 16px; border: 1.5px solid #EAECF0; border-radius: 14px; background: #fff; text-align: left; font: 600 15px/21px Roboto, sans-serif; color: #101828; }
  .asp .opt i { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #D0D5DD; flex: none; transition: border .15s ease-out; } .asp .opt.sel { border-color: var(--bt); } .asp .opt.sel i { border: 6px solid var(--bt); }
  .asp .scl5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; } .asp .scl5 button { height: 56px; border: 1.5px solid #EAECF0; border-radius: 16px; background: #fff; font: 600 20px Roboto, sans-serif; color: #98A2B3; } .asp .scl5 button.sel { border-color: var(--bt); background: var(--cb); color: var(--ct); }
  .asp .sclb { display: flex; justify-content: space-between; font: 500 13px Roboto, sans-serif; color: #98A2B3; }
  .asp .thx { color: var(--ct) !important; font-weight: 600 !important; }
  .asp .skp { flex: none; display: flex; align-items: center; justify-content: center; gap: 8px; margin: 0 0 10px; border: 0; background: none; font: 700 16px Roboto, sans-serif; color: var(--bt); } .asp .skp svg { width: 14px; height: 14px; }
  .asp .ask { flex: none; margin: 0 12px 16px; padding: 12px 14px 10px; border: 1px solid #EAECF0; border-radius: 20px; background: #fff; } .asp .ask p { margin: 0 0 8px; font: 400 15px Roboto, sans-serif; color: #98A2B3; }
  .asp .ask > div { display: flex; align-items: center; justify-content: space-between; } .asp .ask span { display: flex; gap: 8px; } .asp .ask i { width: 34px; height: 34px; border-radius: 50%; border: 1px solid #EAECF0; display: grid; place-items: center; } .asp .ask i.s { border: 0; background: #F2F4F7; } .asp .ask svg { width: 17px; height: 17px; }
  .asp .spl { position: absolute; inset: 0; z-index: 5; background: color-mix(in srgb, var(--cb) 90%, transparent); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; transition: opacity .45s ease-out; }
  .asp .spl small { font: 700 15px Roboto, sans-serif; letter-spacing: 1.6px; color: var(--ct); } .asp .spl span { width: 84px; height: 84px; border-radius: 24px; background: #fff; box-shadow: 0 12px 28px color-mix(in srgb, var(--bt) 22%, transparent); display: grid; place-items: center; } .asp .spl span svg { width: 30px; height: 30px; } .asp .spl b { font: 800 28px Roboto, sans-serif; text-align: center; } .asp .spl p { margin: -8px 32px 0; text-align: center; font: 400 17px/24px Roboto, sans-serif; color: var(--ct); }
  /* Periodic Coach Assessment: where Pause lands; continue, start another, published */
  .asp .hh { flex: none; padding: 12px 18px 14px; background: #fff; border-bottom: 1px solid #EAECF0; } .asp .hh b { display: block; font: 700 22px/28px Roboto, sans-serif; } .asp .hh small { font: 500 13px Roboto, sans-serif; color: #667085; }
  .asp h5 { margin: 18px 0 12px; font: 800 24px/30px Roboto, sans-serif; display: flex; justify-content: space-between; align-items: center; } .asp h5 svg { width: 22px; height: 22px; }
  .asp .hc { display: flex; align-items: center; gap: 14px; width: 100%; margin-bottom: 10px; padding: 14px 16px; border: 1px solid #EAECF0; border-radius: 20px; background: #fff; text-align: left; } .asp .hc.cur { border-color: #A6DCC2; }
  .asp .hc .im { width: 52px; height: 52px; flex: none; border-radius: 12px; border: 1px solid #EAECF0; box-shadow: 2px 3px 0 #DCE4FB; display: grid; place-items: center; background: #fff; } .asp .hc .im img { width: 38px; height: 38px; object-fit: contain; }
  .asp .hc b { font: 700 18px/23px Roboto, sans-serif; color: #101828; white-space: nowrap; } .asp .hc em { margin-left: 8px; padding: 3px 10px; border-radius: 999px; font: 700 14px Roboto, sans-serif; font-style: normal; } .asp .hc small { display: block; margin-top: 2px; font: 400 15px Roboto, sans-serif; color: #667085; } .asp .hc .cv { margin-left: auto; width: 18px; height: 18px; flex: none; }
  .asp .t3 { flex: none; display: flex; padding: 8px 0 18px; border-top: 1px solid #EAECF0; background: #fff; } .asp .t3 button { flex: 1; border: 0; background: none; display: grid; justify-items: center; gap: 4px; font: 600 13px Roboto, sans-serif; color: #98A2B3; } .asp .t3 svg { width: 26px; height: 26px; } .asp .t3 .on { color: #299D6B; }
  .asp .pe { margin-top: 40px; text-align: center; font: 400 15px/22px Roboto, sans-serif; color: #667085; } .asp .pe svg { display: block; width: 26px; height: 26px; margin: 0 auto 10px; }
  /* Assessment Submitted */
  .asp .hd.sb { align-items: center; } .asp .hd.sb b { font-size: 19px; }
  .asp .sub { display: flex; gap: 12px; padding: 16px; border: 1px solid #C5EBD6; border-radius: 16px; background: #ECF8F1; } .asp .sck { width: 30px; height: 30px; flex: none; border-radius: 8px; background: #2E9E6F; display: grid; place-items: center; } .asp .sck svg { width: 16px; height: 16px; }
  .asp .sub b { display: block; font: 700 16px/21px Roboto, sans-serif; color: #101828; } .asp .sub p { margin: 6px 0 0; font: 400 13.5px/19px Roboto, sans-serif; color: #667085; } .asp .earn.sm { margin-top: 6px; padding: 3px 10px 3px 6px; font-size: 13px; } .asp .earn.sm img { width: 16px; height: 16px; }
  .asp .nxt { padding: 16px; border: 1px solid #EAECF0; border-radius: 16px; background: #fff; } .asp .nxt .who { display: flex; gap: 12px; } .asp .nxt .av { width: 40px; height: 40px; flex: none; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #F97066; }
  .asp .nxt .avp { width: 40px; height: 40px; flex: none; border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 1px #EAECF0; display: grid; place-items: center; } .asp .nxt .avp img { width: 28px; height: 28px; object-fit: contain; }
  .asp .nxt b { display: block; font: 700 16px/21px Roboto, sans-serif; color: #101828; } .asp .nxt p { margin: 2px 0 0; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .asp .tip { display: flex; gap: 10px; margin-top: 14px; padding: 12px; border-radius: 12px; background: #F9FAFB; font: 400 14px/20px Roboto, sans-serif; color: #667085; } .asp .tip svg { width: 16px; height: 16px; flex: none; margin-top: 2px; }
  .asp .hlp { margin: -6px 0 12px; font: 400 14px/20px Roboto, sans-serif; color: #667085; }
  .asp .askc { display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #EAECF0; border-radius: 16px; background: #fff; } .asp .askc textarea { border: 0; resize: none; outline: none; font: 400 15px/21px Roboto, sans-serif; color: #101828; background: none; } .asp .askc textarea::placeholder { color: #98A2B3; }
  .asp .aq { margin: 0; padding: 8px 12px; border-radius: 10px; background: var(--cb); color: var(--ct); font: 500 14px/19px Roboto, sans-serif; }
  .asp .addq { align-self: flex-end; padding: 7px 12px; border: 0; border-radius: 10px; background: #F2F4F7; font: 600 13px Roboto, sans-serif; color: #475467; }
  .asp .dn { padding-top: 56px; text-align: center; } .asp .dn .ck { width: 64px; height: 64px; margin: 0 auto 18px; border-radius: 50%; background: var(--cb); display: grid; place-items: center; } .asp .dn .ck svg { width: 30px; height: 30px; }
  .asp .dn h2 { margin: 0; font: 700 24px/30px Roboto, sans-serif; } .asp .dn p { margin: 8px 0 0; font: 400 15px/22px Roboto, sans-serif; color: #667085; }`;
  document.head.append(st);
  const book = (k, cb) => { const go = () => window.openCoachBook(k, cb); window.openCoachBook ? go() : setTimeout(go, 300); };
  function sheet(k, cb) {
    const p = P[PIL[k]], el = document.createElement('div'); el.className = 'asx asc';
    el.innerHTML = `<div class="ash" role="dialog" aria-label="Get an earlier coach appointment"><button class="x" data-ax aria-label="Close">${X}</button>
      <h3>Get an earlier coach appointment</h3><p>Take a short assessment first. Your coach gets to know your health and goals before the call, and you may get an earlier slot. Takes about ${p.m} min.</p>
      <span class="fc"><img src="${COIN}" alt="">Complete it and earn 50 FlipCoins</span>
      <button class="go" data-at>Take assessment ${ARR}</button><button class="gh" data-an>Continue without assessment</button></div>`;
    document.body.append(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    const close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 320); };
    el.addEventListener('click', e => {
      if (e.target === el || e.target.closest('[data-ax]')) return close();
      if (e.target.closest('[data-at]')) { close(); return setTimeout(() => run(PIL[k], () => book(k, cb), 1), 250); }
      if (e.target.closest('[data-an]')) { close(); return setTimeout(() => book(k, cb), 250); }
    });
  }
  // intro → Part 1 splash → Kaira chat (first part's questions) → All done; Pause → Periodic Coach Assessment
  const KA = '<img src="../home-new/a/kaira.svg" alt="">', PEN = S('<path d="M4 20l4-1 10-10-3-3L5 16Z"/>', '#fff', 2), CHV = S('<path d="m9 6 6 6-6 6"/>', '#98A2B3', 2);
  const DOCP = S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>', '#101828', 2);
  const COA = new URLSearchParams(location.search).get('coa') !== '0';
  const WHO = { mind: { p: 'Mind', n: 'Himval Pandya', img: '../home-new/a/coach-hab.jpg', on: true }, eat: { p: 'Eat', n: 'Vrushali Atavale', img: '../home-new/a/coach-1.jpg', pic: 'a/pic-nutrition.png', on: COA },
    move: { p: 'Move', n: 'Bhavan Bhavsar', img: '../home-new/a/coach-4.jpg', pic: 'a/pic-movement.png', on: COA } };
  const TAG = { eat: ['#E3F4EB', '#1E7A50'], move: ['#FDF0DE', '#B86B0C'], mind: ['#EFEDFB', '#5B45D6'] };
  function run(pk, done, toBook) {
    const p = P[pk], el = document.createElement('div'); el.className = 'asx asp'; el.style.cssText = `--ac:${p.k[0]};--cb:${p.k[1]};--ct:${p.k[2]};--bt:${p.k[3]};--bd:${p.k[4]}`;
    let md = 'intro', tab = 'a'; const ans = [], qs = [];
    const head = () => `<div class="hd"><button data-ab aria-label="Back">${BK}</button><div><b>${p.t}</b><small>${p.s}</small></div></div>`;
    const Q = p.pq.flatMap((pt, pi) => pt.q.map(q => ({ pi, t: q[0], o: q[1] })));   // every question, with its part
    const lbl = (q, v) => v == null ? 'Skipped' : q.o === 'sc' ? AG[v] : q.o[v];
    const chat = () => {
      const n = ans.length, cur = n < Q.length ? Q[n].pi : Q[n - 1].pi, parts = p.c.length, left = Math.max(1, p.left - (n ? 1 : 0) - Math.floor(n / 6));
      const inPart = Q.filter(q => q.pi === cur).length, doneIn = Q.slice(0, n).filter(q => q.pi === cur).length;
      let h = '';
      for (let i = 0; i <= Math.min(n, Q.length - 1); i++) {
        if (i > 0 && Q[i].pi !== Q[i - 1].pi) h += `<div class="kq">${KA}<p class="thx">Nice, thanks for being honest.</p></div>`;
        h += `<div class="kq">${KA}<p>${Q[i].t}</p></div>`;
        if (i < n) h += `<button class="ua" data-ed="${i}">${lbl(Q[i], ans[i])}${Q[i].pi === cur ? PEN : ''}</button>`;
      }
      if (n < Q.length) h += Q[n].o === 'sc' ? `<div class="scl5">${[0, 1, 2, 3, 4].map(v => `<button data-o="${v}" aria-label="${AG[v]}">${v + 1}</button>`).join('')}</div><div class="sclb"><span>Strongly disagree</span><span>Strongly agree</span></div>`
        : Q[n].o.map((o, j) => `<button class="opt" data-o="${j}"><i></i>${o}</button>`).join('');
      return `<div class="chh"><button class="pz" data-pz aria-label="Pause">${S(IC.pause, '#344054', 2.2)}</button><span class="ctt">${KA}${p.t}</span><span class="stk">${S('<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"/>', 'currentColor', 2.2)}${ans.filter(v => v != null).length}</span></div>
        <div class="cpg"><div class="segs">${p.c.map((x, j) => `<i><b style="width:${j < cur ? 100 : j === cur && doneIn ? Math.max(12, doneIn / inPart * 100) : 0}%"></b></i>`).join('')}</div>
        <div class="prw"><span class="pch">${S('<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>', 'currentColor', 2)}${p.c[cur][1]}${S('<path d="m6 9 6 6 6-6"/>', 'currentColor', 2)}</span><span class="plf">Part ${cur + 1}/${parts} · ~${left} min left</span></div></div>
        <div class="cht">${h}</div>${p.skip && n < Q.length ? `<button class="skp" data-skp>${S('<path d="m7 5 8 7-8 7ZM18 5v14"/>', 'currentColor', 1.8)}Skip this section</button>` : ''}<div class="ask"><p>Ask Kaira anything...</p><div>${S('<path d="M12 5v14M5 12h14"/>', '#101828', 2)}<span><i>${S('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', '#101828', 1.8)}</i><i class="s">${S('<path d="m4 12 16-8-6 16-2-7Z"/>', '#98A2B3', 1.8)}</i></span></div></div>`;
    };
    const hub = () => {
      const card = (k, cur) => { const q = P[k], t = TAG[k]; return `<button class="hc ${cur ? 'cur' : ''}" data-hk="${k}"><span class="im"><img src="${q.pic}" alt=""></span><span><b>${q.t}</b><em style="background:${t[0]};color:${t[1]}">Baseline</em><small>${cur ? 'Tue Dec 15' : `~${q.m} min`}</small></span><span class="cv">${CHV}</span></button>`; };
      const T = (k, l, ic) => `<button class="${tab === k ? 'on' : ''}" data-tb="${k}">${S(ic, tab === k ? '#299D6B' : '#98A2B3', 1.8)}${l}</button>`;
      return `<div class="hh"><b>Periodic Coach Assessment</b><small>Understanding your progress in detail.</small></div><div class="bd">` +
        (tab === 'a' ? `<h5>Continue where you left off</h5>${card(pk, 1)}<h5>Start a check-in</h5>${['eat', 'move', 'mind'].filter(k => k !== pk).map(k => card(k)).join('')}`
          : `<h5>Published${S('<path d="M4 7h16M7 12h10M10 17h4"/>', '#101828', 2)}</h5><p class="pe">${S('<path d="M12 15V4m-4 4 4-4 4 4M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>', '#98A2B3', 1.8)}Published check-ins will show up here.</p>`) +
        `</div><div class="t3">${T('x', 'Back', '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m13 9-3 3 3 3"/>')}${T('a', 'Assessment', '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10l1.5 1.5 2.5-2.5M8.5 15.5l1.5 1.5 2.5-2.5M14.5 11h1.5M14.5 16h1.5"/>')}${T('p', 'Published', '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 9h7M8.5 13h4"/><circle cx="16.5" cy="17.5" r="3"/>')}</div>`;
    };
    const draw = () => {
      if (md === 'intro') el.innerHTML = head() + `<div class="bd"><div class="akb"><img src="../home-new/a/kaira.svg" alt=""><p>${p.b}</p></div>
        <div class="tiles"><div>${S(IC.hist, p.k[0])}${p.n} questions</div><div>${S(IC.clock, p.k[0])}~${p.m} min</div><div>${S(IC.pause, p.k[0])}Pause anytime</div></div>
        <h4>What we’ll cover</h4><div class="chips">${p.c.map(([ic, l]) => `<span>${S(IC[ic], p.k[2], 1.6)}${l}</span>`).join('')}</div>
        <h4>Why this matters before your call</h4><ol>
          <li><i>1</i><span><b>Your coach starts with context, not questions.</b> Instead of spending half your call on background, they turn up already knowing where you are.</span></li>
          <li><i>2</i><span><b>The plan gets built around your real life.</b> What you say here is what makes the difference between a plan that fits your week and one that ignores it.</span></li>
          <li><i>3</i><span><b>Honest beats impressive.</b> There are no right answers and nothing here is a test. The more real your answers, the more useful the plan.</span></li></ol>
        <h4>Before you start</h4><ol>${p.f.map((t, n) => `<li><i>${n + 1}</i><span>${t}</span></li>`).join('')}</ol>
        <span class="earn"><img src="${COIN}" alt="">Earn 50 Flipcoins on completion</span></div><div class="ft"><button class="pp" data-an>Begin check-in</button></div>`;
      else if (md === 'chat') { el.innerHTML = chat(); const c = el.querySelector('.cht'); c.scrollTop = c.scrollHeight; }
      else if (md === 'hub') el.innerHTML = hub();
      else { const co = WHO[pk], on = co.on;   // Assessment Submitted, as the app shows it (15 Dec)
        el.innerHTML = `<div class="hd sb"><button data-ab aria-label="Back">${BK}</button><div><b>Assessment Submitted</b></div></div><div class="bd">
        <div class="sub"><span class="sck">${S('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '#fff', 2.6)}</span><div><b>Your ${co.p} assessment has been submitted.</b><span class="earn sm"><img src="${COIN}" alt="">+50 Flipcoins</span><p>Will be credited to you after coach reviews your assessment during consultation.</p></div></div>
        <h4>What happens next</h4><div class="nxt"><div class="who">${on ? `<img class="av" src="${co.img}" alt="">` : `<span class="avp"><img src="${co.pic}" alt=""></span>`}<div><b>${on ? co.n : `Your ${co.p} Coach`} will review</b><p>Your assessment will be reviewed during the upcoming consultation call, and will be published after the consultation is completed.</p></div></div>
          <div class="tip">${S('<path d="M5 5h14v10H9l-4 4Z"/>', '#667085', 1.6)}<span>Book a coach consultation to discuss your assessment and get personalised guidance.</span></div></div>
        <h4>Ask your coach</h4><p class="hlp">Add questions or concerns here. They’ll be attached to your report so ${on ? co.n.split(' ')[0] : 'your coach'} can prepare before your call.</p>
        <div class="askc">${qs.map(t => `<p class="aq">${t}</p>`).join('')}<textarea placeholder="e.g. Can we discuss my sleep and stress together?" rows="2"></textarea><button class="addq" data-aq>+ Add question</button></div></div>
        <div class="ft"><button class="pp" data-af>${toBook ? 'Book Appointment' : 'Done'}</button></div>`; }
    };
    const splash = k => { const d = document.createElement('div'); d.className = 'spl'; const sub = p.pq[k] && p.pq[k].sub;
      d.innerHTML = `<small>PART ${k + 1} OF ${p.c.length}</small><span>${p.dark ? DOCP : S(IC[p.c[k][0]], p.k[0], 1.8)}</span><b>${p.c[k][1]}</b>${sub ? `<p>${sub}</p>` : ''}`; el.append(d);
      setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 450); }, 1500); };
    const close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 360); };
    el.addEventListener('click', e => {
      const t = e.target, c = x => t.closest(x);
      if (c('[data-ab]')) return close();
      if (c('[data-an]')) { md = 'chat'; draw(); return splash(0); }
      const step = () => { const n = ans.length; if (n === Q.length) return setTimeout(() => { md = 'done'; draw(); }, 600); draw(); if (Q[n].pi !== Q[n - 1].pi) splash(Q[n].pi); };   // a new part opens with its splash
      const o = c('[data-o]'); if (o) { o.classList.add('sel'); setTimeout(() => { ans.push(+o.dataset.o); step(); }, 220); return; }
      if (c('[data-skp]')) { const pi = Q[ans.length].pi; while (ans.length < Q.length && Q[ans.length].pi === pi) ans.push(null); return step(); }
      const ed = c('[data-ed]'); if (ed) { ans.length = +ed.dataset.ed; return draw(); }   // the pencil: answer it again
      if (c('[data-pz]')) { md = 'hub'; tab = 'a'; return draw(); }
      const tb = c('[data-tb]'); if (tb) { if (tb.dataset.tb === 'x') return close(); tab = tb.dataset.tb; return draw(); }
      const hk = c('[data-hk]'); if (hk) { if (hk.dataset.hk === pk) { md = 'chat'; return draw(); } close(); return setTimeout(() => run(hk.dataset.hk, done, toBook), 300); }
      if (c('[data-aq]')) { const ta = el.querySelector('.askc textarea'), v = ta.value.trim(); if (v) { qs.push(v); draw(); } return; }
      if (c('[data-af]')) { close(); setTimeout(done, 320); }
    });
    draw(); document.body.append(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
  }
  window.openCoachAssess = sheet;
  window.openAssessOnly = (pk, cb) => run(pk, cb, 0);
  window.openAssessThenBook = (pk, cb) => run(pk, cb, 1);
})();
