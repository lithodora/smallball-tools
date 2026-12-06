/* Front door: fills the scoreboard from files the site already publishes, and runs the guide tabs.
   Read-only. If a file can't be read, the words already on the page stay. */
(function () {
  var root = document.documentElement.getAttribute('data-root') || '../';
  function get(path) {
    return fetch(root + path, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r; });
  }
  function set(id, big, small, hot) {
    var a = document.getElementById(id); if (!a) return;
    a.querySelector('.now').textContent = big;
    if (small != null) a.querySelector('.nx').textContent = small;
    a.classList.toggle('hot', !!hot);
  }
  function when(ms) {
    return new Date(ms).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function one(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }


  /* SBSN menu: a click on SBSN opens a short list (About, Live Companion, Twitch, and the rest). */
  function sbsnMenu(doc, a, root) {
    var items = [['📺', 'About SBSN', 'Next broadcast and what\'s on', 'live/'],
      ['🎰', 'Live Companion', 'Watch, chat and bet Dingers in one place', 'sbsnlive/'],
      ['🟣', 'Watch on Twitch', 'twitch.tv/smallballsportsnetwork', 'https://www.twitch.tv/smallballsportsnetwork'],
      ['🎓', 'How to bet Dingers', 'Three taps, play money only', 'sbsnlive/guide/'],
      ['📖', 'Watching guide', 'Chat commands, requests and more', 'guides/sbsn.html'],
      ['🎙️', 'Write for the booth', 'Send lines for Mack and Dewey', 'booth/']];
    var dd = doc.createElement('span'); dd.className = 'dd';
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'ddb' + (a.className ? ' ' + a.className : '');
    if (a.getAttribute('aria-current')) b.setAttribute('aria-current', 'page');
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-haspopup', 'true');
    while (a.firstChild) b.appendChild(a.firstChild);
    var car = doc.createElement('span'); car.className = 'car'; car.setAttribute('aria-hidden', 'true'); car.textContent = '▾'; b.appendChild(car);
    var m = doc.createElement('div'); m.className = 'ddm'; m.hidden = true;
    items.forEach(function (it) {
      var x = doc.createElement('a'), ext = /^https?:/.test(it[3]);
      x.href = ext ? it[3] : root + it[3]; if (ext) { x.target = '_blank'; x.rel = 'noopener'; }
      var i = doc.createElement('span'); i.className = 'ic'; i.setAttribute('aria-hidden', 'true'); i.textContent = it[0];
      var t = doc.createElement('span'); t.className = 'tx'; t.appendChild(doc.createTextNode(it[1]));
      var s = doc.createElement('small'); s.textContent = it[2]; t.appendChild(s);
      x.appendChild(i); x.appendChild(t); m.appendChild(x);
    });
    dd.appendChild(b); dd.appendChild(m); a.parentNode.replaceChild(dd, a);
    function show(on) {
      m.hidden = !on; b.setAttribute('aria-expanded', on ? 'true' : 'false'); dd.classList.toggle('open', on);
      if (on) { m.style.left = '0'; m.style.right = 'auto'; var r = m.getBoundingClientRect(); if (r.right > window.innerWidth - 8) { m.style.left = 'auto'; m.style.right = '0'; } }
    }
    b.addEventListener('click', function (e) { e.stopPropagation(); show(m.hidden); });
    document.addEventListener('click', function (e) { if (!m.hidden && e.composedPath().indexOf(dd) < 0) show(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { show(false); b.focus(); } });
  }
  (function () { var sa = document.querySelector('.menu a .sbsn'); if (sa) sbsnMenu(document, sa.parentNode, (sa.parentNode.getAttribute('href') || '').replace(/live\/?$/, '')); })();

  if (document.getElementById('sb-hill')) {
    /* The Hill: the Ace on the board, the top of the ladder in the Compete band */
    get('hill/board.json').then(function (r) { return r.json(); }).then(function (b) {
      var a = b && b.ace; if (!a || !a.club) return;
      var n = (b.charges || []).length;
      set('sb-hill', one(a.club), n ? n + (n === 1 ? ' charge' : ' charges') + ' on deck right now'
        : 'The Ace: ' + one(a.name) + (a.defenses ? ', ' + a.defenses + (a.defenses === 1 ? ' defense' : ' defenses') : ''), n > 0);
      var ol = document.getElementById('ladder'); if (!ol) return;
      var rows = [{ ace: 1, club: a.club, name: a.name, w: a.w, l: a.l }].concat((b.ladder || []).slice(0, 4));
      ol.textContent = '';
      rows.forEach(function (x, i) {
        var li = el('li', x.ace ? 'ace' : '');
        li.appendChild(el('span', 'n', x.ace ? 'Ace' : '#' + (x.rank || i)));
        li.appendChild(el('b', '', one(x.club)));
        li.appendChild(el('i', '', one(x.name) + (x.w != null ? ' ' + x.w + '-' + x.l : '')));
        ol.appendChild(li);
      });
    }).catch(function () {});

    /* Tournaments: what's open and what's being played */
    get('tournaments/index.json').then(function (r) { return r.json(); }).then(function (t) {
      var list = (t && t.list) || [], now = Date.now();
      var live = list.filter(function (x) { return x.status === 'live'; });
      var open = list.filter(function (x) { return x.status === 'signups' && (!x.signupClose || x.signupClose > now); })
        .sort(function (x, y) { return (x.signupClose || 0) - (y.signupClose || 0); });
      if (live.length || open.length) set('sb-tour',
        live.length ? live.length + (live.length === 1 ? ' bracket' : ' brackets') + ' in play' : one(open[0].name),
        open.length ? one(open[0].name) + ': sign-ups close ' + when(open[0].signupClose) : 'New sign-ups open every week', open.length > 0);
      var ul = document.getElementById('tlist'); if (!ul) return;
      var done = list.filter(function (x) { return x.status === 'done' && x.champ && x.champ.n; }).slice(0, 2);
      var rows = open.map(function (x) { return [x, 'open', 'Sign-ups open', 'closes ' + when(x.signupClose)]; })
        .concat(live.map(function (x) { return [x, 'live', 'In play', (x.clubs || '') + ' clubs']; }))
        .concat(done.map(function (x) { return [x, '', 'Champion', one(x.champ.n)]; })).slice(0, 5);
      if (!rows.length) return;
      ul.textContent = '';
      rows.forEach(function (r) {
        var li = el('li'), a = el('a'); a.href = root + 't/' + encodeURIComponent(r[0].slug) + '/';
        a.appendChild(el('b', '', one(r[0].name)));
        li.appendChild(el('span', 'pill ' + r[1], r[2])); li.appendChild(a); li.appendChild(el('i', '', r[3]));
        ul.appendChild(li);
      });
    }).catch(function () {});

    /* SBSN: the ON AIR lamp and the next broadcast */
    get('live/live.json').then(function (r) { return r.json(); }).then(function (l) {
      if (!l || !l.start) return;
      var s = Date.parse(l.start), e = l.end ? Date.parse(l.end) : s + 3 * 3600e3, now = Date.now();
      var on = l.live === true || (l.live !== false && now >= s && now < e);
      var a = document.getElementById('sb-sbsn'), lamp = document.getElementById('bd-lamp');
      if (on) {
        set('sb-sbsn', 'On the air now', one(l.title) || 'Live on Twitch', true);
        if (/^https:\/\/(www\.)?twitch\.tv\//.test(l.twitch || '')) a.href = l.twitch;
        if (lamp) { lamp.classList.add('on'); lamp.lastElementChild.textContent = 'SBSN is on the air'; }
      } else if (s > now) set('sb-sbsn', when(s), one(l.title) || 'Next broadcast');
    }).catch(function () {});

    /* The season clock on the board's top line */
    get('seasons/index.json').then(function (r) { return r.json(); }).then(function (x) {
      var s = x && x.seasons && x.seasons[0]; if (!s || !s.closes_at) return;
      var d = Math.ceil((Date.parse(s.closes_at) - Date.now()) / 864e5); if (!(d > 0)) return;
      document.getElementById('bd-season').textContent = one(s.season) + ' · ' + d + (d === 1 ? ' day left' : ' days left');
    }).catch(function () {});

    get('club-kit/').then(function (r) { return r.text(); }).then(function (h) {
      var best = '', v = document.getElementById('kit-ver'), re = /Download v(\d+)\.(\d+)\.(\d+)/g, m;
      while ((m = re.exec(h))) { var x = [m[1], m[2], m[3]].map(Number), b = best ? best.split('.').map(Number) : [0, 0, 0]; if (x[0] > b[0] || (x[0] === b[0] && (x[1] > b[1] || (x[1] === b[1] && x[2] > b[2])))) best = x.join('.'); }
      if (best && v) v.textContent = 'Version ' + best + ', free';
    }).catch(function () {});
  }

  /* Guide tabs (computer / iPhone / iPad / Android) */
  Array.prototype.forEach.call(document.querySelectorAll('.tabs'), function (bar) {
    var btns = bar.querySelectorAll('button');
    function pick(b) {
      Array.prototype.forEach.call(btns, function (x) {
        var on = x === b; x.setAttribute('aria-selected', on ? 'true' : 'false');
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
    }
    Array.prototype.forEach.call(btns, function (b) { b.addEventListener('click', function () { pick(b); }); });
    var ua = navigator.userAgent, want = /iPhone/.test(ua) ? 'iphone' : /iPad/.test(ua) ? 'ipad' : /Android/.test(ua) ? 'android' : '';
    var first = want && bar.querySelector('[data-for="' + want + '"]');
    pick(first || btns[0]);
  });
})();
