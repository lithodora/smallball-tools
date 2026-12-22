// 📚 SmallBall Real Stats: the stat formulas, shared by the website (docs/realstats/) and the robot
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
  // ➕ Runs added (Slip, Dec 21: deeper stats): what each plate appearance was worth in runs. The run values above count
  // hits and walks; an out costs whatever makes everyone's total match the runs really scored. Then a man is compared
  // with the average plate appearance at his park and star tier.
  const outs = all.ab - all.h, outV = outs ? (rawW(all) * (all.ab + all.bb) - pit.r) / outs : 0;
  const runsOf = (m) => rawW(m) * (m.ab + m.bb) - outV * (m.ab - m.h), perPA = (b) => runsOf(b) / (b.ab + b.bb || 1);
  const cellV = {}; for (const [k, b] of Object.entries(bat)) if (b.ab >= 30) cellV[k] = perPA(b);
  const tierV = {}; for (const [s, b] of Object.entries(byS)) tierV[s] = perPA(b);
  return { lg, lw, wScale, lgRA9, fipC, cellB, cellR, tierB, tierR, rawW, runsOf, cellV, tierV, lgV: perPA(all) };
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
    let po = 0, ps = 0, wa = 0, wb = 0, rx = 0, ri = 0, raa = 0, rsv = 0, lvl = 0;
    for (const r of rows) {
      const k = r[C.pk] + "|" + r[C.s], c = X.cellB[k] || X.tierB[r[C.s]] || X.lg, pa = r[C.ab] + r[C.bb];
      po += c.obp * pa; wa += pa; ps += c.slg * r[C.ab]; wb += r[C.ab];
      const ra = X.cellR[k] ?? X.tierR[r[C.s]] ?? X.lgRA9; if (r[C.ip] > 0) { rx += ra * r[C.ip]; ri += r[C.ip]; }
      const bv = pa ? X.runsOf({ ab: r[C.ab], h: r[C.h], b2: r[C.b2], b3: r[C.b3], hr: r[C.hr], bb: r[C.bb] }) - pa * (X.cellV[k] ?? X.tierV[r[C.s]] ?? X.lgV) : 0;
      const pv = r[C.ip] > 0 ? ra * r[C.ip] / 9 - r[C.ra] : 0; raa += bv; rsv += pv;
      lvl += ra;
    }
    m.raa = m.pa ? raa : null; m.rsv = m.ip > 0 ? rsv : null; m.wadd = null;
    // wins: an average club at his scoring level, plus what he adds a game at the plate and saves on the mound, through the
    // Pythagorean record (so the tenth run of a blowout isn't worth as much as the first)
    if (m.g) { const L0 = Math.max(1, lvl / m.g), w = pythag(Math.max(0.2, L0 + raa / m.g), Math.max(0.2, L0 - rsv / m.g), 1); m.wadd = w == null ? null : m.g * (w - 0.5); }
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

// Pythagorean win % (Pythagenpat: the exponent follows the scoring level). MLB uses 0.287; SmallBall's own clubs fit 0.17 best
// (Seasons 485–486, checked Dec 21): big run totals turn into fewer extra wins here than in MLB.
export function pythag(rs, ra, g) {
  if (!g || rs + ra <= 0) return null; const x = Math.pow((rs + ra) / g, 0.17);
  return Math.pow(rs, x) / (Math.pow(rs, x) + Math.pow(ra, x));
}

export const fmt3 = (v) => (v == null || !isFinite(v) ? "—" : (v < 1 && v >= 0 ? v.toFixed(3).replace(/^0/, "") : v.toFixed(3)));
export const fmt2 = (v) => (v == null || !isFinite(v) ? "—" : v.toFixed(2));
export const pct = (v) => (v == null || !isFinite(v) ? "—" : (100 * v).toFixed(1) + "%");
export const ipFmt = (v) => (v == null ? "—" : String(Math.round(v)));

// plain-words meaning of each stat: tap-to-explain on the page, hover titles, and the Glossary (Slip, Dec 16:
// "I'm a baseball nerd noobie and don't know the words and initials"). Each one: the name spelled out, what it
// counts, and which way is good. GLOSS_GROUPS orders them on the Glossary page.
export const GLOSS = {
  // the basics
  G: "Games played.", GS: "Games started (as the pitcher).", Pos: "Position on the field: P pitcher, C catcher, 1B first base, 2B second base, 3B third base, SS shortstop, LF/CF/RF left, center and right field.",
  Spot: "Batting order spot: 1 bats first, 9 bats last.", Inn: "Innings the game lasted (more than 9 means extra innings).", R: "Runs.", "★": "The club's star rating (SmallBall's 1–10 club level).",
  L: "Bats left-handed. Lefties and righties often hit differently, so Real Stats shows them apart.",
  // batting counts
  PA: "Plate appearances: every time a batter comes up, whatever happens.", AB: "At-bats: plate appearances that don't count walks (a walk isn't an at-bat).",
  H: "Hits.", "2B": "Doubles: hits where the batter reaches second base.", "3B": "Triples: hits where the batter reaches third base.", HR: "Home runs.",
  RBI: "Runs batted in: runs that scored because of this batter's hit, walk or out.", BB: "Walks (\u201Cbase on balls\u201D): four balls, the batter goes to first.", K: "Strikeouts.",
  // batting rates
  AVG: "Batting average: hits ÷ at-bats. .300 means 3 hits every 10 at-bats. Higher is better.",
  OBP: "On-base percentage: how often a batter gets on base by a hit or a walk. Higher is better.",
  SLG: "Slugging: bases per at-bat (single 1, double 2, triple 3, homer 4), so it rewards power. Higher is better.",
  OPS: "On-base plus slugging (OBP + SLG): one quick number for a hitter. Higher is better.",
  "OPS+": "OPS compared with other hitters at the same star tier and parks. 100 = average, 120 = 20% better, 80 = 20% worse. The fairest way to compare hitters.",
  ISO: "Isolated power: slugging minus average, so only the extra bases from doubles, triples and homers. Higher = more power.",
  BABIP: "Batting average on balls in play: average leaving out homers and strikeouts. A very high or low number often swings back toward normal.",
  wOBA: "Weighted on-base average: like OBP, but each way of reaching base counts by how many runs it's worth in SmallBall (a homer counts far more than a walk). Higher is better.",
  "K%": "Strikeout rate: strikeouts per plate appearance. For a batter lower is better; for a pitcher higher is better.",
  "BB%": "Walk rate: walks per plate appearance. For a batter higher is better; for a pitcher lower is better.",
  "HR/100": "Home runs per 100 at-bats.", "HR per PA": "Home runs per plate appearance.",
  "Lefty OPS": "OPS of left-handed batters.", "Righty OPS": "OPS of right-handed batters.",
  "Runs added": "Runs a hitter was worth above (+) or below (−) an average hitter at the same star tier and parks, from every hit, walk and out. 0 = average. Fielding isn't counted.",
  "Runs saved": "Runs a pitcher gave up fewer (+) or more (−) than an average pitcher at the same star tier and parks over the same innings. 0 = average. His fielders help, so it isn't all him.",
  "Wins added": "Runs added at the plate plus runs saved on the mound, turned into wins: about how many more wins his club got than with an average player. 0 = average, so a man can be below zero. More games = more chances to add up.",
  Rank: "Where he stands among everyone who has played enough (60 plate appearances, or 54 innings for a pitcher) under the same switches. 90 means he beats 90 of every 100. For strikeouts and runs allowed, lower is better, so the bar is already flipped: a longer bar is always better.",
  "Win chance": "The home club's chance of winning after each half-inning: how often home clubs really won from the same lead, inning and star gap in every game Real Stats has read. It only knows the score, not who's up next.",
  // pitching
  W: "Wins.", "W-L": "Win-loss record.", IP: "Innings pitched: 3 outs = 1 inning.", "K (P)": "Strikeouts by the pitcher.",
  "RA/9": "Runs allowed per 9 innings (a full game). Lower is better. SmallBall box scores don't mark earned runs, so this counts every run.",
  "RA9+": "RA/9 compared with other pitchers at the same star tier and parks. 100 = average, higher is better (120 = allows 20% fewer runs).",
  FIP: "Fielding-independent pitching: runs per 9 innings judged only on homers, walks and strikeouts, the things a pitcher controls without his fielders. Same scale as RA/9; lower is better.",
  WHIP: "Walks + hits per inning pitched: how many batters reach base against him each inning. Lower is better.",
  "K/9": "Strikeouts per 9 innings. Higher is better.", "BB/9": "Walks per 9 innings. Lower is better.",
  "K-BB%": "Strikeout rate minus walk rate for a pitcher. Higher is better.",
  // fielding
  PO: "Putouts: outs a fielder made himself (a catch, or stepping on the base / tagging the runner).",
  A: "Assists: throws that helped get an out.", E: "Errors: plays a fielder should have made but didn't.", DP: "Double plays: two outs on one play.",
  RF: "Range factor: putouts + assists per game, how many plays a fielder makes. Higher = more plays.",
  "FLD%": "Fielding percentage: plays made without an error. Higher is better.",
  // clubs and parks
  "W%": "Winning percentage: wins ÷ games.", "Home W%": "How often the home club wins.",
  "Runs/G": "Runs a game, both clubs added together.", "RS/G": "Runs scored a game.", "RA/G": "Runs allowed a game.", "HR/G": "Home runs a game.",
  Pyth: "Pythagorean record: the record a club's runs scored and allowed say it should have. The formula is fitted to SmallBall's own clubs.",
  Luck: "Wins above (+) or below (−) the Pythagorean record. Usually close games going one way.",
  PF: "Park factor: runs at this park compared with the same star tiers at other parks. 100 = normal, 150 = 50% more runs, 70 = 30% fewer.",
  "HR PF": "Park factor for home runs: 100 = normal, 300 = three times the homers.",
  Drama: "Drama score: how wild a game was, from its line score. Points for extra innings, a walk-off, coming back from 3+ runs down, lead changes, a one-run or two-run finish, a go-ahead run in the 8th or later, a slugfest (30+ runs, close) or a pitchers' duel (3 runs or fewer), and both clubs 9★+. Hill title shots and PL1–3 games get a bump. 15 or more = a Classic game.",
  Upset: "A big upset: the club with the lower star rating beat a club more than 1.5★ above it (star ratings in tenths, e.g. 6.0★ over 7.6★). Exhibitions don't count.",
  Gap: "Star gap: how far apart the two clubs' star ratings were, in tenths of a star.",
  "Upset %": "How often the lower-star club won when the two clubs were more than 1.5★ apart.",
  Classic: "A Classic game has a Drama score of 15 or more. The best Hold the Hill and PL1–3 classics also become SmallBall.club Collector Cards.",
};
export const GLOSS_GROUPS = [
  ["The basics", ["G", "GS", "PA", "AB", "Pos", "Spot", "Inn", "R", "★", "L"]],
  ["Batting counts", ["H", "2B", "3B", "HR", "RBI", "BB", "K"]],
  ["Batting rates", ["AVG", "OBP", "SLG", "OPS", "OPS+", "ISO", "BABIP", "wOBA", "K%", "BB%", "HR/100", "HR per PA", "Lefty OPS", "Righty OPS"]],
  ["The big picture", ["Wins added", "Runs added", "Runs saved", "Rank"]],
  ["Pitching", ["W", "W-L", "IP", "K (P)", "RA/9", "RA9+", "FIP", "WHIP", "K/9", "BB/9", "K-BB%"]],
  ["Fielding", ["PO", "A", "E", "DP", "RF", "FLD%"]],
  ["Games", ["Win chance", "Drama", "Classic", "Upset", "Gap", "Upset %"]],
  ["Clubs and parks", ["W%", "Home W%", "Runs/G", "RS/G", "RA/G", "HR/G", "Pyth", "Luck", "PF", "HR PF"]],
];

// 🎞 Drama score + Classic games (Slip, Dec 21): how wild a game was, from its line score only (facts, no "why").
// Shared by the page (box scores) and the robot (scripts/classic-games.mjs → <season>/classics.json, cards).
export const CLASSIC = 15;
export const gameFlags = (g) => { let f = 0; if (g.gm !== false) f |= 5; if (g.k === "pro") f |= 2; if (g.k === "exhibition") f |= 8; if (g.a.s10 && g.h.s10 && Math.abs(g.a.s10 - g.h.s10) <= 10) f |= 4; return f; };
const nth = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
export function drama(g) {
  const a = g.a, h = g.h; if (!a || !h || !a.ln || !h.ln) return null;
  const inn = Math.max(a.ln.length, h.ln.length, g.inn || 0);
  let as = 0, hs = 0, lead = 0, changes = 0, maxDown = 0, lastLeadInn = 0, lDown = 0, rally = 0, tiedLate = 0;   // Dec 21 (Slip: "that's stingy"): the loser's rally and late ties count too (same as the Hill's dramaOf_)
  const win = h.r > a.r ? "h" : "a";
  for (let i = 0; i < inn; i++) for (const side of ["a", "h"]) {
    const v = (side === "a" ? a : h).ln[i]; if (v == null) continue;
    if (side === "a") as += v; else hs += v;
    const now = Math.sign(hs - as), up = win === "h" ? hs - as : as - hs;
    if (up > lDown) lDown = up;
    if (up <= 0 && lDown > rally) rally = lDown;
    if (!now && lead && i + 1 >= 7 && !tiedLate) tiedLate = i + 1;
    if (now && now !== lead) { if (lead) changes++; lead = now; if ((now > 0 ? "h" : "a") === win) lastLeadInn = i + 1; }
    if (!now) lead = 0;
    const down = win === "h" ? as - hs : hs - as; if (down > maxDown) maxDown = down;
  }
  const margin = Math.abs(h.r - a.r), total = h.r + a.r;
  const walkoff = win === "h" && h.ln.length === a.ln.length && h.ln.length >= 9 && h.r - h.ln[h.ln.length - 1] <= a.r;
  const tags = []; let pts = 0;
  if (inn > 9) { pts += 3 + (inn - 9); tags.push(inn + " innings"); }
  if (walkoff) { pts += 4; tags.push("Walk-off"); }
  if (maxDown >= 3) { pts += Math.min(maxDown, 8); tags.push(`Came back from ${maxDown} down`); }
  if (margin === 1) { pts += 3; tags.push("One-run game"); } else if (margin === 2) pts += 1;
  if (changes >= 2) { pts += Math.min(changes, 4); tags.push(changes + " lead changes"); }
  if (lastLeadInn >= 8 && !walkoff) { pts += 2; tags.push("Go-ahead in the " + nth(lastLeadInn)); }
  if (total >= 30 && margin <= 3) { pts += total >= 50 ? 4 : 2; tags.push(`Slugfest, ${total} runs`); }
  if (tiedLate) { pts += 3; tags.push("Tied in the " + nth(tiedLate)); }
  if (rally >= 4) { pts += Math.min(Math.floor(rally / 2), 4); tags.push((win === "h" ? "Road" : "Home") + ` team rallied from ${rally} down`); }
  if (total <= 3 && Math.min(a.s || 0, h.s || 0) >= 8) { pts += 2; tags.push("Pitchers' duel"); }
  if (Math.min(a.s || 0, h.s || 0) >= 9) pts += 2;
  return { pts, tags, inn, win, walkoff };
}
// 😱 Big upsets (Slip, Dec 21: "games with over 1.5* difference where underdog wins"). Star ratings in tenths (s10);
// more than 15 tenths apart = a big-gap game, and the lower-star club winning it = an upset. Shared by the page and
// scripts/upsets.mjs (→ docs/realstats/upsets.json).
export const UPSET_GAP = 15;
export const UPSET_BANDS = [[16, 20, "1.6–2.0★"], [21, 30, "2.1–3.0★"], [31, 999, "3.1★ or more"]];
export function upsetOf(g) {
  const a = g.a, h = g.h; if (!a || !h || !a.s10 || !h.s10 || a.r === h.r) return null;
  const gap = Math.abs(a.s10 - h.s10); if (gap <= UPSET_GAP) return null;
  const dog = a.s10 < h.s10 ? "a" : "h", win = h.r > a.r ? "h" : "a";
  return { gap, dog, up: dog === win };
}
// The bump for big stages: Hill title shot 4 (+1 when the king falls), Farm title 2, revenge 2, ladder 1; PL1 3, PL2 2, PL3 1.
export function stageBonus(hill, pl) {
  if (hill) { let b = hill.type === "Title" ? (hill.farm ? 2 : 4) : hill.type === "Revenge" ? 2 : 1; if (hill.type === "Title" && /take/i.test(hill.outcome || "")) b += 1; return b; }
  return pl >= 1 && pl <= 3 ? 4 - pl : 0;
}
