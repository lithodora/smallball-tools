// 🎖️ Honor robot: works out two numbers for every SmallBall club and writes docs/players/honor.json for the
// Club Kit's Honor badge and the website's Honor List (smallball.club/honor/).
//
//  • Honor (career): the old SmallBall idea, "a measure of the stars of the clubs you've beaten". Here it is
//    the average star rating (10-step, as SmallBall shows it) of every club you've beaten, using each loser's
//    stars on the day of the game, across every season this robot has seen.
//  • SBPR, the SmallBall Power Rating (this season): a chess-style rating. Every club starts the season at
//    1000 + 50 × (stars − 5); each game moves it by 24 × (result − expected), where expected comes from the
//    two clubs' ratings. Beat a better club: big gain. Beat a much smaller club: almost nothing.
//
// Fair-play rules for both: BigLeague and ProLeague games only (no exhibitions, no ties); games between two
// clubs of the same owner don't count; only the first 5 games between the same two clubs count each season.
// A club needs 20 counted games this season for an SBPR tier and a spot on the list. Tiers: top 1% 🥇 Hall of
// Honor, top 10% 🥈 silver, top 25% 🥉 bronze.
//
// Runs in GitHub Actions after the Player leaders robot (.github/workflows/player-leaders.yml). Read-only on
// SmallBall: the game list is public; the star lists need the logged-in cookie (repo secret SB_COOKIE). The game
// list it has read lives in a work file cached between runs (never committed); if that is lost, it reads the
// list again. Past seasons' stars come from the Season snapshot robot's frozen docs/seasons/<n>/ folders.
//
//   node scripts/honor.mjs [--base https://play.smallball.com] [--work .honor-work.json]
//        [--out docs/players/honor.json] [--seasons docs/seasons] [--pages 250]
import fs from "fs";
import path from "path";
import { shown, hash } from "./history.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const WORK = arg("work", ".honor-work.json");
const OUT = arg("out", "docs/players/honor.json");
const SDIR = arg("seasons", "docs/seasons");
const PAGES = Number(arg("pages", 250));      // list pages per run for the career backfill
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const RULES = { start: 1000, perStar: 50, k: 24, pairCap: 5, minGames: 20, minWins: 10, tiers: [0.01, 0.10, 0.25] };

async function getJSON(p, auth) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools honor (github.com/slipnsliders/smallball-tools)" }, auth && COOKIE ? { Cookie: COOKIE } : {}) });
    if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { auth: true });
    if (r.ok) return r.json();
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p);
}

// Past seasons' stars from the Season snapshot robot's folders: { season_id: { name, star: {team: star10}, own: {team: nick}, nm: {team: name} } }
export function pastSeasons(dir) {
  const out = {};
  let names = []; try { names = fs.readdirSync(dir); } catch (_) {}
  for (const n of names) {
    let s = null, st = null, sd = null;
    try { s = JSON.parse(fs.readFileSync(path.join(dir, n, "season.json"), "utf8")); } catch (_) { continue; }
    const sid = s && s.season && s.season.season_id; if (!sid) continue;
    const S = out[sid] = { name: s.season.name || "Season " + n, star: {}, own: {}, oh: {}, nm: {} };
    const take = (r) => { if (!r || !r.team_id) return; if (r.star10) S.star[r.team_id] = +r.star10; if (r.owner_nick) { S.own[r.team_id] = String(r.owner_nick); S.oh[r.team_id] = r.owner_h || ""; } if (r.name) S.nm[r.team_id] = String(r.name); };
    try { st = JSON.parse(fs.readFileSync(path.join(dir, n, "stars.json"), "utf8")); } catch (_) {}
    try { sd = JSON.parse(fs.readFileSync(path.join(dir, n, "standings.json"), "utf8")); } catch (_) {}
    for (const L of Object.values(sd || {})) for (const r of (L && L.rows) || []) take(r);
    for (const L of Object.values(st || {})) for (const r of (L && L.rows) || []) take(r);
  }
  return out;
}

// one game as kept in the work file: [finished (s), season id, 1 big / 2 pro, home, away, home runs, away runs, home stars, away stars, good match 0/1]
export function rowOf(r, starOf) {
  if (!r || !r.finished_at || (r.kind !== "big" && r.kind !== "pro")) return null;
  const h = +r.home_team_id, a = +r.away_team_id; if (!h || !a) return null;
  const sid = +r.season_id || 0;
  return [Math.round(Date.parse(r.finished_at) / 1000) || 0, sid, r.kind === "pro" ? 2 : 1, h, a, +r.home_runs || 0, +r.away_runs || 0, starOf(sid, h), starOf(sid, a), r.good_match === true ? 1 : 0];
}

const expect = (ra, rb) => 1 / (1 + Math.pow(10, (rb - ra) / 400));

// Work out both numbers from the kept games. own = {team: owner nick}, starNow = {team: star10}
export function compute(G, curSid, own, starNow) {
  const games = Object.entries(G).map(([id, g]) => [+id].concat(g)).sort((x, y) => x[1] - y[1] || x[0] - y[0]);
  const C = {};   // per club
  const club = (t) => C[t] || (C[t] = { hs: 0, hw: 0, ss: 0, sw: 0, r: null, g: 0, w: 0, l: 0, gm: 0, bg: 0, pr: {} });
  const pairs = {}, sr = {};   // games per pair per season; SBPR per season {sid: {team: rating}}
  for (const [id, at, sid, k, h, a, hr, ar, hs, as, gm] of games) {
    if (hr === ar) continue;
    const oh = own[h], oa = own[a];
    if (oh && oa && oh.toLowerCase() === oa.toLowerCase()) continue;   // same owner
    const pk = sid + ":" + Math.min(h, a) + ":" + Math.max(h, a);
    pairs[pk] = (pairs[pk] || 0) + 1; if (pairs[pk] > RULES.pairCap) continue;
    const win = hr > ar ? h : a, lose = win === h ? a : h, ls = win === h ? as : hs;
    const W = club(win), L = club(lose);
    if (ls > 0) { W.hs += ls; W.hw++; if (sid === curSid) { W.ss += ls; W.sw++; } }
    const R = sr[sid] = sr[sid] || {};
    const start = (t, s) => RULES.start + RULES.perStar * ((s || starNow[t] || 5) - 5);
    if (R[h] == null) R[h] = start(h, hs);
    if (R[a] == null) R[a] = start(a, as);
    const eh = expect(R[h], R[a]), res = hr > ar ? 1 : 0;
    R[h] += RULES.k * (res - eh); R[a] += RULES.k * ((1 - res) - (1 - eh));
    if (sid === curSid) {
      for (const t of [h, a]) { const c = club(t); c.g++; if (t === win) c.w++; else c.l++; if (k === 1) { c.bg++; if (gm) c.gm++; } }
    }
  }
  // last season = the newest season before this one that has games
  const prevSid = Object.keys(sr).map(Number).filter((s) => s < curSid).sort((x, y) => y - x)[0];
  const out = {};
  for (const [t, c] of Object.entries(C)) {
    const r = sr[curSid] && sr[curSid][t] != null ? Math.round(sr[curSid][t]) : null;
    const ls = prevSid && sr[prevSid][t] != null ? Math.round(sr[prevSid][t]) : null;
    const o = { r, g: c.g, w: c.w, l: c.l };
    if (c.bg) o.gm = Math.round(100 * c.gm / c.bg);
    if (c.hw) { o.h = Math.round(10 * c.hs / c.hw) / 10; o.hw = c.hw; }
    if (c.sw) o.hs = Math.round(10 * c.ss / c.sw) / 10;
    if (ls != null) o.ls = ls;
    if (o.r == null && o.h == null && o.ls == null) continue;
    out[t] = o;
  }
  // ranks and tiers among clubs with enough games this season
  const q = Object.entries(out).filter(([, o]) => o.r != null && o.g >= RULES.minGames).sort((x, y) => y[1].r - x[1].r || y[1].g - x[1].g);
  const cut = RULES.tiers.map((p) => Math.max(1, Math.ceil(q.length * p)));
  q.forEach(([, o], i) => { o.rk = i + 1; o.t = i < cut[0] ? 3 : i < cut[1] ? 2 : i < cut[2] ? 1 : 0; });
  return { clubs: out, qualified: q.length, prevSid };
}

// The owner as people may see it (Slip's rule: a real full name shows the first name only). ok = a fingerprint of the full
// name, only when it was cut, so the Honor List's owner view doesn't mix up two owners with the same first name.
export function pubOwner(nick, oh) { const raw = String(nick || ""), o = shown(raw), k = o !== raw ? hash(raw) : oh; return k ? { o, ok: k } : { o }; }

async function main() {
  const meta = await getJSON("/season", true), season = meta.season, curSid = season.season_id;
  let HW = null; try { HW = JSON.parse(fs.readFileSync(WORK, "utf8")); } catch (_) {}
  if (!HW || HW.v !== 1) HW = { v: 1, g: {}, top: 0, cursor: null, back_done: false, own: {}, nm: {}, star: {} };
  HW.oh = HW.oh || {};   // fingerprints that came with an already cut name (past seasons)
  // this season's stars, owners and names (the 10 star lists)
  const starNow = {}; let authFail = null;
  for (let st = 1; st <= 10 && !authFail; st++) {
    try { for (const r of (await getJSON("/season/stars?star=" + st, true)).rows || []) { starNow[r.team_id] = +r.star10 || st; if (r.owner_nick) { HW.own[r.team_id] = String(r.owner_nick); delete HW.oh[r.team_id]; } if (r.name) HW.nm[r.team_id] = String(r.name); } }
    catch (e) { if (e.auth) authFail = e; }
    await sleep(150);
  }
  Object.assign(HW.star, starNow);
  const past = pastSeasons(SDIR);
  for (const S of Object.values(past)) { for (const [t, o] of Object.entries(S.own)) if (HW.own[t] == null) { HW.own[t] = o; if (S.oh[t]) HW.oh[t] = S.oh[t]; } for (const [t, n] of Object.entries(S.nm)) if (HW.nm[t] == null) HW.nm[t] = n; }
  const starOf = (sid, t) => sid === curSid ? (starNow[t] || HW.star[t] || 0) : ((past[sid] && past[sid].star[t]) || 0);
  let added = 0;
  const take = (r) => { if (HW.g[r.game_id]) return; const x = rowOf(r, starOf); if (x) { HW.g[r.game_id] = x; added++; } };
  // new games: from the newest down to just below the highest one we already have
  let next = null;
  for (let p = 0; p < 60; p++) {
    const d = await getJSON("/games/all" + (next ? "?before=" + encodeURIComponent(next) : ""), false);
    let stop = false;
    for (const r of d.rows || []) { if (HW.top && r.game_id < HW.top - 400) { stop = true; break; } take(r); }
    for (const r of d.rows || []) HW.top = Math.max(HW.top, +r.game_id || 0);
    if (stop || !d.next) break; next = d.next; await sleep(150);
  }
  // career backfill: keep walking back through older games a slice at a time until the list ends
  if (!HW.back_done) {
    let cur = HW.cursor;
    for (let p = 0; p < PAGES; p++) {
      const d = await getJSON("/games/all" + (cur ? "?before=" + encodeURIComponent(cur) : ""), false);
      for (const r of d.rows || []) take(r);
      if (!d.next) { HW.back_done = true; cur = null; break; }
      cur = d.next; await sleep(150);
    }
    HW.cursor = cur;
  }
  const R = compute(HW.g, curSid, HW.own, HW.star);
  const sids = [...new Set(Object.values(HW.g).map((g) => g[1]))].filter(Boolean).sort((a, b) => a - b);
  const sname = (sid) => sid === curSid ? season.name : (past[sid] && past[sid].name) || "";
  const clubs = {};
  for (const [t, o] of Object.entries(R.clubs)) clubs[t] = Object.assign({ n: (HW.nm[t] || "").replace(/\s*-XsT-\s*$/, ""), ...pubOwner(HW.own[t], HW.oh[t]), st: HW.star[t] || 0 }, o);
  const out = { v: 1, season_id: curSid, season: season.name, last_season: R.prevSid ? sname(R.prevSid) : "", since: sids.length ? sname(sids[0]) || "an earlier season" : season.name,
    complete: HW.back_done, updated_at: new Date().toISOString(), rules: RULES, qualified: R.qualified, clubs };
  if (authFail) out.note = "Paused: SmallBall needs a fresh log-in cookie (repo secret SB_COOKIE).";
  fs.writeFileSync(WORK, JSON.stringify(HW));
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  const same = prev && JSON.stringify(Object.assign({}, prev, { updated_at: 0 })) === JSON.stringify(Object.assign({}, out, { updated_at: 0 }));
  if (!same) { fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(out)); }
  console.log(`honor: ${season.name}: +${added} games (${Object.keys(HW.g).length} kept${HW.back_done ? "" : ", still reading older games"}), ${Object.keys(clubs).length} clubs, ${R.qualified} with an SBPR tier${authFail ? " · " + authFail.message : ""}${same ? " · no change" : ""}`);
  if (authFail && !added) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === "file://" + path.resolve(process.argv[1])) main().catch((e) => { console.error(e.message || e); process.exitCode = 1; });
