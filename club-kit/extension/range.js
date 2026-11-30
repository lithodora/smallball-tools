// SmallBall Club Kit: ⛳ The Range. Runs in SmallBall's game player pages (watch and practice).
// Topgolf-style scoring for League field and World Park (Long Range), and 🎯 Jurassic Darts (301) at Jurassic Park: every ball in play scores
// points for where it first comes down.
// The game works out the whole flight of the ball the moment it is hit (smallball.hit.path), in feet:
// x = left(-)/right(+) of home, y = distance out from home, z = height. This reads that path, finds where
// the ball first lands, and checks it against the targets below (the same ones painted on the
// "The Range" League field skin in the Skin Gallery). Read-only: it never touches the game.
// 🎮 Fun modes switch: at a park with a mode, a strip at the bottom of the game picture says which mode it is
// and turns it ON / OFF with one tap (also in the Club Kit: 🏟 Skins → "⛳ Range scoring"). Saved in this
// browser as sbx-range = "1". The × on the OFF strip hides it (sbx-range-chip = "0") until it's turned on again.
// Your own exhibition games only (and practice): in BigLeague / ProLeague games, and in other people's exhibitions
// you watch, nothing shows. The kind of game comes from
// /games/<id> (the watch=<id> in the address); skins.js asks first and leaves the answer in sessionStorage.
(() => {
  const isOn = () => { try { return localStorage.getItem("sbx-range") === "1"; } catch (_) { return false; } };
  const setOn = (v) => { try { localStorage.setItem("sbx-range", v ? "1" : "0"); if (v) localStorage.removeItem("sbx-range-chip"); } catch (_) {} };
  const chipHidden = () => { try { return localStorage.getItem("sbx-range-chip") === "0"; } catch (_) { return false; } };
  const MODES = { 2: ["⛳ The Range", "Topgolf targets at League field", "The Range (League field)"],
                  5: ["⛳ Long Range", "Topgolf targets at World Park", "Long Range (World Park)"],
                  11: ["🎯 Jurassic Darts", "darts 301 at Jurassic Park", "Jurassic Darts"] };

  // Targets per park: [points, x feet, y feet, radius feet]. The inner third of each ring is a bullseye (×2).
  const TARGETS = {
    // League field. Spots picked from where balls really come down there: grounders first bounce 0-100 ft out,
    // fly balls land around 210-250 ft. The wall is about 306 ft to center and 250 ft at the poles.
    2: [[10, 0, 90, 18], [20, -70, 170, 18], [20, 70, 170, 18], [30, -111, 218, 20], [30, 111, 218, 20],
        [40, -52, 243, 18], [40, 52, 243, 18], [50, 0, 272, 16]],
    // World Park "Long Range". A big park (300 ft poles, 330 ft wall): fly balls land 200-320 ft out,
    // many in the left corner. Home runs are rare here, so they're worth 100 (see BONUS).
    5: [[10, -140, 205, 24], [10, 140, 215, 24], [20, -70, 245, 22], [20, 70, 245, 22], [30, 0, 255, 20],
        [40, -55, 300, 20], [40, 60, 292, 20], [50, 0, 316, 14]],
  };
  // Jurassic Park: 🎯 Jurassic Darts, a giant dartboard painted on the outfield grass (the "Jurassic Darts" skin).
  // Centre and radius in feet; ring sizes are fractions of the radius, roomier than a real board so they get hit.
  // Two raptor nests in the outfield corners, where lots of Jurassic fly balls come down: 25 each.
  // It plays 301: each team starts on 301 and counts down; land exactly on 0 to win a leg, go under and it's a bust.
  const DARTS = { 11: { nests: [[-112, 198, 14], [130, 210, 14]], cx: 0, cy: 215, r: 60, bull: .10, outer: .20, t0: .45, t1: .58, d0: .85 } };
  const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]; // clockwise from centre field
  function dart(at, b) {
    const dx = at.x - b.cx, dy = at.y - b.cy, f = Math.hypot(dx, dy) / b.r;
    if (f > 1) {
      for (const [x, y, r] of b.nests || []) if (Math.hypot(at.x - x, at.y - y) <= r) return { pts: 25, label: "Raptor nest", ring: 30 };
      return null;
    }
    if (f <= b.bull) return { pts: 50, label: "BULLSEYE", ring: 50 };
    if (f <= b.outer) return { pts: 25, label: "Outer bull", ring: 40 };
    const ang = (Math.atan2(dx, dy) * 180 / Math.PI + 360 + 9) % 360, n = ORDER[Math.floor(ang / 18)];
    if (f >= b.d0) return { pts: n * 2, label: `Double ${n}`, ring: 30 };
    if (f >= b.t0 && f <= b.t1) return { pts: n * 3, label: `Treble ${n}`, ring: 50 };
    return { pts: n, label: `${n}`, ring: 20 };
  }
  const HOMER = 25, WALL = 15;
  const BONUS = { 5: { hr: 100, wall: 30 } }; // per park: { hr, wall } in place of HOMER / WALL
  const COLORS = { 10: "#facc15", 20: "#fb923c", 30: "#38bdf8", 40: "#a78bfa", 50: "#f43f5e" };
  const PARK_COLORS = { 5: { 10: "#ff5a5a", 20: "#ffd83a", 30: "#56f0a0", 40: "#5aa2ff", 50: "#d99bff" } }; // match the skin

  // Score one hit from its precomputed path. Returns {pts, label, at:{x,y,z}, t} or null.
  // The game marks FAIR when it rules a ball fair, which can be while it is still in the air, so the landing
  // spot is the first point of the flight that is on the ground (z ≈ 0), and FAIR / FOUL only decide the ruling.
  function score(hit, parkId) {
    const pts = hit && hit.path && hit.path.points;
    if (!Array.isArray(pts) || !pts.length) return null;
    const rings = TARGETS[parkId] || [], board = DARTS[parkId];
    let ruling = null, foulAt = null, land = null, wallFly = null;
    for (const p of pts) {
      const a = p && p.action, at = p && p.at;
      if (!a || !at) continue;
      if (a === "FLY_HOMERUN") return { pts: (BONUS[parkId] || {}).hr || HOMER, label: "Home run", at, t: p.t };
      if (!ruling && (a === "FOUL" || a === "FLY_FOUL" || a === "BALL_OUTSIDE")) { ruling = "foul"; foulAt = p; }
      if (!ruling && a === "FAIR") ruling = "fair";
      if (a === "WALL" && !land && !wallFly) wallFly = p;
      if (!land && (at.z || 0) <= 0.5) land = p;
      if (ruling && (land || wallFly)) break;
    }
    if (ruling === "foul") { const f = land || foulAt; return { pts: 0, label: "Foul", at: f.at, t: f.t, miss: true }; }
    if (wallFly) return { pts: (BONUS[parkId] || {}).wall || WALL, label: "Off the wall", at: wallFly.at, t: wallFly.t };
    if (!land) return null;
    const at = land.at;
    if (board) {
      const d = dart(at, board);
      return d ? Object.assign(d, { at, t: land.t }) : { pts: 0, label: "Off the board", at, t: land.t, miss: true };
    }
    for (const [v, x, y, r] of rings) {
      const d = Math.hypot(at.x - x, at.y - y);
      if (d <= r / 3) return { pts: v * 2, label: `Bullseye ${v} ×2`, at, t: land.t, ring: v };
      if (d <= r) return { pts: v, label: `${v} target`, at, t: land.t, ring: v };
    }
    return { pts: 0, label: "Missed the targets", at, t: land.t, miss: true };
  }

  // Shared with the 🏆 Fun modes leaderboard scorer (tools/fun-scorer-core.js), so both use the same rules.
  try { window.sbxFunModes = { v: 1, MODES, TARGETS, DARTS, BONUS, score }; } catch (_) {}

  let gid = null; try { gid = new URLSearchParams(location.search).get("watch"); } catch (_) {}
  // Fun modes are for your own exhibition games: someone else's exhibition you're watching counts as "exhibition-other".
  // Your clubs come from the Club Kit's list of them (sbx-own-clubs); if it doesn't know them yet, nothing shows.
  const kindOf = (j) => {
    const k = String((j && j.kind) || "?");
    if (k !== "exhibition") return k;
    let own = []; try { own = (JSON.parse(localStorage.getItem("sbx-own-clubs") || "[]") || []).map(Number); } catch (_) {}
    return own.includes(Number(j.away_team_id)) || own.includes(Number(j.home_team_id)) ? "exhibition" : "exhibition-other";
  };
  // the small live player on SmallBall's home page (training?embed=live) is someone else's game, never practice
  const embed = /[?&]embed=/.test(location.search);
  let kind = gid ? null : embed ? "embed" : "practice", asked = false;
  // The game's own park (park_id from /games/<id>). The player opens on a stand-in park and switches to the
  // game's park a moment later, so Fun modes wait for that switch before picking the park's targets.
  let gamePark = null;
  try { const gp = gid && sessionStorage.getItem("sbx-gpark-" + gid); if (gp) gamePark = Number(gp); } catch (_) {}
  function gameKind() {
    if (kind === null) { try { kind = sessionStorage.getItem("sbx-gkind2-" + gid); } catch (_) {} }
    if ((kind === null || (gid && gamePark === null)) && !asked) {
      asked = true;
      fetch("/games/" + encodeURIComponent(gid), { headers: { Accept: "application/json" } })
        .then((r) => (r.ok ? r.json() : {})).then((j) => {
          const k = kindOf(j); if (kind === null || kind === "?") kind = k;
          if (j && j.park_id != null) { gamePark = Number(j.park_id); try { sessionStorage.setItem("sbx-gpark-" + gid, String(gamePark)); } catch (_) {} }
          try { if (kind !== "?") sessionStorage.setItem("sbx-gkind2-" + gid, kind); } catch (_) {}
        })
        .catch(() => { if (kind === null) kind = "?"; });
    }
    return kind;
  }

  function start() {
    const k = gameKind();
    if (k === null) return false;                        // still asking which kind of game this is
    if (k !== "exhibition" && k !== "practice") return true; // League games, and other people's exhibitions: Fun modes stay out of the way
    const sb = window.smallball, view = window.smallballView;
    if (!sb || !view || typeof view.project !== "function") return false;
    if (!sb.park || sb.park.id == null) return false;
    if (gid && gamePark === null && tries < 60) return false;            // still finding out the game's park
    if (gid && gamePark !== null && Number(sb.park.id) !== gamePark) return false; // the player hasn't switched to it yet
    let parkId = Number(sb.park.id);
    if (!TARGETS[parkId] && !DARTS[parkId]) return true; // only parks with targets; nothing to do elsewhere

    const totals = [0, 0], swings = [0, 0], left = [301, 301], legs = [0, 0];
    let board = DARTS[parkId];
    let lastHit = null, cur = null, shown = null, shownAt = 0, flash = null;

    const ov = document.createElement("canvas");
    ov.id = "sbx-range";
    ov.style.cssText = "position:fixed;pointer-events:none;z-index:2147483000;left:0;top:0;width:0;height:0";
    document.body.appendChild(ov);
    const hud = document.createElement("div");
    hud.id = "sbx-range-hud";
    hud.style.cssText = "position:fixed;pointer-events:auto;cursor:pointer;user-select:none;z-index:2147483001;font:800 13px/1.25 system-ui,-apple-system,Segoe UI,sans-serif;color:#fff;background:rgba(6,40,20,.82);border:2px solid #22c55e;border-radius:12px;padding:4px 10px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.4);text-shadow:0 1px 2px #000";
    document.body.appendChild(hud);
    let wasOn = isOn();
    hud.addEventListener("click", (e) => {
      if (e.target.closest("a")) return; // the 🏆 leaderboard link
      e.preventDefault(); e.stopPropagation();
      if (e.target.closest("[data-x]")) { try { localStorage.setItem("sbx-range-chip", "0"); } catch (_) {} paintHud(); return; }
      setOn(!isOn()); syncOn(); paintHud();
    });
    // Turning it on starts with the next ball; turning it off clears the marks. Totals carry on for the game.
    function syncOn() {
      const on = isOn();
      if (on !== wasOn) { wasOn = on; lastHit = sb.hit; cur = null; shown = null; flash = null; }
    }
    const LB = `<a href="https://slipnsliders.github.io/smallball-tools/fun/" target="_blank" rel="noopener" title="Leaderboards for every game played here" style="margin-left:8px;text-decoration:none">🏆</a>`;
    const pill = (on) => `<span style="display:inline-block;padding:1px 7px;margin-right:6px;border-radius:999px;font-size:11px;letter-spacing:.06em;background:${on ? "#22c55e" : "#475569"};color:${on ? "#052e16" : "#e2e8f0"};text-shadow:none">${on ? "ON" : "OFF"}</span>`;

    // The game draws on the canvas whose own pixel space matches view.project (home plate sits at its middle).
    function gameCanvas() {
      const home = view.project(0, 0, 0);
      let best = null;
      for (const c of document.querySelectorAll("canvas")) {
        if (c === ov) continue;
        const r = c.getBoundingClientRect(); if (r.width < 200) continue;
        if (Math.abs(home.x - c.width / 2) < 2) return c;
        if (!best || r.width * r.height > best.getBoundingClientRect().width * best.getBoundingClientRect().height) best = c;
      }
      return best;
    }

    function paintHud() {
      const m = MODES[parkId] || ["⛳ Fun mode", "", ""];
      if (!isOn()) {
        hud.style.display = chipHidden() ? "none" : "";
        hud.style.opacity = ".9"; hud.style.borderColor = "#64748b"; hud.style.background = "rgba(15,23,42,.85)";
        hud.title = `🎮 Fun mode for this park: ${m[1]}. Tap to turn it on. Tip: pick the "${m[2]}" skin in the Club Kit's 🏟 Skins → 🖼 Gallery to see the targets.`;
        hud.innerHTML = `${pill(false)}🎮 ${m[0]} <span style="opacity:.75;font-weight:600">· ${m[1]} · tap to play</span> ${LB} <span data-x title="Hide this" style="margin-left:6px;padding:0 4px;opacity:.6">×</span>`;
        return;
      }
      hud.style.display = ""; hud.style.opacity = "1"; hud.style.borderColor = "#22c55e"; hud.style.background = "rgba(6,40,20,.82)";
      hud.title = `Tap to turn ${m[0]} off. Pick the "${m[2]}" skin in 🏟 Skins → 🖼 Gallery to see the targets.`;
      const nm = ["Away", "Home"];
      if (board) {
        const drow = (i) => `<span style="opacity:${(sb.top ? 0 : 1) === i ? 1 : .7}">${nm[i]} <b style="color:#facc15">${left[i]}</b>${legs[i] ? ` <small style="color:#86efac">${legs[i]} leg${legs[i] > 1 ? "s" : ""}</small>` : ""}</span>`;
        hud.innerHTML = `${pill(true)}<span style="letter-spacing:.08em;color:#86efac">🎯 301</span> ${drow(0)} · ${drow(1)}` +
          (flash ? ` <span style="color:${flash.miss || flash.bust ? "#cbd5e1" : "#facc15"}">· ${flash.bust ? "BUST! " : flash.miss ? "" : "−"}${flash.bust ? "" : flash.pts + " "}${flash.label}</span>` : "") + LB;
        return;
      }
      const row = (i) => `<span style="opacity:${(sb.top ? 0 : 1) === i ? 1 : .7}">${nm[i]} <b style="color:#facc15">${totals[i]}</b> <small style="opacity:.7">(${swings[i]})</small></span>`;
      hud.innerHTML = `${pill(true)}<span style="letter-spacing:.08em;color:#86efac">${DARTS[parkId] ? "🎯 DARTS" : parkId === 5 ? "⛳ LONG RANGE" : "⛳ RANGE"}</span> ${row(0)} · ${row(1)}` +
        (flash ? ` <span style="color:${flash.miss ? "#cbd5e1" : "#facc15"}">· ${flash.miss ? "" : "+"}${flash.pts} ${flash.label}</span>` : "") + LB;
    }

    function draw() {
      const c = gameCanvas();
      if (!c) return;
      const r = c.getBoundingClientRect();
      Object.assign(ov.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
      if (ov.width !== c.width || ov.height !== c.height) { ov.width = c.width; ov.height = c.height; }
      // Score strip: bottom middle of the game picture (or of the window, if the picture runs below it).
      hud.style.left = (r.left + r.width / 2 - hud.offsetWidth / 2) + "px";
      hud.style.top = (Math.min(r.bottom, window.innerHeight) - hud.offsetHeight - 10) + "px";
      const g = ov.getContext("2d");
      g.clearRect(0, 0, ov.width, ov.height);
      if (!shown) return;
      const age = (performance.now() - shownAt) / 1000;
      const p = view.project(shown.at.x, shown.at.y, 0);
      const k = ov.width / 1160; // scale marks with the canvas size
      const col = shown.miss ? "#e5e7eb" : (shown.ring ? (PARK_COLORS[parkId] || COLORS)[shown.ring] : "#facc15");
      // landing dot with a pulse ring
      g.save();
      g.globalAlpha = Math.max(0.35, 1 - age / 8);
      g.fillStyle = col; g.strokeStyle = "#000"; g.lineWidth = 2 * k;
      if (board && !shown.miss) {
        // a dart stuck in the board: barrel, then flights
        const tx = p.x + 22 * k, ty = p.y - 38 * k;
        g.strokeStyle = "#111"; g.lineWidth = 4 * k; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(tx, ty); g.stroke();
        g.strokeStyle = "#e5e7eb"; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(tx, ty); g.stroke();
        g.fillStyle = col; g.strokeStyle = "#000"; g.lineWidth = 1.2 * k;
        g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + 20 * k, ty - 4 * k); g.lineTo(tx + 8 * k, ty - 20 * k); g.closePath(); g.fill(); g.stroke();
      } else {
        g.beginPath(); g.arc(p.x, p.y, 7 * k, 0, Math.PI * 2); g.fill(); g.stroke();
      }
      if (age < 1.6) {
        g.globalAlpha = 1 - age / 1.6; g.strokeStyle = col; g.lineWidth = 3 * k;
        g.beginPath(); g.arc(p.x, p.y, (8 + age * 30) * k, 0, Math.PI * 2); g.stroke();
      }
      // "+N" floating up
      if (age < 3) {
        g.globalAlpha = age < 2.2 ? 1 : (3 - age) / 0.8;
        g.font = `900 ${Math.round(26 * k)}px system-ui, -apple-system, Segoe UI, sans-serif`;
        g.textAlign = "center"; g.lineWidth = 5 * k; g.strokeStyle = "rgba(0,0,0,.85)"; g.fillStyle = col;
        const short = shown.label.replace("Double ", "D").replace("Treble ", "T");
        const txt = shown.bust ? "BUST" : /GAME SHOT/.test(shown.label) ? "GAME SHOT!" : shown.miss ? "0" : board ? (short.length < 12 ? short : String(shown.pts)) : "+" + shown.pts, y = p.y - ((board ? 64 : 16) + age * 14) * k;
        g.strokeText(txt, p.x, y); g.fillText(txt, p.x, y);
      }
      g.restore();
    }

    function reveal(res) {
      const side = res.side;
      totals[side] += res.pts; swings[side] += 1;
      if (board && res.pts > 0) {
        if (res.pts > left[side]) { res.bust = true; res.label = `needed ${left[side]}`; }
        else if (res.pts === left[side]) { legs[side] += 1; left[side] = 301; res.label += " · GAME SHOT!"; }
        else left[side] -= res.pts;
      }
      shown = res; shownAt = performance.now(); flash = res; cur = null;
      paintHud();
    }

    function tick() {
      // if the player changes park after all (it shouldn't), follow it; parks without a mode just don't score
      const now = sb.park && Number(sb.park.id);
      if (now && now !== parkId) { parkId = now; board = DARTS[parkId]; cur = null; shown = null; flash = null; paintHud(); }
      if (!TARGETS[parkId] && !DARTS[parkId]) { hud.style.display = "none"; draw(); return; }
      syncOn();
      if (!isOn()) { draw(); return; }
      const h = sb.hit;
      if (h && h !== lastHit && h.path && h.path.points) {
        if (cur) reveal(cur); // a new hit before the last one landed (sped up / skipped): count the last one now
        lastHit = h;
        const res = score(h, parkId);
        if (res) { res.side = sb.top ? 0 : 1; res.t0 = performance.now(); cur = res; }
      }
      if (cur) {
        const b = sb.ballAt, bt = sb.ballTime;
        const landed = (typeof bt === "number" && typeof cur.t === "number" && sb.hit === lastHit && bt >= cur.t) ||
          (b && Math.hypot(b.x - cur.at.x, b.y - cur.at.y) < 4 && Math.abs((b.z || 0) - (cur.at.z || 0)) < 4) ||
          sb.hit !== lastHit || performance.now() - cur.t0 > 12000;
        if (landed) reveal(cur);
      }
      draw();
    }

    paintHud();
    window.addEventListener("storage", (e) => { if (e.key === "sbx-range" || e.key === "sbx-range-chip") { syncOn(); paintHud(); } });
    let lastState = isOn() + "" + chipHidden();
    setInterval(() => { const st = isOn() + "" + chipHidden(); if (st !== lastState) { lastState = st; syncOn(); paintHud(); } tick(); }, 60);
    return true;
  }

  // The player sets window.smallball up after the page loads; wait for it.
  let tries = 0;
  const wait = setInterval(() => {
    tries++;
    let ok = false; try { ok = start(); } catch (_) { ok = true; }
    if (ok || tries > 300) clearInterval(wait);
  }, 200);
})();
