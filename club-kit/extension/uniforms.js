// 👕 Home and away uniforms in SmallBall's game player (Club Kit, computer only).
// Runs in the page itself at document_start on /training pages, and only touches a game being watched (?watch=…, or
// SmallBall's live feed), never the trainer.
//
// A club has two colours, picked by its owner: cap and uniform. The home club wears them as they are; the away club
// wears them flipped (a red uniform with a white cap travels as a white uniform with a red cap). When the two
// uniforms would look alike, one club wears white: whichever pairing of the clubs' own colours gives a white side,
// or else plain road whites with the club's colour on the cap.
//
// How: SmallBall colours the men from a small texture, one row of 256 colours per man (nine away, then nine home).
// The kit repaints the cap and uniform colours in those rows on their way to the graphics card, and answers the
// player's "what does this club wear?" (kitOf / kitFor) with the nearest colours SmallBall has, so its scoreboard
// and portraits match. Nothing is saved or sent; the clubs' real colours, the game and the result are untouched.
// Rows that don't add up to SmallBall's own colour maths are left alone, so a SmallBall change switches this off.
// Switch: ⚙ → 📺 Game player → 👕 Home and away uniforms (kit.js mirrors it to sbx-unis here).
// One club at a time: the switch in the header of the club's page (kit.js mountUniw, sbx-uni1).
(() => {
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
    // [away, home] as numbers → what each side wears. solo = clubs with one uniform (the switch on the club's page):
    // they always wear their own colours, and the other club makes way when the two look alike.
    const choose = (away, home, solo = [false, false]) => {
      const A = read(away), H = read(home), Af = flip(A), Hf = flip(H);
      if (solo[0]) {
        if (solo[1] || !alike(A, H)) return [A, H];
        return [A, [Hf, whites(H)].find((h) => !alike(A, h) && (isWhite(A) || isWhite(h))) || [road(H, 0.62), road(H, 0.3)].find((h) => !alike(A, h)) || Hf];
      }
      if (!alike(Af, H)) return [Af, H];
      for (const [a, h] of solo[1] ? [[A, H]] : [[A, H], [Af, Hf], [A, Hf]]) if (!alike(a, h) && (isWhite(a) || isWhite(h))) return [a, h];
      return [[whites(A), road(A, 0.62), road(A, 0.3)].find((a) => !alike(a, H)) || Af, H];
    };
    const near = (n, get, want) => { let best = 0, bd = 1e9; const w = lab(want); for (let i = 0; i < n; i++) { const p = lab(get(i)), d = Math.hypot(p[0] - w[0], p[1] - w[1], p[2] - w[2]); if (d < bd) { bd = d; best = i; } } return best; };
    const asKit = (w) => ({ hat: near(256, (i) => read({ hat: i, uni: 0 }).cap, w.cap), uni: near(256, (i) => read({ hat: 0, uni: i }).uni, w.uni) });
    const paint = (c, w) => { const k = kind(c); if (k < 0) return null; const v = hsv(c[0], c[1], c[2])[2], t = k ? w.uni : w.cap; return rgb(t.h, t.s, Math.min(1, v * t.v / (k ? MU : MC))); };
    return { read, choose, alike, isWhite, asKit, paint, kind };
  })();
  if (typeof module !== "undefined" && module.exports) { module.exports = math; return; }

  const get = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  if (get("sbx-unis") === "0" || !window.WebGL2RenderingContext) return;
  if (!/[?&](watch|stream)\b/.test(location.search)) return;
  let one = []; try { one = Object.values(JSON.parse(get("sbx-uni1") || "{}") || {}); } catch (_) {}   // clubs with one uniform, as "hat/uni"
  const S = { key: "", wear: null, kits: null };
  // the clubs' real numbers, straight from the game (under the kit's own answers), and what each side wears
  const plan = (sm) => {
    const base = Object.getPrototypeOf(sm); if (!base || typeof base.kitOf !== "function" || typeof base.kitFor !== "function") return null;
    const real = [0, 1].map((t) => base.kitOf.call(sm, t)); if (!real.every((k) => k && Number.isInteger(k.hat) && Number.isInteger(k.uni))) return null;
    const key = real.map((k) => k.hat + "/" + k.uni).join("|");
    if (key !== S.key) { S.key = key; S.wear = math.choose(real[0], real[1], real.map((k) => one.includes(k.hat + "/" + k.uni))); S.kits = S.wear.map((w, i) => w.flipped ? math.asKit(w) : { hat: real[i].hat, uni: real[i].uni }); }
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
