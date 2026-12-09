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
  const SPEEDS = [[3, 2], [5, 4], [8, 5]];             // [new speed, goes after this one]
  // Live games: SmallBall locks a game that is still in its live window to 1× and hides every speed button
  // (its own 1× 2× 4× too). The whole game is already played on SmallBall's server by then; the player just paces
  // it to the clock. Slip's call (Dec 9): this add-on is for people who need to watch faster, so with it installed
  // a live game opens as a replay you can speed up. Only this browser's copy of the game's details is changed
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
      if (!g || !g.live_until || g.kind === "exhibition") return res;   // exhibitions are never locked: they open at the live point and can be sped up as they are
      const now = Date.parse(g.now || new Date().toISOString());
      if (!(Date.parse(g.live_until) > now)) return res;
      g.live_until = null;
      return new Response(JSON.stringify(g), { status: res.status, statusText: res.statusText, headers: res.headers });
    } catch (_) { return res; }
  };
  // ⏩ Live (Slip, Dec 9: "Can we have a jump to live on the kit as well?"). Since a live game opens here as a replay,
  // a ⏩ Live button after the speed buttons reopens it at the point the live game is at now, with SmallBall's own
  // "&at=" (the game clock to start from), the same way 📺 On Air catches up. The live point = (SmallBall's now −
  // finished_at − pregame) × 1.6 game ms per real ms, plus a few seconds for the page to load. Shown only while the
  // game's live window is open (checked every 30 s with the page's own, untouched fetch). The kit's wings copy it.
  const GID = (location.search.match(/[?&]watch=(\d+)/) || [])[1];
  let liveAt = null;   // { clk: game ms of the live point, t: when it was read }
  const liveNow = () => liveAt && Math.round(liveAt.clk + (Date.now() - liveAt.t) * 1.6);
  const paintLive = () => {
    for (const four of document.querySelectorAll('#sc-speed [data-speed="4"], #stage-ctl [data-speed="4"]')) {
      const row = four.parentElement; if (!row) continue;
      let b = row.querySelector(":scope > .sbws-live");
      if (!liveAt) { if (b) b.remove(); continue; }
      if (!b) {
        b = document.createElement("button"); b.type = "button"; b.className = "sbws-live"; b.textContent = "⏩ Live";
        b.title = "Club Kit: jump to where the live game is now";
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); const c = liveNow(); if (c != null) location.assign("/training?watch=" + GID + "&at=" + (c + 4000)); });
        row.appendChild(b);
      }
    }
  };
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
