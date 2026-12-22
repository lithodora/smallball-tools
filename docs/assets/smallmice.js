/* 🐭 The SmallMice (Slip, Dec 8 2026, after Oaf offered to pay "the SmallMice" to keep the SBSN servers running).
   One drawing (pure SVG + CSS, original art): a mouse in a red SB cap runs a wheel → Mouse Power generator → the SBSN rack.
   1. Fills any <div data-smallmice> on the page (the Support page banner; data-smallmice="mini" = the cropped version).
   2. A small support pop-up, bottom right, kept quiet on purpose ("noticeable but not overbearing"):
      only from a visitor's 3rd page view, 25 s after the page opens, never while another pop-up (CFB, league, SBSN live)
      is up, never on the Support, SBSN/stream, remote, bracket or admin pages, then rests 30 days
      (90 after 🧀 Chip in). localStorage sbc-mice-views / sbc-mice-until.
   Loaded by sitebar.js, the home page and the Support page. Moving parts stop for people who ask for reduced motion. */
(function () {
  if (window.SmallMice) return;
  const MOUSE=`<g class="sm-mouse">
    <path class="sm-tail" d="M-32 6 C-52 2 -60 -20 -46 -27 C-36 -32 -30 -21 -39 -16" fill="none" stroke="#e8a0b4" stroke-width="3.2" stroke-linecap="round"/>
    <g class="sm-leg sm-la"><path d="M-20 14 L-26 30" stroke="#7d8699" stroke-width="5" stroke-linecap="round"/></g>
    <g class="sm-leg sm-lb"><path d="M16 14 L22 30" stroke="#7d8699" stroke-width="5" stroke-linecap="round"/></g>
    <ellipse cx="-4" cy="4" rx="30" ry="19" fill="#9aa3b5"/>
    <ellipse cx="2" cy="12" rx="18" ry="8" fill="#c9cfdb"/>
    <g class="sm-leg sm-lb"><path d="M-12 16 L-16 31" stroke="#8a93a6" stroke-width="5" stroke-linecap="round"/></g>
    <g class="sm-leg sm-la"><path d="M8 16 L12 31" stroke="#8a93a6" stroke-width="5" stroke-linecap="round"/></g>
    <ellipse cx="22" cy="-20" rx="8" ry="10" fill="#8a93a6" transform="rotate(-12 22 -20)"/>
    <path d="M12 -16 Q28 -26 40 -11 L51 -4 Q48 3 39 3 Q24 8 12 2 Z" fill="#9aa3b5"/>
    <ellipse cx="16" cy="-21" rx="9" ry="11" fill="#9aa3b5" transform="rotate(-18 16 -21)"/>
    <ellipse cx="16" cy="-20" rx="5" ry="7" fill="#f3b3c6" transform="rotate(-18 16 -20)"/>
    <path d="M19 -19 Q29 -33 41 -18 Z" fill="#c8102e"/><path d="M36 -19 L48 -17" stroke="#c8102e" stroke-width="3" stroke-linecap="round"/>
    <text x="28" y="-21.5" font-size="6.5" font-weight="800" fill="#fff" text-anchor="middle" font-family="Barlow,sans-serif">SB</text>
    <circle cx="34" cy="-9" r="2.7" fill="#111"/><circle cx="35" cy="-10" r=".9" fill="#fff"/>
    <circle cx="51" cy="-4" r="3.2" fill="#f28fad"/>
    <path d="M45 -2 L58 -6 M45 0 L58 1 M45 2 L56 7" stroke="#e6eaf2" stroke-width=".9" opacity=".8"/>
  </g>`;
  const SCENE=(full)=>`<svg class="sm-scene${full?'':' sm-mini'}" viewBox="${full?'0 0 520 300':'40 12 470 272'}" role="img" aria-label="A little gray mouse in a red SB cap runs in a wheel that powers the SBSN servers">
   <defs><linearGradient id="smglow" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#facc15" stop-opacity=".25"/><stop offset="1" stop-color="#facc15" stop-opacity="0"/></linearGradient></defs>
   <ellipse cx="260" cy="276" rx="250" ry="10" fill="#0b1120" opacity=".7"/>
   <!-- stand -->
   <path d="M170 140 L118 272 M170 140 L222 272" stroke="#3b4a6b" stroke-width="9" stroke-linecap="round"/>
   <path d="M100 272 H240" stroke="#3b4a6b" stroke-width="7" stroke-linecap="round"/>
   <!-- belt to generator -->
   <g class="sm-belt"><path d="M170 128 L300 190 M170 152 L300 214" stroke="#5b6b8f" stroke-width="3" stroke-dasharray="6 5"/></g>
   <!-- wheel -->
   <g class="sm-wheel">
    <circle cx="170" cy="140" r="118" fill="none" stroke="#c9d2e3" stroke-width="7"/>
    <circle cx="170" cy="140" r="106" fill="none" stroke="#8fa0c4" stroke-width="3"/>
    ${Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,c=Math.cos(a),s=Math.sin(a);return `<path d="M${(170+106*c).toFixed(1)} ${(140+106*s).toFixed(1)} L${(170+118*c).toFixed(1)} ${(140+118*s).toFixed(1)}" stroke="#8fa0c4" stroke-width="2.5"/>`}).join('')}
    ${Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return `<path d="M170 140 L${(170+106*Math.cos(a)).toFixed(1)} ${(140+106*Math.sin(a)).toFixed(1)}" stroke="#5b6b8f" stroke-width="4"/>`}).join('')}
    <circle cx="276" cy="140" r="5" fill="#c8102e"/>
   </g>
   <circle cx="170" cy="140" r="13" fill="#facc15" stroke="#1a1400" stroke-width="3"/>
   <!-- runner -->
   <g transform="translate(170 204) scale(1.4)"><g class="sm-bob">${MOUSE}
    <path class="sm-sweat" d="M8 -40 q-4 6 0 8 q4 -2 0 -8z" fill="#8fd3ff"/></g></g>
   <!-- generator -->
   <g transform="translate(286 176)">
    <rect width="58" height="52" rx="8" fill="#17213a" stroke="#2b3a5c" stroke-width="2"/>
    <g class="sm-pulley"><circle cx="14" cy="26" r="11" fill="none" stroke="#8fa0c4" stroke-width="3"/><path d="M3 26 H25 M14 15 V37" stroke="#8fa0c4" stroke-width="2"/></g>
    <path class="sm-bolt" d="M40 10 L31 28 H39 L35 44 L48 22 H40 L44 10Z" fill="#facc15"/>
    <text x="29" y="64" font-size="9" font-weight="700" fill="#a3aec6" text-anchor="middle" font-family="Barlow,sans-serif" letter-spacing="1">MOUSE POWER</text>
   </g>
   <!-- cable with current -->
   <path d="M344 200 C372 200 372 120 404 120" fill="none" stroke="#2b3a5c" stroke-width="6" stroke-linecap="round"/>
   <path class="sm-zap" d="M344 200 C372 200 372 120 404 120" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 14"/>
   <!-- server rack -->
   <g transform="translate(404 52)">
    <rect x="-6" y="-6" width="104" height="230" rx="12" fill="url(#smglow)"/>
    <rect width="92" height="218" rx="9" fill="#0b1120" stroke="#2b3a5c" stroke-width="2"/>
    <rect x="8" y="8" width="76" height="22" rx="5" fill="#c8102e"/>
    <text x="46" y="24" font-size="14" font-weight="800" fill="#fff" text-anchor="middle" font-family="'Barlow Condensed',Barlow,sans-serif" font-style="italic" letter-spacing="1">SBSN</text>
    ${Array.from({length:6},(_,i)=>`<g transform="translate(8 ${40+i*28})"><rect width="76" height="22" rx="4" fill="#17213a" stroke="#2b3a5c"/>
     <path d="M8 8 H44 M8 14 H38" stroke="#2b3a5c" stroke-width="2.5" stroke-linecap="round"/>
     <circle class="sm-led" style="animation-delay:${(i*.37)%1.3}s" cx="58" cy="11" r="3.2" fill="#22c55e"/>
     <circle class="sm-led" style="animation-delay:${(i*.53+.2)%1.1}s" cx="68" cy="11" r="3.2" fill="#facc15"/></g>`).join('')}
   </g>
   ${full?`<!-- next shift -->
   <g transform="translate(46 246) scale(.62)"><g class="sm-rest">${MOUSE}</g></g>
   <g transform="translate(16 212)"><rect width="16" height="34" rx="5" fill="#8fd3ff" opacity=".55"/><rect x="4" y="-6" width="8" height="8" rx="2" fill="#a3aec6"/></g>
   <text x="58" y="292" font-size="11" fill="#a3aec6" text-anchor="middle" font-family="Barlow,sans-serif">next shift</text>`:''}
  </svg>`;
  const CSS=`
  .sm-scene{display:block;width:100%;height:auto;overflow:visible}
  .sm-wheel{transform-box:view-box;transform-origin:170px 140px;animation:smspin 2.2s linear infinite}
  .sm-pulley{transform-box:fill-box;transform-origin:center;animation:smspin .9s linear infinite}
  .sm-bob{animation:smbob .28s ease-in-out infinite alternate}
  .sm-leg{transform-box:fill-box;transform-origin:50% 0}
  .sm-la{animation:smleg .28s ease-in-out infinite alternate}
  .sm-lb{animation:smleg .28s ease-in-out infinite alternate-reverse}
  .sm-tail{transform-box:fill-box;transform-origin:100% 0;animation:smtail .56s ease-in-out infinite alternate}
  .sm-sweat{animation:smsweat 1.4s ease-in infinite}
  .sm-zap{animation:smzap .6s linear infinite}
  .sm-bolt{animation:smbolt 1.1s ease-in-out infinite}
  .sm-led{animation:smled 1.2s steps(2) infinite}
  .sm-rest .sm-leg,.sm-rest .sm-tail{animation:none}
  .sm-rest{animation:smbreathe 2.4s ease-in-out infinite}
  @keyframes smspin{to{transform:rotate(360deg)}}
  @keyframes smbob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
  @keyframes smleg{from{transform:rotate(-32deg)}to{transform:rotate(32deg)}}
  @keyframes smtail{from{transform:rotate(-8deg)}to{transform:rotate(10deg)}}
  @keyframes smsweat{0%{opacity:0;transform:translate(0,0)}25%{opacity:1}100%{opacity:0;transform:translate(-14px,10px)}}
  @keyframes smzap{to{stroke-dashoffset:-36}}
  @keyframes smbolt{0%,100%{opacity:.55}50%{opacity:1}}
  @keyframes smled{0%{opacity:1}100%{opacity:.25}}
  @keyframes smbreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.03,.97)}}
  @media (prefers-reduced-motion:reduce){.sm-scene *{animation:none!important}}
  `;
  window.SmallMice = { scene: SCENE, css: CSS };
  var me = document.currentScript, root = '/';
  try { root = new URL('..', me && me.src ? me.src : location.href).href; } catch (_) {}
  function fill() {
    var els = document.querySelectorAll('[data-smallmice]'); if (!els.length) return;
    if (!document.getElementById('sbc-mice-css')) { var st = document.createElement('style'); st.id = 'sbc-mice-css'; st.textContent = CSS; document.head.appendChild(st); }
    els.forEach(function (el) { if (!el.firstChild) el.innerHTML = SCENE(el.getAttribute('data-smallmice') !== 'mini'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();

  // ---- the pop-up ----
  var path = '/';
  try { path = location.pathname.replace(new URL(root).pathname, '/'); } catch (_) {}
  if (/^\/(support|sbsnlive|sbsn|remote|sbsnremote|booth|t)(\/|$)/.test(path) || /\/admin(\/|$)/.test(path)) return;
  var VIEWS = 'sbc-mice-views', UNTIL = 'sbc-mice-until';
  function get(k) { try { return Number(localStorage.getItem(k) || 0); } catch (_) { return 0; } }
  function put(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
  if (Date.now() < get(UNTIL)) return;
  var views = get(VIEWS) + 1; put(VIEWS, views);
  if (views < 3) return;
  function rest(days) { put(UNTIL, Date.now() + days * 864e5); }
  setTimeout(function () {
    if (document.hidden || !document.body || document.getElementById('sbc-mice-pop') || document.querySelector('[data-smallmice]')) return;   // the page already shows the mice (home band, Support card)
    if (document.getElementById('sbcfb-promo') || document.getElementById('sbc-sbsn-live')) return;
    if (Date.now() < get(UNTIL)) return;
    var host = document.createElement('div'); host.id = 'sbc-mice-pop';
    var sh = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    sh.innerHTML = '<style>:host{all:initial}' + CSS +
      '.p{position:fixed;left:14px;bottom:calc(16px + var(--sbc-lift,0px) + env(safe-area-inset-bottom,0px));z-index:2147482000;box-sizing:border-box;width:min(330px,calc(100vw - 24px));padding:12px 16px 14px;border-radius:16px;' +
      'background:#17213a;color:#e9edf6;border:1px solid #2b3a5c;box-shadow:0 18px 50px rgba(0,0,0,.5);font:15px/1.45 Barlow,system-ui,-apple-system,"Segoe UI",sans-serif;animation:in .4s ease-out}' +
      '@keyframes in{from{transform:translateX(-110%);opacity:0}}' +
      '.art{background:radial-gradient(ellipse at 50% 55%,rgba(250,204,21,.12),transparent 65%),#0f1626;border-radius:12px;padding:6px 10px;margin:0 0 10px}' +
      '.art svg{max-height:140px;margin:auto}' +
      'b{display:block;font:800 22px/1.1 "Barlow Condensed","Arial Narrow",sans-serif;text-transform:uppercase;margin:0 0 4px;padding-right:22px}' +
      'p{margin:0 0 12px;color:#a3aec6}' +
      '.row{display:flex;gap:6px;align-items:center}' +
      '.go{background:#facc15;color:#1a1400;font-weight:700;text-decoration:none;padding:10px 16px;border-radius:999px}.go:hover{background:#ffe066}' +
      '.no{background:none;border:0;color:#a3aec6;font:600 15px Barlow,system-ui,sans-serif;cursor:pointer;padding:10px}.no:hover{color:#e9edf6}' +
      '.x{position:absolute;top:8px;right:10px;background:rgba(15,22,38,.8);border:0;color:#a3aec6;font-size:16px;width:28px;height:28px;border-radius:50%;cursor:pointer}' +
      'a:focus-visible,button:focus-visible{outline:3px solid #facc15;outline-offset:2px}' +
      '@media (prefers-reduced-motion:reduce){.p{animation:none}}' +
      '@media (max-width:520px){.p{padding:10px 14px 12px}.art{padding:4px 8px;margin-bottom:8px}.art svg{max-height:76px}b{font-size:19px}p{font-size:14px;margin-bottom:10px}.go,.no{padding:8px 14px}}</style>' +
      '<div class="p" role="dialog" aria-labelledby="h"><button class="x" aria-label="Close">✕</button>' +
      '<div class="art">' + SCENE(false) + '</div>' +
      '<b id="h">🐭 The SmallMice are running</b>' +
      '<p>They keep the SBSN servers on. If you\'ve enjoyed the shows, a little cheese money keeps the wheel turning.</p>' +
      '<div class="row"><a class="go" href="' + root + 'support/">🧀 Chip in</a><button class="no">Not now</button></div></div>';
    function shut(days) { rest(days); host.remove(); document.documentElement.classList.remove('sb-floatcard'); }
    sh.querySelector('.x').onclick = function () { shut(30); };
    sh.querySelector('.no').onclick = function () { shut(30); };
    sh.querySelector('.go').onclick = function () { rest(90); };
    document.body.appendChild(host); document.documentElement.classList.add('sb-floatcard');   // the Prize Vault pill in the same corner steps aside
  }, 25000);
})();
