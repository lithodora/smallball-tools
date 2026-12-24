/* SmallBall.Club: the site bar. One line puts the same header on any page:
   <script src="../assets/sitebar.js" defer></script>
   It looks exactly like the header on the home page and guides (stitched seam, SB ball, SmallBall.Club, the menu),
   and draws inside its own box (shadow DOM), so it can't change the page's look and the page can't change its. */
(function () {
  // 🎨 My Look: owners' colors and clan tags on names (assets/looks.js finds them by itself)
  var at = (document.currentScript || {}).src || '';
  if (at && !window.SBLooks) { var lk = document.createElement('script'); lk.src = at.replace(/sitebar\.js.*$/, 'looks.js?v=2'); document.head.appendChild(lk); }
  if (document.getElementById('sbk-bar') || document.querySelector('header.top .brand')) return;
  if (!document.querySelector('link[href*="Alfa+Slab"]')) {
    var fl = document.createElement('link'); fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow+Condensed:ital,wght@1,900&family=Barlow:wght@600&display=swap';
    document.head.appendChild(fl);
  }
  var me = document.currentScript, root = me ? me.src.replace(/assets\/sitebar\.js.*$/, '') : '/';
  var here = location.href.replace(/[#?].*$/, '').replace(/index\.html$/, '');

  // The same top menu as menus.js (TOP there); menus.js swaps these for the drop-downs and marks the page's section.
  var items = [['Play', 'play/'], ['Watch', 'live/'], ['Stats', 'stats/'], ['Community', 'forums/'], ['Club Kit', 'club-kit/'], ['🐭 Support', 'support/']];
  // Pages that belong to a menu item without living under it (bracket pages are SBTC, and so on).
  var also = { 'play/': ['hill/', 'fantasy/', 'league/', 'tournaments/', 't/', 'tournament-kit/', 'vault/', 'playoff/', 'brawl/', 'fun/', 'hit/', 'signup/', 'forum/', 'featured/'],
    'live/': ['booth/', 'sbsnlive/', 'sbsn/', 'hottakes/', 'tonight/', 'broadcast-kit/'], 'stats/': ['realstats/', 'records/', 'history/', 'honor/', 'owners/', 'sky/'],
    'forums/': ['clans/', 'lore/', 'inbox/'], 'club-kit/': ['update/', 'skins/', 'logos/', 'alerts/', 'look/', 'pocket/', 'guides/'] };
  var slab = '"Alfa Slab One",Rockwell,Georgia,serif', body = 'Barlow,system-ui,-apple-system,"Segoe UI",sans-serif';
  var host = document.createElement('div'); host.id = 'sbk-bar';
  var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var css = document.createElement('style');
  css.textContent = ':host{all:initial;display:block;position:relative;z-index:40}' +
    '.seam{height:14px;background:#f4ebd9;position:relative}' +
    '.seam::before,.seam::after{content:"";position:absolute;left:0;right:0;height:3px;background:repeating-linear-gradient(100deg,#c8102e 0 9px,transparent 9px 22px)}' +
    '.seam::before{top:2px}.seam::after{bottom:2px;transform:scaleX(-1)}' +
    '.bg{background:#0e1b33}' +
    '.bar{box-sizing:border-box;max-width:1120px;margin:0 auto;padding:16px max(5vw,18px);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 22px;color:#f4ebd9;font:600 16px/1 ' + body + '}' +
    'a{color:#aab5cd;text-decoration:none;padding:9px 11px;border-radius:999px;white-space:nowrap}' +
    'a:hover{color:#f4ebd9;background:#15264a}a:focus-visible{outline:3px solid #f2b705;outline-offset:3px}' +
    '.brand{display:flex;align-items:center;gap:10px;color:#f4ebd9;font:400 22px/1 ' + slab + ';padding:0}.brand:hover{background:none}' +
    '.unoff{display:block;margin-top:4px;font:800 14px/1 ' + body + ';letter-spacing:.04em;text-transform:uppercase;color:#f2b705}' +
    '.unoff-top{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;margin:0;padding:8px 14px;background:#f2b705;color:#0e1b33;font:800 17px/1.2 ' + body + ';text-align:center}.unoff-top b{background:#c8102e;color:#fff;font-weight:900;letter-spacing:.06em;padding:5px 10px;border-radius:6px}.unoff-top a{color:#0e1b33;font-size:16px;font-weight:700;text-decoration:none;white-space:normal;padding:0;background:none}.unoff-top a:hover{background:none;color:#0e1b33;text-decoration:underline}.unoff-top u{text-decoration:none}.unoff-top i{display:inline-block;font-style:normal;font-weight:900;background:#0e1b33;color:#fff;padding:5px 10px;border-radius:6px}@media(max-width:640px){.unoff-top{font-size:15px;gap:4px 8px;padding:7px 8px}.unoff-top b{padding:4px 7px}.unoff-top a{font-size:13px;letter-spacing:-.01em}.unoff-top i{padding:3px 6px}.unoff-top u{display:none}}@media(max-width:385px){.unoff-top{font-size:13px}.unoff-top a{font-size:12px}}' +
    '.mark{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#f4ebd9;color:#c8102e;font:400 14px/1 ' + slab + ';box-shadow:inset 0 0 0 3px #f4ebd9,inset 0 0 0 5px #c8102e}' +
    'nav{display:flex;flex-wrap:wrap;gap:4px 6px}' +
    '.kit{color:#fff;background:#c8102e}.kit:hover{background:#e01636;color:#fff}' +
    '.on{color:#0e1b33;background:#f4ebd9}.on:hover{color:#0e1b33;background:#fff}' +
    '.sbsn{font:italic 900 1.12em/1 "Barlow Condensed","Arial Narrow",Arial,sans-serif;letter-spacing:.01em}' +
    '.dd{position:relative;display:inline-flex}.ddb{font:inherit;color:#aab5cd;background:none;border:0;padding:9px 11px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;line-height:1}.ddb:hover,.dd.open .ddb{color:#f4ebd9;background:#15264a}.ddb.on,.ddb[aria-current]{color:#0e1b33;background:#f4ebd9}.ddb:focus-visible{outline:3px solid #f2b705;outline-offset:3px}.car{font-size:.75em;opacity:.8}.ddm{position:absolute;top:calc(100% + 6px);left:0;z-index:60;min-width:260px;max-width:min(320px,92vw);background:#0e1b33;border:1px solid #2a3c66;border-radius:12px;padding:6px;box-shadow:0 12px 30px rgba(0,0,0,.45)}.ddm a{display:flex;gap:10px;align-items:flex-start;padding:9px 10px;border-radius:8px;color:#f4ebd9;text-decoration:none;white-space:normal;line-height:1.2}.ddm a:hover,.ddm a:focus-visible{background:#15264a;color:#f4ebd9}.ddm .ic{font-size:18px;line-height:1.1;flex:none}.ddm small{display:block;font:400 13px/1.3 Barlow,system-ui,sans-serif;color:#aab5cd;margin-top:3px}' +
    '.sb{background:#fff;font-weight:800;letter-spacing:.01em;margin-left:4px;border-radius:6px;box-shadow:inset 0 -3px 0 #1d4ed8}.sb:hover{background:#f4ebd9}.sm{color:#c8102e}.bl{color:#1d4ed8}';
  var seam = document.createElement('div'); seam.className = 'seam';
  var bg = document.createElement('div'); bg.className = 'bg';
  var bar = document.createElement('div'); bar.className = 'bar';
  var b = document.createElement('a'); b.className = 'brand'; b.href = root; b.setAttribute('aria-label', 'SmallBall.Club home, unofficial fan site');
  var mk = document.createElement('span'); mk.className = 'mark'; mk.textContent = 'SB'; mk.setAttribute('aria-hidden', 'true');
  var nm = document.createElement('span'), un0 = document.createElement('small'); nm.textContent = 'SmallBall.Club'; un0.className = 'unoff'; un0.textContent = 'Unofficial fan site'; nm.appendChild(un0);
  b.appendChild(mk); b.appendChild(nm); bar.appendChild(b);
  var nav = document.createElement('nav'); nav.setAttribute('aria-label', 'Main');
  items.forEach(function (it, i) {
    var a = document.createElement('a'); a.href = root + it[1];
    a.textContent = it[0];
    var mine = here.indexOf(root + it[1]) === 0 || (also[it[1]] || []).some(function (p) { return here.indexOf(root + p) === 0; });
    if (it[1] === 'club-kit/') a.className = 'kit';
    if (mine) { a.className = (a.className ? a.className + ' ' : '') + 'on'; a.setAttribute('aria-current', 'page'); }
    nav.appendChild(a);
  });
  // Last: SmallBall itself, in its classic red-then-blue
  var g = document.createElement('a'); g.className = 'sb'; g.href = 'https://play.smallball.com/'; g.setAttribute('aria-label', 'Play SmallBall at play.smallball.com');
  var g1 = document.createElement('span'); g1.className = 'sm'; g1.textContent = 'Small'; var g2 = document.createElement('span'); g2.className = 'bl'; g2.textContent = 'Ball';
  g.appendChild(g1); g.appendChild(g2); nav.appendChild(g);
  // The drop-down menus (one list for the whole site) live in menus.js.
  function menus() { if (window.SBMenus) window.SBMenus.build(document, nav, new URL(root, location.href).href, sh); }
  if (window.SBMenus) menus(); else {
    var ms = document.createElement('script'); ms.src = root + 'assets/menus.js?v=20261223h'; ms.onload = menus; document.head.appendChild(ms);
  }
  // The bold "UNOFFICIAL" strip above everything (Slip, Dec 23: "make it really obvious we aren't small ball")
  var top = document.createElement('div'); top.className = 'unoff-top'; top.setAttribute('role', 'note'); top.innerHTML = '<b>UNOFFICIAL</b> <span>Fan site. We are not SmallBall.</span> <a href="https://play.smallball.com/#/shop" target="_blank" rel="noopener"><u>🎟️ </u>Go buy tickets at the <i>OFFICIAL SHOP</i> #GrowTheGame</a>';
  bar.appendChild(nav); bg.appendChild(bar); sh.appendChild(css); sh.appendChild(top); sh.appendChild(seam); sh.appendChild(bg);
  document.body.insertBefore(host, document.body.firstChild);
  var un = document.createElement('script'); un.src = root + 'assets/disclaimer.js?v=3'; un.defer = true; document.head.appendChild(un);   // the "unofficial fan site" line at the bottom
  var cp = document.createElement('script'); cp.src = root + 'assets/cfb-promo.js?v=4'; cp.defer = true; document.head.appendChild(cp);
  var mi = document.createElement('script'); mi.src = root + 'assets/smallmice.js?v=3'; mi.defer = true; document.head.appendChild(mi);   // 🐭 SmallMice support pop-up
  var rc = document.createElement('script'); rc.src = root + 'assets/sbsn-recaps.js?v=4'; rc.defer = true; document.head.appendChild(rc);   // 📺 Latest from SBSN (bracket + Hill pages)
  var fb = document.createElement('script'); fb.src = root + 'assets/feedback.js?v=2'; fb.defer = true; document.head.appendChild(fb);   // 📝 Feedback tab (right edge)
  var sl = document.createElement('script'); sl.src = root + 'assets/sbsn-live.js?v=4'; sl.defer = true; document.head.appendChild(sl);   // 📺 SBSN live pop-up
  var dt = document.createElement('script'); dt.src = root + 'assets/dt-sale.js?v=2'; dt.defer = true; document.head.appendChild(dt);   // 🏋️ $10 Deluxe Trainer sale (ends by itself Dec 24, 6:11 PM ET)
})();
