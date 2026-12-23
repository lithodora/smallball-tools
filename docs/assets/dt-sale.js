/* 🏋️ Deluxe Trainer flash sale (Benton, Dec 23 2026: "DT flash sale for $10 just went on for 24h we need to get the alert pushed on
   the DT donation for cards and for growing the game"). SmallBall's own shop lists it: $10 instead of $20, from Dec 23, 6:11 PM to
   Dec 24, 6:11 PM Eastern (play.smallball.com/shop → "sales"). Everything here goes away by itself at END:
   1. fills any <div data-dtsale> on a page (the donate page) with a gold notice;
   2. a small card in the bottom-left corner on the other pages, at most twice per browser, 6 hours apart ("sbc-dtsale": {n, at}).
      It waits for another pop-up to close, slides away after 20 seconds, and ✕ or a tap on it means never again.
   Never on the SBSN, stream, card party, admin or kids' pages. Loaded by sitebar.js, the home page and the donate page. */
(function () {
  if (window.__sbcDt) return; window.__sbcDt = 1;
  var END = Date.parse('2026-12-24T23:11:00Z'), KEY = 'sbc-dtsale', SHOP = 'https://play.smallball.com/#/shop';
  if (Date.now() >= END) return;
  var me = document.currentScript, root = '/';
  try { root = new URL('..', me && me.src ? me.src : location.href).href; } catch (_) { }
  var path = location.pathname.replace(new URL(root, location.href).pathname, '/');
  function left() { var m = Math.max(1, Math.ceil((END - Date.now()) / 60000)); return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min left' : m + ' min left'; }

  function fill() {
    var L = document.querySelectorAll('[data-dtsale]'), over = Date.now() >= END;
    for (var i = 0; i < L.length; i++) {
      if (over) { L[i].innerHTML = ''; continue; }
      if (!L[i].firstChild) L[i].innerHTML = '<div style="margin:18px 0 0;padding:14px 16px;border-radius:14px;background:#fff8ea;color:#0b3a29;border:4px solid #ffe066"><b style="display:block;font-size:22px;line-height:1.25;color:#b3202c">🏋️ Flash sale: Deluxe Trainers are $10, half price</b>' +
        '<div style="margin:4px 0 10px">SmallBall\'s flash sale ends <b>Thu, Dec 24, 6:11 PM Eastern</b> (4:11 PM Mountain): <span data-left></span>. Stock up for your own club, and gift one to <b>club 1552</b> for the future of the game. It goes to an owner who needs it, now or as new owners come in.</div>' +
        '<a href="' + SHOP + '" target="_blank" rel="noopener" style="display:inline-block;background:#b3202c;color:#fff;font-weight:700;text-decoration:none;border-radius:10px;padding:10px 16px">Open SmallBall\'s Ticket Shop</a>' +
        '<div style="margin-top:8px;font-size:14px">You buy from SmallBall itself. No purchase is needed for the card packs or the draw.</div></div>';
      var s = L[i].querySelector('[data-left]'); if (s) s.textContent = left();
    }
  }
  fill(); if (document.querySelector('[data-dtsale]')) { setInterval(fill, 30000); return; }

  if (/^\/(sbsnlive|sbsn|remote|sbsnremote|hit|cards\/party|cards\/gifts|bookie)(\/|$)|\/admin(\/|$)/.test(path)) return;
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { return {}; } }
  function put(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (_) { } }
  var tries = 0;
  function busy() { return document.hidden || document.documentElement.classList.contains('sb-floatcard') || ['sbc-sbsn-live', 'sbcfb-promo', 'sbc-mice-pop'].some(function (i) { return document.getElementById(i); }); }
  function pop() {
    var S = get(); if (Date.now() >= END || S.n >= 2 || (S.at && Date.now() - S.at < 6 * 3600e3)) return;
    if (busy()) { if (++tries < 40) setTimeout(pop, 5000); return; }
    put({ n: (S.n || 0) + 1, at: Date.now() });
    var de = document.documentElement, host = document.createElement('div'); host.id = 'sbc-dtsale';
    var sh = host.attachShadow({ mode: 'open' }), tm = 0;
    sh.innerHTML = '<style>@keyframes i{from{transform:translateX(calc(-100% - 30px));opacity:0}to{transform:none;opacity:1}}*{box-sizing:border-box}' +
      '.p{position:fixed;left:14px;bottom:calc(16px + var(--sbc-lift,0px) + env(safe-area-inset-bottom,0px));z-index:2147483000;width:min(320px,calc(100vw - 28px));padding:12px 30px 12px 14px;border-radius:14px;background:#0b3a29;color:#fff8ea;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 0 2px #ffe066;font:14px/1.4 Barlow,system-ui,sans-serif;animation:i .45s ease-out;transition:transform .45s,opacity .45s}' +
      '.p.out{transform:translateX(calc(-100% - 30px));opacity:0;pointer-events:none}b{display:block;font-size:16px;color:#fde68a}a{display:inline-block;margin-top:8px;background:#facc15;color:#1b1300;font-weight:800;text-decoration:none;border-radius:999px;padding:8px 14px}' +
      '.x{all:unset;position:absolute;right:6px;top:5px;cursor:pointer;color:#94a3b8;font-size:16px;line-height:1;padding:5px}.x:focus-visible,a:focus-visible{outline:2px solid #fff}@media (prefers-reduced-motion:reduce){.p{animation:none;transition:none}}</style>' +
      '<div class="p" role="status"><b>🏋️ Deluxe Trainers are $10</b>Half price until Thu 6:11 PM Eastern. Season of Giving: grab one for you, give one to a new owner.<br><a href="' + root + 'cards/gifts/">🎁 How to give one</a><button type="button" class="x" title="Close" aria-label="Close">✕</button></div>';
    var p = sh.querySelector('.p');
    function gone() { clearTimeout(tm); host.remove(); de.classList.remove('sb-floatcard'); }
    function later(ms) { clearTimeout(tm); tm = setTimeout(function () { p.classList.add('out'); setTimeout(gone, 500); }, ms); }
    function never() { put({ n: 9, at: Date.now() }); }
    p.addEventListener('mouseenter', function () { clearTimeout(tm); }); p.addEventListener('mouseleave', function () { later(6000); }); p.addEventListener('focusin', function () { clearTimeout(tm); });
    sh.querySelector('.x').addEventListener('click', function () { never(); gone(); }); sh.querySelector('a').addEventListener('click', never);
    document.body.appendChild(host); de.classList.add('sb-floatcard'); later(20000);
  }
  setTimeout(pop, 4000);
})();
