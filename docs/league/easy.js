/* ⚾ SBMLB "easy for everyone" helper (Slip, Dec 21, 2026: "make sure its nice and easy to navigate for youngsters to
   old folks. It's a diverse league!"). Loaded right after <div class="wrap"> on every league page (League Central, join,
   clubhouse, Series HQ, Matchup HQ, community, feedback), before the page's own script:
   - one league menu on every page: a row under the title on computers, a big bottom bar on phones
     (Home, My games, Standings, Chat, Help);
   - 🔠 Bigger text button (A / A+), remembered in this browser (localStorage "sblg-big");
   - no text under 13px for the small print (club IDs, stars, notes), and no grey italics;
   - lifts the SBSN live card (assets/sbsn-live.js, --sbc-lift) above the phone bar. */
(function () {
  'use strict';
  if (window.__sblgEasy) return; window.__sblgEasy = 1;
  var me = document.currentScript, wrap = me && me.parentNode, root = '';
  try { root = new URL('.', me.src).href; } catch (e) { root = '/league/'; }
  var here = location.pathname.replace(new URL(root).pathname, '').replace(/index\.html$/, '');   // '', 'club/', 'series/' …
  var big = false; try { big = localStorage.getItem('sblg-big') === '1'; } catch (e) { }
  var H = document.documentElement; if (big) H.classList.add('lg-big');
  var css = document.createElement('style');
  css.textContent =
    // small print: 13px or more, no italics, a little brighter
    '.wrap small{font-size:max(13px,.86em)}.wrap .fine,.wrap .sq,.wrap .sq small,.wrap .day .ghost,.wrap .m .h,.wrap .it .hd,.wrap .count,.wrap .stat span,.wrap .ch .hd,.wrap .ht th,.wrap .daysep{font-size:13px}' +
    '.wrap .day .ghost{font-style:normal;opacity:1;color:#c3cce0}.wrap .st,.wrap .stars,.wrap .sq i,.wrap .unr{font-size:13px}.wrap small[style*="muted"]{color:#bcc6db}' +
    // 🔠 bigger text
    'html.lg-big .wrap{zoom:1.15}' +
    '.wrap .lgx-kick{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px}.lgx-size{margin-left:auto;display:inline-flex;gap:4px;align-items:center;font:700 13px/1 Barlow,system-ui,sans-serif;color:#aab5cd}' +
    '.lgx-size button{all:unset;box-sizing:border-box;min-width:34px;text-align:center;font:800 15px/1 Barlow,system-ui,sans-serif;background:#15264a;color:#f4ebd9;border:1px solid #2a3c66;border-radius:8px;padding:6px 9px;cursor:pointer}' +
    '.lgx-size button.on{border-color:#f2b705;color:#f2b705}.lgx-size button+button{font-size:18px}' +
    // one league menu
    '.lgx-bar{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}' +
    '.lgx-bar a{text-decoration:none;color:#f4ebd9;background:#15264a;border:1px solid #2a3c66;border-radius:999px;padding:8px 14px;font:700 15px/1.1 Barlow,system-ui,sans-serif;white-space:nowrap}' +
    '.lgx-bar a:hover{border-color:#f2b705}.lgx-bar a.on{background:#f2b705;color:#111;border-color:#f2b705}' +
    '@media (max-width:700px){' +
    '.lgx-bar{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;margin:0;gap:0;flex-wrap:nowrap;justify-content:space-around;background:#0f1b3d;border-top:1px solid #2a3c66;padding:6px 2px calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 18px rgba(0,0,0,.35)}' +
    '.lgx-bar a{flex:1;background:none;border:0;border-radius:10px;padding:4px 2px;text-align:center;font-size:12px;color:#c9d2e6}' +
    '.lgx-bar a b{display:block;font-size:22px;line-height:1.15;margin-bottom:1px}.lgx-bar a.on{background:none;color:#f2b705}.lgx-bar a.pc{display:none}' +
    'body{padding-bottom:calc(74px + env(safe-area-inset-bottom,0px))}html{--sbc-lift:70px}}' +
    '@media (min-width:701px){.lgx-bar a b{display:inline;font-weight:inherit;margin-right:5px}}';
  document.head.appendChild(css);
  // the menu: [icon, label, address (from the league root), page it lights up on]
  var L = [['🏠', 'Home', '', ''], ['▶', 'My games', '#start', '#start'], ['📊', 'Standings', '#standings', '#standings'],
    ['🧢', 'My team', 'club/', 'club/', 1], ['💬', 'Chat', 'community/', 'community/'], ['❓', 'Help', '#rules', '#rules']];
  var bar = document.createElement('nav'); bar.className = 'lgx-bar'; bar.setAttribute('aria-label', 'League menu');
  bar.innerHTML = L.map(function (x) {
    var on = x[2].charAt(0) === '#' ? false : here === x[3];
    return '<a href="' + root + x[2] + '"' + (on ? ' class="on" aria-current="page"' : x[4] ? ' class="pc"' : '') + (x[3] === 'club/' ? ' id="nav-club"' : '') + '><b>' + x[0] + '</b>' + x[1] + '</a>';
  }).join('');
  // the size buttons
  var sz = document.createElement('span'); sz.className = 'lgx-size';
  sz.innerHTML = 'Text <button type="button" data-b="0" aria-label="Normal text">A</button><button type="button" data-b="1" aria-label="Bigger text">A+</button>';
  function paint() { Array.prototype.forEach.call(sz.querySelectorAll('button'), function (b) { b.classList.toggle('on', (b.getAttribute('data-b') === '1') === big); }); }
  sz.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; big = b.getAttribute('data-b') === '1';
    H.classList.toggle('lg-big', big); try { localStorage.setItem('sblg-big', big ? '1' : '0'); } catch (x) { } paint(); });
  paint();
  // put them in: size buttons beside the kicker line, the menu under the page title
  function place() {
    if (!wrap) return;
    var kick = wrap.querySelector('.kick'); if (kick) { kick.classList.add('lgx-kick'); kick.appendChild(sz); } else wrap.insertBefore(sz, wrap.firstChild);
    var h1 = wrap.querySelector('h1'), at = h1 ? h1.nextSibling : kick ? kick.nextSibling : wrap.firstChild;
    var old = wrap.querySelector('#nav'); if (old) old.parentNode.removeChild(old);   // League Central's old 12-button row
    wrap.insertBefore(bar, at);
  }
  if (wrap && wrap.querySelector('h1')) place(); else document.addEventListener('DOMContentLoaded', place);
  // Help and Standings on League Central itself: open How it works when it's the target
  function openRules() { if (location.hash === '#rules') { var d = document.getElementById('rules'); if (d) d.open = true; } }
  window.addEventListener('hashchange', openRules); document.addEventListener('DOMContentLoaded', openRules);
})();
