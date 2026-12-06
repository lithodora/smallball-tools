/* SmallBall Club Kit: the site bar. One line on a page adds the same top menu everywhere:
   <script src="../assets/sitebar.js" defer></script>
   It draws inside its own box (shadow DOM), so it can't change the page's look and the page can't change its. */
(function () {
  if (document.getElementById('sbk-bar')) return;
  var me = document.currentScript, root = me ? me.src.replace(/assets\/sitebar\.js.*$/, '') : '/';
  var here = location.href.replace(/[#?].*$/, '').replace(/index\.html$/, '');
  var items = [['Get the kit', 'guides/club-kit.html'], ['The Hill', 'hill/'], ['Tournaments', 'tournaments/'], ['Clans', 'clans/'],
    ['SBSN', 'live/'], ['Guides', 'guides/']];
  var host = document.createElement('div'); host.id = 'sbk-bar';
  var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var css = document.createElement('style');
  css.textContent = ':host{all:initial;display:block}' +
    '.bar{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;background:#0e1b33;color:#f4ebd9;padding:9px max(4vw,14px);border-bottom:4px solid #c8102e;font:600 15px/1 Barlow,system-ui,sans-serif}' +
    'a{color:#aab5cd;text-decoration:none;padding:8px 10px;border-radius:999px;white-space:nowrap}' +
    'a:hover{color:#f4ebd9;background:#15264a}a:focus-visible{outline:3px solid #f2b705;outline-offset:2px}' +
    '.brand{color:#f4ebd9;font:400 18px/1 "Alfa Slab One",Rockwell,Georgia,serif;padding-left:0;margin-right:auto}.brand:hover{background:none}' +
    'nav{display:flex;flex-wrap:wrap;gap:2px 4px}' +
    '.kit{color:#fff;background:#c8102e}.kit:hover{background:#e01636;color:#fff}.on{color:#0e1b33;background:#f4ebd9}.on:hover{color:#0e1b33;background:#fff}';
  var bar = document.createElement('div'); bar.className = 'bar';
  var b = document.createElement('a'); b.className = 'brand'; b.href = root; b.textContent = '⚾ SmallBall Club Kit'; bar.appendChild(b);
  var nav = document.createElement('nav'); nav.setAttribute('aria-label', 'SmallBall Club Kit');
  items.forEach(function (it, i) {
    var a = document.createElement('a'); a.href = root + it[1]; a.textContent = it[0];
    if (i === 0) a.className = 'kit'; else if (here.indexOf(root + it[1]) === 0) a.className = 'on';
    nav.appendChild(a);
  });
  bar.appendChild(nav); sh.appendChild(css); sh.appendChild(bar);
  document.body.insertBefore(host, document.body.firstChild);
})();
