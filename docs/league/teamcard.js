/* ⚾🃏 SBMLB team cards (Slip, Dec 22: "League Central for MLB cards and more readable on the website… Clubhouses can trick out theirs
   together"; he picked "Yes, all three"). One card per MLB team, in its colors with our own letter badge (never a real logo), the
   squad's record and reps, the motto the squad picked (a mod approved it), stickers, and a SmallBall man. Squads vote on the pattern
   and chip Club Bucks into a pot on their Clubhouse page; the pot's level makes the card shinier (Base, Stitched, Gold foil, Holo).
   The squad's choices live on the bot (GET /mlbcard, discord-bot/worker.js "SBMLB team cards"); this file only draws.
     SBTeamCard.load(fn)                    fn(data) once the squad choices are in (cached for a minute)
     SBTeamCard.html(city, t, info, card)   t = the page's TEAMS[city]; info = { rec, reps, cap, earned: ['sweep', …], small }
   Classes are all tcd-… (SmallBall's own page styles plain names). */
(function () {
  'use strict';
  if (window.SBTeamCard) return;
  var API = 'https://smallball-bot.bamafan425.workers.dev/mlbcard', KEEP = 'sblg-tcards', IMG = (document.currentScript && document.currentScript.src || '').replace(/league\/teamcard\.js.*$/, '') + 'realstats/img/s/';
  var TEX = {
    pin: "<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22'><path d='M1 0V22' stroke='#fff' stroke-opacity='.12' stroke-width='2'/></svg>",
    diag: "<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'><path d='M-5 15L15 -5M5 25L25 5' stroke='#fff' stroke-opacity='.1' stroke-width='7'/></svg>",
    tri: "<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28'><path d='M0 28L14 10L28 28Z' fill='#fff' fill-opacity='.08'/></svg>",
    net: "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='24'><path d='M0 0L16 24M16 0L0 24' stroke='#fff' stroke-opacity='.13'/></svg>",
    scan: "<svg xmlns='http://www.w3.org/2000/svg' width='6' height='6'><circle cx='3' cy='3' r='1.1' fill='#fff' fill-opacity='.2'/></svg>"
  };
  var EDGE = [null, null, 'linear-gradient(120deg,#8a6a1f,#ffe08a 35%,#b8892b 55%,#fff2b8 70%,#8a6a1f)', 'linear-gradient(120deg,#ff7ad9,#7ae0ff,#b6ff7a,#ffe27a,#ff7ad9)'];
  var LV = ['', 'Stitched', 'Gold foil', 'Holo'];
  var EARN = { sweep: ['🧹', 'Sweep', 'Swept a series'], streak: ['🔥', 'Streak', 'Won 3 game days in a row'], best: ['🏆', 'Best record', 'Best record in the league'] };
  var MEN = ['swing', 'windup', 'set', 'sprint', 'ready', 'high', 'flyball', 'gun', 'slide'];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var css = '.tcd{box-sizing:border-box;border-radius:16px;padding:4px;margin:0 0 12px;box-shadow:0 6px 18px rgba(0,0,0,.4);max-width:640px}' +
    '.tcd *{box-sizing:border-box}.tcd-in{position:relative;overflow:hidden;border-radius:12px;min-height:112px}' +
    '.tcd-tx,.tcd-sh,.tcd-holo{position:absolute;inset:0;pointer-events:none}.tcd-sh{background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.26) 42%,transparent 54%)}' +
    '.tcd-holo{background:linear-gradient(115deg,rgba(255,122,217,.3),rgba(122,224,255,.3),rgba(182,255,122,.26),rgba(255,226,122,.3))}' +
    '.tcd-lp{position:absolute;left:0;top:0;bottom:0;width:112px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35)}' +
    '.tcd-bdg{display:inline-block;border:4px solid;border-radius:12px;padding:6px 10px;font:normal 800 30px/1 Barlow,system-ui,sans-serif;letter-spacing:.5px}' +
    '.tcd-bd{position:relative;margin:12px 104px 12px 124px;background:rgba(5,10,25,.74);border-radius:10px;padding:8px 12px}' +
    '.tcd-nm{font:400 26px/1.08 "Alfa Slab One",Georgia,serif;color:#fff;margin:0}.tcd-sub{font:700 15px/1.3 Barlow,system-ui,sans-serif;color:#e6ecfa}' +
    '.tcd-mo{font:600 italic 15px/1.3 Barlow,system-ui,sans-serif;color:#ffe9a8;margin-top:2px}' +
    '.tcd-mn{position:absolute;right:10px;bottom:4px;height:96px;image-rendering:pixelated}' +
    '.tcd-stk{display:inline-flex;gap:3px;vertical-align:middle}.tcd-stk img{width:26px;height:26px}' +
    '.tcd-ern{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.tcd-ern i{font-style:normal}.tcd-ern>span:not(.tcd-stk){font:700 12px/1 Barlow,system-ui,sans-serif;background:rgba(255,210,63,.16);color:#ffe9a8;border:1px solid rgba(255,210,63,.45);border-radius:999px;padding:3px 7px}' +
    '.tcd-lv{position:absolute;left:8px;bottom:6px;font:800 11px/1 "Barlow Condensed",Barlow,system-ui,sans-serif;letter-spacing:1px;text-transform:uppercase;background:rgba(0,0,0,.6);color:#ffd23f;padding:3px 6px;border-radius:5px}' +
    '.tcd.tcd-sm .tcd-lp{width:84px}.tcd.tcd-sm .tcd-bdg{font-size:22px;padding:4px 7px;border-width:3px}.tcd.tcd-sm .tcd-bd{margin:10px 70px 10px 94px}.tcd.tcd-sm .tcd-nm{font-size:22px}.tcd.tcd-sm .tcd-mn{height:78px;right:4px}' +
    '@media (max-width:520px){.tcd-ern i{display:none}.tcd .tcd-lp{width:84px}.tcd .tcd-bdg{font-size:22px;padding:4px 7px;border-width:3px}.tcd .tcd-bd{margin:10px 66px 10px 94px}.tcd .tcd-nm{font-size:21px}.tcd .tcd-sub,.tcd .tcd-mo{font-size:14px}.tcd .tcd-mn{height:74px;right:2px}.tcd .tcd-stk img{width:22px;height:22px}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var DATA = null, WAIT = [];
  try { var c = JSON.parse(localStorage.getItem(KEEP) || 'null'); if (c && c.at > Date.now() - 60000) DATA = c.d; } catch (e) { }
  function load(fn) {
    if (DATA) { fn(DATA); return; }
    WAIT.push(fn); if (WAIT.length > 1) return;
    var done = function (d) { DATA = d || { cards: {} }; var w = WAIT; WAIT = []; w.forEach(function (f) { try { f(DATA); } catch (e) { } }); };
    fetch(API).then(function (r) { return r.json(); }).then(function (d) { if (d && d.ok) { try { localStorage.setItem(KEEP, JSON.stringify({ at: Date.now(), d: d })); } catch (e) { } done(d); } else done(null); }).catch(function () { done(null); });
  }
  function fresh(d) { DATA = d; try { localStorage.setItem(KEEP, JSON.stringify({ at: Date.now(), d: d })); } catch (e) { } }
  function html(city, t, info, card) {
    info = info || {}; card = card || ((DATA && DATA.cards) || {})[city] || {};
    t = t || [city, '?', '#16305f', '#ffffff', '#8fb0ea'];
    var lv = Math.max(0, Math.min(3, card.lvl || 0)), look = TEX[card.look] ? card.look : 'pin', h = 0;
    for (var i = 0; i < city.length; i++) h = (h * 31 + city.charCodeAt(i)) >>> 0;
    var man = MEN[h % MEN.length], nick = String(t[0]).replace(/^(Baltimore|Boston|New York|Tampa Bay|Toronto|Chicago|Cleveland|Detroit|Kansas City|Minnesota|Los Angeles|Texas|Houston|Seattle|Atlanta|Miami|Philadelphia|Washington|Cincinnati|Milwaukee|Pittsburgh|St\. Louis|Colorado|Arizona|San Diego|San Francisco) /, '');
    var sub = [info.rec, info.reps ? info.reps + ' rep' + (info.reps > 1 ? 's' : '') : '', info.cap ? '🧢 ' + info.cap : ''].filter(Boolean).join(' · ');
    var stk = (card.stk || []).map(function (k) { return '<img src="' + API + '/stk/' + encodeURIComponent(k) + '.svg" alt="' + esc(((DATA && DATA.stickers) || {})[k] || k) + ' sticker" title="' + esc(((DATA && DATA.stickers) || {})[k] || k) + '">'; }).join('');
    var ern = (info.earned || []).filter(function (k) { return EARN[k]; }).map(function (k) { return '<span title="' + EARN[k][2] + ' (earned)">' + EARN[k][0] + '<i> ' + EARN[k][1] + '</i></span>'; }).join('');
    return '<div class="tcd' + (info.small ? ' tcd-sm' : '') + '" style="background:' + (EDGE[lv] || t[4]) + '" role="img" aria-label="' + esc(t[0] + ' team card' + (card.motto ? ': ' + card.motto : '')) + '">' +
      '<div class="tcd-in" style="background:linear-gradient(110deg,' + t[2] + ' 0%,' + t[2] + ' 55%,' + t[4] + ' 140%)">' +
      '<div class="tcd-tx" style="background-image:url(&quot;data:image/svg+xml,' + encodeURIComponent(TEX[look]).replace(/'/g, '%27') + '&quot;)"></div>' + (lv === 3 ? '<div class="tcd-holo"></div>' : '') + (lv >= 2 ? '<div class="tcd-sh"></div>' : '') +
      '<div class="tcd-lp"><span class="tcd-bdg" style="background:' + t[2] + ';color:' + t[3] + ';border-color:' + t[4] + '">' + esc(t[1]) + '</span></div>' +
      '<div class="tcd-bd"><p class="tcd-nm">' + esc(nick) + '</p>' + (sub ? '<div class="tcd-sub">' + esc(sub) + '</div>' : '') + (card.motto ? '<div class="tcd-mo">“' + esc(card.motto) + '”</div>' : '') + (ern || stk ? '<div class="tcd-ern">' + (stk ? '<span class="tcd-stk">' + stk + '</span>' : '') + ern + '</div>' : '') + '</div>' +
      '<img class="tcd-mn" src="' + IMG + man + '.png" alt="">' + (lv ? '<span class="tcd-lv">' + LV[lv] + '</span>' : '') + '</div></div>';
  }
  // Stickers a team earns on the field (never sold): from league.json. 🧹 won every day of a finished series, 🔥 won its last 3
  // finished game days, 🏆 the best record in the league (with at least one game day won).
  function earned(D, city) {
    var out = [], days = [], all = (D.past || []).concat(D.series || []);
    all.forEach(function (s) { if (s.home !== city && s.away !== city) return; var me = s.home === city ? 'h' : 'a', ds = (s.days || []).filter(function (d) { return d.done && !d.off && d.w !== 'rain'; });
      if (s.status === 'final' && ds.length && ds.every(function (d) { return d.w === me; })) out.indexOf('sweep') < 0 && out.push('sweep');
      ds.forEach(function (d) { days.push(d.w === me); }); });
    if (days.length >= 3 && days.slice(-3).every(Boolean)) out.push('streak');
    var S = D.standings || {}, mine = S[city], best = Object.keys(S).every(function (k) { var x = S[k]; return !mine || (x.w - x.l) <= (mine.w - mine.l); });
    if (mine && mine.w > 0 && best) out.push('best');
    return out;
  }
  window.SBTeamCard = { load: load, html: html, earned: earned, fresh: fresh, api: API };
})();
