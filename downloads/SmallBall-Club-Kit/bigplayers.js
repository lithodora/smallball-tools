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
// Switches: ⚙ → 📰 Games & box scores → 🔍 XL players / ✨ Smooth players / 🎨 Modern finish (the kit mirrors them
// to sbx-bigp / sbx-smooth / sbx-sprfx here). Off = SmallBall exactly as it ships.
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

  // 🎨 Modern finish (any size): SmallBall colours each player in a tiny shader program (colour number → club
  // palette). The kit hands the graphics card a richer version of that same program: shading blended smoothly
  // between neighbouring shades of the same colour (the outline of the man stays crisp), a soft rim of light on his
  // top-left edges, a thin darker edge bottom-right so he stands off the grass, and a touch more contrast.
  // Same colours, same art; only how each pixel is finished. Off = SmallBall's own program, untouched.
  if (get("sbx-sprfx") !== "0" && window.WebGL2RenderingContext) {
    const FS = `#version 300 es
precision highp float;
in vec2 vUv;
in float vAlpha;
in float vKit;
uniform sampler2D uIndex;
uniform sampler2D uPal;
uniform float uKits;
out vec4 outColor;
vec4 palAt(vec2 uv) { float idx = texture(uIndex, uv).r * 255.0; return texture(uPal, vec2((idx + 0.5) / 256.0, (vKit + 0.5) / uKits)); }
float solid(vec2 uv) { return step(0.9, palAt(uv).a); }
void main() {
  vec2 ts = vec2(textureSize(uIndex, 0)), px = 1.0 / ts;
  vec4 c = palAt(vUv);
  if (c.a < 0.01) discard;
  if (c.a > 0.9) {
    // smooth shading: blend the four nearest texels, but only solid ones close in colour (same shade ramp)
    vec2 p = vUv * ts - 0.5, f = fract(p), b = (floor(p) + 0.5) * px;
    vec4 a0 = palAt(b), a1 = palAt(b + vec2(px.x, 0.0)), a2 = palAt(b + vec2(0.0, px.y)), a3 = palAt(b + px);
    float k0 = (1.0 - f.x) * (1.0 - f.y) * step(0.9, a0.a) * (1.0 - smoothstep(0.12, 0.30, distance(a0.rgb, c.rgb)));
    float k1 = f.x * (1.0 - f.y) * step(0.9, a1.a) * (1.0 - smoothstep(0.12, 0.30, distance(a1.rgb, c.rgb)));
    float k2 = (1.0 - f.x) * f.y * step(0.9, a2.a) * (1.0 - smoothstep(0.12, 0.30, distance(a2.rgb, c.rgb)));
    float k3 = f.x * f.y * step(0.9, a3.a) * (1.0 - smoothstep(0.12, 0.30, distance(a3.rgb, c.rgb)));
    float ks = k0 + k1 + k2 + k3;
    if (ks > 0.001) c.rgb = (a0.rgb * k0 + a1.rgb * k1 + a2.rgb * k2 + a3.rgb * k3) / ks;
    // rim light from the top left, a thin darker edge bottom right, a little more contrast
    float up = 1.0 - solid(vUv - vec2(0.0, px.y)), lf = 1.0 - solid(vUv - vec2(px.x, 0.0));
    float dn = 1.0 - solid(vUv + vec2(0.0, px.y)), rt = 1.0 - solid(vUv + vec2(px.x, 0.0));
    c.rgb += (up * 0.6 + lf * 0.4) * 0.12;
    c.rgb *= 1.0 - max(dn, rt) * 0.35;
    c.rgb = clamp((c.rgb - 0.5) * 1.08 + 0.5, 0.0, 1.0);
  }
  outColor = vec4(c.rgb, c.a * vAlpha);
}`;
    const P = WebGL2RenderingContext.prototype, src0 = P.shaderSource;
    P.shaderSource = function (sh, src) {
      try { if (typeof src === "string" && /uniform\s+sampler2D\s+uIndex/.test(src) && /uniform\s+sampler2D\s+uPal/.test(src) && /out\s+vec4\s+outColor/.test(src) && /in\s+float\s+vKit/.test(src)) return src0.call(this, sh, FS); } catch (_) {}
      return src0.call(this, sh, src);
    };
    // if the richer program ever fails to build on this computer, put SmallBall's back on the next load
    const cs = P.getShaderParameter;
    P.getShaderParameter = function (sh, pn) { const v = cs.call(this, sh, pn); try { if (pn === this.COMPILE_STATUS && v === false && (this.getShaderSource(sh) || "").indexOf("smooth shading") >= 0) localStorage.setItem("sbx-sprfx", "0"); } catch (_) {} return v; };
  }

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
