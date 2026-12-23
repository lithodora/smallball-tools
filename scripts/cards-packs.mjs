// 🃏 SmallBall.club Collector Cards: each club's pack for a season (Slip, Dec 21: "a pack each season with your players
// name"; "better cards" → pack opening first). From the Real Stats game logs already in the repo (no SmallBall calls):
// every man who played for the club this season (exhibitions left out), his card numbers (per 10 games + the season line),
// pose, most-played park and whether it's his rookie season. The club's top man is the pack's holo.
// Writes docs/cards/packs/<season>/<club>.json and docs/cards/packs/<season>/index.json (every club, for the picker).
// Only writes files that changed. Run: node scripts/cards-packs.mjs [season]
import { lastHands } from './hands.mjs';
import fs from 'node:fs';
import { C, line } from '../docs/realstats/stats.mjs';
import { cardName } from './card-names.mjs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const seasons = fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort();
const season = process.argv[2] || seasons[seasons.length - 1];
const prev = seasons[seasons.indexOf(season) - 1];
const POS_SPR = { P: 'windup', C: 'catcher', SS: 'gun', '2B': 'gun', LF: 'flyball', CF: 'flyball', RF: 'flyball' };
const clubs = (J(`docs/realstats/${season}/clubs.json`, {}).c) || {};
const r1 = (v) => Math.round(v * 10) / 10, r3 = (v) => v == null ? null : Math.round(v * 1000) / 1000;

// 🤚 every man's hand from his newest box score (names.json, any season), for men with no counted games
const HAND = lastHands();
const by = {}, GM_MIN = 5;
// 📅 which season's numbers the cards carry: a season still being played shows the last finished one, like real cards
const STAT_FROM = { 486: 485 }, STAT_SEASON = STAT_FROM[season] || null, CENT = 13;   // 13 = Centennial Field (Season 485's walk games)
const statOf = STAT_SEASON ? {} : null, sClubs = STAT_SEASON ? ((J(`docs/realstats/${STAT_SEASON}/clubs.json`, {}).c) || {}) : {};
// 🔰 how much each man played this season, every game on record (any club, any kind), to tell a real rookie from a veteran
// (his SmallBall career is no bigger than this season) once the roster's career line is known
const seasonSize = {}, oldName = {};
for (let f = 0; f < 128; f++) {
  const cur = J(`docs/realstats/${season}/players/${f}.json`, {}).p || {};
  const old = prev ? (J(`docs/realstats/${prev}/players/${f}.json`, {}).p || {}) : null;
  for (const [id, v] of Object.entries(cur)) seasonSize[id] = (v.gl || []).reduce((a, r) => a + (+r[C.ab] || 0) + 3 * (+r[C.ip] || 0), 0);
  if (old) for (const [id, v] of Object.entries(old)) oldName[id] = String(v.n || '');
  for (const [id, v] of Object.entries(cur)) {
    const rows = (v.gl || []).filter(r => !(r[C.f] & 8) && String(r[C.t]) === String(v.t));
    if (rows.length < 3) continue;
    const man = mkMan(id, v, rows, clubs, old);
    (by[v.t] = by[v.t] || []).push(man);
  }
  // 📅 last season's numbers on the back (Benton, Dec 22: "Christmas packs should be stats from season 485 right?")
  if (statOf) for (const [id, v] of Object.entries(J(`docs/realstats/${STAT_SEASON}/players/${f}.json`, {}).p || {})) {
    const all = (v.gl || []).filter(r => !(r[C.f] & 8) && String(r[C.t]) === String(v.t)), rows = all;   // Centennial Field's walk games stay in (Benton, Dec 22: "Leave cent in")
    if (rows.length < 3) continue;
    const m = mkMan(id, v, rows, sClubs, null); m.ss = STAT_SEASON; m.st = +v.t; m.stn = (sClubs[v.t] || [])[0] || 'Club ' + v.t;
    if (rows.length < all.length) m.cx = all.length - rows.length;
    statOf[id] = m;
  }
}
function mkMan(id, v, rows, clubs, old) {
  {
    // 🤝 Which games a card's numbers come from (Benton, Dec 22: "Good matches+ and then PL performance should be default"):
    // Good matches+ only (same star rating or within 1★) once he has GM_MIN of them (gm 1), else his Pro League games once
    // he has GM_MIN of those (gm 2), else every game (gm 0). One pool per card, never mixed. ga = all his games.
    const gp = rows.filter(r => r[C.f] & 4), pl = rows.filter(r => r[C.f] & 2);
    const gm = gp.length >= GM_MIN ? 1 : pl.length >= GM_MIN ? 2 : 0, use = gm === 1 ? gp : gm === 2 ? pl : rows;
    const mAll = line(rows), m = line(use), g = m.g, pos = Object.entries(mAll.gs).sort((a, b) => b[1] - a[1])[0][0];
    const pit = mAll.ip > 0 && (pos === 'P' || mAll.pa < mAll.pg * 3 + 10);
    const pk = {}; rows.forEach(r => { pk[r[C.pk]] = (pk[r[C.pk]] || 0) + 1; });
    const man = {
      id: +id, n: cardName(v.n || '#' + id), raw: v.n || '', pos, pit: pit ? 1 : 0, L: v.L ? 1 : 0, g, gm, ga: rows.length,
      pose: pit ? 'windup' : POS_SPR[pos] || 'stance',
      park: +Object.entries(pk).sort((a, b) => b[1] - a[1])[0][0],
      rc: old && (!old[id] || String(old[id].n || '') !== String(v.n || '')) ? 1 : 0,
      s: pit ? { k10: r1(10 * m.ka / g), w: m.pw, l: m.pl, ra9: m.ra9 != null ? Math.round(m.ra9 * 100) / 100 : null, ip: Math.round(m.ip), k: m.ka }
             : { hr10: r1(10 * m.hr / g), h10: r1(10 * m.h / g), rbi10: r1(10 * m.rbi / g), avg: r3(m.avg), ops: r3(m.ops), hr: m.hr }
    };
    // the card back: his season line + his best game (hitters: hits, homers, RBI; pitchers: strikeouts, fewest runs)
    man.b = pit ? { ip: Math.round(m.ip), h: m.ha, bb: m.bba, k: m.ka, hr: m.hra, whip: m.whip != null ? Math.round(m.whip * 100) / 100 : null }
                : { ab: m.ab, h: m.h, b2: m.b2, b3: m.b3, hr: m.hr, rbi: m.rbi, bb: m.bb, k: m.k, obp: r3(m.obp), slg: r3(m.slg) };
    const score = r => pit ? (r[C.ip] > 0 ? r[C.ka] * 2 + r[C.ip] - r[C.ra] * 3 : -99) : r[C.h] * 2 + r[C.hr] * 3 + r[C.rbi] + r[C.bb] * 0.5;
    const bg = use.reduce((a, r) => score(r) > score(a) ? r : a, use[0]);
    const on = c => (clubs[c] || [])[0] || 'Club ' + c;
    man.best = { g: bg[C.g], vs: on(bg[C.o]), home: bg[C.home] ? 1 : 0,
      t: pit ? `${Math.round(bg[C.ip])} IP, ${bg[C.ka]} K, ${bg[C.ra]} R`
             : `${bg[C.h]}-for-${bg[C.ab]}` + (bg[C.hr] ? `, ${bg[C.hr]} HR` : '') + (bg[C.rbi] ? `, ${bg[C.rbi]} RBI` : '') + (bg[C.bb] ? `, ${bg[C.bb]} BB` : '') };
    // pack order + holo: the man who did the most for the club (pitchers by K and runs kept down, hitters by OPS × games)
    man.v = pit ? mAll.g * (mAll.ka / Math.max(1, mAll.ip)) * 9 / Math.max(1, mAll.ra9 || 9) : mAll.g * (mAll.ops || 0);
    return man;
  }
}
// swap in last season's numbers: same man, same card front (today's club, pose, park, RC/NEW tags), the back + front
// tiles from STAT_SEASON when he played 3+ counted games in it (Centennial Field's walk games included)
let nStat = 0;
const useStat = (m) => { const o = statOf && statOf[m.id]; if (!o) return m; nStat++;
  for (const k of ['g', 'gm', 'ga', 's', 'b', 'best', 'ss', 'st', 'stn', 'cx']) if (o[k] != null) m[k] = o[k]; else delete m[k];
  if (m.pit !== o.pit && m.g) { m.pit = o.pit; m.pos = o.pos; m.pose = o.pose; }
  return m; };
const dir = `docs/cards/packs/${season}`; fs.mkdirSync(P(dir), { recursive: true });

// 🆕 every man on the roster gets a card, even before his first game (Slip, Dec 22: "Only 11 men in my pack for 8897 the
// newest rookie Jerry didn't show up"). With the SmallBall log-in cookie (SB_COOKIE, the Player leaders robot has it) each
// club's roster is read from /teams/<id>/profile, at most ROSTER_MAX clubs a run, oldest first, kept in the pack file for
// ROSTER_HOURS. Men on the roster with no counted games yet get a card with blank numbers and a NEW tag.
const COOKIE = (process.env.SB_COOKIE || '').trim().replace(/^cookie:\s*/i, '');
const ROSTER_MAX = +(process.env.ROSTER_MAX || 150), ROSTER_HOURS = 6, RV = 3; // RV 2: roster keeps each man's career size · RV 3: the club's hat/uni colours
const oldPack = (t) => J(`${dir}/${t}.json`, null);
const rosters = {}; let rRead = 0, rFail = 0;
if (COOKIE || process.env.ROSTER_FAKE) {
  const due = Object.keys(by).map((t) => [t, (oldPack(t) || {}).rAt || 0]).filter(([t, at]) => ((oldPack(t) || {}).rv || 0) < RV || Date.now() - Date.parse(at || 0) > ROSTER_HOURS * 3600e3 || !at).sort((a, b) => String(a[1]).localeCompare(String(b[1]))).slice(0, ROSTER_MAX);
  for (const [t] of due) {
    try {
      const r = await fetch('https://play.smallball.com/teams/' + t + '/profile', { headers: { Accept: 'application/json', 'User-Agent': 'SmallBall-Tools card packs (github.com/slipnsliders/smallball-tools)', Cookie: COOKIE } });
      if (r.status === 401 || r.status === 403) { console.log('🃏 Rosters paused: SmallBall needs a fresh log-in cookie (SB_COOKIE).'); break; }
      const pr = r.ok ? await r.json() : null;
      if (pr && Array.isArray(pr.roster)) { rosters[t] = { at: new Date().toISOString(), hat: pr.hat, uni: pr.uni, men: pr.roster.filter((x) => x && x.player_id).map((x) => {
        // career size (at bats + 3 × innings); null when SmallBall sent no career line
        const c = x.career && typeof x.career === 'object' && ('at_bats' in x.career || 'innings_pitched' in x.career) ? Math.round((+x.career.at_bats || 0) + 3 * (+x.career.innings_pitched || 0)) : null;
        return { id: +x.player_id, n: x.name || '', pos: x.position || x.pos || '', c, ...(x.lefty === true ? { L: 1 } : {}) };
      }) }; rRead++; } else rFail++;
    } catch { rFail++; }
    await new Promise((ok) => setTimeout(ok, 150));
  }
}
// 🎨 club colours without a SmallBall call: the newest season snapshot's standings and the Player leaders file carry hat/uni
const COL = {};
for (const sn of fs.readdirSync(P('docs/seasons')).filter((x) => /^\d+$/.test(x)).sort((a, b) => a - b)) {
  for (const L of Object.values(J(`docs/seasons/${sn}/standings.json`, {}) || {})) for (const r of (L && L.rows) || []) if (r.hat != null && r.uni != null) COL[r.team_id] = [+r.hat, +r.uni];
}
for (const [t, v] of Object.entries((J('docs/players/leaders.json', {}) || {}).teams || {})) if (v && v.hat != null && v.uni != null) COL[t] = [+v.hat, +v.uni];
const parkOf = (men) => { const c = {}; men.forEach((m) => { c[m.park] = (c[m.park] || 0) + 1; }); return +(Object.entries(c).sort((a, b) => b[1] - a[1])[0] || [2])[0]; };
let wrote = 0;
const index = [];
for (const [t, men] of Object.entries(by)) {
  men.forEach((m) => { if (statOf && statOf[m.id]) m.v = statOf[m.id].v; useStat(m); });
  men.sort((a, b) => b.v - a.v);
  men.forEach((m, i) => { m.holo = i === 0 ? 1 : 0; delete m.v; });
  const c = clubs[t] || [], op = oldPack(t) || {}, R = rosters[t] || (op.roster ? { at: op.rAt, men: op.roster, hat: op.club && op.club.hat, uni: op.club && op.club.uni } : null);
  // 🔰 Rookie cards only for real first-season men (Slip, Dec 22: "Should new be a rookie card"): with the roster's career
  // line, a man is a rookie when his whole SmallBall career is no bigger than this season. A rookie keeps his mark all season.
  const isRookie = (id, fallback) => {
    const x = R && R.men.find((r) => r.id === id), pm = (op.rv >= RV && op.men || []).find((o) => o.id === id);
    if (pm && pm.rc && pm.raw === ((x && x.n) || pm.raw)) return 1;
    if (x && x.c != null) return x.c <= (seasonSize[id] || 0) * 1.1 + 20 ? 1 : 0;
    return fallback;
  };
  men.forEach((m) => { m.rc = isRookie(m.id, m.rc); });
  if (R) {
    const have = new Set(men.map((m) => m.id)), pk = parkOf(men);
    for (const x of R.men) if (!have.has(x.id)) {
      const pit = x.pos === 'P';
      men.push({ id: x.id, n: cardName(x.n || '#' + x.id), raw: x.n || '', pos: x.pos || '—', pit: pit ? 1 : 0, L: HAND.get(x.id) ?? (x.L ? 1 : 0), g: 0, pose: pit ? 'windup' : POS_SPR[x.pos] || 'stance', park: pk, rc: isRookie(x.id, prev && (oldName[x.id] === undefined || oldName[x.id] !== x.n) ? 1 : 0), nw: 1,
        s: pit ? { k10: 0, w: 0, l: 0, ra9: null, ip: 0, k: 0 } : { hr10: 0, h10: 0, rbi10: 0, avg: null, ops: null, hr: 0 },
        b: pit ? { ip: 0, h: 0, bb: 0, k: 0, hr: 0, whip: null } : { ab: 0, h: 0, b2: 0, b3: 0, hr: 0, rbi: 0, bb: 0, k: 0, obp: null, slg: null }, best: null, holo: 0 });
      useStat(men[men.length - 1]);
    }
  }
  const out = { v: 1, rv: RV, season: +season, ...(STAT_SEASON ? { ss: STAT_SEASON } : {}), club: { t: +t, n: c[0] || 'Club ' + t, st: c[2] || 0 }, men };
  if (R && Number.isFinite(+R.hat) && Number.isFinite(+R.uni) && R.hat !== null && R.uni !== null) { out.club.hat = +R.hat; out.club.uni = +R.uni; }
  else if (COL[t]) { out.club.hat = COL[t][0]; out.club.uni = COL[t][1]; }
  if (R) { out.roster = R.men; out.rAt = R.at; }
  if (R && !(R.men[0] && 'c' in R.men[0])) out.rv = 1;
  else if (R && out.club.hat == null) out.rv = 2; // no colours yet: read the roster again next run // roster from before career sizes: read it again next run
  index.push([+t, c[0] || 'Club ' + t, c[2] || 0, men.length]);
  const file = `${dir}/${t}.json`, body = JSON.stringify(out);
  let old = ''; try { old = fs.readFileSync(P(file), 'utf8'); } catch { }
  if (old !== body) { fs.writeFileSync(P(file), body); wrote++; }
}
index.sort((a, b) => a[1].localeCompare(b[1]));
const ib = JSON.stringify({ v: 1, season: +season, cols: ['t', 'n', 'st', 'men'], c: index });
let io = ''; try { io = fs.readFileSync(P(dir + '/index.json'), 'utf8'); } catch { }
if (io !== ib) fs.writeFileSync(P(dir + '/index.json'), ib);
if (rRead || rFail) console.log(`🃏 Rosters read: ${rRead}${rFail ? ', failed: ' + rFail : ''}`);
if (STAT_SEASON) console.log(`📅 ${nStat} cards carry Season ${STAT_SEASON} numbers`);
console.log(`🃏 Packs Season ${season}: ${index.length} clubs, ${Object.values(by).reduce((a, m) => a + m.length, 0)} men, ${wrote} files changed`);
