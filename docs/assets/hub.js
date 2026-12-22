/* SmallBall.Club hub pages (Play, Stats): one card per page in that top menu, built from the same list as the
   drop-downs (assets/menus.js), so a page added to the menu shows up here too. <body data-hub="play/"> picks the menu. */
(function () {
  var me = document.currentScript, root = me ? me.src.replace(/assets\/hub\.js.*$/, '') : '../';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function draw() {
    var out = document.getElementById('hub'), key = document.body.getAttribute('data-hub'), M = window.SBMenus && window.SBMenus.menus[key];
    if (!out || !M) return;
    out.innerHTML = M.groups.map(function (g) {
      return (g[0] ? '<h2>' + esc(g[0]) + '</h2>' : '') + '<div class="cards">' + g[1].map(function (it) {
        var ext = /^https?:/.test(it[3]);
        return '<a class="card" href="' + esc(ext ? it[3] : root + it[3]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><span class="ic">' + esc(it[0]) + '</span><span><b>' + esc(it[1]) + '</b><small>' + esc(it[2]) + '</small></span></a>';
      }).join('') + '</div>';
    }).join('');
  }
  if (window.SBMenus) draw(); else {
    var s = document.createElement('script'); s.src = root + 'assets/menus.js?v=20261222sw'; s.onload = draw; document.head.appendChild(s);
  }
})();
