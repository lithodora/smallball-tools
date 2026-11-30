// SmallBall Club Kit: ⛳ The Range. Runs in SmallBall's game player pages (watch and practice).
// Topgolf-style scoring for League field, and 🎯 Jurassic Darts at Jurassic Park: every ball in play scores
// points for where it first comes down.
// The game works out the whole flight of the ball the moment it is hit (smallball.hit.path), in feet:
// x = left(-)/right(+) of home, y = distance out from home, z = height. This reads that path, finds where
// the ball first lands, and checks it against the targets below (the same ones painted on the
// "The Range" League field skin in the Skin Gallery). Read-only: it never touches the game.
// Turn it on in the Club Kit: 🏟 Skins → "⛳ Range scoring". Saved in this browser as sbx-range = "1".
(() => {
  try { if (localStorage.getItem("sbx-range") !== "1") return; } catch (_) { return; }

  // Targets per park: [points, x feet, y feet, radius feet]. The inner third of each ring is a bullseye (×2).
  const TARGETS = {
    // League field. Spots picked from where balls really come down there: grounders first bounce 0-100 ft out,
    // fly balls land around 210-250 ft. The wall is about 306 ft to center and 250 ft at the poles.
    2: [[10, 0, 90, 18], [20, -70, 170, 18], [20, 70, 170, 18], [30, -111, 218, 20], [30, 111, 218, 20],
        [40, -52, 243, 18], [40, 52, 243, 18], [50, 0, 272, 16]],
  };
  // Jurassic Park: 🎯 Jurassic Darts, a giant dartboard painted on the outfield grass (the "Jurassic Darts" skin).
  // Centre and radius in feet; ring sizes are fractions of the radius, roomier than a real board so they get hit.
  const DARTS = { 11: { cx: 0, cy: 215, r: 60, bull: .10, outer: .20, t0: .45, t1: .58, d0: .85 } };
  const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]; // clockwise from centre field
  function dart(at, b) {
    const dx = at.x - b.cx, dy = at.y - b.cy, f = Math.hypot(dx, dy) / b.r;
    if (f > 1) return null;
    if (f <= b.bull) return { pts: 50, label: "BULLSEYE", ring: 50 };
    if (f <= b.outer) return { pts: 25, label: "Outer bull", ring: 40 };
    const ang = (Math.atan2(dx, dy) * 180 / Math.PI + 360 + 9) % 360, n = ORDER[Math.floor(ang / 18)];
    if (f >= b.d0) return { pts: n * 2, label: `Double ${n}`, ring: 30 };
    if (f >= b.t0 && f <= b.t1) return { pts: n * 3, label: `Treble ${n}`, ring: 50 };
    return { pts: n, label: `${n}`, ring: 20 };
  }
  const HOMER = 25, WALL = 15;
  const COLORS = { 10: "#facc15", 20: "#fb923c", 30: "#38bdf8", 40: "#a78bfa", 50: "#f43f5e" };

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
      if (a === "FLY_HOMERUN") return { pts: HOMER, label: "Home run", at, t: p.t };
      if (!ruling && (a === "FOUL" || a === "FLY_FOUL" || a === "BALL_OUTSIDE")) { ruling = "foul"; foulAt = p; }
      if (!ruling && a === "FAIR") ruling = "fair";
      if (a === "WALL" && !land && !wallFly) wallFly = p;
      if (!land && (at.z || 0) <= 0.5) land = p;
      if (ruling && (land || wallFly)) break;
    }
    if (ruling === "foul") { const f = land || foulAt; return { pts: 0, label: "Foul", at: f.at, t: f.t, miss: true }; }
    if (wallFly) return { pts: WALL, label: "Off the wall", at: wallFly.at, t: wallFly.t };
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

  function start() {
    const sb = window.smallball, view = window.smallballView;
    if (!sb || !view || typeof view.project !== "function") return false;
    if (!sb.park || sb.park.id == null) return false;
    const parkId = sb.park.id;
    if (!TARGETS[parkId] && !DARTS[parkId]) return true; // only parks with targets; nothing to do elsewhere

    const totals = [0, 0], swings = [0, 0];
    let lastHit = null, cur = null, shown = null, shownAt = 0, flash = null;

    const ov = document.createElement("canvas");
    ov.id = "sbx-range";
    ov.style.cssText = "position:fixed;pointer-events:none;z-index:2147483000;left:0;top:0;width:0;height:0";
    document.body.appendChild(ov);
    const hud = document.createElement("div");
    hud.id = "sbx-range-hud";
    hud.style.cssText = "position:fixed;pointer-events:none;z-index:2147483001;font:800 13px/1.25 system-ui,-apple-system,Segoe UI,sans-serif;color:#fff;background:rgba(6,40,20,.82);border:2px solid #22c55e;border-radius:12px;padding:4px 10px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.4);text-shadow:0 1px 2px #000";
    document.body.appendChild(hud);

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
      const nm = ["Away", "Home"];
      const row = (i) => `<span style="opacity:${(sb.top ? 0 : 1) === i ? 1 : .7}">${nm[i]} <b style="color:#facc15">${totals[i]}</b> <small style="opacity:.7">(${swings[i]})</small></span>`;
      hud.innerHTML = `<span style="letter-spacing:.08em;color:#86efac">${DARTS[parkId] ? "🎯 DARTS" : "⛳ RANGE"}</span> ${row(0)} · ${row(1)}` +
        (flash ? ` <span style="color:${flash.miss ? "#cbd5e1" : "#facc15"}">· ${flash.miss ? "" : "+"}${flash.pts} ${flash.label}</span>` : "");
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
      const col = shown.miss ? "#e5e7eb" : (shown.ring ? COLORS[shown.ring] : "#facc15");
      // landing dot with a pulse ring
      g.save();
      g.globalAlpha = Math.max(0.35, 1 - age / 8);
      g.fillStyle = col; g.strokeStyle = "#000"; g.lineWidth = 2 * k;
      g.beginPath(); g.arc(p.x, p.y, 7 * k, 0, Math.PI * 2); g.fill(); g.stroke();
      if (age < 1.6) {
        g.globalAlpha = 1 - age / 1.6; g.strokeStyle = col; g.lineWidth = 3 * k;
        g.beginPath(); g.arc(p.x, p.y, (8 + age * 30) * k, 0, Math.PI * 2); g.stroke();
      }
      // "+N" floating up
      if (age < 3) {
        g.globalAlpha = age < 2.2 ? 1 : (3 - age) / 0.8;
        g.font = `900 ${Math.round(26 * k)}px system-ui, -apple-system, Segoe UI, sans-serif`;
        g.textAlign = "center"; g.lineWidth = 5 * k; g.strokeStyle = "rgba(0,0,0,.85)"; g.fillStyle = col;
        const txt = shown.miss ? "0" : "+" + shown.pts, y = p.y - (16 + age * 14) * k;
        g.strokeText(txt, p.x, y); g.fillText(txt, p.x, y);
      }
      g.restore();
    }

    function reveal(res) {
      const side = res.side;
      totals[side] += res.pts; swings[side] += 1;
      shown = res; shownAt = performance.now(); flash = res; cur = null;
      paintHud();
    }

    function tick() {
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
    setInterval(tick, 60);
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
