/* 🥊 Title-shot animations for the Live Hold the Hill Leaderboard.
   When a title charge ends, everyone who opens the board in the next 12 hours sees it once:
   🛡️ THE ACE HOLDS (the charge bounces off) or 👑 NEW ACE (the Ace gets knocked off the mound).
   Tap or press any key to skip. Replay the latest with #title-replay. Respects reduced motion. */
(function () {
  'use strict';
  var KEY = 'hth-title-seen', WINDOW = 12 * 3600e3;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

  var CSS = ''
    + '#ta{position:fixed;inset:0;z-index:10050;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 70%,#1d3a63,#070d1a 70%);color:#F4EBD9;overflow:hidden;cursor:pointer;animation:taIn .35s ease-out both}'
    + '#ta.out{animation:taOut .45s ease-in both}@keyframes taIn{from{opacity:0}}@keyframes taOut{to{opacity:0}}'
    + '#ta .stage{position:relative;width:min(760px,96vw);height:min(520px,82vh)}'
    + '#ta .kick{position:absolute;left:0;right:0;top:4%;text-align:center;font:600 13px Oswald,sans-serif;letter-spacing:.35em;opacity:0;animation:taFade .5s .2s both}'
    + '#ta .mound{position:absolute;left:50%;bottom:8%;width:72%;height:34%;transform:translateX(-50%);background:radial-gradient(ellipse at 50% 100%,#a0602a,#7a4320 60%,transparent 61%);}'
    + '#ta .mound:after{content:"";position:absolute;left:44%;top:26%;width:12%;height:5%;background:#f4ebd9;border-radius:2px;box-shadow:0 2px 0 rgba(0,0,0,.4)}'
    + '#ta .pole{position:absolute;left:50%;bottom:30%;width:6px;height:38%;margin-left:-3px;background:linear-gradient(#e7e7e7,#9a9a9a);border-radius:3px;transform-origin:50% 100%}'
    + '#ta .flag{position:absolute;left:50%;bottom:58%;min-width:140px;max-width:44vw;padding:10px 16px;margin-left:3px;background:#C8102E;color:#fff;font:400 clamp(22px,4.6vw,38px)/1 Anton,Impact,sans-serif;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 6px 18px rgba(0,0,0,.5);transform-origin:0 50%;animation:taWave 1.6s ease-in-out infinite}'
    + '#ta .flag small{display:block;font:600 11px Oswald,sans-serif;letter-spacing:.2em;opacity:.85;margin-bottom:4px}'
    + '#ta .flag.new{background:#ffd166;color:#1b1300;opacity:0}'
    + '@keyframes taWave{50%{transform:skewY(-3deg) scaleX(.97)}}'
    + '#ta .glove{position:absolute;left:-30%;bottom:46%;font-size:clamp(64px,13vw,110px);filter:drop-shadow(0 8px 10px rgba(0,0,0,.5));}'
    + '#ta .shield{position:absolute;left:50%;bottom:44%;margin-left:-70px;font-size:clamp(70px,14vw,120px);opacity:0}'
    + '#ta .pow{position:absolute;left:50%;bottom:52%;margin-left:-120px;font:400 clamp(44px,10vw,84px)/1 Anton,Impact,sans-serif;color:#ffd166;-webkit-text-stroke:3px #C8102E;opacity:0;transform:rotate(-10deg)}'
    + '#ta .head{position:absolute;left:0;right:0;bottom:-2%;text-align:center;opacity:0}'
    + '#ta .head b{display:block;font:400 clamp(40px,9vw,78px)/1 Anton,Impact,sans-serif;letter-spacing:.02em;text-shadow:0 4px 0 #000}'
    + '#ta .head span{display:block;margin-top:8px;font:600 clamp(14px,2.6vw,18px) Oswald,sans-serif;letter-spacing:.06em;opacity:.9}'
    + '#ta .skip{position:fixed;right:14px;top:12px;font:600 12px Oswald,sans-serif;opacity:.55;letter-spacing:.1em}'
    + '#ta .bit{position:absolute;width:10px;height:14px;top:-60vh;opacity:.9}'
    + '@keyframes taFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'
    + '@keyframes taFall{to{transform:translate(var(--dx),170vh) rotate(var(--r))}}'
    /* 🛡️ defense: the glove flies in, smacks the shield, bounces back out */
    + '#ta.hold .glove{animation:taGloveHold 1.9s .5s cubic-bezier(.3,.7,.4,1) both}'
    + '@keyframes taGloveHold{0%{left:-30%;transform:rotate(0)}45%{left:30%;transform:rotate(8deg)}55%{left:24%;transform:rotate(-30deg)}100%{left:-40%;bottom:80%;transform:rotate(-200deg)}}'
    + '#ta.hold .shield{animation:taShield 1.2s 1.1s both}@keyframes taShield{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1.25)}45%{transform:scale(.95)}100%{opacity:0;transform:scale(1)}}'
    + '#ta.hold .head{animation:taFade .6s 2.4s both}#ta.hold .head b{color:#7dd3fc}'
    /* 👑 new Ace: the punch lands, the old flag flies off, the new one goes up */
    + '#ta.take .glove{animation:taGloveTake 1.3s .5s cubic-bezier(.5,0,.6,1) both}'
    + '@keyframes taGloveTake{0%{left:-30%}70%{left:38%;transform:rotate(10deg)}85%{left:40%;transform:scale(1.25) rotate(4deg)}100%{left:41%;opacity:0}}'
    + '#ta.take .pow{animation:taPow .9s 1.35s both}@keyframes taPow{0%{opacity:0;transform:scale(.2) rotate(-14deg)}30%{opacity:1;transform:scale(1.25) rotate(-8deg)}100%{opacity:0;transform:scale(1.4) rotate(-6deg)}}'
    + '#ta.take .flag.old{animation:taWave 1.6s ease-in-out infinite,taKnock 1.1s 1.4s cubic-bezier(.4,0,1,1) both}'
    + '@keyframes taKnock{to{transform:translate(70vw,-40vh) rotate(260deg);opacity:0}}'
    + '#ta.take .flag.new{animation:taRaise .9s 2.4s cubic-bezier(.2,.9,.3,1.2) both,taWave 1.6s 3.3s ease-in-out infinite}'
    + '@keyframes taRaise{0%{opacity:0;transform:translateY(120px) scaleY(.4)}100%{opacity:1;transform:none}}'
    + '#ta.take .head{animation:taFade .6s 3s both}#ta.take .head b{color:#ffd166}'
    + '#ta.still *{animation:none!important;opacity:1!important}#ta.still .glove,#ta.still .pow,#ta.still .shield,#ta.still .flag.old{display:none}';

  function confetti(stage, gold, delay) {
    if (RM) return;
    var cols = gold ? ['#ffd166', '#fff1b8', '#C8102E', '#f4ebd9'] : ['#7dd3fc', '#f4ebd9', '#C8102E', '#ffd166'];
    for (var i = 0; i < 60; i++) {
      var b = document.createElement('i'); b.className = 'bit';
      b.style.left = (i * 37 % 100) + '%'; b.style.background = cols[i % cols.length];
      b.style.setProperty('--dx', ((i * 53 % 80) - 40) + 'px'); b.style.setProperty('--r', (i * 97 % 720) + 'deg');
      b.style.animation = 'taFall ' + (2.2 + (i % 7) * 0.25) + 's ' + (delay + (i % 10) * 0.08) + 's ease-in both';
      stage.appendChild(b);
    }
  }
  function play(m, D) {
    if (document.getElementById('ta')) return;
    var st = document.createElement('style'); st.id = 'ta-css'; st.textContent = CSS; document.head.appendChild(st);
    var ace = D.ace || {}, hold = /^Defense/i.test(m.outcome || ''), when = new Date(m.date).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    var o = document.createElement('div'); o.id = 'ta'; o.className = (hold ? 'hold' : 'take') + (RM ? ' still' : '');
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', hold ? 'The Ace holds the hill' : 'New Ace');
    var score = esc(m.w) + ' ' + esc(m.wr) + ' – ' + esc(m.lr) + ' ' + esc(m.l);
    var defN = (/Defense #(\d+)/.exec(m.outcome || '') || [])[1];
    o.innerHTML = '<div class="stage">'
      + '<div class="kick">♠ TITLE SHOT · ' + esc(m.type === 'Title' ? 'THE HILL' : String(m.type).toUpperCase()) + ' · ' + esc(when) + '</div>'
      + '<div class="mound"></div><div class="pole"></div>'
      + (hold
        ? '<div class="flag"><small>♠ THE ACE</small>' + esc(m.w) + '</div><div class="shield">🛡️</div>'
        : '<div class="flag old"><small>♠ THE ACE</small>' + esc(m.l) + '</div><div class="flag new"><small>👑 NEW ACE</small>' + esc(m.w) + '</div><div class="pow">POW!</div>')
      + '<div class="glove">🥊</div>'
      + '<div class="head"><b>' + (hold ? '🛡️ THE ACE HOLDS' : '👑 NEW ACE!') + '</b><span>' + score + (hold && defN ? ' · defense #' + esc(defN) : '') + (!hold ? ' · ' + esc(m.l) + ' is knocked off the mound' : '') + '</span></div>'
      + '<div class="skip">TAP TO CONTINUE</div></div>';
    document.body.appendChild(o);
    confetti(o.querySelector('.stage'), !hold, hold ? 2.4 : 2.6);
    var done = false;
    function close() { if (done) return; done = true; o.className += ' out'; setTimeout(function () { o.remove(); st.remove(); }, 460); removeEventListener('keydown', close); }
    o.addEventListener('click', close); addEventListener('keydown', close);
    setTimeout(close, RM ? 4000 : 7000);
  }
  function check() {
    var D = window.__D; if (!D || !D.matches) return false;
    var t = D.matches.filter(function (m) { return /Title|Revenge|Bell/i.test(m.type); })[0];
    if (!t) return true;
    var id = (t.game || '') + '|' + t.date, replay = location.hash === '#title-replay';
    if (!replay && (get(KEY) === id || Date.now() - Date.parse(t.date) > WINDOW)) return true;
    set(KEY, id);
    if (replay) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
    setTimeout(function () { play(t, D); }, 600);
    return true;
  }
  function boot(n) {
    // wait for the board and for the Opening Day intro to be out of the way
    if (document.getElementById('od-intro') || !check()) { if (n < 120) setTimeout(function () { boot(n + 1); }, 500); }
  }
  addEventListener('hashchange', function () { if (location.hash === '#title-replay') check(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(0); }); else boot(0);
})();
