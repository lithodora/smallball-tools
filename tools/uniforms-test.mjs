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
// the team page's Home / Away / White switch (kit.js) keeps its own copy of the colour rules: it must agree with the games
const kit = fs.readFileSync(path.join(root, "club-kit/extension/kit.js"), "utf8"), cut = /const UNW_MATH = (\(\(\) => \{[\s\S]*?\n  \}\)\(\));/.exec(kit);
if (!cut) ok(false, "UNW_MATH found in kit.js");
else {
  const looks = new Function("return " + cut[1])(); let off = 0, seen = 0, notWhite = 0, noW = 0;
  for (const x of clubs) {
    const L = looks(x), away = m.choose(x, clubs.find((y) => m.choose(x, y)[0].flipped && !m.choose(x, y)[1].flipped && m.choose(x, y)[0].cap.h === m.read(x).uni.h && m.choose(x, y)[0].cap.s === m.read(x).uni.s) || x)[0], k = m.asKit(away);
    if (away.flipped && !m.isWhite(away)) seen++; if (away.flipped && !m.isWhite(away) && (k.hat !== L.a.hat || k.uni !== L.a.uni)) off++;
    if (!L.w) noW++; else if (!m.isWhite(m.read(L.w))) notWhite++;
  }
  ok(!off && seen > 20, "team page away colours match the games (" + seen + " clubs, " + off + " off)"); ok(!notWhite, "team page White is white (" + notWhite + " not; " + noW + " clubs already have a white uniform)");
}
process.exit(fail ? 1 : 0);
