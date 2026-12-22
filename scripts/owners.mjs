// 👥 Owners robot: builds docs/owners/owners.json for the website's Active Owners directory (smallball.club/owners/)
// and its 🩺 SmallBall Health panel.
//
//  • Every club comes from SmallBall's public Team Explorer (/explorer/teams, no log-in): owner, stars, new or
//    legacy club, founded, last trained, woke up, asleep since.
//  • "Active" (Slip, Dec 12): the owner STARTED at least one game this season. The club that starts a game plays
//    away (same rule Tournament Central's League uses), so we count away clubs in SmallBall's public game list
//    (/games/all), every kind (BigLeague, ProLeague, exhibition). The season's games are kept in a small work
//    file cached between runs (never committed).
//  • Everything else is SmallBall.Club's own saved data: docs/seasons/ (standings and ProLeagues, last season's
//    champions), docs/players/honor.json (SBPR + Honor), docs/players/honors.json (no-hitters), docs/t/ and
//    docs/tournaments/ (SBTC), docs/league/league.json (Lockout League), docs/hill/board.json (Hold the Hill).
//  • Owner names follow Slip's privacy rule: a real first + last name shows as the first name only. Full nicks
//    are never written to the file.
//  • Community goals for the health panel live in docs/owners/goals.json (Slip can change the targets).
//
// Read-only on SmallBall; the Team Explorer needs the logged-in cookie (repo secret SB_COOKIE). Runs in GitHub Actions with the Player leaders robot.
//   node scripts/owners.mjs [--base https://play.smallball.com] [--work .owners-work.json] [--out docs/owners/owners.json]
//        [--docs docs] [--pages 400] [--raw file.json (also write a private raw copy, for checks; never commit it)]
import fs from "fs";
import path from "path";
import { shown } from "./history.mjs";   // the stricter name rule: also cuts "First Last (CE)" and the like

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const WORK = arg("work", ".owners-work.json");
const OUT = arg("out", "docs/owners/owners.json");
const DOCS = arg("docs", "docs");
const PAGES = Number(arg("pages", 400));
const RAW = arg("raw", "");
const DIAG = arg("diag", "");
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DAY = 864e5;

async function getJSON(p) {
  let last = "";
  for (let tries = 0; tries < 3; tries++) {
    try {
      const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools owners directory (github.com/slipnsliders/smallball-tools)" }, COOKIE ? { Cookie: COOKIE } : {}) });
      if (r.ok) return r.json();
      if (r.status >= 400 && r.status < 500 && r.status !== 429 && r.status !== 401 && r.status !== 403) throw Object.assign(new Error("HTTP " + r.status), { auth: true });
      if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { auth: true });
      last = "HTTP " + r.status;
    } catch (e) { if (e.auth) throw e; last = e.message; }
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p + " (" + last + ")");
}
const readJ = (p) => { try { return JSON.parse(fs.readFileSync(path.join(DOCS, p), "utf8")); } catch (_) { return null; } };

// Slip's owner-name rule (same as ownerName() in the private kit, tOwn() in kit.js, ownFirst in the bot).
export function ownerName(s) {
  const t = String(s || "").replace(/\s+/g, " ").trim(); if (!t) return "";
  const w = t.split(" ");
  return w.length >= 2 && w.length <= 4 && w.every((x) => /^\p{L}[\p{L}'’.-]*$/u.test(x)) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)\.?$/i.test(w[0]) ? w[0] : t;
}
// Old accounts (scripts/owners-old.mjs, weekly, in the Actions cache): owner names used before the relaunch.
let OLD = null; try { OLD = JSON.parse(fs.readFileSync(arg("old", ".owners-old.json"), "utf8")); } catch (_) {}
// Last account number made before the relaunch (the old game's newest club, ~716883 from July 2019).
const LAST_OLD = OLD && OLD.lastOld > 700000 && OLD.lastOld < 720000 ? OLD.lastOld : 716900;
const normNick = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/[\s_.\-]+/g, "").trim();
const ms = (s) => { const t = Date.parse(s || ""); return isFinite(t) ? t : 0; };
const plainClub = (n) => String(n || "").replace(/\s*-XsT-\s*$/, "").trim();

// ---------- SmallBall: every club from the Team Explorer ----------
async function explorer() {
  let summary = null; try { summary = await getJSON("/explorer/summary"); } catch (_) {}
  // Only awake clubs are needed (the summary has the totals). Try SmallBall's awake filter first; if it doesn't
  // narrow the list, read every club (about 2,400 pages) and keep the awake ones.
  const size = 200; let status = "all", first = null, probe = {};
  for (const st of ["awake", "active", "live", "open", "playing", "woke", "on"]) {
    try {
      const t = await getJSON(`/explorer/teams?sort=id&dir=asc&page=0&size=10&set=all&status=${st}`);
      probe[st] = t && t.total;
      if (t && t.total && summary && summary.awake && t.total <= summary.awake * 1.2) { status = st; break; }
    } catch (e) { probe[st] = "x"; }
  }
  const teams = {};
  for (let page = 0; page < 3000; page++) {
    const d = await getJSON(`/explorer/teams?sort=id&dir=asc&page=${page}&size=${size}&set=all&status=${status}`);
    const rows = Array.isArray(d) ? d : (d.rows || d.teams || d.items || []);
    if (!first) first = { keys: Object.keys(d || {}), row: rows[0] || null, status, total: d.total, probe };
    let fresh = 0;
    for (const r of rows) { if (r && r.team_id != null && !teams[r.team_id]) { fresh++; if (!r.retired_since) teams[r.team_id] = r; } }
    if (!rows.length || !fresh || rows.length < size) break;
    await sleep(status === "awake" ? 120 : 40);
  }
  return { summary, teams, first };
}

// ---------- SmallBall: this season's games (who started what) ----------
async function seasonGames(sid, W) {
  if (!W || W.v !== 1 || W.sid !== sid) W = { v: 1, sid, g: {}, top: 0, done: false, cursor: null, kit: W && W.kit };
  const keep = (r) => {
    if (!r || !r.game_id || +r.season_id !== sid) return;
    W.g[r.game_id] = [+r.home_team_id || 0, +r.away_team_id || 0, String(r.kind || "").slice(0, 3), Math.round(ms(r.started_at || r.created_at || r.finished_at || r.scheduled_at) / 1000) || 0];
  };
  let first = null;
  const topBefore = W.top;
  // new games, newest first: down to just below what we already have (or, until the back-fill is done, all the way)
  let next = null, ended = false;
  for (let p = 0; p < PAGES; p++) {
    const d = await getJSON("/games/all" + (next ? "?before=" + encodeURIComponent(next) : ""));
    if (!first) first = { keys: Object.keys(d || {}), row: (d.rows || [])[0] || null };
    let stop = false;
    for (const r of d.rows || []) {
      if (+r.season_id && +r.season_id < sid) { stop = true; ended = true; break; }
      if (W.done && topBefore && r.game_id < topBefore - 400) { stop = true; break; }
      keep(r); if (+r.season_id === sid) W.top = Math.max(W.top, +r.game_id || 0);
    }
    if (!d.next) ended = true;
    if (stop || ended) break;
    next = d.next; await sleep(120);
    // first time through: jump to where the last run's back-fill stopped
    if (!W.done && W.cursor && p === 2) next = W.cursor;
  }
  if (ended) { W.done = true; W.cursor = null; } else if (!W.done) W.cursor = next;
  return { W, first };
}

// ---------- 🧰 Club Kit users (Slip, Dec 12: mark everyone we can spot) ----------
// Logo shares and Clan HQ joins (the bot), 📼 clip marks (club or owner name), and Hold the Hill clubs. Kept in
// the work file once seen, so a club stays marked after its clip ages out of the bot's 36-hour pile.
const BOT = "https://smallball-bot.bamafan425.workers.dev";
async function botJSON(p) { try { const r = await fetch(BOT + p, { headers: { Accept: "application/json" } }); return r.ok ? r.json() : null; } catch (_) { return null; } }
async function kitSignals() {
  const clubs = new Set(), owners = new Set(), names = new Set();
  const logos = await botJSON("/logos/index.json"); for (const k of Object.keys(logos || {})) if (/^\d+$/.test(k)) clubs.add(+k);
  const idx = await botJSON("/clans/index.json");
  for (const c of Object.values(idx || {})) {
    if (!c || c.status !== "open" || !c.slug) continue;
    const cl = await botJSON("/clans/" + c.slug + ".json");
    for (const m of (cl && cl.members) || []) {
      if (!m.linked) continue;   // joined through the Club Kit
      if (m.owner) owners.add(String(m.owner));
      for (const x of m.clubs || []) { const id = +(x && typeof x === "object" ? x.id : x); if (id) clubs.add(id); }
    }
  }
  const cl = await botJSON("/clips"); for (const x of (cl && cl.clips) || []) if (x.by) names.add(String(x.by).trim().toLowerCase());
  return { clubs, owners, names };
}

// ---------- 🩺 goals (phased): saved by Slip on smallball.club/owners/admin/ (the bot), else docs/owners/goals.json ----------
let GOALS = null;
export function goalValues(H) {
  const pct = (n) => H.awake ? Math.round(100 * n / H.awake) : 0;
  return { active24: H.active24, active7: H.active7, owners: H.owners, perDay: H.perDay, plTeams: H.plTeams, awake: H.awake, fresh: H.fresh, fresh7: H.fresh7, woke7: H.woke7, legAwake: H.legAwake, t24pct: pct(H.t24), t7pct: pct(H.t7), kitOwners: H.kitOwners || 0 };
}
// Each phase's goals with progress; the current phase is the first one not finished; score = its average progress.
export function phaseProgress(cfg, val) {
  let phases = (cfg && cfg.phases) || null;
  if (!phases && cfg && cfg.goals) phases = [{ name: "Goals", goals: cfg.goals }];   // old one-list format
  phases = (phases || []).map((p) => {
    const goals = (p.goals || []).map((g) => { const now = val[g.key] != null ? val[g.key] : null; return { ...g, now, pct: now != null && g.target ? Math.min(100, Math.round(100 * now / g.target)) : 0 }; });
    return { name: p.name, note: p.note || "", goals, pct: goals.length ? Math.round(goals.reduce((s, g) => s + g.pct, 0) / goals.length) : 0, done: goals.length > 0 && goals.every((g) => g.pct >= 100) };
  });
  let phase = phases.findIndex((p) => !p.done); if (phase < 0) phase = phases.length - 1;
  return { phases, phase, score: phases.length ? phases[phase].pct : null };
}

// ---------- SmallBall.Club's own data ----------
function seasonsOnDisk() {
  const dir = path.join(DOCS, "seasons"); let names = [];
  try { names = fs.readdirSync(dir).filter((n) => /^\d+$/.test(n)).sort((a, b) => a - b); } catch (_) {}
  return names.map((n) => ({ n, season: readJ(`seasons/${n}/season.json`), idx: readJ(`seasons/${n}/index.json`), st: readJ(`seasons/${n}/standings.json`) })).filter((x) => x.season && x.season.season);
}

function build(ex, GW, now, KIT) {
  const seasons = seasonsOnDisk(), cur = seasons[seasons.length - 1];
  const S = cur.season.season, sid = S.season_id, leagues = cur.season.leagues || [];
  const lgName = {}; leagues.forEach((l) => { lgName[l.league_id] = l; });
  const T = ex.teams;

  // standings this season: BigLeague (league 0) + ProLeagues (1..)
  const big = {}, pro = {}, played = {};
  for (const [k, L] of Object.entries(cur.st || {})) {
    const lg = +k, rows = (L && L.rows) || [];
    for (const r of rows) {
      if (r.played) played[r.team_id] = Math.max(played[r.team_id] || 0, r.played);
      if (lg === 0) big[r.team_id] = [r.rank, r.wins, r.losses];
      else pro[r.team_id] = [lg, r.rank, rows.length, r.outlook || "", r.wins, r.losses];
    }
  }
  // last season's champions (only from a snapshot saved near its close)
  const trophies = {}; const tro = (id, t) => { if (!id) return; (trophies[id] = trophies[id] || []).push(t); };
  for (const s of seasons.slice(0, -1)) {
    const closeAt = ms(s.season.season.closes_at), saved = ms(s.idx && s.idx.saved_at);
    if (!(s.idx && s.idx.closed) && !(closeAt && saved && closeAt - saved < 6 * 3600e3)) continue;
    const nm = s.season.season.name, ln = {}; (s.season.leagues || []).forEach((l) => { ln[l.league_id] = l.name; });
    for (const [k, L] of Object.entries(s.st || {})) {
      const top = ((L && L.rows) || [])[0]; if (!top || !top.played) continue;
      tro(top.team_id, { i: "🏆", t: (+k === 0 ? "BigLeague champion" : (ln[k] || "ProLeague " + k) + " ProLeague champion") + ", " + nm });
    }
  }
  // no-hitters and perfect games (counted BigLeague/ProLeague ones)
  const hon = readJ("players/honors.json");
  for (const x of (hon && hon.nh) || []) if (x.good && (x.kind === "big" || x.kind === "pro")) tro(x.t, { i: x.perfect ? "💎" : "🚫", t: (x.perfect ? "Perfect game" : "No-hitter") + " · " + new Date(x.at).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/New_York" }) });
  // SBPR / Honor
  const H = (readJ("players/honor.json") || {}).clubs || {};
  // tournaments
  const ev = {}; const addEv = (id, e) => { if (!id) return; const a = ev[id] = ev[id] || []; if (!a.some((x) => x.s === e.s)) a.push(e); };
  const TL = (readJ("tournaments/index.json") || {}).list || [];
  for (const t of TL) {
    const b = readJ(`t/${t.slug}/bracket.json`) || {};
    const base = { s: t.slug, n: t.name, st: t.status || (b.done ? "done" : "") };
    const champIds = new Set(), runIds = new Set();
    const ids = (c) => c ? (c.clubs ? c.clubs.map((x) => x.id) : [c.id]) : [];
    ids(b.champ || t.champ).forEach((i) => champIds.add(+i)); ids(b.runner || t.runner).forEach((i) => runIds.add(+i));
    for (const e of b.entrants || []) addEv(+e.id, Object.assign({}, base, { r: champIds.has(+e.id) ? "champ" : runIds.has(+e.id) ? "runner" : "" }));
    for (const i of champIds) { addEv(i, Object.assign({}, base, { r: "champ" })); tro(i, { i: "🏆", t: "Champion · " + t.name }); }
    for (const i of runIds) { addEv(i, Object.assign({}, base, { r: "runner" })); tro(i, { i: "🥈", t: "Runner-up · " + t.name }); }
  }
  // Lockout League reps
  const lg = readJ("league/league.json"), lgRep = {};
  for (const c of (lg && lg.cities) || []) for (const r of c.reps || []) lgRep[+r.id] = c.team;
  // Hold the Hill
  const hill = readJ("hill/board.json") || {}, hillOf = {}, hillName = {};
  for (const r of hill.ladder || []) { hillOf[+r.clubId] = { k: "hill", rk: r.rank }; hillName[r.name] = +r.clubId; }
  for (const r of (hill.farm && hill.farm.ladder) || []) { hillOf[+r.clubId] = { k: "farm", rk: r.rank }; hillName[r.name] = +r.clubId; }
  if (hill.ace && hill.ace.clubId) { hillOf[+hill.ace.clubId] = { k: "hill", ace: 1 }; hillName[hill.ace.name] = +hill.ace.clubId; }
  if (hill.farm && hill.farm.ace && hill.farm.ace.clubId) { hillOf[+hill.farm.ace.clubId] = { k: "farm", ace: 1 }; hillName[hill.farm.ace.name] = +hill.farm.ace.clubId; }
  const reigns = {};
  for (const r of hill.reigns || []) { const id = hillName[r.name]; if (id) reigns[id] = (reigns[id] || 0) + 1; }
  for (const [id, n] of Object.entries(reigns)) tro(+id, { i: "👑", t: "Held the Hill mound" + (n > 1 ? " ×" + n : "") });

  // games started this season (away club), and per day
  const started = {}, games = {}, lastG = {}, lastS = {}, perDay = {};
  for (const [, g] of Object.entries((GW && GW.g) || {})) {
    const [h, a, , at] = g;
    if (a) { started[a] = (started[a] || 0) + 1; }
    for (const t of [h, a]) if (t) { games[t] = (games[t] || 0) + 1; if (at) lastG[t] = Math.max(lastG[t] || 0, at); }
    if (a && at) lastS[a] = Math.max(lastS[a] || 0, at);
    if (at) { const d = new Date(at * 1000).toISOString().slice(0, 10); perDay[d] = (perDay[d] || 0) + 1; }
  }
  const haveGames = !!(GW && Object.keys(GW.g || {}).length);

  // ---- owners ----
  const O = {};
  for (const r of Object.values(T)) {
    const oid = String(r.owner_id || ""); if (!oid || oid === "0") continue;
    const o = O[oid] = O[oid] || { nick: r.owner_nick || "", teams: [] };
    if (!o.nick && r.owner_nick) o.nick = r.owner_nick;
    o.teams.push(r);
  }
  const awake = (r) => !r.retired_since;
  const isLegacy = (r) => String(r.origin || "").startsWith("legacy");
  const owners = [];
  for (const [oid, o] of Object.entries(O)) {
    const mine = o.teams.filter(awake);
    const st = mine.reduce((s, r) => s + (started[r.team_id] || 0), 0);
    const pl = mine.reduce((s, r) => s + (games[r.team_id] || played[r.team_id] || 0), 0);
    const active = haveGames ? st > 0 : pl > 0;
    if (!active) continue;
    const lt = Math.max(0, ...o.teams.map((r) => ms(r.last_trained_at)));
    const la = Math.max(0, ...mine.map((r) => lastS[r.team_id] || 0));
    const teams = mine.map((r) => {
      const id = +r.team_id, h = H[id] || {}, t = { id, n: plainClub(r.name), st: +r.star10 || 0 };
      if (r.origin) t.o = r.origin === "new" ? "n" : "l";
      if (r.founded_on) t.f = String(r.founded_on).slice(0, 10);
      if (r.woke_at) t.wk = String(r.woke_at).slice(0, 10);
      if (ms(r.last_trained_at)) t.lt = Math.round(ms(r.last_trained_at) / 1000);
      if (started[id]) t.sg = started[id];
      if (lastS[id]) t.la = lastS[id];
      if (games[id] || played[id]) t.g = games[id] || played[id];
      if (big[id]) t.big = big[id];
      if (pro[id]) t.pl = pro[id];
      if (h.r != null) t.sbpr = [h.r, h.rk || 0, h.t || 0];
      if (h.h != null) t.hon = h.h;
      if (lgRep[id]) t.lg = lgRep[id];
      if (hillOf[id]) t.hill = hillOf[id];
      if (ev[id]) t.ev = ev[id];
      if (trophies[id]) t.tr = trophies[id];
      return t;
    }).sort((a, b) => (b.sg || 0) - (a.sg || 0) || b.st - a.st || a.id - b.id);
    const asleep = 0;   // only awake clubs are read
    const cc = (o.teams.find((r) => r.country_a2) || {}).country_a2 || "";
    // Old-timer: an old club on the account, an account made before the relaunch, or (new account, only new
    // clubs) the same owner name as exactly one old account that isn't itself playing now: "back on a new account".
    const oldClub = o.teams.some(isLegacy), oldAcct = +oid <= LAST_OLD;
    const nm = OLD && OLD.nicks ? OLD.nicks[normNick(o.nick)] : null;
    const back = !oldClub && !oldAcct && nm ? (nm[0] === 1 && !nm[1].some((x) => O[x] && O[x].teams.some(awake)) ? 2 : 1) : 0;
    const legacy = oldClub || oldAcct || back === 2;
    const kit = KIT && (KIT.owners.has(oid) || o.teams.some((r) => KIT.clubs.has(+r.team_id) || hillOf[+r.team_id] || KIT.names.has(String(r.name || "").trim().toLowerCase())) || KIT.names.has(String(o.nick || "").trim().toLowerCase()));
    const ow = { k: oid, n: shown(o.nick) || "Owner " + oid, cc, sg: st, g: pl, lt: lt ? Math.round(lt / 1000) : 0, la, z: asleep, ret: legacy ? 1 : 0, teams };
    if (back) ow.bk = back;   // 2 = same name as one old account (counted as an old-timer), 1 = name shared with several old accounts (maybe)
    if (oldAcct && !oldClub) ow.oa = 1;   // old account, only new clubs
    if (kit) ow.kit = 1;
    owners.push(ow);
  }
  owners.sort((a, b) => b.sg - a.sg || b.teams.length - a.teams.length || a.n.localeCompare(b.n));
  // same shown name twice? add a club ID so they can be told apart (owner name · club ID rule)
  const seen = {}; owners.forEach((o) => { seen[o.n] = (seen[o.n] || 0) + 1; });
  owners.forEach((o) => { if (seen[o.n] > 1 && o.teams[0]) o.tag = o.teams[0].id; });

  // ---- 🩺 health ----
  const SM = ex.summary || {}, aw = Object.values(T).filter(awake);
  const newC = aw.filter((r) => r.origin === "new"), legAwake = aw.filter(isLegacy);
  const totalClubs = SM.teams || aw.length, asleepAll = SM.retired != null ? SM.retired : totalClubs - aw.length;
  const legAsleep = Math.max(0, asleepAll - (Math.max(0, (SM.fresh || newC.length) - newC.length)));
  const trained = (d) => aw.filter((r) => ms(r.last_trained_at) > now - d).length;
  const activeClubs = new Set(owners.flatMap((o) => o.teams.filter((t) => t.sg || (!haveGames && t.g)).map((t) => t.id)));
  const opened = ms(S.opened_at), closes = ms(S.closes_at), days = Math.max(1, (Math.min(now, closes || now) - opened) / DAY);
  const last14 = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(now - i * DAY).toISOString().slice(0, 10); last14.push([d, perDay[d] || 0]); }
  const new7 = newC.filter((r) => ms(r.founded_on) > now - 7 * DAY).length;
  const woke7 = legAwake.filter((r) => ms(r.woke_at) > now - 7 * DAY).length;
  const ownersAll = Object.keys(O).length;
  const ownersNewOnly = owners.filter((o) => !o.ret).length;
  // last season, for comparison (from its snapshot)
  const prev = seasons.length > 1 ? seasons[seasons.length - 2] : null;
  const prevS = prev && prev.season.season;
  const prevPerDay = prevS ? Math.round(((prevS.all_games || (prevS.big_games || 0) + (prevS.pro_games || 0)) / Math.max(1, (ms(prevS.closes_at) - ms(prevS.opened_at)) / DAY))) : null;
  const plFill = leagues.filter((l) => l.league_id > 0).reduce((s, l) => [s[0] + (l.teams || 0), s[1] + (l.team_limit || 0)], [0, 0]);
  const health = {
    clubs: totalClubs, awake: aw.length, asleep: asleepAll,
    fresh: SM.fresh || newC.length, freshAwake: newC.length, fresh7: new7, legAwake: legAwake.length, legAsleep, woke7,
    owners: owners.length, ownersAll, ownersNew: ownersNewOnly, ownersBack: owners.length - ownersNewOnly,
    ownersOldClub: owners.filter((o) => o.ret && !o.oa && o.bk !== 2).length, ownersOldAcct: owners.filter((o) => o.oa).length,
    ownersBackName: owners.filter((o) => o.bk === 2).length, ownersNewMaybe: owners.filter((o) => o.bk === 1).length, oldScan: OLD ? OLD.at : null,
    activeClubs: activeClubs.size, t24: trained(DAY), t7: trained(7 * DAY),
    gamesSeason: S.all_games || null, perDay: Math.round((S.all_games || 0) / days), prevPerDay, prevName: prevS ? prevS.name : "",
    last14, plTeams: plFill[0], plCap: plFill[1], startedSeason: haveGames ? Object.keys(GW.g).length : null,
    summary: ex.summary || null,
  };
  health.kitOwners = owners.filter((o) => o.kit).length;
  // 🧰 Kit users spotted in the last 30 days (Slip, Dec 19: "Kit users spotted in last month?"): the season count above restarts
  // with every SmallBall season, so docs/owners/kit-seen.json keeps each kit owner's last-seen time (owner ID → unix seconds) across
  // seasons. Seeded once from this file's own history (Dec 12–19, 41 owners). Entries older than 90 days are dropped.
  try {
    const KS = readJ("owners/kit-seen.json") || {}, t = Math.round(now / 1000);
    owners.forEach((o) => { if (o.kit) KS[String(o.k)] = t; });
    Object.keys(KS).forEach((k) => { if (t - KS[k] > 90 * 86400) delete KS[k]; });
    health.kit30 = Object.values(KS).filter((x) => t - x <= 30 * 86400).length;
    fs.writeFileSync(path.join(DOCS, "owners/kit-seen.json"), JSON.stringify(KS));
  } catch (e) { console.log("owners: kit-seen skipped: " + e.message); }
  // "Active" by last game (SmallBall's last_trained_at has been stuck since late Nov 2026 for nearly every club)
  health.active24 = owners.filter((o) => o.la && now / 1000 - o.la < 86400).length;
  health.active7 = owners.filter((o) => o.la && now / 1000 - o.la < 7 * 86400).length;
  health.val = goalValues(health);
  const ph = phaseProgress(GOALS || readJ("owners/goals.json"), health.val);
  health.phases = ph.phases; health.phase = ph.phase; health.score = ph.score;

  return { v: 1, season: S.name, season_id: sid, opened_at: S.opened_at, closes_at: S.closes_at, updated_at: new Date(now).toISOString(),
    active: haveGames ? "started" : "played", leagues: Object.fromEntries(leagues.map((l) => [l.league_id, l.name])), health, owners };
}

async function main() {
  const now = Date.now();
  const seasons = seasonsOnDisk(); if (!seasons.length) throw new Error("No season snapshots in " + DOCS + "/seasons");
  const sid = seasons[seasons.length - 1].season.season.season_id;
  let W = null; try { W = JSON.parse(fs.readFileSync(WORK, "utf8")); } catch (_) {}
  const ex = await explorer();
  console.log(`owners: explorer ${Object.keys(ex.teams).length} clubs`);
  let GW = null, gfirst = null;
  try { const r = await seasonGames(sid, W); GW = r.W; gfirst = r.first; fs.writeFileSync(WORK, JSON.stringify(GW)); }
  catch (e) { console.log("owners: game list skipped: " + e.message); }
  let KIT = null;
  try {
    const k = await kitSignals(), keep = (GW && (GW.kit = GW.kit || { c: [], o: [], n: [] })) || { c: [], o: [], n: [] };
    keep.c = [...new Set(keep.c.concat([...k.clubs]))]; keep.o = [...new Set(keep.o.concat([...k.owners]))]; keep.n = [...new Set(keep.n.concat([...k.names]))];
    KIT = { clubs: new Set(keep.c), owners: new Set(keep.o), names: new Set(keep.n) };
    if (GW) fs.writeFileSync(WORK, JSON.stringify(GW));
  } catch (e) { console.log("owners: Club Kit signals skipped: " + e.message); }
  try { const g = await botJSON("/owners/goals"); if (g && g.cfg && g.cfg.phases) GOALS = g.cfg; } catch (_) {}
  const out = build(ex, GW, now, KIT);
  if (DIAG) {   // field names and counts only, for checking the robot (no names)
    const rows = Object.values(ex.teams), cnt = (f) => rows.reduce((m, r) => { const v = f(r); m[v] = (m[v] || 0) + 1; return m; }, {});
    console.log("diag explorer keys:", JSON.stringify(ex.first && ex.first.keys), "row keys:", JSON.stringify(ex.first && ex.first.row && Object.keys(ex.first.row)));
    console.log("diag summary:", JSON.stringify(ex.summary));
    console.log("diag explorer mode:", ex.first && ex.first.status, "total", ex.first && ex.first.total, "probe", JSON.stringify(ex.first && ex.first.probe));
    console.log("diag origin:", JSON.stringify(cnt((r) => r.origin)), "woke:", JSON.stringify(cnt((r) => !!r.woke_at)), "retired:", JSON.stringify(cnt((r) => !!r.retired_since)));
    console.log("diag games keys:", JSON.stringify(gfirst && gfirst.keys), "row keys:", JSON.stringify(gfirst && gfirst.row && Object.keys(gfirst.row)), "kind:", JSON.stringify(gfirst && gfirst.row && gfirst.row.kind));
  }
  if (RAW) fs.writeFileSync(RAW, JSON.stringify({ explorerFirst: ex.first, gamesFirst: gfirst, summary: ex.summary, teams: ex.teams, games: GW }));
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  const strip = (o) => JSON.stringify(Object.assign({}, o, { updated_at: 0 }));
  const same = prev && strip(prev) === strip(out);
  if (!same) { fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(out)); }
  console.log(`owners: ${out.season}: ${out.owners.length} active owners (${out.active}), ${out.health.awake} clubs awake of ${out.health.clubs}, ${GW ? Object.keys(GW.g).length + " games kept" + (GW.done ? "" : " (still reading back)") : "no game list"}${same ? " · no change" : ""}`);
}
if (process.argv[1] && import.meta.url === "file://" + path.resolve(process.argv[1])) main().catch((e) => { console.error(e.message || e); process.exitCode = 1; });
