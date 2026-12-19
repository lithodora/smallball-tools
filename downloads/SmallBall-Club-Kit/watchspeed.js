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
  if (KEEP && !HAD_AT && !EMBED && GID) {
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
  // it to the clock. Slip's call (Dec 9): this add-on is for people who need to watch faster, so a live game opened
  // with a spot in the link (&at=, e.g. ⏮ From the start) plays as a replay you can speed up (since Dec 19 a plain link
  // opens SmallBall's own live view, at the live moment; see above). Only this browser's copy of the game's details is changed
  // (live_until), nothing is sent and the game itself is untouched. It starts from the first pitch, or from the
  // spot in the link (&at=), and can run past the live point.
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
      if (!HAD_AT) return res;   // 🔴 no spot in the link: SmallBall's own live view, at the live moment
      if (!g || !g.live_until || g.kind === "exhibition") return res;   // exhibitions are never locked: they open at the live point and can be sped up as they are
      const now = Date.parse(g.now || new Date().toISOString());
      if (!(Date.parse(g.live_until) > now)) return res;
      g.live_until = null;
      return new Response(JSON.stringify(g), { status: res.status, statusText: res.statusText, headers: res.headers });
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
      const row = four.parentElement; if (!row) continue;
      let b = row.querySelector(":scope > .sbws-live");
      if (!liveAt || !HAD_AT) { if (b) b.remove(); continue; }   // only on a replay: the live view is already live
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
      if (!g.live_until || !(Date.parse(g.live_until) > now + 15000) || !g.finished_at) liveAt = null;
      else { const pre = Number.isFinite(Number(g.pregame_ms)) ? Number(g.pregame_ms) : 60000; liveAt = { clk: Math.max(0, Math.round((now - Date.parse(g.finished_at) - pre) * 1.6)), t: Date.now() }; }
    } catch (_) {}
    paintLive();
    clearTimeout(liveTimer); if (liveAt) liveTimer = setTimeout(liveCheck, 30000);
  };
  window.addEventListener("load", () => setTimeout(liveCheck, 1500));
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
      if (AUTO && HAD_AT && liveAt && e && e.mode === "watch" && Date.now() - T0 > 10000) {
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
        if (b.getAttribute("aria-pressed") !== "true" && !b.dataset.sbwsFwd) {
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
  window.addEventListener("load", () => { scan(); setTimeout(() => mo.disconnect(), 15000); });
  scan();
})();
