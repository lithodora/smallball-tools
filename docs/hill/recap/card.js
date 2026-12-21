/* 📜 Season 1 recap, short version (Slip, Dec 20: "Keep update available on home page past 7am tomorrow but in condensed
   version. Include health stats and total games played and all that good stuff").
   Fills every <div data-s1recap> on the page: the SmallBall.Club home page and the Hill leaderboard.
   Reads hill/recap/season-1.json (saved by the Hill script when the Holiday Ladder opens). Before that file exists,
   the home page uses the live board once Season 1 has closed; the Hill page has its own big box until 7 AM.
   Shows until Season 2 opens (New Year's Day); the full recap stays at hill/recap/?s=1 for good. Read-only. */
(function () {
  if (window.SBS1Recap) return; window.SBS1Recap = 1;
  var UNTIL = Date.parse('2027-01-01T05:00:00Z');
  if (Date.now() >= UNTIL) return;
  var me = document.currentScript, base = me ? me.src.replace(/hill\/recap\/card\.js.*$/, '') : '/';
  var boxes = [].slice.call(document.querySelectorAll('[data-s1recap]'));
  if (!boxes.length) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function own(s) { var t = String(s || '').replace(/\s+/g, ' ').trim(); if (!t) return ''; var w = t.split(' '); return w.length >= 2 && w.length <= 4 && w.every(function (x) { return /^\p{L}[\p{L}'’.-]*$/u.test(x); }) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little)$/i.test(w[0]) ? w[0] : t; }
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }
  function json(u) { return fetch(u, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); }
  var t = Math.floor(Date.now() / 300000);
  json(base + 'hill/recap/season-1.json?t=' + t).then(function (D) { draw(D, true); }).catch(function () {
    json(base + 'hill/board.json?t=' + t).then(function (D) {
      if (D && Number(D.season) === 1 && D.seasonClosed) draw(D, false);
    }).catch(function () { });
  });
  function draw(D, frozen) {
    var A = D.ace, G = (D.games || {}), gs = G.season || {}, days = G.days || [], rg = D.reigns || [], aw = D.awards || [],
      lad = D.ladder || [], F = D.farm || {}, W = D.wallet || [], nm = D.seasonName || 'Season 1';
    var hill = +gs.hill || 0, farm = +gs.farm || 0, total = hill + farm;
    var span = D.seasonStart && D.seasonEnd ? Math.max(1, Math.round((Date.parse(D.seasonEnd) - Date.parse(D.seasonStart)) / 864e5)) : 0;
    var busy = days.reduce(function (b, d) { var n = (+d.hill || 0) + (+d.farm || 0); return n > b.n ? { n: n, d: d.d } : b; }, { n: 0, d: '' });
    var aces = {}, owners = {}, defs = 0;
    rg.forEach(function (r) { aces[r.name] = 1; defs += +r.defenses || 0; });
    [A].concat(lad, F.ace ? [F.ace] : [], F.ladder || []).forEach(function (x) { if (x && x.name) owners[String(x.name).toLowerCase()] = 1; });
    var clubs = lad.length + (A ? 1 : 0) + (F.ladder || []).length + (F.ace ? 1 : 0);
    var bb = W.reduce(function (s, x) { return s + (+x.bank || 0); }, 0);
    var most = rg.reduce(function (m, r) { return Math.max(m, +r.defenses || 0); }, 0);
    var stats = [
      [num(total), 'Games played', farm ? num(hill) + ' Hill · ' + num(farm) + ' Farm' : ''],
      [span ? (total / span).toFixed(1) : '–', 'Games a day', busy.n ? 'Final week best: ' + busy.n + ' in a day' : ''],
      [num(rg.length), 'Reigns', Object.keys(aces).length + ' different Aces'],
      [num(defs), 'Title defenses', most ? 'Most in one reign: ' + most : ''],
      [num(Object.keys(owners).length), 'Owners', clubs + ' clubs (Hill + Farm)'],
      [num(bb), 'Brawl Bucks banked', W.length + ' wallets']
    ];
    var picks = aw.filter(function (x) { return x.who && !/Ace$/.test(x.name || ''); }).slice(0, 6);
    var html = '<style>:host{all:initial;display:block}*{box-sizing:border-box}' +
      '.s1r{margin:14px 0;padding:14px 16px 12px;border:3px solid #c8102e;border-radius:12px;background:radial-gradient(ellipse at top,#3b0a12,#0e1b33 70%);color:#f4ebd9;' +
      'font:15px/1.4 Barlow,system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 4px 0 #000}' +
      '.s1r-k{color:#ffd166;font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase}' +
      '.s1r-h{font:400 22px/1.15 "Alfa Slab One","Bebas Neue",Impact,serif;margin:4px 0 2px}.s1r-h b{color:#ffd166;font-weight:400}' +
      '.s1r-s{opacity:.85;font-size:14px}' +
      '.s1r-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;margin:12px 0 8px}' +
      '.s1r-c{background:rgba(9,18,36,.7);border:1px solid #2a3c66;border-radius:8px;padding:8px 8px 7px;text-align:center}' +
      '.s1r-c b{display:block;font:400 30px/1 "Bebas Neue",Impact,sans-serif;color:#ffd166;letter-spacing:.02em}' +
      '.s1r-c span{display:block;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.05em}.s1r-c i{display:block;font-style:normal;font-size:12px;opacity:.7}' +
      '.s1r-a{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.s1r-a span{background:rgba(255,209,102,.12);border:1px solid rgba(255,209,102,.35);border-radius:999px;padding:3px 10px;font-size:13px}' +
      '.s1r-a em{font-style:normal;opacity:.75}' +
      '.s1r-b{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.s1r-b a{background:#ffd166;color:#111;border-radius:999px;padding:7px 14px;font-weight:800;text-decoration:none}' +
      '.s1r-b a.s1r-o{background:transparent;color:#ffd166;border:2px solid #ffd166}.s1r-b a:hover{filter:brightness(1.1)}</style>' +
      '<div class="s1r"><div class="s1r-k">📜 ' + esc(nm) + ' is in the books' + (frozen ? '' : ' · final numbers') + '</div>' +
      (A ? '<div class="s1r-h">♠️ Season 1 Ace: <b>' + esc(own(A.name)) + '</b></div><div class="s1r-s">' + esc(A.club || '') + (A.clubId ? ' · ID ' + esc(A.clubId) : '') + '</div>' : '') +
      '<div class="s1r-g">' + stats.map(function (s) { return '<div class="s1r-c"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span>' + (s[2] ? '<i>' + esc(s[2]) + '</i>' : '') + '</div>'; }).join('') + '</div>' +
      (picks.length ? '<div class="s1r-a">' + picks.map(function (x) { return '<span>' + esc(x.icon || '🏆') + ' ' + esc(x.name) + ': <b>' + esc(own(x.who)) + '</b>' + (x.value ? ' <em>' + esc(x.value) + '</em>' : '') + '</span>'; }).join('') + '</div>' : '') +
      '<div class="s1r-b"><a href="' + base + 'hill/recap/?s=1">See the full recap →</a><a class="s1r-o" href="' + base + 'hill/">🎄 Holiday Ladder</a></div></div>';
    boxes.forEach(function (b) {
      if (b.getAttribute('data-s1recap') === 'hill' && !frozen) return; // the Hill page shows its own big box until 7 AM
      var sh = b.shadowRoot || (b.attachShadow ? b.attachShadow({ mode: 'open' }) : b);
      sh.innerHTML = html; b.hidden = false;
    });
  }
})();
