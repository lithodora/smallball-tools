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
process.exit(fail ? 1 : 0);
