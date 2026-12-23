// ⚾ Hit! (smallball.club/hit/): packs SmallBall's own batting and pitching sprites into docs/hit/men.bin + men.json.
// Run by hand only when SmallBall changes its sprites:
//   node scripts/hit-art.mjs https://play.smallball.com/game/reels.<hash>.json     (or a saved copy of that file)
// men.bin = one gzipped sheet, a byte per pixel = SmallBall's color number, so the page can paint any club's cap, uniform and
// skin by itself (kitPal in docs/hit/app.mjs, the same recolor as scripts/sky.mjs). men.json = where each move sits + the colors.
import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib";
const src = process.argv[2]; if (!src) { console.error("Which reels file? See the top of this script."); process.exit(1); }
const j = /^https:/.test(src) ? await (await fetch(src)).json() : JSON.parse(fs.readFileSync(src, "utf8"));
const un = (b) => zlib.gunzipSync(Buffer.from(b, "base64")), meta = JSON.parse(un(j.meta)), pix = un(j.pix);
const reel = (n, d, e = 1) => meta.reels.find((r) => r.name === n).dirs.find((f) => f.d === d).f.filter((_, i) => i % e === 0);
// [our name, SmallBall's move, its direction, keep every Nth picture]
const MOVES = [["swing", "offense.swing", 0], ["idle", "offense.swing.idle", 0], ["swingL", "offense.swing", 1], ["idleL", "offense.swing.idle", 1], ["pitch", "defense.pitch.throw", 0], ["catcher", "defense.catcher", 0], ["high", "defense.catch.high", 4], ["stand", "defense.stand", 4, 3], ["diveR", "defense.run.catch", 2], ["diveL", "defense.run.catch", 6],
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((d) => ["run" + d, "defense.run", d, 2]), ...[0, 1, 2, 3, 4, 5, 6, 7].map((d) => ["throw" + d, "defense.throw", d, 3]),
  ...[1, 3, 5, 7].map((d) => ["go" + d, "offense.run", d, 2]), ["scoop", "defense.catch.ground", 4, 2],
  ...[3, 5, 7].map((d) => ["slide" + d, "offense.runner.slide", d, 2]), ...[3, 5, 7].map((d) => ["jump" + d, "offense.runner.start", d]), ...[1, 3, 5].map((d) => ["lead" + d, "offense.runner.step", d, 2])];   // 0 = running away from us, then clockwise
const at = {}; let H = 0, W = 0;
for (const [k, n, d, e] of MOVES) {
  const F = reel(n, d, e); let l = 0, t = 0, r = 0, b = 0;
  for (const [w, h, hx, hy] of F) { l = Math.min(l, -hx); t = Math.min(t, -hy); r = Math.max(r, w - hx); b = Math.max(b, h - hy); }
  l = Math.max(l, -44); r = Math.min(r, 46); t = Math.max(t, -46); b = Math.min(b, 10);   // a few frames have far-off stray pixels
  const w = r - l, h = b - t, c = Math.min(F.length, Math.floor(1600 / w));
  at[k] = { y: H, w, h, ax: -l, ay: -t, n: F.length, c }; H += h * Math.ceil(F.length / c); W = Math.max(W, w * c);
}
const sheet = Buffer.alloc(W * H);
for (const [k, n, d, e] of MOVES) reel(n, d, e).forEach(([w, h, hx, hy, o], i) => {
  const a = at[k], X = (i % a.c) * a.w, Y = a.y + Math.floor(i / a.c) * a.h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const cx = a.ax - hx + x, cy = a.ay - hy + y; if (cx >= 0 && cy >= 0 && cx < a.w && cy < a.h) sheet[(Y + cy) * W + X + cx] = pix[o + y * w + x]; }
});
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../docs/hit");
fs.writeFileSync(path.join(out, "men.bin"), zlib.gzipSync(sheet, { level: 9 }));
fs.writeFileSync(path.join(out, "men.json"), JSON.stringify({ v: 1, w: W, h: H, at, pal: meta.palette }) + "\n");
console.log(`men.bin: ${W}x${H}, ${fs.statSync(path.join(out, "men.bin")).size} bytes`);
