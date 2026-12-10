/* The phone keyboard, drawn like the Ring designs' Edit Ring Name sheet (Figma 3900:6220): iOS light keyboard with the
   suggestion bar, three letter rows, 123 / space / return, the emoji and mic row and the home indicator. It rises when a text
   field takes focus, pushes open sheets up by its height, and its keys type into the field. Email fields get @ and . keys. */
(function () {
  const H = 291;
  const css = `
  .kb { position: fixed; left: 50%; bottom: 0; z-index: 60; width: 100%; max-width: 390px; height: ${H}px; padding: 0 3px; background: #D1D3D9; font-family: -apple-system, "SF Pro Text", Roboto, sans-serif;
    transform: translate(-50%, 100%); transition: transform .3s cubic-bezier(.2,.8,.2,1); user-select: none; -webkit-user-select: none; }
  body.kb-on .kb { transform: translate(-50%, 0); }
  body.kb-on .sheet.on { bottom: ${H}px; max-height: calc(90vh - ${H}px); border-radius: 24px 24px 0 0; }   /* the sheet's top never passes 90% of the screen, keyboard or not */
  body.kb-on .sheet.on .lst { height: auto; max-height: calc(90vh - ${H}px - 160px); }
  .kb .sug { display: flex; height: 44px; align-items: center; } .kb .sug span { flex: 1; text-align: center; font-size: 16px; color: #1D1D1F; } .kb .sug span + span { border-left: 1px solid #B9BBC1; }
  .kb .r { display: flex; justify-content: center; gap: 6px; margin-top: 11px; padding: 0 0; }
  .kb .r:first-of-type { margin-top: 2px; }
  .kb button { height: 42px; flex: 0 0 calc((100% - 54px) / 10); border: 0; border-radius: 5px; background: #fff; box-shadow: 0 1px 0 #898A8D; font: 400 22px/42px -apple-system, Roboto, sans-serif; color: #000; padding: 0; text-align: center; cursor: pointer; }
  .kb button:active { background: #B9BBC1; }
  .kb .r2 { padding: 0 18px; }
  .kb .fn { flex-basis: 42px; background: #ABAFB7; font-size: 16px; display: grid; place-items: center; } .kb .fn svg { width: 22px; height: 22px; }
  .kb .r3 { gap: 6px; } .kb .r3 .gap { flex: 0 0 8px; }
  .kb .r4 button { font-size: 16px; } .kb .r4 .n { flex-basis: 88px; background: #ABAFB7; } .kb .r4 .sp { flex: 1; } .kb .r4 .rt { flex-basis: 88px; background: #ABAFB7; }
  .kb .r4 .ch { flex-basis: 42px; font-size: 20px; }
  .kb .bt { display: flex; justify-content: space-between; align-items: center; height: 46px; padding: 0 28px; } .kb .bt svg { width: 26px; height: 26px; }
  .kb .hi { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; border-radius: 3px; background: #000; transform: translateX(-50%); }`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const row = (keys, cls = '') => `<div class="r ${cls}">${keys.split('').map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>`;
  const kb = document.createElement('div'); kb.className = 'kb'; kb.setAttribute('aria-hidden', 'true');
  kb.innerHTML = `<div class="sug"><span>“I”</span><span>The</span><span>I’m</span></div>` +
    row('qwertyuiop') + row('asdfghjkl', 'r2') +
    `<div class="r r3"><button class="fn" data-k="shift"><svg viewBox="0 0 24 24"><path d="M12 4 3 13h5v7h8v-7h5z" fill="none" stroke="#000" stroke-width="1.6" stroke-linejoin="round"/></svg></button><span class="gap"></span>` +
      'zxcvbnm'.split('').map(k => `<button data-k="${k}">${k}</button>`).join('') +
      `<span class="gap"></span><button class="fn" data-k="del"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><path d="M8 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8l-6-7z"/><path d="m11 9 6 6m0-6-6 6" stroke-linecap="round"/></svg></button></div>` +
    `<div class="r r4"><button class="n" data-k="123">123</button><button class="ch em" data-k="@">@</button><button class="sp" data-k=" ">space</button><button class="ch em" data-k=".">.</button><button class="rt" data-k="ret">return</button></div>` +
    `<div class="bt"><svg viewBox="0 0 24 24" fill="none" stroke="#4A4A4F" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" stroke-linecap="round"/><circle cx="9" cy="10" r=".6" fill="#4A4A4F"/><circle cx="15" cy="10" r=".6" fill="#4A4A4F"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#4A4A4F" stroke-width="1.6" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></div><span class="hi"></span>`;
  document.body.append(kb);
  let field = null, caps = false;
  const isText = el => el && el.tagName === 'INPUT' && !['checkbox', 'radio', 'range', 'button', 'submit'].includes(el.type);
  const show = el => { field = el; document.body.classList.add('kb-on');
    kb.querySelectorAll('.em').forEach(b => b.style.display = el.type === 'email' ? '' : 'none'); };
  document.addEventListener('focusin', e => { if (isText(e.target)) show(e.target); });
  document.addEventListener('focusout', () => setTimeout(() => { if (!isText(document.activeElement)) { document.body.classList.remove('kb-on'); field = null; } }, 0));
  kb.addEventListener('pointerdown', e => e.preventDefault());   // keys never steal focus from the field
  kb.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b || !field) return;
    const k = b.dataset.k, v = field.value, s = field.selectionStart ?? v.length, t = field.selectionEnd ?? v.length;
    const put = (str, a = s, z = t) => { field.value = v.slice(0, a) + str + v.slice(z); field.setSelectionRange(a + str.length, a + str.length); field.dispatchEvent(new Event('input', { bubbles: true })); };
    if (k === 'shift') { caps = !caps; kb.querySelectorAll('.r button[data-k]').forEach(x => { if (x.dataset.k.length === 1 && /[a-z]/i.test(x.dataset.k)) x.textContent = caps ? x.dataset.k.toUpperCase() : x.dataset.k; }); return; }
    if (k === 'del') return s === t ? (s && put('', s - 1, t)) : put('');
    if (k === 'ret') return field.blur();
    if (k === '123') return;
    const ch = k.length === 1 && caps ? k.toUpperCase() : k;
    if (field.maxLength > 0 && v.length >= field.maxLength && s === t) return;
    put(ch);
  });
})();
