/* 📝 Feedback tab for SmallBall.Club pages (sitebar.js loads it): a small tab on the right edge opens the form
   (feedback/) in a panel, tells it which page you're on and takes the screenshot of what's behind the panel.
   The Club Kit has its own copy of this (kit.js fbOpen). Phones use the menu links instead of the tab. */
(function () {
  if (window.SBFeedback || window.parent !== window) return;
  var me = document.currentScript, root = me ? me.src.replace(/assets\/feedback\.js.*$/, '') : '/', site = new URL(root, location.href).origin, panel = null, topic = '';
  if (location.href.indexOf(root + 'feedback/') === 0) return;
  var st = document.createElement('style');
  st.textContent = '#sbc-fb-tab{position:fixed;right:0;top:46%;z-index:90;transform:rotate(-90deg) translate(0,-100%);transform-origin:100% 0;margin:0;border:0;background:#f4ebd9;color:#0e1b33;font:700 15px/1 Barlow,system-ui,sans-serif;padding:9px 14px 10px;border-radius:10px 10px 0 0;border-bottom:4px solid #c8102e;box-shadow:0 0 16px rgba(0,0,0,.4);cursor:pointer;width:auto;min-height:0}#sbc-fb-tab:hover{background:#fff;padding-bottom:15px}#sbc-fb-tab:focus-visible{outline:3px solid #f2b705}#sbc-fb-rt{position:fixed;right:0;bottom:calc(54% + 9px);z-index:90;box-sizing:border-box;width:250px;padding:12px 12px 10px 14px;background:#0e1b33;color:#f4ebd9;border:2px solid #2a3d66;border-right:0;border-radius:12px 0 0 12px;box-shadow:0 0 16px rgba(0,0,0,.4);font:500 14px/1.35 Barlow,system-ui,sans-serif;text-align:left}#sbc-fb-rt b{display:block;font:700 16px/1.25 Barlow,system-ui,sans-serif;color:#fff;margin:0}#sbc-fb-rt small{display:block;margin:3px 0 0;font:500 14px/1.35 Barlow,system-ui,sans-serif;color:#ffd166}#sbc-fb-rt p{display:flex;flex-wrap:wrap;gap:6px;margin:9px 0 0}#sbc-fb-rt span{display:none}#sbc-fb-rt button{margin:0;border:2px solid #2a3d66;background:#16264a;color:#f4ebd9;border-radius:999px;min-height:36px;width:auto;padding:0 11px;font:700 14px/1.1 Barlow,system-ui,sans-serif;cursor:pointer}#sbc-fb-rt button:is([data-r=up],[data-r=down]){width:52px;padding:0;font-size:19px}#sbc-fb-rt button:hover{border-color:#f2b705}#sbc-fb-rt button.on{background:#f2b705;border-color:#f2b705;color:#1b1400}#sbc-fb-rt button:focus-visible{outline:3px solid #f2b705}#sbc-fb-rt input{flex:1 1 90px;min-width:0;width:90px;box-sizing:border-box;height:36px;margin:0;padding:0 10px;border:2px solid #2a3d66;border-radius:8px;background:#fff;color:#111;font:500 16px/1 Barlow,system-ui,sans-serif}@media(max-width:1560px){#sbc-fb-rt:not(.big){width:auto;padding:0;border:0;background:none;box-shadow:none}#sbc-fb-rt:not(.big) div{display:none}#sbc-fb-rt:not(.big) span{display:block}#sbc-fb-rt:not(.big) span button{border-right:0;border-radius:12px 0 0 12px;padding:8px 9px 8px 10px;font-size:18px;line-height:1.5;background:#0e1b33}}@media(max-width:820px),print{#sbc-fb-tab,#sbc-fb-rt{display:none}}' +
    '#sbc-fb{position:fixed;right:0;top:0;bottom:0;z-index:2147483000;width:min(500px,100vw);background:#0e1b33;box-shadow:-12px 0 40px rgba(0,0,0,.5);transition:transform .28s cubic-bezier(.2,.8,.2,1)}#sbc-fb.out{transform:translateX(105%)}#sbc-fb.snap{visibility:hidden;transition:none}#sbc-fb iframe{width:100%;height:100%;border:0;display:block}@media(prefers-reduced-motion:reduce){#sbc-fb{transition:none}}';
  document.head.appendChild(st);
  function say(o) { var f = panel && panel.firstChild; if (f && f.contentWindow) { o.sbfb = 1; f.contentWindow.postMessage(o, site); } }
  function close() { var p = panel; if (!p) return; panel = null; p.className = 'out'; setTimeout(function () { p.remove(); }, 300); tab.focus(); thumbs(); }
  function open() {
    if (panel) return; panel = document.createElement('div'); panel.id = 'sbc-fb'; panel.className = 'out'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Feedback');
    var f = document.createElement('iframe'); f.title = 'Feedback'; f.src = root + 'feedback/?in=site'; panel.appendChild(f); document.body.appendChild(panel);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (panel) panel.className = ''; }); });
  }
  function snap() {
    var p = panel, ms = null; if (!p) return;
    navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include' }).then(function (m) {
      ms = m; p.className = 'snap'; var v = document.createElement('video'); v.muted = true; v.srcObject = m;
      return v.play().then(function () { return new Promise(function (r) { setTimeout(r, 500); }); }).then(function () { var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0); say({ do: 'shot', data: c.toDataURL('image/jpeg', .93) }); });
    }).catch(function () { say({ do: 'shot', why: 'No picture taken. You can paste or add one instead.' }); }).then(function () { if (ms) ms.getTracks().forEach(function (t) { t.stop(); }); p.className = ''; });
  }
  addEventListener('message', function (e) {
    var d = e.data; if (!panel || e.source !== panel.firstChild.contentWindow || e.origin !== site || !d || d.sbfb !== 1) return;
    if (d.do === 'ready') say({ do: 'ctx', from: { page: location.href.replace(/#(?!\/).*$/, ''), title: document.title, win: innerWidth + ' × ' + innerHeight }, snap: !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !matchMedia('(pointer:coarse)').matches, topic: topic, ask: window.SBRate ? SBRate.queue(location.href) : null }), topic = '';
    else if (d.do === 'close') close(); else if (d.do === 'wide') panel.style.width = d.on ? '100vw' : ''; else if (d.do === 'snap') snap();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var tab = document.createElement('button'); tab.id = 'sbc-fb-tab'; tab.type = 'button'; tab.textContent = '📝 Feedback'; tab.onclick = open; document.body.appendChild(tab);
  // One question above the tab (feedback/rate.js knows which): the page as a whole, then the features on it, one at a time. A vote makes it go away for good
  // (Slip, Dec 23); Skip = not this visit. On a narrower window it waits as a small 👍 👎 button. The first vote asks for your owner name right there.
  var at = '', wide = false, fin = 0, tm = 0;
  function nameOf() { try { return localStorage.getItem('sbc-fb-name') || ''; } catch (x) { return ''; } }
  function skips() { try { return JSON.parse(sessionStorage.getItem('sbc-fb-skip') || '[]'); } catch (x) { return []; } }
  function thumbs() {
    var R = window.SBRate; if (!R) return; var Q = R.queue(location.href), V = R.get().r, sk = skips(), el = document.getElementById('sbc-fb-rt'), left = Q.filter(function (x) { return !V[x.id] && sk.indexOf(x.id) < 0; }), q = Q.filter(function (x) { return x.id === at && V[at]; })[0], o = q && V[q.id], es = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
    if (!q) { at = ''; q = left[0]; } if (!q && !(fin && Q.length)) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('div'); el.id = 'sbc-fb-rt'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Quick vote'); document.body.appendChild(el);
      var later = function (ms) { clearTimeout(tm); tm = setTimeout(function () { if (el.matches(':hover') || el.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return later(2500); go(); }, ms); };
      var go = function () { clearTimeout(tm); var was = at; at = ''; var r = R.get().r, L = R.queue(location.href), s = skips(); fin = was && L.length && !L.some(function (x) { return !r[x.id] && s.indexOf(x.id) < 0; }) ? 1 : 0; if (fin) later(6000); thumbs(); };
      var save = function () { var i = el.querySelector('input'), v = i ? i.value.trim() : ''; if (v.length < 2) { if (i) i.focus(); return; } try { localStorage.setItem('sbc-fb-name', v); } catch (x) { } R.send(v, { ed: 'website' }); later(8000); thumbs(); };
      el.onkeydown = function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); save(); } };
      el.onclick = function (e) {
        var b = e.target.closest('button'); if (!b) return; var w = b.dataset.r, id = el.dataset.id, n = el.dataset.n;
        if (w === 'show') { wide = true; thumbs(); } else if (w === 'next') go(); else if (w === 'name') save();
        else if (w === 'skip') { try { sessionStorage.setItem('sbc-fb-skip', JSON.stringify(skips().concat(id))); } catch (x) { } wide = false; thumbs(); }
        else if (w === 'why') { go(); topic = 'What would make ' + n + ' better?'; open(); }
        else { R.set(id, R.tap(w === 'up' || w === 'down' ? null : R.get().r[id], w, n)); R.send(nameOf(), { ed: 'website' }); at = id; later(8000); thumbs(); }
        var f = el.isConnected && el.querySelector('[data-r="' + w + '"],input,button'); if (f) f.focus({ preventScroll: true });
      };
    }
    var B = function (k, t, l, on) { return '<button type="button" data-r="' + k + '"' + (on ? ' class="on"' : '') + ' title="' + es(l) + '" aria-label="' + es(l) + '">' + t + '</button>'; }; el.dataset.id = q ? q.id : ''; el.dataset.n = q ? q.n : ''; el.className = wide || at || fin ? 'big' : '';
    el.innerHTML = !q ? '<b role="status">✓ That\'s everything on this page. Thanks!</b><small>Change a vote any time in 📝 Feedback.</small>'
      : o ? '<b role="status">' + (o.v === -1 ? '👎' : '👍') + ' Thanks!</b>' + (nameOf().length < 2 ? '<small>Your owner name, so it counts:</small><p><input type="text" maxlength="40" autocomplete="nickname" aria-label="Your owner name">' + B('name', 'Save', 'Save your name') + '</p>' : '<small>Anything to add?</small><p>' + B('use', (o.u ? '✓' : '🔁') + ' Use it a lot', 'I use it a lot', o.u) + (o.v === -1 ? B('why', '📝 Say why', 'Tell us why') : B('fav', (o.f ? '✓' : '⭐') + ' Favorite', 'My favorite', o.f)) + B('next', left.length ? 'Next ›' : 'Done', left.length ? 'Next question' : 'Done') + '</p>')
        : '<span>' + B('show', '👍<br>👎', 'Quick vote: ' + R.ask(q)) + '</span><div><b>' + es(R.ask(q)) + '</b><small>' + es(R.about(q)) + (Q.length > 1 ? ' · ' + (Q.indexOf(q) + 1) + ' of ' + Q.length : '') + '</small><p>' + B('up', '👍', 'I like it: ' + q.n) + B('down', '👎', 'Not for me: ' + q.n) + B('skip', 'Skip', 'Not now') + '</p></div>';
  }
  addEventListener('hashchange', function () { at = ''; fin = 0; wide = false; clearTimeout(tm); thumbs(); });
  var rs = document.createElement('script'); rs.src = root + 'feedback/rate.js?v=2'; rs.onload = function () { thumbs(); try { SBRate.send(localStorage.getItem('sbc-fb-name') || '', { ed: 'website' }); } catch (e) { } }; document.head.appendChild(rs);
  window.SBFeedback = { open: open };
})();
