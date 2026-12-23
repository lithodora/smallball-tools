/* 📝 Feedback tab for SmallBall.Club pages (sitebar.js loads it): a small tab on the right edge opens the form
   (feedback/) in a panel, tells it which page you're on and takes the screenshot of what's behind the panel.
   The Club Kit has its own copy of this (kit.js fbOpen). Phones use the menu links instead of the tab. */
(function () {
  if (window.SBFeedback || window.parent !== window) return;
  var me = document.currentScript, root = me ? me.src.replace(/assets\/feedback\.js.*$/, '') : '/', site = new URL(root, location.href).origin, panel = null;
  if (location.href.indexOf(root + 'feedback/') === 0) return;
  var st = document.createElement('style');
  st.textContent = '#sbc-fb-tab{position:fixed;right:0;top:46%;z-index:90;transform:rotate(-90deg) translate(0,-100%);transform-origin:100% 0;margin:0;border:0;background:#f4ebd9;color:#0e1b33;font:700 15px/1 Barlow,system-ui,sans-serif;padding:9px 14px 10px;border-radius:10px 10px 0 0;border-bottom:4px solid #c8102e;box-shadow:0 0 16px rgba(0,0,0,.4);cursor:pointer;width:auto;min-height:0}#sbc-fb-tab:hover{background:#fff;padding-bottom:15px}#sbc-fb-tab:focus-visible{outline:3px solid #f2b705}@media(max-width:820px),print{#sbc-fb-tab{display:none}}' +
    '#sbc-fb{position:fixed;right:0;top:0;bottom:0;z-index:2147483000;width:min(500px,100vw);background:#0e1b33;box-shadow:-12px 0 40px rgba(0,0,0,.5);transition:transform .28s cubic-bezier(.2,.8,.2,1)}#sbc-fb.out{transform:translateX(105%)}#sbc-fb.snap{visibility:hidden;transition:none}#sbc-fb iframe{width:100%;height:100%;border:0;display:block}@media(prefers-reduced-motion:reduce){#sbc-fb{transition:none}}';
  document.head.appendChild(st);
  function say(o) { var f = panel && panel.firstChild; if (f && f.contentWindow) { o.sbfb = 1; f.contentWindow.postMessage(o, site); } }
  function close() { var p = panel; if (!p) return; panel = null; p.className = 'out'; setTimeout(function () { p.remove(); }, 300); tab.focus(); }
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
    if (d.do === 'ready') say({ do: 'ctx', from: { page: location.href.replace(/#(?!\/).*$/, ''), title: document.title, win: innerWidth + ' × ' + innerHeight }, snap: !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !matchMedia('(pointer:coarse)').matches });
    else if (d.do === 'close') close(); else if (d.do === 'wide') panel.style.width = d.on ? '100vw' : ''; else if (d.do === 'snap') snap();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var tab = document.createElement('button'); tab.id = 'sbc-fb-tab'; tab.type = 'button'; tab.textContent = '📝 Feedback'; tab.onclick = open; document.body.appendChild(tab);
  window.SBFeedback = { open: open };
})();
