// 🤚 Who plays left-handed (docs/realstats/hands.json), read from the newest box score of every man in Real Stats.
// Why: SmallBall's club pages leave out the L for men whose hand was never set by hand: in games SmallBall works it out from the
// player ID (about 1 in 8 is a lefty), but the club page shows them as righties. Box scores (card.leftHanded) are always right.
// The Club Kit adds the missing L from this file and Collector Cards use it for men with no counted games.
// Usage: node scripts/hands.mjs (runs in the Real Stats robot, after scripts/archive.mjs). Test: node tools/hands-test.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (_) { return d; } };

// player ID -> 1 lefty / 0 righty; the newest season he played in wins (names.json rows: [id, name, club, lefty in his last game])
export function lastHands(root = ROOT) {
  const dir = path.join(root, "docs/realstats"), M = new Map();
  for (const s of fs.readdirSync(dir).filter((x) => /^\d+$/.test(x)).sort((a, b) => a - b))
    for (const r of readJ(path.join(dir, s, "names.json"), {}).p || []) M.set(+r[0], r[3] ? 1 : 0);
  return M;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const M = lastHands(), l = [...M].filter(([, h]) => h).map(([id]) => id).sort((a, b) => a - b);
  if (!M.size) { console.log("🤚 No names yet."); process.exit(0); }
  const f = path.join(ROOT, "docs/realstats/hands.json"), body = JSON.stringify({ v: 1, l });
  if (JSON.stringify(readJ(f, null)) !== body) fs.writeFileSync(f, body);
  console.log(`🤚 ${l.length} lefties of ${M.size} men.`);
}
