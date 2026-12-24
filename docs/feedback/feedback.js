/* 📝 The feedback form (see index.html for how the pieces fit). Plain script, no libraries. */
(function () {
  'use strict';
  var API = 'https://smallball-bot.bamafan425.workers.dev/feedback', EMB = window.parent !== window;
  var HOSTS = ['https://play.smallball.com', 'https://smallball.club', 'https://www.smallball.club', 'https://slipnsliders.github.io', location.origin];
  var AREAS = [['club', '🧢 Club page'], ['games', '📋 Games & box scores'], ['watch', '📺 Watching a game'], ['trainer', '🏋️ Trainer'], ['hill', '⛰️ Hill & bets'], ['league', '🏆 Tournaments & leagues'], ['stats', '📊 Stats'], ['chat', '💬 Chat & messages'], ['cards', '🃏 Cards'], ['sbsn', '🎙 SBSN'], ['alerts', '🔔 Alerts & email'], ['look', '🎨 Looks & skins'], ['site', '🌐 SmallBall.Club'], ['phone', '📱 Phone layout'], ['sb', '⚾ SmallBall itself'], ['other', '🤷 Something else']];
  // 🎯 So close: the first row also starts the sentence for you
  var CLOSE = { '🤏 Really close, one tweak': 'This is really close, but tweak…', '👍 Good direction, but…': 'Good direction, but…', '🔀 Right idea, wrong spot': 'Right idea, but it belongs…', '❤️ Love it, one thing': 'Love it. The one thing I\'d change…' };
  var TY = {
    bug: { q: 'What went wrong?', ph: 'I pressed… and it…', rows: [['often', 'Does it happen again?', ['🔁 Every time', '🎲 Sometimes', '1️⃣ Just once']], ['sev', 'How bad?', ['🛑 Can\'t use it', '😕 Annoying', '🤏 Tiny']]] },
    idea: { q: 'What would make it better?', ph: 'I think this would look better like…', rows: [['sev', 'It\'s about…', ['👀 How it looks', '🧭 Finding things', '➕ Something new', '✏️ Wording', '⚡ Speed']]] },
    close: { q: 'What needs the tweak?', ph: 'This is really close, but…', rows: [['often', 'How close is it?', Object.keys(CLOSE)], ['sev', 'Tweak the…', ['📐 Size', '📍 Spot', '🎨 Colors', '✏️ Wording', '🔢 Numbers', '👆 Way it works']]] },
    old: { q: 'What did you like about the old one?', ph: 'I liked it better when…', rows: [['often', 'When did it change?', ['📅 This week', '🗓️ A while back', '🤷 Not sure']], ['sev', 'What should we do?', ['⏪ Put it back', '🔀 Let me choose', '🤝 Mix old and new']]] }
  };
  var MAKE = ['Bigger', 'Smaller', 'Simpler', 'More colorful', 'Calmer', 'Easier to read', 'Fewer taps', 'Moved somewhere better', 'Better on a phone', 'More like the old one'];
  var ST = { new: '📥 Got it', look: '👀 Looking', plan: '🛠 Planned', done: '✅ Done', no: '🚫 Not now' };
  var S = { ty: '', area: '', often: '', sev: '', make: [], shots: [], from: {}, club: '', topic: '', mine: [], ss: null, snap: false, ppHand: false, sending: false, set: [], pops: [], hints: {}, tried: null }, PO = '';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; };
  var tell = function (o) { if (EMB && PO) { o.sbfb = 1; parent.postMessage(o, PO); } };
  var post = function (o) { return fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) }).then(function (r) { return r.json().catch(function () { return { error: 'No answer. Try again in a minute.' }; }); }); };
  var tick = function (id) { return '#' + String(id).slice(-5).toUpperCase(); };

  // ── What you're viewing from, worked out by itself ──
  function device() {
    var u = navigator.userAgent, m, touchMac = /Macintosh/.test(u) && navigator.maxTouchPoints > 1, f = {};
    f.os = /iPhone|iPod/.test(u) ? 'iPhone' : /iPad/.test(u) || touchMac ? 'iPad' : /Android/.test(u) ? 'Android' : /CrOS/.test(u) ? 'Chromebook' : /Windows/.test(u) ? 'Windows' : /Macintosh/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : 'Unknown';
    if ((m = /(?:iPhone )?OS (\d+[_.]\d+)/.exec(u)) && /iP/.test(u)) f.os += ' ' + m[1].replace('_', '.'); else if ((m = /Android (\d+)/.exec(u))) f.os += ' ' + m[1];
    f.br = (m = /Edg(?:A|iOS)?\/(\d+)/.exec(u)) ? 'Edge ' + m[1] : (m = /OPR\/(\d+)/.exec(u)) ? 'Opera ' + m[1] : (m = /(?:Firefox|FxiOS)\/(\d+)/.exec(u)) ? 'Firefox ' + m[1] : (m = /SamsungBrowser\/(\d+)/.exec(u)) ? 'Samsung Internet ' + m[1] : (m = /(?:Chrome|CriOS)\/(\d+)/.exec(u)) ? 'Chrome ' + m[1] : (m = /Version\/(\d+).*Safari/.exec(u)) ? 'Safari ' + m[1] : 'Other browser';
    f.dev = /iPhone|iPod/.test(u) || (/Android/.test(u) && /Mobile/.test(u)) ? 'Phone' : /iPad/.test(u) || touchMac || /Android/.test(u) ? 'Tablet' : 'Computer';
    f.scr = screen.width + ' × ' + screen.height; f.win = innerWidth + ' × ' + innerHeight; f.zoom = (Math.round((window.devicePixelRatio || 1) * 100) / 100) + '×';
    f.lang = navigator.language || ''; try { f.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { }
    return f;
  }
  // a link without anything private: only the parts that say which page it is
  function page(u) { try { var a = new URL(u, location.href), keep = ['team', 'club', 'watch', 'game', 'id', 't', 'season', 'league', 'at', 'k2'], q = keep.filter(function (k) { return /^[\w.-]{1,24}$/.test(a.searchParams.get(k) || ''); }).map(function (k) { return k + '=' + a.searchParams.get(k); }).join('&'); return a.host + a.pathname + (q ? '?' + q : '') + (/^#\//.test(a.hash) ? a.hash.split('?')[0] : ''); } catch (e) { return ''; } }
  function guess(p) {
    var T = [[/watch=/, 'watch'], [/\/training/, 'trainer'], [/#\/(sbsn)|\/(sbsn|sbsnlive|tonight|hottakes|live|booth)\//, 'sbsn'], [/#\/(chat|community)|\/(inbox|forums?|clans)\//, 'chat'], [/#\/hill|\/(hill|brawl)\//, 'hill'], [/#\/(tour|season|plhq|leagues)|\/(t|league|tournaments|signup|playoff|fantasy)\//, 'league'], [/#\/(games?|game)/, 'games'], [/#\/(team|my|master)/, 'club'], [/\/cards\//, 'cards'], [/\/(stats|realstats|records|history|honor|owners|players)\/|#\/(leaders|upsets)/, 'stats'], [/\/(alerts|app|roundup)\//, 'alerts'], [/\/(skins|logos|look)\//, 'look'], [/^play\./, 'club']];
    for (var i = 0; i < T.length; i++) if (T[i][0].test(p)) return T[i][1];
    return p ? 'site' : '';
  }

  // ── Paint ──
  function chips(box, list, cur, fn, multi) {
    box.innerHTML = list.map(function (x) { var v = x[0], on = multi ? cur.indexOf(v) >= 0 : cur === v; return '<button type="button" data-v="' + esc(v) + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '>' + esc(x[1]) + '</button>'; }).join('');
    box.onclick = function (e) { var b = e.target.closest('[data-v]'); if (!b) return; fn(b.dataset.v); };
  }
  var allAreas = false;
  // the place we worked out, and the rest a tap away
  function areas() { var cur = AREAS.filter(function (x) { return x[0] === S.area; }); chips($('area'), cur.length && !allAreas ? cur.concat([['+', '✏️ Somewhere else']]) : AREAS, S.area, function (v) { allAreas = v === '+'; if (v !== '+') S.area = v; areas(); prompt(); }); $('sbtip').hidden = S.area !== 'sb'; }
  function setType(ty) {
    S.ty = ty; S.often = S.sev = ''; document.body.dataset.ty = ty; var P = $('pick'), T = TY[ty]; P.classList.add('set');
    P.querySelectorAll('[data-ty]').forEach(function (b) { var on = b.dataset.ty === ty; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('tq').textContent = S.topic || T.q; $('t').placeholder = T.ph; $('f').hidden = false; $('err').textContent = '';
    var Q = $('quick'); Q.innerHTML = '';
    T.rows.forEach(function (r) { var l = document.createElement('label'), c = document.createElement('div'); l.textContent = r[1]; c.className = 'chips'; c.setAttribute('role', 'group'); c.setAttribute('aria-label', r[1]); Q.appendChild(l); Q.appendChild(c);
      (function draw() { chips(c, r[2].map(function (x) { return [x, x]; }), S[r[0]], function (v) { S[r[0]] = S[r[0]] === v ? '' : v; if (ty === 'close' && r[0] === 'often') $('t').placeholder = CLOSE[S.often] || T.ph; draw(); }); })(); });
    rate(); prompt(); hint(); if (!matchMedia('(pointer:coarse)').matches) $('t').focus({ preventScroll: true });
  }
  $('pick').onclick = function (e) { var b = e.target.closest('[data-ty]'); if (b) setType(b.dataset.ty); };

  // ── 🔎 Check this first: compare what they type with their own switches (hints.js), live ──
  var hintT = 0, hintSig = '', LATEST = '';
  var nm = function (n) { return String(n).replace(/(, | \().*$/, '').slice(0, 60); };
  function hint() {
    var B = $('hint'), L = window.SBHints ? SBHints.find($('t').value, S.ty, S.set, S.pops).filter(function (h) { var o = S.hints[h.id]; return !o || o.did === 'shown'; }) : [];
    if (!L.length && S.ty === 'bug' && LATEST && !S.hints.update && S.from.ver && SBHints.newer(S.from.ver, LATEST)) L = [{ kind: 'update', id: 'update', name: 'Club Kit ' + S.from.ver }];
    var sig = S.ty + L.map(function (h) { return h.id; }).join(); if (sig === hintSig) return; hintSig = sig; B.hidden = !L.length;
    B.innerHTML = L.map(function (h) {
      var n = '<b>' + esc(nm(h.name)) + '</b>', W = { off: S.ty === 'idea' ? ['We already have this!', 'It\'s ' + n + ', and yours is switched off.', 'Turn it on'] : ['Check this first', 'Your ' + n + ' switch is off.', 'Turn it on'], hides: ['Check this first', n + ' is on. That could be why.', 'Turn it off'], offer: ['You can turn this off', 'It\'s the ' + n + ' switch.', 'Turn it off'], grumpy: ['Check this first', '<b>😤 Grumpy Mode</b> is on, and it keeps ' + n + ' quiet.', 'Turn Grumpy off'], mute: ['Check this first', 'You muted ' + n + ' with 🔕.', 'Unmute it'], na: ['Not on this device', n + ' isn\'t in the ' + esc(S.from.ed || 'edition') + '.', ''], update: ['A newer kit is out', 'You\'re on ' + esc(S.from.ver) + ', and ' + esc(LATEST) + ' may already fix this.', '<a href="https://smallball.club/update/" target="_blank" rel="noopener">How to update ↗</a>'] }[h.kind];
      if (h.kind !== 'na' || !S.hints[h.id]) S.hints[h.id] = S.hints[h.id] || { n: nm(h.name), k: h.kind, did: 'shown' };
      return '<div class="hint" data-h="' + esc(h.id) + '"><i>🔎</i><div><strong>' + W[0] + '</strong><span>' + W[1] + '</span></div><div class="hb">' + (/^<a/.test(W[2]) ? W[2] : W[2] ? '<button type="button" class="yes" data-fix>' + W[2] + '</button>' : '') + '<button type="button" class="nah" data-nah>Not it</button></div></div>';
    }).join('');
    B._l = L;
  }
  $('t').addEventListener('input', function () { clearTimeout(hintT); hintT = setTimeout(hint, 350); });
  $('hint').onclick = function (e) {
    var b = e.target.closest('button'), c = e.target.closest('[data-h]'); if (!b || !c) return; var h = ($('hint')._l || []).filter(function (x) { return x.id === c.dataset.h; })[0]; if (!h) return;
    if ('nah' in b.dataset) { S.hints[h.id].did = 'no'; hintSig = ''; hint(); return; }
    S.hints[h.id].did = 'tried'; b.disabled = true; b.textContent = 'One moment…';   // the kit flips it, reloads the page, then asks if that fixed it
    tell({ do: 'flip', k: h.k || '', pop: h.pop || '', on: !!h.to, name: nm(h.name), draft: draft() });
  };
  function draft() { var d = { ty: S.ty, area: S.area, often: S.often, sev: S.sev, topic: S.topic, make: S.make, hints: S.hints, hand: S.ppHand }; ['t', 'p1', 'p3', 'p4', 'pp'].forEach(function (i) { d[i] = $(i).value; }); return d; }
  function undraft(d) {   // still broken after the flip: everything they typed is back
    if (!d || !TY[d.ty]) return; S.topic = String(d.topic || ''); S.hints = d.hints || {}; if (d.area) S.area = d.area; ['t', 'p1', 'p3', 'p4', 'pp'].forEach(function (i) { $(i).value = d[i] || ''; }); S.make = d.make || []; S.ppHand = !!d.hand; setType(d.ty); S.often = d.often || ''; S.sev = d.sev || ''; $('quick').querySelectorAll('[data-v]').forEach(function (b) { var on = b.dataset.v === S.often || b.dataset.v === S.sev; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); areas(); prompt();
  }
  // the settings snapshot, in words: every switch that isn't how it comes
  function settings() {
    var O = [], F = []; S.set.forEach(function (x) { if (x[4] === 'na' || x[2] === x[3]) return; (x[2] ? O : F).push(nm(x[1])); });
    S.from.sw = S.set.length ? [F.length ? 'Off: ' + F.join(' · ') : '', O.length ? 'On: ' + O.join(' · ') : '', S.pops.length ? 'Muted 🔕: ' + S.pops.map(function (x) { return nm(x[1]); }).join(' · ') : ''].filter(Boolean).join('. ') || 'All as they come' : '';
  }

  function autoInfo() {
    var f = S.from, L = [['Page', f.page], ['Using', f.ed ? 'Club Kit ' + (f.ver || '') + ' (' + f.ed + ')' : 'The website'], ['Browser', f.br], ['Device', [f.dev, f.os].filter(Boolean).join(' · ')], ['Window', f.win + ' of ' + f.scr + ' at ' + f.zoom], ['Colors', f.look], ['Club', S.club ? '#' + S.club : ''], ['Kit settings', f.sw], ['Other choices', f.opts], ['Time zone', f.tz]].filter(function (x) { return x[1]; });
    $('autos').textContent = '🔎 Goes along: ' + [f.dev, f.br, f.ed ? 'Club Kit ' + (f.ver || '') : ''].filter(Boolean).join(', ') + (f.sw ? ', your kit settings' : '') + ' and the page';
    $('autol').innerHTML = L.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('');
  }
  // ── ✨ The prompt helper: it writes itself until you type in it ──
  function prompt() {
    chips($('p2'), MAKE.map(function (x) { return [x, x]; }), S.make, function (v) { var i = S.make.indexOf(v); if (i >= 0) S.make.splice(i, 1); else S.make.push(v); prompt(); }, true);
    if (S.ppHand) return;
    var a = $('p1').value.trim(), k = $('p3').value.trim(), w = $('p4').value.trim(), ar = (AREAS.filter(function (x) { return x[0] === S.area; })[0] || ['', ''])[1].replace(/^\S+\s/, '');
    if (!a && !k && !w && !S.make.length) { $('pp').value = ''; return; }
    var dot = function (s) { return s.replace(/[.\s]+$/, ''); };
    $('pp').value = ['Change ' + (a ? dot(a) : 'this part') + (ar ? ' (' + ar + ')' : '') + '.', S.make.length ? 'Make it: ' + S.make.join(', ').toLowerCase() + '.' : '', k ? 'Keep ' + dot(k) + ' as it is.' : '', w ? 'The goal: I can ' + dot(w) + '.' : '', S.from.dev ? 'I use it on a ' + S.from.dev.toLowerCase() + '.' : ''].filter(Boolean).join('\n');
  }
  ['p1', 'p3', 'p4'].forEach(function (i) { $(i).oninput = prompt; });
  $('pp').oninput = function () { S.ppHand = !!$('pp').value.trim(); };

  // ── 📸 Pictures: the full screen first, then the spot ──
  var CANSNAP = function () { return EMB ? S.snap : !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !matchMedia('(pointer:coarse)').matches; };
  function pix() {
    var h = S.shots.map(function (s, i) { return '<div class="shot"><figure><figcaption><i>✓</i>Full screen</figcaption><button type="button" class="im" data-edit="' + i + '" title="Mark the spot or hide something"><img alt="Your full screenshot" src="' + s.full + '"></button></figure><figure><figcaption>' + (s.spot ? '<i>✓</i>' : '<i class="no">2</i>') + 'The spot</figcaption><button type="button" class="im" data-edit="' + i + '">' + (s.spot ? '<img alt="The part you marked" src="' + s.spot + '">' : '🎯 Mark it') + '</button></figure></div><div class="sl"><button type="button" class="lk" data-edit="' + i + '">Mark or hide something</button><button type="button" class="lk" data-del="' + i + '">Take it off</button></div>'; }).join('');
    if (S.shots.length < 2) h += '<div class="drop" id="drop"><div class="bs">' + (CANSNAP() ? '<button type="button" class="big" data-snap>📸 ' + (S.shots.length ? 'Snap another' : 'Snap my screen') + '</button>' : '') + '<button type="button" class="big' + (CANSNAP() ? ' g' : '') + '" data-file>🖼 ' + (CANSNAP() ? 'Add a picture' : 'Add a screenshot') + '</button></div><p>' + (matchMedia('(pointer:coarse)').matches ? 'Full screen first, then you mark the spot.' : 'Or paste one (Ctrl+V) or drop it here. Next you mark the spot.') + '</p></div>';
    $('pix').innerHTML = h;
  }
  $('pix').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.edit) editor(+d.edit); else if (d.del) { S.shots.splice(+d.del, 1); pix(); } else if ('file' in d) $('file').click(); else if ('snap' in d) snap();
  };
  $('file').onchange = function () { var f = $('file').files[0]; $('file').value = ''; if (f) addFile(f); };
  addEventListener('paste', function (e) { var it = [].slice.call((e.clipboardData || {}).items || []).filter(function (x) { return /^image\//.test(x.type); })[0]; if (it && S.ty && $('ed').hidden) { e.preventDefault(); addFile(it.getAsFile()); } });
  ['dragover', 'dragleave', 'drop'].forEach(function (k) { addEventListener(k, function (e) { var d = $('drop'); if (!d || !e.dataTransfer || [].indexOf.call(e.dataTransfer.types, 'Files') < 0) return; e.preventDefault(); d.classList.toggle('over', k === 'dragover'); if (k === 'drop' && S.ty && e.dataTransfer.files[0]) addFile(e.dataTransfer.files[0]); }); });
  function fail(t) { $('err').textContent = t; }
  function addFile(f) { if (!/^image\//.test(f.type)) return fail('That isn\'t a picture.'); var u = URL.createObjectURL(f); addUrl(u, function () { URL.revokeObjectURL(u); }); }
  function addUrl(u, done) {
    if (S.shots.length >= 2) return fail('Two screenshots is plenty. Take one off to add another.');
    var im = new Image(); im.onload = function () {
      var k = Math.min(1, 1920 / im.naturalWidth, 2600 / im.naturalHeight), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); if (done) done();
      S.shots.push({ c: c, hide: [], box: null, full: '', spot: '' }); render(S.shots.length - 1); fail(''); pix(); editor(S.shots.length - 1);
    };
    im.onerror = function () { if (done) done(); fail('Couldn\'t open that picture. Try a PNG or JPG.'); }; im.src = u;
  }
  function jpg(c) { var q = .86, d = c.toDataURL('image/jpeg', q); while (d.length > 1900000 && q > .4) { q -= .14; d = c.toDataURL('image/jpeg', q); } return d; }
  function covered(s) { var c = document.createElement('canvas'); c.width = s.c.width; c.height = s.c.height; var g = c.getContext('2d'); g.drawImage(s.c, 0, 0); g.fillStyle = '#000'; s.hide.forEach(function (r) { g.fillRect(r.x, r.y, r.w, r.h); }); return c; }
  function render(i) {
    var s = S.shots[i], c = covered(s), b = s.box; s.spot = '';
    if (b) { var p = 14, x = Math.max(0, b.x - p), y = Math.max(0, b.y - p), w = Math.min(c.width - x, b.w + p * 2), h = Math.min(c.height - y, b.h + p * 2), z = Math.min(2, Math.max(1, 700 / w)), o = document.createElement('canvas'); o.width = Math.round(w * z); o.height = Math.round(h * z); o.getContext('2d').drawImage(c, x, y, w, h, 0, 0, o.width, o.height); s.spot = jpg(o); ring(c.getContext('2d'), b, c.width); }
    s.full = jpg(c);
  }
  function ring(g, b, W) { var l = Math.max(3, W / 320); g.lineWidth = l * 2; g.strokeStyle = '#fff'; g.strokeRect(b.x, b.y, b.w, b.h); g.lineWidth = l; g.strokeStyle = '#ff2d4a'; g.strokeRect(b.x, b.y, b.w, b.h); }

  // The marker: drag a box around the problem; ⬛ covers anything private (covered for good before it is sent)
  function editor(i) {
    var s = S.shots[i], E = $('ed'), mode = 'box', st = null, cur = null, back = { box: s.box, hide: s.hide.slice() }, hist = [];
    E.innerHTML = '<div class="eh"><b id="eq"></b><div class="chips" id="em"></div></div><div class="wrap"><canvas></canvas></div><div class="ef"><button type="button" class="big g" data-a="undo">↩ Undo</button><button type="button" class="big g" data-a="no">Cancel</button><button type="button" class="big one-main" data-a="ok">Looks good</button></div>';
    E.hidden = false; tell({ do: 'wide', on: true }); var cv = E.querySelector('canvas'), g = cv.getContext('2d'); cv.width = s.c.width; cv.height = s.c.height;
    var tools = function () { $('eq').textContent = mode === 'box' ? 'Drag a box around the spot' : 'Drag over anything private'; chips($('em'), [['box', '🎯 The spot'], ['hide', '⬛ Hide something']], mode, function (v) { mode = v; tools(); }); };
    var draw = function () { g.drawImage(covered(s), 0, 0); var b = cur && mode === 'box' ? cur : s.box; if (b) { g.fillStyle = 'rgba(5,10,22,.5)'; g.fillRect(0, 0, cv.width, b.y); g.fillRect(0, b.y + b.h, cv.width, cv.height); g.fillRect(0, b.y, b.x, b.h); g.fillRect(b.x + b.w, b.y, cv.width, b.h); ring(g, b, cv.width); } if (cur && mode === 'hide') { g.fillStyle = '#000'; g.fillRect(cur.x, cur.y, cur.w, cur.h); } };
    var at = function (e) { var r = cv.getBoundingClientRect(); return { x: Math.max(0, Math.min(cv.width, (e.clientX - r.left) * cv.width / r.width)), y: Math.max(0, Math.min(cv.height, (e.clientY - r.top) * cv.height / r.height)) }; };
    cv.onpointerdown = function (e) { e.preventDefault(); st = at(e); cur = null; try { cv.setPointerCapture(e.pointerId); } catch (x) { } };
    cv.onpointermove = function (e) { if (!st) return; var p = at(e); cur = { x: Math.min(st.x, p.x), y: Math.min(st.y, p.y), w: Math.abs(p.x - st.x), h: Math.abs(p.y - st.y) }; draw(); };
    cv.onpointerup = function () { if (cur && cur.w > 12 && cur.h > 12) { hist.push({ box: s.box, hide: s.hide.slice() }); if (mode === 'box') s.box = cur; else s.hide = s.hide.concat([cur]); } st = cur = null; draw(); };
    cv.onpointercancel = function () { st = cur = null; draw(); };
    var shut = function () { E.hidden = true; tell({ do: 'wide', on: false }); E.innerHTML = ''; document.removeEventListener('keydown', key, true); render(i); pix(); };
    var key = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); s.box = back.box; s.hide = back.hide; shut(); } };
    document.addEventListener('keydown', key, true);
    E.onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'undo') { var h = hist.pop(); if (h) { s.box = h.box; s.hide = h.hide; } draw(); return; } if (b.dataset.a === 'no') { s.box = back.box; s.hide = back.hide; } shut(); };
    tools(); draw();
  }
  function snap() {
    fail(''); if (EMB) { tell({ do: 'snap' }); return; }
    navigator.mediaDevices.getDisplayMedia({ video: true, audio: false }).then(function (ms) {
      var v = document.createElement('video'); v.muted = true; v.srcObject = ms; var tab = ((ms.getVideoTracks()[0].getSettings() || {}).displaySurface) === 'browser';
      var left = tab ? 0 : 5, b = document.querySelector('[data-snap]');
      return v.play().then(function step() { if (left > 0) { if (b) b.textContent = 'Go to the page now… ' + left; left--; return new Promise(function (r) { setTimeout(r, 1000); }).then(step); } return new Promise(function (r) { setTimeout(r, 350); }); }).then(function () { var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0); ms.getTracks().forEach(function (t) { t.stop(); }); pix(); addUrl(c.toDataURL('image/png')); });
    }).catch(function () { pix(); fail('No picture taken. You can paste or add one instead.'); });
  }

  // ── 👍 👎 Quick votes (rate.js): the page you're on first, everything else under Rate more ──
  // In the kit's panel the kit keeps and sends the votes (S.kitR); on the website this page does.
  var R = window.SBRate, RT = { ask: [], at: '', skip: {}, hot: {}, r: {}, q: '', open: false, mine: false };
  var GA = { clubpage: 'club', squad: 'club', lists: 'games', games: 'games', trainer: 'trainer', player: 'watch', hill: 'hill', look: 'look', badges: 'look' }, NOVOTE = ['grumpy', 'supsug'], NAME = { phdt: '📱 Phone Deluxe Trainer', phst: '📱 Phone Standard Trainer' };
  function rb(k, on, t, l, c) { return '<button type="button" class="rb' + (c || '') + (on ? ' on' : '') + '" data-r="' + k + '"' + (/^(next|skip)$/.test(k) ? '' : ' aria-pressed="' + !!on + '"') + ' aria-label="' + esc(l) + '" title="' + esc(l) + '">' + t + '</button>'; }
  function rx(o) { return '<div class="rx">' + rb('use', o.u, (o.u ? '✓' : '🔁') + ' I use it a lot', 'I use it a lot') + (o.v === -1 ? '<button type="button" class="rb" data-why>📝 Say why</button>' : rb('fav', o.f, (o.f ? '✓' : '⭐') + ' My favorite', 'My favorite')); }
  function rrow(x) {
    var o = RT.r[x.id] || {}, page = R.pages.some(function (p) { return p[0] === x.id; });
    return '<div class="rr" data-id="' + esc(x.id) + '" data-n="' + esc(x.name) + '"><b>' + esc(x.name) + (page ? '<small>The page as a whole</small>' : '') + '</b>' + rb('up', o.v === 1, '👍', 'Thumbs up', ' th') + rb('down', o.v === -1, '👎', 'Thumbs down', ' th') + (o.v || o.u || o.f ? rx(o) + '</div>' : '') + '</div>';
  }
  // The question on top, one at a time: this page as a whole, then the features on it. Answered ones never come back (Slip, Dec 23); Your votes is where to change one.
  function rtop() {
    var Q = RT.ask, q = Q.filter(function (x) { return x.id === RT.at; })[0], left = Q.filter(function (x) { return !RT.r[x.id] && !RT.skip[x.id]; }), o, all = Q.length && Q.every(function (x) { return RT.r[x.id]; });
    if (q && !RT.r[q.id]) q = null; if (!q) RT.at = '';
    if (q) { o = RT.r[q.id]; return '<div class="rr top" data-id="' + esc(q.id) + '" data-n="' + esc(q.n) + '"><b role="status">' + (o.v === -1 ? '👎' : '👍') + ' Thanks! Anything to add?<small>' + esc(q.d) + '. You can change it under Your votes.</small></b>' + rx(o) + rb('next', 0, left.length ? 'Next ›' : 'Done', left.length ? 'Next question' : 'Done') + '</div></div>'; }
    if (left.length) { q = left[0]; return '<div class="rr top" data-id="' + esc(q.id) + '" data-n="' + esc(q.n) + '"><b>' + esc(R.ask(q)) + '<small>' + esc(R.about(q)) + '.' + (left.length > 1 ? ' Then we ask about the next thing on this page (' + (Q.indexOf(q) + 1) + ' of ' + Q.length + ').' : '') + '</small></b>' + rb('up', 0, '👍', 'Thumbs up', ' th') + rb('down', 0, '👎', 'Thumbs down', ' th') + rb('skip', 0, 'Skip', 'Not now') + '</div>'; }
    return Q.length ? '<div class="rr top"><b role="status">' + (all ? '✓ You voted on everything on this page. Thanks!' : 'That\'s all for now. Thanks!') + '</b></div>' : '';
  }
  function rlist() {
    var seen = {}, A = [], K = [], W = [], q = RT.q.toLowerCase(); RT.ask.forEach(function (x) { if (!RT.hot[x.id]) seen[x.id] = 1; });   // the question on top covers these
    var add = function (L, x) { if (seen[x.id] || (RT.r[x.id] && !RT.hot[x.id]) || (q && x.name.toLowerCase().indexOf(q) < 0)) return; seen[x.id] = 1; L.push(x); };
    var all = S.set.filter(function (x) { return x[2] && x[4] !== 'na' && NOVOTE.indexOf(x[0]) < 0; }).map(function (x) { return { id: x[0], name: NAME[x[0]] || nm(x[1]), area: GA[x[5]] || '' }; }), pg = R.pages.filter(function (p) { return S.set.length || p[4]; }).map(function (p) { return { id: p[0], name: p[1], area: p[2], web: !p[3] }; });
    pg.concat(all).forEach(function (x) { if (S.area && x.area === S.area) add(A, x); }); pg.forEach(function (x) { add(x.web || !S.set.length ? W : K, x); }); all.forEach(function (x) { add(K, x); });
    return [['Close to this page', A], ['In the Club Kit', K], ['On SmallBall.Club', W]].map(function (g) { return g[1].length ? '<h3>' + g[0] + '</h3>' + g[1].map(rrow).join('') : ''; }).join('') || '<p>' + (q ? 'Nothing left to vote on by that name.' : 'You voted on everything. Thanks!') + '</p>';
  }
  function rvotes() { return Object.keys(RT.r).map(function (k) { return { id: k, name: RT.r[k].n || k }; }).sort(function (a, b) { return a.name.replace(/^[^A-Za-z0-9]+/, '') < b.name.replace(/^[^A-Za-z0-9]+/, '') ? -1 : 1; }).map(rrow).join('') || '<p>No votes yet.</p>'; }
  function rcount() { var n = Object.keys(RT.r).length, d = $('rv'); if (d) { d.hidden = !n && !RT.mine; d.querySelector('summary').textContent = 'Your votes (' + n + ')'; } }
  function rate() {
    var B = $('rate'); B.hidden = !R || $('pick').hidden || !!S.ty; if (B.hidden) return; var noName = $('name').value.trim().length < 2, any = Object.keys(RT.r).length;
    B.innerHTML = '<h2>' + (RT.ask.length ? 'Quick vote' : '👍 or 👎') + '<small>It helps us pick what to work on.</small></h2>' + rtop() +
      (noName && any ? '<label for="rname">Your owner name, so it counts</label><input type="text" id="rname" maxlength="40" autocomplete="nickname">' : '') + '<details id="rm"' + (RT.open ? ' open' : '') + '><summary>Rate more features</summary><p class="rp">Each one goes away once you vote.</p><input type="text" id="rq" placeholder="Find a feature" aria-label="Find a feature" value="' + esc(RT.q) + '"><div id="rl">' + (RT.open ? rlist() : '') + '</div></details>' +
      '<details id="rv"' + (RT.mine ? ' open' : '') + '><summary></summary><p class="rp">Changed your mind? Tap the other thumb, or the same one again to take it back.</p><div id="rvl">' + (RT.mine ? rvotes() : '') + '</div></details>';
    $('rm').ontoggle = function () { if ($('rm').open === RT.open) return; RT.open = $('rm').open; $('rl').innerHTML = RT.open ? rlist() : ''; };
    $('rv').ontoggle = function () { if ($('rv').open === RT.mine) return; RT.mine = $('rv').open; $('rvl').innerHTML = RT.mine ? rvotes() : ''; rcount(); }; rcount();
    $('rq').oninput = function () { RT.q = $('rq').value.trim(); $('rl').innerHTML = rlist(); };
    if ($('rname')) $('rname').onchange = function () { var v = $('rname').value.trim(); if (v.length < 2) return; $('name').value = v; ls('sbc-fb-name', v); rsend(); rate(); };
  }
  function rsend() { if (!S.kitR) R.send($('name').value, { ed: 'website' }); }
  // a voted row stays a moment for 🔁 and ⭐, then goes
  function rcool(id) {
    clearTimeout(RT.hot[id]); RT.hot[id] = setTimeout(function () {
      var c = document.querySelector('#rl .rr[data-id="' + id + '"]'); if (c && c.contains(document.activeElement) && c.matches(':hover')) return rcool(id);
      delete RT.hot[id]; if (!c || !RT.r[id]) return; c.classList.add('bye'); setTimeout(function () { if (c.isConnected && RT.r[id]) c.remove(); }, 350);
    }, 5000);
  }
  $('rate').onclick = function (e) {
    var b = e.target.closest('button'), c = e.target.closest('.rr'); if (!b || !c) return; var id = c.dataset.id, n = c.dataset.n, k = b.dataset.r, top = c.classList.contains('top');
    if ('why' in b.dataset) { RT.at = ''; S.topic = 'What would make ' + n + ' better?'; setType('idea'); return; }
    if (k === 'next' || k === 'skip') { RT.at = ''; if (k === 'skip') RT.skip[id] = 1; rate(); var f = $('rate').querySelector('.rr.top button'); if (f) f.focus(); return; }
    var o = R.tap(RT.r[id], k, n), had = Object.keys(RT.r).length; if (o) RT.r[id] = o; else delete RT.r[id];
    if (S.kitR) tell({ do: 'rate', id: id, rec: o, name: $('name').value.trim() }); else { R.set(id, o); rsend(); }
    if (top) RT.at = id; else if (c.closest('#rl')) rcool(id);
    var box = top ? '.rr.top' : (c.closest('#rl') ? '#rl' : '#rvl') + ' .rr[data-id="' + id + '"]';
    if (top || (!!had !== !!Object.keys(RT.r).length && $('name').value.trim().length < 2)) rate(); else { c.outerHTML = rrow({ id: id, name: n }); rcount(); }
    var g = $('rate').querySelector(box + ' [data-r="' + k + '"]') || $('rate').querySelector(box + ' button'); if (g) g.focus({ preventScroll: true });
  };

  // ── Send ──
  function keepMine(m) { S.mine = [m].concat(S.mine.filter(function (x) { return x.id !== m.id; })).slice(0, 12); ls('sbc-fb-mine', JSON.stringify(S.mine)); }
  $('f').onsubmit = function (e) {
    e.preventDefault(); if (S.sending) return; var t = $('t').value.trim(), name = $('name').value.trim();
    if (t.length < 8) { fail('Tell us a little more first.'); $('t').focus(); return; }
    if (name.length < 2) { fail('Put your owner name on it first.'); $('name').focus(); return; }
    S.sending = true; var b = $('send'), was = b.textContent; b.disabled = true; b.textContent = 'On its way…'; fail('');
    var pics = []; S.shots.forEach(function (s) { pics.push({ k: 'full', b64: s.full }); if (s.spot) pics.push({ k: 'spot', b64: s.spot }); });
    post({ do: 'send', hp: $('hp').value, ty: S.ty, area: S.area || 'other', t: t, name: name, disc: $('disc').value, club: S.club, often: S.often, sev: S.sev, prompt: $('pp').value, topic: S.topic, ss: S.ss === true, from: S.from, hints: Object.keys(S.hints).slice(0, 8).map(function (k) { return S.hints[k]; }), pics: pics }).then(function (o) {
      if (!o.ok) throw new Error(o.error || 'That didn\'t go through.');
      ls('sbc-fb-name', name); ls('sbc-fb-disc', $('disc').value.trim()); if (o.tok) { keepMine({ id: o.id, tok: o.tok }); tell({ do: 'sent', id: o.id, tok: o.tok }); } sent(o.id, name);
    }).catch(function (x) { fail(/fetch|network|load failed/i.test(x.message) ? 'Couldn\'t reach us. Nothing is lost: try again in a moment.' : x.message); }).then(function () { S.sending = false; b.disabled = false; b.textContent = was; });
  };
  function sent(id, name) {
    $('f').hidden = $('pick').hidden = true; var D = $('done'); D.hidden = false; delete document.body.dataset.ty;
    D.innerHTML = '<div class="fly">⚾</div><h2>Got it, ' + esc(name.split(' ')[0]) + '!</h2><p><span class="tk">' + esc(tick(id)) + '</span></p><p>' + (EMB ? 'We\'ll tell you right here when Slip answers.' : 'Slip\'s answer shows under 📬 Mine on this device.') + '</p><div class="bs"><button type="button" class="big one-main" data-d="again">Send another</button><button type="button" class="big g" data-d="mine">📬 My feedback</button></div>' + (S.ss === false ? '<div class="hero"><i>🦸</i><div><b>Super Suggester</b><span>We ask you quick questions while you play. Turn it off any time.</span></div><button type="button" class="big one-main" data-d="ss">I\'m in</button></div>' : '');
    $('mineb').hidden = false; rate(); scrollTo(0, 0);
  }
  $('done').onclick = function (e) { var b = e.target.closest('[data-d]'); if (!b) return; if (b.dataset.d === 'again') home(); else if (b.dataset.d === 'mine') mine(); else { S.ss = true; tell({ do: 'ss', on: true }); b.closest('.hero').innerHTML = '<i>🦸</i><div><b>You\'re a Super Suggester!</b><span>Turn it off in ⚙ Settings → Pop-ups.</span></div>'; } };
  function home() { $('done').hidden = $('mine').hidden = true; $('pick').hidden = false; $('pick').classList.remove('set'); $('pick').querySelectorAll('.on').forEach(function (b) { b.classList.remove('on'); }); $('f').hidden = true; $('t').value = ''; ['p1', 'p3', 'p4', 'pp'].forEach(function (i) { $(i).value = ''; }); $('magic').open = false; S.make = []; S.shots = []; S.hints = {}; hintSig = ''; $('hint').hidden = true; $('hint').innerHTML = ''; S.ty = S.topic = ''; S.ppHand = false; delete document.body.dataset.ty; pix(); prompt(); fail(''); rate(); }

  // ── 📬 My feedback: where each one stands, and the talk with Slip ──
  function mine() {
    var M = $('mine'); $('pick').hidden = $('f').hidden = $('done').hidden = true; M.hidden = false; $('mined').hidden = true; rate();
    M.innerHTML = '<h2>📬 My feedback</h2><p>Loading…</p>'; tell({ do: 'seen' });
    post({ do: 'mine', list: S.mine }).then(function (o) {
      var L = o.list || []; ls('sbc-fb-seen', String(Date.now()));
      M.innerHTML = '<h2>📬 My feedback</h2>' + (o.error ? '<p>' + esc(o.error) + '</p>' : L.length ? L.map(row).join('') : '<p>Nothing sent from this device yet.</p>') + '<p><button type="button" class="big one-main" data-new>📝 New feedback</button></p>';
    }).catch(function () { M.innerHTML = '<h2>📬 My feedback</h2><p>Couldn\'t reach us. Try again in a moment.</p>'; });
  }
  function row(r) { return '<div class="r" data-ty="' + esc(r.ty) + '" data-id="' + esc(r.id) + '"><div class="top"><span class="st ' + esc(r.st) + '">' + (ST[r.st] || '') + '</span><span>' + esc(tick(r.id)) + ' · ' + new Date(r.at).toLocaleDateString([], { month: 'short', day: 'numeric' }) + '</span></div><p>' + esc(r.t) + '</p>' + r.talk.map(function (x) { return '<div class="say' + (x.w === 'me' ? ' me' : '') + '"><b>' + (x.w === 'me' ? 'You' : 'Slip') + '</b>' + esc(x.t) + '</div>'; }).join('') + (r.talk.length ? '<div class="an"><input type="text" maxlength="1000" placeholder="Answer Slip" aria-label="Answer Slip"><button type="button" class="big g" data-say>Send</button></div>' : '') + '</div>'; }
  $('mine').onclick = function (e) {
    if (e.target.closest('[data-new]')) return home(); var b = e.target.closest('[data-say]'); if (!b) return;
    var R = b.closest('.r'), i = R.querySelector('input'), me = S.mine.filter(function (x) { return x.id === R.dataset.id; })[0]; if (!me || !i.value.trim()) return; b.disabled = true;
    post({ do: 'say', id: me.id, tok: me.tok, t: i.value }).then(function (o) { if (o.ok) R.outerHTML = row(o.r); else { b.disabled = false; i.setCustomValidity(o.error || 'Try again.'); i.reportValidity(); i.oninput = function () { i.setCustomValidity(''); }; } }).catch(function () { b.disabled = false; });
  };
  $('mineb').onclick = function () { if ($('mine').hidden) mine(); else home(); };
  $('x').onclick = function () { tell({ do: 'close' }); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && EMB && $('ed').hidden) tell({ do: 'close' }); });

  // ── Start: in a panel, wait for the page around it to say what you're looking at ──
  S.from = device(); try { S.mine = (JSON.parse(ls('sbc-fb-mine') || '[]') || []).filter(function (x) { return x && x.id && x.tok; }); } catch (e) { }
  $('name').value = ls('sbc-fb-name') || ''; $('disc').value = ls('sbc-fb-disc') || '';
  function start() { S.area = S.area || guess(S.from.page || ''); areas(); pix(); prompt(); autoInfo(); $('mineb').hidden = !S.mine.length; if (R) { if (!RT.ask.length) RT.ask = R.queue(S.from.page || ''); if (!S.kitR) RT.r = R.get().r; } rate(); if (S.topic) setType(/^New: /.test(S.topic) ? 'close' : 'idea'); }
  if (!EMB) {
    var P = new URLSearchParams(location.search), rf = document.referrer; S.from.page = page(P.get('from') || (rf && rf.indexOf(location.origin + location.pathname) !== 0 ? rf : ''));
    start(); if (TY[P.get('ty')]) setType(P.get('ty')); if (location.hash === '#mine') mine();
  } else {
    $('x').hidden = false;
    addEventListener('message', function (e) {
      var d = e.data; if (e.source !== parent || !d || d.sbfb !== 1 || HOSTS.indexOf(e.origin) < 0) return; PO = e.origin;
      if (d.do === 'ctx') {
        var f = d.from || {}; Object.keys(f).forEach(function (k) { if (f[k]) S.from[k] = String(f[k]); }); S.from.page = page(f.page || '');
        var ok2 = function (x) { return Array.isArray(x) && typeof x[0] === 'string'; }; S.set = (Array.isArray(d.set) ? d.set : []).filter(ok2); S.pops = (Array.isArray(d.pops) ? d.pops : []).filter(ok2); if (S.set.length) settings();
        if (/^1\.\d{3}\./.test(S.from.ver || '') && !/store/.test(S.from.ed || '')) fetch('https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/downloads/version.json').then(function (r) { return r.json(); }).then(function (v) { LATEST = String(v.version || ''); hint(); }).catch(function () { });
        if (d.name) $('name').value = d.name; S.club = String(d.club || ''); S.area = d.area || ''; S.topic = String(d.topic || '').slice(0, 140); S.ss = typeof d.ss === 'boolean' ? d.ss : null; S.snap = !!d.snap;
        if (d.rates && typeof d.rates === 'object') { S.kitR = true; RT.r = R ? R.old(d.rates) : d.rates; }
        if (Array.isArray(d.ask)) RT.ask = d.ask.filter(function (x) { return x && /^[a-z0-9]{2,24}$/.test(x.id) && x.n && x.d; }).slice(0, 12);   // what the page asks about, in order
        (d.mine || []).forEach(function (m) { if (m && m.id && m.tok && !S.mine.some(function (x) { return x.id === m.id; })) S.mine.push(m); }); S.mine = S.mine.slice(0, 12);
        start(); if (d.back) undraft(d.back); else if (TY[d.ty] && !S.topic) setType(d.ty); $('mined').hidden = !d.dot; if (d.open === 'mine') mine();
      } else if (d.do === 'shot') { if (d.data) addUrl(d.data); else fail(d.why || 'No picture taken. You can paste or add one instead.'); }
    });
    parent.postMessage({ sbfb: 1, do: 'ready' }, '*');
  }
})();
