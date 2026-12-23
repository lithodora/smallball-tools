// 👕 Look-alike uniforms check: the colour picking in club-kit/extension/uniforms.js, on every club in
// docs/players/leaders.json against every other (no browser needed).
// usage: node tools/uniforms-test.mjs
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const mod = { exports: {} }; new Function("module", fs.readFileSync(path.join(root, "club-kit/extension/uniforms.js"), "utf8"))(mod);
const m = mod.exports; let fail = 0; const ok = (c, t) => { console.log((c ? "  ok   " : "  FAIL ") + t); if (!c) fail++; };
const clubs = Object.values(JSON.parse(fs.readFileSync(path.join(root, "docs/players/leaders.json"), "utf8")).teams).map((t) => ({ hat: +t.hat || 0, uni: +t.uni || 0 }));
const kk = { hat: 57, uni: 232 }, navy = { hat: 169, uni: 172 }, whiteHome = { hat: 240, uni: 31 };   // red with a white cap; blue; white with a red cap
const own = (w, k) => !w.flipped && JSON.stringify([w.cap, w.uni]) === JSON.stringify([m.read(k).cap, m.read(k).uni]);
let [a, h] = m.choose(kk, navy, -1); ok(own(a, kk) && own(h, navy), "red at blue: nobody changes");
[a, h] = m.choose(kk, kk, -1); ok(m.isWhite(a) && a.cap.s === 1 && own(h, kk), "red at red, neither is yours: the visitors go white with a red cap");
[a, h] = m.choose(kk, kk, 0); ok(own(a, kk) && m.isWhite(h), "red at red, you are the visitors: the home club goes white");
[a, h] = m.choose(kk, kk, 1); ok(m.isWhite(a) && own(h, kk), "red at red, you are at home: the visitors go white");
[a, h] = m.choose(whiteHome, whiteHome, -1); ok(!m.isWhite(a) && own(h, whiteHome), "white at white: the visitors wear their cap colour");
let alike = 0, wrong = 0, same = 0, white = 0, other = 0;
for (const x of clubs) for (const y of clubs) for (const mine of [-1, 0, 1]) {
  const w = m.choose(x, y, mine), k = [x, y], t = mine === 0 ? 1 : 0, clash = m.alike(m.read(x), m.read(y));
  if (m.alike(w[0], w[1])) alike++;
  if (!own(w[1 - t], k[1 - t]) || own(w[t], k[t]) === clash) wrong++;
  if (!clash) same++; else if (m.isWhite(w[t])) white++; else other++;
}
ok(!alike, clubs.length ** 2 + " pairings, each as yours, theirs and neither: none alike (" + alike + ")");
ok(!wrong, "both in their own colours (" + same + "), or only the other club changes: to white (" + white + ") or another colour (" + other + "); broken: " + wrong);
// home and away uniforms are off for now (HOME_AWAY), in both files alike
const flag = (f) => (/const HOME_AWAY = (true|false);/.exec(fs.readFileSync(path.join(root, "club-kit/extension", f), "utf8")) || [])[1];
ok(flag("kit.js") && flag("kit.js") === flag("uniforms.js"), "kit.js and uniforms.js agree on HOME_AWAY (" + flag("kit.js") + ")");
// the club page's switch (kit.js) keeps its own copy of the away colours: it must agree with the games
const kit = fs.readFileSync(path.join(root, "club-kit/extension/kit.js"), "utf8"), cut = /const UNW_AWAY = (\(\(\) => \{[\s\S]*?\n  \}\)\(\));/.exec(kit);
if (!cut) ok(false, "UNW_AWAY found in kit.js");
else {
  const awayOf = new Function("return " + cut[1])(); let off = 0, seen = 0;
  for (const x of clubs) {   // against a home club it doesn't clash with, the away club simply flips
    const y = clubs.find((c) => { const [a, h] = m.homeAway(x, c); return a.flipped && !h.flipped && JSON.stringify(a.cap) === JSON.stringify(m.read(x).uni); }); if (!y) continue;
    seen++; const k = m.asKit(m.homeAway(x, y)[0]), l = awayOf(x); if (k.hat !== l.hat || k.uni !== l.uni) off++;
  }
  ok(!off && seen > 60, "club page away colours match the games (" + seen + " clubs, " + off + " off)");
}
process.exit(fail ? 1 : 0);
