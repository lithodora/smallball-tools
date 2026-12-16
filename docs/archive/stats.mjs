// 📚 SmallBall Real Stats: the stat formulas, shared by the website (docs/archive/) and the robot
// (scripts/archive.mjs; ES module, .mjs so Node runs it too), so a number on a leader board and on a player page are always worked out the same way.
// Everything here uses only box-score numbers (never skills).
//
// "+" stats compare a man with the average at HIS star tier and in HIS parks (100 = average, 120 = 20% better),
// because SmallBall's tiers play very different games (about 12 runs a game at the low tiers, 19 at 9 stars).

export const TIERS = [["all", "All tiers"], ["1-4", "1–4★"], ["5-7", "5–7★"], ["8+", "8★ and up"]];
export const tierOf = (s) => (s >= 8 ? "8+" : s >= 5 ? "5-7" : s >= 1 ? "1-4" : "");
export const inTier = (s, t) => t === "all" || tierOf(s) === t;

// Which games count. Each game carries flags f: 1 = good match (SmallBall's flag: same star rating),
// 2 = Pro League game, 4 = clubs within 1 star of each other (by tenths, e.g. 8.5★ vs 7.5★), 8 = exhibition.
export const MATCH = [["good", "Good matches", "Both clubs at the same star rating (SmallBall's good match)"], ["near", "Good matches+", "Good matches plus clubs within one star of each other, e.g. 8.5★ vs 7.5★"], ["all", "All games", "Every finished game, exhibitions too"]];
export const LEAGUE = [["any", "All leagues"], ["pl", "Pro League only"]];
export const modeOK = (f, match, lg) => (match === "good" ? f & 1 : match === "near" ? f & 4 : true) && (lg !== "pl" || f & 2);

// game log columns (the robot's GL): index by name. s = his club's star, os = the other club's, f = flags above
export const GL = ["g", "d", "t", "o", "home", "pos", "spot", "oL", "pk", "os", "s", "f", "w", "ab", "h", "b2", "b3", "hr", "bb", "k", "rbi", "po", "a", "e", "dp", "ip", "ha", "ra", "bba", "ka", "hra"];
export const C = Object.fromEntries(GL.map((k, i) => [k, i]));
const SUM = GL.slice(C.ab);

// add up game-log rows
export function totals(rows) {
  const m = { g: rows.length, pg: 0, pw: 0, pl: 0, gs: {}, ra9x: 0, obpx: 0, slgx: 0 };
  for (const k of SUM) m[k] = 0;
  for (const r of rows) {
    for (let i = C.ab; i < r.length; i++) m[GL[i]] += r[i] || 0;
    if (r[C.ip] > 0) { m.pg++; if (r[C.w]) m.pw++; else m.pl++; }
    m.gs[r[C.pos]] = (m.gs[r[C.pos]] || 0) + 1;
  }
  m.pa = m.ab + m.bb; m.b1 = m.h - m.b2 - m.b3 - m.hr; m.tb = m.b1 + 2 * m.b2 + 3 * m.b3 + 4 * m.hr;
  return m;
}

// league context from explore.json: averages per park|star cell, run values, FIP constant
export function context(X, match = "good", league = "any") {
  const ok = (f) => f === undefined || modeOK(+f, match, league);
  const bat = {}, team = {}, all = { ab: 0, h: 0, b2: 0, b3: 0, hr: 0, bb: 0, k: 0 }, pit = { r: 0, ip: 0, hr: 0, bb: 0, k: 0, h: 0 };
  for (const [key, c] of Object.entries(X.bat || {})) {
    const [pk, , , s, fl] = key.split("|"); if (!ok(fl)) continue; const k = pk + "|" + s, b = bat[k] = bat[k] || { ab: 0, h: 0, b2: 0, b3: 0, hr: 0, bb: 0, k: 0 };
    ["ab", "h", "b2", "b3", "hr", "bb", "k"].forEach((f, i) => { b[f] += c[i + 1]; all[f] += c[i + 1]; });
  }
  for (const [key, c] of Object.entries(X.team || {})) {
    const [pk, s, , fl] = key.split("|"); if (!ok(fl)) continue; const k = pk + "|" + s, t = team[k] = team[k] || { g: 0, r: 0, ip: 0 };
    t.g += c[0]; t.r += c[1]; t.ip += c[5] || 0;
    pit.r += c[1]; pit.ip += c[5] || 0; pit.hr += c[3]; pit.bb += c[7] || 0; pit.k += c[8] || 0; pit.h += c[6] || 0;
  }
  const rate = (b) => ({ obp: (b.h + b.bb) / (b.ab + b.bb || 1), slg: (b.h + b.b2 + 2 * b.b3 + 3 * b.hr) / (b.ab || 1) });
  const lg = rate(all), lw = X.lw || { b1: 0.47, b2: 1.05, b3: 1.03, hr: 1.44, bb: 0.62 };
  const rawW = (m) => (lw.b1 * (m.h - m.b2 - m.b3 - m.hr) + lw.b2 * m.b2 + lw.b3 * m.b3 + lw.hr * m.hr + lw.bb * m.bb) / (m.ab + m.bb || 1);
  const wScale = lg.obp / (rawW(all) || 1);
  const lgRA9 = pit.ip ? 9 * pit.r / pit.ip : 0;
  const fipC = pit.ip ? lgRA9 - (13 * pit.hr + 3 * pit.bb - 2 * pit.k) / pit.ip : 0;
  const cellB = {}; for (const [k, b] of Object.entries(bat)) if (b.ab >= 30) cellB[k] = rate(b);
  const cellR = {}; for (const [k, t] of Object.entries(team)) if (t.ip >= 27) cellR[k] = 9 * t.r / t.ip;
  // tier-only fallbacks when a park|star cell is too small
  const byS = {}; for (const [k, b] of Object.entries(bat)) { const s = k.split("|")[1], z = byS[s] = byS[s] || { ab: 0, h: 0, b2: 0, b3: 0, hr: 0, bb: 0, k: 0 }; for (const f in z) z[f] += b[f]; }
  const tierB = {}; for (const [s, b] of Object.entries(byS)) tierB[s] = rate(b);
  const byR = {}; for (const [k, t] of Object.entries(team)) { const s = k.split("|")[1], z = byR[s] = byR[s] || { r: 0, ip: 0 }; z.r += t.r; z.ip += t.ip; }
  const tierR = {}; for (const [s, z] of Object.entries(byR)) if (z.ip) tierR[s] = 9 * z.r / z.ip;
  return { lg, lw, wScale, lgRA9, fipC, cellB, cellR, tierB, tierR, rawW };
}

// a man's numbers, plain and advanced. rows = his game-log rows (any filter), X = context()
export function line(rows, X) {
  const m = totals(rows);
  const f = (a, b) => (b ? a / b : null);
  m.avg = f(m.h, m.ab); m.obp = f(m.h + m.bb, m.pa); m.slg = f(m.tb, m.ab); m.ops = m.obp != null && m.slg != null ? m.obp + m.slg : null;
  m.iso = m.slg != null ? m.slg - m.avg : null; m.babip = f(m.h - m.hr, m.ab - m.k - m.hr);
  m.kp = f(m.k, m.pa); m.bbp = f(m.bb, m.pa); m.hrp = f(m.hr, m.pa); m.xbh = f(m.b2 + m.b3 + m.hr, m.h);
  if (X) {
    m.woba = m.pa ? X.rawW(m) * X.wScale : null;
    // expected OBP/SLG at his parks and tiers, weighted by where he batted
    let po = 0, ps = 0, wa = 0, wb = 0, rx = 0, ri = 0;
    for (const r of rows) {
      const k = r[C.pk] + "|" + r[C.s], c = X.cellB[k] || X.tierB[r[C.s]] || X.lg, pa = r[C.ab] + r[C.bb];
      po += c.obp * pa; wa += pa; ps += c.slg * r[C.ab]; wb += r[C.ab];
      if (r[C.ip] > 0) { const ra = X.cellR[k] ?? X.tierR[r[C.s]] ?? X.lgRA9; rx += ra * r[C.ip]; ri += r[C.ip]; }
    }
    m.opsPlus = wa && wb && m.obp != null ? Math.round(100 * (m.obp / (po / wa) + m.slg / (ps / wb) - 1)) : null;
    if (m.ip > 0) {
      m.ra9 = 9 * m.ra / m.ip; m.whip = (m.ha + m.bba) / m.ip; m.k9 = 9 * m.ka / m.ip; m.bb9 = 9 * m.bba / m.ip; m.hr9 = 9 * m.hra / m.ip;
      m.fip = (13 * m.hra + 3 * m.bba - 2 * m.ka) / m.ip + X.fipC;
      m.ra9Plus = m.ra9 > 0 && ri ? Math.round(100 * (rx / ri) / m.ra9) : null;
      const bf = m.ip * 3 + m.ha + m.bba; m.kbb = bf ? (m.ka - m.bba) / bf : null; m.babipA = f(m.ha - m.hra, bf - m.bba - m.ka - m.hra);
    }
  } else if (m.ip > 0) { m.ra9 = 9 * m.ra / m.ip; m.whip = (m.ha + m.bba) / m.ip; m.k9 = 9 * m.ka / m.ip; }
  m.rf = m.g ? (m.po + m.a) / m.g : null; m.fpct = f(m.po + m.a, m.po + m.a + m.e);
  return m;
}

// Pythagorean win % (Pythagenpat: the exponent follows the scoring level)
export function pythag(rs, ra, g) {
  if (!g || rs + ra <= 0) return null; const x = Math.pow((rs + ra) / g, 0.287);
  return Math.pow(rs, x) / (Math.pow(rs, x) + Math.pow(ra, x));
}

export const fmt3 = (v) => (v == null || !isFinite(v) ? "—" : (v < 1 && v >= 0 ? v.toFixed(3).replace(/^0/, "") : v.toFixed(3)));
export const fmt2 = (v) => (v == null || !isFinite(v) ? "—" : v.toFixed(2));
export const pct = (v) => (v == null || !isFinite(v) ? "—" : (100 * v).toFixed(1) + "%");
export const ipFmt = (v) => (v == null ? "—" : String(Math.round(v)));

// plain-words meaning of each stat (hover titles and the glossary)
export const GLOSS = {
  AVG: "Batting average: hits per at-bat.", OBP: "On-base %: times on base (hits + walks) per plate appearance.",
  SLG: "Slugging: total bases per at-bat.", OPS: "OBP + SLG.", "OPS+": "OPS compared with the average at his star tier and parks. 100 = average, 120 = 20% better.",
  ISO: "Isolated power: SLG minus AVG. Extra bases per at-bat.", BABIP: "Batting average on balls in play (no homers, no strikeouts). Very high or low often means luck.",
  "K%": "Strikeouts per plate appearance.", "BB%": "Walks per plate appearance.", wOBA: "Real wOBA: each way of reaching base valued by how many runs it is worth in SmallBall good matches, on the OBP scale.",
  "RA/9": "Runs allowed per 9 innings (SmallBall box scores don't mark earned runs).", "RA9+": "RA/9 compared with the average at his tier and parks. 100 = average, higher is better.",
  FIP: "Real FIP: runs per 9 judged only on homers, walks and strikeouts (what the pitcher controls), on the RA/9 scale.",
  WHIP: "Walks + hits allowed per inning.", "K/9": "Strikeouts per 9 innings.", "BB/9": "Walks per 9 innings.", "K-BB%": "Strikeouts minus walks, per batter faced.",
  RF: "Range factor: putouts + assists per game.", "FLD%": "Fielding %: plays made without an error.",
  "Pyth": "Pythagorean record: the record the runs scored and allowed say a club should have.", "Luck": "Wins above (or below) the Pythagorean record.",
  "PF": "Park factor: runs (or homers) at this park compared with the same star tiers elsewhere. 100 = neutral.",
};
