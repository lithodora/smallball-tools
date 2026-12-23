// 🏟 Hit! (smallball.club/hit/): copies the picked Skin Gallery parks into docs/hit/parks/ and writes docs/hit/parks.json
// (home plate, mound and the wall, from the Skin Builder's own measurements in docs/skins/builder/parks.js).
//   node scripts/hit-parks.mjs          (needs ImageMagick's `convert` for the small pictures)
// The pictures are copies on purpose: the game only ever shows parks somebody looked at and picked here.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { execFileSync } from "node:child_process";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."), BOT = "https://smallball-bot.bamafan425.workers.dev/skins/", out = path.join(root, "docs/hit/parks");
// [file name, SmallBall park, name on the button, made by, where from (Gallery id, or a file in docs/skins/), what a homer says, sound]
const PICKS = [
  ["ocean", 12, "Ocean Park", "TRD", "c12-modern-ocean-park-b6eax", "SPLASH!", "splash"],
  ["beach", 6, "Paradise Beach", "TRD", "c06-paradise-park-2-0-zy4qr", "Beach ball!", "cheer"],
  ["cupcake", 12, "Cupcake Park", "NS", "c12-cupcake-park-01ej1", "Yum! In the frosting!", "cheer"],
  ["toy", 7, "Toy Stadium", "NS", "c07-toy-stadium-9ebkj", "Over the blocks!", "cheer"],
  ["dino", 11, "Jurassic Park", "TRD", "c11-modern-jurassic-park-56qmt", "ROAR!", "cheer"],
  ["wonder", 8, "Wonderland", "Mo", "c08-alice-in-wonderland-jdulq", "Down the rabbit hole!", "cheer"],
  ["space", 5, "Outer Space", "slipnsliders", "park05-out-of-this-world.jpg", "Blast off!", "cheer"],
  ["world", 5, "World Park", "TRD", "c05-modern-world-park-revised-zbnei", "Out of this world!", "cheer"],
  ["league", 2, "League Park", "TRD", "c02-modern-league-park-2nwj3", "Into the crowd!", "cheer"],
  ["monster", 6, "Monster Park", "TRD", "c06-modern-monster-park-coj7j", "MONSTER shot!", "cheer"],
  ["brick", 7, "BrickYard", "TRD", "c07-modern-brickyard-ee6r3", "Over the ivy!", "cheer"],
  ["harbor", 8, "Alice's Park", "TRD", "c08-modern-alice-s-park-het4e", "Out to the harbor!", "cheer"],
  ["century", 13, "Centennial Park", "TRD", "c13-modern-centennial-park-zcigf", "Way out of here!", "cheer"]
];
const box = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, "docs/skins/builder/parks.js"), "utf8"), box); const P = box.window.SB_PARKS;
// a wall line with only the corners that matter (within 1.5 px)
const thin = (L) => { if (L.length < 3) return L; const [a, b] = [L[0], L[L.length - 1]], n = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, at = 0; L.forEach((p, i) => { const d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / n; if (d > m) { m = d; at = i; } }); return m <= 1.5 ? [a, b] : [...thin(L.slice(0, at + 1)).slice(0, -1), ...thin(L.slice(at))]; };
const r = (L) => L.map((p) => p.map(Math.round));
fs.mkdirSync(out, { recursive: true });
const parks = [];
for (const [f, n, name, by, src, hr, snd] of PICKS) {
  const p = P[n], file = path.join(out, f + ".jpg");
  if (/\.jpg$/.test(src)) fs.copyFileSync(path.join(root, "docs/skins", src), file);
  else { const q = await fetch(BOT + src + ".jpg"); if (!q.ok) throw new Error(src + " " + q.status); fs.writeFileSync(file, Buffer.from(await q.arrayBuffer())); }
  execFileSync("convert", [file, "-resize", "280x", "-quality", "78", path.join(out, f + ".th.jpg")]);
  parks.push({ f, name, by, w: p.w, h: p.h, home: p.home.map(Math.round), mound: p.mound.map(Math.round), foot: r(thin(p.wall.map((q) => [q[0], q[1]]))), top: r(thin(p.wall.map((q) => [q[0], q[2]]))), hr, snd });
}
fs.writeFileSync(path.join(root, "docs/hit/parks.json"), JSON.stringify({ v: 1, parks }).replace(/\{"f"/g, '\n{"f"') + "\n");
console.log(parks.length + " parks, " + parks.map((p) => p.f + " " + p.foot.length + "/" + p.top.length).join(", "));
