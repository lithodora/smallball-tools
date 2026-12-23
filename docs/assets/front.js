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
  /* 🕐 Shared times read Eastern first, with your own time in brackets when you aren't on Eastern. */
  function etWhen(ms,o,noLocal){var d=new Date(ms);if(!ms||isNaN(d))return'';var J=function(){var r={};for(var i=0;i<arguments.length;i++)for(var k in arguments[i])r[k]=arguments[i][k];return r},c={hour:'numeric',minute:'2-digit'},et,h,ed,hd;var P='';try{P=localStorage.getItem('sbx-tz')||''}catch(e){}if(P){try{return d.toLocaleString([],J(o||{},c,P==='auto'?{}:{timeZone:P},{timeZoneName:'short'}))}catch(e){}}try{et=d.toLocaleString([],J(o||{},c,{timeZone:'America/New_York'}));ed=d.toLocaleDateString('en-CA',{timeZone:'America/New_York'})}catch(e){return d.toLocaleString([],J(o||{},c,{timeZoneName:'short'}))}h=d.toLocaleString([],J(o||{},c));hd=d.toLocaleDateString('en-CA');if(noLocal||h===et)return et+' ET';return et+' ET ('+d.toLocaleString([],J(hd===ed?{}:{weekday:'short'},c,{timeZoneName:'short'}))+')'}
  function when(ms) { return etWhen(ms, { weekday: 'short' }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function one(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }


  /* The drop-down menus live in menus.js (one list for the whole site). */
  (function () {
    if (window.SBMenus || !document.querySelector('nav.menu')) return;
    var me = document.querySelector('script[src*="assets/front.js"]'), ms = document.createElement('script');
    ms.src = (me ? me.src.replace(/assets\/front\.js.*$/, '') : '') + 'assets/menus.js?v=20261223fb'; document.head.appendChild(ms);
  })();
  // 📝 Feedback tab (right edge), the same one sitebar.js loads on every other page
  (function () {
    var me = document.querySelector('script[src*="assets/front.js"]'), fb = document.createElement('script');
    fb.src = (me ? me.src.replace(/assets\/front\.js.*$/, '') : '') + 'assets/feedback.js?v=1'; document.head.appendChild(fb);
  })();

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

    /* The Club Kit version: the same version.json the kits update from, so it never goes stale */
    fetch('https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/downloads/version.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      var v = document.getElementById('kit-ver');
      if (v && j && /^\d+\.\d+\.\d+$/.test(j.version)) v.textContent = 'Version ' + j.version + ', free';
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
