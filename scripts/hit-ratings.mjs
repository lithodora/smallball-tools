// 🎮 Player ratings for the game at smallball.club/hit/ (docs/realstats/all/ratings.json), from public box scores only: what a man has done, never his SmallBall skills.
// Four digits a man, 0 to 9, each his place among everybody: contact (few strikeouts, many hits), power (homers and extra bases), arm (strikeouts and runs allowed), glove (errors).
// A man with few games sits near the middle (5). Made again by the Real Stats robot each run (.github/workflows/archive.yml).   node scripts/hit-ratings.mjs [--print id,id]
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "../docs/realstats/all/");
export function ratings(dir = DIR) {
  const men = []; for (const f of fs.readdirSync(dir + "players").filter((f) => /^\d+\.json$/.test(f))) {
    const d = JSON.parse(fs.readFileSync(dir + "players/" + f)), at = Object.fromEntries(d.cols.map((c, i) => [c, i]));
    for (const [id, m] of Object.entries(d.p)) { const t = {}; for (const k of ["ab", "h", "b2", "b3", "hr", "bb", "k", "po", "a", "e", "ip", "ra", "bba", "ka"]) t[k] = m.gl.reduce((s, r) => s + (+r[at[k]] || 0), 0); men.push([+id, t]); }
  }
  const all = men.reduce((s, [, t]) => { for (const k in t) s[k] = (s[k] || 0) + t[k]; return s; }, {}), avg = (n, d) => n(all) / (d(all) || 1);
  // each rate is pulled toward the league's until there's enough to go on (few = how many tries count as "enough")
  const rate = (n, d, few) => { const m = avg(n, d); return ([, t]) => (d(t) ? (n(t) + m * few) / (d(t) + few) : null); };
  const pa = (t) => t.ab + t.bb, R = [
    rate((t) => t.h - .8 * t.k, pa, 60), rate((t) => t.b2 + 2 * t.b3 + 4 * t.hr, (t) => t.ab, 60), rate((t) => t.ka - .7 * t.bba - .6 * t.ra, (t) => t.ip, 12), rate((t) => -t.e, (t) => t.po + t.a + t.e, 40)];
  const cols = R.map((f) => { const v = men.map(f), s = v.filter((x) => x != null).sort((a, b) => a - b), at = (x) => { let lo = 0, hi = s.length; while (lo < hi) { const m = lo + hi >> 1; s[m] < x ? lo = m + 1 : hi = m; } return lo; }; return v.map((x) => (x == null ? 5 : Math.min(9, Math.floor(at(x) / s.length * 10)))); });
  return { v: 1, cols: ["contact", "power", "arm", "glove"], m: Object.fromEntries(men.map(([id], i) => [id, cols.map((c) => c[i]).join("")]).filter(([, r]) => r !== "5555").sort((a, b) => a[0] - b[0])) };
}
export function write(dir = DIR) { const r = ratings(dir), f = dir + "ratings.json", s = JSON.stringify(r) + "\n"; if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== s) fs.writeFileSync(f, s); return Object.keys(r.m).length; }
if (process.argv[1] === fileURLToPath(import.meta.url)) { const n = write(); console.log("🎮 ratings for", n, "men"); const i = process.argv.indexOf("--print"); if (i > 0) { const r = ratings().m; for (const id of process.argv[i + 1].split(",")) console.log(id, r[id]); } }
