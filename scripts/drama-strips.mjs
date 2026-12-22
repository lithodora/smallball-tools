// 🎭 Draws the Drama strips Hold the Hill puts in its Discord posts: docs/assets/drama2/<score>.png, one per score.
// A SmallBall man runs the bases: 5 = first (Ballgame), 10 = second (High Drama), 15 = third (Classic), 20 = home (Legend).
// Discord keeps its own copy of a picture, so a new look needs a new folder name (and DRAMA_ART_ in HoldTheHill.gs).
// Run: node scripts/drama-strips.mjs [out folder]   (needs Chrome, playwright-core, and the fonts folder in FONTS, see below)
//   FONTS = a folder with alfa-slab-one-latin-400-normal.woff2, barlow-condensed-latin-700-normal.woff2 and -800- (npm @fontsource)
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
import { ringOf } from "../discord-bot/art/draw.mjs";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const need = createRequire(import.meta.url);
let chromium; for (const p of ["playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/npm-tools/node_modules/playwright-core"]) { try { chromium = need(p).chromium; break; } catch (e) { } }
if (!chromium) throw new Error("playwright-core not found");
const FONTS = process.env.FONTS || "."; const out = process.argv[2] || path.join(root, "docs/assets/drama2");
const b64 = (f) => fs.readFileSync(f).toString("base64");
const font = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(FONTS, f))})}`;
const man = (n) => "data:image/png;base64," + b64(path.join(root, `docs/realstats/img/s/${n}.png`));
export const MIN = 5, MAX = 40;   // under 5 is never shown (Hill 4.49); 40 stands for 40 and up
const X0 = 330, X1 = 1085, at = (n) => X0 + (X1 - X0) * Math.min(20, n) / 20;
// One look per level: plain grass, then fire, gold foil and a midnight rainbow foil. The bigger the game, the shinier the strip.
// bg = field, pn = number panel, num = number color, bar = the run so far, lane = dirt still ahead, edge = frame, ft = the dark board under the words, lit = the words, shine 0-3, tex = its texture
export const LOOKS = {
  ballgame: { bg: "repeating-linear-gradient(90deg,#2f7a3a 0 75px,#287033 75px 150px)", pn: "#0e1b33", num: "#f4ebd9", bar: "#f4ebd9", lane: "#a4683a", edge: "#f4ebd9", lit: "#fff", ft: "#0e1b33", shine: 0, tex: "repeating-linear-gradient(78deg,rgba(255,255,255,.10) 0 2px,transparent 2px 9px),repeating-linear-gradient(102deg,rgba(0,0,0,.14) 0 2px,transparent 2px 11px)" },
  fire: { bg: "linear-gradient(100deg,#5c0a12,#c8102e 45%,#ff7a1a)", pn: "linear-gradient(160deg,#3a060c,#7d0d1a)", num: "linear-gradient(180deg,#fff0a8,#ffb01f 45%,#ff5a1a)", bar: "linear-gradient(90deg,#ff9a1f,#ffe14d)", lane: "#5a1a12", edge: "linear-gradient(135deg,#ff8a2a,#ffe08a 45%,#d9361c)", lit: "#ffd23f", ft: "#2a0408", shine: 1, tex: "repeating-linear-gradient(135deg,rgba(0,0,0,.20) 0 9px,transparent 9px 22px),radial-gradient(rgba(255,225,130,.5) 2px,transparent 3px) 0 0/34px 27px" },
  gold: { bg: "linear-gradient(110deg,#8a5a08,#e2a91c 22%,#fff0ae 38%,#d3940f 54%,#a66d06 74%,#f3cd55)", pn: "linear-gradient(160deg,#1c1404,#4a3305)", num: "linear-gradient(180deg,#fffbe0,#ffd84a 45%,#b87a08)", bar: "linear-gradient(180deg,#fffdf0,#ffe98c)", lane: "#5b3b07", edge: "linear-gradient(135deg,#fff6c4,#c98a0c 35%,#fff0a0 60%,#9a6504)", lit: "#ffdf6b", ft: "#1c1404", shine: 2, tex: "repeating-linear-gradient(90deg,rgba(90,55,0,.26) 0 2px,transparent 2px 12px),repeating-linear-gradient(90deg,rgba(255,255,255,.24) 0 1px,transparent 1px 7px)" },
  holo: { bg: "linear-gradient(112deg,#2a0f66,#7a2bd6 18%,#e0399b 34%,#ff9d5c 46%,#4fd6c0 60%,#2f7bea 76%,#5a1fb0)", pn: "linear-gradient(160deg,#07040f,#24104d)", num: "linear-gradient(100deg,#8ff3ff,#fff 35%,#ffa8ec 65%,#ffe27a)", bar: "linear-gradient(90deg,#ff7ad1,#ffe27a 35%,#8dffc9 65%,#8fe3ff)", lane: "#1c0d40", edge: "linear-gradient(120deg,#8ff3ff,#ff9be8 30%,#ffe88a 55%,#8dffc9 75%,#b9a0ff)", lit: "#a5f1ff", ft: "#0b0618", shine: 3, tex: "repeating-linear-gradient(60deg,rgba(255,255,255,.22) 0 2px,transparent 2px 24px),repeating-linear-gradient(120deg,rgba(20,0,60,.24) 0 2px,transparent 2px 24px)" },
  ace: { bg: "linear-gradient(110deg,#0b0b0f,#2b2b36 30%,#50505f 43%,#1c1c25 58%,#08080b)", pn: "linear-gradient(160deg,#000,#26262f)", num: "#fff", bar: "#ffd84a", lane: "#7a5208", edge: "linear-gradient(135deg,#fff0a0,#b87a08 40%,#ffe98c 60%,#8a5a08)", lit: "#ffdf6b", ft: "#0b0b0f", shine: 2, tex: "repeating-linear-gradient(90deg,rgba(255,210,80,.42) 0 2px,transparent 2px 26px)" },
  steel: { bg: "linear-gradient(110deg,#0c1f4a,#2456b8 30%,#a9cbff 44%,#2a5fc4 56%,#0f2a66)", pn: "linear-gradient(160deg,#081230,#17337a)", num: "#fff", bar: "#cfe2ff", lane: "#0b1a3d", edge: "linear-gradient(135deg,#e8f1ff,#6d93d8 45%,#fff 60%,#3b63ad)", lit: "#cfe2ff", ft: "#081230", shine: 2, tex: "repeating-linear-gradient(0deg,rgba(255,255,255,.15) 0 1px,transparent 1px 5px),repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 9px)" },
  brass: { bg: "linear-gradient(110deg,#3d1604,#a8480c 26%,#ffb66b 42%,#c25a12 56%,#5e2306)", pn: "linear-gradient(160deg,#1f0b02,#5b2407)", num: "#fff", bar: "#ffd0a0", lane: "#2e1003", edge: "linear-gradient(135deg,#ffe0bd,#b85c1c 45%,#ffd3a1 60%,#7a3208)", lit: "#ffc48a", ft: "#1f0b02", shine: 2, tex: "repeating-radial-gradient(circle at 78% 40%,rgba(255,235,210,.26) 0 3px,transparent 3px 24px)" },
  emerald: { bg: "linear-gradient(110deg,#03301f,#0c8a56 28%,#9dffd2 43%,#12a567 56%,#054a30)", pn: "linear-gradient(160deg,#02180f,#0a4a30)", num: "#fff", bar: "#c8ffe5", lane: "#032417", edge: "linear-gradient(135deg,#f4fff9,#8fb8a6 40%,#fff 58%,#5d8a77)", lit: "#a8ffd8", ft: "#02180f", shine: 3, tex: "conic-gradient(from 135deg at 50% 50%,rgba(255,255,255,.15) 0 90deg,transparent 0) 0 0/44px 44px" },
};
// the shine on top: slanted glints, and sparkles on the biggest ones
export function shine(k) {
  if (!k) return "";
  const glint = (x, w, o) => `<div style="position:absolute;top:-20px;bottom:-20px;left:${x}px;width:${w}px;transform:skewX(-24deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,${o}),transparent)"></div>`;
  const star = (x, y, z) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${z}px;height:${z}px" viewBox="-10 -10 20 20"><path d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#fff"/></svg>`;
  return `<div style="position:absolute;inset:0;z-index:1;overflow:hidden">` + glint(300, 70, .3) + (k > 1 ? glint(395, 22, .5) + glint(700, 110, .28) + glint(960, 40, .35) : "") + (k > 1 ? star(284, 6, 30) + star(740, 12, 26) : "") +
    (k > 2 ? star(400, 44, 40) + star(800, 40, 36) + star(870, 10, 22) + star(560, 8, 20) + star(1150, 12, 30) : "") + "</div>";
}
// 🧵 Big words are outlined like jersey lettering, same as ringOf() in discord-bot/art/draw.mjs: the words, a thin dark line, a strong ring.
const RING = { ballgame: "#d3122f", fire: "#ffd23f", gold: "#e08a00", holo: "#ff3fc8" };
const outlined = (t, z, ring, top) => `<span style="position:relative;display:inline-block">` + [[ring, .16], ["#0b0806", .08]].map(([c, w]) => `<span style="position:absolute;left:0;top:0;color:${c};-webkit-text-stroke:${(z * w).toFixed(1)}px ${c};paint-order:stroke;stroke-linejoin:round">${t}</span>`).join("") + `<span style="position:relative;${top}">${t}</span></span>`;
// 🌱 The Farm Hill's flair: a wooden frame, a barn-board panel, a picket fence and corn along the back. Same layout, same level colors.
const WOOD = "repeating-linear-gradient(90deg,rgba(40,16,0,.35) 0 3px,transparent 3px 46px),repeating-linear-gradient(2deg,#8a5a2b 0 5px,#9c6a35 5px 9px,#7d4f24 9px 13px)";
export const BARN = "repeating-linear-gradient(90deg,rgba(0,0,0,.38) 0 4px,transparent 4px 49px),repeating-linear-gradient(91deg,#8f2320 0 6px,#9d2b26 6px 11px,#85201d 11px 15px)";
const corn = (x, h) => `<svg style="position:absolute;left:${x}px;bottom:0;height:${h}px" viewBox="0 0 40 80"><path d="M20 80V12" stroke="#3f7d20" stroke-width="5"/><path d="M20 62C6 56 3 42 2 34C12 40 19 48 20 62M20 50C34 44 37 30 38 22C28 28 21 36 20 50" fill="#58a02c" stroke="#1d3d0c" stroke-width="1.5"/><ellipse cx="25" cy="28" rx="6" ry="13" fill="#ffd23f" stroke="#7a5208" stroke-width="2"/><path d="M20 14L13 2M20 14V0M20 14L27 2" stroke="#e8c46a" stroke-width="2.5"/></svg>`;
const farmBack = `<div style="position:absolute;left:250px;right:0;top:0;height:82px;z-index:1">` + [22, 64, 330, 372, 520, 562, 700, 742, 884].map((x, i) => corn(x, i % 2 ? 70 : 78)).join("") +
  `<svg style="position:absolute;left:0;bottom:-4px;width:100%;height:40px" viewBox="0 0 936 40" preserveAspectRatio="none">` + Array.from({ length: 24 }, (_, i) => `<path d="M${i * 40 + 6} 40V10L${i * 40 + 14} 1L${i * 40 + 22} 10V40Z" fill="#f4ebd9" stroke="#5a4630" stroke-width="2"/>`).join("") + `<path d="M0 17H936M0 30H936" stroke="#f4ebd9" stroke-width="5"/></svg></div>`;
export const frame = (L, inner, farm) => `<div class="st" style="background:${farm ? WOOD : L.edge}"><div class="in" style="background:${L.bg}"><div style="position:absolute;inset:0;background:${L.tex}"></div>${farm ? farmBack : ""}${shine(L.shine)}${inner}</div></div>`;
export const css = () => font("Slab", 400, "alfa-slab-one-latin-400-normal.woff2") + font("Cond", 700, "barlow-condensed-latin-700-normal.woff2") + font("Cond", 800, "barlow-condensed-latin-800-normal.woff2") + `
*{box-sizing:border-box;margin:0}body{background:transparent}
.st{position:relative;width:1200px;height:216px;overflow:hidden;border-radius:22px;padding:7px}.in{position:relative;width:100%;height:100%;overflow:hidden;border-radius:16px}
.pn{position:absolute;left:0;top:0;bottom:0;width:250px;border-right:5px solid rgba(255,255,255,.75);text-align:center;color:#f4ebd9;z-index:3;overflow:hidden}
.pn i{display:block;font:800 44px/1 Cond;letter-spacing:5px;margin-top:12px}.pn b{display:block;font:400 132px/1 Slab;margin-top:0}
.lane{position:absolute;left:250px;right:0;top:88px;height:58px;border:solid rgba(255,255,255,.85);border-width:4px 0}
.fill{position:absolute;left:250px;top:92px;height:50px}
.bs{position:absolute;width:40px;height:40px;top:97px;background:#fff;border:4px solid #0e1b33;transform:translateX(-50%) rotate(45deg)}
.hp{position:absolute;width:52px;height:50px;top:92px;transform:translateX(-50%)}
.lb{position:absolute;top:155px;transform:translateX(-50%);font:800 42px/1 Cond;color:#fff;white-space:nowrap;opacity:.5;z-index:2}
.lb.on{opacity:1}.ft{position:absolute;left:250px;right:0;top:146px;bottom:0;z-index:1}
.mn{position:absolute;image-rendering:pixelated;z-index:2}`;
export function strip(n, farm) {
  const pose = n >= 20 ? "flyball" : n >= 15 ? "slide" : "sprint", x = at(n), h = 142;
  const bases = [[5, "BALLGAME"], [10, "HIGH DRAMA"], [15, "CLASSIC"], [20, "LEGEND"]];
  const lk = n >= 20 ? "holo" : n >= 15 ? "gold" : n >= 10 ? "fire" : "ballgame", L = LOOKS[lk], z = n >= MAX ? 90 : 124, num = /gradient/.test(L.num) ? L.num : `linear-gradient(${L.num},${L.num})`;
  return frame(L, `<div class="pn" style="background:${farm ? BARN : L.pn}"><i${farm ? ' style="letter-spacing:1px;color:#ffe9a8"' : ""}>${farm ? "FARM DRAMA" : "DRAMA"}</i><b style="font-size:${z}px;margin-top:${n >= MAX ? 20 : 3}px">${outlined(n + (n >= MAX ? "+" : ""), z, RING[lk], `background-image:${num};-webkit-background-clip:text;background-clip:text;color:transparent`)}</b></div><div class="ft" style="background:${L.ft}"></div><div class="lane" style="background:${L.lane}"></div><div class="fill" style="background:${L.bar};width:${x - 250}px"></div>` +
    bases.map(([v, l]) => (v < 20 ? `<div class="bs" style="left:${at(v)}px"></div>` : `<svg class="hp" style="left:${at(v)}px" viewBox="0 0 52 50"><path d="M4 4H48V28L26 46L4 28Z" fill="#fff" stroke="#0e1b33" stroke-width="4"/></svg>`) +
      `<div class="lb${n >= v ? " on" : ""}" style="left:${at(v)}px${n >= v ? ";color:" + L.lit : ""}">${l}</div>`).join("") +
    `<img class="mn" src="${man(pose)}" style="height:${h}px;left:${x - (pose === "slide" ? 110 : 66)}px;top:${pose === "slide" ? 8 : 2}px">`, farm);
}
// 👑 The big moments: one look each, in the same layout. Farm versions get the Farm's flair and the dog.
export const MOMENTS = { ace: ["ace", "NEW ACE", "A new name on the mound", [["windup", 960]]], shot: ["steel", "TITLE SHOT", "The mound has been charged", [["stance", 860], ["windup", 970]]], bell: ["brass", "THE BELL", "The mound is open to everyone", [["sprint", 850], ["sprint", 980]]],
  "farm-dog": ["ace", "NEW FARM DOG", "Moves into the doghouse", [["windup", 960]]], "farm-shot": ["steel", "TITLE SHOT", "Coming for the doghouse", [["stance", 860], ["windup", 970]]], "farm-bell": ["brass", "THE BELL", "The doghouse is wide open", [["sprint", 850], ["sprint", 980]]] };
export function moment(k) {
  const [lk, h, sub, men] = MOMENTS[k], L = LOOKS[lk], farm = /^farm/.test(k), logo = "data:image/png;base64," + b64(path.join(root, "docs/assets/hill/hth-icon-512.png"));
  return frame(L, `<div class="pn" style="background:${farm ? BARN : L.pn}">` + (farm ? `<div style="font-size:112px;line-height:1.1;margin-top:8px">🐕</div><i style="margin-top:0;letter-spacing:2px;color:#ffe9a8">FARM HILL</i>` : `<img src="${logo}" style="width:180px;margin-top:11px">`) + `</div>` +
    `<div class="lane" style="top:140px;background:${L.lane}"></div><div style="position:absolute;z-index:1;left:250px;top:0;bottom:0;width:690px;background:linear-gradient(90deg,${L.ft} 78%,transparent)"></div>` +
    `<div style="position:absolute;z-index:2;left:284px;top:36px;font:400 ${h.length > 11 ? 56 : 66}px/1 Slab;color:${L.lit};white-space:nowrap">${outlined(h, h.length > 11 ? 56 : 66, ringOf(L.lit), "")}</div><div style="position:absolute;z-index:2;left:286px;top:116px;font:800 44px/1 Cond;color:#fff;letter-spacing:1px">${sub}</div>` +
    men.map(([n, x]) => `<img class="mn" src="${man(n)}" style="height:142px;left:${x}px;top:44px">`).join(""), farm);
}
export async function shoot(list, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 1200, height: 216 } });
  for (const [name, html] of list) { await p.setContent(`<style>${css()}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.locator("body > div").screenshot({ path: path.join(dir, name + ".png"), omitBackground: true }); }
  await b.close();
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const L = []; for (let n = MIN; n <= MAX; n++) L.push([String(n), strip(n)], ["farm-" + n, strip(n, true)]);
  for (const k of Object.keys(MOMENTS)) L.push([k, moment(k)]);
  await shoot(L, out); console.log(L.length + " strips in " + out);
}
