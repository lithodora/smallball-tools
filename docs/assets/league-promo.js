/* ⚾ SmallBall MLB Lockout League banner. Shows only while the league's announce switch is on (promo:true in
   league/league.json, Tournament Central menu "⚾ League: ads and site banner on/off"). Not on the league's own pages.
   Loaded by sitebar.js and the home page. A reader can close it (remembered for 3 days).
   Slip, Dec 21: "Hide SBmlb nudge for folks signed up already": hidden when a club this browser knows (sblg_rep, saved by the
   join page when a rep signs in; sblg_club; sbtc_club) reps a team in league.json. */
(function () {
  if (window.SBLeaguePromo) return; window.SBLeaguePromo = 1;
  var me = document.currentScript, root = me ? me.src.replace(/assets\/league-promo\.js.*$/, '') : '/';
  if (location.pathname.indexOf('/league/') >= 0) return;
  var isRep = function (d) { var ids = ''; try { ids = [localStorage.getItem('sblg_rep'), localStorage.getItem('sblg_club'), localStorage.getItem('sbtc_club')].join(' '); } catch (e) { } ids = ' ' + ids.replace(/[^0-9]+/g, ' ') + ' '; return ids.trim() !== '' && (d.cities || []).some(function (c) { return (c.reps || []).some(function (r) { return ids.indexOf(' ' + r.id + ' ') >= 0; }); }); };
  try { if (Date.now() - Number(localStorage.getItem('sblg_promo_x') || 0) < 3 * 864e5) return; } catch (e) { }
  fetch(root + 'league/league.json?t=' + Math.floor(Date.now() / 300000)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.promo || isRep(d)) return;
    var open = d.opening && Date.now() < d.opening;
    var host = document.createElement('div'); host.id = 'sblg-promo';
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    sh.innerHTML = '<style>:host{all:initial;display:block}' +
      '.b{box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 14px;padding:10px 44px 10px 14px;position:relative;' +
      'background:linear-gradient(90deg,#0c2340,#c8102e 55%,#0c2340);color:#fff;font:600 15px/1.3 Barlow,system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center}' +
      '.h{font-weight:800}.s{opacity:.9}a.go{color:#0c2340;background:#f4ebd9;border-radius:999px;padding:6px 14px;font-weight:800;text-decoration:none;white-space:nowrap}a.go:hover{background:#fff}' +
      'button{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#fff;font:700 20px/1 system-ui;cursor:pointer;padding:6px;opacity:.8}button:hover{opacity:1}.m{display:none}' +
      // Phones get one line: short words, small button (Slip's style audit, Dec 21)
      '@media(max-width:700px){.b{flex-wrap:nowrap;justify-content:flex-start;gap:8px;padding:6px 36px 6px 12px;font-size:14px}.h,.s,.l{display:none}.m{display:inline}.t{flex:1;min-width:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:800}a.go{padding:5px 12px}}</style>' +
      '<div class="b"><span class="m t">⚾ SBMLB Lockout League</span><span class="h">⚾ SmallBall survived its lockout. Now it\'s MLB\'s turn.</span>' +
      '<span class="s">Rep your favorite team with fellow SmallBall owners' + (open ? ' · Opening Day Thu Dec 17' : '') + (d.trial !== false ? ' · 🧪 trial run: play when you can' : '') + '</span>' +
      '<a class="go" href="' + root + 'league/">🤝 Join<span class="l"> your team\'s squad</span></a><button aria-label="Close">×</button></div>';
    sh.querySelector('button').onclick = function () { host.remove(); try { localStorage.setItem('sblg_promo_x', String(Date.now())); } catch (e) { } };
    var bar = document.getElementById('sbk-bar'), top = document.querySelector('header.top');
    if (bar) bar.parentNode.insertBefore(host, bar.nextSibling);
    else if (top) top.parentNode.insertBefore(host, top.nextSibling);
    else document.body.insertBefore(host, document.body.firstChild);
  }).catch(function () { });
})();
