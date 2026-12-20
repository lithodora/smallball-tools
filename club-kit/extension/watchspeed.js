// SmallBall Club Kit: ⏩ Watch faster (computer). 3×, 5× and 8× in SmallBall's game-player speed buttons, live games
// too (Slip's call, Dec 9: players asked for it; reverses the Dec 1 "part of the nostalgia" call). Same code as the
// separate SmallBall Watch Speed add-on (watch-speed/), which this replaces; with both installed nothing doubles up
// (each skips a speed button that is already there, and the live switch only acts once).
// Runs in the page (MAIN world) at document_start on /training pages, only on the game player (?watch=<id>), never
// in the trainer. Off in a tab that is on the air with 📺 On Air (private kit), so the broadcast stays live.
// ⚙ switch "wspeed" (the kit mirrors it to localStorage sbx-wspd; "0" turns it off).
//
// SmallBall's player has speed rows of [data-speed] buttons (1× 2× 4×): a hidden one in the scoreboard (#speeds) and
// the one you see under the field (#stage-ctl → #sc-speed, beside S M L XL). When it starts, it wires the
// [data-speed] buttons it finds, and the speed is only a multiplier on its playback clock (each step stays 16 ms, so
// nothing is skipped and the game plays out exactly the same). This adds 3×, 5× and 8× to every speed row while the
// page is still loading, so SmallBall wires them itself. A button SmallBall didn't wire (a row it built later) passes
// its click on to a twin, and the pressed look is kept in step across rows. The kit's wings copy the visible row.
// Nothing is sent anywhere and no game or player is touched.
(() => {
  try {
    if (localStorage.getItem("sbx-wspd") === "0") return;
    if (sessionStorage.getItem("sbx-onair-tab") === "1") { const oa = JSON.parse(localStorage.getItem("sbx-onair-v1") || "null"); if (oa && oa.on) return; }
  } catch (_) {}
  if (!/[?&]watch=\d+/.test(location.search)) return;   // never the trainer, only the game player
  const GID = (location.search.match(/[?&]watch=(\d+)/) || [])[1];
  // 📱 Phones and iPads (Slip, Dec 19: "most folks with no time are on the go"): the phone/iPad userscripts carry this
  // file too, but they start after the page has loaded (document-idle), after SmallBall wired its speed buttons. LATE =
  // that case: the kit plays 3×, 5× and 8× itself on replays as well (like live games), and 📍 resume is skipped.
  const LATE = document.readyState !== "loading";
  // 🔴 Live games open at the live moment (Slip, Dec 19: "anytime someone clicks on a game that is live, they are taken
  // to the live moment. from anywhere anytime"). SmallBall's own player already opens a live game where it is now when
  // the link has no spot in it (&at=); it only started from the first pitch here because this add-on turned every live
  // game into a replay. Now a link with no &at= is left as SmallBall's own live view, and only a link with a spot in it
  // (⏮ From the start, the Community Channel, a clip, 📍 your spot) opens as a replay you can speed up.
  // 🔴 Auto catch up to live (⚙ switch "wlive", localStorage sbx-wlive; "0" = off): a replay of a live game that runs
  // past the live point (you watched faster) hops into the live view by itself, so it never shows what hasn't aired.
  // 📍 Keep my spot (⚙ switch "wspot", localStorage sbx-wspot-on; "0" = off): a game you watch behind live (or a replay)
  // keeps its spot when the tab is closed. Opening it again picks up where it would be if it had kept playing at 1×
  // (a finished game: where you left it), and once that reaches the live point it is the live view again.
  // Spots live in localStorage sbx-wspot {gameId: {clk, t, lu, fin, pre}} for 6 hours, 20 games at most.
  const Q0 = new URLSearchParams(location.search);
  let HAD_AT = Number(Q0.get("at")) > 0;
  const EMBED = Q0.has("embed") || Q0.has("stream");
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const AUTO = lsGet("sbx-wlive") !== "0", KEEP = lsGet("sbx-wspot-on") !== "0", SPOT_MS = 6 * 3600e3;
  const spots = () => { try { const o = JSON.parse(lsGet("sbx-wspot") || "{}"); return o && typeof o === "object" ? o : {}; } catch (_) { return {}; } };
  const spotSet = (v) => {
    try {
      const o = spots(), now = Date.now();
      if (!v && !o[GID]) return;
      for (const k of Object.keys(o)) if (!(o[k] && now - o[k].t < SPOT_MS)) delete o[k];
      if (v) o[GID] = v; else delete o[GID];
      for (const k of Object.keys(o).sort((a, b) => o[b].t - o[a].t).slice(20)) delete o[k];
      localStorage.setItem("sbx-wspot", JSON.stringify(o));
    } catch (_) {}
  };
  let RESUMED = false;
  if (KEEP && !LATE && !HAD_AT && !EMBED && GID) {
    const sp = spots()[GID], now = Date.now();
    if (sp && now - sp.t < SPOT_MS && sp.clk > 20000) {
      let at = sp.clk;
      if (sp.lu && sp.t < sp.lu) {   // it was live when you left: it kept playing at 1× while the tab was closed
        at = sp.clk + (Math.min(now, sp.lu) - sp.t) * 1.6;
        const lp = sp.fin ? (now - sp.fin - (sp.pre || 60000)) * 1.6 : Infinity;
        if (now < sp.lu && at >= lp - 8000) at = 0;   // caught up by now: the live view
      }
      if (at > 20000) {
        try { history.replaceState(history.state, "", location.pathname + location.search + "&at=" + Math.round(at) + location.hash); HAD_AT = true; RESUMED = true; } catch (_) {}
      } else spotSet(null);
    }
  }
  let META = null;   // this game's live window, in this device's time: { lu, fin, pre }
  const metaSet = (g) => {
    if (!g || String(g.game_id) !== String(GID)) return;
    const sk = Date.now() - (Date.parse(g.now || "") || Date.now());
    META = { lu: g.live_until ? Date.parse(g.live_until) + sk : 0, fin: g.finished_at ? Date.parse(g.finished_at) + sk : 0, pre: Number.isFinite(Number(g.pregame_ms)) ? Number(g.pregame_ms) : 60000 };
  };
  const SPEEDS = [[3, 2], [5, 4], [8, 5]];             // [new speed, goes after this one]
  // Live games: SmallBall locks a game that is still in its live window to 1× and hides every speed button
  // (its own 1× 2× 4× too). The whole game is already played on SmallBall's server by then; the player just paces
  // it to the clock. Until Dec 19 this add-on blanked the game's live_until so a live game could be sped up, but then
  // SmallBall (and the kit, the channel, SBSN) treated every such game as a REPLAY. Slip (Dec 19): bring the speeds back
  // "without it causing each game to think it's a replay". Now the game details are left alone (it stays LIVE, with
  // SmallBall's live badge and crowd) and the kit plays the speed itself: see "Live speeds" further down.
  const LIVE_GAME = /\/games\/\d+\/?(?:[?#].*)?$/;
  const realFetch = window.fetch;
  window.fetch = async function (input, init) {
    const res = await realFetch.apply(this, arguments);
    try {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      const method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (method !== "GET" || !LIVE_GAME.test(new URL(url, location.href).pathname) || !res.ok) return res;
      const g = await res.clone().json();
      try { metaSet(g); } catch (_) {}
      return res;   // 📺 left as it is (Dec 19): a live game stays LIVE, see "Live speeds" below
    } catch (_) { return res; }
  };
  // ⏩ Live (Slip, Dec 9: "Can we have a jump to live on the kit as well?"). On a replay of a live game, a ⏩ Live button
  // after the speed buttons reopens it in SmallBall's own live view (no &at=), where the live game is now (Dec 19; it
  // used to reopen as a replay at the live point). The live point = (SmallBall's now − finished_at − pregame) × 1.6 game
  // ms per real ms. Shown only while the game's live window is open (checked every 30 s with the page's own, untouched
  // fetch). The kit's wings copy it. In the live view, ⏮ From the start opens it as a replay you can speed up.
  const goLive = () => { spotSet(null); location.assign("/training?watch=" + GID); };
  let liveAt = null;   // { clk: game ms of the live point, t: when it was read }
  const liveNow = () => liveAt && Math.round(liveAt.clk + (Date.now() - liveAt.t) * 1.6);
  const paintLive = () => {
    for (const four of document.querySelectorAll('#sc-speed [data-speed="4"], #stage-ctl [data-speed="4"]')) {
      let row = four.parentElement; if (!row) continue;
      // The visible row's ⏩ Live sits in its own group at the left of the bar, so it never shifts 3×–8× when it comes
      // and goes (Slip, Dec 19: keep 8× in one place so five quick taps land).
      if (row.id === "sc-speed" && row.parentElement && row.parentElement.id === "stage-ctl") {
        let g = row.parentElement.querySelector(":scope > .sbws-lvg");
        if (!g && liveAt && HAD_AT) { g = document.createElement("div"); g.className = "sc-grp sbws-lvg"; row.parentElement.prepend(g); }
        if (!g) continue;
        row = g;
      }
      let b = row.querySelector(":scope > .sbws-live");
      if (!liveAt || !HAD_AT) { if (b) b.remove(); if (row.classList.contains("sbws-lvg")) row.remove(); continue; }   // only on a replay: the live view is already live
      if (!b) {
        b = document.createElement("button"); b.type = "button"; b.className = "sbws-live"; b.textContent = "⏩ Live";
        b.title = "Club Kit: jump to where the live game is now";
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); goLive(); });
        row.appendChild(b);
      }
    }
    // ⏮ From the start (live view) and 📍 Your spot (just picked up where you left off), in their own group on
    // SmallBall's own control bar under the field (never over the players)
    const ctl = document.getElementById("stage-ctl"); if (!ctl) return;
    let grp = ctl.querySelector(":scope > .sbws-grp");
    const fresh = RESUMED && Date.now() - T0 < 20000;
    const want = (liveAt && !HAD_AT && !EMBED) ? "start" : fresh ? "spot" + (liveAt ? "L" : "") : "";
    if (!want) { if (grp) grp.remove(); return; }
    if (grp && grp.dataset.k === want) return;
    if (!grp) { grp = document.createElement("div"); grp.className = "sc-grp sbws-grp"; ctl.prepend(grp); }
    grp.dataset.k = want;
    const btn = (txt, title, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.title = title; b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(); }); return b; };
    const start = () => { spotSet(null); location.assign("/training?watch=" + GID + "&at=1"); };
    grp.textContent = "";
    if (want === "start") grp.append(btn("⏮ From the start", "Club Kit: watch this live game from the first pitch, as a replay you can speed up", start));
    else {
      const n = document.createElement("span"); n.className = "sbws-note"; n.textContent = "📍 Your spot"; n.title = "Club Kit: picked up where you left off"; grp.append(n);
      grp.append(btn("⏮ Start over", "Club Kit: watch from the first pitch", start));
      if (liveAt) grp.append(btn("🔴 Live", "Club Kit: jump to where the live game is now", goLive));
    }
    if (!document.getElementById("sbws-css")) { const st = document.createElement("style"); st.id = "sbws-css"; st.textContent = "#stage-ctl .sbws-grp .sbws-note{color:#fff;font:600 10px/1 var(--f-body,sans-serif);padding:5px 4px 5px 8px;white-space:nowrap;align-self:center}#stage-ctl .sbws-grp button{white-space:nowrap}"; (document.head || document.documentElement).appendChild(st); }
  };
  const T0 = Date.now();
  let liveTimer = 0;
  const liveCheck = async () => {
    try {
      const g = await (await realFetch("/games/" + GID, { credentials: "same-origin", cache: "no-store" })).json();
      const now = Date.parse(g.now || "") || Date.now();
      try { metaSet(g); } catch (_) {}
      if (!g.live_until || !(Date.parse(g.live_until) > now + 15000) || !g.finished_at) liveAt = null;
      else { const pre = Number.isFinite(Number(g.pregame_ms)) ? Number(g.pregame_ms) : 60000; liveAt = { clk: Math.max(0, Math.round((now - Date.parse(g.finished_at) - pre) * 1.6)), t: Date.now() }; }
    } catch (_) {}
    paintLive();
    clearTimeout(liveTimer); if (liveAt) liveTimer = setTimeout(liveCheck, 30000);
  };
  if (LATE) setTimeout(liveCheck, 300); else window.addEventListener("load", () => setTimeout(liveCheck, 1500));
  if (RESUMED) setTimeout(paintLive, 21000);   // 📍 Your spot tucks away after 20 s
  // Every 2 s: 🔴 auto catch up, and 📍 keep this game's spot (written every 6 s, and when the tab is hidden or closed)
  let ticks = 0;
  const spotNow = (force) => {
    const e = window.smallball; if (!e || e.mode !== "watch" || EMBED || !META) return;
    const clk = Number(e.clock) || 0, now = Date.now();
    if (e.gameOver) { spotSet(null); return; }
    if (!HAD_AT && META.lu > now) { spotSet(null); return; }   // the live view: you're at the live moment
    if (KEEP && clk > 20000 && (force || ticks % 3 === 0)) spotSet({ clk: Math.round(clk), t: now, lu: META.lu, fin: META.fin, pre: META.pre });
  };
  setInterval(() => {
    ticks++;
    try {
      const e = window.smallball;
      if (AUTO && HAD_AT && liveAt && !grown() && !(document.body && document.body.dataset.live === "1") && e && e.mode === "watch" && Date.now() - T0 > 10000) {
        const lv = liveNow(); if (lv != null && (Number(e.clock) || 0) > lv + 8000) { goLive(); return; }   // ran past the live point
      }
      spotNow(false);
    } catch (_) {}
  }, 2000);
  const flush = () => { try { spotNow(true); } catch (_) {} };
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
  const sync = (v) => {
    for (const b of document.querySelectorAll("[data-speed]")) b.setAttribute("aria-pressed", b.dataset.speed === v ? "true" : "false");
  };
  const add = (row) => {
    for (const [v, after] of SPEEDS) {
      if (row.querySelector(':scope > [data-speed="' + v + '"]')) continue;
      const b = document.createElement("button");
      b.type = "button"; b.dataset.speed = String(v); b.setAttribute("aria-pressed", "false");
      b.textContent = v + "×"; b.className = "sbws-spd"; b.title = "Club Kit: " + v + "×";
      b.addEventListener("click", () => setTimeout(() => {
        // SmallBall marks the button it handled as pressed. If it didn't handle this one (a row it built later),
        // pass the click on to a twin in another row; then keep every row's pressed look the same.
        if (!LATE && !LV() && b.getAttribute("aria-pressed") !== "true" && !b.dataset.sbwsFwd) {
          const twin = [...document.querySelectorAll('[data-speed="' + v + '"]')].find((x) => x !== b && !x.dataset.sbwsFwd);
          if (twin) { b.dataset.sbwsFwd = "1"; twin.click(); setTimeout(() => { delete b.dataset.sbwsFwd; }, 50); }
        }
        setTimeout(() => sync(String(v)), 0);
      }, 0));
      const a = row.querySelector(':scope > [data-speed="' + after + '"]');
      if (a) a.after(b); else row.appendChild(b);
    }
  };
  // Every row that has a 4× gets the new speeds: the hidden #speeds and the visible #sc-speed beside S M L XL.
  const scan = () => {
    for (const four of document.querySelectorAll('[data-speed="4"]')) if (four.parentElement) add(four.parentElement);
  };
  // Clicking any speed (SmallBall's own too) keeps the pressed look the same in every row.
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-speed]");
    if (b) setTimeout(() => sync(b.dataset.speed), 0);
  }, true);
  // Scan right away on each change, so the buttons are in place while the page is still loading, before
  // SmallBall's own scripts (lower down the page) run and wire them.
  const mo = new MutationObserver(scan);
  mo.observe(document, { childList: true, subtree: true });   // at document_start there may be no <html> yet

  // ⏩ Live speeds (Slip, Dec 19: "bringing back speed options for watching games without it causing each game to think
  // it's a replay. Folks miss the speed."). A live game keeps SmallBall's live view (LIVE badge, live crowd, body
  // data-live="1", so the kit, the Community Channel and SBSN all still see a live game). SmallBall ignores its speed
  // buttons in that view, so the kit plays the speed itself: each frame it reads how far SmallBall's own 1× clock moved
  // and plays the game's own steps (window.smallball.step(16), the same 16 ms steps SmallBall's 2× and 4× use) that
  // many times more. Nothing is skipped and the game plays out exactly the same. Behind live (⏮ From the start,
  // 📍 your spot, a Community Channel link) it speeds you up until you reach the live moment, then drops to 1× and stays
  // live. It never runs past the live point, unless Grown-Up Time is on (below).
  const LV = () => !!(document.body && document.body.dataset.live === "1");
  const STEP = 16;
  let KS = 1, lastClk = -1, carry = 0, BUSY = false, OWN = false;   // OWN: the kit plays a 3×/5×/8× on a replay (phones)
  const say = (txt, ms) => {
    const ctl = document.getElementById("stage-ctl"); if (!ctl) return;
    let n = ctl.querySelector(":scope > .sbws-say");
    if (!n) { n = document.createElement("div"); n.className = "sbws-say"; ctl.append(n); }   // floats above the bar: never moves a button (Slip: "the 8x button was liking to move around")
    n.textContent = txt; clearTimeout(n._t); n._t = setTimeout(() => n.remove(), ms || 4000);
  };
  const setKS = (v, own) => {
    KS = v; carry = 0; OWN = !!own && v > 1;
    for (const b of document.querySelectorAll("#stage-ctl .sbws-gu [data-sbwsh]")) b.setAttribute("aria-pressed", String(Number(b.dataset.sbwsh) === v));
    if (v <= 8) setTimeout(() => sync(String(v)), 0); else setTimeout(() => sync(""), 0);
  };
  // Clicking a speed button on a live game: the kit's speed (SmallBall's own click handler does nothing there).
  // On a replay SmallBall handles its speeds itself, and the kit's own stepping stops.
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-speed]"); if (!b) return;
    const v = Number(b.dataset.speed) || 1;
    if (!LV()) {
      if (LATE && b.classList.contains("sbws-spd") && v > 1) {   // 📱 a button SmallBall never wired: SmallBall to 1×, the kit plays the rest
        const one = [...document.querySelectorAll('[data-speed="1"]')].find((x) => x.offsetWidth) || document.querySelector('[data-speed="1"]');
        if (one && one !== b) one.click();
        setKS(v, true); return;
      }
      if (KS > 1) setKS(1); return;
    }
    const sm = window.smallball, lv = liveNow();
    if (v > 1 && !grown() && (lv == null || (Number(sm && sm.clock) || 0) >= lv - 4000)) { setKS(1); say("🔴 You're at the live moment"); return; }
    setKS(v);
  }, true);
  // SmallBall hides the speed row on a live game; show it again (wspeed on).
  const lvCss = () => {   // added once the page has a <head> (at document_start it may not)
    if (document.getElementById("sbws-lv-css") || !document.head) return;
    const st = document.createElement("style"); st.id = "sbws-lv-css";
    st.textContent = 'body[data-mode="watch"][data-live="1"] #sc-speed{display:flex!important}' +
      "#stage-ctl .sbws-say{position:absolute;right:0;bottom:calc(100% + 6px);z-index:3;color:#fff;font:600 10px/1.3 var(--f-body,sans-serif);padding:5px 9px;width:max-content;max-width:min(330px,92vw);background:rgba(200,16,46,.9);border-radius:12px;pointer-events:none}" +
      "#stage-ctl button.sbws-spd[data-speed=\"8\"]{font-size:12px;font-weight:700;min-width:36px;padding:6px 11px}" +
      "@media (max-width:820px){#stage-ctl:has(.sbws-gu){left:6px;right:6px;flex-wrap:wrap;justify-content:flex-end;row-gap:4px}#stage-ctl:has(.sbws-gu) button{min-width:30px;padding:7px 8px}}" +
      "#stage-ctl .sbws-gu{align-items:center}#stage-ctl .sbws-gu .sbws-gl{color:#ffd166;font:600 10px/1 var(--f-body,sans-serif);padding:5px 4px 5px 8px;white-space:nowrap}#stage-ctl .sbws-gu button{white-space:nowrap}";
    document.head.appendChild(st);
  };
  const frame = () => {
    requestAnimationFrame(frame);
    try {
      lvCss();
      const sm = window.smallball;
      if (!sm || sm.mode !== "watch") { lastClk = -1; return; }
      const clk = Number(sm.clock) || 0;
      if (KS <= 1 || BUSY || sm.gameOver || typeof sm.step !== "function") { lastClk = clk; return; }
      if (!LV() && !grown() && !OWN) { setKS(1); lastClk = clk; return; }
      const d = lastClk < 0 ? 0 : clk - lastClk;   // how far SmallBall's own clock moved since last frame (0 = paused)
      if (d > 0 && d < 1000) {
        let cap = Infinity;
        if (!grown() && LV()) { const lv = liveNow(); cap = lv == null ? clk : lv - 3000; }
        carry += d * (KS - 1);
        let n = Math.min(Math.floor(carry / STEP), 3000); carry -= n * STEP;
        while (n-- > 0 && !sm.gameOver && (Number(sm.clock) || 0) < cap) sm.step(STEP);
        if (cap !== Infinity && (Number(sm.clock) || 0) >= cap) { setKS(1); say("🔴 Caught up: you're at the live moment", 5000); }
      }
      lastClk = Number(sm.clock) || 0;
    } catch (_) {}
  };
  requestAnimationFrame(frame);

  // 🌙 Grown-Up Time (Slip, Dec 19: "a somewhat hidden parent/adult time view that would offer hyper speed, inning by
  // inning speed and an option that will immediately spoil games in a nice presentable way. Toggling it should list those
  // club kitters on a flagged betting list and then also give them a warning to not use this to bet dingers or Big Dog
  // Dugan will suffocate you with corn dogs"). Hidden: press 8× five times fast (or Alt/Option + click 8×) on the game
  // player. It asks first, with the warning. On: a 🌙 group on SmallBall's control bar under the field: 16× 32× 64×,
  // ⏭ Half (to the end of this half-inning), ⏭ Inning, 🏁 Spoil it (plays to the final at once and shows a box score
  // card), ✕ (off). It can run past the live point. localStorage sbx-grown {on, at}; the kit (kit.js grownSync) sends
  // each on/off to the bot's /grownup list (owner name + club IDs) for Slip's Bookie page (smallball.club/bookie/).
  const GKEY = "sbx-grown", HYPER = [16, 32, 64];
  function grown() { try { const o = JSON.parse(lsGet(GKEY) || "null"); return !!(o && o.on); } catch (_) { return false; } }
  const grownSet = (on) => { try { localStorage.setItem(GKEY, JSON.stringify({ on: !!on, at: Date.now() })); } catch (_) {} };
  const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  const half = (sm) => (sm.inning - 1) * 2 + (sm.top ? 0 : 1);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const tn = (sm, i) => { try { return sm.teamName(i); } catch (_) { return i ? "Home" : "Away"; } };
  // Play the game's own steps until done() says stop, in small slices so the page never freezes.
  const runTo = (done, after) => {
    const sm = window.smallball; if (!sm || BUSY || typeof sm.step !== "function") return;
    BUSY = true; setKS(1); let guard = 0;
    const slice = () => {
      const t = performance.now();
      try { while (!sm.gameOver && !done(sm) && performance.now() - t < 25 && guard < 600000) { sm.step(STEP); guard++; } } catch (_) { guard = 1e9; }
      if (!sm.gameOver && !done(sm) && guard < 600000) { setTimeout(slice, 0); return; }
      BUSY = false; lastClk = Number(sm.clock) || 0; try { after && after(sm); } catch (_) {}
    };
    slice();
  };
  const modal = (html) => {
    const old = document.getElementById("sbws-modal"); if (old) old.remove();
    const ov = document.createElement("div"); ov.id = "sbws-modal";
    ov.innerHTML = '<style>#sbws-modal{position:fixed;inset:0;z-index:2147483600;background:rgba(5,10,25,.72);display:flex;align-items:center;justify-content:center;font:500 14px/1.45 system-ui,sans-serif}' +
      "#sbws-modal .sbws-box{box-sizing:border-box;max-height:calc(100% - 24px);overflow:auto;background:#0e1b33;color:#f4ebd9;border:2px solid #ffd166;border-radius:16px;padding:18px 20px;max-width:440px;width:calc(100% - 32px);box-shadow:0 18px 50px rgba(0,0,0,.6)}" +
      "#sbws-modal h3{margin:0 0 8px;font:700 21px/1.15 system-ui,sans-serif;color:#ffd166}#sbws-modal p{margin:0 0 9px}#sbws-modal .sbws-dog{background:#3a1a08;border:1px solid #f59e0b;border-radius:10px;padding:9px 11px;color:#ffe2b0}" +
      "#sbws-modal .sbws-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#sbws-modal button{font:600 14px system-ui,sans-serif;border-radius:999px;padding:8px 15px;cursor:pointer;border:1px solid #2a3d66;background:transparent;color:#f4ebd9}" +
      "#sbws-modal button.sbws-go{background:#ffd166;color:#1b1300;border-color:#ffd166}#sbws-modal table{border-collapse:collapse;width:100%;margin:6px 0 10px;font:600 13px/1.2 ui-monospace,Menlo,monospace}" +
      "#sbws-modal th,#sbws-modal td{padding:4px 5px;text-align:center;border-bottom:1px solid #2a3d66}#sbws-modal td.sbws-tm{text-align:left;font-family:system-ui,sans-serif;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      "#sbws-modal td.sbws-r{color:#ffd166;font-size:15px}#sbws-modal tr.sbws-w td.sbws-tm{color:#4ade80}#sbws-modal .sbws-tag{font:700 11px/1 system-ui,sans-serif;letter-spacing:.08em;color:#9fb0d0}</style>" +
      '<div class="sbws-box" role="dialog" aria-modal="true">' + html + "</div>";
    ov.addEventListener("click", (e) => { if (e.target === ov || (e.target.closest && e.target.closest("[data-sbws-x]"))) ov.remove(); });
    document.body.appendChild(ov);
    // 📱 a zoomed or wide phone page: fit the dark backdrop to what's on screen, so the box is never off to the side
    const vv = window.visualViewport;
    if (vv && (Math.abs(vv.width - innerWidth) > 2 || Math.abs(vv.height - innerHeight) > 2 || vv.offsetLeft || vv.offsetTop)) Object.assign(ov.style, { inset: "auto", left: vv.offsetLeft + "px", top: vv.offsetTop + "px", width: vv.width + "px", height: vv.height + "px" });
    return ov;
  };
  const ask = () => {
    const ov = modal('<div class="sbws-tag">CLUB KIT · HIDDEN</div><h3>🌙 Grown-Up Time</h3>' +
      "<p>For when the kids are in bed: <b>16× 32× 64×</b> hyper speed, <b>⏭ inning by inning</b>, and <b>🏁 Spoil it</b>, the final score and box line right now. It runs <b>ahead of the live game</b>.</p>" +
      "<p>⚑ Turning it on puts you on the Bookie's <b>flagged betting list</b> (your owner name and club IDs go to Slip).</p>" +
      '<p class="sbws-dog">🌭 <b>Do not use this to bet Dingers.</b> If you do, Big Dog Dugan will suffocate you with corn dogs. Hot dogs\u2019 biggest rival. He\u2019d never desecrate a hawt dog.</p>' +
      '<div class="sbws-btns"><button type="button" class="sbws-go" data-sbws-on>🌽 I promise. Turn it on</button><button type="button" data-sbws-x>Never mind</button></div>');
    ov.querySelector("[data-sbws-on]").addEventListener("click", () => { grownSet(true); ov.remove(); paintGU(); say("🌙 Grown-Up Time on · you're on the flagged list", 5000); });
  };
  const spoilCard = (sm) => {
    const L = sm.lineScore || [[], []], n = Math.max(9, (L[0] || []).length, (L[1] || []).length), R = sm.score || [0, 0];
    const H = [0, 1].map((i) => { try { return sm.hitsFor(i); } catch (_) { return null; } });
    const win = R[0] === R[1] ? -1 : R[0] > R[1] ? 0 : 1;
    let tb = "<tr><th></th>" + Array.from({ length: n }, (_, i) => "<th>" + (i + 1) + "</th>").join("") + "<th>R</th>" + (H[0] != null ? "<th>H</th>" : "") + "</tr>";
    for (const i of [0, 1]) tb += '<tr class="' + (win === i ? "sbws-w" : "") + '"><td class="sbws-tm">' + esc(tn(sm, i)) + "</td>" + Array.from({ length: n }, (_, k) => "<td>" + ((L[i] || [])[k] != null ? L[i][k] : i === 1 && win === 1 && k >= (L[1] || []).length ? "x" : "") + "</td>").join("") + '<td class="sbws-r">' + esc(R[i]) + "</td>" + (H[i] != null ? "<td>" + esc(H[i]) + "</td>" : "") + "</tr>";
    const xi = n > 9 ? " in " + n + " innings" : "";
    const head = win < 0 ? "All square" + xi : esc(tn(sm, win)) + " win " + esc(Math.max(R[0], R[1])) + "–" + esc(Math.min(R[0], R[1])) + xi;
    const ov = modal('<div class="sbws-tag">🏁 FINAL · SPOILED EARLY · 🌙 GROWN-UP TIME</div><h3>' + head + "</h3><table>" + tb + "</table>" +
      (liveAt ? '<p style="font-size:12.5px;color:#9fb0d0">The live game hasn\u2019t got here yet. Keep it out of chat.</p>' : "") +
      '<div class="sbws-btns"><button type="button" class="sbws-go" data-sbws-x>👀 Show me the field</button>' + (liveAt ? '<button type="button" data-sbws-live>🔴 Back to live</button>' : "") + '<button type="button" data-sbws-start>⏮ Start over</button></div>');
    const lb = ov.querySelector("[data-sbws-live]"); if (lb) lb.addEventListener("click", goLive);
    ov.querySelector("[data-sbws-start]").addEventListener("click", () => { spotSet(null); location.assign("/training?watch=" + GID + "&at=1"); });
  };
  const halfName = (sm, h) => (h % 2 ? "Bottom " : "Top ") + ord(Math.floor(h / 2) + 1);
  const jump = (to) => {
    const sm = window.smallball; if (!sm || sm.mode !== "watch" || sm.gameOver) return;
    const h0 = half(sm), target = to === "inn" ? (Math.floor(h0 / 2) + 1) * 2 : h0 + 1;
    runTo((g) => half(g) >= target, (g) => { if (g.gameOver) spoilCard(g); else say("⏭ " + halfName(g, half(g)) + " · " + tn(g, 0) + " " + (g.score || [])[0] + ", " + tn(g, 1) + " " + (g.score || [])[1], 6000); });
  };
  const paintGU = () => {
    const ctl = document.getElementById("stage-ctl"); if (!ctl) return;
    let grp = ctl.querySelector(":scope > .sbws-gu");
    if (!grown()) { if (grp) grp.remove(); if (KS > 8) setKS(1); return; }
    if (grp) return;
    grp = document.createElement("div"); grp.className = "sc-grp sbws-gu"; grp.title = "🌙 Grown-Up Time (Club Kit). No Dinger bets, or Big Dog Dugan brings the corn dogs.";
    const lab = document.createElement("span"); lab.className = "sbws-gl"; lab.textContent = "🌙"; grp.append(lab);
    const btn = (txt, title, fn, h) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.title = title; if (h) { b.dataset.sbwsh = String(h); b.setAttribute("aria-pressed", "false"); } b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(); }); grp.append(b); };
    for (const h of HYPER) btn(h + "×", "Grown-Up Time: " + h + "× (runs past live)", () => {
      if (KS === h) { setKS(1); return; }
      if (!LV()) { const one = [...document.querySelectorAll('#stage-ctl [data-speed="1"], #speeds [data-speed="1"]')][0]; if (one) one.click(); }   // SmallBall back to 1×, the kit plays the rest
      setKS(h);
    }, h);
    btn("⏭ Half", "Grown-Up Time: skip to the end of this half-inning", () => jump("half"));
    btn("⏭ Inning", "Grown-Up Time: skip to the end of this inning", () => jump("inn"));
    btn("🏁 Spoil it", "Grown-Up Time: the final score, right now", () => runTo(() => false, spoilCard));
    btn("✕", "Turn Grown-Up Time off", () => { grownSet(false); setKS(1); paintGU(); say("🌙 Grown-Up Time off"); });
    ctl.prepend(grp);
  };
  // The hidden way in (Slip, Dec 19: "press 8x 5 times to add a permanent grown up time speed dial"): 8× five times
  // within 4 s, or Alt/Option + click on 8×. It stays on (this browser) until ✕. The first 8× press (at most once a day)
  // gives a quiet nudge: "Running low on time? Many responsibilities? Press 8× five times…".
  let eights = [];
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest('[data-speed="8"]'); if (!b || !e.isTrusted || grown()) return;
    const now = Date.now(); eights = eights.filter((t) => now - t < 4000).concat(now);
    if (e.altKey || eights.length >= 5) { eights = []; ask(); return; }
    if (eights.length === 1 && !(now - (Number(lsGet("sbx-grown-nudge")) || 0) < 20 * 3600e3)) {
      try { localStorage.setItem("sbx-grown-nudge", String(now)); } catch (_) {}
      setTimeout(() => say("⏳ Running low on time? Many responsibilities? Press 8× five times for 🌙 Grown-Up Time: a permanent speed dial with faster options.", 9000), 50);
    }
  }, true);
  setInterval(() => { try { paintGU(); } catch (_) {} }, 1500);
  if (LATE) setTimeout(() => { scan(); mo.disconnect(); }, 15000);
  else window.addEventListener("load", () => { scan(); setTimeout(() => mo.disconnect(), 15000); });
  scan();
})();
