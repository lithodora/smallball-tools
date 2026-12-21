// 🃏 SmallBall.club Collector Cards: builds the set checklists (docs/cards/sets.json) from data already in the
// repo. No SmallBall calls. Sets: PL1 Champions (hogziller's Record Book), All-time Great Owners (Record Book
// boards), SmallBall Lore (broadcast-kit/LORE.md timeline, written out below), Season Highlights (no-hitters and
// perfect games from docs/players/honors.json). Run: node scripts/cards-sets.mjs
import fs from 'node:fs';
import { cardName } from './card-names.mjs';

const rd = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const raw = (src, start) => { const i = src.indexOf('`', src.indexOf(start)); return src.slice(i + 1, src.indexOf('`', i + 1)); };
// Owner names: SmallBall nick as is; a real full name ("Tim Etheredge (CE)") shows first name only.
const owner = s => { s = (s || '').replace(/\s*\(.*?\)\s*/g, ' ').trim(); return /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(s) ? s.split(' ')[0] : s; };
const clean = s => s.replace(/\s+/g, ' ').trim();

// 🏆 PL1 Champions: one card per title season.
const champs = raw(rd('docs/records/champions.js'), 'RB.champs').trim().split('\n').map(l => l.split('\t'))
  .map(([s, club, id, tr]) => ({ s: parseInt(s), club: clean(club), id: +id, o: owner(tr) }));
const titles = {}, run = {};
champs.forEach((c, i) => {
  titles[c.id] = (titles[c.id] || 0) + 1; c.t = titles[c.id];
  run[c.id] = i && champs[i - 1].id === c.id ? run[c.id] + 1 : 1; c.run = run[c.id];
});
const champCards = champs.map(c => ({
  no: 'CH-' + c.s, name: c.club, club: c.id, owner: c.o, season: c.s,
  line: `Season ${c.s} PL1 champions` + (c.run > 1 ? ` · ${c.run} in a row` : ''),
  tag: c.run >= 3 ? 'Dynasty' : c.t === 1 ? 'First title' : '',
  rare: c.run >= 3 || titles[c.id] >= 10 ? 'gold' : 'base'
}));

// 👑 All-time Great Owners: anyone in the top 10 of the big Record Book boards, with every board they're on.
const boards = rd('docs/records/boards.js');
const great = new Map();
const add = (nick, club, fact, rank, kind) => {
  const o = owner(nick); if (!o) return;
  const k = o.toLowerCase(); const g = great.get(k) || { owner: o, club: null, clubName: '', facts: [], kinds: new Set(), best: 99 };
  if (g.kinds.has(kind)) return; g.kinds.add(kind);
  if (club && !g.club) { g.club = club.id; g.clubName = club.n; }
  g.facts.push(fact); g.best = Math.min(g.best, rank); great.set(k, g);
};
const rows = t => raw(boards, `t:'${t}'`).trim().split('\n').map(l => l.split('\t'));
rows('All-time power rankings').forEach(([r, id, n, o]) => add(o, { id: +id, n: clean(n) }, `#${r} all-time power`, +r, 'p'));
rows('Most Pro League 1 titles').forEach(([r, id, n, o, t]) => add(o, { id: +id, n: clean(n) }, `${t} PL1 titles`, +r, 't'));
rows('Most wins, all time').forEach(([r, id, n, o, w]) => add(o, { id: +id, n: clean(n) }, `${Number(w).toLocaleString('en-US')} wins`, +r, 'w'));
rows('Owner power, last 10 seasons (total)').forEach(([r, o]) => add(o, null, `#${r} owner power, last 10 seasons`, +r, 'o'));
const greatCards = [...great.values()].sort((a, b) => a.best - b.best || b.facts.length - a.facts.length)
  .map((g, i) => ({ no: 'GO-' + String(i + 1).padStart(2, '0'), name: g.owner, club: g.club, clubName: g.clubName,
    line: g.facts.slice(0, 3).join(' · '), rare: i < 5 ? 'gold' : 'base', tag: g.owner === 'Commish' ? 'The Commish' : '' }));

// 📜 SmallBall Lore: moments from the timeline (broadcast-kit/LORE.md).
const lore = [
  ['1999', 'Play Ball', 'SmallBall Baseball launches on RealArcade.'],
  ['Feb 18, 2001', 'Opening Day', 'The first season opens. A new one every two weeks for 18½ years.'],
  ['2002', 'The Busiest Year', '120,439 sign-ups and 65,000+ owners in 30+ countries.'],
  ['2002', 'The Deluxe Trainer', 'The DT arrives, and so do Free DT Fridays.'],
  ['2002', 'The 900 Club', 'Clubs #900–999 go on sale at $65 each.'],
  ['2002', 'The Eighth League', 'A whole new league is added.'],
  ['2003', 'The Big Crop', '69,420 clubs are born, the most ever. Homerun Park opens.'],
  ['Fat Tuesday 2004', 'Forum Poetry', 'The forums go down, and owners write poems about it.'],
  ['Season 100', 'Centennial Park', 'A park built to mark the 100th season.'],
  ['Seasons 20–23', 'Four Straight', 'Ryes Crew wins four PL1 titles in a row: "impossible to match."'],
  ['Aug 16, 2007', 'The Commish Returns', 'Ed is back in SmallBall chat.'],
  ['Summer 2019', 'Lights Out', 'Season 483 ends and the lights go out.'],
  ['Nov 20, 2026', 'The Lights Come Back On', 'Season 484 opens. 2,906,292 men come back.'],
  ['Club #1', 'The New York 9', 'The Commish still owns club #1. "There are no slumps in SmallBall."'],
].map(([when, name, line], i) => ({ no: 'LR-' + String(i + 1).padStart(2, '0'), name, when, line, rare: i === 12 ? 'gold' : 'base' }));

// ⚾ Season Highlights: every no-hitter and perfect game since Season 484 came back.
let hl = [];
try {
  const h = JSON.parse(rd('docs/players/honors.json'));
  hl = (h.nh || []).slice().sort((a, b) => a.at < b.at ? -1 : 1).map((g, i) => ({
    no: 'HL-' + String(i + 1).padStart(3, '0'), name: cardName(g.pn || ''), raw: g.pn || '', club: g.t, clubName: g.tn,
    when: g.at.slice(0, 10), game: g.id, line: `${g.perfect ? 'Perfect game' : 'No-hitter'} vs ${g.on} · ${g.k} K` + (g.kind === 'pro' ? ` · PL${g.lg}` : ''),
    rare: g.perfect ? 'gold' : 'base', tag: g.perfect ? 'Perfect' : 'No-hitter'
  }));
} catch (e) { console.log('No honors.json:', e.message); }

// 🎞 Classic Games: the best Hill and PL1–3 games (scripts/classic-games.mjs picks them; 15+ drama points here).
const CLASSIC_MIN = 15;
const cg = (J => J ? J.games : [])((() => { try { return JSON.parse(rd('docs/cards/classics.json')); } catch { return null; } })())
  .filter(g => g.score >= CLASSIC_MIN).sort((a, b) => a.at < b.at ? -1 : 1);
const headline = g => {
  const t = g.tags, has = k => t.find(x => x.startsWith(k));
  if (has('Walk-off')) return g.inn > 9 ? `Walk-off in the ${g.inn}th` : 'Walk-off';
  if (has('Came back')) return has('Came back').replace('Came back', 'Comeback');
  if (g.inn > 9) return `${g.inn}-inning thriller`;
  return t[0] || 'Classic';
};
const classicCards = cg.map((g, i) => ({
  no: 'CG-' + String(i + 1).padStart(3, '0'), name: headline(g), club: g.w.t, clubName: g.w.n, when: g.at.slice(0, 10), game: g.id,
  season: g.season, line: `${g.w.n} ${g.w.r}, ${g.l.n} ${g.l.r} · ${g.ctx}`, tags: g.tags,
  tag: g.hill ? (g.hill === 'farm' ? 'Farm' : 'Hill') : 'PL' + g.pl, rare: g.score >= 20 ? 'gold' : 'base'
}));

const sets = [
  { id: 'champs', name: 'PL1 Champions', icon: '🏆', note: 'Every Pro League 1 title, Seasons ' + champs[0].s + '–' + champs.at(-1).s + '. From hogziller\'s Record Book.', cards: champCards },
  { id: 'owners', name: 'All-time Great Owners', icon: '👑', note: 'Top 10 of the Record Book\'s big boards. Numbered /99; signed autos /25.', cards: greatCards },
  { id: 'lore', name: 'SmallBall Lore', icon: '📜', note: 'Moments from SmallBall history, 1999 to now.', cards: lore },
  { id: 'classics', name: 'Classic Games', icon: '🎞', note: 'The wildest Hold the Hill and PL1–3 games: walk-offs, extra innings, big comebacks, lead changes. Picked from the line score, facts only.', cards: classicCards },
  { id: 'highlights', name: 'Season Highlights', icon: '⚾', note: 'No-hitters and perfect games since the lights came back on. Each one is printed the day it happens.', cards: hl },
];
const file = new URL('../docs/cards/sets.json', import.meta.url);
const body = sets.map(s => ({ ...s, count: s.cards.length }));
let old = null; try { old = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
// Only touch the file (and its date) when a card changed, so the robot doesn't commit every run.
if (old && JSON.stringify(old.sets) === JSON.stringify(body)) console.log('No card changes.');
else fs.writeFileSync(file, JSON.stringify({ v: 1, updated_at: new Date().toISOString(), sets: body }));
console.log(sets.map(s => `${s.icon} ${s.name}: ${s.cards.length}`).join('\n'));
