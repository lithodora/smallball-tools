// 🔍 Bigger, smoother players in SmallBall's game player and trainer (Club Kit, computer only).
// Runs in the page itself at document_start on /training pages, before SmallBall's game code.
//
// • XL size: SmallBall's player-size buttons (S · M · L, bottom right of the game player) look the size up in a
//   small table, {small, medium, large}. The kit adds an XL button (data-size="sbxxl") and gives that lookup an
//   "sbxxl" answer (1.8×, beside large's 1.4×) without touching SmallBall's code. SmallBall remembers the choice
//   itself (localStorage smallball.size), like its own sizes.
// • Smooth players: SmallBall draws each player from one big sheet of colour numbers (an 8-bit index texture,
//   coloured per club at draw time). At L and XL the kit redraws that sheet at twice the size with Scale2x before
//   it reaches the graphics card, so the bigger players get rounded edges instead of blocky steps. Same art, same
//   colours, same poses; the game never knows.
// Switches: ⚙ → 📰 Games & box scores → 🔍 XL players / ✨ Smooth players (the kit mirrors them to sbx-bigp /
// sbx-smooth here). Off = SmallBall exactly as it ships.
(() => {
  const get = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const XL = "sbxxl", XL_SCALE = 1.8;
  const xlOn = get("sbx-bigp") !== "0";
  if (xlOn) {
    try { if (!Object.prototype.hasOwnProperty(XL)) Object.defineProperty(Object.prototype, XL, { value: XL_SCALE, enumerable: false, configurable: true, writable: false }); } catch (_) {}
    // the XL button sits after L in each size group; added as soon as the group is parsed, so SmallBall's own
    // button wiring (done once, when its code starts) picks it up like S, M and L
    const addXL = () => {
      document.querySelectorAll('[data-size="large"]').forEach((L) => {
        const grp = L.parentElement; if (!grp || grp.querySelector('[data-size="' + XL + '"]')) return;
        const b = L.cloneNode(false); b.textContent = "XL"; b.dataset.size = XL; b.title = "Extra large players (Club Kit)"; b.removeAttribute("id");
        b.setAttribute("aria-pressed", String(get("smallball.size") === XL));
        b.addEventListener("click", () => {   // if SmallBall wired its buttons before this one existed, choose XL the slow way
          setTimeout(() => { if (b.getAttribute("aria-pressed") !== "true") { try { localStorage.setItem("smallball.size", XL); } catch (_) {} location.reload(); } }, 60);
        });
        L.after(b);
      });
    };
    const mo = new MutationObserver(addXL); mo.observe(document, { childList: true, subtree: true });
    addEventListener("load", () => setTimeout(() => { addXL(); mo.disconnect(); }, 3000));
  } else if (get("smallball.size") === XL) { try { localStorage.setItem("smallball.size", "large"); } catch (_) {} }

  // ✨ smooth players: only when the players are drawn bigger than normal (L or XL), where the steps show
  const size = get("smallball.size");
  if (get("sbx-smooth") === "0" || !(size === "large" || (size === XL && xlOn))) return;
  const scale2x = (src, W, H) => {
    const out = new Uint8Array(W * 2 * H * 2), at = (i, j) => src[(j < 0 ? 0 : j >= H ? H - 1 : j) * W + (i < 0 ? 0 : i >= W ? W - 1 : i)];
    for (let j = 0; j < H; j++) {
      const r0 = j * 2 * W * 2, r1 = r0 + W * 2;
      for (let i = 0; i < W; i++) {
        const P = src[j * W + i], A = at(i, j - 1), B = at(i + 1, j), C = at(i - 1, j), D = at(i, j + 1); let p1 = P, p2 = P, p3 = P, p4 = P;
        if (C === A && C !== D && A !== B) p1 = A; if (A === B && A !== C && B !== D) p2 = B; if (D === C && D !== B && C !== A) p3 = C; if (B === D && B !== A && D !== C) p4 = D;
        const o = i * 2; out[r0 + o] = p1; out[r0 + o + 1] = p2; out[r1 + o] = p3; out[r1 + o + 1] = p4;
      }
    }
    return out;
  };
  for (const C of [window.WebGL2RenderingContext]) {
    if (!C) continue;
    const P = C.prototype, orig = P.texImage2D;
    P.texImage2D = function (...a) {
      try {
        // the players' sheet: an R8 colour-number texture, RED / UNSIGNED_BYTE, at least 512 px wide
        if (a.length === 9 && a[2] === this.R8 && a[6] === this.RED && a[7] === this.UNSIGNED_BYTE && a[8] instanceof Uint8Array && a[3] >= 512 && a[3] * 2 <= this.getParameter(this.MAX_TEXTURE_SIZE) && a[4] * 2 <= this.getParameter(this.MAX_TEXTURE_SIZE)) {
          const up = scale2x(a[8], a[3], a[4]);
          this.pixelStorei(this.UNPACK_ALIGNMENT, 1);
          return orig.call(this, a[0], a[1], a[2], a[3] * 2, a[4] * 2, a[5], a[6], a[7], up);
        }
      } catch (_) {}
      return orig.apply(this, a);
    };
  }
})();
