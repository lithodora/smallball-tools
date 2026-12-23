// 👕 No look-alike uniforms in SmallBall's game player (Club Kit, computer only).
// Runs in the page itself at document_start on /training pages, and only touches a game being watched (?watch=…, or
// SmallBall's live feed), never the trainer.
//
// Every club wears its own colours (cap and uniform, picked by its owner). Only when the two uniforms would look alike
// does one side change, and it is always the other club, never the viewer's own; when neither club is the viewer's, or
// both are, the visitors change (Slip, Dec 22). The side that changes wears white with its own colour on the cap; against
// a club already in white it wears its own colours flipped (cap colour on the uniform).
//
// Home and away uniforms (away clubs flipped in every game, 1.324 to 1.335) are taken away for now: HOME_AWAY below.
//
// How: SmallBall colours the men from a small texture, one row of 256 colours per man (nine away, then nine home).
// The kit repaints the cap and uniform colours in those rows on their way to the graphics card, and answers the
// player's "what does this club wear?" (kitOf / kitFor) with the nearest colours SmallBall has, so its scoreboard
// and portraits match. Nothing is saved or sent; the clubs' real colours, the game and the result are untouched.
// Rows that don't add up to SmallBall's own colour maths are left alone, so a SmallBall change switches this off.
// Switch: ⚙ → 📺 Game player → 👕 No look-alike uniforms (kit.js mirrors it to sbx-uniclash here).
(() => {
  const HOME_AWAY = false;
  const math = (() => {
    const hsv = (r, g, b) => { const n = Math.max(r, g, b), m = Math.min(r, g, b), l = n - m, s = n ? l / n : 0; if (!s) return [0, 0, n / 255]; const h = r === n ? (g - b) / l : g === n ? 2 + (b - r) / l : 4 + (r - g) / l; return [((h / 6) + 1) % 1, s, n / 255]; };
    const rgb = (h, s, v) => { const f = (n) => { const k = (n + h * 6) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255); }; return [f(5), f(3), f(1)]; };
    // SmallBall's own sorting of its palette: 0 cap, 1 uniform, -1 anything else (skin, bat, shadow)
    const kind = ([r, g, b]) => { const [h, s] = hsv(r, g, b); return s < 0.07 || (h > 0.34 && s < 0.2) ? 1 : h > 0.58 && h < 0.7 ? 0 : -1; };
    // the average brightness of the uniform and cap colours in SmallBall's art: the same club colour comes out
    // darker on a cap than on a uniform, so a flipped colour is lifted or lowered to look the same
    const MU = 0.625, MC = 0.514, WHITE = 1.2;
    const read = (k) => ({ cap: { h: (k.hat & 15) / 15, s: (k.hat >> 4 & 15) / 15, v: MC }, uni: { h: (k.uni & 7) / 7, s: (k.uni >> 6 & 3) / 3, v: MU * ((k.uni >> 3 & 7) / 7 * 0.7 + 0.5) } });
    const pale = (c) => c.s <= 0.2;
    const flip = (w) => ({ cap: { ...w.uni }, uni: pale(w.cap) ? { h: w.cap.h, s: w.cap.s * 0.4, v: MU * WHITE } : { ...w.cap }, flipped: true });
    const whites = (w) => ({ cap: { ...(w.uni.s > w.cap.s ? w.uni : w.cap) }, uni: { h: 0, s: 0, v: MU * WHITE }, flipped: true });
    const road = (w, dim) => ({ cap: { ...w.cap }, uni: { h: 0, s: 0, v: MU * dim }, flipped: true });   // a grey, for a home club already in white
    const lab = (c) => {   // how a colour looks to the eye, so "alike" means alike to a viewer
      const [r, g, b] = rgb(c.h, c.s, Math.min(1, c.v * 1.25)).map((x) => { x /= 255; return x > 0.04045 ? ((x + 0.055) / 1.055) ** 2.4 : x / 12.92; }), f = (t) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
      const X = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), Y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), Z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
    };
    const alike = (a, b) => { const p = lab(a.uni), q = lab(b.uni); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 34; };
    const isWhite = (w) => { const p = lab(w.uni); return p[0] > 62 && Math.hypot(p[1], p[2]) < 14; };
    // HOME_AWAY only. [away, home] as numbers → what each side wears: home in its own colours, away flipped. When they clash, the home
    // club wears white (Slip, Dec 22). If it is in white already, the away club wears its own colours instead.
    const homeAway = (away, home) => {
      const A = read(away), H = read(home), Af = flip(A), Hw = isWhite(H) ? H : whites(H);
      for (const [a, h] of [[Af, H], [Af, Hw], [A, Hw]]) if (!alike(a, h)) return [a, h];
      return [[road(A, 0.62), road(A, 0.3)].find((a) => !alike(a, Hw)) || Af, Hw];
    };
    // [away, home] as numbers → what each side wears. mine = which side is the viewer's club (0 away, 1 home, -1 neither
    // or both). Nobody changes unless the two look alike; then it's the other club, or the visitors.
    const choose = (away, home, mine) => {
      const W = [read(away), read(home)]; if (!alike(W[0], W[1])) return W;
      const t = mine === 0 ? 1 : 0, own = W[t], stay = W[1 - t];
      W[t] = [whites(own), flip(own), road(own, 0.62), road(own, 0.3)].find((w) => !alike(w, stay)) || whites(own);
      return W;
    };
    const near = (n, get, want) => { let best = 0, bd = 1e9; const w = lab(want); for (let i = 0; i < n; i++) { const p = lab(get(i)), d = Math.hypot(p[0] - w[0], p[1] - w[1], p[2] - w[2]); if (d < bd) { bd = d; best = i; } } return best; };
    const asKit = (w) => ({ hat: near(256, (i) => read({ hat: i, uni: 0 }).cap, w.cap), uni: near(256, (i) => read({ hat: 0, uni: i }).uni, w.uni) });
    const paint = (c, w) => { const k = kind(c); if (k < 0) return null; const v = hsv(c[0], c[1], c[2])[2], t = k ? w.uni : w.cap; return rgb(t.h, t.s, Math.min(1, v * t.v / (k ? MU : MC))); };
    return { read, choose, homeAway, alike, isWhite, asKit, paint, kind };
  })();
  if (typeof module !== "undefined" && module.exports) { module.exports = math; return; }

  const get = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  if (get(HOME_AWAY ? "sbx-unis" : "sbx-uniclash") === "0" || !window.WebGL2RenderingContext) return;
  if (!/[?&](watch|stream)\b/.test(location.search)) return;
  const S = { key: "", wear: null, kits: null, clubs: {} };
  // which two clubs play in the watched game: noted as SmallBall's own page reads the game (nothing extra is asked for)
  const own = () => { try { return (JSON.parse(get("sbx-own-clubs") || "[]") || []).map(Number); } catch (_) { return []; } };
  const RP = Response.prototype, readJson = RP.json;
  RP.json = function () {
    const p = readJson.call(this), id = (/\/games\/(\d+)(?:\?|$)/.exec(this.url) || [])[1];
    return id ? p.then((d) => { try { const g = d && (d.game || d); if (g && g.away_team_id && g.home_team_id) S.clubs[id] = [Number(g.away_team_id), Number(g.home_team_id)]; } catch (_) {} return d; }) : p;
  };
  const mineIn = () => { const two = S.clubs[(/[?&]watch=(\d+)/.exec(location.search) || [])[1]], ids = own(); if (!two) return -1; const [a, h] = two.map((c) => ids.includes(c)); return a === h ? -1 : a ? 0 : 1; };
  // the clubs' real numbers, straight from the game (under the kit's own answers), and what each side wears
  const plan = (sm) => {
    const base = Object.getPrototypeOf(sm); if (!base || typeof base.kitOf !== "function" || typeof base.kitFor !== "function") return null;
    const real = [0, 1].map((t) => base.kitOf.call(sm, t)); if (!real.every((k) => k && Number.isInteger(k.hat) && Number.isInteger(k.uni))) return null;
    const mine = mineIn(), key = real.map((k) => k.hat + "/" + k.uni).join("|") + "|" + mine;
    if (key !== S.key) { S.key = key; S.wear = HOME_AWAY ? math.homeAway(real[0], real[1]) : math.choose(real[0], real[1], mine); S.kits = S.wear.map((w, i) => w.flipped ? math.asKit(w) : { hat: real[i].hat, uni: real[i].uni }); }
    if (!Object.prototype.hasOwnProperty.call(sm, "kitOf")) {
      sm.kitOf = (t) => { const k = base.kitOf.call(sm, t); return (t === 0 || t === 1) && plan(sm) ? { ...k, ...S.kits[t] } : k; };
      sm.kitFor = (t, e) => { const k = base.kitFor.call(sm, t, e); return (t === 0 || t === 1) && plan(sm) ? { ...k, ...S.kits[t] } : k; };
    }
    return real;
  };
  const P = WebGL2RenderingContext.prototype, orig = P.texImage2D;
  P.texImage2D = function (...a) {
    try {
      // the men's colours: 256 across, one row per man (18) or per club (2)
      if (a.length === 9 && a[3] === 256 && (a[4] === 18 || a[4] === 2) && a[2] === this.RGBA && a[7] === this.UNSIGNED_BYTE && a[8] instanceof Uint8Array && a[8].length === 1024 * a[4]) {
        const sm = window.smallball, pal = window.smallballView?.atlas?.palette;
        if (!sm) setTimeout(() => { try { if (window.smallball) plan(window.smallball); } catch (_) {} }, 0);
        else if (pal && sm.mode === "watch") {
          const worn = [0, 1].map((t) => sm.kitOf(t)), real = plan(sm), px = a[8], half = a[4] / 2;
          if (real && S.wear.some((w) => w.flipped)) {
            // only repaint rows that are SmallBall's own colours for these two clubs (as it asked for them just now)
            const same = (row, k) => { const w = math.read(k); let n = 0; for (let c = 4; c < pal.length; c++) { const q = math.paint(pal[c], w); if (!q) continue; n++; for (let i = 0; i < 3; i++) if (Math.abs(q[i] - px[(row * 256 + c) * 4 + i]) > 2) return false; } return n > 20; };
            const ok = [0, 1].map((t) => same(t * half, worn[t]) || same(t * half, S.kits[t]));
            if (ok[0] && ok[1]) {
              const out = px.slice();
              for (let r = 0; r < a[4]; r++) for (let c = 4; c < pal.length; c++) { const q = math.paint(pal[c], S.wear[r < half ? 0 : 1]); if (q) out.set(q, (r * 256 + c) * 4); }
              a[8] = out;
            }
          }
        }
      }
    } catch (_) {}
    return orig.apply(this, a);
  };
})();
