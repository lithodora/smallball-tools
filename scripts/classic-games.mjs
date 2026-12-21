// 🎞 Classic Games: picks the best Hold the Hill and upper Pro League (PL1–3) games from the Real Stats game
// files and writes docs/cards/classics.json, which the Collector Cards robot (scripts/cards-sets.mjs) turns into
// the Classic Games set. Facts only, all from the line score: extra innings, walk-offs, comebacks, lead changes,
// one-run finals, late go-ahead runs. No SmallBall calls.
// Hill games: docs/cards/hill-games.json keeps every Hill/Farm match ever seen (backfilled from the board's
// history on Dec 21, 2026); each run adds the newest from docs/hill/board.json. Run: node scripts/classic-games.mjs
import fs from 'node:fs';
import { drama, stageBonus, gameFlags, CLASSIC } from '../docs/realstats/stats.mjs';

const P = f => new URL('../' + f, import.meta.url);
const J = (f, d = null) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };

// 1. Hill games: merge the board's latest matches into the kept list.
const hill = J('docs/cards/hill-games.json', {});
const board = J('docs/hill/board.json', {});
const addHill = (list, farm) => (list || []).forEach(m => {
  const g = String(m.game || ''); if (!g || hill[g]) return;
  hill[g] = { date: m.date, type: m.type, w: m.w, l: m.l, wr: m.wr, lr: m.lr, outcome: m.outcome, ...(farm ? { farm: 1 } : {}) };
});
addHill(board.matches, 0); addHill(board.farm && board.farm.matches, 1);
const hillOut = JSON.stringify(Object.fromEntries(Object.entries(hill).sort((a, b) => a[0] - b[0])));
if (hillOut !== JSON.stringify(J('docs/cards/hill-games.json', {}))) fs.writeFileSync(P('docs/cards/hill-games.json'), hillOut);

// 2. Score every Hill or PL1–3 game in each Real Stats season.
const short = n => String(n || '').replace(/\s*[\(\[~].*$/, '').trim() || String(n || '');

const out = { v: 1, updated_at: '', games: [] };
const RW = [];   // every game with some drama, for the Morning Round-Up's 🎞 Rewatch box
for (const season of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort()) {
  const st = J(`docs/seasons/${season}/season.json`, {});
  const lg = {}; Object.entries(st.pro || {}).forEach(([l, rows]) => rows.forEach(r => { lg[r.team_id] = +l; }));
  const dir = `docs/realstats/${season}/days`; if (!fs.existsSync(P(dir))) continue;
  const rs = [];   // every game's drama score this season, for Real Stats (<season>/classics.json)
  for (const f of fs.readdirSync(P(dir)).filter(f => f.endsWith('.json')).sort()) {
    for (const g of (J(`${dir}/${f}`, {}).games || [])) {
      if (g.k === 'exhibition' || !g.a || !g.h || !g.a.ln || !g.h.ln) continue;
      const H = hill[String(g.id)];
      const L = g.k === 'pro' ? Math.min(lg[g.a.t] || 99, lg[g.h.t] || 99) : 99;
      const d = drama(g); if (!d) continue;
      const bonus = stageBonus(H, H ? 0 : L);
      let ctx = '';
      if (H) {
        const farm = H.farm ? 'Farm ' : 'Hill ';
        ctx = H.type === 'Title' ? farm + 'title shot' : H.type === 'Revenge' ? farm + 'revenge match' : farm + 'ladder charge';
        if (H.type === 'Title' && /take/i.test(H.outcome || '')) ctx += ', new king';
      } else if (L <= 9) ctx = `PL${L}`;
      // Real Stats: every game with some drama (8+), with its flags so the page's switches work.
      if (d.pts + bonus >= 8) RW.push({ id: g.id, at: g.at, sc: d.pts + bonus, tags: d.tags, ctx, inn: d.inn, season: +season, a: { t: g.a.t, n: short(g.a.n), r: g.a.r }, h: { t: g.h.t, n: short(g.h.n), r: g.h.r } });
      if (d.pts + bonus >= 8) rs.push([g.id, g.at, d.pts + bonus, d.tags.join('|'), ctx, gameFlags(g), g.a.t, g.a.r, g.a.s || 0, g.h.t, g.h.r, g.h.s || 0, d.inn, H ? (H.farm ? 2 : 1) : 0]);
      if (!H && L > 3) continue;
      if (d.pts < 5) continue;   // a card: the game itself has to be a thriller
      const W = d.win === 'h' ? g.h : g.a, Lo = d.win === 'h' ? g.a : g.h;
      out.games.push({
        id: g.id, season: +season, at: g.at, ctx, score: d.pts + bonus, tags: d.tags, inn: d.inn,
        w: { t: W.t, n: short(W.n), r: W.r, s: W.s }, l: { t: Lo.t, n: short(Lo.n), r: Lo.r, s: Lo.s },
        hill: H ? (H.farm ? 'farm' : 'hill') : '', pl: H ? 0 : L
      });
    }
  }
  rs.sort((x, y) => y[2] - x[2] || x[0] - y[0]);
  const file = `docs/realstats/${season}/classics.json`, body = JSON.stringify(rs.slice(0, 1500));
  const prev = J(file, {});
  if (JSON.stringify(prev.g) !== body) fs.writeFileSync(P(file), JSON.stringify({ v: 1, season: +season, min: CLASSIC, cols: ['id', 'at', 'drama', 'tags', 'stage', 'f', 'a', 'ar', 'as', 'h', 'hr', 'hs', 'inn', 'hill'], updated_at: new Date().toISOString(), g: rs.slice(0, 1500) }));
  console.log(`Season ${season}: ${rs.length} games with 8+ drama, ${rs.filter(r => r[2] >= CLASSIC).length} classics`);
}
out.games.sort((a, b) => b.score - a.score || (a.at < b.at ? 1 : -1));
const old = J('docs/cards/classics.json', {});
if (JSON.stringify(old.games) !== JSON.stringify(out.games)) { out.updated_at = new Date().toISOString(); fs.writeFileSync(P('docs/cards/classics.json'), JSON.stringify(out)); }
console.log(`🎞 Classic Games: ${out.games.length} (Hill ${out.games.filter(g => g.hill).length}, PL ${out.games.filter(g => g.pl).length}); Hill games kept: ${Object.keys(hill).length}`);

// 3. ☀ Morning Round-Up 🎞 Rewatch (Slip, Dec 21: "Morning round up should include any high drama games and season classics
// so folks can rewatch"): yesterday's (Eastern) top 3 by Drama (10+), plus 2 of the newest season's Classics that rotate
// each day. docs/realstats/rewatch.json; Tournament Central reads it. Facts only; clubs as name · #id.
const etDay = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const yd = etDay(new Date(Date.now() - 864e5).toISOString());
const newest = Math.max(0, ...RW.map(g => g.season));
const item = (g) => {
  const w = g.h.r > g.a.r ? g.h : g.a, l = w === g.h ? g.a : g.h;
  return { id: g.id, drama: g.sc, classic: g.sc >= CLASSIC, h: `${w.n} · #${w.t} ${w.r}, ${l.n} · #${l.t} ${l.r}`,
    d: [g.ctx, ...g.tags].filter(Boolean).join(' · '), day: etDay(g.at),
    watch: 'https://play.smallball.com/games/' + g.id, box: 'https://smallball.club/realstats/#/g/' + g.id };
};
const yest = RW.filter(g => etDay(g.at) === yd && g.sc >= 10).sort((a, b) => b.sc - a.sc).slice(0, 3);
const pool = RW.filter(g => g.season === newest && g.sc >= CLASSIC && etDay(g.at) < yd).sort((a, b) => b.sc - a.sc || a.id - b.id).slice(0, 40);
const di = Math.floor(Date.parse(yd + 'T12:00:00Z') / 864e5), seasonPick = [];
for (let i = 0; i < Math.min(2, pool.length); i++) seasonPick.push(pool[(di * 2 + i) % pool.length]);
const rw = { v: 1, day: yd, season: newest, classics: pool.length, min: CLASSIC, yesterday: yest.map(item), past: seasonPick.map(item), u: 'https://smallball.club/realstats/#/classics' };
const rwOld = J('docs/realstats/rewatch.json', {});
if (JSON.stringify({ ...rwOld, updated_at: 0 }) !== JSON.stringify({ ...rw, updated_at: 0 })) fs.writeFileSync(P('docs/realstats/rewatch.json'), JSON.stringify({ ...rw, updated_at: new Date().toISOString() }));
console.log(`🎞 Rewatch ${yd}: ${yest.length} from yesterday, ${seasonPick.length} season classics (pool ${pool.length})`);
