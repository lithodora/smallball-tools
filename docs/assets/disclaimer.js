/* SmallBall.Club: the "unofficial fan site" line at the bottom of every page (Slip, Dec 23, 2026).
   The site bar (sitebar.js) loads it by itself, so any page with the bar has it. A page without the bar adds:
   <script src="../assets/disclaimer.js" defer></script>
   A page that already has the wording in its own footer marks it data-unofficial and this stays out of the way.
   Change the words here AND in those footers (search docs/ for data-unofficial). Check: node tools/disclaimer-check.mjs */
(function () {
  var me = document.currentScript, root = me ? me.src.replace(/assets\/disclaimer\.js.*$/, '') : '/';
  function put() {
    if (window.parent !== window) return;   // inside the kit's side panel or another page's frame: the outer page says it
    if (document.getElementById('sbk-unofficial') || document.querySelector('[data-unofficial]')) return;
    var host = document.createElement('div'); host.id = 'sbk-unofficial'; host.setAttribute('role', 'note');
    host.setAttribute('aria-label', 'Unofficial fan site');
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var css = document.createElement('style');
    // flex/grid lines: some pages lay out <body> itself, so the strip asks for a full row of its own
    css.textContent = ':host{all:initial;display:block;box-sizing:border-box;width:100%;flex:none;align-self:stretch;grid-column:1/-1;clear:both;position:relative;margin-top:28px;background:#0e1b33}' +
      'p{box-sizing:border-box;max-width:1120px;margin:0 auto;padding:16px max(5vw,18px);text-align:center;color:#c3cce0;font:500 14px/1.5 Barlow,system-ui,-apple-system,"Segoe UI",sans-serif}' +
      'b{color:#f4ebd9;font-weight:700}a{color:#f4ebd9;text-decoration:underline;text-underline-offset:2px;white-space:nowrap}a:focus-visible{outline:3px solid #f2b705;outline-offset:3px}';
    var p = document.createElement('p'), b = document.createElement('b'), a = document.createElement('a');
    b.textContent = 'SmallBall.Club is an unofficial fan site.';
    a.href = root + 'privacy/#unofficial'; a.textContent = 'About this site';
    p.appendChild(b); p.appendChild(document.createTextNode(' It isn’t run by, affiliated with or endorsed by SmallBall or the Commish. ')); p.appendChild(a);
    sh.appendChild(css); sh.appendChild(p); document.body.appendChild(host);
  }
  if (document.body && document.readyState !== 'loading') put(); else document.addEventListener('DOMContentLoaded', put);
})();
