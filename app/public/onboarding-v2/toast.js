/* The system toast from Eat (v7/r3/eat.html) and Mind (v7/mind/index.html): top of the screen under the status bar, an icon and one
   line, no buttons. It drops in and lifts away. toast(msg) = success (green tint, tick), toast(msg, 'error') = red tint, cross,
   toast(msg, 'info') = plain white, no icon (for "not built in the lab" notes). */
(function () {
  const st = document.createElement('style');
  st.textContent = `
  .gtoast { position: fixed; left: 50%; top: 62px; transform: translate(-50%, -12px); width: calc(100% - 32px); max-width: 358px; z-index: 90;
    display: flex; align-items: center; gap: 10px; padding: 12px 16px 12px 12px; border-radius: 12px; background: #fff; color: #101828;
    border: 1px solid #D0D5DD; font: 500 14px/20px Roboto, sans-serif;
    box-shadow: 0 10px 15px -3px rgba(16,24,40,.10), 0 4px 6px -4px rgba(16,24,40,.08); opacity: 0; pointer-events: none;
    transition: opacity .24s cubic-bezier(.2,0,0,1), transform .32s cubic-bezier(.16,1,.3,1); }
  .gtoast.on { opacity: 1; transform: translate(-50%, 0); }
  .gtoast span { flex: 1; min-width: 0; }
  .gtoast.info { padding-left: 16px; }
  .gtoast.success { background: #ECFDF3; border-color: #039855; }
  .gtoast.error { background: #FEF3F2; border-color: #D92D20; }
  .gtoast .ti { flex: 0 0 auto; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 9999px; }
  .gtoast.success .ti { background: #039855; } .gtoast.error .ti { background: #D92D20; }
  @media (prefers-reduced-motion: reduce) { .gtoast { transition: opacity .2s linear; transform: translate(-50%, 0); } }`;
  document.head.append(st);
  const ICO = {
    success: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    error: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };
  let el, t;
  window.toast = (msg, type = 'success') => {
    if (!el) { el = document.createElement('div'); el.setAttribute('role', 'status'); document.body.append(el); }
    el.className = 'gtoast ' + type;
    el.innerHTML = (ICO[type] ? '<span class="ti">' + ICO[type] + '</span>' : '') + '<span></span>';
    el.lastChild.textContent = msg;
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    clearTimeout(t); t = setTimeout(() => el.classList.remove('on'), 3000);
  };
})();
