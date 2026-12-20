// 🎰 Betting lines from SmallBall Real Stats (Slip, Dec 20, 2026: "use SmallBall real stats to help set lines for
// betting … especially live betting, account for which park is being played in for totals and inning bets").
// Reads the Real Stats game records (docs/realstats/<season>/days/*.json) and writes docs/realstats/lines.json,
// which SBSN On Air reads to set its Dinger lines:
//   all            every park together (the fallback)
//   parks[id]      one park
//   tiers[id|s]    one park at one star tier (the two clubs' average whole stars), once it has enough games
//   gap[d]         visitors' stars minus home stars (whole stars, -4..4): how often the visitors win, and how many runs
//                  each side scores compared with the park's usual (ma/mh, 1 = usual)
// Each park row: n games, rpg runs a game, med middle game total, id = share of innings (both halves, 1st to 9th)
// with 0, 1, 2 … 14 and 15+ runs, ha/hh runs per half-inning (visitors/home), hwi share of innings the home club
// wins or ties, hw home club wins, xi extra innings, rem[j] = middle number of runs still to come once j innings are
// done (rem[0] = a whole game). Exhibitions are left out. Run on its own: node scripts/bet-lines.mjs
import fs from "node:fs";
import path from "node:path";

const MIN_PARK = 60, MIN_TIER = 80;
const med = (a) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[s.length >> 1]; };
const r3 = (x) => Math.round(x * 1000) / 1000;

function row(gs) {
  const n = gs.length, tot = [], id = new Array(16).fill(0), rem = Array.from({ length: 9 }, () => []);
  let r = 0, ia = 0, ih = 0, na = 0, nh = 0, inn = 0, hwi = 0, hw = 0, xi = 0;
  for (const g of gs) {
    const A = g.a.ln || [], H = g.h.ln || [];
    r += g.a.r + g.h.r; tot.push(g.a.r + g.h.r); if (g.h.r > g.a.r) hw++; if (g.inn > 9) xi++;
    for (let i = 0; i < 9; i++) {
      const a = A[i], h = H[i];
      if (a != null) { ia += a; na++; }
      if (h != null) { ih += h; nh++; }
      if (a != null && h != null) { inn++; id[Math.min(15, a + h)]++; if (h >= a) hwi++; }
    }
    for (let j = 0; j < 9; j++) { let s = 0; for (let i = j; i < 9; i++) s += (A[i] || 0) + (H[i] || 0); rem[j].push(s); }
  }
  return { n, rpg: r3(r / n), med: med(tot), id: id.map((c) => r3(c / Math.max(1, inn))), ha: r3(ia / Math.max(1, na)), hh: r3(ih / Math.max(1, nh)),
    hwi: r3(hwi / Math.max(1, inn)), hw: r3(hw / n), xi: r3(xi / n), rem: rem.map(med) };
}

export function betLines(games, parks) {
  const G = games.filter((g) => g && g.k !== "exhibition" && g.pk != null && Array.isArray(g.a && g.a.ln) && Array.isArray(g.h && g.h.ln));
  const byPark = {}, byTier = {};
  for (const g of G) {
    (byPark[g.pk] = byPark[g.pk] || []).push(g);
    if (g.a.s && g.h.s) (byTier[g.pk + "|" + Math.floor((g.a.s + g.h.s) / 2)] = byTier[g.pk + "|" + Math.floor((g.a.s + g.h.s) / 2)] || []).push(g);
  }
  const out = { v: 1, at: new Date().toISOString(), games: G.length, note: "SBSN Dinger lines from SmallBall Real Stats (scripts/bet-lines.mjs)", names: parks || {}, all: G.length ? row(G) : null, parks: {}, tiers: {}, gap: {} };
  for (const [k, gs] of Object.entries(byPark)) if (gs.length >= MIN_PARK) out.parks[k] = row(gs);
  for (const [k, gs] of Object.entries(byTier)) if (gs.length >= MIN_TIER) out.tiers[k] = row(gs);
  // star gap: compare each side's runs with its park's usual, so a lopsided park doesn't count as a star effect
  const usual = {}; for (const [k, gs] of Object.entries(byPark)) usual[k] = { a: gs.reduce((x, g) => x + g.a.r, 0) / gs.length, h: gs.reduce((x, g) => x + g.h.r, 0) / gs.length };
  const S = {};
  for (const g of G) {
    if (!g.a.s || !g.h.s || String(g.pk) === "13") continue;   // (Centennial Field left out: its walk-fests swamp every other park)
    const d = Math.max(-4, Math.min(4, g.a.s - g.h.s)), u = usual[g.pk], x = S[d] = S[d] || { n: 0, aw: 0, ra: 0, rh: 0, ua: 0, uh: 0 };
    x.n++; if (g.a.r > g.h.r) x.aw++; x.ra += g.a.r; x.rh += g.h.r; x.ua += u.a; x.uh += u.h;
  }
  for (const [d, x] of Object.entries(S)) if (x.n >= 40) out.gap[d] = { n: x.n, aw: r3(x.aw / x.n), ma: r3(x.ra / Math.max(1e-9, x.ua)), mh: r3(x.rh / Math.max(1e-9, x.uh)) };
  return out;
}

// Every season's game records in the Real Stats folder.
export function readGames(out) {
  const idx = JSON.parse(fs.readFileSync(path.join(out, "index.json"), "utf8")), all = [];
  for (const s of idx.seasons || []) {
    const dd = path.join(out, String(s.n), "days"); if (!fs.existsSync(dd)) continue;
    for (const f of fs.readdirSync(dd)) if (f.endsWith(".json")) { try { const x = JSON.parse(fs.readFileSync(path.join(dd, f), "utf8")); if (Array.isArray(x.games)) all.push(...x.games); } catch (_) {} }
  }
  return { games: all, parks: idx.parks || {} };
}

if (import.meta.url === "file://" + process.argv[1]) {
  const OUT = "docs/realstats", { games, parks } = readGames(OUT), L = betLines(games, parks);
  fs.writeFileSync(path.join(OUT, "lines.json"), JSON.stringify(L));
  console.log(`lines.json: ${L.games} games, ${Object.keys(L.parks).length} parks, ${Object.keys(L.tiers).length} park/star rows, ${Object.keys(L.gap).length} star gaps.`);
}
