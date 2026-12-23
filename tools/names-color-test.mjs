// 🏷️ On an owner's own card the names are in the look's color and the other words are white. On every everyday picture the owner's name is
// dark red, in the Club Kit's 2005 colors (KIT05 in draw.mjs). Run: node tools/names-color-test.mjs
import fs from "node:fs"; import assert from "node:assert";
import * as D from "../discord-bot/art/draw.mjs"; import { newsSvg } from "../discord-bot/art/news.mjs";
const f = (n) => new Uint8Array(fs.readFileSync(new URL("../discord-bot/art/" + n, import.meta.url))); D.setFonts(f("AlfaSlabOne-Regular.ttf"), f("BarlowCondensed-ExtraBold.ttf"), f("KitSans-Bold.ttf"), f("KitSans-Regular.ttf"));
const lum = (c) => 0.3 * parseInt(c.slice(1, 3), 16) + 0.59 * parseInt(c.slice(3, 5), 16) + 0.11 * parseInt(c.slice(5, 7), 16), gap = (a, b) => [1, 3, 5].reduce((s, i) => s + Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)), 0);
for (const look of [...Object.keys(D.LOOKS), "own:0a5c36-f2b705-tri", "own:7a1fa2-00e5ff-net", "own:000000-ffffff-pin", "own:000000-000000-diag", "own:00000a-000000-ring"]) {   // + owners' own colors (My Look)
  const L = D.themeOf(look), n = D.nameC(L), c = { id: "748", club: "Head Hunters", owner: "Godric", look, rank: "4", wl: "1-0" };
  assert.match(n, /^#[0-9a-f]{6}$/); assert.ok(lum(n) >= 120, look + " is bright enough"); assert.ok(lum(n) - lum(L.pn) > 95, look + " reads on its board"); assert.ok(gap(n, "#ffffff") > 120, look + " isn't white");
  const svg = D.clubSvg({ ...c, rec: { w: 3, l: 1, c: 0, r: 0, t: 1 } }); assert.match(svg, new RegExp(`fill="${n}"[^>]*>Godric<`), look + ": the owner"); assert.match(svg, new RegExp(`fill="#fff"[^>]*><tspan fill="${n}">Head Hunters</tspan> · 748<`), look + ": the club, then a white number");
  for (const x of [D.zoneSvg({ z: "near", title: "T", rows: [c, c] }), D.zoneSvg({ z: "ace", title: "T", rows: [c] }), D.resultSvg({ title: "T", head: "Godric takes #4", win: 0, rows: [{ ...c, score: "5" }, { ...c, id: "1", owner: "Al", score: "0" }] })]) {
    assert.match(x, /fill="#990000"[^>]*>Godric</, look + ": the owner is dark red"); assert.match(x, />ID#: 748</); assert.doesNotMatch(x, /Alfa|Barlow|stroke-linejoin="round"/, "plain Arial, no outlined letters"); assert.deepEqual([...new Set([...x.matchAll(/<(?:text|tspan)[^>]*? fill="([^"]+)"/g)].map((m) => m[1]))].filter((k) => ![...Object.values(D.KIT05), "#fff", "#ffffff"].includes(k)), [], look + ": only the 2005 colors"); assert.ok(x.includes(`stop-color="${L.edge}"`), look + ": the owner's stripe"); }
}
assert.match(D.matchSvg({ ch: "Al", df: "Bo", need: 3 }), /<tspan fill="#5cc8ff">AL<\/tspan> MUST</);
assert.match(newsSvg({ kind: "takes", title: "HILL RESULT", big: "Al takes #4" }), /<tspan fill="#990000">Al<\/tspan> takes #4</); assert.doesNotMatch(newsSvg({ kind: "ace", big: "The Ace holds" }), /<tspan/);
const long = newsSvg({ kind: "holds", big: "A very long owner name that needs two whole lines holds #12" }); assert.ok((long.match(/<tspan/g) || []).length === 2 && />[^<]*holds #12</.test(long));
// the two palettes are the Club Kit's own (VIN_CSS and VIN_NIGHT)
const kit = fs.readFileSync(new URL("../club-kit/extension/kit.js", import.meta.url), "utf8"), vin = kit.slice(kit.indexOf("const VIN_CSS"), kit.indexOf("const vinUse"));
for (const k of ["row2", "win", "line", "navy", "red", "name", "ink", "money"]) for (const P of [D.DAY05, D.NIGHT05]) assert.ok(vin.includes(P[k]), k + " " + P[k] + " is a Club Kit 2005 color");
for (const P of [D.DAY05, D.NIGHT05]) assert.deepEqual(Object.keys(P), Object.keys(D.KIT05));
console.log("Name color test: all good");
