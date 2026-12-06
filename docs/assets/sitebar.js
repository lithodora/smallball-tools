/* SmallBall.Club: the site bar. One line on a page adds the same top menu everywhere:
   <script src="../assets/sitebar.js" defer></script>
   It draws inside its own box (shadow DOM), so it can't change the page's look and the page can't change its. */
(function () {
  if (document.getElementById('sbk-bar')) return;
  if (!document.querySelector('link[href*="Barlow+Condensed"]')) {
    var fl = document.createElement('link'); fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,800;1,900&display=swap';
    document.head.appendChild(fl);
  }
  var me = document.currentScript, root = me ? me.src.replace(/assets\/sitebar\.js.*$/, '') : '/';
  var here = location.href.replace(/[#?].*$/, '').replace(/index\.html$/, '');
  var items = [['Club Kit', 'club-kit/'], ['Hill', 'hill/'], ['SBTC', 'tournaments/'], ['Clan HQ', 'clans/'],
    ['SBSN', 'live/'], ['Forums', 'forums/'], ['Guides', 'guides/']];
  var cond = '"Barlow Condensed","Arial Narrow",Arial,sans-serif';
  var host = document.createElement('div'); host.id = 'sbk-bar';
  var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var css = document.createElement('style');
  css.textContent = ':host{all:initial;display:block}' +
    '.bar{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;background:#0e1b33;color:#f4ebd9;padding:9px max(4vw,14px);border-bottom:4px solid #c8102e;font:italic 800 16px/1 ' + cond + ';text-transform:uppercase;letter-spacing:.02em}' +
    'a{color:#aab5cd;text-decoration:none;padding:8px 10px;border-radius:999px;white-space:nowrap}' +
    'a:hover{color:#f4ebd9;background:#15264a}a:focus-visible{outline:3px solid #f2b705;outline-offset:2px}' +
    '.brand{display:flex;align-items:center;gap:8px;color:#f4ebd9;font:italic 900 21px/1 ' + cond + ';text-transform:none;letter-spacing:-.01em;padding-left:0;margin-right:auto}.brand:hover{background:none}' +
    '.mark{background:#c8102e;color:#fff;padding:5px 9px 5px 7px;transform:skewX(-12deg);border-radius:2px;font-size:15px}' +
    'nav{display:flex;flex-wrap:wrap;gap:2px 4px}' +
    '.kit{color:#fff;background:#c8102e}.kit:hover{background:#e01636;color:#fff}.on{color:#0e1b33;background:#f4ebd9}.on:hover{color:#0e1b33;background:#fff}';
  var bar = document.createElement('div'); bar.className = 'bar';
  var b = document.createElement('a'); b.className = 'brand'; b.href = root; b.setAttribute('aria-label', 'SmallBall.Club home');
  var mk = document.createElement('span'); mk.className = 'mark'; mk.textContent = 'SB';
  b.appendChild(mk); b.appendChild(document.createTextNode('SmallBall.Club')); bar.appendChild(b);
  var nav = document.createElement('nav'); nav.setAttribute('aria-label', 'SmallBall.Club');
  items.forEach(function (it, i) {
    var a = document.createElement('a'); a.href = root + it[1]; a.textContent = it[0];
    if (i === 0) a.className = 'kit';
    else if (here.indexOf(root + it[1]) === 0) { a.className = 'on'; a.setAttribute('aria-current', 'page'); }
    nav.appendChild(a);
  });
  bar.appendChild(nav); sh.appendChild(css); sh.appendChild(bar);
  document.body.insertBefore(host, document.body.firstChild);
})();
