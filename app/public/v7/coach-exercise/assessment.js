/* View assessment: a right-side panel over the exercise plan builder.
   Everything the live exercise-assessment page does is kept:
   - Assessment (New) and (Old)
   - New: Shared profile, Baseline, Follow-ups, and "Show unanswered questions"
   - Old: Select Disease and Select Assessment
   The CTA sits at the top right, beside the X. Sample answers match the live baseline. */
(function () {
  var CSS = [
    ".stepper .vass{position:absolute;right:72px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border:1px solid #299D6B;border-radius:10px;background:#fff;color:#24895e;font:600 13.5px Onest,sans-serif;cursor:pointer}",
    ".stepper .vass:hover{background:#e6f3ec}.stepper .vass svg{width:16px;height:16px}",
    "@media (max-width:760px){.stepper .vass{position:static;transform:none;order:-1;height:36px;padding:0 10px}}",
    ".asx-scrim{position:fixed;inset:0;z-index:120;background:rgba(16,24,40,.28);opacity:0;pointer-events:none;transition:opacity .2s ease-out}",
    ".asx-scrim.on{opacity:1;pointer-events:auto}",
    ".asx{position:fixed;top:0;right:0;bottom:0;z-index:121;width:min(520px,100vw);background:#fff;box-shadow:-12px 0 32px rgba(16,24,40,.12);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .24s cubic-bezier(.2,.7,.2,1);font-family:Onest,sans-serif;color:#101828}",
    ".asx.on{transform:none}",
    /* on a phone the panel is a bottom sheet: 90% of the screen, rounded top, title top left, round X top right, no drag handle */
    "@media (max-width:760px){.asx{top:auto;left:0;width:100%;height:90vh;height:90dvh;border-radius:20px 20px 0 0;box-shadow:0 -12px 32px rgba(16,24,40,.16);transform:translateY(100%)}.asx.on{transform:none}.asx-hd{border-radius:20px 20px 0 0;padding:18px 16px 12px 20px}.asx-bar{padding:0 8px}.asx-bd{padding:14px 16px 28px}.asx-x{width:40px;height:40px}.asx-tabs{flex:1;min-width:0}.asx-tabs button{flex:1 1 0;min-width:0;padding:8px 2px 2px;font-size:12.5px;letter-spacing:-.01em;white-space:nowrap}.asx-meta{align-items:flex-start;flex-wrap:wrap;gap:8px}.asx-meta>span:first-child{white-space:nowrap}.asx-meta .asx-sw{margin-left:auto}}",
    ".asx-hd{display:flex;align-items:flex-start;gap:12px;padding:20px 20px 16px 24px;background:linear-gradient(180deg,#EAF6EF 0%,#F6FBF8 100%)}",
    ".asx-hd h2{flex:1;margin:0;font:600 18px/24px Onest,sans-serif}.asx-hd h2 small{display:block;margin-top:2px;font:400 13px/18px Onest,sans-serif;color:#667085}",
    ".asx-x{width:36px;height:36px;border:0;border-radius:999px;background:#fff;color:#344054;cursor:pointer;display:grid;place-items:center}.asx-x:hover{background:#f2f4f7}.asx-x:focus{outline:none}.asx-x:focus-visible{outline:2px solid #299D6B;outline-offset:2px}.asx-x svg{width:20px;height:20px}",
    ".asx-ver{display:inline-flex;padding:3px;border-radius:10px;background:#fff;border:1px solid #DCEFE4;margin-top:2px}",
    ".asx-ver button{height:30px;padding:0 12px;border:0;border-radius:8px;background:none;font:500 13px Onest,sans-serif;color:#475467;cursor:pointer}",
    ".asx-ver button[aria-pressed=true]{background:#E6F3EC;color:#1F7A52;font-weight:600}",
    ".asx-bar{display:flex;align-items:center;gap:12px;padding:0 12px;background:#F6FBF8;border-bottom:1px solid #DCEFE4}",
    /* text tabs on a grey track: every tab has a line under it, so each reads as a slot you can pick; the picked one's line is green */
    ".asx-tabs{display:flex;gap:0}",
    ".asx-tabs button{position:relative;height:auto;margin-bottom:4px;padding:8px 16px 2px;line-height:20px;border:0;background:none;font:500 14px Onest,sans-serif;color:#475467;cursor:pointer;transition:color .15s ease-out}",
    ".asx-tabs button::after{content:'';position:absolute;left:0;right:0;bottom:-5px;height:2px;background:#D3DCE3;transition:background .15s ease-out}",
    ".asx-tabs button:hover{color:#1F7A52}.asx-tabs button:hover::after{background:#9FD5B9}",
    ".asx-tabs button[aria-selected=true]{color:#1F7A52;font-weight:600}",
    ".asx-tabs button[aria-selected=true]::after{height:3px;bottom:-6px;border-radius:2px;background:#299D6B}",
    ".asx-tabs button:focus{outline:none}.asx-tabs button:focus-visible{outline:2px solid #299D6B;outline-offset:2px}",
    ".asx-sw{display:inline-flex;align-items:center;gap:8px;font:500 12.5px Onest,sans-serif;color:#475467;cursor:pointer;white-space:nowrap}",
    ".asx-sw input{appearance:none;-webkit-appearance:none;position:relative;width:32px;height:18px;margin:0;border-radius:999px;background:#d0d5dd;cursor:pointer;transition:background .15s}",
    ".asx-sw input::after{content:'';position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.2);transition:transform .15s}",
    ".asx-sw input:checked{background:#299D6B}.asx-sw input:checked::after{transform:translateX(14px)}",
    ".asx-bd{flex:1;min-height:0;overflow:auto;padding:16px 24px 32px}",
    ".asx-meta{display:flex;align-items:center;gap:12px;margin:0 0 14px;font-size:13px;color:#667085}",
    ".asx-meta small{display:block;margin-top:2px;font-size:12.5px;color:#98a2b3}.asx-meta .pub{color:#1F7A52;font-weight:600}.asx-meta .asx-sw{margin-left:auto}",
    /* a slim bar above the sections: how much was answered on the left, the toggle that reveals the rest on the right */
    ".asx-tool{display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:8px 12px;border-radius:10px;background:#F7F8FE;border:1px solid #E3E6F8;font-size:13px;color:#475467}",
    ".asx-tool b{color:#101828;font-weight:600}.asx-tool .asx-sw{margin-left:auto}",
    ".asx-meta b{font-size:15px;color:#101828;margin-right:4px}",
    ".asx-chip{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:999px;font-size:12px;font-weight:500;background:#f2f4f7;color:#344054}.asx-chip.ok{background:#e6f3ec;color:#24895e}",
    ".asx-sec{margin-bottom:12px;border:1px solid #E3E6F8;border-radius:14px;overflow:hidden;background:#fff}",
    ".asx-sec summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;font-weight:600;font-size:14px;background:linear-gradient(90deg,#ECEFFC 0%,#F7F8FE 100%)}",
    ".asx-sec summary::-webkit-details-marker{display:none}",
    ".asx-sec summary i{margin-left:auto;padding:2px 8px;border-radius:999px;background:#fff;border:1px solid #DADEF7;font-style:normal;font-weight:600;font-size:11.5px;color:#4F5BB5}",
    ".asx-sec summary::after{content:'';width:8px;height:8px;border-right:1.6px solid #667085;border-bottom:1.6px solid #667085;transform:rotate(45deg);margin:-3px 2px 0 4px;transition:transform .15s}",
    ".asx-sec[open] summary::after{transform:rotate(-135deg);margin-top:3px}",
    ".asx-qa{padding:10px 14px;border-top:1px solid #f2f4f7}",
    ".asx-q{font-size:12.5px;line-height:18px;color:#667085}",
    ".asx-a{margin-top:2px;font-size:14px;line-height:20px;font-weight:600;color:#101828}",
    ".asx-a.none{font-weight:400;font-style:italic;color:#98a2b3}",
    ".asx-note{margin-bottom:12px;padding:12px 14px;border-radius:14px;background:#FFF8E0;border:1px solid #F3DE92}",
    ".asx-note.in{background:#FFF8E0;border-color:#F3DE92}.asx-note.in h4{color:#8A6F1C}",
    ".asx-note h4{margin:0 0 4px;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#8A6F1C}",
    ".asx-note p{margin:0;font-size:14px;line-height:20px;color:#101828;white-space:pre-line}",
    ".asx-fh{margin-bottom:16px;padding:16px;border-radius:16px;background:linear-gradient(135deg,#E9F6EF 0%,#F1F3FD 100%);border:1px solid #DCEBE3}",
    ".asx-ftabs{display:flex;gap:8px;margin-bottom:12px}",
    ".asx-ftabs button{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:8px 14px;border:1px solid #e4e7ec;border-radius:10px;background:#fff;font-family:Onest,sans-serif;cursor:pointer;text-align:left;transition:border-color .15s ease-out,background .15s ease-out}",
    ".asx-ftabs button b{font-size:13.5px;font-weight:600;color:#344054}.asx-ftabs button small{font-size:12px;color:#98a2b3}",
    ".asx-ftabs button:hover{border-color:#9FD5B9}",
    ".asx-ftabs button[aria-selected=true]{border-color:#299D6B;background:#F1F9F4;box-shadow:inset 0 -2px 0 #299D6B}.asx-ftabs button[aria-selected=true] b{color:#1F7A52}.asx-ftabs button[aria-selected=true] small{color:#3E8F68}",
    ".fh-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.fh-n{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#1F7A52}",
    ".fh-pub{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;background:#fff;font-size:12px;font-weight:600;color:#1F7A52}.fh-pub i{width:6px;height:6px;border-radius:50%;background:#299D6B}",
    ".fh-date{margin-top:6px;font-size:20px;line-height:26px;font-weight:700;color:#101828}.fh-by{margin-top:2px;font-size:12.5px;color:#667085}",
    ".fh-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}",
    ".fh-stats div{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.85)}.fh-stats b{display:block;font-size:20px;line-height:24px;font-weight:700;color:#475467;font-variant-numeric:tabular-nums}.fh-stats span{font-size:12px;color:#667085}",
    ".fh-stats .up b{color:#1F7A52}.fh-stats .chg b{color:#4F5BB5}",
    ".asx-mv.no{background:#FFF3E0;color:#B54708}",
    ".asx-sec summary i.part{background:#FFF3E0;border-color:#F8D8A8;color:#B54708}",
    ".asx-fsel{display:flex;gap:8px;margin-bottom:12px}.asx-fsel button{height:30px;padding:0 12px;border:1px solid #d0d5dd;border-radius:999px;background:#fff;font:500 13px Onest,sans-serif;color:#344054}.asx-fsel button.on{border-color:#299D6B;background:#E6F3EC;color:#1F7A52;font-weight:600}",
    ".asx-gain{margin:0 0 14px;padding:10px 12px;border-radius:10px;background:#EAF6EF;font-size:13px;color:#1F7A52}.asx-gain b{font-weight:700}",
    ".asx-fa{display:flex;align-items:flex-start;gap:10px}.asx-fa .asx-a{flex:1}",
    ".asx-mv{flex-shrink:0;margin-top:2px;padding:2px 8px;border-radius:999px;font-size:11.5px;font-weight:600}.asx-mv.up{background:#E6F3EC;color:#1F7A52}.asx-mv.same{background:#F2F4F7;color:#475467}.asx-mv.chg{background:#F3F4FD;color:#4F5BB5}",
    ".asx-was{margin-top:2px;font-size:12.5px;color:#98a2b3}",
    ".asx-empty{margin-top:8px;padding:36px 20px;border-radius:16px;background:linear-gradient(180deg,#F1F9F4,#fff);text-align:center;color:#667085;font-size:14px}.asx-empty b{display:block;margin-bottom:4px;color:#101828;font-size:15px}",
    ".asx-empty .dc{width:48px;height:48px;margin:0 auto 12px;border-radius:50%;background:#DFF2E7;color:#299D6B;display:grid;place-items:center}.asx-empty .dc svg{width:22px;height:22px}",
    ".asx-old{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}",
    ".asx-old label{display:block;font-size:12px;font-weight:600;color:#475467;margin-bottom:6px}",
    ".asx-old select{width:100%;height:40px;padding:0 10px;border:1px solid #d0d5dd;border-radius:10px;background:#fff;font:500 14px Onest,sans-serif;color:#101828}"
  ].join("\n");

  /* the live baseline, section by section; "" is an unanswered question */
  var BASE = [
    ["Current activity", [
      ["On how many days in a typical week do you get at least 30 minutes of physical activity?", "5–7 days"],
      ["About how much time do you spend exercising in a typical week?", "1–2.5 hours"],
      ["What types of exercise or physical activity do you usually do?", "Walking, Cycling, Strength training"],
      ["About how many steps do you usually take in a day?", "7,500–9,999"],
      ["In a typical week, on how many days do you do strength or resistance training?", "2 days"]]],
    ["Daily movement and sitting", [
      ["On a typical day, how many hours do you spend sitting?", "8–10 hours"],
      ["How often do you take a short movement break after sitting for a while?", "Every 2 hours"],
      ["How often do you take a 10–15 minute walk after a meal?", "Often"],
      ["How often do you choose the stairs instead of the lift?", "Most of the time"],
      ["Which of these everyday movement habits do you follow?", "I do household chores for 30+ minutes a day, I take a 10+ minute walk after meals, I take a standing or walking break every hour"]]],
    ["Flexibility and balance", [
      ["How long can you stand on one leg with your eyes open?", "30 seconds"],
      ["When you reach one hand over your shoulder and the other behind your back, how far apart are your hands?", "40 cm"],
      ["When doing the knee-to-wall test, how far can your toes be from the wall while keeping your heel on the floor?", "20 cm"]]],
    ["Strength and fitness", [
      ["How many push-ups can you complete in 60 seconds?", "60 reps"],
      ["How many squats can you complete in 60 seconds?", "40 reps"],
      ["How many jumping jacks can you complete in 60 seconds?", "40 reps"],
      ["How long can you hold a plank?", "40 seconds"]]],
    ["Pain and physical comfort", [
      ["Are you currently experiencing any pain, or have you had any pain in the past 7 days?", "No"],
      ["Where is the pain, and how strong is it?", ""]]],
    ["Barriers and support", [
      ["What makes it difficult for you to stay active regularly?", "Exercise is too expensive"],
      ["What would help you exercise more regularly?", "A walking plan, A gym-based plan"],
      ["How confident are you that you can exercise for at least 30 minutes on most days of the week?", "5"]]],
    ["Exercise goals", [
      ["Which health goals would you like to work on?", "Improve blood sugar"],
      ["How much exercise would you like to aim for each week?", "150 minutes"],
      ["What daily step goal would you like to aim for?", "10,000 steps"],
      ["What weight would you like to work towards?", "40 kg"]]],
    ["Exercise preferences", [
      ["How much time can you realistically set aside for exercise each day?", "45 minutes"],
      ["How many days a week would you realistically like to exercise?", "3 days"],
      ["Where would you prefer to exercise?", "At home"],
      ["When do you prefer to exercise?", "Afternoon"],
      ["What kind of workout support would you prefer?", "Yoga sessions"],
      ["Which areas of your body would you like to focus on?", "Arms"],
      ["What exercise equipment do you have access to?", "Dumbbells"],
      ["Any medical advice to avoid certain exercises?", ""]]]
  ];
  var NOTES = [["Coach review", "gfjv"], ["Coach notes", "ygugjhj hjrbwhjr3k"]];
  /* follow-up 1, published on the live portal for this test patient (7 Dec 2026), questions word for word. Each row: question, answer now, the baseline answer, and
     how it moved: "up" better, "same", "chg" different but not better or worse. Sections with no baseline are new in follow-ups. */
  var FU = { name: "Follow-up 1", date: "7 Dec 2026", base: "26 Nov", gap: "11 days", sections: [
    ["Current activity", [
      ["On how many days in a typical week do you get at least 30 minutes of physical activity?", "5–7 days", "5–7 days", "same"],
      ["About how much time do you spend exercising in a typical week?", "2.5–5 hours", "1–2.5 hours", "up"],
      ["What types of exercise or physical activity do you usually do?", "Walking, Strength training, Yoga / Pilates", "Walking, Cycling, Strength training", "chg"],
      ["About how many steps do you usually take in a day?", "10,000+", "7,500–9,999", "up"],
      ["In a typical week, on how many days do you do strength or resistance training?", "3 or more days", "2 days", "up"]]],
    ["Daily movement and sitting", [
      ["On a typical day, how many hours do you spend sitting?", "6–8 hours", "8–10 hours", "up"],
      ["How often do you take a short movement break after sitting for a while?", "About every hour", "Every 2 hours", "up"],
      ["How often do you take a 10–15 minute walk after a meal?", "After most meals", "Often", "up"],
      ["How often do you choose the stairs instead of the lift?", "Always", "Most of the time", "up"],
      ["Which of these everyday movement habits do you follow?", "Takes the stairs, household chores 30+ min, 10+ min walk after meals", "Household chores 30+ min, 10+ min walk after meals, standing break every hour", "chg"]]],
    ["Pain and physical comfort", [
      ["Are you currently experiencing any pain, or have you had any pain in the past 7 days?", "No", "No", "same"]]],
    ["Flexibility and balance", [
      ["How long can you stand on one leg with your eyes open?", "45 seconds", "30 seconds", "up"],
      ["When you reach one hand over your shoulder and the other behind your back, how far apart are your hands?", "30 cm", "40 cm", "up"],
      ["When doing the knee-to-wall test, how far can your toes be from the wall while keeping your heel on the floor?", "22 cm", "20 cm", "up"]]],
    ["Strength and fitness", [
      ["How many push-ups can you complete in 60 seconds?", "65 reps", "60 reps", "up"],
      ["How many squats can you complete in 60 seconds?", "45 reps", "40 reps", "up"],
      ["How many jumping jacks can you complete in 60 seconds?", "50 reps", "40 reps", "up"],
      ["How long can you hold a plank?", "55 seconds", "40 seconds", "up"]]],
    ["Progress this week", [
      ["Compared with last week, how do you feel overall?", "Better"],
      ["How would you rate your pain this week?", "1"],
      ["Have you experienced any new numbness, tingling, weakness, swelling, or your joint giving way?", "No"],
      ["How many GoodFlip live exercise sessions did you attend in the past 7 days?", "3–4 days"],
      ["How would you rate your energy levels this week?", "4"]]],
    ["Exercise adherence", [
      ["In the last 7 days, on how many days did you complete the exercises as planned?", "5–6 days"],
      ["How much time did you spend exercising in total this week?", "150–299 minutes"],
      ["What made it difficult for you to stay active this week?", "Work commitments"],
      ["What was your average daily step count this week?", "10,000–11,999"]]],
    ["Exercise preferences", [
      ["Would you like to make any changes to your current exercise plan or preferences?", "No"]]]],
    notes: [["Coach review", "Great week. You hit 150+ minutes and your plank went from 40 to 55 seconds. Keep the post-meal walks going."],
      ["Coach notes", "Sitting time down from 8–10 to 6–8 hours. Shoulder reach improved (40 to 30 cm). Work travel is the main barrier; suggest 10 min hotel-room routine."]] };
  /* ponytail: Follow-up 2 is sample data to show switching; only Follow-up 1 exists on the live portal.
     Each row's change is still measured against the baseline. */
  var FU2 = JSON.parse(JSON.stringify(FU));
  FU2.name = "Follow-up 2"; FU2.date = "21 Dec 2026"; FU2.gap = "25 days";
  [[0, 0, "5–7 days", "same"], [1, 0, "6–8 hours", "up"], [3, 0, "50 seconds", "up"], [4, 0, "70 reps", "up"], [4, 3, "60 seconds", "up"],
   [5, 0, "About the same"], [5, 4, "4"], [6, 0, "3–4 days"], [6, 1, "60–149 minutes"], [6, 2, "Work commitments, Low energy"]].forEach(function (c) {
    var r = FU2.sections[c[0]][1][c[1]]; r[1] = c[2]; if (c[3]) r[3] = c[3];
  });
  FU2.notes = [["Coach review", "Strength keeps climbing: 70 push-ups and a 60 second plank. Two busy weeks cut your exercise days to 3–4; aim for 5 again."],
    ["Coach notes", "Adherence dipped with year-end travel. Keep the 10 min hotel-room routine; check energy at the next follow-up."]];
  var FUS = [FU2, FU];   /* newest first */
  /* the Shared Patient Profile: one record the diet, exercise and success coaches all read and edit.
     Sections and wording as on the live portal; answers as filled for the test patient. */
  var SHARED = [
    ["Work and family", [
      ["What is your marital status?", "Single"],
      ["Which of the following best describes your family structure?", "Nuclear (Couple with children)"],
      ["What is your current work status?", "Full-Time (Office)"]]],
    ["Body measurements", [
      ["What is your current weight?", "72 kg"],
      ["What is your height?", "175 cm"],
      ["What is your waist measurement?", "88 cm"],
      ["What is your shirt / kurta size?", "M"],
      ["What is your trouser size?", "L"]]],
    ["Goals", [
      ["What is your primary health goal?", "Manage Blood Sugar"],
      ["What is your weight goal?", "Weight Loss"],
      ["How much weight would you like to lose or gain?", "5 kg"],
      ["Over how many months would you like to work towards this goal?", "6 months"],
      ["What digestive goals do you want to work on?", "Acidity"],
      ["What lifestyle habit would you most like to improve?", "Increase Physical Activity"],
      ["What is your biggest challenge in maintaining a healthy lifestyle?", "Lack of time due to work or family responsibilities"]]],
    ["Medical history: co-morbidities", [
      ["Have you been diagnosed with any of these health conditions?", "Diabetes / Prediabetes"],
      ["Diabetes: what type of diabetes have you been diagnosed with?", "Type 2 diabetes"],
      ["Diabetes: are you currently experiencing any of these symptoms?", "Increased hunger"],
      ["Diabetes: when were you diagnosed, and how was it first identified?", "Early 2026, picked up in a routine HbA1c at an office health check."]]],
    ["Medical history", [
      ["Do you have any medical reports from the last 3 months?", "No reports available"],
      ["Do any of your close blood relatives have a history of any of these conditions?", "Diabetes"],
      ["Have you ever had any major surgery or medical procedure?", "None"]]],
    ["Medication", [
      ["Are you currently taking any medicines or supplements?", "I'm not on any medication"]]],
    ["Lifestyle", [
      ["Which of the following best describes your usual daily physical activity?", "Lightly active: Walk occasionally but do little structured exercise."],
      ["How much liters of water do you consume in a day?", "2–3 litres"],
      ["How many hours do you typically sleep per night?", "7–8 hours"],
      ["How would you rate your usual stress level?", "Moderate"],
      ["How often do you consume alcohol?", "Never"],
      ["Do you currently use tobacco products, including cigarettes or bidis?", "No, never used"]]]
  ];
  function sharedBody() {
    var h = '<div class="asx-meta"><span>Shared by all your coaches</span></div>';
    SHARED.forEach(function (sec, i) {
      h += '<details class="asx-sec"' + (i < 2 ? " open" : "") + '><summary>' + sec[0] + '<i>' + sec[1].length + ' of ' + sec[1].length + '</i></summary>' +
        sec[1].map(function (r) { return '<div class="asx-qa"><div class="asx-q">' + esc(r[0]) + '</div><div class="asx-a">' + esc(r[1]) + '</div></div>'; }).join("") + '</details>';
    });
    return h;
  }
  function fuBody() {
    var FU = FUS[A.fu] || FUS[0];
    /* simple tabs to switch follow-ups, newest first: the name over its date; then the same quiet line as the baseline */
    var h = '<div class="asx-ftabs" role="tablist" aria-label="Follow-ups">' + FUS.map(function (f, k) {
        return '<button role="tab" data-asf="' + k + '" aria-selected="' + (k === (A.fu || 0)) + '"><b>' + f.name + '</b><small>' + f.date + '</small></button>'; }).join("") + '</div>' +
      '<div class="asx-meta"><span><span class="pub">Published</span> ' + FU.date + '<small>Filled by coach</small></span></div>';
    FU.sections.forEach(function (sec, i) {
      h += '<details class="asx-sec"' + (i < 2 ? " open" : "") + '><summary>' + sec[0] + '<i>' + sec[1].length + ' of ' + sec[1].length + '</i></summary>' +
        sec[1].map(function (r) {
          return '<div class="asx-qa"><div class="asx-q">' + esc(r[0]) + '</div><div class="asx-a">' + esc(r[1]) + '</div>' +
            (r[2] ? '<div class="asx-was">Baseline: ' + esc(r[2]) + '</div>' : "") + '</div>';
        }).join("") + '</details>';
    });
    return h + FU.notes.map(function (n, k) { return '<div class="asx-note' + (k ? " in" : "") + '"><h4>' + n[0] + '</h4><p>' + esc(n[1]) + '</p></div>'; }).join("");
  }
  var DISEASES = ["Diabetes", "Hypertension", "PCOS", "Thyroid", "Fatty liver"];

  var A = { ver: "new", tab: "base", unans: false, disease: "Diabetes", fu: 0 };
  var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var scrim = document.createElement("div"); scrim.className = "asx-scrim";
  var pane = document.createElement("aside"); pane.className = "asx"; pane.setAttribute("role", "dialog"); pane.setAttribute("aria-modal", "true"); pane.setAttribute("aria-labelledby", "asx-t");
  document.body.appendChild(scrim); document.body.appendChild(pane);

  function body() {
    if (A.ver === "old") {
      return '<div class="asx-old"><div><label for="asx-dis">Select disease</label><select id="asx-dis">' +
        DISEASES.map(function (d) { return '<option' + (d === A.disease ? " selected" : "") + ">" + d + "</option>"; }).join("") + '</select></div>' +
        '<div><label for="asx-ass">Select assessment</label><select id="asx-ass"><option>Select assessment</option></select></div></div>' +
        '<div class="asx-empty"><div class="dc">' + DOC + '</div><b>No older assessment for ' + esc(A.disease) + '</b>Pick a disease and an assessment to see its answers.</div>';
    }
    /* ?sp=0 shows the empty state, as for a patient whose shared profile is blank */
    if (A.tab === "prof") return new URLSearchParams(location.search).get("sp") === "0" ? '<div class="asx-empty"><div class="dc">' + DOC + '</div><b>No answers recorded yet</b>The shared profile fills in as the care team adds to it.</div>' : sharedBody();
    /* ?fu=0 shows the empty state, as for a patient with no follow-up yet */
    if (A.tab === "fu") return new URLSearchParams(location.search).get("fu") === "0" ? '<div class="asx-empty"><div class="dc">' + DOC + '</div><b>No follow-up assessments yet</b>Follow-ups appear here once the coach records one.</div>' : fuBody();
    /* one quiet line: when and by whom on the left, the unanswered toggle on the right */
    var all = 0, done = 0; BASE.forEach(function (x) { x[1].forEach(function (r) { all++; if (r[1]) done++; }); });
    var h = '<div class="asx-meta"><span><span class="pub">Published</span> 26 Nov 2026<small>Filled by coach</small></span>' + (all > done ?
      '<label class="asx-sw"><input type="checkbox" data-asu' + (A.unans ? " checked" : "") + '>Show ' + (all - done) + ' unanswered</label>' : '') + '</div>';
    BASE.forEach(function (s, i) {
      var rows = s[1].filter(function (r) { return A.unans || r[1]; });
      if (!rows.length) return;
      var answered = s[1].filter(function (r) { return r[1]; }).length;
      h += '<details class="asx-sec"' + (i < 2 ? " open" : "") + '><summary>' + s[0] + '<i' + (answered < s[1].length ? ' class="part"' : '') + '>' + answered + ' of ' + s[1].length + '</i></summary>' +
        rows.map(function (r) { return '<div class="asx-qa"><div class="asx-q">' + esc(r[0]) + '</div><div class="asx-fa"><div class="asx-a' + (r[1] ? "" : " none") + '">' + (r[1] ? esc(r[1]) : "Not answered") + '</div>' + (r[1] ? "" : '<span class="asx-mv no">Unanswered</span>') + '</div></div>'; }).join("") + '</details>';
    });
    return h + NOTES.map(function (n, k) { return '<div class="asx-note' + (k ? " in" : "") + '"><h4>' + n[0] + '</h4><p>' + esc(n[1]) + '</p></div>'; }).join("");
  }
  function draw() {
    var tabs = [["prof", "Shared profile"], ["base", "Baseline"], ["fu", "Follow-ups"]];
    pane.innerHTML = '<div class="asx-hd"><h2 id="asx-t">Exercise assessment<small>Jhon Doe, 60, Male</small></h2>' +
      '<button class="asx-x" data-asx="close" aria-label="Close assessment">' + X + '</button></div>' +
      (A.ver === "new" ? '<div class="asx-bar"><div class="asx-tabs" role="tablist">' + tabs.map(function (t) {
        return '<button role="tab" data-ast="' + t[0] + '" aria-selected="' + (A.tab === t[0]) + '">' + t[1] + '</button>'; }).join("") + '</div></div>' : "") +
      '<div class="asx-bd">' + body() + '</div>';
  }
  var back = null;
  function open() { back = document.activeElement; draw(); scrim.classList.add("on"); pane.classList.add("on"); var x = pane.querySelector(".asx-x"); if (x) x.focus(); }
  function close() { scrim.classList.remove("on"); pane.classList.remove("on"); if (back && back.focus) back.focus(); }

  pane.addEventListener("click", function (e) {
    var t = e.target.closest("[data-asx],[data-asv],[data-ast],[data-asf]"); if (!t) return;
    if (t.dataset.asf) { A.fu = +t.dataset.asf; draw(); return; }
    if (t.dataset.asx) return close();
    if (t.dataset.asv) A.ver = t.dataset.asv;
    if (t.dataset.ast) A.tab = t.dataset.ast;
    draw();
  });
  pane.addEventListener("change", function (e) {
    if (e.target.matches("[data-asu]")) { A.unans = e.target.checked; draw(); }
    if (e.target.id === "asx-dis") { A.disease = e.target.value; draw(); }
  });
  scrim.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && pane.classList.contains("on")) close(); });
  document.addEventListener("click", function (e) { if (e.target.closest(".stepper .vass")) open(); });

  /* the stepper is redrawn on every step change, so the CTA is put back each time */
  function addCta() {
    var sx = document.querySelector(".stepper .sx");
    if (sx && !sx.parentNode.querySelector(".vass")) sx.insertAdjacentHTML("beforebegin", '<button class="vass" type="button">' + DOC + 'View assessment</button>');
  }
  var stp = document.getElementById("stepper");
  if (stp) new MutationObserver(addCta).observe(stp, { childList: true });
  addCta();
})();
