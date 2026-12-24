/* 🧰 My Club Kit, the page (see index.html). Nothing here changes a switch: "Use this setup" asks the kit to.
   What the player has now = CUR (from the kit). What the preview shows = target(). */
(function () {
  'use strict';
  var K = window.SBKit, EMB = window.parent !== window, HOSTS = ['https://play.smallball.com'], PO = '', API = 'https://smallball-bot.bamafan425.workers.dev/feedback';
  // 📬 Sending answers to Slip, only from players who say yes. Off in Firefox until its listing's data notice is agreed with
  // Lithodora (docs/STORE.md): there nobody is asked, and nothing leaves the device.
  var SEND = !/Firefox|FxiOS/.test(navigator.userAgent);
  var $ = function (i) { return document.getElementById(i); }, esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }, clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var C = { set: [], looks: [], look: '', undo: null, name: '', club: '', tok: '', ed: '' }, CUR = {}, INFO = {}, ORDER = [];
  // S is kept by the kit: a = answers · pre = the setup picked · fav · ov = switches changed by hand · last/off = what was on and off
  // after the last "Use this setup" · up = the setup in use (pre may be only a preview) · tp = the type came from a setup, not from the question
  // (so a change made elsewhere counts as by hand) · mine = saved setups · why = why put away
  var S = { a: null, pre: '', up: '', tp: 0, fav: [], ov: {}, last: null, off: null, mine: [], why: {}, dev: { use: {}, set: {} }, al: { want: ['d', 'c', 'f'], way: '' }, send: '', own: '', types: [], look: '', nudged: 0 };
  // the draft: gone when the page closes unless it is used
  var P = { plan: '', on: null, ed: {}, look: '', nudge: '' }, TAB = 'door', STEP = 0, FIND = '', BUSY = false;
  var tell = function (o) { if (EMB && PO) { o.sbfb = 1; parent.postMessage(o, PO); } }, st = 0;
  function save() { clearTimeout(st); st = setTimeout(function () { tell({ do: 'save', s: S }); }, 250); }
  function saveNow() { clearTimeout(st); tell({ do: 'save', s: S }); }
  function toast(t) { $('toast').textContent = t; clearTimeout(toast.t); toast.t = setTimeout(function () { $('toast').textContent = ''; }, 2800); }

  // ── the preview ──
  function target(k) {
    var c = CUR[k]; if (k in P.ed) return P.ed[k];
    if (S.fav.indexOf(k) >= 0) return 1;
    if (P.plan === 'saved') return K.counted(k) && K.by[k] ? (P.on.indexOf(k) >= 0 ? 1 : 0) : c;
    if (!P.plan) return c;
    var a = S.a, w = K.want(a, k); if (w === null) return c;
    if (a.sp && k in (K.GUARD[a.sp] || {})) return w;
    if (S.ov[k] === 0 && S.pre !== 'all') return 0;   // put away by hand: only "Everything" brings it back
    if (S.ov[k] === 1 && P.plan === 'ask' && !a.plain) return 1;
    return w;
  }
  var lab = function (k) { return INFO[k] ? INFO[k].n : (K.by[k] || {}).n || k; };
  var count = function (f) { return ORDER.filter(function (k) { return K.counted(k) && f(k); }).length; };
  var total = function () { return count(function () { return true; }); };
  function diff() { var d = { add: [], off: [] }; ORDER.forEach(function (k) { var t = target(k); if (t && !CUR[k]) d.add.push(k); else if (!t && CUR[k]) d.off.push(k); }); d.look = P.look && P.look !== C.look ? P.look : ''; d.nudge = P.nudge && P.nudge !== C.pop ? P.nudge : ''; d.any = !!(d.add.length || d.off.length || d.look || d.nudge); return d; }
  function preCount(id) { var a = K.PRE[id]; return count(function (k) { if (S.fav.indexOf(k) >= 0) return true; var w = K.want(a, k); return w === null ? CUR[k] : S.ov[k] === 0 && id !== 'all' ? 0 : w; }); }
  var POPN = { none: 'no pop-ups', once: 'each pop-up once', all: 'all pop-ups' };
  function banner() {
    var d = diff(), l = function (t, L) { return L.length ? '<details><summary>' + t + ' · ' + L.length + '</summary><p>' + L.map(function (k) { return esc(lab(k)); }).join(', ') + '</p></details>' : ''; };
    if (BUSY) { $('ban').innerHTML = '<div class="mk-b"><b>Setting up your kit…</b><span>SmallBall reloads once.</span></div>'; return; }
    if (!d.any) { $('ban').innerHTML = P.plan ? '<div class="mk-b" data-w="q"><b>You already have this setup</b><span>Nothing would change.</span></div>' : ''; return; }
    var x = [d.add.length ? d.add.length + ' would turn on' : '', d.off.length ? d.off.length + ' would be put away' : '', d.look ? 'your look would be ' + (C.looks.filter(function (y) { return y[0] === d.look; })[0] || ['', d.look])[1] : '', d.nudge ? 'you would get ' + POPN[d.nudge] : ''].filter(Boolean).join(', ');
    $('ban').innerHTML = '<div class="mk-b"><b>Preview only. Your kit hasn’t changed.</b><span>' + esc(x.charAt(0).toUpperCase() + x.slice(1)) + '.' + (S.fav.length ? ' Your ⭐ favorites stay on.' : '') + '</span>' + l('Would turn on', d.add) + l('Would be put away', d.off) +
      '<div class="mk-r">' + (EMB && PO ? '<button type="button" class="mk-go" data-apply>Use this setup</button>' : '<a class="mk-go" href="../club-kit/">Get the Club Kit</a>') + '<button type="button" class="mk-alt" data-keep>Keep what I have</button></div><small>SmallBall reloads once. You can put it back any time.</small></div>';
  }

  // ── pieces ──
  var opts = function (L, cur, at) { return '<div class="chips">' + L.map(function (x) { var on = [].concat(cur).indexOf(x[0]) >= 0; return '<button type="button" data-' + at + '="' + x[0] + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>'; };
  var seg = function (L, cur, at, id) { return '<div class="mk-s">' + L.map(function (x, i) { return '<button type="button" data-' + at + '="' + id + '" data-v="' + i + '" class="' + (cur === i ? 'on' : '') + '" aria-pressed="' + (cur === i) + '">' + x + '</button>'; }).join('') + '</div>'; };
  function door() {
    var u = C.undo || {};
    return '<h2>Pick a starting point</h2><p>You see what would change first. Nothing is ever deleted, only put away.</p><div class="mk-g">' + K.TYPES.map(function (t) { return '<button type="button" class="mk-c' + (S.pre === t[0] && (P.plan === 'pre' || !P.plan && S.last) ? ' on' : '') + '" data-pre="' + t[0] + '"><b>' + t[1] + '</b><span>' + t[2] + '</span><small>' + preCount(t[0]) + ' of ' + total() + ' features on</small></button>'; }).join('') + '</div>' +
      '<h2>Or tell us how you play</h2><div class="mk-r"><button type="button" class="mk-go" data-ask>Answer ' + QS().length + ' quick questions</button><span>Nearly all taps. Skip any you like.</span></div>' +
      (S.mine.length ? '<h2>Your saved setups</h2><div class="mk-g">' + S.mine.map(function (m, i) { return '<div class="mk-c"><b>' + esc(m.n) + '</b><small>' + m.on.length + ' features on</small><div class="mk-r"><button type="button" class="mk-alt" data-mine="' + i + '">Preview it</button><button type="button" class="lk" data-del="' + i + '">Delete</button></div></div>'; }).join('') + '</div>' : '') +
      (u.last || u.orig ? '<h2>Changed your mind?</h2><div class="mk-r">' + (u.last ? '<button type="button" class="mk-alt" data-undo="last">↩ Undo my last change</button>' : '') + (u.orig ? '<button type="button" class="mk-alt" data-undo="orig">Back to before My Club Kit</button>' : '') + '</div>' : '') +
      '<p>Each device keeps its own setup, so your phone can be simpler than your computer. ' + (S.send === 'yes' && SEND ? 'Your answers go to Slip.' : 'Your answers stay on this device.') + '</p>';
  }
  var ALERT = [['d', '⚾ My games are due'], ['c', '⚔️ Someone challenged me'], ['f', '📦 Final scores and box scores'], ['r', '☀️ Morning Round-Up'], ['t', '🔋 My team’s TP is filling up']], WAY = [['p', '📱 Phone'], ['e', '📧 Email'], ['b', 'Both'], ['x', 'Neither']];
  function wz() { var al = S.al, w = al.way === 'b' ? 'ep' : al.way; return 'https://smallball.club/alerts/#wz=1&want=' + al.want.join('') + '&ways=' + w + (al.want.indexOf('t') >= 0 ? '&tp=80' : '') + (C.club ? '&clubs=' + C.club : ''); }
  function favPick() {
    var L = ORDER.filter(function (k) { return S.fav.indexOf(k) >= 0; }), more = ['box', 'builder', 'tabs', 'allclubs', 'cast', 'wspeed', 'tplan', 'notes', 'dash', 'clip', 'hillcard', 'leagues', 'mysb', 'radio', 'skinbtn', 'cchat'];
    more.forEach(function (k) { if (INFO[k] && L.indexOf(k) < 0) L.push(k); });
    return '<div class="chips">' + L.map(function (k) { var on = S.fav.indexOf(k) >= 0; return '<button type="button" data-fav="' + k + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + (on ? '⭐ ' : '') + esc(lab(k)) + '</button>'; }).join('') + '</div><p>You can star any other feature under My features.</p>';
  }
  function QS() {
    var a = S.a || {}, L = [
      ['What kind of player are you?', 'Pick one or two. We fill in the rest, and you can change it.', function () { return opts(K.TYPES, S.types, 'type') + '<label for="own">In your own words, if none fit</label><input type="text" id="own" maxlength="60" value="' + esc(S.own) + '" placeholder="Night-shift skipper">'; }],
      ['How often do you do each of these?', '“Never” puts those features away.', function () { return K.USE.map(function (u) { return '<div class="mk-u"><b>' + u[1] + '</b>' + seg(K.HOW, a.use[u[0]], 'use', u[0]) + '</div>'; }).join(''); }],
      ['What are you in?', 'Pick all that fit.', function () { return opts(K.LG, a.lg, 'lg'); }],
      ['How do you feel about numbers?', 'Stars, skills, averages, TP.', function () { return opts(K.NUM, a.num, 'num') + (a.num === 'reveal' ? '<p>Click to reveal isn’t built yet. Your numbers stay on for now, and we’ll know you want it.</p>' : '') + (C.looks.length ? '<h2>And which look?</h2>' + opts(C.looks, P.look || C.look, 'look') : ''); }],
      ['Do you want to know the score before you watch?', '', function () { return opts(K.SP, a.sp || '', 'sp') + (a.sp ? '<p>' + { hound: 'Scores show right away, with the speed and inning buttons.', pure: 'Scores and records wait for the report. No speed or inning buttons.', both: 'Scores wait until you click them. The speed buttons stay.' }[a.sp] + '</p>' : ''); }],
      ['Which are your favorites?', 'Favorites stay on in every setup.', favPick],
      ['How many clubs do you run?', '', function () { return opts([['0', 'Just one'], ['1', '2 to 4'], ['2', '5 to 10'], ['3', 'More than 10']], String(a.clubs), 'clubs') + '<h2>Pop-ups while you’re on SmallBall?</h2>' + opts([['none', 'No pop-ups'], ['once', 'Each one once'], ['all', 'Show me everything']], P.nudge || C.pop, 'nudge'); }],
      ['Where do you use SmallBall?', '', function () { return '<div class="mk-c"><b>You’re on ' + esc(sys()) + '. Is that right?</b>' + (S.dev.ok === 1 ? '<span>✅ Thanks.</span>' : S.dev.ok === 0 ? '<label for="devs">What are you on?</label><input type="text" id="devs" maxlength="50" value="' + esc(S.dev.is || '') + '" placeholder="iPad with Safari">' : '') + '<div class="mk-r"><button type="button" class="mk-alt" data-devok="1">Yes</button><button type="button" class="mk-alt" data-devok="0">No</button></div></div>' +
        K.DEV.map(function (d) { var v = S.dev.use[d[0]]; return '<div class="mk-u"><b>' + d[1] + '</b>' + seg(K.HOW, v, 'dv', d[0]) + (v ? '<label for="ds-' + d[0] + '">Setup you like there</label><select id="ds-' + d[0] + '" data-ds="' + d[0] + '"><option value="">Same as here</option>' + K.TYPES.map(function (t) { return '<option value="' + t[0] + '"' + (S.dev.set[d[0]] === t[0] ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select>' : '') + '</div>'; }).join('') + '<p>To set up another device, open My Club Kit there.</p>'; }],
      ['What should we tell you about when you’re away?', 'Phone alerts are faster. Email works if you’d rather.', function () { var al = S.al; return opts(ALERT, al.want, 'al') + '<h2>How?</h2>' + opts(WAY, al.way, 'way') + (al.way && al.way !== 'x' && al.want.length ? '<div class="mk-c"><b>Finish it in SB Alerts</b><span>Your picks come along.' + (al.way === 'e' ? ' You confirm your email with a 6-digit code.' : ' For phone alerts:') + '</span>' + (al.way === 'e' ? '' : '<ul><li>On your phone, open smallball.club/alerts and sign in with the code we email you.</li><li>iPhone or iPad: tap Share, then Add to Home Screen, and open it from there. Android: tap Install.</li><li>Tap Turn on alerts, then send yourself a test.</li></ul>') + '<div class="mk-r"><a class="mk-go" target="_blank" rel="noopener" href="' + esc(wz()) + '">Open SB Alerts</a></div></div>' : ''); }]
    ];
    if (SEND) L.push(['Send your answers to Slip?', 'They help pick the best starting kit for everyone. Your setup works either way.', function () { return opts([['yes', 'Yes, send them'], ['no', 'No, keep them on this device']], S.send, 'send') + '<div class="mk-c"><b>Exactly what gets sent</b><span>' + (S.send === 'yes' ? 'Your owner name' + (C.name ? ' (' + esc(C.name) + ')' : '') + ', club number, these answers, your favorites, which features are on, why you put any away, and your device (' + esc(sys()) + '). Only SmallBall.Club’s admins see it. Come back and pick No to have it deleted.' : 'Nothing.') + '</span></div>'; }]);
    return L;
  }
  function sys() { var u = navigator.userAgent, o = /iPhone/.test(u) ? 'an iPhone' : /iPad/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? 'an iPad' : /Android/.test(u) ? 'Android' : /CrOS/.test(u) ? 'a Chromebook' : /Mac/.test(u) ? 'a Mac' : /Windows/.test(u) ? 'Windows' : 'Linux'; return o + ' with ' + (/Firefox|FxiOS/.test(u) ? 'Firefox' : /Edg/.test(u) ? 'Edge' : /Chrome|CriOS/.test(u) ? 'Chrome' : 'Safari'); }
  function ask() { var L = QS(), q = L[STEP]; return '<div class="mk-p" aria-hidden="true"><i style="width:' + (STEP + 1) / L.length * 100 + '%"></i></div><section class="c mk-q"><h2>' + q[0] + '</h2>' + (q[1] ? '<p>' + q[1] + '</p>' : '') + '<div class="qk">' + q[2]() + '</div></section><div class="mk-r"><button type="button" class="mk-alt" data-step="-1">Back</button><button type="button" class="mk-go" data-step="1">' + (STEP < L.length - 1 ? 'Next' : 'Show me what would change') + '</button><span>Question ' + (STEP + 1) + ' of ' + L.length + '</span></div>'; }
  var TOPIC = { core: 'one of the basics', train: 'you train', lineup: 'you set lineups', stats: 'you like stats', play: 'you look for opponents', watch: 'you watch games', chat: 'you chat and follow SBSN', look: 'you like it dressed up', clubs: 'you run several clubs', pl: 'you play ProLeague', hill: 'you play the Hill or the Farm', tour: 'you play tournaments and leagues', pop: 'of your pop-ups answer', fan: 'you play Fantasy' };
  function why(k) { if (S.fav.indexOf(k) >= 0) return '⭐ Favorite, always stays on'; if (k in P.ed) return P.ed[k] ? 'You turned this on' : 'You put this away'; if (P.plan !== 'pre' && P.plan !== 'ask') return ''; var t = target(k), x = K.by[k]; if (!!t === !!CUR[k]) return ''; return t ? (x && TOPIC[x.t] ? 'On because ' + (x.t === 'core' ? 'it’s one of the basics' : TOPIC[x.t]) : 'From your scores answer') : S.ov[k] === 0 ? 'You put this away before' : 'Put away by this setup'; }
  var open = {};
  function kit() {
    var q = FIND.toLowerCase(), G = {}, names = {}; (C.groups || []).forEach(function (g) { names[g[0]] = g[1]; });
    ORDER.forEach(function (k) { if (q && (lab(k) + ' ' + INFO[k].d).toLowerCase().indexOf(q) < 0) return; var g = INFO[k].g || 'x'; (G[g] = G[g] || []).push(k); });
    return '<h2>' + count(target) + ' of ' + total() + ' features on</h2><label for="find">Find a feature</label><input type="text" id="find" value="' + esc(FIND) + '" placeholder="box score">' +
      Object.keys(G).sort(function (a, b) { var N = Object.keys(names).concat('x'); return N.indexOf(a) - N.indexOf(b); }).map(function (g) { return '<details class="mk-f" data-g="' + g + '"' + (q || open[g] ? ' open' : '') + '><summary>' + esc(names[g] || 'Everything else') + ' · ' + G[g].filter(target).length + ' of ' + G[g].length + ' on</summary>' + G[g].map(function (k) { var on = !!target(k), f = S.fav.indexOf(k) >= 0, w = why(k); return '<div class="mk-l"><div><b>' + esc(lab(k)) + '</b><span>' + esc(INFO[k].d) + '</span>' + (w ? '<small>' + esc(w) + '</small>' : '') + '</div><button type="button" class="mk-st" data-fav="' + k + '" aria-pressed="' + f + '" aria-label="Favorite: ' + esc(lab(k)) + '">' + (f ? '⭐' : '☆') + '</button><button type="button" class="mk-w" role="switch" aria-checked="' + on + '" aria-label="' + esc(lab(k)) + '" data-sw="' + k + '"></button></div>'; }).join('') + '</details>'; }).join('') +
      '<h2>Dialed in?</h2><p>Save this setup under a name, and come back to it any time.</p><div class="mk-r"><input type="text" id="pname" maxlength="30" aria-label="Name for this setup" placeholder="Name your setup" style="flex:1 1 200px;width:auto"><button type="button" class="mk-go" data-saveset>Save it</button></div>';
  }
  var TABS = [['door', 'Setups'], ['ask', 'Questions'], ['kit', 'My features']];
  function draw() { $('nav').innerHTML = TABS.map(function (t) { return '<button type="button" data-tab="' + t[0] + '"' + (t[0] === TAB ? ' aria-current="page"' : '') + '>' + t[1] + '</button>'; }).join(''); banner(); if (TAB === 'ask') $('ban').hidden = true; else $('ban').hidden = false; var at = TAB + STEP; $('v').classList.toggle('still', draw.at === at); draw.at = at; $('v').innerHTML = { door: door, ask: ask, kit: kit }[TAB](); }
  var go = function (t) { TAB = t; draw(); scrollTo(0, 0); };
  function startAsk() { if (!S.a || S.a.plain && !S.types.length) S.a = clone(K.PRE.all); STEP = 0; P.on = null; go('ask'); }
  var touched = function () { P.plan = 'ask'; P.on = null; S.pre = S.types.length === 1 ? S.types[0] : ''; save(); draw(); };

  function why3(k) { var w = $('why'); w.hidden = false; w.dataset.k = k; w.innerHTML = '<b>Put away: ' + esc(lab(k)) + '. Why?</b><button type="button" data-why="1">Don’t need it</button><button type="button" data-why="2">Too busy</button><button type="button" data-why="3">Didn’t work</button><button type="button" data-why="0">Skip</button>'; clearTimeout(why3.t); why3.t = setTimeout(function () { w.hidden = true; }, 7000); }
  function post(o) { return fetch(API, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) }).catch(function () { }); }
  function sendAnswers(on) {
    if (!SEND || !C.tok) return; if (S.send === 'no') { if (S.sent) { S.sent = 0; post({ do: 'kit', tok: C.tok, s: null }); } return; } if (S.send !== 'yes' || C.name.length < 2) return;
    S.sent = Date.now(); post({ do: 'kit', tok: C.tok, name: C.name, club: C.club, s: { ed: C.ed, dev: S.dev.ok === 0 && S.dev.is ? S.dev.is : sys(), devok: S.dev.ok === 1 ? 1 : 0, types: S.types, own: S.own, pre: S.pre, a: S.a, fav: S.fav, on: on, why: S.why, look: P.look || C.look, use: S.dev.use, set: S.dev.set, al: S.al } });
    S.fav.forEach(function (k) { tell({ do: 'rate', id: k, name: C.name, rec: { v: 1, u: 0, f: 1, n: lab(k) } }); });
  }
  function apply() {
    var d = diff(), set = {}, on = [], off = []; d.add.forEach(function (k) { set[k] = 1; }); d.off.forEach(function (k) { set[k] = 0; });
    ORDER.forEach(function (k) { (target(k) ? on : off).push(k); });
    if (P.plan === 'pre') Object.keys(S.ov).forEach(function (k) { if (S.ov[k] || S.pre === 'all') delete S.ov[k]; });
    if (P.plan === 'saved') { S.ov = {}; S.pre = ''; }
    Object.keys(P.ed).forEach(function (k) { S.ov[k] = P.ed[k]; });
    S.up = S.pre; S.last = on; S.off = off; S.used = Date.now(); BUSY = true; sendAnswers(on.filter(K.counted)); clearTimeout(st); tell({ do: 'apply', set: set, look: d.look, nudge: d.nudge, s: S }); draw(); scrollTo(0, 0);
    setTimeout(function () { if (BUSY) { BUSY = false; draw(); toast('That didn’t save. Try again.'); } }, 9000);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || BUSY && b.id !== 'x') return; var d = b.dataset, i;
    if (b.id === 'x') { saveNow(); tell({ do: 'close' }); }
    else if (d.tab) { if (d.tab === 'ask') startAsk(); else go(d.tab); }
    else if ('ask' in d) startAsk();
    else if (d.pre) { S.a = clone(K.PRE[d.pre]); S.types = [d.pre]; S.tp = 1; S.pre = d.pre; P = { plan: 'pre', on: null, ed: {}, look: P.look, nudge: '' }; save(); draw(); scrollTo(0, 0); }
    else if (d.mine) { P = { plan: 'saved', on: S.mine[+d.mine].on, ed: {}, look: '', nudge: '' }; draw(); scrollTo(0, 0); }
    else if (d.del) { if (!d.sure) { d.sure = 1; b.textContent = 'Delete for good?'; return; } S.mine.splice(+d.del, 1); save(); draw(); }
    else if ('apply' in d) apply();
    else if ('keep' in d) { S.pre = S.up; save(); P = { plan: '', on: null, ed: {}, look: '', nudge: '' }; draw(); scrollTo(0, 0); toast('Nothing changed'); }
    else if (d.undo) { BUSY = true; draw(); scrollTo(0, 0); tell({ do: 'undo', which: d.undo }); }
    else if (d.step) { i = STEP + +d.step; if (i < 0) go('door'); else if (i >= QS().length) { if (!P.plan) P.plan = 'ask'; saveNow(); if (S.send === 'no') sendAnswers([]); go('kit'); } else { STEP = i; go('ask'); } }
    else if (d.type) { if (S.tp && S.types[0] !== d.type) S.types = []; S.tp = 0; i = S.types.indexOf(d.type); if (i >= 0) S.types.splice(i, 1); else S.types = S.types.concat(d.type).slice(-2); if (S.types.length) { var was = S.a; S.a = K.mix(S.types); if (was.sp) S.a.sp = was.sp; } touched(); }
    else if (d.use) { S.a.use[d.use] = +d.v; if (+d.v) delete S.a.plain; touched(); }
    else if (d.lg) { i = S.a.lg.indexOf(d.lg); if (i >= 0) S.a.lg.splice(i, 1); else S.a.lg.push(d.lg); touched(); }
    else if (d.num) { S.a.num = d.num; touched(); } else if (d.sp) { S.a.sp = S.a.sp === d.sp ? '' : d.sp; touched(); } else if (d.clubs) { S.a.clubs = +d.clubs; touched(); }
    else if (d.nudge) { P.nudge = S.a.nudge = d.nudge; touched(); } else if (d.look) { P.look = d.look; draw(); }
    else if (d.devok) { S.dev.ok = +d.devok; save(); draw(); } else if (d.dv) { S.dev.use[d.dv] = +d.v; save(); draw(); }
    else if (d.al) { i = S.al.want.indexOf(d.al); if (i >= 0) S.al.want.splice(i, 1); else S.al.want.push(d.al); save(); draw(); } else if (d.way) { S.al.way = d.way; save(); draw(); } else if (d.send) { S.send = d.send; save(); draw(); }
    else if (d.fav) { i = S.fav.indexOf(d.fav); if (i >= 0) S.fav.splice(i, 1); else { S.fav.push(d.fav); if (P.ed[d.fav] === 0) delete P.ed[d.fav]; } save(); redraw('[data-fav="' + d.fav + '"]'); }
    else if (d.sw) { var t = target(d.sw) ? 0 : 1; P.ed[d.sw] = t; if (!t) { i = S.fav.indexOf(d.sw); if (i >= 0) { S.fav.splice(i, 1); save(); } why3(d.sw); } redraw('[data-sw="' + d.sw + '"]'); }
    else if (d.why) { if (+d.why) { S.why[$('why').dataset.k] = +d.why; save(); toast('Thanks'); } $('why').hidden = true; }
    else if ('saveset' in d) { var n = $('pname').value.trim(); if (!n) { $('pname').focus(); return toast('Give it a name first'); } S.mine = [{ n: n, on: ORDER.filter(function (k) { return K.by[k] && K.counted(k) && target(k); }) }].concat(S.mine.filter(function (m) { return m.n !== n; })).slice(0, 6); saveNow(); toast('Saved. It’s under Setups.'); $('pname').value = ''; }
  });
  function redraw(sel) { var y = scrollY; draw(); scrollTo(0, y); var e = document.querySelector('#v ' + sel); if (e) e.focus({ preventScroll: true }); }
  document.addEventListener('toggle', function (e) { var g = e.target.dataset && e.target.dataset.g; if (g && !FIND) open[g] = e.target.open; }, true);
  document.addEventListener('input', function (e) { var i = e.target.id; if (i === 'own') { S.own = e.target.value; save(); } else if (i === 'devs') { S.dev.is = e.target.value; save(); } else if (i === 'find') { FIND = e.target.value; var p = e.target.selectionStart; draw(); var f = $('find'); f.focus(); f.setSelectionRange(p, p); } });
  document.addEventListener('change', function (e) { var k = e.target.dataset.ds; if (k) { S.dev.set[k] = e.target.value; save(); } });

  function load(c) {
    Object.assign(C, c); CUR = {}; INFO = {}; ORDER = [];
    C.set.forEach(function (x) { if (x[4] === 'na') return; var k = x[0]; ORDER.push(k); CUR[k] = x[4] === 'g' ? 1 : x[2]; INFO[k] = { n: x[1], def: x[3], g: x[5], d: x[6] || '' }; });
    var s = c.s; if (s && typeof s === 'object') Object.keys(S).concat('used', 'sent').forEach(function (k) { if (s[k] != null) S[k] = s[k]; }); S.pre = S.up;
    // changed by hand since the last setup (or, the first time, changed from how the kit starts)
    ORDER.forEach(function (k) { if (K.by[k] && !K.counted(k)) return; if (S.last ? (CUR[k] ? S.off.indexOf(k) >= 0 : S.last.indexOf(k) >= 0) : CUR[k] !== INFO[k].def) S.ov[k] = CUR[k]; });
    if (!s || !s.fav) S.fav = (c.stars || []).filter(function (k) { return INFO[k]; }); S.fav = S.fav.filter(function (k) { return k in INFO || K.by[k]; });
    draw();
  }
  if (EMB) {
    $('x').hidden = false; $('v').innerHTML = '<p>Reading your kit…</p>';
    window.addEventListener('message', function (e) { if (e.source !== parent || HOSTS.indexOf(e.origin) < 0 || !e.data || e.data.sbfb !== 1) return; PO = e.origin; if (e.data.do === 'ctx' && e.data.kit) load(e.data); else if (e.data.do === 'no') { BUSY = false; draw(); toast(e.data.why || 'That didn’t save.'); } });
    HOSTS.forEach(function (h) { try { parent.postMessage({ sbfb: 1, do: 'ready' }, h); } catch (x) { } });
  } else load({ set: K.list.map(function (x) { return [x.k, x.n, x.d, x.d, '', x.t]; }), groups: K.USE.concat([['core', '🌐 Basics'], ['clubs', '🧢 Several clubs'], ['pl', '⭐ ProLeague'], ['hill', '⛰️ Hill and Farm'], ['tour', '🏆 Tournaments and leagues'], ['fan', '🏆 Fantasy'], ['pop', '📣 Pop-ups'], ['keep', '🎛️ Your own choice'], ['fix', '🧹 Quiet fixes']]), pop: 'all' });
})();
