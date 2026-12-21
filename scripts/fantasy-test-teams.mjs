// 🧪 Makes the SmallBall Fantasy TEST teams once (Slip, Dec 21 2026: "build out some test matchups and teams for some
// testing over next week"). Eight pretend managers draft from the current board, each with its own style, under the real
// rules (level slots, pitchers, cap, men per club, active clubs only). The Real Stats robot then scores them every day
// from rules.test.start and plays daily head-to-head matchups (scripts/fantasy.mjs, testLeague).
//   node scripts/fantasy-test-teams.mjs [--seed 487]      writes docs/fantasy/test-teams.json (run again to redraft)
import fs from "fs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const R = JSON.parse(fs.readFileSync("docs/fantasy/rules.json", "utf8"));
const idx = JSON.parse(fs.readFileSync("docs/fantasy/index.json", "utf8"));
const B = JSON.parse(fs.readFileSync(`docs/fantasy/${idx.current}/board.json`, "utf8"));
let seed = Number(arg("seed", 487));
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const men = B.men.map((m) => Object.fromEntries(B.cols.map((k, i) => [k, m[i]]))).filter((m) => (B.clubs[m.t] || [])[4] && m.G > 0);
const lgOf = (t) => B.clubs[t][1];
const slotOK = (sl, lg) => !sl.lg.length || sl.lg.includes(lg);
const STYLES = [
  ["Hot Dog Heroes", "Chalk: the top points-per-game men", (m) => m.ppg],
  ["Moneyball Mice", "Value: most points per dollar", (m) => m.ppg / m.$],
  ["Bell Ringers", "Pitching first: best arms, cheap bats", (m) => (m.role === "P" ? 3 : 1) * m.ppg],
  ["Knuckle Sandwich", "Stars and scrubs: pays up early, bargains late", (m) => m.ppg * (m.$ >= 14 ? 1.6 : 1)],
  ["The Farmhands", "Workhorses: men who play the most games", (m) => m.G + m.ppg],
  ["Rosin Bags", "Hot hands: best single game so far", (m) => m.hi],
  ["Centennial Walkers", "Grab bag: a little luck in every pick", (m) => m.ppg * (0.4 + rnd() * 1.2)],
  ["Ladder Jumpers", "Today's form: who scored best today", (m) => m.day + m.ppg],
];
const RO = R.roster, cap = R.price.cap || 999, minP = Math.min(...men.map((m) => m.$));
function draft(score) {
  const pick = [], used = new Set(), club = {};
  let spent = 0, pit = 0;
  for (let si = 0; si < RO.slots.length; si++) {
    const left = RO.slots.length - si - 1, needP = RO.pitchers - pit;
    const ok = men.filter((m) => !used.has(m.id) && slotOK(RO.slots[si], lgOf(m.t)) && (club[m.t] || 0) < RO.perClub
      && spent + m.$ + left * minP <= cap
      && (m.role === "P" ? needP > 0 : needP <= left))
      .map((m) => [m, score(m) * (0.85 + rnd() * 0.3)]).sort((a, b) => b[1] - a[1]);
    const m = ok.length ? ok[0][0] : null;
    if (!m) return null;
    pick.push([si, m.id]); used.add(m.id); club[m.t] = (club[m.t] || 0) + 1; spent += m.$; if (m.role === "P") pit++;
  }
  return { men: pick, spent };
}
const teams = STYLES.map(([name, style, score]) => { const d = draft(score); if (!d) throw new Error("couldn't draft " + name); return { name, style, ...d }; });
fs.writeFileSync("docs/fantasy/test-teams.json", JSON.stringify({ v: 1, start: R.test.start, drafted: new Date().toISOString(), season: idx.current, teams }, null, 1) + "\n");
console.log(teams.map((t) => `${t.name}: $${t.spent}`).join("\n"));
