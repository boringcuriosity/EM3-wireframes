/* Medicine order, as today's app draws it (v7/medication-order-flow.html, 15 Dec): Initiate Medicine Order on Home → Order Medicine
   (dose ledger) → Initiate Order → order sheet (Upload new / From records, delivery address) → Submit order request → green drop-down,
   dose 1 With pharmacy. Styles are the doc's replica, in a shadow root so Home's CSS and this never meet.
   window.openMedOrder(onSent)   ponytail: one prepaid medicine, three doses; patient details, add address and errors are not drawn. */
(() => {
  const I = '../v7/img/medorder-ref/';
  const CSS = `
.pg{position:fixed;inset:0;z-index:2147482400;max-width:390px;margin:0 auto;display:flex;flex-direction:column;background:#fff;padding-top:54px;font-family:Roboto,sans-serif;letter-spacing:.25px;color:#101828;transform:translateX(100%);transition:transform .34s cubic-bezier(.2,.8,.2,1)}
.pg.on{transform:none} *{box-sizing:border-box} button{font-family:inherit;cursor:pointer}
.hdr{flex:none;display:flex;align-items:center;gap:6.43px;padding:14.33px 17.14px;border-bottom:1px solid #EDF0F2;background:#fff}
.hdr button{border:0;background:none;padding:0;display:grid}.hdr img{width:24px;height:24px}
.hdr span{font:400 17.55px/20px -apple-system,"SF Pro Display",system-ui;color:#1D1B20}
.body{flex:1;overflow-y:auto;padding:17.14px 17.14px 47.76px;display:flex;flex-direction:column;gap:19.11px}
.eyb{font-size:13.17px;color:#667085;margin-bottom:-9.56px}
.sum{background:#fff;border:1px solid #E6E9EC;border-radius:19.75px;padding:16.46px;display:flex;flex-direction:column;gap:14.33px}
.sum .r{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.sum .nm{font:700 17.55px/21.06px Roboto;color:#101828}.sum .st{font-size:13.17px;line-height:15.8px;color:#667085;margin-top:3px}
.prog{display:flex;align-items:center;gap:12.86px}
.bar{flex:1;height:7px;border-radius:99px;background:#EDF0F2;overflow:hidden}.bar i{display:block;height:100%;background:#299D6B;border-radius:99px}
.prog span{font-size:13.17px;color:#667085;white-space:nowrap}
.pill{display:inline-flex;align-items:center;gap:4px;padding:3.58px 8.57px;border-radius:99px;font:700 10.97px/15.36px Roboto;letter-spacing:.3px;white-space:nowrap;flex:none}
.p-default{background:#F2F4F7;color:#667085}.p-success{background:#CBF0E0;color:#299D6B}.p-warning{background:#FDF7D7;color:#938120}
.ban{display:flex;gap:12px;border-radius:13.17px;padding:14.33px;border:1px solid transparent;font-size:13.17px;line-height:17.55px}
.ban img{width:16px;height:16px;flex:none;margin-top:1px}
.b-info{background:#EEF4FF;border-color:#DAE6F8;color:#3B5A85}.ban.cmp{font-size:12.07px;line-height:15.8px}
.dh{font:700 13.17px Roboto;color:#8A939B;letter-spacing:.4px;margin-bottom:-4.78px}
.dose{background:#fff;border:1px solid #E6E9EC;border-radius:17.55px;padding:15.36px;display:flex;flex-direction:column;gap:14.33px}
.dose.av{background:#F7FAF8;border-color:#CBE5D5}.dose.up{opacity:.72}
.dose .r{display:flex;gap:10.71px;align-items:flex-start}
.seq{width:41.69px;height:41.69px;border-radius:12.07px;background:#F2F4F7;color:#667085;font:700 13.17px Roboto;display:grid;place-items:center;flex:none}
.av .seq{background:#E6FAF1;color:#299D6B}
.dose .tt{font:700 15.36px/23.04px Roboto;color:#101828;flex:1}.dose .ln{font-size:13.17px;line-height:15.8px;color:#667085}
.dose .tl{display:flex;justify-content:space-between;gap:8px;align-items:center}
.btn{display:flex;width:100%;align-items:center;justify-content:center;gap:6px;min-height:48.27px;padding:9.55px 15px;border-radius:8.78px;font:700 15.36px Roboto;background:#299D6B;color:#fff;border:1.5px solid #299D6B}
.btn.o{background:#fff;color:#299D6B}.btn:disabled{opacity:.6;cursor:default}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.45);z-index:4}
.sheet{position:absolute;left:0;right:0;bottom:0;z-index:5;background:#fff;border-radius:21.94px 21.94px 0 0;display:flex;flex-direction:column;max-height:92%}
.sheet.full{top:62px}.sheet.up{z-index:7;border-radius:17.14px 17.14px 0 0}.dim.up{z-index:6}
.shh{flex:none;height:54.86px;display:flex;align-items:center;gap:8.57px;padding:0 17.14px;border-bottom:1px solid #EDF0F2;font:700 17.55px Roboto}
.shh button{border:0;background:none;padding:0;display:grid}.shh img{width:24px;height:24px}
.shb{flex:1;overflow-y:auto;padding:19.11px 17.14px 14.33px;display:flex;flex-direction:column;gap:19.11px}
.shf{flex:none;padding:14.33px 17.14px 19px;border-top:1px solid #EDF0F2}
.h3{font:700 15.36px/18.43px Roboto;color:#101828}.req{font:700 13.17px Roboto;color:#E54848}
.help{font-size:13.17px;line-height:17.55px;color:#667085}
.tiles{display:flex;gap:10.71px}
.tile{flex:1;border:1px dashed #C9D0D6;border-radius:15.36px;padding:17.91px 10.71px;background:#FAFBFB;text-align:center;display:flex;flex-direction:column;gap:4px;font-size:13.17px}
.tile b{color:#101828}.tile span{color:#8A939B}
.att{display:flex;align-items:center;gap:10.71px;background:#F7FAF8;border:1px solid #CBE5D5;border-radius:15.36px;padding:13.17px}
.thumb{width:37.3px;height:46.08px;border-radius:6.58px;background:#fff;border:1px solid #E1E6E9;display:grid;place-items:center;font:700 8.78px Roboto;color:#E54848;flex:none}
.thumb.doc{background:#FBF3F2;border-color:#F0DAD8}
.att .f{flex:1;min-width:0}.att .m{font-size:13.17px;color:#667085}
.rm{border:0;background:none;padding:0;font:700 13.17px Roboto;color:#E54848}
.addr{border-top:1px solid #EDF0F2;padding-top:19.11px;display:flex;flex-direction:column;gap:9.55px}
.addr .r{display:flex;justify-content:space-between;align-items:center}
.chg{border:0;background:none;padding:0;font:700 13.17px Roboto;color:#299D6B}
.acard{background:#FAFBFB;border:1px solid #E6E9EC;border-radius:15.36px;padding:14.26px;display:flex;flex-direction:column;gap:5px}
.atag{align-self:flex-start;background:#E6FAF1;border-radius:99px;padding:4.78px 9.64px;font:700 13.17px Roboto;color:#299D6B}
.al{font-size:13.17px;color:#667085}
.note{text-align:center;font-size:13.17px;line-height:17.55px;color:#8A939B}
.rec{display:flex;align-items:center;gap:10.71px;width:100%;border:1px solid #E6E9EC;border-radius:15.36px;padding:14.26px;background:#fff;text-align:left}
.rec .f{flex:1}.rec .chev{font:400 21.94px Roboto;color:#8A939B}
.radio{width:21.94px;height:21.94px;border-radius:50%;border:2px solid #C9D0D6;flex:none;display:grid;place-items:center}
.radio.on{border-color:#299D6B}.radio.on::after{content:"";width:10.97px;height:10.97px;border-radius:50%;background:#299D6B}
.src-row{display:flex;align-items:center;gap:10.71px;width:100%;border:1px solid #E6E9EC;border-radius:15.36px;padding:14.26px;background:#fff;text-align:left}
.well{width:37.3px;height:37.3px;border-radius:8.78px;background:#F5F7F8;display:grid;place-items:center}.well img{width:26px;height:26px}
.toast{position:absolute;left:0;right:0;top:0;z-index:9;background:#1BBB33;color:#fff;padding:52px 18px 14px;font:500 15.36px -apple-system,system-ui;transform:translateY(-100%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.toast.on{transform:none}.toast p{margin:3px 0 0;font:400 13.17px -apple-system,system-ui}`;
  const MED = 'Semaglyn 5mg', REC = [['Prescription', '02 Dec 2026'], ['Rx Dr Mehta', '18 Nov 2026'], ['GLP prescription', '30 Oct 2026']];
  const AD = [['Home', 'Flat 402, Sunrise Towers', 'Near City Mall · 380015'], ['Work', '5th floor, Tatva House', 'SG Highway · 380054']];
  const pill = (l, v) => `<span class="pill p-${v}">${l}</span>`;
  const dose = o => `<div class="dose ${o.c || ''}"><div class="r"><div class="seq">${o.n}</div><div style="flex:1;min-width:0"><div class="tl"><div class="tt">${o.t}</div>${o.p}</div><div class="ln">${MED}</div><div class="ln">${o.s}</div></div></div>${o.cta ? `<button class="btn" data-mo="init">${o.cta}</button>` : ''}</div>`;
  window.openMedOrder = onSent => {
    let sent = 0, sh = null, att = null, ad = 0, busy = 0;
    const host = document.createElement('div'); document.body.append(host); const root = host.attachShadow({ mode: 'open' });   // shadow root: Home's .pill and .btn never reach in
    root.innerHTML = `<style>${CSS}</style><div class="pg"></div>`; const el = root.querySelector('.pg');
    const ledger = () => `<div class="hdr"><button data-mo="back" aria-label="Back"><img src="${I}arrowLeft.svg" alt=""></button><span>Order Medicine</span></div><div class="body">
      <div class="eyb">INCLUDED IN YOUR PROGRAM</div><div class="sum"><div class="r"><div><div class="nm">${MED}</div><div class="st">3 doses prepaid at purchase</div></div>${pill('PREPAID', 'success')}</div><div class="prog"><div class="bar"><i style="width:0"></i></div><span>0 / 3 delivered</span></div></div>
      <div class="ban b-info"><img src="${I}infoCircle.svg" alt=""><div><b>Please note:</b> Your program covers the cost of GLP-1 medication only. If your doctor prescribes any additional medicines, these are not covered under the program and will be charged separately if you choose to purchase them.</div></div>
      <div class="dh">ALL DOSES</div>${sent ? dose({ n: 1, t: 'Dose 1 of 3', p: pill('WITH PHARMACY', 'warning'), s: 'With pharmacy for validation' }) : dose({ n: 1, t: 'Dose 1 of 3', p: pill('AVAILABLE', 'success'), s: 'Prepaid · ready to order', c: 'av', cta: 'Initiate Order' })}
      ${dose({ n: 2, t: 'Dose 2 of 3', p: pill('UPCOMING', 'default'), s: 'Unlocks 9 Jan 2027 · after Dose 1 is delivered', c: 'up' })}${dose({ n: 3, t: 'Dose 3 of 3', p: pill('UPCOMING', 'default'), s: 'Unlocks 8 Feb 2027 · after Dose 2 is delivered', c: 'up' })}</div>`;
    const wrap = (t, icon, act, body, foot) => `<div class="dim" data-mo="${sh === 'order' ? '' : 'noop'}"></div><div class="sheet full"><div class="shh"><button data-mo="${act}" aria-label="${act === 'x' ? 'Close' : 'Back'}"><img src="${I}${icon}" alt=""></button>${t}</div><div class="shb">${body}</div>${foot ? `<div class="shf">${foot}</div>` : ''}</div>`;
    const order = () => {
      const a = AD[ad];
      return wrap('Order dose 1 of 3', 'closeIcon.svg', 'x',
        `<div class="ban b-info cmp"><img src="${I}infoCircle.svg" alt="">This dose is already paid for in your plan. Attach a fresh prescription and confirm your address to release it.</div>
        <div style="display:flex;flex-direction:column;gap:9.55px"><div style="display:flex;gap:6.43px;align-items:baseline"><span class="h3">Prescription</span><span class="req">(Required)</span></div>
        <div class="help">A fresh prescription naming this medicine is needed before our pharmacy partner can process the dose.</div>
        ${att ? `<div class="att"><div class="thumb">PDF</div><div class="f"><div class="h3">${att[0]}</div><div class="m">${att[1]}</div></div><button class="rm" data-mo="rm">Remove</button></div>`
          : '<div class="tiles"><button class="tile" data-mo="upload"><b>Upload new</b><span>PDF or photo</span></button><button class="tile" data-mo="records"><b>From records</b><span>Saved documents</span></button></div>'}</div>
        <div class="addr"><div class="r"><span class="h3">Delivery address</span><button class="chg" data-mo="addr">Change</button></div><div class="acard"><span class="atag">${a[0]}</span><div class="h3">${a[1]}</div><div class="al">${a[2]}</div></div></div>
        <div class="note">Our pharmacy partner validates the prescription before dispatch. You'll be notified on <b>WhatsApp</b>.</div>`,
        `<button class="btn" data-mo="submit" ${att && !busy ? '' : 'disabled'}>${busy ? 'Uploading prescription...' : att ? 'Submit order request' : 'Add prescription to continue'}</button>`);
    };
    const draw = () => {
      let h = ledger();
      if (sh === 'order' || sh === 'upload') h += order();
      if (sh === 'upload') h += `<div class="dim up" data-mo="shut"></div><div class="sheet up"><div class="shh">Upload prescription</div><div class="shb" style="gap:11.94px">${[['camera.svg', 'Camera'], ['gallery.svg', 'Gallery'], ['file.svg', 'File']].map(r => `<button class="src-row" data-mo="pick"><span class="well"><img src="${I}${r[0]}" alt=""></span><span class="h3" style="flex:1">${r[1]}</span><img src="${I}chevronRightGrey.svg" width="17.55" alt=""></button>`).join('')}</div></div>`;
      if (sh === 'records') h += wrap('Choose from records', 'arrowLeft.svg', 'toorder', `<div class="help" style="text-align:center">Choose a document you previously uploaded in Records.</div>` + REC.map((r, i) => `<button class="rec" data-rec="${i}"><div class="thumb doc">DOC</div><div class="f"><div class="h3">${r[0]}</div><div class="al">${r[1]}</div></div><span class="chev">›</span></button>`).join(''));
      if (sh === 'addr') h += wrap('Delivery address', 'arrowLeft.svg', 'toorder', AD.map((a, i) => `<button class="rec" data-ad="${i}" style="${i === ad ? 'border-color:#299D6B' : ''}"><span class="radio ${i === ad ? 'on' : ''}"></span><div class="f" style="display:flex;flex-direction:column;gap:5px"><span class="atag">${a[0]}</span><div class="h3">${a[1]}</div><div class="al">${a[2]}</div></div></button>`).join(''), '<button class="btn o" data-mo="newaddr">Add new address</button>');
      el.innerHTML = h + '<div class="toast"><span>Success</span><p>Request sent to our pharmacy partner for validation.</p></div>';
    };
    el.addEventListener('click', e => {
      const t = e.target, m = (t.closest('[data-mo]') || {}).dataset?.mo, r = t.closest('[data-rec]'), a = t.closest('[data-ad]');
      if (r) { att = [REC[+r.dataset.rec][0], 'From Records · ' + REC[+r.dataset.rec][1]]; sh = 'order'; return draw(); }
      if (a) { ad = +a.dataset.ad; sh = 'order'; return draw(); }
      if (m === 'back') { el.classList.remove('on'); return setTimeout(() => { host.remove(); if (sent && onSent) onSent(); }, 360); }
      if (m === 'init') { sh = 'order'; return draw(); }
      if (m === 'x') { sh = null; return draw(); }   // backdrop does not close the order sheet, only ✕
      if (m === 'upload') { sh = 'upload'; return draw(); }
      if (m === 'shut') { sh = 'order'; return draw(); }
      if (m === 'pick') { sh = 'order'; busy = 1; att = ['Prescription_Dr_Mehta.jpg', 'Uploaded just now']; draw(); return setTimeout(() => { busy = 0; draw(); }, 900); }
      if (m === 'records') { sh = 'records'; return draw(); }
      if (m === 'addr') { sh = 'addr'; return draw(); }
      if (m === 'toorder') { sh = 'order'; return draw(); }
      if (m === 'rm') { att = null; return draw(); }
      if (m === 'newaddr') return window.toast && toast('Not built in the lab yet', 'info');
      if (m === 'submit' && att && !busy) { sh = null; sent = 1; draw(); const ts = el.querySelector('.toast'); requestAnimationFrame(() => ts.classList.add('on')); setTimeout(() => ts.classList.remove('on'), 2000); }
    });
    draw(); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
  };
})();
