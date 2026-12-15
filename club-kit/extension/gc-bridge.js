// 🎛 Game Center helper (Dec 13, Slip: "Game Center … for when you come into a game midway through so that you could get
// caught up quickly … key moments, highlights, stats"). Runs in the page itself on a game page (/training?watch=…).
// SmallBall plays every game in its own engine (window.smallball). Opening a game in the middle, it runs the engine from
// the first pitch up to "now" in one go, writing each play-by-play line as it goes; this helper writes those lines down
// too, with the game's own clock, score, outs and bases at that moment, plus SmallBall's own highlights (diving stops,
// leaping catches, double plays…). The Club Kit's Game Center (the 📺 View wings) asks for the list and builds the key
// moments, the win chance and the stats from it.
// ▶ Watching a moment uses SmallBall's own replay scrubber (#rv-scrub, the same control as its ⏮ inning buttons): the
// engine rewinds to that spot in the page itself, with no reload, and "Back to live" scrubs forward again.
// Read-only: nothing is sent anywhere, and the game itself is never changed.
(() => {
  if (window.__sbxGcBridge) return; window.__sbxGcBridge = 1;
  if (!/[?&]watch=\d/.test(location.search)) return;
  let E = null, seekAt = 0, gen = 1;
  const lines = [], keys = new Set(), gems = new Map();
  const flights = [], flKeys = new Set(); let flPend = null, flSeq = 0, flLastSet = 0, flBulk = 0;   // 📏 ball flight (below)
  const pitches = [], ptKeys = new Set(); let ptSeq = 0, ptLast = 0;   // ⚾ every pitch (below)
  const rec = (e, t) => {
    try {
      const s = String(t || ""); if (!s || /^\*\s*FIRST/i.test(s) || e.mode !== "watch") return;
      const ck = Math.round(e.clock || 0), k = ck + "|" + s; if (keys.has(k)) return;   // a rewind plays the same lines again
      if (lines.length && ck < lines[lines.length - 1].ck) return;   // only new ground (the list stays in game order)
      keys.add(k);
      lines.push({ ck, h: typeof e.halfLabel === "function" ? e.halfLabel() : "", t: s, sc: Array.isArray(e.score) ? e.score.slice(0, 2) : null,
        inn: e.inning, top: !!e.top, o: e.bso ? e.bso.out : null, b: Array.isArray(e.bases) ? e.bases.map(Boolean) : null });
      if (lines.length > 4000) { const x = lines.splice(0, lines.length - 4000); for (const l of x) keys.delete(l.ck + "|" + l.t); }
    } catch (_) {}
  };
  const hook = (e) => {
    if (!e || typeof e !== "object") return; E = e;
    if (e.__sbxGc) return;
    try { Object.defineProperty(e, "__sbxGc", { value: 1 }); } catch (_) { return; }
    flHook(e); ptHook(e);
    const note = e.note, reset = e.reset;
    if (typeof note === "function") e.note = function (t) { rec(this, t); return note.apply(this, arguments); };
    // a new game (the page's first load, or the stock park before it) starts the list again; a rewind keeps it
    if (typeof reset === "function") e.reset = function () { if (Date.now() - seekAt > 4000 && (this.clock || 0) < 20000) { lines.length = 0; keys.clear(); gems.clear(); flights.length = 0; flKeys.clear(); flPend = null; pitches.length = 0; ptKeys.clear(); gen++; } return reset.apply(this, arguments); };
    // the iPad edition starts after SmallBall has already played up to now: take the lines it still keeps
    try { if (!lines.length && Array.isArray(e.log)) for (const l of e.log.slice().reverse()) if (l && l.text && !/^\*\s*FIRST/i.test(l.text)) { lines.push({ ck: -1, h: l.half || "", t: String(l.text), sc: null }); } } catch (_) {}
  };
  try {
    const d = Object.getOwnPropertyDescriptor(window, "smallball");
    if (d && d.set) { const set0 = d.set; Object.defineProperty(window, "smallball", { configurable: true, get: d.get, set(v) { set0.call(this, v); hook(v); } }); if (d.get) hook(d.get.call(window)); }
    else { let cur = window.smallball; if (cur) hook(cur); Object.defineProperty(window, "smallball", { configurable: true, get: () => cur, set: (v) => { cur = v; hook(v); } }); }
  } catch (_) {}
  // 📏 Ball flight (Slip, Dec 15: "Can we add how far home runs go in games? Any other details?"). SmallBall works out each
  // batted ball's whole flight the moment it's hit (smallball.hit: start.sp.v in feet per ms, path.points [{at:{x,y,z} feet,
  // t ms, action}]; x = left(-)/right(+) of home, y = out from home, z = height). A homer's path stops where it clears the
  // wall (FLY_HOMERUN), so where it would have come down is carried on from there with the same gravity (like MLB's
  // projected distance). Distance, height and angle are the game's own feet and degrees. SmallBall plays a ball's flight
  // much faster than real life (gravity about 220 ft/s², not 32), so speed and hang time are put in real-life terms:
  // hang time by that time scale, and exit speed with one fixed factor (×0.4) so its hardest hits read like MLB's (~105 mph).
  // Each flight goes in the Game Center list (sbx-gc-data .fl), and once the ball comes down it is posted as
  // <html data-sbx-flight> and the sbx-gc-flight event, for the kit's pop-up over the player and the SBSN Channel.
  const FL_MPH = 0.4, G_REAL = 32.17;
  const flDir = (sp, d) => { const a = Math.abs(sp), L = sp < 0;
    if (d < 150) return a < 8 ? "up the middle" : a < 28 ? (L ? "short" : "second") : L ? "third" : "first";
    return a < 12 ? "center" : a < 30 ? (L ? "left-center" : "right-center") : L ? "left" : "right"; };
  function flMeasure(v, e) {
    const P = ((v && v.path && v.path.points) || []).filter((p) => p && p.at && isFinite(p.at.x)); if (P.length < 2) return null;
    const s = (v.start && v.start.sp && v.start.sp.v) || { x: (P[1].at.x - P[0].at.x) / (P[1].t - P[0].t), y: (P[1].at.y - P[0].at.y) / (P[1].t - P[0].t), z: (P[1].at.z - P[0].at.z) / (P[1].t - P[0].t) };
    const hs = Math.hypot(s.x, s.y), la = Math.atan2(s.z, hs) * 180 / Math.PI, spray = Math.atan2(s.x, s.y) * 180 / Math.PI;
    // gravity from the first three evenly spaced points, in feet per ms²
    let g = -0.00022; if (P.length > 3) { const a = P[1], b = P[2], c = P[3], dt = b.t - a.t; if (dt > 0 && Math.abs(c.t - b.t - dt) < 1) { const gg = ((c.at.z - b.at.z) - (b.at.z - a.at.z)) / (dt * dt); if (gg < -0.00005 && gg > -0.001) g = gg; } }
    let foul = false, hr = false, land = null, wall = null, ruled = false, peak = 0;
    for (let i = 0; i < P.length; i++) { const p = P[i], a = p.action; peak = Math.max(peak, p.at.z || 0);
      if (a === "FLY_HOMERUN") { hr = true; land = p; break; }
      if (!ruled && (a === "FOUL" || a === "FLY_FOUL" || a === "BALL_OUTSIDE")) { foul = true; ruled = true; }
      if (!ruled && a === "FAIR") ruled = true;
      if (a === "WALL" && !land && !wall && (p.at.z || 0) > 0.5) wall = p;
      if (!land && i > 0 && (p.at.z || 0) <= 0.5) { land = p; if (ruled || !foul) break; } }
    let at = land ? land.at : wall ? wall.at : P[P.length - 1].at, t = land ? land.t : wall ? wall.t : P[P.length - 1].t, proj = false;
    if (hr && P.length > 2) {   // carry it on past the wall to where it would land
      const c = land, b = P[P.indexOf(c) - 1], dt = c.t - b.t;
      if (dt > 0) { const vx = (c.at.x - b.at.x) / dt, vy = (c.at.y - b.at.y) / dt, vz = (c.at.z - b.at.z) / dt + g * dt / 2;
        const T = (-vz - Math.sqrt(vz * vz - 2 * g * c.at.z)) / g;
        if (T > 0 && isFinite(T)) { at = { x: c.at.x + vx * T, y: c.at.y + vy * T, z: 0 }; t = c.t + T; proj = true; if (vz > 0) peak = Math.max(peak, c.at.z + vz * vz / (-2 * g)); } }
    }
    const ft = Math.round(Math.hypot(at.x, at.y)), kind = hr ? "hr" : wall && !land ? "wall" : la < 10 ? "gb" : la < 30 ? "ld" : la < 55 || ft >= 180 ? "fb" : "pu";
    const scale = Math.sqrt((-g * 1e6) / G_REAL);
    return { ck: Math.round(e.clock || 0), n: String((e.batter && e.batter.name) || ""), side: e.top ? 0 : 1, h: typeof e.halfLabel === "function" ? e.halfLabel() : "",
      hr, foul, kind, ft, proj, mph: Math.round(Math.hypot(s.x, s.y, s.z) * 1000 * FL_MPH), la: Math.round(la), spray: Math.round(spray), dir: flDir(spray, ft),
      peak: Math.round(peak), hang: Math.round(t / 1000 * scale * 10) / 10, tl: Math.round(t), park: (e.park && e.park.id) || 0 };
  }
  function flPost(F) {
    F.seq = ++flSeq; F.at = Date.now();
    try { document.documentElement.dataset.sbxFlight = JSON.stringify(F); } catch (_) {}
    try { document.dispatchEvent(new CustomEvent("sbx-gc-flight", { detail: JSON.stringify(F) })); } catch (_) {}
  }
  function flHook(e) {
    try {
      let cur = e.hit;
      Object.defineProperty(e, "hit", { configurable: true, enumerable: true, get: () => cur, set(v) {
        cur = v;
        try {
          if (!v || e.mode !== "watch") return;
          const now = Date.now(); flBulk = now - flLastSet < 600 ? now : flBulk; flLastSet = now;   // fast-forward (catch-up, a jump) plays many hits at once
          const F = flMeasure(v, e); if (!F) return;
          const k = F.ck + "|" + F.n + "|" + F.ft; if (!flKeys.has(k)) { flKeys.add(k); flights.push(F); if (flights.length > 600) flights.shift(); }
          if (flPend && flPend.v !== v && !flPend.bulk && now - flPend.t0 >= 600) flPost(flPend.F);
          flPend = { v, F, t0: now, bulk: now - flBulk < 1500 };
        } catch (_) {}
      } });
    } catch (_) {}
  }
  // post each ball when it comes down (or when the next pitch starts), not when it's hit: no spoilers
  setInterval(() => {
    try {
      const P = flPend; if (!P || !E || Date.now() - P.t0 < 650) return;
      const bt = typeof E.ballTime === "number" ? E.ballTime : -1, gone = E.hit !== P.v;
      if (gone || bt >= Math.min(P.F.tl, P.v.path && P.v.path.totalTime || P.F.tl) - 30 || Date.now() - P.t0 > 12000) { flPend = null; if (!P.bulk && Date.now() - P.t0 < 15000) flPost(P.F); }
    } catch (_) {}
  }, 150);
  // ⚾ Pitch line (Slip, Dec 15: "Pitcher: speed + pitch line"). Each pitch, at the moment SmallBall's own radar shows
  // its speed (the engine sets smallball.radar = {mph, shown} at release): SmallBall's mph, the kind of pitch
  // (pitch.will.type: SmallBall's POWER 1 / SPARE 0 / SHORT 2 effort levels), and where it crosses the plate
  // (pitch.at {x, z} in feet; SmallBall's zone is |x| ≤ 0.95 ft, 2.45–3.9 ft high). Batter's side from batter.leftHanded.
  const PT_ZX = 17 / 24 + 2.9 / 12, PT_ZLO = 2.45, PT_ZHI = 3.9;
  function ptMeasure(e, mph) {
    const p = e.pitch, w = (p && p.will) || {}, at = p && p.at; if (!at || !isFinite(at.x)) return null;
    const lefty = !!(e.batter && e.batter.leftHanded), inside = lefty ? at.x > 0 : at.x < 0, ax = Math.abs(at.x);
    const zone = ax <= PT_ZX && at.z >= PT_ZLO && at.z <= PT_ZHI;
    const ht = at.z > PT_ZHI ? "high" : at.z < PT_ZLO ? "low" : "", side = ax <= 0.32 ? "" : ax <= PT_ZX ? (inside ? "inside corner" : "outside corner") : inside ? "inside" : "away";
    const where = zone ? (!side ? "down the middle" : "on the " + side) : ht && side ? (ht === "high" ? "up and " + (inside ? "in" : "away") : "low and " + (inside ? "in" : "away")) : ht ? (ht === "high" ? "up high" : at.z < 1.2 ? "in the dirt" : "low") : side === "inside" ? "inside" : "outside";
    return { ck: Math.round(e.clock || 0), p: String((e.pitcher && e.pitcher.name) || ""), side: e.fieldingTeam ? 1 : 0, b: String((e.batter && e.batter.name) || ""),
      mph: Math.round(+mph || 0), type: w.type == null ? -1 : w.type, x: Math.round(at.x * 100) / 100, z: Math.round(at.z * 100) / 100, zone, where, bounced: !!p.bounced };
  }
  function ptHook(e) {
    try {
      let cur = e.radar;
      Object.defineProperty(e, "radar", { configurable: true, enumerable: true, get: () => cur, set(v) {
        cur = v;
        try {
          if (!v || !v.shown || e.mode !== "watch") return;
          const P = ptMeasure(e, v.mph); if (!P) return;
          const k = P.ck + "|" + P.p; if (!ptKeys.has(k)) { ptKeys.add(k); pitches.push(P); if (pitches.length > 900) pitches.shift(); }
          const now = Date.now(), bulk = now - ptLast < 400; ptLast = now;
          if (bulk) return;   // fast-forward or a jump: no live line
          P.seq = ++ptSeq; P.at = now;
          document.documentElement.dataset.sbxPitch = JSON.stringify(P);
          document.dispatchEvent(new CustomEvent("sbx-gc-pitch", { detail: JSON.stringify(P) }));
        } catch (_) {}
      } });
    } catch (_) {}
  }
  const gemRead = () => {
    try {
      const all = E && E.events && typeof E.events.all === "function" ? E.events.all() : [];
      for (const x of all) { const k = Math.round(x.at || 0) + "|" + x.kind + "|" + (x.who || ""); if (!gems.has(k)) gems.set(k, { k: x.kind, t: x.text, who: x.who || "", team: x.team, ck: Math.round(x.at || 0), h: x.half || "", tier: x.tier || "" }); }
    } catch (_) {}
  };
  document.addEventListener("sbx-gc-get", (ev) => {
    if (!E) try { hook(window.smallball); } catch (_) {}
    let from = 0; try { const q = JSON.parse(ev.detail || "{}"); from = q.gen === gen ? Math.max(0, +q.from || 0) : 0; } catch (_) {}
    gemRead();
    const e = E || {};
    let out;
    try {
      out = { gen, from: from > lines.length ? 0 : from, n: lines.length, lines: lines.slice(from > lines.length ? 0 : from), gems: [...gems.values()], fl: flights.slice(-300), pt: pitches.slice(-600),
        clock: Math.round(e.clock || 0), sc: Array.isArray(e.score) ? e.score.slice(0, 2) : null, inn: e.inning || 0, top: !!e.top, outs: e.bso ? e.bso.out : 0,
        bases: Array.isArray(e.bases) ? e.bases.map(Boolean) : null, over: !!e.gameOver, mode: e.mode || "", hooked: !!(E && E.__sbxGc), seekable: !!document.getElementById("rv-scrub") };
    } catch (_) { out = { from: 0, n: 0, lines: [], gems: [], clock: 0 }; }
    document.dispatchEvent(new CustomEvent("sbx-gc-data", { detail: JSON.stringify(out) }));
  });
  // ▶ jump to a spot in the game (game clock), through SmallBall's own scrubber
  document.addEventListener("sbx-gc-seek", (ev) => {
    let clk = 0; try { clk = Math.max(0, Math.round(+(JSON.parse(ev.detail || "{}").clk) || 0)); } catch (_) { return; }
    const N = document.getElementById("rv-scrub"); if (!N) return;
    seekAt = Date.now();
    if (+N.max < clk + 10) N.max = String(clk + 10);
    N.value = String(clk); N.dispatchEvent(new Event("change", { bubbles: true }));
  });
})();
