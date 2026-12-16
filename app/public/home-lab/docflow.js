/* Visit Health doctor consultation booking for the onboarding lab, drawn as their app shows it (screenshots, 9 Dec):
   Online Consultation (empty) → specialists → Endocrinologist doctors → Select Patient → date → time → Book Consultation
   → Booking Status + Emergency Contact → Online Consultation with the scheduled card. Top-left back closes it; once booked, done() runs.
   Assets in a/onb/doc are cut from those screenshots. Personal details are swapped for Md Shaheer's demo ones. */
(function () {
  const A = 'a/onb/doc/', P = '#7152FF';
  const st = document.createElement('style');
  st.textContent = `
  .dq { position: fixed; inset: 0; z-index: 2147482500; max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; padding-top: 54px; font-family: Inter, -apple-system, Roboto, sans-serif; color: #1D1B3A;
    transform: translateX(100%); transition: transform .34s cubic-bezier(.2,.8,.2,1); } .dq.dqon { transform: none; }
  .dq button { font-family: inherit; cursor: pointer; }
  .dq .dqt { flex: none; display: flex; align-items: center; gap: 18px; height: 50px; padding: 0 18px; font-size: 20px; } .dq .dqt button { border: 0; background: none; padding: 4px; display: grid; } .dq .dqt svg { width: 24px; height: 24px; }
  .dq .dqs { flex: none; padding: 10px 18px 12px; border-bottom: 1px solid #F0F0F3; } .dq .dqs .dqr { display: flex; align-items: center; gap: 14px; font-size: 18px; font-weight: 700; white-space: nowrap; } .dq .dqs .dqr button.dqb { border: 0; background: none; padding: 2px; display: grid; } .dq .dqs svg { width: 18px; height: 18px; }
  .dq .dqmc { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border: 1px solid #E4E4EA; border-radius: 99px; background: #fff; font-size: 13px; font-weight: 600; white-space: nowrap; }
  .dq .dqsr { display: flex; gap: 12px; margin-top: 14px; } .dq .dqsr label { flex: 1; display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 14px; border-radius: 12px; background: #EFF1F5; font-size: 16px; color: #8A8FA0; }
  .dq .dqsr label b { color: #1D1B3A; } .dq .dqsr label i { margin-left: auto; width: 22px; height: 22px; border-radius: 50%; background: #E0E2E8; display: grid; place-items: center; font-style: normal; font-size: 13px; color: #333; }
  .dq .dqsr > span { flex: none; width: 46px; height: 44px; border: 1.5px solid #5B4FD1; border-radius: 10px; display: grid; place-items: center; } .dq .dqsr > span svg { width: 22px; height: 22px; }
  .dq .dqbd { flex: 1; overflow-y: auto; padding-bottom: 20px; } .dq .dqft { flex: none; padding: 10px 16px 28px; }
  .dq .dqp { width: 100%; height: 48px; border: 0; border-radius: 14px; background: ${P}; color: #fff; font-size: 16px; font-weight: 700; } .dq .dqp:disabled { background: #EDEDEF; color: #fff; cursor: default; }
  .dq .dqban { display: flex; align-items: center; margin: 14px 16px 0; padding: 12px 14px; border-radius: 12px; background: ${P}; color: #fff; text-align: left; border: 0; width: calc(100% - 32px); }
  .dq .dqban div { flex: 1; } .dq .dqban b { display: block; font-size: 14px; } .dq .dqban small { display: block; margin-top: 4px; font-size: 13px; font-weight: 600; opacity: .85; } .dq .dqban i { width: 44px; height: 34px; border-left: 1.5px solid rgba(255,255,255,.7); display: grid; place-items: center; font-style: normal; font-size: 18px; }
  .dq .dqem { text-align: center; padding: 34px 24px 0; } .dq .dqem img { width: 216px; } .dq .dqem h3 { margin: 20px 0 14px; font-size: 18px; color: #6046E8; } .dq .dqem p { margin: 0 0 28px; font-size: 14px; line-height: 22px; font-weight: 600; color: #333; }
  .dq .dqlab { margin: 26px 18px 6px; font-size: 14px; letter-spacing: .4px; color: #A3A7B5; font-weight: 600; }
  .dq .dqsp { display: flex; align-items: center; gap: 18px; width: 100%; padding: 18px 18px; border: 0; border-bottom: 1px solid #F0F0F3; background: #fff; text-align: left; font-size: 17px; font-weight: 600; color: #3B3A55; } .dq .dqsp img { width: 40px; height: 40px; object-fit: contain; }
  .dq h4 { margin: 22px 18px 14px; font-size: 17px; font-weight: 700; }
  .dq .dqav { margin: 0 16px; border-radius: 14px; background: #F5F5F7; } .dq .dqav > p { display: flex; align-items: center; gap: 12px; margin: 0; padding: 12px 14px; font-size: 14px; color: #888; } .dq .dqav > p svg { width: 18px; height: 18px; }
  .dq .dqdc { border: 1px solid #E9E9EE; border-radius: 14px; background: #fff; }
  .dq .dqdh { display: flex; align-items: center; gap: 16px; padding: 16px 16px 10px; } .dq .dqdh img { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; } .dq .dqdh div { flex: 1; } .dq .dqdh b { display: block; font-size: 17px; } .dq .dqdh span { display: block; margin-top: 4px; font-size: 14px; color: #6B6B80; } .dq .dqdh i { align-self: flex-start; font-style: normal; font-size: 20px; }
  .dq .dqi { width: 20px; height: 20px; mix-blend-mode: multiply; vertical-align: middle; } .dq .dqtabs .dqi { margin-right: 6px; flex: none; }
  .dq .dqch { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 0 16px 14px; } .dq .dqch span { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 7px 14px; border-radius: 99px; font-size: 14px; color: #555; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .dq .dqpay { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-top: 1px solid #F0F0F3; border-bottom: 1px solid #F0F0F3; font-size: 15px; color: #666; } .dq .dqpay > span { display: inline-flex; align-items: center; white-space: nowrap; } .dq .dqpay img { height: 16px; margin-left: 8px; } .dq .dqpay b { color: #222; } .dq .dqpay s { color: #888; margin: 0 8px; }
  .dq .dqdc .dqp { display: block; width: calc(100% - 32px); margin: 14px 16px 16px; }
  /* sheets */
  .dq .dqsc { position: absolute; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: flex-end; } .dq .dqsh { width: 100%; max-height: 90%; overflow-y: auto; border-radius: 22px 22px 0 0; background: #fff; }
  .dq .dqshh { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-bottom: 1px solid #EEE; font-size: 18px; font-weight: 600; } .dq .dqshh button { margin-left: auto; border: 0; background: none; font-size: 22px; line-height: 1; padding: 2px 4px; color: #333; } .dq .dqshh svg { width: 22px; height: 22px; }
  .dq .dqwarn { margin: 14px; padding: 12px 14px; border-radius: 12px; background: #FFF6E5; font-size: 14px; line-height: 21px; color: #555; }
  .dq .dqpt { display: flex; align-items: center; gap: 16px; width: calc(100% - 28px); margin: 0 14px 14px; padding: 18px; border: 1.5px solid transparent; border-radius: 14px; background: #F7F7F8; text-align: left; } .dq .dqpt.dqsel { border-color: ${P}; background: #F4F1FF; }
  .dq .dqpt img { width: 52px; height: 52px; border-radius: 50%; } .dq .dqpt b { display: block; font-size: 15px; color: #3B3A55; } .dq .dqpt small { font-size: 12px; color: #888; }
  .dq .dqcal { padding: 18px 16px 30px; } .dq .dqcal .dqm { display: flex; align-items: center; justify-content: space-between; font-size: 17px; font-weight: 700; } .dq .dqcal .dqm span { width: 30px; height: 30px; border-radius: 50%; background: #F3F3F8; display: grid; place-items: center; color: #8A80E0; }
  .dq .dqgrid { display: grid; grid-template-columns: repeat(7, 1fr); margin-top: 18px; text-align: center; } .dq .dqgrid em { font-style: normal; font-size: 13px; color: #888; text-decoration: underline dotted; padding-bottom: 12px; }
  .dq .dqgrid button { height: 46px; border: 0; background: #EFEFF2; font-size: 15px; color: #222; } .dq .dqgrid button.dqok { background: #fff; } .dq .dqgrid button.dqout { color: #fff; } .dq .dqgrid button.dqtd { box-shadow: inset 0 -2px 0 ${P}; }
  .dq .dqtabs { display: flex; margin: 14px 18px 0; padding: 6px; border-radius: 12px; background: #F3F2FB; } .dq .dqtabs button { flex: 1; display: flex; align-items: center; justify-content: center; white-space: nowrap; padding: 9px 0; border: 0; border-radius: 9px; background: none; font-size: 15px; color: #333; } .dq .dqtabs button.dqsel { background: #fff; }
  .dq .dqslots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px 30px; padding: 14px 24px 120px; } .dq .dqslots button { height: 40px; border: 1.5px solid transparent; border-radius: 10px; background: #F3F4F7; font-size: 15px; color: #888; } .dq .dqslots button.dqsel { border-color: ${P}; background: #fff; color: #222; font-weight: 600; }
  .dq .dqf { padding: 0 16px; } .dq .dqf h5 { margin: 22px 0 10px; font-size: 17px; font-weight: 700; } .dq .dqf .dqnote { margin: 8px 0 0; font-size: 13px; line-height: 19px; color: #777; }
  .dq .dqaddr { display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #EFF2F5; font-size: 14px; line-height: 21px; } .dq .dqaddr b { display: block; color: #222; } .dq .dqaddr span { color: #888; } .dq .dqaddr svg { flex: none; align-self: center; width: 20px; height: 20px; }
  .dq .dqbox { display: flex; align-items: center; justify-content: space-between; height: 48px; padding: 0 16px; border: 1.5px solid #8A80E0; border-radius: 14px; font-size: 15px; font-weight: 600; } .dq .dqbox em { font-style: normal; color: #5B4FD1; display: inline-flex; gap: 6px; align-items: center; } .dq .dqbox em svg { width: 18px; height: 18px; }
  .dq .dqcp { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; } .dq .dqcp button { position: relative; display: block; height: 140px; padding: 14px 12px; vertical-align: top; border: 1.5px solid #E4E2F6; border-radius: 14px; background: #fff; text-align: left; font-size: 15px; font-weight: 600; color: #5B4FD1; }
  .dq .dqcp button > span { position: absolute; left: 14px; top: 14px; } .dq .dqcp img { position: absolute; right: 12px; bottom: 10px; width: 70px; } .dq .dqcp i { position: absolute; right: 12px; top: 12px; width: 20px; height: 20px; border: 1.5px solid #5B4FD1; border-radius: 5px; } .dq .dqcp .dqsel i { background: #4CC24E; border-color: #4CC24E; }
  .dq .dqcp .dqsel i::after { content: ''; position: absolute; left: 6px; top: 2px; width: 5px; height: 10px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg); }
  .dq .dqdis { margin-top: 22px; padding: 14px 16px; border-radius: 14px; background: #F4F3FC; font-size: 14px; line-height: 21px; color: #555; } .dq .dqdis ol { margin: 8px 0 0; padding-left: 20px; } .dq .dqdis li { margin-bottom: 6px; }
  .dq .dqemc { padding: 14px; } .dq .dqemc .dqinfo { display: flex; gap: 10px; align-items: center; padding: 12px; border-radius: 10px; background: #EFEBFE; font-size: 13px; color: #444; }
  .dq .dqemc label { display: block; margin: 14px 0 8px; font-size: 16px; font-weight: 600; } .dq .dqemc input, .dq .dqemc select { width: 100%; height: 46px; padding: 0 14px; border: 0; border-radius: 12px; background: #F7F8FA; font: 400 15px Inter, -apple-system, Roboto, sans-serif; box-sizing: border-box; outline: 0; } .dq .dqemc select { border: 1px solid #D6D6DC; color: #888; }
  .dq .dqauth { display: flex; gap: 10px; margin: 20px 0 16px; font-size: 13px; line-height: 19px; font-weight: 600; color: #333; } .dq .dqauth input { width: 20px; height: 20px; margin: 0; flex: none; accent-color: ${P}; }
  .dq .dqsk { margin-left: auto; border: 0; background: none; font: 600 14px Georgia, serif !important; color: #777; }
  .dq .dqrow { display: flex; align-items: center; gap: 10px; margin: 0; padding: 7px 16px; font-size: 15px; color: #777; } .dq .dqrow b { color: #222; } .dq .dqrow svg { width: 18px; height: 18px; flex: none; }`;
  document.head.append(st);

  const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="#1D1B3A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m6-6-6 6 6 6"/></svg>';
  const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="#1D1B3A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  const CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="#3D7FE0" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/></svg>';
  const SRCH = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9AA0AE" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
  const PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="#3D7FE0" stroke-width="2" stroke-linejoin="round"><path d="M15 4.5 19.5 9 8 20.5H3.5V16z"/></svg>';
  const SPEC = ['Psychologist', 'Dermatologist', 'General Physician', 'Nutritionist', 'Gynaecologist', 'Sexologist', 'Cardiologist', 'Diabetologist', 'Dentist', 'Endocrinologist', 'ENT', 'Gastroenterologist', 'Oncologist', 'Nephrologist'];
  const DOCS = [
    { id: 'afsal', name: 'Dr. M. Afsal', exp: '24 years exp', yrs: '24years experience', lang: 'English, Hindi, Malayalam, Tamil', deg: 'MBBS, MD, Diploma in Endocrinology, FACE', hos: 'Amal Healthcare - Una', when: 'Available in 30 mins', group: 'Available Now' },
    { id: 'afzal', name: 'Dr. Mohammed Abdul Mujeeb Afzal', exp: '15 years exp', yrs: '15years experience', lang: 'English, Hindi, Urdu, Telugu', deg: 'MBBS, MD, DM Endocrinology', hos: 'Renova Bibi Multi speciality - Hyderabad', when: 'Available from 5PM today.', group: 'Available Later' }];
  const SLOTS = { Morning: ['11:00', '11:15', '11:30', '11:45'], Afternoon: ['2:00', '2:30', '3:00', '3:30'], Evening: ['5:00', '5:30', '6:00'] };
  const TODAY = 9, LAST = 23;   // ponytail: December 2026 is hard-coded, today is 9 Dec, two weeks are bookable
  const ord = d => d + (d % 10 === 1 && d !== 11 ? 'st' : d % 10 === 2 && d !== 12 ? 'nd' : d % 10 === 3 && d !== 13 ? 'rd' : 'th');

  window.openDoc = done => {
    const el = document.createElement('div'); el.className = 'dq'; document.body.append(el);
    let scr = 'empty', sheet = null, doc = DOCS[1], day = 16, part = 'Morning', slot = '11:15', call = 'voice', booked = false, auth = false;
    const top = `<div class="dqt"><button data-x aria-label="Back">${BACK}</button>Doctor Consultation</div>`;
    const sub = (t, extra = '') => `<div class="dqs"><div class="dqr"><button class="dqb" data-b aria-label="Back">${CHEV}</button>${t}${extra}</div>`;
    const myc = `<span class="dqmc"><svg width="16" height="16" viewBox="0 0 24 24" fill="#2D2A5A"><path d="M6 7h12l1 14H5zm3 0a3 3 0 0 1 6 0" stroke="#2D2A5A" stroke-width="2" fill-rule="evenodd"/></svg>My Consults</span>`;
    const banner = `<button class="dqban" data-go="spec"><div><b>Consult doctor on call</b><small>Speak to a doctor online instantly</small></div><i>›</i></button>`;
    const card = (d, btn = true) => `<div class="dqdc"><div class="dqdh"><img src="${A}dr-${d.id}.png" alt=""><div><b>${d.name}</b><span>Endocrinologist</span></div><i>›</i></div>
      <div class="dqch"><span style="background:#FFF4EE"><img class="dqi" src="${A}i-exp.png" alt="">${d.exp}</span><span style="background:#F1F5FD"><img class="dqi" src="${A}i-lang.png" alt="">${d.lang}</span><span style="background:#FDF2F5"><img class="dqi" src="${A}i-deg.png" alt="">${d.deg}</span><span style="background:#EEF9F2"><img class="dqi" src="${A}i-hos.png" alt="">${d.hos}</span></div>
      <div class="dqpay"><span>Paid by<img src="a/onb/gf-mark-2x.png" alt="GoodFlip"></span><span><b>You Pay</b><s>₹600</s><b>₹0</b></span></div>${btn ? `<button class="dqp" data-doc="${d.id}">Consult Now</button>` : ''}</div>`;
    const when = () => `${slot.split(':')[0]}:${slot.split(':')[1]} ${part === 'Morning' ? 'am' : 'pm'}, ${day} Dec 2026`;
    const screens = {
      empty: () => top + sub('Online Consultation', myc) + `</div><div class="dqbd">${banner}<div class="dqem"><img src="${A}empty.png" alt=""><h3>Nothing to see here!</h3><p>No Consultations Booked!.<br>Want to see your previous consultations?</p></div></div><div class="dqft"><button class="dqp" data-no>View Past Consultations</button></div>`,
      spec: () => top + sub('Online consultation') + `<div class="dqsr"><label>${SRCH}Search doctors or specialists</label></div></div><div class="dqbd"><p class="dqlab">COMMON SPECIALISTS</p>${SPEC.map(s => `<button class="dqsp" data-go="list"><img src="${A}${s.toLowerCase().replace(/ /g, '-')}.png" alt="">${s}</button>`).join('')}</div>`,
      list: () => top + sub('Online consultation') + `<div class="dqsr"><label>${SRCH}<b>Endocrinologist</b><i>✕</i></label><span><svg viewBox="0 0 24 24" fill="none" stroke="#5B4FD1" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="15" cy="7" r="2" fill="#fff"/><circle cx="9" cy="12" r="2" fill="#fff"/><circle cx="15" cy="17" r="2" fill="#fff"/></svg></span></div></div>
        <div class="dqbd">${DOCS.map(d => `<h4>${d.group}</h4><div class="dqav"><p>${CLOCK}${d.when}</p>${card(d)}</div>`).join('')}</div>`,
      book: () => top + sub('Book Consultation') + `</div><div class="dqbd"><div class="dqf">
        <h5>Address *</h5><div class="dqaddr"><div><b>Flat 402, Green Glen Layout, Bellandur, Bengaluru, Karnataka 560103</b><span>560103, Flat 402, Green Glen Layout, Bellandur, Outer Ring Road, Bengaluru</span></div>${PEN}</div>
        <p class="dqnote">* This address will be used in the prescription in compliance with medical guidelines.</p>
        <h5>Appointment Time *</h5><div class="dqbox">${when()}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></div>
        <h5>Contact *</h5><div class="dqbox">98765 43210<em>${PEN}Edit</em></div><p class="dqnote">* This contact will be used by the doctor to connect with the patient</p>
        <h5>Call Preference *</h5><div class="dqcp"><button data-call="voice" class="${call === 'voice' ? 'dqsel' : ''}"><span>Voice Call</span><i></i><img src="${A}voice.png" alt=""></button><button data-call="video" class="${call === 'video' ? 'dqsel' : ''}"><span>Video Call</span><i></i><img src="${A}video.png" alt=""></button></div>
        <div class="dqdis"><b>Disclaimer :</b><ol><li>All information shared during consultations remains confidential and protected by our privacy policy. We do not share your data with third parties.</li><li>This service is not for emergencies. In crisis, contact local emergency or seek medical help promptly.</li></ol></div></div></div>
        <div class="dqft"><button class="dqp" data-go="status">Confirm</button></div>`,
      status: () => top + sub('Booking Status') + `</div><div class="dqbd" style="padding:16px"><div class="dqdc"><div class="dqdh"><img src="${A}dr-${doc.id}.png" alt=""><div><b>${doc.name}</b><span>${doc.yrs}</span></div></div><div class="dqch"><span style="background:#F1F1F5"><img class="dqi" src="${A}i-hos.png" alt="">${doc.hos}</span></div></div></div>`,
      sched: () => top + sub('Online Consultation', myc) + `</div><div class="dqbd">${banner}<h4>Scheduled Consultations</h4><div class="dqdc" style="margin:0 16px">
        <div class="dqdh" style="border-bottom:1px solid #F0F0F3;padding-bottom:16px"><img src="${A}dr-${doc.id}.png" alt=""><div><b>${doc.name}</b><span>Endocrinologist</span></div><i style="align-self:center;color:#5B4FD1">›</i></div>
        <div style="padding:10px 0"><p class="dqrow"><svg viewBox="0 0 24 24" fill="none" stroke="#6B5CE7" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/></svg>Patient: <b>Md Shaheer</b></p><p class="dqrow" style="padding-left:24px">Appointment ID: <b>375877</b></p>
        <p class="dqrow"><svg viewBox="0 0 24 24" fill="none" stroke="#4CC24E" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/></svg>Placed On: <b>9th Dec 2026</b></p>
        <p class="dqrow"><svg viewBox="0 0 24 24" fill="none" stroke="#7FC4E8" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/></svg>Appointment On: <b>${ord(day)} Dec 2026</b></p>
        <p class="dqrow"><svg viewBox="0 0 24 24" fill="none" stroke="#4CC24E" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>Scheduled: <b>${slot} ${part === 'Morning' ? 'am' : 'pm'}, ${call === 'voice' ? 'Voice' : 'Video'} Call</b></p></div></div>
        <p style="margin:44px 0 22px;text-align:center;font-size:18px;color:#777">Searching for your previous consultations?</p><div style="padding:0 16px"><button class="dqp" data-no>View Past Consultations</button></div></div>` };
    const sheets = {
      patient: () => `<div class="dqshh"><svg viewBox="0 0 24 24" fill="#C9C0FA"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7z"/></svg>Select Patient<button data-cs aria-label="Close">✕</button></div>
        <div style="background:#F2F2F4;padding:4px 0 10px"><div class="dqwarn">Booking will be cancelled by the doctor if the patient name and the patient taking the consultation are different.</div>
        <button class="dqpt ${sheet.pick ? 'dqsel' : ''}" data-pick><img src="${A}patient.png" alt=""><span><b>Md Shaheer</b><b>30,Male</b><small>98765 43210</small></span></button></div>
        <div style="padding:14px 16px 28px"><button class="dqp" data-sh="date" ${sheet.pick ? '' : 'disabled'}>Next</button></div>`,
      date: () => { let g = '';   // Dec 2026 starts on a Tuesday: Sun 29 and Mon 30 Nov lead in
        [29, 30].forEach(d => g += `<button class="dqout">${d}</button>`);
        for (let d = 1; d <= 31; d++) { const ok = d >= TODAY && d <= LAST; g += `<button class="${ok ? 'dqok' : ''} ${d === TODAY ? 'dqtd' : ''}" ${ok ? `data-day="${d}"` : ''}>${d}</button>`; }
        [1, 2].forEach(d => g += `<button class="dqout">${d}</button>`);
        return `<div class="dqshh"><svg viewBox="0 0 24 24" fill="none" stroke="#7152FF" stroke-width="1.8"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2.5v3M16 2.5v3M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01" stroke-width="2.4" stroke-linecap="round"/></svg>Select Date to Schedule Follow-up<button data-cs aria-label="Close">✕</button></div>
        <div class="dqcal"><div class="dqm"><span>‹</span>December 2026<span>›</span></div><div class="dqgrid">${['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(x => `<em>${x}</em>`).join('')}${g}</div></div>`; },
      time: () => `<div class="dqshh" style="color:#3B3480"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#E6E1FB"/><path d="M12 7v5l-2 2" stroke="#3B3480" stroke-width="2" fill="none" stroke-linecap="round"/></svg>Choose Appointment Time<button data-cs aria-label="Close" style="border:1px solid #EEE!important;border-radius:8px;width:34px;height:34px">✕</button></div>
        <div class="dqtabs">${Object.keys(SLOTS).map(k => `<button data-part="${k}" class="${k === part ? 'dqsel' : ''}"><img class="dqi" src="${A}i-${k.toLowerCase()}.png" alt="">${k}</button>`).join('')}</div>
        <div class="dqslots">${SLOTS[part].map(t => `<button data-slot="${t}" class="${t === slot ? 'dqsel' : ''}">${t === slot ? '✓ ' : ''}${t}</button>`).join('')}</div>
        <div style="padding:14px 16px 28px;border-top:1px solid #F0F0F3"><button class="dqp" data-go="book">Confirm</button></div>`,
      emerg: () => `<div class="dqshh"><svg viewBox="0 0 24 24"><circle cx="10" cy="7" r="4" fill="#C9C0FA"/><path d="M2 21c0-4 4-7 8-7 2 0 3 .3 4 1" fill="#C9C0FA"/><circle cx="18" cy="17" r="4" fill="#6B5CE7"/></svg>Emergency Contact<button class="dqsk" data-go="sched">Skip ›</button></div>
        <div class="dqemc"><div class="dqinfo"><svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#6B5CE7"/><path d="M12 7v6M12 16.5v.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>Emergency contact will only be used in case of any serious cases.</div>
        <label>Name</label><input placeholder="Enter Name"><label>Contact Number</label><input placeholder="Enter Contact Number" inputmode="tel"><label>Relation</label><select><option>Select Relation</option><option>Spouse</option><option>Parent</option><option>Sibling</option><option>Child</option><option>Friend</option></select>
        <label class="dqauth"><input type="checkbox" data-auth ${auth ? 'checked' : ''}>I hereby authorize the doctor to contact the emergency contact person in case of any emergency and to share my and/or my dependant's personal details related to this consultation if required.</label>
        <button class="dqp" data-go="sched" ${auth ? '' : 'disabled'}>Submit</button></div>` };
    const draw = () => { el.innerHTML = screens[scr]() + (sheet ? `<div class="dqsc" data-scrim><div class="dqsh">${sheets[sheet.k]()}</div></div>` : ''); };
    const BACKTO = { spec: 'empty', list: 'spec', book: 'list', status: 'book', sched: 'empty' };
    const close = () => { el.classList.remove('dqon'); setTimeout(() => el.remove(), 360); setTimeout(done, 380); };   // going in and coming back marks it booked, as the diagnostic test does (16 Dec)
    el.addEventListener('click', e => {
      const t = e.target, q = s => t.closest(s);
      if (q('[data-no]')) return;
      if (q('[data-x]')) return close();
      if (q('[data-b]')) { if (scr === 'empty' || scr === 'sched') return close(); scr = BACKTO[scr]; sheet = null; return draw(); }
      if (q('[data-cs]') || (t.matches('[data-scrim]') && sheet.k !== 'emerg')) { sheet = null; return draw(); }
      const d = q('[data-doc]'); if (d) { doc = DOCS.find(x => x.id === d.dataset.doc); sheet = { k: 'patient' }; return draw(); }
      if (q('[data-pick]')) { sheet.pick = true; return draw(); }
      const sh = q('[data-sh]'); if (sh) { sheet = { k: sh.dataset.sh }; return draw(); }
      const dy = q('[data-day]'); if (dy) { day = +dy.dataset.day; sheet = { k: 'time' }; return draw(); }
      const pt = q('[data-part]'); if (pt) { part = pt.dataset.part; slot = SLOTS[part][0]; return draw(); }
      const sl = q('[data-slot]'); if (sl) { slot = sl.dataset.slot; return draw(); }
      const c = q('[data-call]'); if (c) { call = c.dataset.call; return draw(); }
      if (q('[data-auth]')) { auth = t.checked; return draw(); }
      const go = q('[data-go]'); if (go && !go.disabled) { scr = go.dataset.go; sheet = scr === 'status' ? { k: 'emerg' } : null; if (scr === 'sched') booked = true; el.querySelector('.dqbd') && (el.scrollTop = 0); return draw(); }
    });
    draw(); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('dqon')));
  };
})();
