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
  var card = function (x) { return '<div class="c k"><div class="kh">' + esc(FI[x.fmt] || '📰 From SBSN') + '</div><div class="t"><b>' + esc(x.title || '') + '</b>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '')
    + (x.lines || []).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('')
    + ((x.rows || []).length ? '<table>' + x.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === r.length - 1 && r.length > 1 ? ' class="v"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>' : '')
    + '<small>' + ago(x.t) + '</small></div></div>'; };
  fetch(BOT + '/recaps?n=8&cards=1&' + q, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    var L = (j && j.recaps) || []; if (!L.length) return;
    var host = document.createElement('div'); host.id = 'sbsn-recaps'; host.style.cssText = 'display:block;margin:14px auto 6px;max-width:1180px;padding:0 12px';
    var bar = document.getElementById('sbk-bar'); if (bar && bar.parentNode) bar.parentNode.insertBefore(host, bar.nextSibling); else document.body.insertBefore(host, document.body.firstChild);
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    sh.innerHTML = '<style>@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@500;600&display=swap");'
      + '.w{background:#0e1b33;border:2px solid #c8102e;border-radius:14px;padding:12px 14px 14px;color:#F4EBD9;font:500 14px/1.35 Oswald,"Arial Narrow",system-ui,sans-serif}'
      + '.h{display:flex;align-items:baseline;gap:10px;margin:0 0 10px}.h b{font:28px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.03em;color:#ffd166}.h span{opacity:.7;font-size:13px}.h a{margin-left:auto;color:#F4EBD9;opacity:.8;font-size:13px}'
      + '.r{display:flex;align-items:flex-start;gap:12px;overflow-x:auto;padding-bottom:4px;scroll-snap-type:x mandatory}.c{flex:0 0 300px;scroll-snap-align:start;background:#07101f;border-radius:10px;overflow:hidden;border:1px solid #1e3a5f}'
      + '.c.tall{flex-basis:170px}video{display:block;width:100%;aspect-ratio:16/9;background:#000}.c.tall video{aspect-ratio:9/16}.t{padding:7px 9px 9px}.t b{display:block;font-weight:600;font-size:15px}.t small{display:block;opacity:.7;font-size:12px;margin-top:2px}'
      + '.c.k{flex-basis:320px;background:#0a1630}.kh{background:#c8102e;color:#fff;font:20px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.04em;padding:7px 10px 5px}.t p{margin:6px 0 0;font-size:14px}'
      + 'table{width:100%;border-collapse:collapse;margin-top:8px;font-size:13px}td{padding:3px 4px;border-top:1px solid #1e3a5f}td.v{text-align:right;color:#ffd166;font-weight:600}</style>'
      + '<div class="w"><div class="h"><b>📺 Latest from SBSN</b><span>Recaps and reports from the SmallBall Sports Network</span><a href="https://www.twitch.tv/smallballsportsnetwork" target="_blank" rel="noopener">Watch live on Twitch ›</a></div><div class="r">'
      + L.map(function (x) { if (x.type === 'card') return card(x); return '<div class="c' + (x.shape === 'tall' ? ' tall' : '') + '"><video src="' + esc(x.url) + '#t=0.1" preload="metadata" controls playsinline data-k="' + esc(x.k) + '"></video><div class="t"><b>' + esc(x.title || 'Game recap') + '</b><small>' + esc(x.ctx || '') + (x.ctx ? ' · ' : '') + ago(x.t) + (x.plays ? ' · ' + x.plays + ' view' + (x.plays === 1 ? '' : 's') : '') + '</small></div></div>'; }).join('')
      + '</div></div>';
    var seen = {};
    Array.prototype.forEach.call(sh.querySelectorAll('video'), function (v) { v.addEventListener('play', function () { var k = v.getAttribute('data-k'); if (seen[k]) return; seen[k] = 1;
      try { fetch(BOT + '/recaps/play', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k: k }) }); } catch (e) {} }); });
  }).catch(function () {});
})();
