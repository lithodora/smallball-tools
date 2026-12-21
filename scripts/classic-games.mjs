// 🎞 Classic Games: picks the best Hold the Hill and upper Pro League (PL1–3) games from the Real Stats game
// files and writes docs/cards/classics.json, which the Collector Cards robot (scripts/cards-sets.mjs) turns into
// the Classic Games set. Facts only, all from the line score: extra innings, walk-offs, comebacks, lead changes,
// one-run finals, late go-ahead runs. No SmallBall calls.
// Hill games: docs/cards/hill-games.json keeps every Hill/Farm match ever seen (backfilled from the board's
// history on Dec 21, 2026); each run adds the newest from docs/hill/board.json. Run: node scripts/classic-games.mjs
import fs from 'node:fs';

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
function drama(g) {
  const a = g.a, h = g.h, inn = Math.max(a.ln.length, h.ln.length);
  let as = 0, hs = 0, lead = 0, changes = 0, maxDownW = 0, lastLeadInn = 0;
  const win = h.r > a.r ? 'h' : 'a';
  for (let i = 0; i < inn; i++) {
    for (const side of ['a', 'h']) {
      const v = (side === 'a' ? a : h).ln[i]; if (v == null) continue;
      if (side === 'a') as += v; else hs += v;
      const now = Math.sign(hs - as);
      if (now && now !== lead) { if (lead) changes++; lead = now; if ((now > 0 ? 'h' : 'a') === win) lastLeadInn = i + 1; }
      if (!now) lead = 0;
      const down = win === 'h' ? as - hs : hs - as; if (down > maxDownW) maxDownW = down;
    }
  }
  const margin = Math.abs(h.r - a.r), total = h.r + a.r;
  const walkoff = win === 'h' && h.ln.length === a.ln.length && h.ln.length >= 9 && (h.r - h.ln.at(-1)) <= a.r;
  const tags = []; let pts = 0;
  if (inn > 9) { pts += 3 + (inn - 9); tags.push(`${inn} innings`); }
  if (walkoff) { pts += 4; tags.push('Walk-off'); }
  if (maxDownW >= 3) { pts += Math.min(maxDownW, 8); tags.push(`Came back from ${maxDownW} down`); }
  if (margin === 1) { pts += 3; tags.push('One-run game'); } else if (margin === 2) pts += 1;
  if (changes >= 2) { pts += Math.min(changes, 4); tags.push(`${changes} lead changes`); }
  if (lastLeadInn >= 8 && !walkoff) { pts += 2; tags.push(`Go-ahead in the ${lastLeadInn}${lastLeadInn === 8 ? 'th' : lastLeadInn === 9 ? 'th' : 'th'}`); }
  if (total >= 30 && margin <= 3) { pts += 2; tags.push(`Slugfest, ${total} runs`); }
  if (total <= 3 && Math.min(a.s, h.s) >= 8) { pts += 2; tags.push('Pitchers\' duel'); }
  if (Math.min(a.s, h.s) >= 9) pts += 2;
  return { pts, tags, inn, win, walkoff };
}

const out = { v: 1, updated_at: '', games: [] };
for (const season of fs.readdirSync(P('docs/realstats')).filter(s => /^\d+$/.test(s)).sort()) {
  const st = J(`docs/seasons/${season}/season.json`, {});
  const lg = {}; Object.entries(st.pro || {}).forEach(([l, rows]) => rows.forEach(r => { lg[r.team_id] = +l; }));
  const dir = `docs/realstats/${season}/days`; if (!fs.existsSync(P(dir))) continue;
  for (const f of fs.readdirSync(P(dir)).filter(f => f.endsWith('.json')).sort()) {
    for (const g of (J(`${dir}/${f}`, {}).games || [])) {
      if (g.k === 'exhibition' || !g.a || !g.h || !g.a.ln || !g.h.ln) continue;
      const H = hill[String(g.id)];
      const L = g.k === 'pro' ? Math.min(lg[g.a.t] || 99, lg[g.h.t] || 99) : 99;
      if (!H && L > 3) continue;
      const d = drama(g); if (d.pts < 5) continue;   // the game itself has to be a thriller
      let ctx = '', bonus = 0;
      if (H) {
        const farm = H.farm ? 'Farm ' : 'Hill ';
        ctx = H.type === 'Title' ? farm + 'title shot' : H.type === 'Revenge' ? farm + 'revenge match' : farm + 'ladder charge';
        bonus = H.type === 'Title' ? (H.farm ? 2 : 4) : H.type === 'Revenge' ? 2 : 1;
        if (H.type === 'Title' && /take/i.test(H.outcome || '')) { bonus += 1; ctx += ', new king'; }
      } else { ctx = `PL${L}`; bonus = 4 - L; }
      const W = d.win === 'h' ? g.h : g.a, Lo = d.win === 'h' ? g.a : g.h;
      out.games.push({
        id: g.id, season: +season, at: g.at, ctx, score: d.pts + bonus, tags: d.tags, inn: d.inn,
        w: { t: W.t, n: short(W.n), r: W.r, s: W.s }, l: { t: Lo.t, n: short(Lo.n), r: Lo.r, s: Lo.s },
        hill: H ? (H.farm ? 'farm' : 'hill') : '', pl: H ? 0 : L
      });
    }
  }
}
out.games.sort((a, b) => b.score - a.score || (a.at < b.at ? 1 : -1));
const old = J('docs/cards/classics.json', {});
if (JSON.stringify(old.games) !== JSON.stringify(out.games)) { out.updated_at = new Date().toISOString(); fs.writeFileSync(P('docs/cards/classics.json'), JSON.stringify(out)); }
console.log(`🎞 Classic Games: ${out.games.length} (Hill ${out.games.filter(g => g.hill).length}, PL ${out.games.filter(g => g.pl).length}); Hill games kept: ${Object.keys(hill).length}`);
