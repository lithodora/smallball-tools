// 👕 Home and away uniforms check: the colour picking in club-kit/extension/uniforms.js, on every club in
// docs/players/leaders.json against every other (no browser needed).
// usage: node tools/uniforms-test.mjs
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const mod = { exports: {} }; new Function("module", fs.readFileSync(path.join(root, "club-kit/extension/uniforms.js"), "utf8"))(mod);
const m = mod.exports; let fail = 0; const ok = (c, t) => { console.log((c ? "  ok   " : "  FAIL ") + t); if (!c) fail++; };
const clubs = Object.values(JSON.parse(fs.readFileSync(path.join(root, "docs/players/leaders.json"), "utf8")).teams).map((t) => ({ hat: +t.hat || 0, uni: +t.uni || 0 }));
const kk = { hat: 57, uni: 232 }, navy = { hat: 169, uni: 172 }, whiteHome = { hat: 240, uni: 31 };   // red with a white cap; blue; white with a red cap
let [a, h] = m.choose(kk, navy);
ok(m.isWhite(a) && a.cap.s === 1 && !h.flipped, "red uniform + white cap travels as white uniform + red cap; the home club keeps its own");
[a, h] = m.choose(kk, whiteHome); ok(!a.flipped && !h.flipped, "at a club in white, the away club keeps its own red");
[a, h] = m.choose(kk, kk); ok(m.isWhite(a) !== m.isWhite(h), "the same colours on both sides: one wears white");
let alike = 0, noWhite = 0; for (const x of clubs) for (const y of clubs) { const [p, q] = m.choose(x, y); if (m.alike(p, q)) alike++; if (q.flipped && !m.isWhite(p) && !m.isWhite(q)) noWhite++; }
ok(!alike, clubs.length ** 2 + " pairings, none alike (" + alike + ")"); ok(!noWhite, "the home club only changes when that puts one side in white (" + noWhite + ")");
// one-uniform clubs (the switch on the club's page) keep their own colours, and the other club makes way
let moved = 0, clash = 0; const same = (w, k) => !w.flipped && JSON.stringify([w.cap, w.uni]) === JSON.stringify([m.read(k).cap, m.read(k).uni]);
for (const x of clubs) for (const y of clubs) {
  const p = m.choose(x, y, [true, false]), q = m.choose(x, y, [false, true]), b = m.choose(x, y, [true, true]);
  if (!same(p[0], x) || !same(q[1], y) || !same(b[0], x) || !same(b[1], y)) moved++;
  if (m.alike(...p) || m.alike(...q)) clash++;
}
ok(!moved, "a club with one uniform always wears its own colours (" + moved + ")"); ok(!clash, "the other club makes way for it, none alike (" + clash + ")");
// the club page's switch (kit.js) keeps its own copy of the away colours: it must agree with the games
const kit = fs.readFileSync(path.join(root, "club-kit/extension/kit.js"), "utf8"), cut = /const UNW_AWAY = (\(\(\) => \{[\s\S]*?\n  \}\)\(\));/.exec(kit);
if (!cut) ok(false, "UNW_AWAY found in kit.js");
else {
  const awayOf = new Function("return " + cut[1])(); let off = 0, seen = 0;
  for (const x of clubs) {   // against a home club it doesn't clash with, the away club simply flips
    const y = clubs.find((c) => { const [a, h] = m.choose(x, c); return a.flipped && !h.flipped && JSON.stringify(a.cap) === JSON.stringify(m.read(x).uni) && (!m.isWhite(a) || m.read(x).cap.s <= 0.2); }); if (!y) continue;
    seen++; const k = m.asKit(m.choose(x, y)[0]), l = awayOf(x); if (k.hat !== l.hat || k.uni !== l.uni) off++;
  }
  ok(!off && seen > 60, "club page away colours match the games (" + seen + " clubs, " + off + " off)");
}
process.exit(fail ? 1 : 0);
