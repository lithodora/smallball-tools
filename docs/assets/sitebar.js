/* SmallBall.Club: the site bar. One line puts the same header on any page:
   <script src="../assets/sitebar.js" defer></script>
   It looks exactly like the header on the home page and guides (stitched seam, SB ball, SmallBall.Club, the menu),
   and draws inside its own box (shadow DOM), so it can't change the page's look and the page can't change its. */
(function () {
  if (document.getElementById('sbk-bar') || document.querySelector('header.top .brand')) return;
  if (!document.querySelector('link[href*="Alfa+Slab"]')) {
    var fl = document.createElement('link'); fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow+Condensed:ital,wght@1,900&family=Barlow:wght@600&display=swap';
    document.head.appendChild(fl);
  }
  var me = document.currentScript, root = me ? me.src.replace(/assets\/sitebar\.js.*$/, '') : '/';
  var here = location.href.replace(/[#?].*$/, '').replace(/index\.html$/, '');

  /* SBSN menu: a click on SBSN opens a short list (About, Live Companion, Twitch, and the rest). */
  function sbsnMenu(doc, a, root) {
    var items = [['📺', 'About SBSN', 'Next broadcast and what\'s on', 'live/'],
      ['🎰', 'Live Companion', 'Watch, chat and bet Dingers in one place', 'sbsnlive/'],
      ['🟣', 'Watch on Twitch', 'twitch.tv/smallballsportsnetwork', 'https://www.twitch.tv/smallballsportsnetwork'],
      ['🎓', 'How to bet Dingers', 'Three taps, play money only', 'sbsnlive/guide/'],
      ['📖', 'Watching guide', 'Chat commands, requests and more', 'guides/sbsn.html'],
      ['🎙️', 'Write for the booth', 'Send lines for Mack and Dewey', 'booth/']];
    var dd = doc.createElement('span'); dd.className = 'dd';
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'ddb' + (a.className ? ' ' + a.className : '');
    if (a.getAttribute('aria-current')) b.setAttribute('aria-current', 'page');
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-haspopup', 'true');
    while (a.firstChild) b.appendChild(a.firstChild);
    var car = doc.createElement('span'); car.className = 'car'; car.setAttribute('aria-hidden', 'true'); car.textContent = '▾'; b.appendChild(car);
    var m = doc.createElement('div'); m.className = 'ddm'; m.hidden = true;
    items.forEach(function (it) {
      var x = doc.createElement('a'), ext = /^https?:/.test(it[3]);
      x.href = ext ? it[3] : root + it[3]; if (ext) { x.target = '_blank'; x.rel = 'noopener'; }
      var i = doc.createElement('span'); i.className = 'ic'; i.setAttribute('aria-hidden', 'true'); i.textContent = it[0];
      var t = doc.createElement('span'); t.className = 'tx'; t.appendChild(doc.createTextNode(it[1]));
      var s = doc.createElement('small'); s.textContent = it[2]; t.appendChild(s);
      x.appendChild(i); x.appendChild(t); m.appendChild(x);
    });
    dd.appendChild(b); dd.appendChild(m); a.parentNode.replaceChild(dd, a);
    function show(on) {
      m.hidden = !on; b.setAttribute('aria-expanded', on ? 'true' : 'false'); dd.classList.toggle('open', on);
      if (on) { m.style.left = '0'; m.style.right = 'auto'; var r = m.getBoundingClientRect(); if (r.right > window.innerWidth - 8) { m.style.left = 'auto'; m.style.right = '0'; } }
    }
    b.addEventListener('click', function (e) { e.stopPropagation(); show(m.hidden); });
    document.addEventListener('click', function (e) { if (!m.hidden && e.composedPath().indexOf(dd) < 0) show(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { show(false); b.focus(); } });
  }
  var items = [['Club Kit', 'club-kit/'], ['Hill', 'hill/'], ['SBTC', 'tournaments/'], ['Clan HQ', 'clans/'],
    ['SBSN', 'live/'], ['Forums', 'forums/'], ['Guides', 'guides/'], ['Support', 'support/']];
  // Pages that belong to a menu item without living under it (bracket pages are SBTC, and so on).
  var also = { 'tournaments/': ['t/', 'tournament-kit/', 'vault/', 'playoff/', 'brawl/'], 'hill/': ['hold-the-hill/'], 'live/': ['booth/', 'sbsnlive/', 'sbsn/'],
    'club-kit/': ['update/', 'skins/', 'logos/', 'fun/', 'broadcast-kit/'] };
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
  var b = document.createElement('a'); b.className = 'brand'; b.href = root; b.setAttribute('aria-label', 'SmallBall.Club home');
  var mk = document.createElement('span'); mk.className = 'mark'; mk.textContent = 'SB'; mk.setAttribute('aria-hidden', 'true');
  b.appendChild(mk); b.appendChild(document.createTextNode('SmallBall.Club')); bar.appendChild(b);
  var nav = document.createElement('nav'); nav.setAttribute('aria-label', 'Main');
  items.forEach(function (it, i) {
    var a = document.createElement('a'); a.href = root + it[1];
    if (it[0] === 'SBSN') { var sp = document.createElement('span'); sp.className = 'sbsn'; sp.textContent = 'SBSN'; a.appendChild(sp); } else a.textContent = it[0];
    var mine = here.indexOf(root + it[1]) === 0 || (also[it[1]] || []).some(function (p) { return here.indexOf(root + p) === 0; });
    if (i === 0) a.className = 'kit';
    if (mine) { a.className = (a.className ? a.className + ' ' : '') + 'on'; a.setAttribute('aria-current', 'page'); }
    nav.appendChild(a);
  });
  // Last: SmallBall itself, in its classic red-then-blue
  var g = document.createElement('a'); g.className = 'sb'; g.href = 'https://play.smallball.com/'; g.setAttribute('aria-label', 'Play SmallBall at play.smallball.com');
  var g1 = document.createElement('span'); g1.className = 'sm'; g1.textContent = 'Small'; var g2 = document.createElement('span'); g2.className = 'bl'; g2.textContent = 'Ball';
  g.appendChild(g1); g.appendChild(g2); nav.appendChild(g);
  var sa = nav.querySelector('a .sbsn'); if (sa) sbsnMenu(document, sa.parentNode, root);
  bar.appendChild(nav); bg.appendChild(bar); sh.appendChild(css); sh.appendChild(seam); sh.appendChild(bg);
  document.body.insertBefore(host, document.body.firstChild);
})();
