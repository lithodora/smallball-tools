/* 🏈 SmallBall College Football Playoff sign-up pop-up (Slip, Dec 8). Shows while a playoff school still has an open
   spot (playoff/cfb.json, published by Tournament Central). Not on the playoff page itself. Loaded by sitebar.js and the
   home page. Calmer (Slip, Dec 15): at most once a day (showing it counts), × or "Not now" hides it 7 days, "Claim" 30 days. The Club Kit has the same pop-up. */
(function () {
  if (window.SBCfbPromo) return; window.SBCfbPromo = 1;
  var me = document.currentScript, root = me ? me.src.replace(/assets\/cfb-promo\.js.*$/, '') : '/';
  if (location.pathname.indexOf('/playoff/') >= 0) return;
  var KEY = 'sbcfb_promo_until';
  try { if (Date.now() < Number(localStorage.getItem(KEY) || 0)) return; } catch (e) { }
  function hide(days) { try { localStorage.setItem(KEY, String(Date.now() + days * 864e5)); } catch (e) { } }
  fetch(root + 'playoff/cfb.json?t=' + Math.floor(Date.now() / 300000)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.games) return;
    var size = d.size || 1, open = {}, first = 0;
    d.games.forEach(function (g) {
      if (g.event !== 'playoff' || g.status !== 'signups') return;
      [g.a, g.b].forEach(function (s) { if (s && !s.ph && s.school && (s.clubs || []).length < size) open[s.school] = 1; });
      if (g.kick && (!first || g.kick < first)) first = g.kick;
    });
    var n = Object.keys(open).length; if (!n) return;
    var when = first ? new Date(first).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'America/New_York' }) : '';
    var host = document.createElement('div'); host.id = 'sbcfb-promo';
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    sh.innerHTML = '<style>:host{all:initial}' +
      '.p{position:fixed;left:14px;bottom:calc(16px + var(--sbc-lift,0px) + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;width:min(360px,calc(100vw - 24px));padding:16px 18px;border-radius:16px;' +
      'background:linear-gradient(135deg,#1f2937,#111 60%);color:#fff;border:2px solid #e8b931;box-shadow:0 18px 50px rgba(0,0,0,.45);' +
      'font:15px/1.4 Barlow,system-ui,-apple-system,"Segoe UI",sans-serif;animation:in .35s ease-out}' +
      '@keyframes in{from{transform:translateX(-110%);opacity:0}to{transform:none;opacity:1}}' +
      '.k{color:#e8b931;font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase}.h{font-weight:900;font-size:20px;margin:4px 0 6px;line-height:1.15}' +
      '.s{opacity:.9;font-size:14px}.b{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center}' +
      'a.go{background:#e8b931;color:#111;border-radius:999px;padding:8px 16px;font-weight:800;text-decoration:none}a.go:hover{background:#ffd75e}' +
      'button{background:none;border:0;color:#fff;cursor:pointer;font:inherit}.no{opacity:.75;font-size:14px;padding:8px}.no:hover{opacity:1}' +
      '.x{position:absolute;right:8px;top:6px;font-size:20px;opacity:.7;padding:4px 8px}.x:hover{opacity:1}</style>' +
      '<div class="p" role="dialog" aria-label="SmallBall College Football Playoff sign-up"><button class="x" aria-label="Close">×</button>' +
      '<div class="k">🏈 SBTC · Claims are open</div><div class="h">SmallBall College Football Playoff</div>' +
      '<div class="s">One SmallBall club per school. <b>' + n + ' of 12</b> schools still open' + (when ? ', first games ' + when : '') + '. First come, first served.</div>' +
      '<div class="b"><a class="go" href="' + root + 'playoff/#claim">Claim your school →</a><button class="no">Not now</button></div></div>';
    // One floating card at a time (cleanup Phase 7): the Prize Vault pill on tournament pages steps aside while this shows.
    var de = document.documentElement; function gone() { host.remove(); de.classList.remove('sb-floatcard'); }
    sh.querySelector('.x').onclick = function () { hide(7); gone(); };
    sh.querySelector('.no').onclick = function () { hide(7); gone(); };
    sh.querySelector('.go').onclick = function () { hide(30); };
    // 📍 Every pop-up on the site comes in at the bottom-left corner (Slip, Dec 22), one at a time: this one waits for the SBSN card.
    (function show() {
      if (document.getElementById('sbc-sbsn-live') || document.getElementById('sbc-mice-pop')) return void setTimeout(show, 5000);
      hide(1); document.body.appendChild(host); de.classList.add('sb-floatcard');
    })();
  }).catch(function () { });
})();
