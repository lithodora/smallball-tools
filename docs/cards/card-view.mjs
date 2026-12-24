// 🃏 Draws a Collector Card (front: cardHtml, back: backHtml). Shared by cards/open/ (Rip page) and cards/trade/ (trade forum).
// Pages must sit two folders under docs/ (sprites and parks are read from ../../realstats/).
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const J = (u) => fetch(u).then((r) => (r.ok ? r.json() : null)).catch(() => null);
const FRAME = (st) => st >= 8 ? ["#ffd34d", "#7a4a00"] : st >= 5 ? ["#9fd8ff", "#1d4e89"] : ["#f0a46b", "#7a3410"];
const SEASON = 486;
// the set's title (Benton, Dec 22: "485 cards title"): the 486 packs carry Season 485 numbers, so the set is named Season 485.
// SEASON stays the data season (pack files, kept-card keys, serials); SET_NAME is only what the cards and page say.
const SET_NAME = 485;
// 🤚 lefties: SmallBall draws a lefty's windup and batting stance mirrored (fielding poses stay as they are), so his card does too.
// hands.json (scripts/hands.mjs) also covers saved cards of men with no counted games, which were saved without their hand.
let HANDS = null; J("../../realstats/hands.json").then((d) => { if (d && d.l) HANDS = new Set(d.l); });
const isLefty = (m) => !!(m.L || (m.nw && HANDS && HANDS.has(+m.id)));
const mirrored = (m) => isLefty(m) && /^(windup|stance|swing)$/.test(m.pose || "");

// smooth sprites (the cards thread's pick: Scale2x ×2 after shrinking the 4× sprite back to 1 px)
const SM = new Map();
// 🎨 the club's own uniform (Slip, Dec 22: "1064's unis are red with white caps"): SmallBall's hat/uni numbers, the same
// recolour SmallBall's game uses (the kit's kitPal): grey pixels are the uniform, the pure red ones the cap and trim.
const HSV = (r, g, b) => { const n = Math.max(r, g, b), m = Math.min(r, g, b), v = n / 255, s = n ? (n - m) / n : 0; let h = 0; if (s) { const l = n - m, c = (n - r) / l, u = (n - g) / l, d = (n - b) / l; h = r === n ? d - u : g === n ? 2 + c - d : 4 + u - c; h /= 6; if (h < 0) h += 1; } return [h, s, v]; };
const RGB = (h, s, v) => { if (!s) { const c = Math.round(v * 255); return [c, c, c]; } const n = (h - Math.floor(h)) * 6, f = n - Math.floor(n), r = v * (1 - s), a = v * (1 - s * f), o = v * (1 - s * (1 - f)), L = (c) => Math.round(c * 255);
  switch (Math.trunc(n)) { case 0: return [L(v), L(o), L(r)]; case 1: return [L(a), L(v), L(r)]; case 2: return [L(r), L(v), L(o)]; case 3: return [L(r), L(a), L(v)]; case 4: return [L(o), L(r), L(v)]; default: return [L(v), L(r), L(a)]; } };
function recolor(d, hu, W) {
  const [hat, uni, knit] = String(hu).split(",").map(Number); if (!(hat >= 0) || !(uni >= 0)) return;
  const hh = (hat & 15) / 15, hs = (hat >> 4 & 15) / 15, uh = (uni & 7) / 7, us = (uni >> 3 & 7) / 7, ua = (uni >> 6 & 3) / 3, memo = new Map();
  const KN = { top: 1e9, bot: -1, torso: 0 };
  if (knit) { for (let k = 0; k < d.length; k += 4) if (d[k + 3] === 255) { const [, s1] = HSV(d[k], d[k + 1], d[k + 2]); if (s1 < 0.07 && Math.max(d[k], d[k + 1], d[k + 2]) > 90) { const y = Math.floor((k >> 2) / W) >> 2; if (y < KN.top) KN.top = y; if (y > KN.bot) KN.bot = y; } }
    KN.torso = Math.round((KN.bot - KN.top) * 0.5); }
  for (let k = 0; k < d.length; k += 4) {
    if (d[k + 3] < 255) continue;
    const key = (d[k] << 16) | (d[k + 1] << 8) | d[k + 2]; let out = memo.get(key);
    if (out === undefined) {
      const [h, s, v] = HSV(d[k], d[k + 1], d[k + 2]);
      out = s < 0.07 ? RGB(uh, ua, Math.min(1, v * (us * 0.7 + 0.5))) : (h < 0.03 || h > 0.97) && s > 0.85 ? RGB(hh, hs, Math.min(1, v * 1.8)) : null;
      memo.set(key, out);
    }
    if (out && knit) {
      // 🧶 Ugly Sweater: the shirt (top part of the uniform) becomes a knit sweater in club colours:
      // a hat-colour collar, a white band with a zigzag across the chest, and snow dots; the pants stay as they are
      const [h, s0, v] = HSV(d[k], d[k + 1], d[k + 2]), px = ((k >> 2) % W) >> 2, py = Math.floor((k >> 2) / W) >> 2;
      if (s0 < 0.07 && py <= KN.top + KN.torso) {
        const r = py - KN.top, c = Math.max(3, Math.round(KN.torso * 0.5)), sh = Math.min(1, 0.55 + v * 0.55);
        const U = RGB(uh, Math.max(ua, 0.8), Math.min(1, sh * (us * 0.4 + 0.55))), Hc = RGB(hh, Math.max(hs, 0.7), Math.min(1, sh)), Wh = RGB(0, 0, Math.min(1, 0.75 + v * 0.3));
        out = r <= 0 ? Hc : r === c - 1 || r === c + 1 ? Wh : r === c ? (px % 2 ? Hc : Wh) : (r % 3 === 1 && (px + r) % 4 === 0) ? Wh : U;
      }
    }
    if (out) { d[k] = out[0]; d[k + 1] = out[1]; d[k + 2] = out[2]; }
  }
}
function smooth(src, hu) {
  const K = src + (hu ? "#" + hu : "");
  if (SM.has(K)) return SM.get(K);
  const pr = new Promise((ok) => { const img = new Image(); img.onload = () => { try {
    const W = img.naturalWidth, H = img.naturalHeight, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    const id0 = x.getImageData(0, 0, W, H); if (hu) recolor(id0.data, hu, W);
    let a = new Uint32Array(id0.data.buffer.slice(0)), w = W, h = H;
    for (const f of [4, 2]) { if (W % f || H % f) continue; let same = true;
      for (let j = 0; j < H && same; j++) for (let i = 0; i < W; i++) if (a[j * W + i] !== a[(j - j % f) * W + (i - i % f)]) { same = false; break; }
      if (same) { w = W / f; h = H / f; const d = new Uint32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) d[j * w + i] = a[j * f * W + i * f]; a = d; break; } }
    for (let k = 0; k < a.length; k++) { const al = a[k] >>> 24; if (al > 0 && al < 200 && (a[k] & 0xffffff) === 0) a[k] = 0; }
    for (let pass = 0; pass < 2; pass++) {
      const o = new Uint32Array(w * h * 4), at = (i, j) => a[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const P = at(i, j), A = at(i, j - 1), B = at(i + 1, j), L = at(i - 1, j), D = at(i, j + 1); let p1 = P, p2 = P, p3 = P, p4 = P;
        if (L === A && L !== D && A !== B) p1 = A; if (A === B && A !== L && B !== D) p2 = B; if (D === L && D !== B && L !== A) p3 = L; if (B === D && B !== A && D !== L) p4 = D;
        const k = j * 4 * w + i * 2; o[k] = p1; o[k + 1] = p2; o[k + w * 2] = p3; o[k + w * 2 + 1] = p4;
      }
      a = o; w *= 2; h *= 2;
    }
    const c2 = document.createElement("canvas"); c2.width = w; c2.height = h; c2.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(a.buffer), w, h), 0, 0);
    ok(c2.toDataURL("image/png"));
  } catch (_) { ok(src); } }; img.onerror = () => ok(src); img.src = src; });
  SM.set(K, pr); return pr;
}
const smoothIn = (root) => tint(root) || root.querySelectorAll("img.cc-spr,img.bt-spr,img.lz-man").forEach((im) => { const s = im.getAttribute("src"); if (/^data:/.test(s)) return;
  (im.dataset.club ? CCOL.then((C) => (C[im.dataset.club] || []).join(",") || undefined) : Promise.resolve(im.dataset.hu)).then((hu) => smooth(s, hu)).then((u) => { if (im.isConnected) im.src = u; }); });

// Card numbers (players' feedback, Dec 22): real season totals while a man has under 10 games, per game from 10 on, and
// always from ONE pool of games: Good matches+ only once he has 5 of them (pack gm: 1), else all games. Never mixed.
const POOL = ["All games", "Good matches+", "Pro League"];
const f3 = (v) => v == null ? "—" : v.toFixed(3).replace(/^0/, "");
const VIS_SVG = {
santa: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 52" shape-rendering="crispEdges"><rect x="2" y="0" width="4" height="2" fill="#2a0f12"/><rect x="24" y="0" width="6" height="2" fill="#2a0f12"/><rect x="30" y="0" width="4" height="2" fill="#ffffff"/><rect x="34" y="0" width="2" height="2" fill="#2a0f12"/><rect x="0" y="2" width="2" height="2" fill="#2a0f12"/><rect x="2" y="2" width="2" height="2" fill="#e0a660"/><rect x="4" y="2" width="2" height="2" fill="#b5793a"/><rect x="6" y="2" width="2" height="2" fill="#2a0f12"/><rect x="22" y="2" width="2" height="2" fill="#2a0f12"/><rect x="24" y="2" width="6" height="2" fill="#d62828"/><rect x="30" y="2" width="4" height="2" fill="#ffffff"/><rect x="34" y="2" width="2" height="2" fill="#cfd6de"/><rect x="36" y="2" width="2" height="2" fill="#2a0f12"/><rect x="0" y="4" width="2" height="2" fill="#2a0f12"/><rect x="2" y="4" width="2" height="2" fill="#e0a660"/><rect x="4" y="4" width="4" height="2" fill="#b5793a"/><rect x="8" y="4" width="2" height="2" fill="#2a0f12"/><rect x="20" y="4" width="2" height="2" fill="#2a0f12"/><rect x="22" y="4" width="8" height="2" fill="#d62828"/><rect x="30" y="4" width="2" height="2" fill="#9e1b1b"/><rect x="32" y="4" width="2" height="2" fill="#cfd6de"/><rect x="34" y="4" width="2" height="2" fill="#2a0f12"/><rect x="0" y="6" width="2" height="2" fill="#2a0f12"/><rect x="2" y="6" width="2" height="2" fill="#e0a660"/><rect x="4" y="6" width="6" height="2" fill="#b5793a"/><rect x="10" y="6" width="2" height="2" fill="#2a0f12"/><rect x="18" y="6" width="2" height="2" fill="#2a0f12"/><rect x="20" y="6" width="10" height="2" fill="#d62828"/><rect x="30" y="6" width="2" height="2" fill="#9e1b1b"/><rect x="32" y="6" width="2" height="2" fill="#2a0f12"/><rect x="2" y="8" width="2" height="2" fill="#2a0f12"/><rect x="4" y="8" width="2" height="2" fill="#e0a660"/><rect x="6" y="8" width="4" height="2" fill="#b5793a"/><rect x="10" y="8" width="2" height="2" fill="#2a0f12"/><rect x="16" y="8" width="2" height="2" fill="#2a0f12"/><rect x="18" y="8" width="12" height="2" fill="#d62828"/><rect x="30" y="8" width="2" height="2" fill="#9e1b1b"/><rect x="32" y="8" width="2" height="2" fill="#2a0f12"/><rect x="4" y="10" width="2" height="2" fill="#2a0f12"/><rect x="6" y="10" width="4" height="2" fill="#b5793a"/><rect x="10" y="10" width="2" height="2" fill="#2a0f12"/><rect x="14" y="10" width="2" height="2" fill="#2a0f12"/><rect x="16" y="10" width="18" height="2" fill="#ffffff"/><rect x="34" y="10" width="2" height="2" fill="#2a0f12"/><rect x="6" y="12" width="2" height="2" fill="#2a0f12"/><rect x="8" y="12" width="2" height="2" fill="#b5793a"/><rect x="10" y="12" width="2" height="2" fill="#2a0f12"/><rect x="14" y="12" width="2" height="2" fill="#2a0f12"/><rect x="16" y="12" width="18" height="2" fill="#cfd6de"/><rect x="34" y="12" width="2" height="2" fill="#2a0f12"/><rect x="6" y="14" width="2" height="2" fill="#2a0f12"/><rect x="8" y="14" width="2" height="2" fill="#b5793a"/><rect x="10" y="14" width="2" height="2" fill="#2a0f12"/><rect x="16" y="14" width="2" height="2" fill="#2a0f12"/><rect x="18" y="14" width="14" height="2" fill="#f4c29c"/><rect x="32" y="14" width="2" height="2" fill="#2a0f12"/><rect x="8" y="16" width="2" height="2" fill="#2a0f12"/><rect x="10" y="16" width="2" height="2" fill="#b5793a"/><rect x="12" y="16" width="2" height="2" fill="#2a0f12"/><rect x="16" y="16" width="2" height="2" fill="#2a0f12"/><rect x="18" y="16" width="2" height="2" fill="#f4c29c"/><rect x="20" y="16" width="2" height="2" fill="#222"/><rect x="22" y="16" width="6" height="2" fill="#f4c29c"/><rect x="28" y="16" width="2" height="2" fill="#222"/><rect x="30" y="16" width="2" height="2" fill="#f4c29c"/><rect x="32" y="16" width="2" height="2" fill="#2a0f12"/><rect x="8" y="18" width="2" height="2" fill="#2a0f12"/><rect x="10" y="18" width="2" height="2" fill="#b5793a"/><rect x="12" y="18" width="2" height="2" fill="#2a0f12"/><rect x="16" y="18" width="2" height="2" fill="#2a0f12"/><rect x="18" y="18" width="2" height="2" fill="#ef7b84"/><rect x="20" y="18" width="4" height="2" fill="#f4c29c"/><rect x="24" y="18" width="2" height="2" fill="#ef7b84"/><rect x="26" y="18" width="4" height="2" fill="#f4c29c"/><rect x="30" y="18" width="2" height="2" fill="#ef7b84"/><rect x="32" y="18" width="2" height="2" fill="#2a0f12"/><rect x="8" y="20" width="2" height="2" fill="#2a0f12"/><rect x="10" y="20" width="2" height="2" fill="#b5793a"/><rect x="12" y="20" width="4" height="2" fill="#2a0f12"/><rect x="16" y="20" width="18" height="2" fill="#ffffff"/><rect x="34" y="20" width="2" height="2" fill="#2a0f12"/><rect x="6" y="22" width="2" height="2" fill="#2a0f12"/><rect x="8" y="22" width="2" height="2" fill="#d62828"/><rect x="10" y="22" width="4" height="2" fill="#f4c29c"/><rect x="14" y="22" width="2" height="2" fill="#2a0f12"/><rect x="16" y="22" width="18" height="2" fill="#ffffff"/><rect x="34" y="22" width="2" height="2" fill="#2a0f12"/><rect x="6" y="24" width="2" height="2" fill="#2a0f12"/><rect x="8" y="24" width="2" height="2" fill="#d62828"/><rect x="10" y="24" width="4" height="2" fill="#f4c29c"/><rect x="14" y="24" width="4" height="2" fill="#d62828"/><rect x="18" y="24" width="14" height="2" fill="#ffffff"/><rect x="32" y="24" width="2" height="2" fill="#d62828"/><rect x="34" y="24" width="2" height="2" fill="#9e1b1b"/><rect x="36" y="24" width="2" height="2" fill="#2a0f12"/><rect x="6" y="26" width="2" height="2" fill="#2a0f12"/><rect x="8" y="26" width="12" height="2" fill="#d62828"/><rect x="20" y="26" width="10" height="2" fill="#ffffff"/><rect x="30" y="26" width="4" height="2" fill="#d62828"/><rect x="34" y="26" width="4" height="2" fill="#9e1b1b"/><rect x="38" y="26" width="2" height="2" fill="#2a0f12"/><rect x="8" y="28" width="2" height="2" fill="#2a0f12"/><rect x="10" y="28" width="12" height="2" fill="#d62828"/><rect x="22" y="28" width="6" height="2" fill="#ffffff"/><rect x="28" y="28" width="4" height="2" fill="#d62828"/><rect x="32" y="28" width="6" height="2" fill="#9e1b1b"/><rect x="38" y="28" width="2" height="2" fill="#2a0f12"/><rect x="8" y="30" width="2" height="2" fill="#2a0f12"/><rect x="10" y="30" width="10" height="2" fill="#d62828"/><rect x="20" y="30" width="4" height="2" fill="#ffffff"/><rect x="24" y="30" width="6" height="2" fill="#d62828"/><rect x="30" y="30" width="8" height="2" fill="#9e1b1b"/><rect x="38" y="30" width="2" height="2" fill="#2a0f12"/><rect x="8" y="32" width="2" height="2" fill="#2a0f12"/><rect x="10" y="32" width="10" height="2" fill="#d62828"/><rect x="20" y="32" width="4" height="2" fill="#ffffff"/><rect x="24" y="32" width="6" height="2" fill="#d62828"/><rect x="30" y="32" width="4" height="2" fill="#9e1b1b"/><rect x="34" y="32" width="4" height="2" fill="#f4c29c"/><rect x="38" y="32" width="2" height="2" fill="#2a0f12"/><rect x="8" y="34" width="2" height="2" fill="#2a0f12"/><rect x="10" y="34" width="10" height="2" fill="#d62828"/><rect x="20" y="34" width="4" height="2" fill="#ffffff"/><rect x="24" y="34" width="6" height="2" fill="#d62828"/><rect x="30" y="34" width="4" height="2" fill="#9e1b1b"/><rect x="34" y="34" width="4" height="2" fill="#2a0f12"/><rect x="8" y="36" width="2" height="2" fill="#2a0f12"/><rect x="10" y="36" width="10" height="2" fill="#222"/><rect x="20" y="36" width="4" height="2" fill="#ffd23f"/><rect x="24" y="36" width="10" height="2" fill="#222"/><rect x="34" y="36" width="2" height="2" fill="#2a0f12"/><rect x="8" y="38" width="2" height="2" fill="#2a0f12"/><rect x="10" y="38" width="10" height="2" fill="#d62828"/><rect x="20" y="38" width="4" height="2" fill="#ffffff"/><rect x="24" y="38" width="6" height="2" fill="#d62828"/><rect x="30" y="38" width="4" height="2" fill="#9e1b1b"/><rect x="34" y="38" width="2" height="2" fill="#2a0f12"/><rect x="8" y="40" width="2" height="2" fill="#2a0f12"/><rect x="10" y="40" width="10" height="2" fill="#d62828"/><rect x="20" y="40" width="4" height="2" fill="#ffffff"/><rect x="24" y="40" width="6" height="2" fill="#d62828"/><rect x="30" y="40" width="4" height="2" fill="#9e1b1b"/><rect x="34" y="40" width="2" height="2" fill="#2a0f12"/><rect x="8" y="42" width="2" height="2" fill="#2a0f12"/><rect x="10" y="42" width="20" height="2" fill="#ffffff"/><rect x="30" y="42" width="4" height="2" fill="#cfd6de"/><rect x="34" y="42" width="2" height="2" fill="#2a0f12"/><rect x="10" y="44" width="2" height="2" fill="#2a0f12"/><rect x="12" y="44" width="8" height="2" fill="#d62828"/><rect x="20" y="44" width="4" height="2" fill="#2a0f12"/><rect x="24" y="44" width="2" height="2" fill="#d62828"/><rect x="26" y="44" width="6" height="2" fill="#9e1b1b"/><rect x="32" y="44" width="2" height="2" fill="#2a0f12"/><rect x="10" y="46" width="2" height="2" fill="#2a0f12"/><rect x="12" y="46" width="8" height="2" fill="#d62828"/><rect x="20" y="46" width="4" height="2" fill="#2a0f12"/><rect x="24" y="46" width="2" height="2" fill="#d62828"/><rect x="26" y="46" width="6" height="2" fill="#9e1b1b"/><rect x="32" y="46" width="2" height="2" fill="#2a0f12"/><rect x="8" y="48" width="2" height="2" fill="#2a0f12"/><rect x="10" y="48" width="10" height="2" fill="#222"/><rect x="20" y="48" width="4" height="2" fill="#2a0f12"/><rect x="24" y="48" width="10" height="2" fill="#222"/><rect x="34" y="48" width="2" height="2" fill="#2a0f12"/><rect x="8" y="50" width="2" height="2" fill="#2a0f12"/><rect x="10" y="50" width="10" height="2" fill="#222"/><rect x="20" y="50" width="4" height="2" fill="#2a0f12"/><rect x="24" y="50" width="10" height="2" fill="#222"/><rect x="34" y="50" width="2" height="2" fill="#2a0f12"/></svg>`,
snow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 52"><circle cx="20" cy="41" r="10.5" fill="#f4fbff" stroke="#bcd7ea"/><circle cx="20" cy="25" r="8" fill="#f4fbff" stroke="#bcd7ea"/><circle cx="20" cy="13" r="6.5" fill="#f4fbff" stroke="#bcd7ea"/>
<path d="M12 24 L3 18 M28 24 L35 19" stroke="#6b4226" stroke-width="1.8"/><path d="M33 13 a5 5 0 1 1 0 10 h-3 v-10z" fill="#8b5a2b"/>
<path d="M13 19 h14 v3.5 h-14z M23 22 h3.5 v8 h-3.5z" fill="#d62828"/><circle cx="20" cy="27" r="1.1" fill="#222"/><circle cx="20" cy="31" r="1.1" fill="#222"/>
<circle cx="17.5" cy="12" r="1" fill="#222"/><circle cx="22.5" cy="12" r="1" fill="#222"/><path d="M20 14 L27 15 L20 16Z" fill="#f28c28"/>
<path d="M13 9 Q20 1 27 9 Z" fill="#1d4e89"/><rect x="20" y="7.5" width="10" height="2.4" rx="1.2" fill="#1d4e89"/></svg>`,
comet: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 52"><path d="M14 10 L9 2 M11 6 L6 5 M26 10 L31 2 M29 6 L34 5" stroke="#7a5230" stroke-width="2.2" stroke-linecap="round"/>
<rect x="11" y="30" width="20" height="13" rx="6" fill="#9b6a3f"/><rect x="12" y="41" width="4" height="10" fill="#7a5230"/><rect x="26" y="41" width="4" height="10" fill="#7a5230"/>
<path d="M16 30 Q14 20 20 18 Q26 20 24 30Z" fill="#9b6a3f"/><ellipse cx="20" cy="16" rx="7" ry="6.5" fill="#a8744a"/><ellipse cx="20" cy="20" rx="4.5" ry="3" fill="#d9b48c"/><circle cx="20" cy="18.6" r="1.6" fill="#3b2516"/>
<circle cx="17" cy="14.5" r="1" fill="#222"/><circle cx="23" cy="14.5" r="1" fill="#222"/>
<path d="M13 11 Q20 4 27 11 Z" fill="#2d6a4f"/><rect x="20" y="9.5" width="9" height="2.4" rx="1.2" fill="#2d6a4f"/>
<circle cx="34" cy="31" r="5" fill="#fffbe6"/><circle cx="34" cy="31" r="7.5" fill="#fff3a0" opacity=".35"/><path d="M31 28 q3 3 0 6 M37 28 q-3 3 0 6" stroke="#d62828" stroke-width=".9" fill="none"/></svg>`,
cookies: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 52"><rect x="26" y="22" width="10" height="20" rx="2" fill="#e8f4ff" stroke="#9cc3e0"/><rect x="27" y="26" width="8" height="15" fill="#fff"/><ellipse cx="31" cy="22.5" rx="5" ry="1.5" fill="#fff" stroke="#9cc3e0"/>
<ellipse cx="17" cy="44" rx="15" ry="4.5" fill="#fff" stroke="#4a7fb0" stroke-width="1.5"/><ellipse cx="17" cy="43" rx="11" ry="3" fill="#e9f2fa"/>
<circle cx="11" cy="38" r="5.5" fill="#c98a4b" stroke="#9a6430"/><circle cx="22" cy="38.5" r="5.5" fill="#d4975a" stroke="#9a6430"/><circle cx="16.5" cy="33" r="5.5" fill="#c98a4b" stroke="#9a6430"/>
<circle cx="9.5" cy="37" r="1" fill="#3b2516"/><circle cx="12.5" cy="39.5" r="1" fill="#3b2516"/><circle cx="21" cy="37" r="1" fill="#3b2516"/><circle cx="24" cy="40" r="1" fill="#3b2516"/><circle cx="15" cy="32" r="1" fill="#3b2516"/><circle cx="18" cy="34.5" r="1" fill="#3b2516"/></svg>`};
const VIS_NAME = { santa: "Santa Small", snow: "Snowball Sam", comet: "Comet", cookies: "Cookies & Milk" };
const VIS_ICON = { santa: "🎅", snow: "⛄", comet: "🦌", cookies: "🍪" };
const VIS = {};   // our own holiday visitors, drawn small and blown up like SmallBall's own sprites
const visReady = Promise.all(Object.entries(VIS_SVG).map(([k, svg]) => new Promise((ok) => { const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); c.width = 30; c.height = 39; c.getContext("2d").drawImage(im, 0, 0, 30, 39); VIS[k] = c.toDataURL(); ok(); }; im.onerror = ok; im.src = "data:image/svg+xml," + encodeURIComponent(svg); })));
const LIGHTS = (() => {   // 🎄 a string of big glowing bulbs across the top of the card (Slip: "Christmas lights")
  const C = ["#ff3b3b", "#ffd60a", "#2bff88", "#3fb8ff", "#ff5ad5", "#ff8c1a"];
  let d = '<svg class="cc-xl" viewBox="0 0 280 46" preserveAspectRatio="none"><path d="M2 8 Q36 30 70 12 T140 12 T210 12 T278 8" stroke="#14301f" stroke-width="2.4" fill="none"/>';
  for (let i = 0; i < 10; i++) { const x = 16 + i * 27.5, y = 14 + 7 * Math.abs(Math.sin((x / 70) * Math.PI)) * 0.9, c = C[i % C.length];
    d += `<g class="bl b${i % 3}"><rect x="${x - 3}" y="${y - 6}" width="6" height="5" rx="1" fill="#2b2b2b"/><circle cx="${x}" cy="${y + 7}" r="13" fill="${c}" opacity=".3"/><ellipse cx="${x}" cy="${y + 6}" rx="5.5" ry="7.5" fill="${c}"/><ellipse cx="${x - 1.8}" cy="${y + 3.5}" rx="1.7" ry="2.5" fill="#fff" opacity=".8"/></g>`; }
  return d + "</svg>"; })();
// 🎨 each club's own colours, read from its logo (SmallBall.club's shared logos), so two clubs' cards never look alike
const BOTL = "https://smallball-bot.bamafan425.workers.dev/logos/";
const LOGOS = J(BOTL + "index.json").then((o) => o || {});
const COL = new Map();
function clubCol(t) {
  if (COL.has(t)) return COL.get(t);
  const pr = LOGOS.then((L) => !L[t] ? null : new Promise((ok) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { try {
    const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d"); x.drawImage(im, 0, 0, 32, 32); const d = x.getImageData(0, 0, 32, 32).data, bins = {};
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx - mn < 40 || mx < 50 || mn > 225) continue;
      const k = (r >> 5) + "," + (g >> 5) + "," + (b >> 5); (bins[k] = bins[k] || [0, 0, 0, 0]); bins[k][0]++; bins[k][1] += r; bins[k][2] += g; bins[k][3] += b; }
    const top = Object.values(bins).sort((a, b) => b[0] - a[0]).map((v) => [v[1] / v[0], v[2] / v[0], v[3] / v[0]]);
    if (!top.length) return ok({ logo: im.src });
    const far = top.find((c2) => Math.abs(c2[0] - top[0][0]) + Math.abs(c2[1] - top[0][1]) + Math.abs(c2[2] - top[0][2]) > 120) || top[0].map((v) => v * 0.45);
    const hex = (c2) => "#" + c2.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
    const lum = (c2) => c2[0] * 0.3 + c2[1] * 0.59 + c2[2] * 0.11, [a, b2] = lum(top[0]) >= lum(far) ? [top[0], far] : [far, top[0]];
    ok({ f1: hex(a), f2: hex(b2.map((v) => v * 0.75)), logo: im.src });
  } catch (_) { ok(null); } }; im.onerror = () => ok(null); im.src = BOTL + t + ".png?v=" + L[t]; }));
  COL.set(t, pr); return pr;
}
const initials = (n) => String(n || "?").replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "SB";
function tint(root) {
  root.querySelectorAll("[data-ct]").forEach((el) => clubCol(el.dataset.ct).then((c) => { if (!c || !el.isConnected) return;
    if (c.f1 && !/par-/.test(el.className)) { el.style.setProperty("--f1", c.f1); el.style.setProperty("--f2", c.f2); }
    const lg = el.querySelector(".cc-logo, .lg-em.mono"); if (lg) { lg.classList.remove("mono"); lg.textContent = ""; lg.style.backgroundImage = `url(${c.logo})`; }
  }));
  visReady.then(() => root.querySelectorAll("img.cc-vis[data-v]").forEach((im) => { if (VIS[im.dataset.v]) { im.src = VIS[im.dataset.v]; im.removeAttribute("data-v"); } }));
}
const PAR = { ref: "Refractor", gold: "Gold /50", holo: "Holo", one: "1 of 1", star: "🌟 Christmas Star", hawt: "🌭 HAWT DOG", dog: "🌭 Hot Dog", sweater: "🧶 Ugly Sweater" };
const ED = { xmas: " · 🎄 Christmas edition", preview: " · ⭐ Kept from a preview pack", hill: " · ⛰ Hill edition", mini: " · 🎟 Tournament mini pack", legends: " · 🏆 Legends" };
// Backs are always the same size as the front: squeeze the extras when there are many.
function fitBack(root) { root.querySelectorAll(".cb-in").forEach((i) => { if (i.scrollHeight > i.clientHeight + 1) i.classList.add("tight"); }); }
function backHtml(m, club) {
  if (m.kind === "wrap") return `<div class="cb" style="--f1:#0f5132;--f2:#0b3a24"><div class="cb-in"><div class="cb-hd"><div class="cb-no">🧝</div><div><div class="cb-nm">Still wrapped</div><div class="cb-sub">The elves mixed up the packs</div></div></div>
    <div class="cb-bd"><div class="cb-best">One of your own men is in here. As soon as another owner rips their pack, the elves swap him for one of theirs. If nobody comes within a day, he goes home to you.</div></div><div class="cb-ft">SmallBall.club Collector Cards</div></div></div>`;
  if (m.kind === "tour" || m.kind === "tph") return `<div class="cb" style="--f1:#c8901c;--f2:#132a52"><div class="cb-in"><div class="cb-hd"><div class="cb-no">🎟</div><div><div class="cb-nm">${esc(m.kind === "tour" ? (m.club || {}).n || m.n : m.n)}</div><div class="cb-sub">${esc(m.tour || "")}</div></div></div>
    <div class="cb-bd"><div class="cb-best">${m.kind === "tour" ? "Only clubs entered in this tournament get this card. Its record and path fill in as the matches are decided." : "This card becomes a real player once the tournament's games are in, and keeps changing to the best one until your run is over. It can be traded after that."}</div>
      <div class="cb-fact">${m.mint ? `Serial #${m.mint}: no other card has this number.` : ""}</div><div class="cb-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎟 Tournament edition</div></div></div></div>`;
  if (m.kind === "gift" && (m.g === "lefty" || m.g === "park")) { const L = m.g === "lefty", no = L ? m.leftyNo : m.parkNo, of = m.of || (L ? 3 : 5);
    return `<div class="cb" style="--f1:${L ? "#1d4e89" : "#2f6b2f"};--f2:${L ? "#0b2340" : "#143314"}"><div class="cb-in"><div class="cb-hd"><div class="cb-no">${L ? "🎅" : "🏟"}</div><div><div class="cb-nm">${L ? "Lefty Santa Small" : "Stadium"}</div><div class="cb-sub">No. ${no} of ${of} · Christmas edition</div></div></div>
    <div class="cb-bd"><div class="cb-best">Redeem it under <b>My binder</b> on the Rip page: pick your club${L ? " and a skill" : ""}, and Slip sends a real ${L ? "Quick Train ticket" : "SmallBall stadium item"} to it by hand. Or regift it. Only ${of} of these exist.</div>
      <div class="cb-fact">${m.mint ? `Serial #${m.mint}: no other card has this number.` : ""}</div><div class="cb-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition</div></div></div></div>`; }
  if (m.kind === "gift" && m.g === "tk") return `<div class="cb" style="--f1:#c8901c;--f2:#14284f"><div class="cb-in"><div class="cb-hd"><div class="cb-no">🎟</div><div><div class="cb-nm">${esc(m.n)}</div><div class="cb-sub">${esc(TK_TOP(m).replace(/^\S+ /, ""))}${m.tour ? " · " + esc(m.tour) : ""}</div></div></div>
    <div class="cb-bd"><div class="cb-best">Redeem it under <b>My binder</b> on the Rip page: pick your club, and Slip sends the real ticket to it by hand. Or regift it to someone else.${m.by ? ` Donated by <b>${esc(m.by)}</b>.` : ""}</div>
    </div><div class="cb-ft">SmallBall.club Collector Cards${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div></div></div>`;
  if (m.kind === "gift" && m.g === "dt") return `<div class="cb" style="--f1:#c8901c;--f2:#5a3a00"><div class="cb-in"><div class="cb-hd"><div class="cb-no">🏆</div><div><div class="cb-nm">Golden Deluxe Trainer</div><div class="cb-sub">No. ${m.dtNo} of ${m.of || 3} · Christmas edition</div></div></div>
    <div class="cb-bd"><div class="cb-best">🎁 A Christmas gift from Slip. Redeem it under <b>My binder</b> on the Rip page: pick your club, and Slip sends a real SmallBall Deluxe Trainer to it by hand. Only ${m.of || 3} of these exist.</div>
      <div class="cb-fact">${m.mint ? `Serial #${m.mint}: no other card has this number.` : ""}</div><div class="cb-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition</div></div></div></div>`;
  if (m.kind === "gift" || m.kind === "bat") return `<div class="cb" style="--f1:#d62828;--f2:#0f5132"><div class="cb-in"><div class="cb-hd"><div class="cb-no">${esc(m.kind === "gift" ? m.id : "🍪")}</div><div><div class="cb-nm">${esc(m.kind === "gift" ? "Santa's Gift" : "Cookies & Milk")}</div><div class="cb-sub">${esc((m.club || club || {}).n || "")} · Christmas edition</div></div></div>
    <div class="cb-bd"><div class="cb-best">${m.kind === "gift" ? "Redeem it under <b>My binder</b> on this page: pick your club and the skill you'd like, and Slip sends a real Quick Train ticket from the Prize Vault. One per person, " + (m.of || 10) + " in all." : "The club's battery: <b>" + esc((m.p || {}).n) + "</b> pitching and <b>" + esc((m.c || {}).n) + "</b> catching. Cookies and milk: better together."}</div>
      <div class="cb-fact">${m.mint ? `Serial #${m.mint}: no other card has this number.` : ""}</div><div class="cb-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition</div></div></div></div>`;
  if (m.kind === "leg") return `<div class="cb" style="--f1:#a24fff;--f2:#2b1f5c"><div class="cb-in"><div class="cb-hd"><div class="cb-no">${esc(m.no)}</div><div><div class="cb-nm">${esc(m.n)}</div><div class="cb-sub">${esc(m.set)} · ${esc(m.when || "")}</div></div></div>
    <div class="cb-bd"><div class="cb-best"><span class="cb-k">The story</span><br><b>${esc(m.line)}</b>${m.tag ? " · " + esc(m.tag) : ""}</div>${m.owner ? `<div class="cb-fact">Owner: <b>${esc(m.owner)}</b></div>` : ""}${m.club && m.club.t ? `<div class="cb-fact">Club #${m.club.t}</div>` : ""}
      <div class="cb-fact">${m.mint ? `Serial #${m.mint}: no other card has this number.` : ""}</div>
      <div class="cb-ft">SmallBall.club Collector Cards · 🏆 Legends · ${esc(m.no)}<br>${m.set === "SBSN Booth" ? "Catch the cast on SBSN: twitch.tv and the Community Channel." : "Club history from hogziller's SmallBall Record Book. Thanks, hogziller!"}</div></div></div></div>`;
  const F = FRAME(club.st), b = m.b || {}, g = m.g, row = (l, a) => `<tr><td>${l}</td>${a.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`;
  const t = m.pit
    ? `<tr><th></th><th>G</th><th>IP</th><th>W-L</th><th>K</th><th>BB</th><th>H</th><th>HR</th><th>RA/9</th></tr>` +
      row("Season", [g, b.ip, m.s.w + "-" + m.s.l, b.k, b.bb, b.h, b.hr, m.s.ra9 == null ? "—" : m.s.ra9.toFixed(2)])
    : `<tr><th></th><th>G</th><th>AB</th><th>H</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>BB</th><th>K</th></tr>` +
      row("Season", [g, b.ab, b.h, b.b2, b.b3, b.hr, b.rbi, b.bb, b.k]);
  const rates = m.pit ? `WHIP <b>${b.whip == null ? "—" : b.whip.toFixed(2)}</b> · ${b.k ?? m.s.k} K in ${b.ip ?? m.s.ip} innings`
    : `AVG <b>${f3(m.s.avg)}</b> · OBP <b>${f3(b.obp)}</b> · SLG <b>${f3(b.slg)}</b> · OPS <b>${f3(m.s.ops)}</b>`;
  const pool = m.g ? [`All ${m.g} of his games (not yet 5 Good matches+ or Pro League games)`, `🤝 Good matches+ games only: ${m.g} of his ${m.ga || m.g}`, `⭐ Pro League games only: ${m.g} of his ${m.ga || m.g} (not yet 5 Good matches+)`][m.gm || 0] : "";
  const poolX = m.cx ? ` · his ${m.cx} walk-season game${m.cx > 1 ? "s" : ""} at Centennial Field left out` : "";
  const facts = [m.par === "hawt" ? `🌭 HAWT DOG No. ${m.hawtNo} of ${m.hawtOf || 12}: the rarest card in the set. Only ${m.hawtOf || 12} exist this season.` : "", m.par === "star" ? `🌟 Christmas Star No. ${m.starNo}: the super mega hit for ripping all your Christmas packs.` : "", m.mint ? `Serial #${m.mint}: no other card has this number.` : "", m.vis ? `Holiday visitor: ${VIS_NAME[m.vis]} dropped by for this card.` : "", m.par === "one" ? `The only one: ${esc(club.n)}’s 1 of 1.` : "", m.nw && m.rc ? "Rookie card: brand new to SmallBall, no counted games yet." : m.nw ? "New on the roster: no counted games for this club yet this season." : m.rc ? "Rookie card: his first season in SmallBall." : "", isLefty(m) ? (m.pit ? "Throws left." : "Bats left.") : ""].filter(Boolean).join(" ");
  const best = m.best ? `<div class="cb-best"><span class="cb-k">Best game</span><br><b>${esc(m.best.t)}</b> ${m.best.home ? "vs" : "at"} ${esc(m.best.vs)} · <a href="https://play.smallball.com/#/games/${m.best.g}" target="_blank" rel="noopener" onclick="event.stopPropagation()">watch it</a></div>` : "";
  return `<div class="cb" style="--f1:${F[0]};--f2:${F[1]}"><div class="cb-in">
    <div class="cb-hd"><div class="cb-no">No.<br>${m.id}</div><div><div class="cb-nm">${esc(m.n)}</div><div class="cb-sub">${esc(m.pos)} · ${esc(club.n)} · ★${club.st || "?"} · #${club.t}</div></div></div>
    <div class="cb-bd"><div><div class="cb-k">Season ${m.ss || SEASON} with ${esc(m.stn && m.st !== club.t ? m.stn : club.n)}</div><table class="cb-t">${t}</table>${pool ? `<div class="cb-pool">${pool}${poolX}</div>` : ""}</div>
      <div class="cb-fact">${rates}</div>${best}${facts ? `<div class="cb-fact">${facts}</div>` : ""}
      <div class="cb-ft">SmallBall.club Collector Cards · Season ${SET_NAME}${ED[m.ed] || ""} · No. ${m.id}${m.par === "gold" ? " · " + m.serial + "/50" : ""}<br>Numbers from SmallBall Real Stats (exhibitions left out)${m.raw && m.raw !== m.n ? " · on SmallBall as “" + esc(m.raw) + "”" : ""}</div></div></div></div>`;
}
// ⚾ zazz (Benton, Dec 22: "add player sprites and small ball elements where we can"): a SmallBall man on a little
// ballpark under the lights on the Legends cards, the club badge stitched like a baseball, a prop per Lore moment
// (same scenes as the checklist at /cards/).
const LORE_Z = { "LR-01": ["swing", "⚾"], "LR-02": ["clap", "🎉"], "LR-03": ["sprint", "📈"], "LR-04": ["stretch", "⏱️"], "LR-05": ["cap", "💵"], "LR-06": ["ready", "🚩"], "LR-07": ["scoop", "🌱"], "LR-08": ["breather", "🪶"],
  "LR-09": ["high", "💯"], "LR-10": ["windup", "🏆"], "LR-11": ["clap", "📣"], "LR-12": ["loosen", "💡", "dark"], "LR-13": ["flyball", "💡", "glow"], "LR-14": ["set", "🗽"], "LR-16": ["breather", "💬"] };
// each club's real cap/uniform numbers (scripts/cards-colors.mjs); Lore stories about a club use its colours,
// the rest wear SmallBall's own plain uniform
const CCOL = fetch(new URL("./club-colors.json", import.meta.url)).then((r) => r.json()).then((o) => (o && o.c) || {}).catch(() => ({}));
const LORE_CLUB = { "LR-10": 7258, "LR-14": 1 };
const ZPOSE = ["swing", "windup", "set", "ready", "high", "sprint", "slide", "flyball", "gun", "stance", "catcher", "clap", "cap", "stretch"];
const zh = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); };
function legZz(m) {
  const c = m.club || {}, S = "../../realstats/img/s/", lights = '<i class="lz-lt a"></i><i class="lz-lt b"></i>';
  if (m.set === "SmallBall Lore") { const z = LORE_Z[m.no] || [ZPOSE[zh(m.no) % ZPOSE.length], "⚾"];
    return `<div class="lz ${z[2] || ""}">${lights}<img class="lz-man" src="${S}${z[0]}.png"${LORE_CLUB[m.no] ? ` data-club="${LORE_CLUB[m.no]}"` : ""} alt="" draggable="false"><span class="lz-prop">${z[1]}</span></div>`; }
  const pose = m.set === "PL1 Champions" ? ["high", "clap", "cap"][zh(m.no) % 3] : ["cap", "clap", "stance"][zh(m.no) % 3];
  return `<div class="lz${m.set === "PL1 Champions" ? " glow" : ""}">${lights}<img class="lz-man" src="${S}${pose}.png"${c.t ? ` data-club="${esc(c.t)}"` : ""} alt="" draggable="false"><span class="lz-ball" style="left:${44 + zh(m.no + "b") % 8}%;top:${12 + zh(m.no + "t") % 14}%"></span><div class="lg-em lz-em mono">${esc(initials(c.n || m.n))}</div></div>`;
}
const LEG_ICO = { "PL1 Champions": "🏆", "All-time Great Owners": "👑", "SmallBall Lore": "📜", "SBSN Booth": "🎙" };
function legHtml(m) {
  const c = m.club || {}, emo = m.set === "SmallBall Lore" ? "📜" : "";
  return `<div class="cc leg rare-${m.rare || "base"}${m.par ? " par-" + m.par : ""}" data-ct="${c.t || ""}" style="--f1:#a24fff;--f2:#2b1f5c"><div class="lg-in${m.img ? " art" : ""}"${m.img ? ` style="--img:url('${esc(m.img)}')"` : ""}>
    <div class="lg-set">${LEG_ICO[m.set] || "🏆"} ${esc(m.set === "All-time Great Owners" ? "Great Owner" : m.set)}</div>
    ${m.img ? '<div class="lg-sp"></div>' : legZz(m)}
    <div class="lg-when">${esc(m.when || "")}${m.one ? " · 1 of 1" + (m.owner ? " for " + esc(m.owner) : "") : m.par ? " · " + esc(PAR[m.par]) : ""}</div><div class="lg-nm">${esc(m.n)}</div><div class="lg-line">${esc(m.line)}</div>${m.tag ? `<div class="lg-tag">${esc(m.tag)}</div>` : ""}
    <div class="lg-ft">SmallBall.club Collector Cards · 🏆 Legends · ${esc(m.no)}${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}<br>${m.tag === "Moment" ? "Numbers from SmallBall Real Stats" : m.set === "SBSN Booth" ? "The SBSN cast · all made-up characters" : "From hogziller's SmallBall Record Book"}</div>
    <div class="cc-shine"></div></div></div>`;
}
// 🎅 Santa Small's gift card: redeemable for a Quick Train ticket from the Prize Vault (Slip, Dec 22)
const svgUrl = (k) => "data:image/svg+xml," + encodeURIComponent(VIS_SVG[k]);
// 🏆 Golden Deluxe Trainer (Benton, Dec 23): only 3 exist, each redeems for a real Deluxe Trainer
function dtHtml(m) {
  const c = m.club || {};
  return `<div class="cc gift dt"><div class="dt-in"><div class="cc-snow"></div><div class="dt-top">🏆 Golden Deluxe Trainer · ${m.dtNo} of ${m.of || 3}</div>
    <div class="lz glow dt-lz"><i class="lz-lt a"></i><i class="lz-lt b"></i><img class="lz-man dt-man" src="../../realstats/img/s/high.png" alt="" draggable="false"><span class="dt-gear">⭐</span><span class="dt-gear b">🏆</span></div>
    <div class="dt-nm">Deluxe Trainer</div><div class="dt-tk">🎟 A REAL Deluxe Trainer</div>
    <div class="dt-line">🎁 A gift from Slip. Redeem this card and a real SmallBall Deluxe Trainer goes to your club. Only ${m.of || 3} exist.</div>
    <div class="dt-big">No. ${m.dtNo}<small>of ${m.of || 3}</small></div>
    <div class="dt-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div><div class="cc-shine"></div></div></div>`;
}
// 🏟 Stadium (Benton, Dec 23: 5 of them, each good for a real SmallBall stadium item)
function parkHtml(m) {
  const pk = [2, 3, 5, 7, 9][((m.parkNo || 1) - 1) % 5];
  return `<div class="cc gift pk"><div class="pk-in"><div class="pk-img" style="background-image:url(../../realstats/img/p/${pk}.jpg)"></div><div class="pk-fade"></div><div class="cc-snow"></div>
    <div class="pk-top">🏟 Stadium · ${m.parkNo} of ${m.of || 5}</div>
    <div class="pk-bot"><div class="pk-nm">Stadium</div><div class="dt-tk">🎟 A REAL stadium item</div>
    <div class="dt-line">Redeem this card and Slip sends a real SmallBall stadium item to your club. Only ${m.of || 5} in all.</div>
    <div class="dt-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div></div>${LIGHTS}</div></div>`;
}
// 🎟 Ticket cards (Benton, Dec 23): one real ticket on a card: a tournament prize, a donated Christmas ticket or any gift from Slip
const TK_TOP = (m) => m.src === "tour" ? "🏆 " + (m.why || "Tournament prize") : m.src === "xmas" ? "🎄 " + (m.why || "Christmas ticket") : "🎁 " + (m.why || "A gift from Slip");
function tkHtml(m) {
  const c = m.club || {}, T = m.src === "tour";
  return `<div class="cc gift dt${T ? "" : " tkx"}" data-ct="${c.t || ""}"><div class="dt-in">${m.src === "xmas" ? '<div class="cc-snow"></div>' : ""}<div class="dt-top">${esc(TK_TOP(m))}</div>
    <div class="lz glow dt-lz"><i class="lz-lt a"></i><i class="lz-lt b"></i><img class="lz-man dt-man" src="../../realstats/img/s/high.png" alt="" draggable="false"><span class="dt-gear">🎟</span><span class="dt-gear b">${T ? "🏆" : "🎁"}</span></div>
    <div class="dt-nm tk-nm">${esc(m.n)}</div><div class="dt-tk">🎟 A REAL SmallBall ticket</div>
    <div class="dt-line">${T ? `Won by <b>${esc(c.n)}</b>${m.tour ? ` in the ${esc(m.tour)}` : ""}.` : `For <b>${esc(c.n)}</b>.`} Redeem it and Slip sends the real ticket to your club.${m.by ? `<br>💛 Donated by <b>${esc(m.by)}</b>` : ""}</div>
    <div class="dt-ft" style="margin-top:auto">SmallBall.club Collector Cards · Season ${SET_NAME}${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div><div class="cc-shine"></div></div></div>`;
}
function giftHtml(m) {
  if (m.g === "tk") return tkHtml(m);
  if (m.g === "dt") return dtHtml(m);
  if (m.g === "park") return parkHtml(m);
  if (m.g === "lefty") return `<div class="cc gift lefty" data-ct="${(m.club || {}).t || ""}"><div class="gf-in"><div class="cc-snow"></div>
    <div class="gf-top">🎅 Lefty Santa · ${m.leftyNo} of ${m.of || 3}</div>
    <img class="gf-santa gf-lefty" src="${svgUrl("santa")}" alt="Lefty Santa Small">
    <div class="gf-nm">Lefty Santa</div><div class="gf-tk">🎟 Quick Train ticket</div>
    <div class="gf-line">The rarest Santa: he swings from the other side. Redeem him for a real Quick Train ticket. Only ${m.of || 3} in all.</div>
    <div class="gf-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div>${LIGHTS}</div></div>`;
  return `<div class="cc gift" data-ct="${(m.club || {}).t || ""}"><div class="gf-in"><div class="cc-snow"></div>
    <div class="gf-top">🎅 Santa's Gift · ${m.santaNo} of ${m.of || 10}</div>
    <img class="gf-santa" src="${svgUrl("santa")}" alt="Santa Small">
    <div class="gf-nm">Santa Small</div><div class="gf-tk">🎟 Quick Train ticket</div>
    <div class="gf-line">Redeem this card and a real Quick Train ticket from the Prize Vault goes to your club. One per person, only ${m.of || 10} in all.</div>
    <div class="gf-ft">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div>${LIGHTS}</div></div>`;
}
// 🍪 Cookies & Milk: the club's pitcher and catcher on one card (Slip picked it, Dec 22)
function batHtml(m, club) {
  const F = FRAME(club.st), hu = club.hat != null && club.uni != null ? ` data-hu="${+club.hat},${+club.uni}"` : "", p = m.p || {}, c = m.c || {};
  return `<div class="cc bat" data-ct="${club.t}" style="--f1:${F[0]};--f2:${F[1]}"><div class="cc-in">
    <div class="cc-park" style="background-image:url(../../realstats/img/p/${p.park || c.park || 2}.jpg)"></div><div class="cc-snow"></div><div class="cc-fade"></div>
    <div class="bt-top">🍪 Cookies &amp; Milk 🥛</div>
    <img class="bt-spr bt-p${isLefty(p) ? " mir" : ""}" src="../../realstats/img/s/windup.png" alt=""${hu} draggable="false"><img class="bt-spr bt-c" src="../../realstats/img/s/catcher.png" alt=""${hu} draggable="false">
    <img class="bt-cm" src="${svgUrl("cookies")}" alt="">
    <div class="cc-low"><div class="cc-chips"><span class="c1">P</span><span class="c1">C</span><span class="c4">🎄 XMAS</span></div>
      <div class="bt-nm">${esc(p.n || "?")} <span>&amp;</span> ${esc(c.n || "?")}</div><div class="cc-cl">${esc(club.n)} · #${club.t} · the battery</div>
      <div class="cc-foot">SmallBall.club Collector Cards · Season ${SET_NAME} · 🎄 Christmas edition${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div></div>
    <div class="cc-shine"></div>${LIGHTS}</div></div>`;
}
// 🎟 the tournament mini pack's own cards (Benton, Dec 22): the entrants-only tournament card, and the fill-in cards that become your
// best men / a man who played you once the games are in
function tourHtml(m) {
  const c = m.club || {}, R = m.tr || {}, won = R.place === 1, fin = R.fin || (R.w + R.l ? "Still in it" : "Entered"), P = R.path || [];
  return `<div class="cc tx${won ? " won" : ""}" data-ct="${c.t || ""}"><div class="tx-in"><div class="tx-top">🎟 SBTC TOURNAMENT · ENTRANTS ONLY</div>
    <div class="lz${won ? " glow" : ""}"><i class="lz-lt a"></i><i class="lz-lt b"></i><img class="lz-man" src="../../realstats/img/s/${won ? "high" : R.w + R.l ? "clap" : "ready"}.png"${c.t ? ` data-club="${esc(c.t)}"` : ""} alt="" draggable="false"></div>
    ${won ? '<div class="tx-tr">🏆</div>' : ""}<div class="tx-tk">${R.w || 0}–${R.l || 0}<small>${R.fin ? "RUN" : "SO FAR"}</small></div>
    <div class="tx-fin">${esc(fin)}</div><div class="tx-nm">${esc(c.n || m.n)}</div>
    <div class="tx-path">${P.length ? P.map((x) => `<i class="${x[0] ? "w" : "l"}">${x[0] ? "W" : "L"}</i> ${x[1] ?? ""}–${x[2] ?? ""} ${esc(String(x[4] || "").replace(/^(Winners|Losers) /, "").replace(/^round of /, "R"))}`).join(" · ") : "Your run fills in here, match by match."}</div>
    <div class="tx-ex">One per entered club${R.nClubs ? " · " + R.nClubs + " clubs" : ""}</div>
    <div class="tx-ft">${esc(m.tour || "")}<br>SmallBall.club Collector Cards · 🎟 Tournament edition${m.mint ? " · #" + String(m.mint).padStart(4, "0") : ""}</div><div class="cc-shine"></div></div></div>`;
}
const PH_POSE = { best: ["swing", "windup", "set"], opp: ["ready", "stance"] };
function phHtml(m) {
  const k = (m.tf || {}).k, i = (m.tf || {}).i || 0;
  return `<div class="cc tph${m.par === "holo" ? " holo" : ""}"><div class="tph-in"><img class="tph-man" src="../../realstats/img/s/${(PH_POSE[k] || PH_POSE.best)[i] || "ready"}.png" alt="" draggable="false"><div class="tph-q">?</div>
    ${m.par === "holo" ? '<span class="tph-pill">HOLO</span>' : ""}<div class="tph-t">${esc(m.n)}</div><div class="tph-s">${k === "opp" ? "A man from a club you play, from his best game against you" : "Fills in with your " + (i ? ["", "2nd", "3rd"][i] + " best" : "top") + " man of " + esc(m.tour || "the tournament") + ", with his line"}</div>
    <div class="tph-ft">Fills in as your games come in · 🎟 ${esc(m.tour || "")}</div></div></div>`;
}
function cardHtml(m, club) {
  if (m.kind === "tour") return tourHtml(m);
  if (m.kind === "tph") return phHtml(m);
  if (m.kind === "leg") return legHtml(m);
  if (m.kind === "wrap") return `<div class="cc cwrap"><i></i><i></i><b>🧝</b><span>The elves have this one</span></div>`;
  if (m.kind === "gift") return giftHtml(m);
  if (m.kind === "bat") return batHtml(m, club);
  const F = FRAME(club.st);
  const X = m.ed === "xmas";
  return `<div class="cc${m.par ? " par-" + m.par : ""}${X ? " ed-xmas" : ""}" data-ct="${club.t}" style="--f1:${F[0]};--f2:${F[1]}"><div class="cc-in">
    <div class="cc-park at-${m.pose}" style="background-image:url(../../realstats/img/p/${m.park}.jpg)"></div><div class="cc-lights"></div>${X ? '<div class="cc-snow"></div><div class="cc-drift"></div>' : ""}${m.par === "hawt" ? '<div class="cc-dogs"></div>' : m.par === "dog" ? '<div class="cc-dogs still"></div>' : ""}<div class="cc-fade"></div><div class="cc-gnd"></div>${m.vis ? `<img class="cc-vis" data-v="${m.vis}" alt="${VIS_NAME[m.vis] || ""}">` : ""}
    <div class="cc-star">★${club.st || "?"}</div>${m.rc ? '<div class="cc-rc">RC</div>' : ""}${m.par ? `<div class="cc-par">${PAR[m.par]}</div>` : ""}
    <img class="cc-spr${mirrored(m) ? " mir" : ""}" src="../../realstats/img/s/${m.pose}.png"${club.hat != null && club.uni != null ? ` data-hu="${+club.hat},${+club.uni}${m.par === "sweater" ? ",1" : ""}"` : m.par === "sweater" ? ` data-hu="0,${0 | (5 << 3) | (3 << 6)},1"` : ""} alt="" draggable="false" style="z-index:1"><div class="cc-logo mono">${esc(initials(club.n))}</div>${m.mint ? `<div class="cc-mint">#${String(m.mint).padStart(4, "0")}</div>` : ""}
    ${m.tl ? `<div class="cc-tl">🎟 ${m.tvs ? "Vs you · " + esc(m.tvs) + ": " : ""}${esc(m.tl)}${m.tf && !m.tf.lock ? " · so far" : ""}</div>` : ""}<div class="cc-low"><div class="cc-chips"><span class="c1">${esc(m.pos)}</span><span class="c2">${m.pit ? "ARM" : "BAT"}</span>${m.rc ? '<span class="c3">ROOKIE</span>' : m.nw ? '<span class="c3">NEW</span>' : ""}${X ? '<span class="c4">🎄 XMAS</span>' : ""}${m.vis ? `<span class="c4">${VIS_ICON[m.vis]} ${m.vis === "cookies" ? "Cookies" : VIS_NAME[m.vis].split(" ").pop()}</span>` : ""}</div>
      <div class="cc-nm">${esc(m.n)}</div><div class="cc-cl">${esc(club.n)} · #${club.t}</div>
      <div class="cc-foot">SmallBall.club Collector Cards · Season ${SET_NAME}${ED[m.ed] || ""} · No. ${m.id}${m.par === "gold" ? " · " + m.serial + "/50" : m.par === "hawt" ? " · 🌭 " + m.hawtNo + "/" + (m.hawtOf || 12) : ""}</div></div>
    <div class="cc-shine"></div>${X ? LIGHTS : ""}</div>${m.par === "star" ? '<div class="cc-topper">🌟</div>' : m.par === "hawt" ? '<div class="cc-topper hd">🌭</div>' : ""}</div>`;
}
const PRETTY = (m) => `${m.g === "tk" ? TK_TOP(m) + ": " + m.n : m.g === "lefty" ? "🎅 Lefty Santa Small " + m.leftyNo + "/" + (m.of || 3) : m.g === "park" ? "🏟 Stadium " + m.parkNo + "/" + (m.of || 5) : m.g === "dt" ? "🏆 Golden Deluxe Trainer " + m.dtNo + "/" + (m.of || 3) : m.kind === "tour" ? "🎟 " + (m.tour || "Tournament") + " card" : m.n}${m.par === "one" ? " 1 of 1" : m.par === "holo" ? " HOLO" : m.par === "gold" ? " Gold " + m.serial + "/50" : m.par === "ref" ? " Refractor" : m.par === "dog" ? " Hot Dog" : m.par === "hawt" ? " HAWT DOG " + m.hawtNo + "/" + (m.hawtOf || 12) : ""}${m.vis ? " with " + VIS_NAME[m.vis] : ""}`;
const RANK = (m) => (m.g === "dt" ? 95 : m.g === "tk" ? 92 : m.g === "lefty" ? 93 : m.g === "park" ? 91 : m.par === "hawt" ? 90 : m.par === "one" ? 50 : m.par === "gold" ? 30 : m.par === "holo" ? 20 : m.par === "ref" ? 10 : m.par === "dog" ? 12 : 0) + (m.vis ? 15 : 0);
export { esc, J, FRAME, SEASON, SET_NAME, smooth, smoothIn, VIS_NAME, PAR, clubCol, initials, fitBack, backHtml, cardHtml, PRETTY, RANK };
