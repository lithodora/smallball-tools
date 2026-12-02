// SmallBall Club Kit: 🎈 Bobble heads. Runs in SmallBall's game player and trainer pages before the player starts.
// Small bodies, big heads, just for laughs. It only changes how the men are drawn in this browser tab: nothing in the
// game, its plays or its results changes, and nothing is sent anywhere.
//
// How it works without extra pictures:
//   • SmallBall draws every man from one sprite sheet (window.smallballView.atlas): each animation frame is a small
//     rectangle on the sheet, with the spot under his feet (hx, hy). Both of the player's renderers (WebGL2 and the
//     Canvas2D fallback) draw a man with one call, drawFrom(sheet, kit, source rect, screen rect, alpha).
//   • With bobble heads on, that one call becomes two from the same sheet: the whole man a little smaller (shrunk
//     toward his feet), then just his head, cut from the same frame, drawn bigger on his shoulders. No second copy of
//     the sprites; in WebGL it is one more rectangle in the same batch, so it costs next to nothing.
//   • His head is found once per frame by its cap: the topmost cap-coloured pixels on the sheet (the sheet's base
//     colours, before team colours go on), with a head-sized box under them. Frames with no cap showing (a few
//     poses seen from behind) are drawn as SmallBall drew them.
//   • The renderers aren't reachable from outside the player's code, so this catches each one as it's built: its
//     constructor sets this.viewW, and a one-time hook on that name patches the renderer's drawFrom.
// The ⚙ switch "bobble" (off to start, saved in localStorage "sbx-features"): with it off this installs nothing.
// The 🎈 button beside S · M · L turns heads on and off (localStorage "sbx-bobble" = "1") without a reload.
(() => {
  if (window.__sbxBobble) return; window.__sbxBobble = true;
  // The ⚙ switch itself (saved in sbx-features by the settings page before it reloads), so turning it on or off
  // takes effect on that same reload.
  try { if ((JSON.parse(localStorage.getItem("sbx-features") || "{}") || {}).bobble !== true) return; } catch (_) { return; }
  const KEY = "sbx-bobble";
  const BODY = 0.8, HEAD = 2;              // body shrinks to 80%; the head grows to twice its normal size
  let live = false;
  try { live = localStorage.getItem(KEY) === "1"; } catch (_) {}
  addEventListener("storage", (e) => { if (e.key === KEY) { live = e.newValue === "1"; paint(); } });   // other tabs and Multiview tiles follow

  // ── Heads: found once per sprite frame, from the cap ──
  const heads = new Map();
  let atlas = null, cap = null, frames = null;
  function capColours(pal) {
    const c = new Uint8Array(256);
    for (let v = 1; v < 256; v++) { const p = pal[v]; if (p && p[3] >= 250 && p[2] > p[0] + 50 && p[2] > p[1] + 40) c[v] = 1; }
    return c;
  }
  function headOf(sx, sy) {
    const k = sx * 4096 + sy;
    let h = heads.get(k);
    if (h !== undefined) return h;
    h = null;
    const A = atlas, f = frames.get(k);
    if (f) {
      const W = A.side, I = A.indices, px = (x, y) => I[(f.ay + y) * W + f.ax + x];
      let y0 = -1, x0 = 1e9, x1 = -1;
      for (let y = 0; y < f.h && y0 < 0; y++) for (let x = 0; x < f.w; x++) if (cap[px(x, y)]) { y0 = y; break; }
      if (y0 >= 0) {
        for (let y = y0; y < Math.min(f.h, y0 + 3); y++) for (let x = 0; x < f.w; x++) if (cap[px(x, y)]) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
        // One head size for every frame (5×5 sheet pixels: cap and face), so heads don't pulse as the men move.
        const cx = Math.round((x0 + x1 + 1) / 2), hx0 = Math.max(0, cx - 3), hx1 = Math.min(f.w, hx0 + 5), hy1 = Math.min(f.h, y0 + 5);
        if (hx1 - hx0 >= 3 && hy1 - y0 >= 4 && hy1 < f.h - 4) h = { f, x: hx0, y: y0, w: hx1 - hx0, h: hy1 - y0 };
      }
    }
    heads.set(k, h);
    return h;
  }
  function ready(sheet) {
    const A = window.smallballView && window.smallballView.atlas;
    if (!A || !A.reels || !A.indices || !A.palette) return false;
    if (A !== atlas) {
      atlas = A; heads.clear(); cap = capColours(A.palette);
      frames = new Map();                                       // sheet position → frame (for its feet spot)
      for (const r of A.reels.values()) for (const fs of r.dirs.values()) for (const f of fs) frames.set(f.ax * 4096 + f.ay, f);
    }
    return sheet.width === A.side && sheet.height === A.height;
  }

  // ── Drawing: one man → a smaller man plus a bigger head ──
  function patch(proto) {
    const orig = proto.drawFrom;
    if (typeof orig !== "function" || orig.__sbxBobble) return;
    const draw = function (sheet, kit, sx, sy, sw, sh, dx, dy, dw = sw, dh = sh, alpha = 1) {
      let h = null;
      try { if (live && sw > 0 && sh > 0 && ready(sheet)) h = headOf(sx, sy); } catch (_) { h = null; }
      if (!h) return orig.call(this, sheet, kit, sx, sy, sw, sh, dx, dy, dw, dh, alpha);
      const f = h.f, kx = dw / sw, ky = dh / sh;                 // kx is negative when the man faces the other way
      const fx = dx + f.hx * kx, fy = dy + f.hy * ky;             // his feet on the screen
      orig.call(this, sheet, kit, sx, sy, sw, sh, fx - f.hx * kx * BODY, fy - f.hy * ky * BODY, dw * BODY, dh * BODY, alpha);
      const nx = fx + (h.x + h.w / 2 - f.hx) * kx * BODY;         // his neck after shrinking
      const ny = fy + (h.y + h.h - 1 - f.hy) * ky * BODY;         // (one row down, so the head sits on his shoulders)
      const hw = h.w * kx * HEAD, hh = h.h * ky * HEAD;
      orig.call(this, sheet, kit, sx + h.x, sy + h.y, h.w, h.h, nx - hw / 2, ny - hh, hw, hh, alpha);
    };
    draw.__sbxBobble = true;
    proto.drawFrom = draw;
  }
  // Catch each renderer as it is built (both set this.viewW in their constructors), then step out of the way.
  const NAME = "viewW";
  if (!Object.prototype.hasOwnProperty(NAME)) {
    Object.defineProperty(Object.prototype, NAME, {
      configurable: true,
      set(v) {
        Object.defineProperty(this, NAME, { value: v, writable: true, enumerable: true, configurable: true });
        try { const p = Object.getPrototypeOf(this); if (p && typeof p.drawFrom === "function") patch(p); } catch (_) {}
      },
      get() { return undefined; }
    });
  }

  // ── The 🎈 button beside S · M · L ──
  function paint() {
    for (const b of document.querySelectorAll(".sbx-bobble")) {
      b.setAttribute("aria-pressed", String(live));
      b.title = live ? "Bobble heads are on: click for normal men" : "Bobble heads: small bodies, big heads (only on your screen)";
    }
  }
  function mount() {
    const groups = new Set(Array.from(document.querySelectorAll("[data-size]"), (b) => b.parentElement).filter(Boolean));
    for (const g of groups) {
      if (g.querySelector(".sbx-bobble")) continue;
      const sizes = g.querySelectorAll("[data-size]"), last = sizes[sizes.length - 1];
      const b = last.cloneNode(false);                          // same look as SmallBall's own S · M · L buttons
      b.removeAttribute("data-size"); b.removeAttribute("id"); b.className = (b.className + " sbx-bobble").trim(); b.type = "button";
      b.textContent = "🎈"; b.setAttribute("aria-label", "Bobble heads");
      b.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        live = !live;
        try { localStorage.setItem(KEY, live ? "1" : "0"); } catch (_) {}
        paint();
      });
      last.after(b);
    }
    paint();
    return groups.size > 0;
  }
  let tries = 0;
  const t = setInterval(() => { if ((mount() && tries > 10) || ++tries > 120) clearInterval(t); }, 500);
})();
