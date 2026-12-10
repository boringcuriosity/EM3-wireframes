/* Page slide between lab screens: a new screen comes in from the right over the old one, Back slides it off to the right.
   Cross-document View Transitions (Chrome 126+); other browsers just switch instantly. Load in <head> on every page that takes part.
   Reloads and variation switches (same page, new flags) stay instant. */
(function () {
  const E = 'cubic-bezier(.2,.8,.2,1)', T = '.34s';
  const st = document.createElement('style');
  st.textContent = `
  @view-transition { navigation: auto; }
  ::view-transition-old(root) { animation: ${T} ${E} both slOutL; }
  ::view-transition-new(root) { animation: ${T} ${E} both slInR; }
  html:active-view-transition-type(back)::view-transition-old(root) { z-index: 1; animation-name: slOutR; }
  html:active-view-transition-type(back)::view-transition-new(root) { animation-name: slInL; }
  @keyframes slInR { from { transform: translateX(100%); } }
  @keyframes slOutL { to { transform: translateX(-28%); filter: brightness(.92); } }
  @keyframes slOutR { to { transform: translateX(100%); } }
  @keyframes slInL { from { transform: translateX(-28%); filter: brightness(.92); } }`;
  document.head.append(st);
  addEventListener('pagereveal', e => {
    if (!e.viewTransition) return;
    const a = window.navigation && navigation.activation, from = a && a.from && new URL(a.from.url).pathname;
    if (!a || a.navigationType === 'reload' || from === location.pathname) return e.viewTransition.skipTransition();
    e.viewTransition.types.add(a.navigationType === 'traverse' ? 'back' : 'fwd');
  });
})();
