/* SmallBall Skin Builder engine: draws a stadium skin for any park from a recipe.
   SkinBuilder.render(recipe) -> <canvas> at the park's exact paint size.
   Park shapes come from SB_PARKS (read off the Skin Maker stencils); palettes from SB_PALETTES (sampled from the Gallery). */
(function (root) {
  "use strict";
  const SS = 2; // supersample

  // ---------- small helpers ----------
  function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  const hex = (c) => Array.isArray(c) ? c : [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const css = (c, a) => { c = hex(c); return a == null ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; };
  const mix = (a, b, t) => { a = hex(a); b = hex(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const shade = (c, k) => hex(c).map((v) => Math.max(0, Math.min(255, v * k)));
  function vivid(c, amt) { c = hex(c); const m = (c[0] + c[1] + c[2]) / 3; return c.map((v) => Math.max(0, Math.min(255, m + (v - m) * amt))); }
  function canvas(w, h) {
    if (typeof OffscreenCanvas !== "undefined" && !root.document) return new OffscreenCanvas(w, h);
    const c = root.document.createElement("canvas"); c.width = w; c.height = h; return c;
  }
  function poly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }
  function fitText(ctx, text, maxW, maxH, font) {
    let size = maxH;
    while (size > 4) { ctx.font = `${size}px ${font}`; if (ctx.measureText(text).width <= maxW) break; size -= 0.5; }
    return size;
  }
  const FONT_BOLD = "'Anton','Impact','Arial Black',sans-serif";

  // ---------- park geometry in usable form ----------
  function parkInfo(P) {
    const W = P.w, H = P.h;
    const wx = P.wall.map((w) => w[0]), wb = P.wall.map((w) => w[1]), wt = P.wall.map((w) => w[2]);
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; if (x >= xs[xs.length - 1]) return ys[ys.length - 1]; let i = 1; while (xs[i] < x) i++; const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + (ys[i] - ys[i - 1]) * t; };
    const base = (x) => interp(x, wx, wb), top = (x) => interp(x, wx, wt);
    // horizon: the top of the wall between the poles, carried flat out to the edges
    const horizon = (x) => top(Math.max(wx[0], Math.min(wx[wx.length - 1], x)));
    const U = [P.b1[0] - P.home[0], P.b1[1] - P.home[1]], V = [P.b3[0] - P.home[0], P.b3[1] - P.home[1]];
    const uv = (u, v) => [P.home[0] + U[0] * u + V[0] * v, P.home[1] + U[1] * u + V[1] * v];
    const fair = [P.home, P.lf].concat(P.wall.map((w) => [w[0], w[1]])).concat([P.rf]);
    return { W, H, base, top, horizon, wx, U, V, uv, fair, foul: P.foul, P };
  }

  // ---------- layers ----------
  function drawSky(ctx, G, R, rnd) {
    const { W, H } = G, pal = R.pal;
    const sky = R.sky;
    const g = ctx.createLinearGradient(0, 0, 0, H * 0.6);
    const stops = {
      day: [[0, "#4f8fd8"], [1, "#cfe8fb"]], sunset: [[0, "#3b3f8f"], [0.55, "#e0789a"], [1, "#ffc37a"]],
      night: [[0, "#070b1f"], [1, "#2a2d5a"]], space: [[0, "#03040c"], [1, "#0d1230"]], dusk: [[0, "#1d2a5c"], [1, "#e88f6a"]],
    }[sky] || [[0, "#4f8fd8"], [1, "#cfe8fb"]];
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (sky === "night" || sky === "space") {
      for (let i = 0; i < (sky === "space" ? 700 : 350); i++) {
        const x = rnd() * W, y = rnd() * H * 0.6, r = rnd() * 1.1 + 0.3;
        ctx.fillStyle = `rgba(255,255,255,${0.5 + rnd() * 0.5})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
    }
    if (sky === "space") {   // a planet in a top corner
      const right = rnd() < 0.5, ex = right ? W - 70 : 70, ey = 60, er = 52;
      const pg = ctx.createRadialGradient(ex - 18, ey - 18, 6, ex, ey, er);
      pg.addColorStop(0, css(vivid(pal.primary, 1.4))); pg.addColorStop(1, css(shade(pal.primary, 0.35)));
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 7); ctx.fill();
      ctx.strokeStyle = css(pal.light, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(ex, ey, er * 1.6, er * 0.35, -0.3, 0, 7); ctx.stroke();
    }
    if (sky === "day" || sky === "sunset" || sky === "dusk") {
      for (let i = 0; i < 6; i++) {
        const cx = rnd() * W, cy = 20 + rnd() * 90, s = 20 + rnd() * 30;
        ctx.fillStyle = sky === "day" ? "rgba(255,255,255,0.9)" : "rgba(255,220,200,0.75)";
        for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(cx + (k - 2) * s * 0.5, cy + (k % 2) * -s * 0.15, s * 0.55, s * 0.28, 0, 0, 7); ctx.fill(); }
      }
    }
    if (sky === "sunset" || sky === "dusk") {
      const sg = ctx.createRadialGradient(W * 0.15, H * 0.32, 4, W * 0.15, H * 0.32, 160);
      sg.addColorStop(0, "rgba(255,240,180,0.95)"); sg.addColorStop(0.15, "rgba(255,200,120,0.6)"); sg.addColorStop(1, "rgba(255,160,90,0)");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    }
  }

  function drawBackdrop(ctx, G, R, rnd) {
    const { W, H } = G, pal = R.pal, night = R.sky === "night" || R.sky === "space";
    const hz = (x) => G.horizon(x) + 2;
    const kind = R.backdrop;
    if (kind === "none") return;
    ctx.save();
    if (kind === "mountains") {
      [[0.55, shade("#6a7fa8", night ? 0.4 : 1), 90], [0.35, shade("#4d6a5a", night ? 0.35 : 1), 50]].forEach(([amp, col, hgt]) => {
        ctx.beginPath(); ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 6) {
          const y = hz(x) - hgt * (0.5 + 0.5 * Math.sin(x * 0.013 + amp * 9) * Math.cos(x * 0.031 + amp)) - rnd() * 4;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = css(col); ctx.fill();
      });
      if (!night) { ctx.fillStyle = "rgba(255,255,255,0.85)"; for (let x = 40; x < W; x += 140 + rnd() * 80) { const y = hz(x) - 80; ctx.beginPath(); ctx.moveTo(x - 14, y + 16); ctx.lineTo(x, y); ctx.lineTo(x + 14, y + 16); ctx.fill(); } }
    } else if (kind === "city") {
      let x = 0;
      while (x < W) {
        const bw = 18 + rnd() * 34, bh = 30 + rnd() * 90, y = hz(x + bw / 2) - bh;
        const col = night ? shade(mix(pal.dark, "#1a2040", 0.6), 1) : mix(pal.light, "#8aa0b8", 0.6);
        ctx.fillStyle = css(shade(col, 0.85 + rnd() * 0.3)); ctx.fillRect(x, y, bw, bh + 40);
        for (let wy = y + 5; wy < y + bh; wy += 7) for (let wx = x + 3; wx < x + bw - 3; wx += 6) {
          if (rnd() < (night ? 0.45 : 0.25)) { ctx.fillStyle = night ? "rgba(255,220,130,0.9)" : "rgba(220,235,250,0.8)"; ctx.fillRect(wx, wy, 3, 4); }
        }
        x += bw + rnd() * 3;
      }
    } else if (kind === "ocean") {
      ctx.fillStyle = night ? "#0c1e3a" : "#2f79b8";
      ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 8) ctx.lineTo(x, hz(x) - 40); ctx.lineTo(W, H); ctx.fill();
      ctx.strokeStyle = night ? "rgba(180,200,255,0.25)" : "rgba(255,255,255,0.5)"; ctx.lineWidth = 1;
      for (let i = 0; i < 120; i++) { const x = rnd() * W, y = hz(x) - 38 + rnd() * 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6 + rnd() * 10, y); ctx.stroke(); }
      for (let i = 0; i < 3; i++) { // sailboats
        const x = 60 + rnd() * (W - 120), y = hz(x) - 30 - rnd() * 8;
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 14); ctx.lineTo(x + 9, y); ctx.fill();
        ctx.fillStyle = css(pal.primary); ctx.fillRect(x - 6, y, 14, 3);
      }
    } else if (kind === "trees") {
      for (let x = -10; x < W + 20; x += 9 + rnd() * 9) {
        const y = hz(x) - 8, r = 12 + rnd() * 16;
        ctx.fillStyle = css(shade(night ? "#16301e" : "#2f6a34", 0.8 + rnd() * 0.4)); ctx.beginPath(); ctx.arc(x, y - r * 0.6, r, 0, 7); ctx.fill();
      }
    } else if (kind === "hills") {
      [["#7fb55a", 70, 0.009], ["#5f9a46", 40, 0.017]].forEach(([c, h, f]) => {
        ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, hz(x) - h * (0.6 + 0.4 * Math.sin(x * f + h))); ctx.lineTo(W, H);
        ctx.fillStyle = css(night ? shade(c, 0.35) : c); ctx.fill();
      });
    } else if (kind === "desert") {
      ctx.fillStyle = night ? "#3a2b2a" : "#d9a066";
      ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, hz(x) - 26 - 14 * Math.sin(x * 0.02)); ctx.lineTo(W, H); ctx.fill();
      for (let i = 0; i < 6; i++) { // cacti
        const x = rnd() * W, y = hz(x) - 24; ctx.fillStyle = night ? "#1d3524" : "#3e7a45";
        ctx.fillRect(x - 2, y - 22, 5, 24); ctx.fillRect(x - 9, y - 14, 4, 9); ctx.fillRect(x - 9, y - 14, 9, 3); ctx.fillRect(x + 5, y - 18, 4, 9); ctx.fillRect(x + 1, y - 11, 8, 3);
      }
    }
    ctx.restore();
  }

  function drawStands(ctx, G, R, rnd) {
    const { W, H, P } = G, pal = R.pal;
    if (R.stands === "none") return;
    // stands: everything under the horizon, outside the playing field (the field gets drawn over it later)
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 4) ctx.lineTo(x, G.horizon(x) + 1); ctx.lineTo(W, H); ctx.closePath(); ctx.clip();
    const seat = R.stands === "lawn" ? "#5f9a46" : css(shade(pal.dark, 1.6));
    ctx.fillStyle = seat; ctx.fillRect(0, 0, W, H);
    if (R.stands === "lawn") { ctx.restore(); return; }
    const shirt = [pal.primary, pal.secondary, pal.accent, pal.light, "#d84a4a", "#3a6fd8", "#f2c94c", "#ffffff", "#2b2b2b"];
    const skin = ["#f1c9a5", "#d9a07a", "#a86a48", "#6e4630", "#f6d8bd"];
    const hat = R.hats;
    [["L", P.lf], ["R", P.rf]].forEach(([side, pole]) => {
      const dx = pole[0] - P.home[0], dy = pole[1] - P.home[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      let nx = uy, ny = -ux; if ((side === "L" && nx > 0) || (side === "R" && nx < 0)) { nx = -nx; ny = -ny; }
      ctx.save();
      ctx.beginPath(); if (side === "L") ctx.rect(0, 0, P.home[0], H); else ctx.rect(P.home[0], 0, W - P.home[0], H); ctx.clip();
      const gap = 9;
      for (let k = 0; k < 120; k++) {
        const off = 8 + k * gap;
        const ax = P.home[0] + nx * off - ux * 200, ay = P.home[1] + ny * off - uy * 200;
        const bx = ax + ux * (L + 600), by = ay + uy * (L + 600);
        ctx.strokeStyle = css(shade(pal.dark, k % 2 ? 1.9 : 2.3)); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(ax + nx * 3, ay + ny * 3); ctx.lineTo(bx + nx * 3, by + ny * 3); ctx.stroke();
        const n = Math.floor((L + 600) / 7);
        for (let i = 0; i < n; i++) {
          if (rnd() < R.crowd) {
            const t = (i + rnd() * 0.6) * 7, x = ax + ux * t, y = ay + uy * t;
            if (x < -5 || x > W + 5 || y < -5 || y > H + 5) continue;
            ctx.fillStyle = css(shirt[(rnd() * shirt.length) | 0]); ctx.fillRect(x - 2.2, y - 1, 4.4, 4);
            ctx.fillStyle = skin[(rnd() * skin.length) | 0]; ctx.beginPath(); ctx.arc(x, y - 2.6, 1.9, 0, 7); ctx.fill();
            if (hat === "santa" && rnd() < 0.7) { ctx.fillStyle = "#d22a2a"; ctx.beginPath(); ctx.moveTo(x - 2, y - 3.6); ctx.lineTo(x + 2, y - 3.6); ctx.lineTo(x + 2.6, y - 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(x - 2.2, y - 4, 4.4, 1.2); }
            else if (hat === "caps" && rnd() < 0.6) { ctx.fillStyle = css(rnd() < 0.5 ? pal.primary : pal.secondary); ctx.beginPath(); ctx.arc(x, y - 3.2, 2, Math.PI, 0); ctx.fill(); }
          }
        }
      }
      ctx.restore();
    });
    ctx.restore();
  }

  // the wall: drawn flat into a strip, then bent onto the park's wall column by column
  function makeWallStrip(G, R, rnd) {
    const n = G.P.wall.length, Wd = Math.max(60, n * 2), Hd = 64;
    const c = canvas(Wd * 2, Hd * 2); const x = c.getContext("2d"); x.scale(2, 2);
    const pal = R.pal, st = R.wall;
    const col = { padded: pal.primary, brick: "#9c4a34", ivy: "#2f6a2f", hedge: "#27572c", fence: "#b98552", panels: shade(pal.dark, 1.8), neon: "#1a1d3a", glass: "#9cc9e6" }[st] || pal.primary;
    x.fillStyle = css(col); x.fillRect(0, 0, Wd, Hd);
    if (st === "padded") {
      for (let i = 0; i < Wd; i += 26) { x.fillStyle = css(shade(col, 0.8)); x.fillRect(i, 0, 1.5, Hd); }
      const g = x.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, "rgba(255,255,255,0.18)"); g.addColorStop(1, "rgba(0,0,0,0.25)"); x.fillStyle = g; x.fillRect(0, 0, Wd, Hd);
      x.fillStyle = css(R.capColor || "#f2c94c"); x.fillRect(0, 0, Wd, 4);
    } else if (st === "brick" || st === "ivy") {
      for (let y = 0; y < Hd; y += 6) for (let i = (y / 6) % 2 ? -6 : 0; i < Wd; i += 12) { x.fillStyle = css(shade(col, 0.85 + rnd() * 0.3)); x.fillRect(i + 0.5, y + 0.5, 11, 5); }
      if (st === "ivy") {
        for (let i = 0; i < Wd * 1.2; i++) { x.fillStyle = css(shade("#3c8a3a", 0.7 + rnd() * 0.6)); x.beginPath(); x.arc(rnd() * Wd, 8 + rnd() * (Hd - 8), 2 + rnd() * 3, 0, 7); x.fill(); }
      }
      x.fillStyle = "#cfc6b4"; x.fillRect(0, 0, Wd, 3);
    } else if (st === "hedge") {
      for (let i = 0; i < Wd * 3; i++) { x.fillStyle = css(shade(col, 0.7 + rnd() * 0.7)); x.beginPath(); x.arc(rnd() * Wd, rnd() * Hd, 2 + rnd() * 3, 0, 7); x.fill(); }
    } else if (st === "fence") {
      for (let i = 0; i < Wd; i += 7) { x.fillStyle = css(shade(col, 0.85 + rnd() * 0.25)); x.fillRect(i, 0, 6.4, Hd); x.fillStyle = "rgba(0,0,0,0.25)"; x.fillRect(i + 6.4, 0, 0.6, Hd); }
      x.fillStyle = "rgba(0,0,0,0.18)"; x.fillRect(0, Hd * 0.22, Wd, 2); x.fillRect(0, Hd * 0.78, Wd, 2);
    } else if (st === "panels" || st === "neon") {
      for (let i = 0; i < Wd; i += 22) { x.fillStyle = css(shade(col, i % 44 ? 1.0 : 1.15)); x.fillRect(i, 0, 21, Hd); }
      x.fillStyle = css(st === "neon" ? "#ff5ac8" : vivid(pal.accent, 1.6)); x.fillRect(0, 0, Wd, 3);
    } else if (st === "glass") {
      const g = x.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, "rgba(220,240,255,0.95)"); g.addColorStop(1, "rgba(120,170,210,0.95)"); x.fillStyle = g; x.fillRect(0, 0, Wd, Hd);
      for (let i = 0; i < Wd; i += 30) { x.fillStyle = "rgba(255,255,255,0.6)"; x.fillRect(i, 0, 1, Hd); }
    }
    // signs, evenly spaced
    const signs = (R.signs || []).filter(Boolean);
    // only on the stretches of wall you can actually see (not tucked behind the scoreboard)
    const sb = G.P.sb, wall = G.P.wall;
    const vis = wall.map((w) => !(w[0] > sb[0] - 4 && w[0] < sb[2] + 4 && w[2] < sb[3] + 6) && (w[1] - w[2]) > 14);
    const visIdx = vis.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    const span = Wd / wall.length;
    signs.forEach((t, i) => {
      if (!visIdx.length) return;
      const pick = visIdx[Math.floor(visIdx.length * (i + 0.5) / signs.length)];
      // widest run of visible wall around the pick decides the sign's width
      let a = pick, b = pick; while (a > 0 && vis[a - 1]) a--; while (b < wall.length - 1 && vis[b + 1]) b++;
      const room = (b - a) * span / Math.max(1, signs.filter((_, j) => { const q = visIdx[Math.floor(visIdx.length * (j + 0.5) / signs.length)]; return q >= a && q <= b; }).length);
      const sw = Math.min(room * 0.8, 190), cx = Math.max(sw / 2 + 2, Math.min(Wd - sw / 2 - 2, pick * span)), sh = Hd * 0.62, sy = Hd * 0.2;
      const bg = i % 2 ? [245, 242, 232] : shade(pal.dark, 0.9), fg = i % 2 ? shade(pal.dark, 0.8) : vivid(pal.accent, 1.6);
      x.fillStyle = css(vivid(bg, 1.15)); x.fillRect(cx - sw / 2, sy, sw, sh);
      x.strokeStyle = css(pal.dark); x.lineWidth = 1; x.strokeRect(cx - sw / 2 + 0.5, sy + 0.5, sw - 1, sh - 1);
      fitText(x, t.toUpperCase(), sw - 6, sh - 6, FONT_BOLD); x.fillStyle = css(fg); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t.toUpperCase(), cx, sy + sh / 2 + 1);
    });
    // a light at the foot
    x.fillStyle = "rgba(0,0,0,0.25)"; x.fillRect(0, Hd - 3, Wd, 3);
    return c;
  }
  function drawWall(ctx, G, R, rnd) {
    if (R.wall === "none") return;
    const strip = makeWallStrip(G, R, rnd), wall = G.P.wall, n = wall.length;
    for (let i = 0; i < n - 1; i++) {
      const [x, b, t] = wall[i], x2 = wall[i + 1][0];
      const sx = (i / (n - 1)) * strip.width;
      ctx.drawImage(strip, sx, 0, Math.max(1, strip.width / n), strip.height, x, t, (x2 - x) + 0.6, b - t);
    }
  }

  function drawField(ctx, G, R, rnd) {
    const { P, U, V, uv } = G, pal = R.pal;
    const snow = R.surface === "snow";
    const grass = snow ? [232, 238, 248] : hex(R.grass || "#4a9a3e");
    const dirt = { clay: [184, 124, 84], sand: [226, 206, 160], dust: [186, 178, 166], brick: [168, 86, 60] }[R.infield] || [184, 124, 84];
    // the whole playing area (fair + foul ground)
    ctx.save(); poly(ctx, G.foul); ctx.clip();
    ctx.fillStyle = css(grass); ctx.fillRect(0, 0, G.W, G.H);
    const mow = (light) => {
      ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
      ctx.fillStyle = light ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.055)";
      const m = R.mow;
      if (m === "stripes") { for (let k = -30; k < 30; k++) if ((k & 1) === (light ? 0 : 1)) { const w = 0.16; ctx.beginPath(); ctx.moveTo(-6 + k * w, -6 - k * w * 0); ctx.lineTo(-6 + (k + 1) * w, -6); ctx.lineTo(6 + (k + 1) * w, 6); ctx.lineTo(6 + k * w, 6); ctx.closePath(); ctx.fill(); } }
      else if (m === "sunburst") { const n = 18; for (let k = 0; k < n; k++) if ((k & 1) === (light ? 0 : 1)) { const a0 = -0.2 + k / n * (Math.PI / 2 + 0.4), a1 = a0 + (Math.PI / 2 + 0.4) / n; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * 9, Math.sin(a0) * 9); ctx.lineTo(Math.cos(a1) * 9, Math.sin(a1) * 9); ctx.closePath(); ctx.fill(); } }
      else { const s = m === "wide" ? 0.5 : 1 / 3; for (let i = -12; i < 24; i++) for (let j = -12; j < 24; j++) if (((i + j) & 1) === (light ? 0 : 1)) ctx.fillRect(i * s, j * s, s, s); }
      ctx.restore();
    };
    if (!snow || R.mow !== "none") { mow(true); mow(false); }
    // warning track along the wall
    ctx.save(); poly(ctx, G.fair); ctx.clip();
    ctx.strokeStyle = css(snow ? [214, 224, 240] : shade(dirt, 0.9)); ctx.lineWidth = 14; ctx.lineJoin = "round";
    ctx.beginPath(); P.wall.forEach((w, i) => (i ? ctx.lineTo(w[0], w[1]) : ctx.moveTo(w[0], w[1]))); ctx.stroke();
    ctx.restore();
    // infield dirt: a 95-ft arc around the rubber, running just past the foul lines; then the infield grass
    ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
    const c = 0.4753, r = 95 / 90;
    ctx.save(); ctx.beginPath(); ctx.rect(-0.05, -0.05, 9, 9); ctx.clip();
    ctx.fillStyle = css(dirt); ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = css(dirt);
    const cut = (u, v, rr) => { ctx.beginPath(); ctx.arc(u, v, rr, 0, 7); ctx.fill(); };
    cut(1, 0, 13 / 90); cut(0, 1, 13 / 90); cut(1, 1, 13 / 90); cut(0, 0, 17 / 90);
    const ins = 0.085;
    ctx.save(); ctx.beginPath(); ctx.rect(ins, ins, 1 - 2 * ins, 1 - 2 * ins); ctx.clip();
    ctx.fillStyle = css(grass); ctx.fillRect(0, 0, 1, 1); ctx.restore();
    ctx.restore();
    ctx.save(); ctx.beginPath(); { const a = uv(ins, ins), b = uv(1 - ins, ins), cc = uv(1 - ins, 1 - ins), d = uv(ins, 1 - ins); poly(ctx, [a, b, cc, d]); } ctx.clip(); mow(true); mow(false); ctx.restore();
    // mound
    ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
    ctx.fillStyle = css(shade(dirt, 1.06)); ctx.beginPath(); ctx.arc(c, c, 9 / 90, 0, 7); ctx.fill(); ctx.restore();
    const m = uv(c, c); ctx.fillStyle = "#fff"; ctx.fillRect(m[0] - 4, m[1] - 0.8, 8, 1.6);
    // chalk
    ctx.strokeStyle = "rgba(252,252,248,0.95)"; ctx.lineWidth = 1.6;
    [[P.home, P.lf], [P.home, P.rf]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
    ctx.lineWidth = 1; const f = 1 / 90;
    [1, -1].forEach((sd) => { const a0 = 1.5 * f, a1 = a0 + 4 * f; const pts = [[a0, -a0], [a1, -a1]].map(([p, q]) => [p * sd, q * sd]); const box = [[pts[0][0] + 3 * f, pts[0][1] + 3 * f], [pts[1][0] + 3 * f, pts[1][1] + 3 * f], [pts[1][0] - 3 * f, pts[1][1] - 3 * f], [pts[0][0] - 3 * f, pts[0][1] - 3 * f]].map((p) => uv(p[0], p[1])); poly(ctx, box); ctx.stroke(); });
    // bases and plate
    ctx.fillStyle = "#fff";
    [P.b1, P.b2, P.b3].forEach((b) => { poly(ctx, [[b[0], b[1] - 3], [b[0] + 4.5, b[1]], [b[0], b[1] + 3], [b[0] - 4.5, b[1]]]); ctx.fill(); });
    poly(ctx, [[P.home[0] - 4.5, P.home[1] - 2.5], [P.home[0] + 4.5, P.home[1] - 2.5], [P.home[0] + 4.5, P.home[1] + 0.5], [P.home[0], P.home[1] + 3.5], [P.home[0] - 4.5, P.home[1] + 0.5]]); ctx.fill();
    // wall shadow on the track
    ctx.save(); poly(ctx, G.fair); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,0.14)"; ctx.lineWidth = 8; ctx.filter = "blur(3px)";
    ctx.beginPath(); P.wall.forEach((w, i) => (i ? ctx.lineTo(w[0], w[1] + 2) : ctx.moveTo(w[0], w[1] + 2))); ctx.stroke(); ctx.filter = "none"; ctx.restore();
    ctx.restore();
  }

  function drawPoles(ctx, G, R) {
    const { P } = G, pal = R.pal;
    [P.lf, P.rf].forEach((p) => {
      const top = Math.min(G.top(p[0]) - 30, p[1] - 120);
      if (R.poles === "candy") {
        for (let y = top; y < p[1]; y += 8) { ctx.fillStyle = ((y - top) / 8) % 2 < 1 ? "#d22a2a" : "#fff"; ctx.fillRect(p[0] - 2.5, y, 5, 8); }
      } else if (R.poles === "neon") {
        ctx.shadowColor = css(vivid(pal.accent, 1.8)); ctx.shadowBlur = 8; ctx.fillStyle = css(vivid(pal.accent, 1.8)); ctx.fillRect(p[0] - 1.5, top, 3, p[1] - top); ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = css(R.poles === "team" ? vivid(pal.primary, 1.3) : "#f2c94c"); ctx.fillRect(p[0] - 2.5, top, 5, p[1] - top);
        ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(p[0] + 1.5, top, 1, p[1] - top);
      }
    });
  }

  function drawScoreboard(ctx, G, R) {
    const [x0, y0, x1, y1] = G.P.sb, pal = R.pal;
    ctx.fillStyle = css(vivid(pal.primary, 1.1)); ctx.fillRect(x0 - 5, y0 - 3, x1 - x0 + 10, y1 - y0 + 8);
    ctx.fillStyle = css(shade(pal.dark, 0.7)); ctx.fillRect(x0 - 2, y0, x1 - x0 + 4, y1 - y0 + 2);
    ctx.fillStyle = "#101218"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  function drawExtras(ctx, G, R, rnd) {
    const { W, H } = G, ex = R.extras || [];
    if (ex.includes("lights")) {     // string lights along the top of the wall
      const cols = ["#ff5050", "#50e070", "#ffd24a", "#5aa0ff", "#ff82e0"];
      G.P.wall.forEach((w, i) => { if (i % 6) return; ctx.fillStyle = cols[(i / 6) % cols.length | 0]; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 6; ctx.beginPath(); ctx.arc(w[0], w[2] - 1, 1.8, 0, 7); ctx.fill(); });
      ctx.shadowBlur = 0;
    }
    if (ex.includes("fireworks")) {
      [[0.08, 0.06], [0.92, 0.08], [0.9, 0.3]].forEach(([fx, fy], j) => {
        const cx = W * fx, cy = H * fy, col = ["#ff5ab4", "#6fd0ff", "#ffd75a"][j];
        ctx.strokeStyle = col; ctx.lineWidth = 1.2;
        for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2, r = 18 + rnd() * 8; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 5, cy + Math.sin(a) * 5); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke(); }
      });
    }
    if (ex.includes("snow")) {
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (let i = 0; i < 700; i++) { const x = rnd() * W, y = rnd() * H; const fieldish = y > G.horizon(x) + 30 && x > G.P.lf[0] && x < G.P.rf[0] && y < G.P.home[1]; if (fieldish) continue; ctx.beginPath(); ctx.arc(x, y, 0.6 + rnd() * 1.2, 0, 7); ctx.fill(); }
    }
  }

  function drawNight(ctx, G, R) {
    if (!R.lights) return;
    const { W, H, P } = G;
    // darken everything, then light the field
    ctx.save(); ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = "rgb(150,155,190)"; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); poly(ctx, G.foul); ctx.clip(); ctx.globalCompositeOperation = "screen";
    const g = ctx.createRadialGradient(P.b2[0], P.b2[1] - 60, 20, P.b2[0], P.b2[1] - 60, W * 0.55);
    g.addColorStop(0, "rgba(80,80,72,0.7)"); g.addColorStop(1, "rgba(30,30,30,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    // light towers by the poles
    [P.lf, P.rf].forEach((p, i) => {
      const x = p[0] + (i ? -40 : 40), y = Math.min(G.top(x) - 40, p[1] - 140);
      ctx.fillStyle = "#555"; ctx.fillRect(x - 1, y, 2, 60);
      ctx.fillStyle = "#fff8d8"; ctx.shadowColor = "#fff4b0"; ctx.shadowBlur = 16; ctx.fillRect(x - 12, y - 6, 24, 8); ctx.shadowBlur = 0;
    });
  }

  // ---------- recipe → skin ----------
  function render(recipe) {
    const P = root.SB_PARKS[recipe.park];
    if (!P) throw new Error("unknown park " + recipe.park);
    const G = parkInfo(P);
    const base = (root.SB_PALETTES && root.SB_PALETTES[recipe.palette]) || recipe.palette || {};
    const pal = { primary: base.primary || "#1e4fb8", secondary: base.secondary || "#c8102e", accent: base.accent || "#f2c94c", dark: base.dark || "#1a1a22", light: base.light || "#f4f1ea" };
    ["primary", "secondary", "accent"].forEach((k) => (pal[k] = vivid(pal[k], 1.25)));
    const R = Object.assign({ sky: "day", backdrop: "mountains", wall: "padded", stands: "crowd", crowd: 0.82, hats: "none", mow: "checker", infield: "clay", surface: "grass", poles: "classic", lights: false, signs: [], extras: [] }, recipe, { pal });
    const rnd = rng(recipe.seed || 7);
    const big = canvas(P.w * SS, P.h * SS), ctx = big.getContext("2d");
    ctx.scale(SS, SS);
    drawSky(ctx, G, R, rnd);
    drawBackdrop(ctx, G, R, rnd);
    drawStands(ctx, G, R, rnd);
    drawField(ctx, G, R, rnd);
    drawWall(ctx, G, R, rnd);
    drawPoles(ctx, G, R);
    drawExtras(ctx, G, R, rnd);
    drawNight(ctx, G, R);
    drawScoreboard(ctx, G, R);
    const out = canvas(P.w, P.h), o = out.getContext("2d");
    o.imageSmoothingQuality = "high"; o.drawImage(big, 0, 0, P.w, P.h);
    return out;
  }

  root.SkinBuilder = { render, version: "0.1" };
})(typeof window !== "undefined" ? window : self);
