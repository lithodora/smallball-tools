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
  function fitText(ctx, text, maxW, maxH, font, wt) {
    let size = maxH;
    while (size > 4) { ctx.font = `${wt || ""} ${size}px ${font}`; if (ctx.measureText(text).width <= maxW) break; size -= 0.5; }
    return size;
  }
  const FONT_BOLD = "'Anton','Impact','Arial Black',sans-serif";
  // sign / logo lettering: [weight, family, ALL CAPS?]
  const FONTS = { block: ["", FONT_BOLD, true], script: ["", "'Lobster','Brush Script MT',cursive", false],
    retro: ["", "'Bungee','Arial Black',sans-serif", true], clean: ["800", "'Barlow Condensed','Arial Narrow',sans-serif", true] };
  const fontOf = (R) => FONTS[R.signFont] || FONTS.block;
  const dark = (R) => R.sky === "night" || R.sky === "space" || R.sky === "aurora";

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
    const det = U[0] * V[1] - V[0] * U[1];
    const inv = (x, y) => { const dx = x - P.home[0], dy = y - P.home[1]; return [(dx * V[1] - dy * V[0]) / det, (U[0] * dy - U[1] * dx) / det]; };
    // the point of the wall straight out past 2nd base (u = v)
    let cf = P.wall[0], best = 1e9;
    P.wall.forEach((w) => { const q = inv(w[0], w[1]); if (Math.abs(q[0] - q[1]) < best) { best = Math.abs(q[0] - q[1]); cf = q; } });
    return { W, H, base, top, horizon, wx, U, V, uv, inv, cf, fair, foul: P.foul, P };
  }

  // ---------- layers ----------
  function drawSky(ctx, G, R, rnd) {
    const { W, H } = G, pal = R.pal;
    const sky = R.sky;
    const g = ctx.createLinearGradient(0, 0, 0, H * 0.6);
    const stops = {
      day: [[0, "#4f8fd8"], [1, "#cfe8fb"]], sunset: [[0, "#3b3f8f"], [0.55, "#e0789a"], [1, "#ffc37a"]],
      night: [[0, "#070b1f"], [1, "#2a2d5a"]], space: [[0, "#03040c"], [1, "#0d1230"]], dusk: [[0, "#1d2a5c"], [1, "#e88f6a"]],
      overcast: [[0, "#8592a2"], [1, "#d3d9e0"]], dawn: [[0, "#6d93d4"], [0.6, "#f2b8b4"], [1, "#ffe3a6"]], aurora: [[0, "#030c18"], [1, "#0f2c44"]],
    }[sky] || [[0, "#4f8fd8"], [1, "#cfe8fb"]];
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (sky === "aurora") {   // curtains of green and violet light
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      [["80,255,170", 0, 70], ["150,110,255", 2.1, 40], ["60,220,255", 4.2, 95]].forEach(([c, ph, y0]) => {
        for (let x = 0; x < W; x += 2) {
          const y = y0 + 28 * Math.sin(x * 0.011 + ph) + 12 * Math.sin(x * 0.037 + ph * 2), h = 50 + 40 * (0.5 + 0.5 * Math.sin(x * 0.02 + ph));
          const lg = ctx.createLinearGradient(0, y, 0, y + h); lg.addColorStop(0, `rgba(${c},0)`); lg.addColorStop(0.7, `rgba(${c},0.22)`); lg.addColorStop(1, `rgba(${c},0)`);
          ctx.fillStyle = lg; ctx.fillRect(x, y, 2, h);
        }
      });
      ctx.restore();
    }
    if (sky === "overcast") {
      for (let i = 0; i < 40; i++) { const cx = rnd() * W, cy = rnd() * 150, s = 30 + rnd() * 50; ctx.fillStyle = `rgba(${200 + rnd() * 40 | 0},${205 + rnd() * 40 | 0},${215 + rnd() * 35 | 0},0.5)`; ctx.beginPath(); ctx.ellipse(cx, cy, s, s * 0.35, 0, 0, 7); ctx.fill(); }
    }
    if (sky === "night" || sky === "space" || sky === "aurora") {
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
    if (sky === "day" || sky === "sunset" || sky === "dusk" || sky === "dawn") {
      for (let i = 0; i < 6; i++) {
        const cx = rnd() * W, cy = 20 + rnd() * 90, s = 20 + rnd() * 30;
        ctx.fillStyle = sky === "day" ? "rgba(255,255,255,0.9)" : sky === "dawn" ? "rgba(255,236,236,0.8)" : "rgba(255,220,200,0.75)";
        for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(cx + (k - 2) * s * 0.5, cy + (k % 2) * -s * 0.15, s * 0.55, s * 0.28, 0, 0, 7); ctx.fill(); }
      }
    }
    if (sky === "sunset" || sky === "dusk" || sky === "dawn") {
      const sx = sky === "dawn" ? W * 0.82 : W * 0.15;
      const sg = ctx.createRadialGradient(sx, H * 0.32, 4, sx, H * 0.32, 160);
      sg.addColorStop(0, "rgba(255,240,180,0.95)"); sg.addColorStop(0.15, "rgba(255,200,120,0.6)"); sg.addColorStop(1, "rgba(255,160,90,0)");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    }
  }

  // things in the sky, behind the scenery
  function drawSkyExtras(ctx, G, R, rnd) {
    const { W } = G, ex = R.extras || [], pal = R.pal, hz = (x) => G.horizon(x), sb = G.P.sb;
    // open sky on either side of the scoreboard; things go where there's room
    const sides = [[0, sb[0] - 6], [sb[2] + 6, W]].filter((s) => s[1] - s[0] > 30).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]));
    const big = sides[0] || [0, W], skyX = () => { const s = sides.length > 1 && rnd() < 0.4 ? sides[1] : big; return s[0] + 14 + rnd() * Math.max(1, s[1] - s[0] - 28); };
    if (ex.includes("rainbow")) {
      const cx = (big[0] + big[1]) / 2, cy = hz(cx) + 20, r0 = Math.max(120, Math.min(230, (big[1] - big[0]) * 0.9));
      ["#ff4d4d", "#ff9f40", "#ffe14d", "#5fd35f", "#4da6ff", "#6c5ce7", "#b96cff"].forEach((c, i) => {
        ctx.strokeStyle = c; ctx.globalAlpha = dark(R) ? 0.18 : 0.38; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(cx, cy, r0 - i * 7, Math.PI, 0); ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
    if (ex.includes("balloons")) {
      for (let i = 0; i < 4; i++) {
        const x = skyX(), y = 30 + rnd() * 70, r = 8 + rnd() * 6, cols = [pal.primary, pal.secondary, pal.accent, "#ffffff"];
        for (let k = 0; k < 4; k++) { ctx.fillStyle = css(cols[(k + i) % 4]); ctx.beginPath(); ctx.ellipse(x, y, r * (1 - k * 0.25), r * 1.15, 0, 0, 7); ctx.fill(); }
        ctx.strokeStyle = "rgba(60,40,20,0.8)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x - r * 0.5, y + r); ctx.lineTo(x - r * 0.25, y + r * 1.7); ctx.moveTo(x + r * 0.5, y + r); ctx.lineTo(x + r * 0.25, y + r * 1.7); ctx.stroke();
        ctx.fillStyle = "#8a5a2b"; ctx.fillRect(x - r * 0.3, y + r * 1.7, r * 0.6, r * 0.45);
      }
    }
    if (ex.includes("birds")) {
      ctx.strokeStyle = dark(R) ? "rgba(220,225,240,0.6)" : "rgba(30,35,45,0.75)"; ctx.lineWidth = 1.1;
      const bx = (big[0] + big[1]) / 2, by = 40 + rnd() * 40;
      for (let i = 0; i < 9; i++) { const x = bx + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 14, y = by + Math.ceil(i / 2) * 7 + rnd() * 3, s = 4 + rnd() * 2;
        ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.6); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.9, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.9, x + s, y - s * 0.6); ctx.stroke(); }
    }
    const pt = (R.plane || "").trim();
    if (pt) {   // a little plane towing a banner
      const s2 = sides.length > 1 ? sides[1] : big, room = s2[1] - s2[0], txt = pt.toUpperCase();
      ctx.font = `13px ${FONT_BOLD}`; const bw = Math.min(room - 40, ctx.measureText(txt).width + 14), bh = 13, y = 96;
      const px = s2[0] + Math.max(6, (room - bw - 34) / 2) + bw + 22;   // plane leads, banner trails behind (to its left)
      ctx.strokeStyle = "rgba(60,60,70,0.8)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(px - 8, y); ctx.lineTo(px - 20, y); ctx.stroke();
      ctx.fillStyle = "#f8f6ee"; ctx.beginPath(); ctx.moveTo(px - 20 - bw, y - bh / 2); ctx.lineTo(px - 20, y - bh / 2); ctx.lineTo(px - 20, y + bh / 2); ctx.lineTo(px - 20 - bw, y + bh / 2); ctx.lineTo(px - 24 - bw, y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.stroke();
      fitText(ctx, txt, bw - 8, bh - 3, FONT_BOLD); ctx.fillStyle = css(shade(pal.secondary, 0.9)); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, px - 20 - bw / 2, y + 0.5);
      ctx.fillStyle = "#e6e9ee"; ctx.beginPath(); ctx.ellipse(px, y, 9, 2.6, 0, 0, 7); ctx.fill();
      ctx.fillStyle = css(pal.primary); ctx.fillRect(px - 3, y - 6, 4, 12); ctx.fillRect(px - 10, y - 4, 2.5, 4);
      ctx.fillStyle = "#555"; ctx.fillRect(px + 8.5, y - 3, 0.8, 6);
    }
    if (ex.includes("blimp")) {
      const x = (big[0] + big[1]) / 2, y = 52, a = Math.max(24, Math.min(54, (big[1] - big[0]) / 2 - 12)), b = a * 0.28;
      const bg = ctx.createLinearGradient(0, y - b, 0, y + b); bg.addColorStop(0, "#e9edf2"); bg.addColorStop(1, "#9aa3ad");
      ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#9aa3ad"; ctx.beginPath(); ctx.moveTo(x + a - 8, y); ctx.lineTo(x + a + 8, y - 13); ctx.lineTo(x + a + 8, y + 13); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#59606a"; ctx.fillRect(x - 9, y + b - 1, 18, 5);
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 7); ctx.clip();
      ctx.fillStyle = css(pal.primary); ctx.fillRect(x - a, y - 6, a * 2, 12);
      const t = (R.blimp || "SMALLBALL").toUpperCase(); fitText(ctx, t, a * 1.5, 10, FONT_BOLD);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, x, y + 0.5); ctx.restore();
    }
  }

  function drawBackdrop(ctx, G, R, rnd) {
    const { W, H } = G, pal = R.pal, night = dark(R);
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
    } else if (kind === "pines") {
      [[0.62, 30, 46], [1, 14, 30]].forEach(([k, back, hgt]) => {
        for (let x = -10; x < W + 20; x += 7 + rnd() * 8) {
          const y = hz(x) - back + 30, h = hgt * (0.7 + rnd() * 0.6), w = h * 0.36;
          ctx.fillStyle = css(shade(night ? "#10261a" : "#24543a", k * (0.85 + rnd() * 0.3)));
          ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + w, y); ctx.lineTo(x - w, y); ctx.closePath(); ctx.fill();
        }
      });
    } else if (kind === "lake") {
      ctx.fillStyle = css(night ? "#14261c" : "#3f7a4a");    // far shore
      ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, hz(x) - 58 - 10 * Math.sin(x * 0.015)); ctx.lineTo(W, H); ctx.fill();
      for (let x = 0; x < W; x += 6 + rnd() * 6) { const y = hz(x) - 56; ctx.fillStyle = css(shade(night ? "#0f2016" : "#2c5e36", 0.8 + rnd() * 0.4)); ctx.beginPath(); ctx.arc(x, y - 4, 5 + rnd() * 5, 0, 7); ctx.fill(); }
      const wg = ctx.createLinearGradient(0, hz(W / 2) - 48, 0, hz(W / 2)); wg.addColorStop(0, night ? "#0e2040" : "#5aa8d8"); wg.addColorStop(1, night ? "#1a3460" : "#9fd2ee");
      ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, hz(x) - 46); ctx.lineTo(W, H); ctx.fill();
      ctx.strokeStyle = night ? "rgba(200,215,255,0.25)" : "rgba(255,255,255,0.6)"; ctx.lineWidth = 1;
      for (let i = 0; i < 90; i++) { const x = rnd() * W, y = hz(x) - 44 + rnd() * 36; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 5 + rnd() * 8, y); ctx.stroke(); }
      const dx = W * (0.2 + rnd() * 0.6), dy = hz(dx) - 30; ctx.fillStyle = "#7a5534"; ctx.fillRect(dx, dy, 34, 3); for (let k = 0; k < 4; k++) ctx.fillRect(dx + 2 + k * 10, dy, 2, 7);
    } else if (kind === "farm") {
      ctx.fillStyle = css(night ? "#2c3a1e" : "#8bb05a");
      ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, hz(x) - 50 - 12 * Math.sin(x * 0.008)); ctx.lineTo(W, H); ctx.fill();
      for (let row = 0; row < 7; row++) {   // corn rows
        const off = 44 - row * 6; ctx.strokeStyle = css(shade(night ? "#3d4a22" : "#c9b04a", 0.8 + (row % 2) * 0.25)); ctx.lineWidth = 3.2;
        ctx.beginPath(); for (let x = 0; x <= W; x += 6) { const y = hz(x) - off; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      }
      const bx = W * (rnd() < 0.5 ? 0.14 : 0.8), by = hz(bx) - 46;  // barn and silo
      ctx.fillStyle = night ? "#5a1c18" : "#b3352a"; ctx.fillRect(bx, by - 26, 40, 26);
      ctx.beginPath(); ctx.moveTo(bx - 3, by - 26); ctx.lineTo(bx + 20, by - 42); ctx.lineTo(bx + 43, by - 26); ctx.fill();
      ctx.strokeStyle = "#f4efe4"; ctx.lineWidth = 1.4; ctx.strokeRect(bx + 13, by - 16, 14, 16); ctx.beginPath(); ctx.moveTo(bx + 13, by - 16); ctx.lineTo(bx + 27, by); ctx.moveTo(bx + 27, by - 16); ctx.lineTo(bx + 13, by); ctx.stroke();
      ctx.fillStyle = night ? "#55606a" : "#aeb7bf"; ctx.fillRect(bx + 46, by - 50, 13, 50); ctx.beginPath(); ctx.arc(bx + 52.5, by - 50, 6.5, Math.PI, 0); ctx.fill();
    } else if (kind === "volcano") {
      const vx = W * (0.25 + rnd() * 0.5), vy = hz(vx) + 10, vh = 150, top = 26;
      ctx.fillStyle = night ? "#20191c" : "#5a4a4a";
      ctx.beginPath(); ctx.moveTo(vx - 260, vy); ctx.quadraticCurveTo(vx - 60, vy - vh * 0.6, vx - top, vy - vh); ctx.lineTo(vx + top, vy - vh); ctx.quadraticCurveTo(vx + 60, vy - vh * 0.6, vx + 260, vy); ctx.fill();
      ctx.strokeStyle = "#ff7a2a"; ctx.lineWidth = 3; ctx.shadowColor = "#ff5a1a"; ctx.shadowBlur = 10;
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(vx - 10 + k * 10, vy - vh); ctx.quadraticCurveTo(vx - 20 + k * 22 + rnd() * 10, vy - vh * 0.55, vx - 40 + k * 40, vy - 20); ctx.stroke(); }
      ctx.shadowBlur = 0;
      for (let k = 0; k < 7; k++) { ctx.fillStyle = `rgba(${night ? 70 : 120},${night ? 70 : 115},${night ? 80 : 115},0.55)`; ctx.beginPath(); ctx.arc(vx + k * 9 + rnd() * 8, vy - vh - 12 - k * 13, 10 + k * 3, 0, 7); ctx.fill(); }
      ctx.fillStyle = night ? "#132418" : "#3c7a3c";
      for (let x = -10; x < W + 20; x += 12 + rnd() * 12) { const y = hz(x) - 4; ctx.beginPath(); ctx.arc(x, y - 8, 9 + rnd() * 6, 0, 7); ctx.fill(); }
    }
    ctx.restore();
  }

  function drawStands(ctx, G, R, rnd) {
    const { W, H, P } = G, pal = R.pal;
    if (R.stands === "none") return;
    // stands: everything under the horizon, outside the playing field (the field gets drawn over it later)
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 4) ctx.lineTo(x, G.horizon(x) + 1); ctx.lineTo(W, H); ctx.closePath(); ctx.clip();
    const seatBase = { green: [47, 93, 58], red: [122, 36, 48], blue: [36, 64, 122], wood: [128, 94, 60], team: pal.primary }[R.seats], own = !!seatBase;
    const sb0 = seatBase || pal.dark, sk = (a, b) => shade(sb0, own ? b : a);
    const seat = R.stands === "lawn" ? "#5f9a46" : css(sk(1.6, 0.7));
    const ex = R.extras || [], wave = ex.includes("wave"), signs = ex.includes("crowdsigns");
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
        ctx.strokeStyle = css(k % 2 ? sk(1.9, 0.85) : sk(2.3, 1.05)); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(ax + nx * 3, ay + ny * 3); ctx.lineTo(bx + nx * 3, by + ny * 3); ctx.stroke();
        const n = Math.floor((L + 600) / 7);
        for (let i = 0; i < n; i++) {
          if (rnd() < R.crowd) {
            const t = (i + rnd() * 0.6) * 7, x0 = ax + ux * t, y0 = ay + uy * t;
            if (x0 < -5 || x0 > W + 5 || y0 < -5 || y0 > H + 5) continue;
            const f = t / (L + 600), up = wave && Math.abs(f - (side === "L" ? 0.42 : 0.58) - k * 0.004) < 0.06;
            const x = x0, y = up ? y0 - 1.5 : y0;
            if (up) { ctx.strokeStyle = skin[(rnd() * skin.length) | 0]; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(x - 1.8, y - 0.5); ctx.lineTo(x - 2.8, y - 5.5); ctx.moveTo(x + 1.8, y - 0.5); ctx.lineTo(x + 2.8, y - 5.5); ctx.stroke(); }
            if (signs && !up && rnd() < 0.025) { ctx.fillStyle = "#f8f8f2"; ctx.fillRect(x - 4.5, y - 11, 9, 6); ctx.fillStyle = css(rnd() < 0.5 ? pal.primary : pal.secondary); ctx.fillRect(x - 3.2, y - 9.4, 6.4, 1.1); ctx.fillRect(x - 3.2, y - 7.4, 4.2, 1.1); }
            ctx.fillStyle = css(shirt[(rnd() * shirt.length) | 0]); ctx.fillRect(x - 2.2, y - 1, 4.4, 4);
            ctx.fillStyle = skin[(rnd() * skin.length) | 0]; ctx.beginPath(); ctx.arc(x, y - 2.6, 1.9, 0, 7); ctx.fill();
            if (hat === "santa" && rnd() < 0.7) { ctx.fillStyle = "#d22a2a"; ctx.beginPath(); ctx.moveTo(x - 2, y - 3.6); ctx.lineTo(x + 2, y - 3.6); ctx.lineTo(x + 2.6, y - 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(x - 2.2, y - 4, 4.4, 1.2); }
            else if (hat === "caps" && rnd() < 0.6) { ctx.fillStyle = css(rnd() < 0.5 ? pal.primary : pal.secondary); ctx.beginPath(); ctx.arc(x, y - 3.2, 2, Math.PI, 0); ctx.fill(); }
            else if (hat === "party" && rnd() < 0.7) { ctx.fillStyle = css(shirt[(rnd() * 4) | 0]); ctx.beginPath(); ctx.moveTo(x - 1.8, y - 3.6); ctx.lineTo(x + 1.8, y - 3.6); ctx.lineTo(x, y - 8); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(x - 0.6, y - 8.6, 1.2, 1.2); }
            else if (hat === "beanies" && rnd() < 0.7) { ctx.fillStyle = css(rnd() < 0.5 ? pal.primary : pal.secondary); ctx.beginPath(); ctx.arc(x, y - 3.2, 2.1, Math.PI, 0); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y - 5.6, 0.9, 0, 7); ctx.fill(); }
            else if (hat === "cowboy" && rnd() < 0.7) { ctx.fillStyle = rnd() < 0.5 ? "#7a4f2a" : "#d9c08a"; ctx.fillRect(x - 3.4, y - 3.8, 6.8, 1.1); ctx.fillRect(x - 1.7, y - 5.8, 3.4, 2.2); }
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
    const col = { padded: pal.primary, brick: "#9c4a34", ivy: "#2f6a2f", hedge: "#27572c", fence: "#b98552", panels: shade(pal.dark, 1.8), neon: "#1a1d3a", glass: "#9cc9e6",
      stone: "#8b8a84", chainlink: "#1f4a2e", led: "#0d1020", bamboo: "#c6b25a" }[st] || pal.primary;
    const capC = { yellow: "#f2c94c", team: vivid(pal.primary, 1.2), accent: vivid(pal.accent, 1.5), white: "#f4f4ee", black: "#15161a" }[R.cap];
    x.fillStyle = css(col); x.fillRect(0, 0, Wd, Hd);
    if (st === "padded") {
      for (let i = 0; i < Wd; i += 26) { x.fillStyle = css(shade(col, 0.8)); x.fillRect(i, 0, 1.5, Hd); }
      const g = x.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, "rgba(255,255,255,0.18)"); g.addColorStop(1, "rgba(0,0,0,0.25)"); x.fillStyle = g; x.fillRect(0, 0, Wd, Hd);
      x.fillStyle = css(capC || "#f2c94c"); x.fillRect(0, 0, Wd, 4);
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
    } else if (st === "stone") {
      for (let y = 0; y < Hd; y += 9) for (let i = -rnd() * 14; i < Wd; ) { const w = 10 + rnd() * 12; x.fillStyle = css(shade(col, 0.75 + rnd() * 0.45)); x.fillRect(i + 0.6, y + 0.6, w - 1.2, 7.8); i += w; }
      x.fillStyle = "#b9b6ab"; x.fillRect(0, 0, Wd, 4);
    } else if (st === "chainlink") {
      x.strokeStyle = "rgba(205,215,220,0.55)"; x.lineWidth = 0.6;
      for (let i = -Hd; i < Wd + Hd; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + Hd, Hd); x.moveTo(i, Hd); x.lineTo(i + Hd, 0); x.stroke(); }
      x.fillStyle = "#9aa3a8"; x.fillRect(0, 0, Wd, 2); for (let i = 0; i < Wd; i += 40) x.fillRect(i, 0, 1.5, Hd);
    } else if (st === "led") {
      x.fillStyle = css(shade(pal.primary, 0.55)); x.fillRect(0, Hd * 0.12, Wd, Hd * 0.76);
      for (let i = 0; i < Wd; i += 2.5) for (let y = Hd * 0.14; y < Hd * 0.86; y += 2.5) { x.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.06})`; x.fillRect(i, y, 1.2, 1.2); }
      x.fillStyle = css(vivid(pal.accent, 1.7)); x.fillRect(0, Hd * 0.1, Wd, 1.5); x.fillRect(0, Hd * 0.88, Wd, 1.5);
    } else if (st === "bamboo") {
      for (let i = 0; i < Wd; i += 5) { const c = shade(col, 0.8 + rnd() * 0.35); x.fillStyle = css(c); x.fillRect(i, 0, 4.4, Hd); x.fillStyle = "rgba(0,0,0,0.2)"; x.fillRect(i + 3.6, 0, 0.8, Hd);
        for (let y = 6 + rnd() * 10; y < Hd; y += 14 + rnd() * 6) { x.fillStyle = css(shade(c, 0.65)); x.fillRect(i, y, 4.4, 1.3); } }
      x.fillStyle = "#6e5a2a"; x.fillRect(0, Hd * 0.3, Wd, 1.5); x.fillRect(0, Hd * 0.7, Wd, 1.5);
    }
    if (capC && st !== "padded") { x.fillStyle = css(capC); x.fillRect(0, 0, Wd, 4); }
    // signs, evenly spaced
    const signs = (R.signs || []).filter(Boolean);
    // only on the stretches of wall you can actually see (not tucked behind the scoreboard)
    const sb = G.P.sb, wall = G.P.wall;
    const eye0 = Math.floor(wall.length * 0.44), eye1 = Math.ceil(wall.length * 0.56), eye = R.eye && R.eye !== "none";
    const vis = wall.map((w, i) => !(w[0] > sb[0] - 4 && w[0] < sb[2] + 4 && w[2] < sb[3] + 6) && (w[1] - w[2]) > 14 && !(eye && i >= eye0 - 1 && i <= eye1 + 1));
    if (eye) {   // batter's eye: a plain dark stretch straight out in center field
      const ex0 = eye0 * Wd / wall.length, ew = (eye1 - eye0) * Wd / wall.length;
      x.fillStyle = css({ green: "#1d3a26", team: shade(pal.primary, 0.45), black: "#121418", ivy: "#24502a" }[R.eye] || "#1d3a26"); x.fillRect(ex0, 0, ew, Hd);
      if (R.eye === "ivy") for (let i = 0; i < ew * 2; i++) { x.fillStyle = css(shade("#3c8a3a", 0.6 + rnd() * 0.6)); x.beginPath(); x.arc(ex0 + rnd() * ew, rnd() * Hd, 1.5 + rnd() * 2.5, 0, 7); x.fill(); }
      x.fillStyle = "rgba(0,0,0,0.3)"; x.fillRect(ex0, 0, 1, Hd); x.fillRect(ex0 + ew - 1, 0, 1, Hd);
    }
    const visIdx = vis.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    const span = Wd / wall.length;
    const taken = [];
    signs.forEach((t, i) => {
      if (!visIdx.length) return;
      const pick = visIdx[Math.floor(visIdx.length * (i + 0.5) / signs.length)];
      // widest run of visible wall around the pick decides the sign's width
      let a = pick, b = pick; while (a > 0 && vis[a - 1]) a--; while (b < wall.length - 1 && vis[b + 1]) b++;
      const room = (b - a) * span / Math.max(1, signs.filter((_, j) => { const q = visIdx[Math.floor(visIdx.length * (j + 0.5) / signs.length)]; return q >= a && q <= b; }).length);
      const sw = Math.min(room * 0.8, 190), cx = Math.max(sw / 2 + 2, Math.min(Wd - sw / 2 - 2, pick * span)), sh = Hd * 0.62, sy = Hd * 0.2;
      const bg = i % 2 ? [245, 242, 232] : shade(pal.dark, 0.9), fg = i % 2 ? shade(pal.dark, 0.8) : vivid(pal.accent, 1.6);
      x.fillStyle = css(vivid(bg, 1.15)); x.fillRect(cx - sw / 2, sy, sw, sh);
      x.strokeStyle = css(pal.dark); x.lineWidth = 1; x.strokeRect(cx - sw / 2 + 0.5, sy + 0.5, sw - 1, sh - 1); taken.push([cx - sw / 2, cx + sw / 2]);
      const [fw, ff, up] = fontOf(R), tt = up ? t.toUpperCase() : t;
      fitText(x, tt, sw - 6, sh - 6, ff, fw); x.fillStyle = css(fg); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(tt, cx, sy + sh / 2 + 1);
    });
    if ((R.extras || []).includes("distances")) {   // distance numbers on the wall
      const marks = [[0.035, "330"], [0.27, "375"], [0.5, "400"], [0.73, "375"], [0.965, "330"]];
      marks.forEach(([fr, t]) => {
        const i = Math.round(fr * (wall.length - 1)), w = wall[i];
        if (w[0] > sb[0] - 4 && w[0] < sb[2] + 4 && w[2] < sb[3] + 6) return;   // behind the scoreboard
        const cx = fr * Wd; if (taken.some(([a, b]) => cx > a - 14 && cx < b + 14)) return;
        fitText(x, t, 40, Hd * 0.42, FONT_BOLD);
        x.textAlign = "center"; x.textBaseline = "middle"; x.lineWidth = 2; x.strokeStyle = "rgba(0,0,0,0.45)"; x.strokeText(t, cx, Hd * 0.72);
        x.fillStyle = st === "glass" || st === "fence" || st === "bamboo" ? "#1a1a22" : "#f6f4ea"; x.fillText(t, cx, Hd * 0.72);
      });
    }
    // your own pictures on the wall
    layersOf(R, "sign").forEach((L) => {
      const h = Hd * (0.35 + 0.55 * L.size), w = h * L.img.width / L.img.height, cx = Math.max(w / 2, Math.min(Wd - w / 2, L.along * Wd));
      x.drawImage(L.img, cx - w / 2, (Hd - h) / 2 + Hd * 0.04, w, h);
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

  const DIRTS = { clay: [184, 124, 84], sand: [226, 206, 160], dust: [186, 178, 166], brick: [168, 86, 60], red: [196, 92, 58], dark: [122, 84, 60], gray: [150, 146, 140], blue: [70, 110, 170] };
  const dirtOf = (R) => (R.dirtColor && /^#[0-9a-f]{6}$/i.test(R.dirtColor) ? hex(R.dirtColor) : DIRTS[R.infield] || DIRTS.clay);
  function drawField(ctx, G, R, rnd) {
    const { P, U, V, uv } = G, pal = R.pal;
    const snow = R.surface === "snow";
    const grass = snow ? [232, 238, 248] : hex(R.grass || "#4a9a3e");
    const dirt = dirtOf(R);
    const ig = R.igrass, igrass = snow ? grass : ig === "darker" ? shade(grass, 0.86) : ig === "lighter" ? shade(grass, 1.14) : (ig && /^#[0-9a-f]{6}$/i.test(ig)) ? hex(ig) : grass;
    // the whole playing area (fair + foul ground)
    ctx.save(); poly(ctx, G.foul); ctx.clip();
    ctx.fillStyle = css(grass); ctx.fillRect(0, 0, G.W, G.H);
    const mow = (light, m = R.mow) => {
      ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
      ctx.fillStyle = light ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.055)";
      if (m === "none") { ctx.restore(); return; }
      if (m === "stripes") { for (let k = -30; k < 30; k++) if ((k & 1) === (light ? 0 : 1)) { const w = 0.16; ctx.beginPath(); ctx.moveTo(-6 + k * w, -6 - k * w * 0); ctx.lineTo(-6 + (k + 1) * w, -6); ctx.lineTo(6 + (k + 1) * w, 6); ctx.lineTo(6 + k * w, 6); ctx.closePath(); ctx.fill(); } }
      else if (m === "diagonal") { ctx.rotate(Math.PI / 4); const q = 0.3; for (let i = -30; i < 30; i++) for (let j = -30; j < 30; j++) if (((i + j) & 1) === (light ? 0 : 1)) ctx.fillRect(i * q, j * q, q, q); }
      else if (m === "rings") { const q = 0.22; for (let k = 0; k < 40; k++) if ((k & 1) === (light ? 0 : 1)) { ctx.beginPath(); ctx.arc(0, 0, (k + 1) * q, 0, 7); ctx.arc(0, 0, k * q, 0, 7, true); ctx.fill(); } }
      else if (m === "crosshatch") { const q = 0.25; for (let i = -30; i < 40; i += 2) { if (light) ctx.fillRect(i * q, -10, q, 20); else ctx.fillRect(-10, i * q, 20, q); } }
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
    // ---------- the infield ----------
    // shapes: classic (dirt arc + grass square), keyhole (plus a dirt path from home to the mound), pits (turf style: grass everywhere,
    // dirt only around the bases, plate and mound), dirt (no infield grass), paths (old-time: dirt only on the base paths)
    ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
    const c = 0.4753, r = Math.max(80, Math.min(115, +R.arc || 95)) / 90, f = 1 / 90;
    const dia = R.diamond || "classic", ins = 0.085, arcShape = dia === "classic" || dia === "keyhole" || dia === "dirt";
    const cut = (u, v, rr, col) => { ctx.fillStyle = css(col || dirt); ctx.beginPath(); ctx.arc(u, v, rr, 0, 7); ctx.fill(); };
    if (arcShape) {
      ctx.save(); ctx.beginPath(); ctx.rect(-0.05, -0.05, 9, 9); ctx.clip();
      cut(c, c, r);
      if ((R.extras || []).includes("raked")) {   // drag marks: faint rings around the mound
        ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.lineWidth = 0.8 * f;
        for (let k = 18; k < r * 90; k += 3.2) { ctx.beginPath(); ctx.arc(c, c, k * f, 0, 7); ctx.stroke(); }
      }
      ctx.restore();
    }
    if (dia === "paths") {
      ctx.strokeStyle = css(dirt); ctx.lineWidth = 7 * f; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1, 0); ctx.lineTo(1, 1); ctx.lineTo(0, 1); ctx.closePath(); ctx.stroke();
    }
    const baseR = (dia === "paths" || dia === "pits" ? 15 : 13) * f;
    [[1, 0], [0, 1], [1, 1]].forEach(([u, v]) => cut(u, v, baseR));
    if (dia === "classic" || dia === "keyhole") {
      ctx.save(); ctx.beginPath(); ctx.rect(ins, ins, 1 - 2 * ins, 1 - 2 * ins); ctx.clip();
      ctx.fillStyle = css(igrass); ctx.fillRect(0, 0, 1, 1); ctx.restore();
    }
    ctx.restore();
    if (dia === "classic" || dia === "keyhole") {
      const im = R.imow && R.imow !== "same" ? R.imow : R.mow;
      ctx.save(); { const a = uv(ins, ins), b = uv(1 - ins, ins), cc = uv(1 - ins, 1 - ins), d = uv(ins, 1 - ins); poly(ctx, [a, b, cc, d]); } ctx.clip(); mow(true, im); mow(false, im); ctx.restore();
    }
    ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
    if (dia === "keyhole") {   // dirt path from home plate out to the mound
      ctx.strokeStyle = css(dirt); ctx.lineWidth = 7 * f; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(0.1, 0.1); ctx.lineTo(c, c); ctx.stroke();
    }
    if ((R.extras || []).includes("lip") && (dia === "classic" || dia === "keyhole")) {   // a lighter edge where the dirt meets the infield grass
      ctx.strokeStyle = css(shade(dirt, 1.18)); ctx.lineWidth = 1.1 * f;
      ctx.save(); ctx.beginPath(); ctx.rect(-0.05, -0.05, 9, 9); ctx.clip(); ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.stroke(); ctx.restore();
      ctx.strokeRect(ins, ins, 1 - 2 * ins, 1 - 2 * ins);
    }
    // home plate area
    const hp = R.plate || "round", hr = (dia === "paths" ? 20 : 17) * f;
    if (hp === "square") { ctx.fillStyle = css(dirt); ctx.fillRect(-14 * f, -14 * f, 28 * f, 28 * f); }
    else if (hp === "team") { cut(0, 0, hr, vivid(pal.primary, 1.1)); cut(0, 0, hr - 3.5 * f); }
    else if (hp === "logo") { cut(0, 0, hr + 2 * f); ctx.strokeStyle = css(vivid(pal.accent, 1.5)); ctx.lineWidth = 1.6 * f; ctx.beginPath(); ctx.arc(0, 0, hr - 2 * f, 0, 7); ctx.stroke(); }
    else cut(0, 0, hr);
    // mound
    const md = R.mound || "classic", mr = (md === "big" ? 11.5 : md === "small" ? 6 : 9) * f;
    cut(c, c, mr, shade(dirt, 1.06));
    if (md === "ring") { ctx.strokeStyle = css(vivid(pal.primary, 1.2)); ctx.lineWidth = 2 * f; ctx.beginPath(); ctx.arc(c, c, mr + 1 * f, 0, 7); ctx.stroke(); }
    ctx.restore();
    const m = uv(c, c); ctx.fillStyle = "#fff"; ctx.fillRect(m[0] - 4, m[1] - 0.8, 8, 1.6);
    // chalk
    const lineC = R.lines === "team" ? css(vivid(pal.primary, 1.4)) : R.lines === "glow" ? css(vivid(pal.accent, 1.9)) : "rgba(252,252,248,0.95)";
    ctx.strokeStyle = lineC; ctx.lineWidth = 1.6;
    if (R.lines === "glow") { ctx.shadowColor = lineC; ctx.shadowBlur = 6; }
    [[P.home, P.lf], [P.home, P.rf]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
    ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(252,252,248,0.95)";
    ctx.lineWidth = 1;
    [1, -1].forEach((sd) => { const a0 = 1.5 * f, a1 = a0 + 4 * f; const pts = [[a0, -a0], [a1, -a1]].map(([p, q]) => [p * sd, q * sd]); const box = [[pts[0][0] + 3 * f, pts[0][1] + 3 * f], [pts[1][0] + 3 * f, pts[1][1] + 3 * f], [pts[1][0] - 3 * f, pts[1][1] - 3 * f], [pts[0][0] - 3 * f, pts[0][1] - 3 * f]].map((p) => uv(p[0], p[1])); poly(ctx, box); ctx.stroke(); });
    if ((R.extras || []).includes("chalk")) {   // coach's boxes and the runner's lane to first
      const box = (u0, u1, v0, v1) => { poly(ctx, [uv(u0, v0), uv(u1, v0), uv(u1, v1), uv(u0, v1)]); ctx.stroke(); };
      box(0.74, 0.96, -0.29, -0.18); box(-0.29, -0.18, 0.74, 0.96);
      ctx.beginPath(); { const a = uv(0.5, -3 / 90), b = uv(1, -3 / 90), a2 = uv(0.5, 0); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    }
    // bases and plate
    ctx.fillStyle = { team: css(vivid(pal.primary, 1.2)), gold: "#f2c94c", accent: css(vivid(pal.accent, 1.5)) }[R.bases] || "#fff";
    [P.b1, P.b2, P.b3].forEach((b) => { poly(ctx, [[b[0], b[1] - 3], [b[0] + 4.5, b[1]], [b[0], b[1] + 3], [b[0] - 4.5, b[1]]]); ctx.fill(); });
    ctx.fillStyle = "#fff";
    poly(ctx, [[P.home[0] - 4.5, P.home[1] - 2.5], [P.home[0] + 4.5, P.home[1] - 2.5], [P.home[0] + 4.5, P.home[1] + 0.5], [P.home[0], P.home[1] + 3.5], [P.home[0] - 4.5, P.home[1] + 0.5]]); ctx.fill();
    // wall shadow on the track
    ctx.save(); poly(ctx, G.fair); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,0.14)"; ctx.lineWidth = 8; ctx.filter = "blur(3px)";
    ctx.beginPath(); P.wall.forEach((w, i) => (i ? ctx.lineTo(w[0], w[1] + 2) : ctx.moveTo(w[0], w[1] + 2))); ctx.stroke(); ctx.filter = "none"; ctx.restore();
    ctx.restore();
  }

  // ---------- your own pictures (layers) ----------
  // recipe.layers: [{ kind: "sign" | "field" | "scenery" | "sky", img (loaded image or canvas), along 0-1, up 0-1, size 0-1 }]
  const layersOf = (R, kind) => (R.layers || []).filter((L) => L && L.kind === kind && L.img && L.img.width && L.img.height)
    .map((L) => Object.assign({ along: 0.5, up: 0.5, size: 0.5 }, L));
  function drawScenery(ctx, G, R) {
    layersOf(R, "scenery").forEach((L) => {
      const w = G.W * (0.25 + 0.95 * L.size), h = w * L.img.height / L.img.width, cx = L.along * G.W;
      const by = G.horizon(cx) + 6 - L.up * 120;
      ctx.drawImage(L.img, cx - w / 2, by - h, w, h);
    });
  }
  function drawSkyLayers(ctx, G, R) {
    layersOf(R, "sky").forEach((L) => {
      const h = 24 + 180 * L.size, w = h * L.img.width / L.img.height, cx = L.along * G.W, cy = 8 + h / 2 + (1 - L.up) * G.H * 0.3;
      ctx.drawImage(L.img, cx - w / 2, cy - h / 2, w, h);
    });
  }
  function drawFieldLayers(ctx, G, R) {
    const { P, U, V } = G, k = 1 / (90 * Math.SQRT2);
    layersOf(R, "field").forEach((L) => {
      const far = (G.cf[0] + G.cf[1]) / 2 * 0.9, d = 0.62 + (far - 0.62) * L.up;   // from behind the mound out to near the wall
      const wFt = 16 + 150 * L.size, hFt = wFt * L.img.height / L.img.width, off = (L.along - 0.5) * 160;
      ctx.save(); poly(ctx, G.foul); ctx.clip();
      ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
      ctx.transform(k, -k, -k, -k, d, d);
      ctx.globalAlpha = L.mowed ? 0.35 : 1;
      ctx.drawImage(L.img, off - wFt / 2, -hFt / 2, wFt, hFt);
      ctx.restore();
    });
  }

  // bullpens and on-deck circles in foul ground, and a late-afternoon shadow
  function drawFieldBits(ctx, G, R) {
    const { P, U, V, uv, W, H } = G, pal = R.pal, ex = R.extras || [];
    const inFoul = (p) => { ctx.save(); poly(ctx, G.foul); const ok = ctx.isPointInPath(p[0] * SS, p[1] * SS); ctx.restore(); return ok && p[0] > 4 && p[0] < W - 4 && p[1] > 4 && p[1] < H - 4; };
    const dirt = dirtOf(R);
    if (ex.includes("bullpens")) {
      [P.lf, P.rf].forEach((pole) => {
        const dx = pole[0] - P.home[0], dy = pole[1] - P.home[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        let nx = uy, ny = -ux; if ((pole === P.lf && nx > 0) || (pole === P.rf && nx < 0)) { nx = -nx; ny = -ny; }
        for (const t of [0.7, 0.62, 0.78, 0.55]) for (const off of [22, 16, 28]) {
          const c = [P.home[0] + dx * t + nx * off, P.home[1] + dy * t + ny * off];
          if (!inFoul([c[0] + ux * 18, c[1] + uy * 18]) || !inFoul([c[0] - ux * 18, c[1] - uy * 18])) continue;
          ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(Math.atan2(uy, ux));
          ctx.fillStyle = css(shade(dirt, 0.95)); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-18, -5.5, 36, 11, 4) : ctx.rect(-18, -5.5, 36, 11); ctx.fill();
          [-7, 7].forEach((m) => { ctx.fillStyle = css(shade(dirt, 1.08)); ctx.beginPath(); ctx.ellipse(m, 0, 3.6, 3, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(m - 1.4, -0.4, 2.8, 0.8); });
          ctx.fillStyle = "#fff"; ctx.fillRect(15, -2, 1.6, 1.6); ctx.fillRect(15, 0.6, 1.6, 1.6);
          ctx.restore(); return;
        }
      });
    }
    if (ex.includes("ondeck")) {
      [[-0.24, 0.13], [0.13, -0.24]].forEach(([u, v]) => {
        const c = uv(u, v); if (!inFoul(c)) return;
        ctx.save(); ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
        ctx.fillStyle = css(vivid(pal.primary, 1.2)); ctx.beginPath(); ctx.arc(u, v, 5 / 90, 0, 7); ctx.fill();
        ctx.strokeStyle = "rgba(250,250,245,0.95)"; ctx.lineWidth = 0.7 / 90; ctx.stroke();
        ctx.fillStyle = css(vivid(pal.accent, 1.5)); ctx.beginPath(); ctx.arc(u, v, 1.6 / 90, 0, 7); ctx.fill();
        ctx.restore();
      });
    }
    if (ex.includes("shadow")) {   // the stands' shadow creeping across the left side late in the day
      ctx.save(); poly(ctx, G.foul); ctx.clip();
      ctx.fillStyle = "rgba(10,20,40,0.24)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * 0.62, 0); ctx.lineTo(W * 0.3, H * 0.55); ctx.lineTo(W * 0.12, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  // words painted (or mowed) into the grass, lying flat on the field
  function drawFieldLogo(ctx, G, R) {
    const t = (R.logo || "").trim(); if (!t) return;
    const { P, U, V } = G, pal = R.pal, k = 1 / (90 * Math.SQRT2);
    let cu, cv, maxW, maxH;
    if (R.logoAt === "infield") { cu = cv = 0.74; maxW = 38; maxH = 11; }
    else { const d = 0.5 * ((G.cf[0] + G.cf[1]) / 2 - 1); cu = cv = 1 + d; maxW = Math.min(150, 70 + d * 90); maxH = 30; }
    const [fw, ff, up] = fontOf(R), tt = up ? t.toUpperCase() : t;
    ctx.save(); poly(ctx, G.foul); ctx.clip();
    ctx.setTransform(U[0] * SS, U[1] * SS, V[0] * SS, V[1] * SS, P.home[0] * SS, P.home[1] * SS);
    ctx.transform(k, -k, -k, -k, cu, cv);
    fitText(ctx, tt, maxW, maxH, ff, fw); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (R.logoStyle === "mowed") { ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.fillText(tt, 0, 0); }
    else if (R.logoStyle === "chalk") { ctx.fillStyle = "rgba(250,250,245,0.92)"; ctx.fillText(tt, 0, 0); }
    else { ctx.lineJoin = "round"; ctx.lineWidth = 2.2; ctx.strokeStyle = "rgba(250,250,245,0.95)"; ctx.strokeText(tt, 0, 0); ctx.fillStyle = css(vivid(pal.primary, 1.2)); ctx.fillText(tt, 0, 0); }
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
    const [x0, y0, x1, y1] = G.P.sb, pal = R.pal, b = R.board || "team";
    const frame = { team: vivid(pal.primary, 1.1), wood: [122, 82, 48], black: [24, 25, 30], neon: vivid(pal.accent, 1.8), silver: [176, 184, 192] }[b] || vivid(pal.primary, 1.1);
    if (b === "neon") { ctx.shadowColor = css(frame); ctx.shadowBlur = 10; }
    ctx.fillStyle = css(frame); ctx.fillRect(x0 - 5, y0 - 3, x1 - x0 + 10, y1 - y0 + 8); ctx.shadowBlur = 0;
    if (b === "wood") for (let yy = y0 - 3; yy < y1 + 5; yy += 3) { ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(x0 - 5, yy, x1 - x0 + 10, 0.6); }
    ctx.fillStyle = css(shade(b === "black" ? [60, 62, 70] : pal.dark, 0.7)); ctx.fillRect(x0 - 2, y0, x1 - x0 + 4, y1 - y0 + 2);
    ctx.fillStyle = "#101218"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }

  function drawExtras(ctx, G, R, rnd) {
    const { W, H } = G, ex = R.extras || [], pal = R.pal;
    if (ex.includes("lights")) {     // string lights along the top of the wall
      const cols = ["#ff5050", "#50e070", "#ffd24a", "#5aa0ff", "#ff82e0"];
      G.P.wall.forEach((w, i) => { if (i % 6) return; ctx.fillStyle = cols[(i / 6) % cols.length | 0]; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 6; ctx.beginPath(); ctx.arc(w[0], w[2] - 1, 1.8, 0, 7); ctx.fill(); });
      ctx.shadowBlur = 0;
    }
    if (ex.includes("flags")) {     // pennants along the top of the wall
      const cols = [pal.primary, pal.secondary, pal.accent];
      G.P.wall.forEach((w, i) => { if (i % 14 !== 7) return; const sb = G.P.sb; if (w[0] > sb[0] - 6 && w[0] < sb[2] + 6) return;
        ctx.fillStyle = "#c9ccd2"; ctx.fillRect(w[0] - 0.6, w[2] - 22, 1.2, 22);
        ctx.fillStyle = css(cols[(i / 14 | 0) % 3]); ctx.beginPath(); ctx.moveTo(w[0] + 0.6, w[2] - 22); ctx.lineTo(w[0] + 13, w[2] - 18.5); ctx.lineTo(w[0] + 0.6, w[2] - 15); ctx.fill(); });
    }
    if (ex.includes("confetti")) {
      const cols = [pal.primary, pal.secondary, pal.accent, "#ffffff", "#ffd24a"];
      for (let i = 0; i < 500; i++) { const x = rnd() * W, y = rnd() * H; const fieldish = y > G.horizon(x) + 30 && x > G.P.lf[0] && x < G.P.rf[0] && y < G.P.home[1]; if (fieldish) continue;
        ctx.fillStyle = css(cols[(rnd() * cols.length) | 0]); ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * 3); ctx.fillRect(-1.6, -0.7, 3.2, 1.4); ctx.restore(); }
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

  // light towers above the wall: classic banks, modern panels or LED rings; they glow when the lights are on
  function drawTowers(ctx, G, R) {
    const style = R.towers === "auto" ? (R.lights ? "classic" : "none") : R.towers;
    if (!style || style === "none") return;
    const { P } = G, sb = P.sb, wall = P.wall, n = wall.length;
    const spots = [0.06, 0.3, 0.7, 0.94].map((f) => wall[Math.round(f * (n - 1))]).filter((w) => !(w[0] > sb[0] - 30 && w[0] < sb[2] + 30));
    const on = R.lights || dark(R);
    spots.forEach((w) => {
      const x = w[0], baseY = w[2] - 2, top = Math.max(sb[3] + 8 > baseY - 40 ? 14 : 14, baseY - 120);
      ctx.save();
      if (style === "classic") {
        ctx.strokeStyle = "#5c6068"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x - 4, baseY); ctx.lineTo(x - 1.5, top + 14); ctx.moveTo(x + 4, baseY); ctx.lineTo(x + 1.5, top + 14); ctx.stroke();
        for (let y = baseY; y > top + 16; y -= 7) { const k = (baseY - y) / (baseY - top), hw = 4 - 2.5 * k; ctx.beginPath(); ctx.moveTo(x - hw, y); ctx.lineTo(x + hw * 0.9, y - 7); ctx.stroke(); }
        ctx.fillStyle = "#3d4048"; ctx.fillRect(x - 15, top, 30, 15);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { ctx.fillStyle = on ? "#fffbe0" : "#d8dde4"; if (on) { ctx.shadowColor = "#fff2a0"; ctx.shadowBlur = 6; } ctx.beginPath(); ctx.arc(x - 12.5 + c * 5, top + 3 + r * 4.6, 1.8, 0, 7); ctx.fill(); }
      } else if (style === "modern") {
        ctx.fillStyle = "#8b929c"; ctx.fillRect(x - 1.6, top + 10, 3.2, baseY - top - 10);
        ctx.translate(x, top + 8); ctx.rotate(-0.12); ctx.fillStyle = "#2c2f36"; ctx.fillRect(-16, -8, 32, 13);
        ctx.fillStyle = on ? "#f4fbff" : "#cfd8e2"; if (on) { ctx.shadowColor = "#d8f0ff"; ctx.shadowBlur = 10; } ctx.fillRect(-14, -6, 28, 9);
      } else if (style === "led") {
        ctx.fillStyle = "#6b7280"; ctx.fillRect(x - 1.2, top + 12, 2.4, baseY - top - 12);
        ctx.strokeStyle = on ? css(vivid(R.pal.accent, 1.8)) : "#aab2bc"; ctx.lineWidth = 3; if (on) { ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 10; }
        ctx.beginPath(); ctx.arc(x, top + 4, 9, 0, 7); ctx.stroke(); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, top + 4, 4.5, 0, 7); ctx.stroke();
      }
      ctx.restore();
    });
  }

  // 9 weather over the whole picture (the game draws its own scoreboard on top)
  function drawWeather(ctx, G, R, rnd) {
    const { W, H } = G;
    if (R.weather === "fog") {
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(235,238,242,0.15)"); g.addColorStop(0.3, "rgba(235,238,242,0.42)"); g.addColorStop(0.55, "rgba(235,238,242,0.18)"); g.addColorStop(1, "rgba(235,238,242,0.05)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    } else if (R.weather === "rain") {
      ctx.fillStyle = "rgba(40,55,80,0.12)"; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(210,225,245,0.45)"; ctx.lineWidth = 0.8;
      for (let i = 0; i < 900; i++) { const x = rnd() * W, y = rnd() * H, l = 6 + rnd() * 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l * 0.25, y + l); ctx.stroke(); }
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
  }

  // your own wall pictures, laid along the wall line of a picture you're editing (no wall of our own under them)
  function drawWallSigns(ctx, G, R) {
    const L = layersOf(R, "sign"); if (!L.length) return;
    const wall = G.P.wall, n = wall.length, Wd = Math.max(60, n * 2), Hd = 64;
    const c = canvas(Wd * 2, Hd * 2), x = c.getContext("2d"); x.scale(2, 2);
    L.forEach((l) => {
      const h = Hd * (0.35 + 0.55 * l.size), w = h * l.img.width / l.img.height, cx = Math.max(w / 2, Math.min(Wd - w / 2, l.along * Wd));
      x.drawImage(l.img, cx - w / 2, (Hd - h) / 2 + Hd * 0.04, w, h);
    });
    for (let i = 0; i < n - 1; i++) {
      const [px, b, t] = wall[i], x2 = wall[i + 1][0];
      ctx.drawImage(c, (i / (n - 1)) * c.width, 0, Math.max(1, c.width / n), c.height, px, t, (x2 - px) + 0.6, b - t);
    }
  }

  // ---------- recipe → skin ----------
  // recipe.base (a loaded picture, e.g. SmallBall's own park art): start from that picture instead of drawing
  // a fresh park, and put only the add-ons on top (pictures, parts, field logo, sky extras, lights, weather).
  function renderOnBase(recipe, P, G, R, rnd) {
    const big = canvas(P.w * SS, P.h * SS), ctx = big.getContext("2d");
    ctx.scale(SS, SS);
    ctx.drawImage(recipe.base, 0, 0, P.w, P.h);
    drawSkyExtras(ctx, G, R, rnd);
    drawScenery(ctx, G, R);
    drawSkyLayers(ctx, G, R);
    drawFieldLogo(ctx, G, R);
    drawFieldLayers(ctx, G, R);
    drawWallSigns(ctx, G, R);
    drawTowers(ctx, G, R);
    drawExtras(ctx, G, R, rnd);
    drawNight(ctx, G, R);
    drawWeather(ctx, G, R, rnd);
    return big;
  }
  function render(recipe) {
    const P = root.SB_PARKS[recipe.park];
    if (!P) throw new Error("unknown park " + recipe.park);
    const G = parkInfo(P);
    const base = (root.SB_PALETTES && root.SB_PALETTES[recipe.palette]) || recipe.palette || {};
    const pal = { primary: base.primary || "#1e4fb8", secondary: base.secondary || "#c8102e", accent: base.accent || "#f2c94c", dark: base.dark || "#1a1a22", light: base.light || "#f4f1ea" };
    ["primary", "secondary", "accent"].forEach((k) => (pal[k] = vivid(pal[k], 1.25)));
    const R = Object.assign({ sky: "day", backdrop: "mountains", wall: "padded", stands: "crowd", crowd: 0.82, hats: "none", mow: "checker", infield: "clay", surface: "grass", poles: "classic", lights: false, signs: [], extras: [],
      towers: "auto", seats: "team", weather: "clear", plane: "",
      grass: "#4a9a3e", cap: "auto", eye: "none", board: "team", signFont: "block", diamond: "classic", lines: "white", logo: "", logoAt: "cf", logoStyle: "paint" }, recipe, { pal });
    const rnd = rng(recipe.seed || 7);
    if (recipe.base && recipe.base.width) {
      const out = canvas(P.w, P.h), o = out.getContext("2d");
      o.imageSmoothingQuality = "high"; o.drawImage(renderOnBase(recipe, P, G, R, rnd), 0, 0, P.w, P.h);
      return out;
    }
    const big = canvas(P.w * SS, P.h * SS), ctx = big.getContext("2d");
    ctx.scale(SS, SS);
    drawSky(ctx, G, R, rnd);
    drawSkyExtras(ctx, G, R, rnd);
    drawBackdrop(ctx, G, R, rnd);
    drawScenery(ctx, G, R);
    drawSkyLayers(ctx, G, R);
    drawStands(ctx, G, R, rnd);
    drawField(ctx, G, R, rnd);
    drawFieldLogo(ctx, G, R);
    drawFieldLayers(ctx, G, R);
    drawFieldBits(ctx, G, R);
    drawWall(ctx, G, R, rnd);
    drawTowers(ctx, G, R);
    drawPoles(ctx, G, R);
    drawExtras(ctx, G, R, rnd);
    drawNight(ctx, G, R);
    drawWeather(ctx, G, R, rnd);
    drawScoreboard(ctx, G, R);
    const out = canvas(P.w, P.h), o = out.getContext("2d");
    o.imageSmoothingQuality = "high"; o.drawImage(big, 0, 0, P.w, P.h);
    return out;
  }

  root.SkinBuilder = { render, version: "0.6" };
})(typeof window !== "undefined" ? window : self);
