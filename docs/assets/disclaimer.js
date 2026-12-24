/* SmallBall.Club: the "unofficial fan site" line at the bottom of every page (Slip, Dec 23, 2026).
   The site bar (sitebar.js) loads it by itself, so any page with the bar has it. A page without the bar adds:
   <script src="../assets/disclaimer.js" defer></script>
   A page that already has the wording in its own footer marks it data-unofficial and this stays out of the way.
   A page with no site header also gets the bold UNOFFICIAL strip at the top from here (pages with one have it in the header).
   Change the words here AND in those footers (search docs/ for data-unofficial). Check: node tools/disclaimer-check.mjs */
(function () {
  var me = document.currentScript, root = me ? me.src.replace(/assets\/disclaimer\.js.*$/, '') : '/';
  function put() {
    if (window.parent !== window) return;   // inside the kit's side panel or another page's frame: the outer page says it
    if (!document.getElementById('sbk-bar') && !document.getElementById('sbk-unofficial-top') && !document.querySelector('.unoff-top')) {
      var th = document.createElement('div'); th.id = 'sbk-unofficial-top';
      var ts = th.attachShadow ? th.attachShadow({ mode: 'open' }) : th;
      ts.innerHTML = '<style>:host{all:initial;display:block;flex:none;width:100%;align-self:stretch;grid-column:1/-1;position:relative}.unoff-top{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;margin:0;padding:8px 14px;background:#f2b705;color:#0e1b33;font:800 17px/1.2 Barlow,system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center}.unoff-top b{background:#c8102e;color:#fff;font-weight:900;letter-spacing:.06em;padding:5px 10px;border-radius:6px}.unoff-top a{color:#0e1b33;font-size:16px;font-weight:700;text-decoration:none;white-space:normal;padding:0;background:none}.unoff-top a:hover{background:none;color:#0e1b33;text-decoration:underline}.unoff-top u{text-decoration:none}.unoff-top i{display:inline-block;font-style:normal;font-weight:900;background:#0e1b33;color:#fff;padding:5px 10px;border-radius:6px}@media(max-width:640px){.unoff-top{font-size:15px;gap:4px 8px;padding:7px 8px}.unoff-top b{padding:4px 7px}.unoff-top a{font-size:13px;letter-spacing:-.01em}.unoff-top i{padding:3px 6px}.unoff-top u{display:none}}@media(max-width:385px){.unoff-top{font-size:13px}.unoff-top a{font-size:12px}}</style><div class="unoff-top" role="note"><b>UNOFFICIAL</b> <span>Fan site. We are not SmallBall.</span> <a href="https://play.smallball.com/#/shop" target="_blank" rel="noopener"><u>🎟️ </u>Go buy tickets at the <i>OFFICIAL SHOP</i> #GrowTheGame</a></div>';
      document.body.insertBefore(th, document.body.firstChild);
    }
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
