/* SmallBall.Club: 📺 Latest from SBSN (Dec 13, 2026: SBSN show rebuild phase 3). Game recaps that Slip publishes from the
   SBSN Producer Desk show up on the pages they're about: a tournament's bracket page (games from that bracket) and the
   Hill page (Hold the Hill and Farm Hill games). The bot keeps the videos (GET /recaps); a page with none shows nothing.
   Phase 5 (Dec 13): written packages too (⛰️ Hill Report on the Hill page, 🏆 Tournament Rundown on its bracket page), drawn
   as cards beside the videos. Loaded by sitebar.js. Draws inside its own box (shadow DOM), so it can't change the page's look. */
(function () {
  if (window.__sbsnRecaps) return; window.__sbsnRecaps = 1;
  var BOT = 'https://smallball-bot.bamafan425.workers.dev', path = location.pathname, q = '';
  var m = /\/t\/([a-z0-9-]+)\/?(?:index\.html)?$/i.exec(path);
  if (m) q = 'tour=' + encodeURIComponent(m[1].toLowerCase());
  // Dec 15, 2026 (Slip: "Remove hold the hill recap from the hold the hill web app page. Its too much and out of date"): not on the Hill page any more.
  if (!q) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ago = function (t) { var m = Math.round((Date.now() - t) / 60000); return m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' d ago'; };
  var FI = { hill: '⛰️ Hill Report', tour: '🏆 Tournament Rundown', league: '🗂️ League Update' };
  // Dec 21, 2026 (Slip: "Tournament rundown is busy and in the way. Needs a better delivery"): the box now starts as one slim
  // headline bar (newest result + how old). ▾ opens a trimmed card (story lines that only repeat the results table are left out,
  // round names shortened, 5 results at most); ✕ tucks it away until SBSN publishes something newer. localStorage:
  // sbc-sbsn-rc-x (newest item time hidden), sbc-sbsn-rc-open (1 = player keeps it open).
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
  var rnd = function (r) { return String(r || '').replace(/^Winners\b/i, 'W').replace(/^Losers\b/i, 'L').replace(/round of (\d+)/i, 'R$1').replace(/quarterfinal/i, 'QF').replace(/semifinal/i, 'Semi').replace(/grand final/i, 'Final'); };
  var score = function (v) { return String(v || '').replace(/^(\d+)\s*-\s*(\d+)$/, '$1–$2'); };
  var headline = function (x) {
    var r = (x.rows || [])[0];
    if (r && r.length > 1) return r[r.length - 2] + ' ' + score(r[r.length - 1]);
    return (x.lines || [])[1] || (x.lines || [])[0] || x.title || '';
  };
  var card = function (x) {
    var rows = (x.rows || []).slice(0, 5);
    var lines = (x.lines || []).filter(function (l) { return !(rows.length && / beat /.test(l)); }).slice(0, 2);
    return '<div class="c k"><div class="t"><b>' + esc(FI[x.fmt] || '📰 From SBSN') + ' · ' + esc(x.title || '') + '</b>' + (x.sub ? '<small>' + esc(x.sub) + ' · ' + ago(x.t) + '</small>' : '<small>' + ago(x.t) + '</small>')
    + lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('')
    + (rows.length ? '<table>' + rows.map(function (r) { var n = r.length; return '<tr>' + (n > 2 ? '<td class="rd">' + esc(rnd(r[0])) + '</td>' : '') + '<td>' + esc(r[n - 2] || '') + '</td>' + (n > 1 ? '<td class="v">' + esc(score(r[n - 1])) + '</td>' : '') + '</tr>'; }).join('') + '</table>'
      + ((x.rows || []).length > 5 ? '<small>+ ' + ((x.rows || []).length - 5) + ' more on the bracket below</small>' : '') : '')
    + '</div></div>'; };
  fetch(BOT + '/recaps?n=8&cards=1&' + q, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    var L = (j && j.recaps) || []; if (!L.length) return;
    var newest = L.reduce(function (a, x) { return Math.max(a, +x.t || 0); }, 0);
    if (+LS('sbc-sbsn-rc-x') >= newest) return;   // ✕ hid it; comes back when SBSN publishes something newer
    var top = L.filter(function (x) { return x.type === 'card'; })[0] || L[0], vids = L.filter(function (x) { return x.type !== 'card'; }).length;
    var ico = top.type === 'card' ? (FI[top.fmt] || '📰').split(' ')[0] : '🎬', head = top.type === 'card' ? headline(top) : (top.title || 'Game recap');
    var more = L.length > 1 ? ' · ' + (vids && top.type === 'card' ? vids + ' recap' + (vids === 1 ? '' : 's') : (L.length - 1) + ' more') : '';
    var host = document.createElement('div'); host.id = 'sbsn-recaps'; host.style.cssText = 'display:block;margin:8px auto 4px;max-width:1180px;padding:0 12px';
    var bar = document.getElementById('sbk-bar'); if (bar && bar.parentNode) bar.parentNode.insertBefore(host, bar.nextSibling); else document.body.insertBefore(host, document.body.firstChild);
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    sh.innerHTML = '<style>'
      + '.w{background:#0e1b33;border:1px solid #1e3a5f;border-left:4px solid #c8102e;border-radius:10px;color:#F4EBD9;font:500 14px/1.35 Oswald,"Arial Narrow",system-ui,sans-serif}'
      + '.h{display:flex;align-items:center;gap:8px;padding:7px 10px;cursor:pointer;user-select:none;min-width:0}.h .tag{flex:none;background:#c8102e;color:#fff;font-weight:600;font-size:12px;letter-spacing:.04em;border-radius:5px;padding:2px 6px}'
      + '.h .hl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.h .ag{flex:none;opacity:.6;font-size:12px}'
      + '.h button{flex:none;background:none;border:0;color:#F4EBD9;opacity:.75;font:inherit;font-size:14px;cursor:pointer;padding:2px 4px}.h button:hover{opacity:1}'
      + '.b{display:none;padding:0 10px 10px}.w.o .b{display:block}.w.o .tw{transform:rotate(180deg)}'
      + '.r{display:flex;align-items:flex-start;gap:10px;overflow-x:auto;padding-bottom:4px;scroll-snap-type:x mandatory}.c{flex:0 0 260px;scroll-snap-align:start;background:#07101f;border-radius:8px;overflow:hidden;border:1px solid #1e3a5f}'
      + '.c.tall{flex-basis:150px}video{display:block;width:100%;aspect-ratio:16/9;background:#000}.c.tall video{aspect-ratio:9/16}.t{padding:7px 9px 8px}.t b{display:block;font-weight:600;font-size:14px}.t small{display:block;opacity:.65;font-size:12px;margin-top:2px}'
      + '.c.k{flex-basis:340px;max-width:calc(100% - 2px)}.t p{margin:5px 0 0;font-size:13px;opacity:.9}'
      + 'table{width:100%;border-collapse:collapse;margin-top:6px;font-size:13px}td{padding:3px 4px;border-top:1px solid #1e3a5f;vertical-align:top}td.rd{white-space:nowrap;opacity:.65;width:1%}td.v{white-space:nowrap;text-align:right;color:#ffd166;font-weight:600;width:1%}'
      + '.ft{display:flex;justify-content:flex-end;margin-top:6px;font-size:12px}.ft a{color:#F4EBD9;opacity:.7}'
      + '@media(max-width:640px){.c.k{flex-basis:calc(100% - 2px)}.h .ag{display:none}}</style>'
      + '<div class="w"><div class="h" role="button" tabindex="0" aria-expanded="false"><span class="tag">' + ico + ' SBSN</span><span class="hl">' + esc(head) + esc(more) + '</span><span class="ag">' + ago(top.t) + '</span>'
      + '<button class="tw" aria-label="Open">▾</button><button class="x" aria-label="Hide until SBSN has something new" title="Hide until SBSN has something new">✕</button></div><div class="b"><div class="r">'
      + L.map(function (x) { if (x.type === 'card') return card(x); return '<div class="c' + (x.shape === 'tall' ? ' tall' : '') + '"><video src="' + esc(x.url) + '#t=0.1" preload="none" controls playsinline data-k="' + esc(x.k) + '"></video><div class="t"><b>' + esc(x.title || 'Game recap') + '</b><small>' + esc(x.ctx || '') + (x.ctx ? ' · ' : '') + ago(x.t) + (x.plays ? ' · ' + x.plays + ' view' + (x.plays === 1 ? '' : 's') : '') + '</small></div></div>'; }).join('')
      + '</div><div class="ft"><a href="https://www.twitch.tv/smallballsportsnetwork" target="_blank" rel="noopener">Watch SBSN live on Twitch ›</a></div></div></div>';
    var w = sh.querySelector('.w'), h = sh.querySelector('.h');
    var set = function (o) { w.classList.toggle('o', o); h.setAttribute('aria-expanded', o ? 'true' : 'false'); };
    set(LS('sbc-sbsn-rc-open') === '1');
    var flip = function () { var o = !w.classList.contains('o'); set(o); LS('sbc-sbsn-rc-open', o ? '1' : null); };
    h.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.x')) return; flip(); });
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
    sh.querySelector('.x').addEventListener('click', function (e) { e.stopPropagation(); LS('sbc-sbsn-rc-x', String(newest)); host.remove(); });
    var seen = {};
    Array.prototype.forEach.call(sh.querySelectorAll('video'), function (v) { v.addEventListener('play', function () { var k = v.getAttribute('data-k'); if (seen[k]) return; seen[k] = 1;
      try { fetch(BOT + '/recaps/play', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k: k }) }); } catch (e) {} }); });
  }).catch(function () {});
})();
