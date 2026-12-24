/* 👍 👎 Quick votes on features (Slip, Dec 23: "easy thumbs up or thumbs down on features that they go to. (I use this freq
   or this is my favorite for decision making)"). Shared by the form (feedback.js), the website's tab (assets/feedback.js) and
   the log's scoreboard. The Club Kit has the same page list (kit.js RT_PAGES; tools/feedback-rate-test.mjs checks they match).
   A vote: {v: 1 👍 | -1 👎 | 0, u: 1 uses it a lot, f: 1 favorite, n: the feature's name}. This device keeps the whole set
   (localStorage "sbc-fb-rate" {tok, r: {feature: vote}}) and always sends all of it, so nothing gets lost in between:
   POST /feedback { do:'rate', tok, name, club, ed, r }.
   A feature with a kit switch uses the switch's key as its id, so votes from the page and from the list count together.
   One question at a time (Slip, Dec 23): the page as a whole first, then the features on it (PARTS here, RT_PARTS in the kit).
   A question that's been answered never comes back; the form's "Your votes" is where to change one. */
(function (root) {
  'use strict';
  // [id, name, area in the form, page on play.smallball.com, page on smallball.club]
  var P = [
    // website pages inside a bigger one come first, so the question names the page you're really on
    ['betboard', '🎰 Bet Board', 'hill', 0, /^\/hill\/bets\//], ['hillshop', '🛒 Hill Shop', 'hill', 0, /^\/hill\/shop\//], ['hillrecap', '⛰️ Hill Season Recap', 'hill', 0, /^\/hill\/recap\//],
    ['cardpacks', '🃏 Rip your pack', 'cards', 0, /^\/cards\/open\//], ['cardtrade', '🔁 Trade cards', 'cards', 0, /^\/cards\/trade\//], ['cardparty', '🃏 Card Ripping Party', 'cards', 0, /^\/cards\/party\//],
    ['lgclub', '🏠 Team Clubhouse', 'league', 0, /^\/league\/club\//], ['lgcomm', '💬 League Community', 'league', 0, /^\/league\/community\//], ['lgmatch', '⚾ Matchup HQ', 'league', 0, /^\/league\/matchup\//], ['lgseries', '⚾ Series HQ', 'league', 0, /^\/league\/series\//],
    ['rstop', '🔝 At the Top', 'stats', 0, /^\/realstats\/#\/top/], ['rsupsets', '😱 Big upsets', 'stats', 0, /^\/realstats\/(#\/)?upsets/], ['rsclassics', '🎞 Classics', 'stats', 0, /^\/realstats\/#\/classics/], ['rshot', '🔥 Hot (Real Stats)', 'stats', 0, /^\/realstats\/#\/hot/], ['rsvs', '⚖️ Compare (Real Stats)', 'stats', 0, /^\/realstats\/#\/vs/], ['rswatch', '🔭 Phenomena on the Watch', 'stats', 0, /^\/realstats\/watch\//],
    ['sbviewers', '📈 SBSN viewers', 'sbsn', 0, /^\/sbsn\/viewers\//], ['fandaily', '⚾ MLB Daily Dugout', 'league', 0, /^\/fantasy\/daily\//], ['fanfut', '🏈 Season Futures', 'league', 0, /^\/fantasy\/futures\//],
    ['watch', '📺 Watching a game', 'watch', /[?&]watch=/], ['trainerpage', '🏋️ Trainer’s Assistant', 'trainer', /^\/training/], ['sbsnch', '📺 Community Channel', 'sbsn', /#\/sbsn/], ['cchat', '💬 Chat', 'chat', /#\/chat/],
    ['hillpage', '⛰️ Hold the Hill', 'hill', /#\/hill/, /^\/hill\//], ['tourpage', '🏆 Tournaments', 'league', /#\/(tourneys|sbtc)/, /^\/(tournaments|t|signup)\//], ['allclubs', '📋 Master Team List', 'club', /#\/myclubs/], ['tixinv', '🎟 Ticket inventory', 'club', /#\/tickets/],
    ['plhq', '⭐ Pro League HQ', 'league', /#\/plhq/], ['seasonpage', '🗂️ Season page', 'league', /#\/season/], ['gamespage', '📋 Games page', 'games', /#\/games/], ['mysb', '🏠 My SmallBall', 'club', /#\/my\b/], ['clubpage', '🧢 Club page', 'club', /#\/team\/|^\/(#\/?)?$/],
    ['realstats', '📊 Real Stats', 'stats', 0, /^\/realstats\//], ['cards', '🃏 Collector Cards', 'cards', 0, /^\/cards\//], ['league', '⚾ Lockout League', 'league', 0, /^\/league\//], ['players', '🏅 Player leaders', 'stats', 0, /^\/players\//], ['records', '📚 Record Book', 'stats', 0, /^\/records\//],
    ['history', '🧬 Team History', 'stats', 0, /^\/history\//], ['honor', '🎖 Honor List', 'stats', 0, /^\/honor\//], ['owners', '👥 Active Owners', 'stats', 0, /^\/owners\//], ['roundup', '☀️ Morning Round-Up', 'alerts', 0, /^\/roundup\//], ['sbalerts', '🔔 SB Alerts', 'alerts', 0, /^\/(alerts|app)\//],
    ['tonight', '🌙 SmallBall Tonight', 'sbsn', 0, /^\/tonight\//], ['sbsnsite', '🎙 SBSN page', 'sbsn', 0, /^\/(sbsn|sbsnlive|live)\//], ['hottakes', '🔥 Hot Takes', 'sbsn', 0, /^\/hottakes\//], ['clans', '🛡️ Clans', 'chat', 0, /^\/clans\//], ['inbox', '✉️ Messages', 'chat', 0, /^\/inbox\//],
    ['skinbtn', '🏟 Stadium skins', 'look', 0, /^\/skins\//], ['look', '🎨 My Look', 'look', 0, /^\/look\//], ['fantasy', '🏈 SmallBall Fantasy', 'league', 0, /^\/fantasy\//], ['playoff', '🏈 CFB Playoff', 'league', 0, /^\/playoff\//]
  ];
  // features to ask about on a website page, after the page itself (each is a section that is always there)
  var PARTS = { hillpage: [['hillclimb', '🧗 The Climb'], ['hillcharges', '⚔️ Charging the Hill'], ['hillresults', '📋 Recent results']], league: [['lgstand', '📊 Standings'], ['lgbest', '⭐ Best of the SBMLB'], ['lgsched', '📅 Schedule']], sbalerts: [['aldue', '⚡ Due Up'], ['alresults', '📦 New results'], ['alemail', '📧 Emails: on or off']] };
  var KEY = 'sbc-fb-rate', API = 'https://smallball-bot.bamafan425.workers.dev/feedback';
  // which feature is this page? takes an address with or without its https://
  function here(u) {
    var a; try { a = new URL(/^https?:/.test(u) ? u : 'https://' + u); } catch (e) { return null; }
    var play = /^play\./.test(a.host), t = play ? a.pathname + a.search + a.hash : a.pathname.replace(/^\/smallball-tools(?=\/)/, '') + (/^#\//.test(a.hash) ? a.hash : '');
    if (!play && /\/(feedback|admin|fixes|gifts|edit|test|misses|share)\//.test(t)) return null;   // forms and back rooms aren't features
    for (var i = 0; i < P.length; i++) { var x = P[i][play ? 3 : 4]; if (x && x.test(t)) return { id: P[i][0], name: P[i][1], area: P[i][2] }; }
    return null;
  }
  // every question for this page, in order: {id, n: the name the vote is kept under, d: what the question calls it, w: the page as a whole}
  function queue(u) {
    var h = here(u); if (!h) return []; var site = !/^(https?:\/\/)?play\./.test(u);
    return [{ id: h.id, n: h.name, d: h.name, w: 1 }].concat(((site && PARTS[h.id]) || []).map(function (x) { return { id: x[0], n: h.name + ': ' + x[1], d: x[1], w: 0 }; }));
  }
  function ask(q) { return q.w ? 'Do you like this page as a whole?' : 'Do you like ' + q.d + '?'; }
  function about(q) { return (q.w ? q.d : 'Just this feature') + ' · goes away once you vote'; }
  function old(r) { if (r.leagues && r.leagues.n === '🗂️ Season page') { r.seasonpage = r.seasonpage || r.leagues; delete r.leagues; } return r; }   // the first day's votes on the whole Season page
  // one press → the new vote. A favorite is a 👍; a 👎 can't be a favorite; pressing the same thumb again takes it back.
  function tap(o, what, name) {
    var r = { v: (o && o.v) || 0, u: (o && o.u) || 0, f: (o && o.f) || 0, n: name || (o && o.n) || '' };
    if (what === 'up') { r.v = r.v === 1 ? 0 : 1; if (!r.v) r.f = 0; } else if (what === 'down') { r.v = r.v === -1 ? 0 : -1; r.f = 0; } else if (what === 'use') r.u = r.u ? 0 : 1; else if (what === 'fav') { r.f = r.f ? 0 : 1; if (r.f) r.v = 1; }
    return r.v || r.u || r.f ? r : null;
  }
  function hex() { var b = crypto.getRandomValues(new Uint8Array(16)); return [].map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function get() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { } o = o && typeof o === 'object' ? o : {}; if (!o.r || typeof o.r !== 'object') o.r = {}; old(o.r); if (!/^[a-f0-9]{32}$/.test(o.tok || '')) o.tok = hex(); return o; }
  function put(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } return o; }
  function set(id, rec) { var o = get(); if (rec) o.r[id] = rec; else delete o.r[id]; o.dirty = 1; return put(o); }
  var tm = 0;
  function send(name, extra) {   // a moment after the last press, so 👍 then ⭐ is one trip; an unsent set goes with the next visit
    clearTimeout(tm); if (!name || String(name).trim().length < 2) return;
    tm = setTimeout(function () {
      var o = get(), sig = JSON.stringify(o.r); if (!o.dirty) return;
      fetch(API, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ do: 'rate', tok: o.tok, name: String(name).trim(), r: o.r }, extra || {})) }).then(function (r) { return r.json(); }).then(function (j) { var n = get(); if (j.ok && JSON.stringify(n.r) === sig) { delete n.dirty; put(n); } }).catch(function () { });
    }, 1200);
  }
  root.SBRate = { pages: P, parts: PARTS, here: here, queue: queue, ask: ask, about: about, old: old, tap: tap, get: get, put: put, set: set, send: send };
})(typeof window === 'undefined' ? globalThis : window);
