/* Front door preview: fills the scoreboard from files the site already publishes, and runs the guide tabs.
   Read-only. If a file can't be read, the words already on the page stay. */
(function () {
  var root = document.documentElement.getAttribute('data-root') || '../';
  function get(path) {
    return fetch(root + path, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r; });
  }
  function set(id, big, small, hot) {
    var a = document.getElementById(id); if (!a) return;
    a.querySelector('b').textContent = big;
    if (small != null) a.querySelector('i').textContent = small;
    a.classList.toggle('hot', !!hot);
  }
  function when(ms) {
    return new Date(ms).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  }
  if (document.getElementById('sb-hill')) {
    get('hill/board.json').then(function (r) { return r.json(); }).then(function (b) {
      var a = b && b.ace; if (!a || !a.club) return;
      var d = a.defenses ? ', ' + a.defenses + (a.defenses === 1 ? ' defense' : ' defenses') : '';
      set('sb-hill', a.club, 'The Ace: ' + a.name + d);
    }).catch(function () {});

    get('tournaments/index.json').then(function (r) { return r.json(); }).then(function (t) {
      var list = (t && t.list) || [], now = Date.now();
      var live = list.filter(function (x) { return x.status === 'live'; })[0];
      var open = list.filter(function (x) { return x.status === 'signups' && (!x.signupClose || x.signupClose > now); })
        .sort(function (x, y) { return (x.signupClose || 0) - (y.signupClose || 0); })[0];
      if (open) set('sb-tour', open.name, 'Sign-ups close ' + when(open.signupClose), true);
      else if (live) set('sb-tour', live.name, 'Being played right now', true);
    }).catch(function () {});

    get('live/live.json').then(function (r) { return r.json(); }).then(function (l) {
      if (!l || !l.start) return;
      var s = Date.parse(l.start), e = l.end ? Date.parse(l.end) : s + 3 * 3600e3, now = Date.now();
      var on = l.live === true || (l.live !== false && now >= s && now < e);
      var a = document.getElementById('sb-sbsn');
      if (on) { set('sb-sbsn', 'On the air now', l.title || 'Live on Twitch', true); if (/^https:\/\/(www\.)?twitch\.tv\//.test(l.twitch || '')) a.href = l.twitch; }
      else if (s > now) set('sb-sbsn', when(s), l.title || 'Next broadcast');
    }).catch(function () {});

    get('club-kit/').then(function (r) { return r.text(); }).then(function (h) {
      var m = /Download v(\d+\.\d+\.\d+)/.exec(h); if (m) set('sb-kit', 'Version ' + m[1], null);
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
