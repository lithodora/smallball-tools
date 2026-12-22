// 🎭 Draws the Drama strips Hold the Hill puts in its Discord posts: docs/assets/drama/<score>.png, one per score.
// A SmallBall man runs the bases: 5 = first (Ballgame), 10 = second (High Drama), 15 = third (Classic), 20 = home (Legend).
// Discord keeps its own copy of a picture, so a new look needs a new folder name (and DRAMA_ART_ in HoldTheHill.gs).
// Run: node scripts/drama-strips.mjs [out folder]   (needs Chrome, playwright-core, and the fonts folder in FONTS, see below)
//   FONTS = a folder with alfa-slab-one-latin-400-normal.woff2, barlow-condensed-latin-700-normal.woff2 and -800- (npm @fontsource)
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const need = createRequire(import.meta.url);
let chromium; for (const p of ["playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/npm-tools/node_modules/playwright-core"]) { try { chromium = need(p).chromium; break; } catch (e) { } }
if (!chromium) throw new Error("playwright-core not found");
const FONTS = process.env.FONTS || "."; const out = process.argv[2] || path.join(root, "docs/assets/drama");
const b64 = (f) => fs.readFileSync(f).toString("base64");
const font = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(FONTS, f))})}`;
const man = (n) => "data:image/png;base64," + b64(path.join(root, `docs/realstats/img/s/${n}.png`));
export const MIN = 5, MAX = 40;   // under 5 is never shown (Hill 4.49); 40 stands for 40 and up
const X0 = 330, X1 = 1085, at = (n) => X0 + (X1 - X0) * Math.min(20, n) / 20;
export const css = () => font("Slab", 400, "alfa-slab-one-latin-400-normal.woff2") + font("Cond", 700, "barlow-condensed-latin-700-normal.woff2") + font("Cond", 800, "barlow-condensed-latin-800-normal.woff2") + `
*{box-sizing:border-box;margin:0}body{background:transparent}
.st{position:relative;width:1200px;height:216px;overflow:hidden;border-radius:22px;border:6px solid #f4ebd9;background:repeating-linear-gradient(90deg,#2f7a3a 0 75px,#287033 75px 150px)}
.pn{position:absolute;left:0;top:0;bottom:0;width:250px;background:#0e1b33;border-right:6px solid #f4ebd9;text-align:center;color:#f4ebd9;z-index:3}
.pn i{display:block;font:800 44px/1 Cond;letter-spacing:5px;margin-top:12px}.pn b{display:block;font:400 132px/1 Slab;margin-top:0}
.lane{position:absolute;left:250px;right:0;top:88px;height:58px;background:#a4683a;border:solid #f4ebd9;border-width:4px 0}
.fill{position:absolute;left:250px;top:92px;height:50px;background:#ffd23f}
.bs{position:absolute;width:40px;height:40px;top:97px;background:#fff;border:4px solid #0e1b33;transform:translateX(-50%) rotate(45deg)}
.hp{position:absolute;width:52px;height:50px;top:92px;transform:translateX(-50%)}
.lb{position:absolute;top:155px;transform:translateX(-50%);font:800 42px/1 Cond;color:#fff;white-space:nowrap;text-shadow:0 0 6px #0b2a1d,0 2px 0 #0b2a1d,0 0 3px #0b2a1d;opacity:.8}
.lb.on{color:#ffd23f;opacity:1}
.mn{position:absolute;image-rendering:pixelated;z-index:2}`;
export function strip(n) {
  const pose = n >= 20 ? "flyball" : n >= 15 ? "slide" : "sprint", x = at(n), h = 142;
  const bases = [[5, "BALLGAME"], [10, "HIGH DRAMA"], [15, "CLASSIC"], [20, "LEGEND"]];
  return `<div class="st"><div class="pn"><i>DRAMA</i><b style="color:${n >= 10 ? "#ffd23f" : "#f4ebd9"};${n >= MAX ? "font-size:96px;margin-top:18px" : ""}">${n}${n >= MAX ? "+" : ""}</b></div><div class="lane"></div><div class="fill" style="width:${x - 250}px"></div>` +
    bases.map(([v, l]) => (v < 20 ? `<div class="bs" style="left:${at(v)}px"></div>` : `<svg class="hp" style="left:${at(v)}px" viewBox="0 0 52 50"><path d="M4 4H48V28L26 46L4 28Z" fill="#fff" stroke="#0e1b33" stroke-width="4"/></svg>`) +
      `<div class="lb${n >= v ? " on" : ""}" style="left:${at(v)}px">${l}</div>`).join("") +
    `<img class="mn" src="${man(pose)}" style="height:${h}px;left:${x - (pose === "slide" ? 110 : 66)}px;top:${pose === "slide" ? 8 : 2}px"></div>`;
}
export async function shoot(list, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 1200, height: 216 } });
  for (const [name, html] of list) { await p.setContent(`<style>${css()}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.locator("body > div").screenshot({ path: path.join(dir, name + ".png"), omitBackground: true }); }
  await b.close();
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const L = []; for (let n = MIN; n <= MAX; n++) L.push([String(n), strip(n)]);
  await shoot(L, out); console.log(L.length + " strips in " + out);
}
