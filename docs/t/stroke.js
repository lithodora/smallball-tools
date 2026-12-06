/* 🏅 Scramble stroke play leaderboard: teams and players, gross and net, from bracket.json's "stroke" block.
   Lives beside every Scramble page (../stroke.js) and draws itself under the bracket. */
(function () {
  var slug = (location.pathname.match(/\/t\/([^/]+)\//) || [])[1];
  if (!slug) return;
  var SRC = ['https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/docs/t/' + slug + '/bracket.json', 'bracket.json'];
  var view = { who: 'teams', by: 'net' };
  try { var v = JSON.parse(localStorage.getItem('sbx-stroke-view') || 'null'); if (v && v.who && v.by) view = v; } catch (e) { }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var par = function (n) { return n === 0 ? 'E' : n > 0 ? '+' + n : '−' + Math.abs(n); };
  var css = document.createElement('style');
  css.textContent =
    '#stroke{max-width:1100px;margin:18px auto 22px;padding:16px 16px 14px;background:var(--paper,#fffdf6);border:1px solid #ece2c8;border-top:5px solid var(--gold,#c9a227);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.28);box-sizing:border-box;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink,#1d2a22)}' +
    '#stroke .sh{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px;margin-bottom:10px}' +
    '#stroke .lbt{margin:0;font:800 28px/1.1 Georgia,serif;color:var(--deep,#0c3322);text-shadow:none}#stroke .lbk{font:800 12px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--flag,#c8102e);margin-bottom:4px}#stroke .lede{display:none}#stroke .sub{color:var(--muted,#5e6b62);font-size:13.5px;margin-top:4px;max-width:640px}' +
    '#stroke td{font:600 15px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:left;color:var(--ink,#1d2a22)}#stroke td.n,#stroke th.n{text-align:right}#stroke td.n{font-family:"IBM Plex Mono",ui-monospace,monospace}#stroke .who b{font-weight:800}#stroke .who small{font-weight:500;font-size:12.5px}' +
    '#stroke .seg{display:inline-flex;border:1px solid var(--line,#d9d0b8);border-radius:999px;overflow:hidden;background:var(--paper,#fffdf6)}' +
    '#stroke .seg button{border:0;background:none;padding:7px 14px;font:700 13.5px system-ui,sans-serif;cursor:pointer;color:var(--ink,#1d2a22);min-height:36px}' +
    '#stroke .seg button.on{background:var(--turf,#1f5a36);color:#fff}#stroke .ctl{display:flex;gap:8px;flex-wrap:wrap}' +
    '#stroke table{width:100%;border-collapse:collapse;background:var(--paper,#fffdf6);border:1px solid var(--line,#d9d0b8);border-radius:12px;overflow:hidden}' +
    '#stroke th{font:700 12px system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:var(--muted,#5e6b62);text-align:left;padding:9px 10px;border-bottom:2px solid var(--line,#d9d0b8);background:var(--cream,#f7f2e4)}' +
    '#stroke td{padding:9px 10px;border-bottom:1px solid var(--line,#d9d0b8);vertical-align:middle}#stroke tr:last-child td{border-bottom:0}' +
    '#stroke .n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}#stroke .big{font:800 18px Georgia,serif;color:var(--deep,#0c3322)}' +
    '#stroke .neg{color:var(--flag,#c8102e)}#stroke .pos{width:3em;font-weight:800}#stroke .who b{display:block}#stroke .who small{color:var(--muted,#5e6b62)}' +
    '#stroke tr.lead td{background:rgba(201,162,39,.12)}#stroke .medal{margin-right:4px}#stroke .thru{color:var(--muted,#5e6b62);font-size:12.5px}' +
    '#stroke .wait{background:var(--paper,#fffdf6);border:1px dashed var(--line,#d9d0b8);border-radius:12px;padding:16px;color:var(--muted,#5e6b62)}' +
    '@media(max-width:600px){#stroke{margin:12px 8px 18px;padding:12px 10px}#stroke .hide-s{display:none}#stroke td,#stroke th{padding:8px 5px}#stroke .lbt{font-size:24px}#stroke .sub.lede{display:none}}';
  document.head.appendChild(css);
  var box = document.createElement('section'); box.id = 'stroke';
  // 🏆 Sits right under the status box at the top of the page (the page redraws itself, so this re-places it), with a nav link.
  function place() {
    var now = document.getElementById('now'), app = document.getElementById('app');
    if (now) { if (now.nextSibling !== box) now.parentNode.insertBefore(box, now.nextSibling); }
    else if (app && box.parentNode !== app.parentNode) app.parentNode.insertBefore(box, app.nextSibling);
    else if (!app && !box.parentNode) document.body.appendChild(box);
    var bar = document.querySelector('.k-bar');
    if (bar && !bar.querySelector('a[href="#stroke"]')) { var a = document.createElement('a'); a.href = '#stroke'; a.textContent = '🏆 Leaderboard'; var first = bar.querySelector('a'); bar.insertBefore(a, first ? first.nextSibling : null); }
  }
  var data = null;
  function draw() {
    place();
    var S = data && data.stroke;
    var head = '<div class="sh"><div><div class="lbk">Live · stroke play · Round 1</div><div class="lbt">🏆 Leaderboard</div><div class="sub lede">Everyone\'s first 18, scored like golf: ' + (S && S.sd ? 'each hole on Scale D (0 runs +1, 1–2 par, 3–5 −1, 6–9 −2, 10+ −3, 💧 water ball +2). ' : 'each hole is minus the runs on it (🐦 1 run = −1, 🦅 2 = −2). ') + '<b>Net</b> = gross minus handicap strokes, ' + (S && S.rate ? Math.round(S.rate * 10) : 3) + ' strokes for every star (10-star scale) behind the best in the field (stars locked at sign-up, max ' + ((S && S.max) || 18) + '). Teams count their better inning per hole; players count their own club\'s 18.</div></div>' +
      '<div class="ctl"><span class="seg">' + ['teams', 'players'].map(function (k) { return '<button type="button" data-who="' + k + '" class="' + (view.who === k ? 'on' : '') + '">' + (k === 'teams' ? 'Teams' : 'Players') + '</button>'; }).join('') + '</span>' +
      '<span class="seg">' + ['net', 'gross'].map(function (k) { return '<button type="button" data-by="' + k + '" class="' + (view.by === k ? 'on' : '') + '">' + (k === 'net' ? 'Net' : 'Gross') + '</button>'; }).join('') + '</span></div></div>';
    if (!S || !(S.teams || []).length) {
      box.innerHTML = head + '<div class="wait">The leaderboard fills in as Round 1 matches are scored. Every team plays 18 holes in Round 1, so everyone gets the same shot at the medals.</div>';
      return wire();
    }
    var list = (view.who === 'teams' ? S.teams : S.players).slice(), key = view.by;
    list.sort(function (x, y) { return (x[key] - y[key]) || (x.back - y.back) || (y.holes - x.holes); });
    var medal = ['🥇', '🥈', '🥉'], pos = 0, prev = null;
    var rows = list.map(function (x, i) {
      var tied = prev && prev[key] === x[key] && prev.back === x.back; if (!tied) pos = i + 1; prev = x;
      var fin = x.holes >= 18;
      return '<tr class="' + (pos === 1 && fin ? 'lead' : '') + '"><td class="pos">' + (fin && pos <= 3 ? '<span class="medal">' + medal[pos - 1] + '</span>' : '') + (tied ? 'T' : '') + pos + '</td>' +
        '<td class="who"><b>' + esc(x.n) + '</b><small>' + esc(view.who === 'teams' ? x.clubs : x.o) + '</small></td>' +
        '<td class="n hide-s">' + esc(x.st) + '★</td><td class="n">' + (x.hcp || 0) + '</td>' +
        '<td class="n ' + (key === 'gross' ? 'big' : '') + (x.gross < 0 ? ' neg' : '') + '">' + par(x.gross) + '</td>' +
        '<td class="n ' + (key === 'net' ? 'big' : '') + (x.net < 0 ? ' neg' : '') + '">' + par(x.net) + '</td>' +
        '<td class="n thru">' + (fin ? 'F' : x.holes) + '</td></tr>';
    }).join('');
    box.innerHTML = head + '<table><thead><tr><th>Pos</th><th>' + (view.who === 'teams' ? 'Team' : 'Player') + '</th><th class="n hide-s">Stars</th><th class="n">Hcp</th><th class="n">Gross</th><th class="n">Net</th><th class="n">Thru</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="sub" style="margin-top:8px">' + (S.done ? 'Final: all Round 1 matches are in.' : 'Live: updates as each Round 1 match is scored.') + ' Ties go to the better back nine. The match-play bracket above decides the team title.</div>';
    wire();
  }
  function wire() {
    box.querySelectorAll('[data-who]').forEach(function (b) { b.onclick = function () { view.who = b.dataset.who; save(); draw(); }; });
    box.querySelectorAll('[data-by]').forEach(function (b) { b.onclick = function () { view.by = b.dataset.by; save(); draw(); }; });
  }
  function save() { try { localStorage.setItem('sbx-stroke-view', JSON.stringify(view)); } catch (e) { } }
  function load() {
    var i = 0;
    (function next() {
      if (i >= SRC.length) return;
      fetch(SRC[i++] + (SRC[i - 1].indexOf('http') === 0 ? '?t=' + Date.now() : ''), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { data = j; if (j.fmt === 'scramble' || j.stroke) draw(); if (location.hash === '#stroke' && !load.jumped) { load.jumped = true; setTimeout(function () { box.scrollIntoView({ behavior: 'smooth' }); }, 300); } })
        .catch(next);
    })();
  }
  load(); setInterval(load, 60000); setInterval(place, 2000);
})();
