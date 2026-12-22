/* 🎨 My Look on every page (Slip, Dec 22: "Consistent owner name look and team name look… becomes your look across the ecosystem",
   "Include adding clan tags for clan members that wanna rep"). Owners set it at smallball.club/look/ or with /card in Discord; the bot
   keeps it (GET /looks, discord-bot/worker.js). assets/sitebar.js loads this file on every page with the site bar.
   Owner names become a plate in the owner's colors, team names a pennant in the team's, with the clan tag in front. Someone who
   never picked anything looks exactly as before. How a page gets it:
     1. by itself: a name with SmallBall's club-ID link in it, <span>Name <small><a class="cid" href="…/#/team/123">, as on the Hill and the brackets;
     2. by asking: <span data-lk="o" data-id="123">Name</span> ("o" = the owner's name, "t" = the team's name);
     3. in the MLB Lockout League the MLB team's colors lead: add data-lg="#0c2340|#ffffff|#bd3039" (board, words, edge). The owner's own colors stay on the end cap.
   THEMES, own() and the tag colors are the same recipe as discord-bot/art/draw.mjs; tools/look-test.mjs fails if they drift apart. */
(function () {
  'use strict';
  if (window.SBLooks) return;
  var API = 'https://smallball-bot.bamafan425.workers.dev/looks', KEEP = 'sblk-map', MINE = 'sblk-mine';
  // look: [name, color, second color, dark board, light words, edge, pattern, shine, rainbow, bought with Club Bucks]
  var THEMES = {
    navy: ['🔵 Navy pinstripes', '#16305f', '#1d4488', '#0e1b33', '#cfe0ff', '#8fb0ea', 'pin'],
    crimson: ['🔴 Crimson stripes', '#8d0d20', '#c8102e', '#24050a', '#ffd9a0', '#ff8a7a', 'diag'],
    forest: ['🟢 Forest', '#0f4a2d', '#1f7a4a', '#06170f', '#b9f5cf', '#7fd6a2', 'tri'],
    purple: ['🟣 Purple net', '#391470', '#6b2fb8', '#12061f', '#e3ccff', '#b68bf0', 'net'],
    copper: ['🟠 Copper rings', '#8a3b0b', '#c25a12', '#1f0b02', '#ffd3a1', '#ffb66b', 'ring'],
    ice: ['🧊 Ice', '#1a6485', '#3aa3c9', '#061a26', '#d4f5ff', '#a8e8ff', 'scan'],
    gold: ['🏆 Gold foil', '#9a6a12', '#f0c34a', '#1c1303', '#ffe694', '#ffd23f', 'pin', 1, 0, 1],
    night: ['🌙 Night game', '#0a1230', '#27408f', '#050916', '#fff3c4', '#f4e7a8', 'lights', 0, 0, 1],
    holo: ['🌈 Holo', '#2aa8c9', '#ff7ac8', '#0d0d1c', '#f3e9ff', '#c9b8ff', 'net', 1, 1, 1]
  };
  var TEX = {   // [picture, its size]
    pin: ["<svg xmlns='http://www.w3.org/2000/svg' width='6' height='6'><path d='M1 0V6' stroke='#fff' stroke-opacity='.3'/></svg>"],
    diag: ["<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'><path d='M-2 7L7 -2M3 12L12 3' stroke='#000' stroke-opacity='.3' stroke-width='3'/></svg>"],
    tri: ["<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'><path d='M0 10L5 4L10 10Z' fill='#fff' fill-opacity='.25'/></svg>"],
    net: ["<svg xmlns='http://www.w3.org/2000/svg' width='8' height='12'><path d='M0 0L8 12M8 0L0 12' stroke='#fff' stroke-opacity='.28'/></svg>"],
    scan: ["<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><path d='M0 1H4' stroke='#fff' stroke-opacity='.32'/></svg>"]
  };
  function mix(h, to, k) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + to * k).toString(16)).slice(-2); }).join(''); }
  function lum(h) { return 0.3 * parseInt(h.slice(1, 3), 16) + 0.59 * parseInt(h.slice(3, 5), 16) + 0.11 * parseInt(h.slice(5, 7), 16); }
  function own(look) {
    var m = /^own:([0-9a-f]{6})-([0-9a-f]{6})-(pin|diag|tri|net|ring|scan)$/.exec(String(look || '')); if (!m) return null;
    var a = '#' + m[1], b = '#' + m[2], hi = lum(b) > lum(a) ? b : a;
    return ['🎨 My own colors', a, b, mix(a, 0, 0.86), mix(hi, 255, 0.82), mix(hi, 255, 0.45), m[3]];
  }
  // Names are the only words in color, the look's own color made bright (Slip, Dec 22: "Names should be a different color on cards than rest of text"); same as nameC() in draw.mjs
  function nameC(T) {
    var h = T[5], v = [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }), r = v[0], g = v[1], b = v[2], hi = Math.max(r, g, b), d = hi - Math.min(r, g, b), c = '#ffd23f';
    if (hi < 0.5 || d < 0.04) return c;
    var H = 60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4);
    [0.68, 0.72, 0.76, 0.8].some(function (l) { c = '#' + [0, 8, 4].map(function (n) { var k = (n + H / 30) % 12; return ('0' + Math.round(255 * (l - Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16)).slice(-2); }).join(''); return lum(c) >= 155; });
    return c;
  }
  function theme(look) { return (Object.prototype.hasOwnProperty.call(THEMES, look) && THEMES[look]) || own(look); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hex(c, d) { return /^#[0-9a-f]{6}$/i.test(c) ? c : d; }
  // The colored, textured part (a plate's cap, a card's background)
  function paint(T, big) {
    var g = T[8] ? 'linear-gradient(100deg,#ff8ad4,#ffd36b 25%,#7dffb0 50%,#6bd3ff 75%,#c79bff)' : 'linear-gradient(90deg,' + T[1] + ',' + T[2] + ')';
    var t = T[6] === 'ring' ? 'repeating-radial-gradient(circle at 78% 40%,transparent 0 ' + (big ? 9 : 2) + 'px,rgba(255,235,210,.34) ' + (big ? 9 : 2) + 'px ' + (big ? 11 : 3) + 'px)'
      : T[6] === 'lights' ? 'radial-gradient(circle at 50% 18%,#fffbe0 0 16%,rgba(255,246,207,.45) 18%,transparent 62%)' : TEX[T[6]] ? 'url("data:image/svg+xml,' + encodeURIComponent(TEX[T[6]][0]).replace(/'/g, '%27') + '")' : '';
    var s = T[7] ? 'linear-gradient(110deg,transparent 42%,rgba(255,255,255,.6) 48% 56%,transparent 62%)' : '';
    return { img: [s, t, g].filter(Boolean).join(','), size: [s && 'auto', t && (T[6] === 'lights' && big ? '70px 60px' : 'auto'), 'auto'].filter(Boolean).join(',') };
  }
  function tagColors(c) { var a = hex(c[2], '#17213a'), b = hex(c[3], '#facc15'); return [a, b, Math.abs(lum(a) - lum(b)) > 70 ? b : lum(a) > 140 ? '#111111' : '#ffffff']; }
  function tag(c) { var k = tagColors(c); return '<span class="lk-tag" title="Clan: ' + esc(c[1]) + ' (Clan HQ)" style="background:' + k[0] + ';border-color:' + k[1] + ';color:' + k[2] + '">' + esc(c[1]) + '</span>'; }
  // kind 'o' = owner plate, 't' = team pennant. lg = [board, words, edge]: an MLB team's colors.
  function open(kind, T, lg) {
    var p = paint(T || THEMES.navy), L = lg || [T[3], nameC(T), T[5]];
    if (lg && !T) p = { img: 'linear-gradient(90deg,' + lg[2] + ',' + lg[2] + ')', size: 'auto' };
    return '<span class="lk-p lk-' + (kind === 't' ? 't' : 'o') + (T && T[8] && !lg ? ' lk-holo' : '') + '" style="--lk-n:' + L[0] + ';--lk-l:' + L[1] + ';--lk-e:' + L[2] + '"><span class="lk-cap" style="background-image:' + esc(p.img) + ';background-size:' + p.size + '"></span><span class="lk-name">';
  }
  function plate(kind, name, look, c, lg) { var T = theme(look); return (c ? tag(c) : '') + (T || lg ? open(kind, T, lg) + esc(name) + '</span></span>' : esc(name)); }

  var css = document.createElement('style');
  css.textContent =
    '.lk-p{display:inline-flex!important;align-items:stretch;max-width:100%;box-sizing:border-box;vertical-align:middle;background:var(--lk-n)!important;color:var(--lk-l)!important;overflow:hidden;line-height:1.2;text-shadow:none;text-align:left}' +
    '.lk-o{border:max(1.5px,.08em) solid var(--lk-e);border-radius:.32em}' +
    '.lk-t{border-bottom:max(2px,.1em) solid var(--lk-e);-webkit-clip-path:polygon(0 0,100% 0,calc(100% - .42em) 50%,100% 100%,0 100%);clip-path:polygon(0 0,100% 0,calc(100% - .42em) 50%,100% 100%,0 100%);padding-right:.5em}' +
    '.lk-holo.lk-o{border-color:transparent;background:linear-gradient(var(--lk-n),var(--lk-n)) padding-box,linear-gradient(100deg,#ff8ad4,#ffd36b 25%,#7dffb0 50%,#6bd3ff 75%,#c79bff) border-box!important}' +
    '.lk-cap{display:block!important;flex:none;width:.8em}.lk-t .lk-cap{width:.42em}' +
    '.lk-name{display:block!important;min-width:0;font-weight:700;padding:.07em .42em .09em;color:inherit!important;overflow:hidden;text-overflow:ellipsis}' +
    '.lk-tag{display:inline-block!important;vertical-align:middle;margin:0 .35em 0 0;padding:.1em .4em .12em;border:1.5px solid;border-radius:.32em;font:800 max(11px,.72em)/1.15 "Barlow Condensed",Barlow,system-ui,sans-serif;letter-spacing:.02em;text-transform:none;text-shadow:none;white-space:nowrap}';
  (document.head || document.documentElement).appendChild(css);

  var MAP = null;
  function read(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function of(id) {
    if (!MAP || !MAP.clubs) return null; var m = read.mine; if (m === undefined) { m = read(MINE); m = m && Date.now() - m.at < 900000 ? m.clubs : null; read.mine = m; }   // what this browser saved a moment ago
    var hit = null; String(id).split(',').some(function (i) { hit = (m && Object.prototype.hasOwnProperty.call(m, i) ? m[i] : MAP.clubs[i]) || null; return hit; }); return hit;   // "123,456" = any of an owner's clubs
  }
  function wrapNode(node, kind, id, lg) {   // node = the text to dress
    var e = of(id); if (!e) return; var look = kind === 't' ? e.t : e.o, T = theme(look); if (!T && !e.c) return;
    var name = node.nodeType === 3 ? node.nodeValue : node.textContent, box = document.createElement('span'); box.className = 'lk-w'; box.setAttribute('data-lk-done', '1');
    box.innerHTML = (e.c && kind !== 't' ? tag(e.c) : '') + (T ? open(kind, T, lg) + esc(name.trim()) + '</span></span>' : esc(name.trim()));
    if (node.nodeType === 3) { node.parentNode.replaceChild(box, node); if (/\s$/.test(name)) box.parentNode.insertBefore(document.createTextNode(' '), box.nextSibling); } else { node.textContent = ''; node.appendChild(box); }
    room(box);
  }
  // ⛰️ On the Hill a clan tag shows only where there's room (Slip, Dec 22: "Clan tag not needed on hill except when there's room"):
  // it goes when it would cut the name, run past its box or push the row onto another line. Checked again when a box changes width or its tab opens.
  var ROOM = window.ResizeObserver && /\/hill\//.test(location.pathname) ? new ResizeObserver(function (es) { es.forEach(function (e) { if (Math.abs(e.target.clientWidth - (e.target.lkW || 0)) > 1) fit(e.target); }); }) : null;
  function fit(box) {
    if (!box.clientWidth) return;
    Array.prototype.forEach.call(box.querySelectorAll('.lk-w>.lk-tag'), function (t) {
      var n = t.parentNode.querySelector('.lk-name'), off = function (v) { t.style.setProperty('display', v, 'important'); };
      off('none'); var h = box.offsetHeight, w = box.scrollWidth; off('inline-block');
      if (box.offsetHeight > h + 6 || box.scrollWidth > Math.max(w, box.clientWidth) || (n && n.scrollWidth > n.clientWidth + 1)) off('none');
    });
    box.lkW = box.clientWidth;
  }
  function room(w) { if (!ROOM || !w.querySelector('.lk-tag')) return; var b = w.parentNode; while (b.parentNode !== document.body && /^inline|^contents/.test(getComputedStyle(b).display)) b = b.parentNode; ROOM.observe(b); fit(b); }
  function dress(root) {
    if (!MAP) return;
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-lk]:not([data-lk-on])'), function (el) {
      el.setAttribute('data-lk-on', '1'); var lg = String(el.getAttribute('data-lg') || '').split('|'); wrapNode(el, el.getAttribute('data-lk'), el.getAttribute('data-id'), lg.length === 3 ? lg : null);
    });
    Array.prototype.forEach.call((root || document).querySelectorAll('small>a.cid[href*="#/team/"]:not([data-lk-on])'), function (a) {
      a.setAttribute('data-lk-on', '1'); var m = /[^=]#\/team\/(\d+)$/.exec(a.getAttribute('href')); if (!m || /sbx_as=/.test(a.href)) return;
      var box = a.parentNode.parentNode, n = box && box.firstChild; if (n && n.nodeType === 3 && n.nodeValue.trim()) wrapNode(n, 'o', m[1]);
    });
  }
  function start() {
    var c = read(KEEP); if (c && c.clubs) MAP = c; dress();
    if (ROOM && document.fonts) document.fonts.ready.then(function () { Array.prototype.forEach.call(document.querySelectorAll('.lk-w'), room); });
    var t = 0; new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; dress(); }, 30); }).observe(document.body, { childList: true, subtree: true });
    if (!c || Date.now() - (c.got || 0) > 60000) fetch(API).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.clubs) return; var first = !MAP; MAP = d; d.got = Date.now(); try { localStorage.setItem(KEEP, JSON.stringify(d)); } catch (e) { }
      if (!first) Array.prototype.forEach.call(document.querySelectorAll('[data-lk-on]'), function (el) { if (!el.querySelector('[data-lk-done]') && !(el.parentNode.parentNode.querySelector && el.parentNode.parentNode.querySelector('[data-lk-done]'))) el.removeAttribute('data-lk-on'); });   // names that got a look since the kept copy
      dress();
    }).catch(function () { });
  }
  window.SBLooks = { THEMES: THEMES, theme: theme, own: own, nameC: nameC, paint: paint, plate: plate, tag: tag, tagColors: tagColors, of: of, dress: dress, esc: esc };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
