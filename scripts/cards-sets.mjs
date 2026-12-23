// 🃏 SmallBall.club Collector Cards: builds the set checklists (docs/cards/sets.json) from data already in the
// repo. No SmallBall calls. Sets: PL1 Champions (hogziller's Record Book), All-time Great Owners (Record Book
// boards), SmallBall Lore (broadcast-kit/LORE.md timeline, written out below), Season Highlights (no-hitters and
// perfect games from docs/players/honors.json). Run: node scripts/cards-sets.mjs
import fs from 'node:fs';
import { cardName } from './card-names.mjs';
import { drama } from '../docs/realstats/stats.mjs';

const rd = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const raw = (src, start) => { const i = src.indexOf('`', src.indexOf(start)); return src.slice(i + 1, src.indexOf('`', i + 1)); };
// Owner names: SmallBall nick as is; a real full name ("Ann Lee (CE)") shows first name only (the Record Book files are already cut).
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

// Tags on the Great Owners (Slip OK'd the legend lists, Dec 22)
const GO_TAGS = { darkelf: ['PL Legend', 'Dynasty'], utvol1982: ['PL Legend', 'Dynasty'], duke: ['PL Legend', 'Dynasty'], gooser: ['PL Legend', 'Dynasty'], iso: ['PL Legend', 'Dynasty'], new_standard: ['PL Legend', 'Forum Legend'], commish: ['The Commish'] };
greatCards.forEach((g) => { const t = GO_TAGS[g.name.toLowerCase()]; if (t) { g.tags = t; g.tag = g.tag || t.join(' · '); } });

// 👑 Classic Legends (Slip, Dec 22: "Classic legends looks okay"): owners the Great Owners boards don't reach, from the
// Record Book's PL1 titles and forum boards. Draft: https://claude.ai/artifact/4apwLTi1cKdHK6iK6xVdME
const CLASSIC = [
  ['dr_love', ['PL Legend', 'Dynasty', 'Forum Legend'], '31 PL1 titles (Seasons 253–476) · #1 on all three forum boards'],
  ['hogziller', ['Community', 'Forum Legend'], 'Built the SmallBall Record Book these cards come from · #2 on every forum board'],
  ['Catch22', ['PL Legend'], '16 PL1 titles with The Regulators, England and London Astros (Seasons 83–132)'],
  ['PvT Clan', ['PL Legend'], '16 PL1 titles with the H.M.S. ships (Seasons 115–179)'],
  ['trywheel', ['PL Legend', 'Dynasty'], '15 PL1 titles (Seasons 389–426)'],
  ['Sphere of Influence', ['PL Legend', 'Dynasty'], '10 PL1 titles (Seasons 242–350)'],
  ['DASTECH', ['PL Legend'], '10 PL1 titles with the DAS clubs (Seasons 87–217)'],
  ['MarketWizard', ['PL Legend'], '10 PL1 titles with The Chicago Mob (Seasons 94–216)'],
  ['Highlander', ['PL Legend', 'Dynasty'], 'Retry won 6 PL1 titles in a row (Seasons 52–57)'],
  ['Ryes_Crew', ['PL Legend', 'Dynasty'], 'Four straight PL1 titles (Seasons 20–23): "impossible to match"'],
  ['willybang', ['PL Legend'], '9 PL1 titles (Seasons 110–224)'],
  ['Smith', ['PL Legend'], '8 PL1 titles with the XsT clubs (Seasons 106–321)'],
  ['SpeeD', ['PL Legend', 'Dynasty'], '8 PL1 titles (Seasons 341–422)'],
  ['2cool', ['PL Legend'], '5 PL1 titles with Mayberry Bijou Sluggers · a 2,800-point season, one of the best ever'],
  ['Rowddogg', ['PL Legend'], '5 PL1 titles with the Minnesota Twins (Seasons 27–40)'],
  ['Country', ['PL Legend'], '5 PL1 titles with The Country Bumpkins and Chaos (Seasons 26–44)'],
  ['Xtreme', ['PL Legend'], '5 PL1 titles with the PvT clubs (Seasons 73–128)'],
  ['kid-tony17271', ['PL Legend'], '5 PL1 titles (Seasons 164–188)'],
  ['lostpatriot', ['PL Legend'], '5 PL1 titles (Seasons 338–432)'],
  ['THE GAME', ['Forum Legend'], '#3 on Last User to Post (3,448 posts)'],
  ['Pizzarony', ['Forum Legend'], '#3 on Word Association (308 posts)'],
].map(([n, tags, line], i) => ({ no: 'CL-' + String(i + 1).padStart(2, '0'), name: n, clubName: 'Classic legend', line, tags, tag: tags.slice(0, 2).join(' · '), rare: 'gold' }));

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
  // 🚶 Moment card (Benton, Dec 22: "a moment card for all the walks"; his rioting-fans picture, signs re-lettered);
  // numbers from docs/realstats/watch.json, Season 485
  ['Season 485', 'The Walk Season', '122,876 walks in 1,414 games at Centennial Field, Dec 5–19: 86.9 a game, when every other park had 4.8. One game had 313.'],
  // 💬 Benton, Dec 22: "Throw in a OSBC SmallBall lore card. THE official SmallBall chat" (dates from broadcast-kit/LORE.md)
  ['Dec 31, 2003', 'OSBC', 'THE Official SmallBall Chat opens on New Year\'s Eve and runs until Oct 18, 2006. Some owners visited. Some owners lived there.'],
].map(([when, name, line], i) => ({ no: 'LR-' + String(i + 1).padStart(2, '0'), name, when, line, tag: i === 14 ? 'Moment' : undefined, img: i === 14 ? '/cards/img/walk-season.jpg' : undefined, rare: i === 12 || i === 14 ? 'gold' : 'base' }));

// ⚾ Season Highlights: every no-hitter and perfect game since Season 484 came back.
let hl = [];
try {
  const h = JSON.parse(rd('docs/players/honors.json'));
  // Only the big ones (Benton, Dec 22: "trim that list"): no-hitters in Pro League games or good matches, no exhibitions
  hl = (h.nh || []).filter((g) => g.kind === 'pro' || (g.good && g.kind !== 'exhibition')).sort((a, b) => a.at < b.at ? -1 : 1).map((g, i) => ({
    no: 'HL-' + String(i + 1).padStart(3, '0'), name: cardName(g.pn || ''), raw: g.pn || '', club: g.t, clubName: g.tn,
    when: g.at.slice(0, 10), game: g.id, line: `${g.perfect ? 'Perfect game' : 'No-hitter'} vs ${g.on} · ${g.k} K` + (g.kind === 'pro' ? ` · PL${g.lg}` : ''),
    rare: g.perfect ? 'gold' : 'base', tag: g.perfect ? 'Perfect' : 'No-hitter'
  }));
} catch (e) { console.log('No honors.json:', e.message); }

// 🎞 Classic Games: the best Hill and PL1–3 games by Drama score (scripts/classic-games.mjs: drama() + the Hill/PL stage
// bonus, the same score the Hill and Real Stats show). 20+ (💀) makes the set, 25+ is gold; each card shows its score.
const CLASSIC_MIN = 20;   // was 15; raised Dec 22 (Benton: "trim that list") so only the most dramatic games make it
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
  tag: g.hill ? (g.hill === 'farm' ? 'Farm' : 'Hill') : 'PL' + g.pl, rare: g.score >= 25 ? 'gold' : 'base',
  drama: g.score   // 🎭 the game's Drama score (Hill + Real Stats scale, with the stage bonus): shown on the card (Benton, Dec 22)
}));

// 🚶 Centennial walk-fest box scores (Benton, Dec 22: "include a few from the Centennial walk season"), hand-picked from
// Season 485 at Centennial Field: the most walks ever, the most in a good match, and two one-run good matches.
const WALK_GAMES = [[18946, 'The Most Walks Ever'], [13063, 'Most Walks, Good Match'], [14447, 'Walk-fest Thriller'], [13671, 'Walk-fest Nail-biter']];
try {
  const want = new Map(WALK_GAMES), found = {};
  for (const f of fs.readdirSync(new URL('../docs/realstats/485/days/', import.meta.url)).sort()) for (const g of JSON.parse(rd('docs/realstats/485/days/' + f)).games || []) if (want.has(g.id)) found[g.id] = g;
  WALK_GAMES.forEach(([id, name], i) => { const g = found[id]; if (!g) return;
    const bb = [g.a, g.h].reduce((n, s) => n + s.b.reduce((m, x) => m + (+x[9] || 0), 0), 0), [w, l] = g.a.r > g.h.r ? [g.a, g.h] : [g.h, g.a];
    classicCards.push({ no: 'CG-W' + (i + 1), name, club: w.t, clubName: w.n, when: g.at.slice(0, 10), game: g.id, season: 485,
      line: `${w.n} ${w.r}, ${l.n} ${l.r} · ${bb} walks at Centennial Field${g.gm ? ' · good match' : ''}`, tags: [], tag: 'Walk Season', rare: i === 0 ? 'gold' : 'base', drama: (drama(g) || {}).pts || 0 }); });
} catch (e) { console.log('Walk-fest games:', e.message); }

// 🌟 Legends of Today (Slip, Dec 22: "include all active owners cause anyone playing right now is a legend!"): one card for
// every owner on the Active Owners list (docs/owners/owners.json = started a game this season), with tags they earned since
// the return. 🤝 Old School · New School (Slip: "have an old school new school duo card"): owners who were legends back then
// (Great Owners or PL1 titles in the Record Book) and are playing now get a second card with both eras on it.
const Jr = (f) => { try { return JSON.parse(rd(f)); } catch { return null; } };
const OW = (Jr('docs/owners/owners.json') || {}).owners || [];
const byClub = new Map(); OW.forEach((o) => (o.teams || []).forEach((t) => byClub.set(String(t.id), o.k)));
const earned = new Map(); const tagOf = (k, tag, fact) => { if (!k) return; const e = earned.get(k) || { tags: new Set(), facts: [] }; if (!e.tags.has(tag)) e.tags.add(tag); if (fact) e.facts.push(fact); earned.set(k, e); };
// Hill: reigns and defenses, by club
const hill = Jr('docs/hill/board.json') || {}, hc = {}; (hill.ladder || []).forEach((l) => { hc[l.name] = String(l.clubId); });
const reigns = {}; (hill.reigns || []).forEach((r) => { const k = byClub.get(hc[r.name]); if (!k) return; const x = reigns[k] = reigns[k] || { n: 0, d: 0 }; x.n++; x.d += r.defenses || 0; });
Object.entries(reigns).forEach(([k, x]) => tagOf(k, 'Hill King', `${x.n} Hill reign${x.n > 1 ? 's' : ''}` + (x.d ? `, ${x.d} defenses` : '')));
// SBTC champions
for (const d of fs.readdirSync(new URL('../docs/t/', import.meta.url)).filter((x) => x !== 'practice')) {
  const b = Jr(`docs/t/${d}/bracket.json`); if (!b || !b.champ) continue;
  const ids = b.champ.clubs ? b.champ.clubs.map((c) => c.id) : [b.champ.id];
  ids.forEach((id) => tagOf(byClub.get(String(id)), 'Tournament Champ', `won ${b.name}`));
}
// no-hitters since the return
const nh = {}; ((Jr('docs/players/honors.json') || {}).nh || []).forEach((g) => { const k = byClub.get(String(g.t)); if (k) { const x = nh[k] = nh[k] || { n: 0, p: 0 }; x.n++; if (g.perfect) x.p++; } });
Object.entries(nh).forEach(([k, x]) => tagOf(k, 'No-Hit Club', `${x.n} no-hitter${x.n > 1 ? 's' : ''}` + (x.p ? ` (${x.p} perfect)` : '')));
// PL1–3 top three right now (newest season snapshot)
const snaps = fs.readdirSync(new URL('../docs/seasons/', import.meta.url)).filter((x) => /^\d+$/.test(x)).sort((a, b) => a - b);
const st = snaps.length ? Jr(`docs/seasons/${snaps.at(-1)}/standings.json`) : null;
if (st) for (const L of ['1', '2', '3']) ((st[L] || {}).rows || []).slice(0, 3).forEach((r) => tagOf(byClub.get(String(r.team_id)), 'PL Contender', `#${r.rank} in PL${L} with ${clean(r.name)}`));
// Community: people who build things for everyone (Slip edits this list)
const COMMUNITY = { hogziller: 'built the SmallBall Record Book', darkelf: 'DarkElf Mode came from his asks', lithodora: 'builds SmallBall Radio', slip: 'runs SBTC, the Hill and SmallBall Tools', commish: 'brought SmallBall back' };
OW.forEach((o) => { const c = COMMUNITY[String(o.n).toLowerCase()]; if (c) tagOf(o.k, 'Community', c); });
// the old days: Great Owners + PL1 titles
// A Great Owner with a known club only matches an active owner who still has that club (Slip, Dec 22: "Unsure on bob").
const oldFacts = new Map(), oldClub = new Map(); greatCards.forEach((g) => { oldFacts.set(g.name.toLowerCase(), g.line); if (g.club) oldClub.set(g.name.toLowerCase(), String(g.club)); });
const titleN = {}; champs.forEach((c) => { if (c.o) titleN[c.o.toLowerCase()] = (titleN[c.o.toLowerCase()] || 0) + 1; });
Object.entries(titleN).forEach(([o, n]) => { if (!oldFacts.has(o) && n >= 2) oldFacts.set(o, `${n} PL1 titles`); });
const bestTeam = (o) => (o.teams || []).slice().sort((a, b) => (b.g || 0) - (a.g || 0))[0] || {};
const nowLine = (o, e, n = 2) => [`${(o.teams || []).length} club${(o.teams || []).length === 1 ? '' : 's'}`, `${o.sg} game${o.sg === 1 ? '' : 's'} this season`, ...(e ? e.facts.slice(0, n) : [])].join(' · ');
const ORDER = ['Community', 'PL Contender', 'Hill King', 'Tournament Champ', 'No-Hit Club'];
const todayCards = OW.slice().sort((a, b) => (earned.get(b.k)?.tags.size || 0) - (earned.get(a.k)?.tags.size || 0) || b.sg - a.sg || String(a.n).localeCompare(String(b.n)))
  .map((o, i) => { const e = earned.get(o.k), t = bestTeam(o), tags = [...(e ? ORDER.filter((x) => e.tags.has(x)) : []), o.ret ? 'Returner' : 'New Blood'];
    return { no: 'TD-' + String(i + 1).padStart(3, '0'), name: owner(o.n), club: t.id || null, clubName: clean(t.n || ''), line: nowLine(o, e), tags, tag: tags.slice(0, 2).join(' · '), rare: 'gold' }; });   // Slip: legend cards are gold, signed autos /25
const duoOk = (o, k) => oldFacts.has(k) && (!oldClub.has(k) || (o.teams || []).some((t) => String(t.id) === oldClub.get(k)));
const duoCards = OW.filter((o) => duoOk(o, String(o.n).toLowerCase()) || duoOk(o, owner(o.n).toLowerCase()))
  .map((o) => ({ o, then: oldFacts.get(String(o.n).toLowerCase()) || oldFacts.get(owner(o.n).toLowerCase()) }))
  .sort((a, b) => (earned.get(b.o.k)?.tags.size || 0) - (earned.get(a.o.k)?.tags.size || 0) || b.o.sg - a.o.sg)
  .map(({ o, then }, i) => { const e = earned.get(o.k), t = bestTeam(o);
    return { no: 'DU-' + String(i + 1).padStart(2, '0'), name: owner(o.n), club: t.id || null, clubName: clean(t.n || ''), then, now: nowLine(o, e), line: `Then: ${then.split(' · ').slice(0, 2).join(' · ')} · Now: ${nowLine(o, e, 1)}`, tags: ['Old School', 'New School', ...(e ? ORDER.filter((x) => e.tags.has(x)) : [])], tag: 'Old School · New School', rare: 'gold' }; });

// ⚽ Footy (Slip, Dec 22: "a few rare footy cards including footy coming back (and give it to Jwizz)"): from the Record Book's Footy boards.
const footyRows = (t) => rows(t).filter((r) => r.length > 1);
const d1 = footyRows('Most Division 1 titles'), fo = footyRows('Footy owner power, last 10 seasons');
// 🎙 SBSN Booth: the network's own made-up cast (Slip, Dec 22). Art = each one's signature move from their booth-cam sheet.
const BOOTH = [
  ['rex', 'Rex Calloway', 'SmallBall Tonight', 'Host of the nightly recap show. Every big night ends at his desk.'],
  ['hoss', 'Hoss Mulligan', 'SmallBall Tonight', 'Home runs or bust. The Stats Booth checks his hunches against the numbers.'],
  ['dez', 'Dez Whitlow', 'SmallBall Tonight', 'Old base stealer. "Ninety feet at a time."'],
  ['nico', 'Nico Barrientos', 'SmallBall Tonight', 'Old bullpen catcher, happiest man in any ballpark. "Nobody picked them."'],
  ['sam', 'Sam Pell', 'Stats Booth', 'The stats kid with the clipboard. "Sample size!"'],
  ['val', 'Val Vasquez', 'Stats Booth', 'Number one SmallBall stats podcast, according to her own spreadsheet.'],
  ['mack', 'Mack Ramsey', 'SmallBall Radio', 'Play-by-play.'],
  ['dewey', 'Dewey Seeds', 'SmallBall Radio', 'Colour analyst. Argues with Val.'],
  ['synthia', 'Synthia Small', 'SmallBall Radio', 'The original voice of SmallBall Radio, since 2002.'],
  ['tess', 'Tess Rivers', 'SmallBall Radio', 'Field reporter: quick hits from down on the field.'],
  ['chet', 'Chet Lambert', 'Radio guest', 'Quiz-show host who treats the broadcast as a quiz. Also hosts 🧠 Trivia.'],
  ['brock', 'Brock Callahan', 'Radio guest', 'Quarterback with more championship rings than fingers.'],
  ['gary', 'Gary Plainfield', 'Radio guest', 'The analyst\'s analyst. States the obvious with complete authority.'],
  ['dottie', 'Dottie Mae Pruitt', 'Radio guest', 'Retired barnstorming catcher. Three thousand innings, never left a cup of coffee unfinished.'],
  ['ann', 'The SBSN Announcer', 'SBSN', 'The network voice: openers, station IDs, ad reads.'],
  ['penny', 'Penny Ante', 'Dinger Desk', 'Reads the lines. Doesn\'t bet; she audits.'],
  ['bigdog', 'Big Dog Dugan', 'Dinger Desk', 'Runs the Hawt dog stand. Always wrong about the first inning.'],
  ['rusty', 'Rusty Brickhouse', 'The Hot Corner', 'Takes hotter than the hot dogs.'],
  ['sadie', 'Sadie Sloane', 'The Hot Corner', 'The woman with the spreadsheets.'],
  ['earl', 'Big Earl Bunting', 'The Hot Corner', 'Fifty years of grit.'],
  ['whitney', 'Whitney Fairway', 'Sunday Scramble', 'Host of the Sunday golf show.'],
  ['divot', 'Angus "Divot" McBride', 'Sunday Scramble', 'Course reporter, down in the grass.'],
].map(([k, name, when, line], i) => ({ no: 'SB-' + String(i + 1).padStart(2, '0'), name, when, line, img: '/cards/img/booth/' + k + '.jpg', rare: i < 9 ? 'gold' : 'base' }));
const footyCards = [
  { no: 'FT-01', name: 'Footy Is Coming Back', clubName: 'Starring Jwizz', owner: 'Jwizz', line: 'SmallBall Footy is on its way back, and Jwizz has the ball.', tag: 'Coming back', rare: 'gold' },
  ...d1.slice(0, 3).map(([r, id, n, t], i) => ({ no: 'FT-0' + (i + 2), name: clean(n), club: null, clubName: 'Footy club #' + id, line: `${t} Division 1 titles · #${r} all time`, tag: i ? 'Footy' : 'Footy GOAT', rare: 'gold' })),
  ...fo.slice(0, 2).map(([r, o, , , , tot], i) => ({ no: 'FT-0' + (i + 5), name: owner(o), clubName: 'Footy owner', line: `#${r} Footy owner power, last 10 seasons (${Number(tot).toLocaleString('en-US')} points)`, tag: 'Footy', rare: 'gold' })),
];
const sets = [
  { id: 'champs', name: 'PL1 Champions', icon: '🏆', note: 'Every Pro League 1 title, Seasons ' + champs[0].s + '–' + champs.at(-1).s + '. From hogziller\'s Record Book.', cards: champCards },
  { id: 'owners', name: 'All-time Great Owners', icon: '👑', note: 'Top 10 of the Record Book\'s big boards. Numbered /99; signed autos /25.', cards: greatCards },
  { id: 'lore', name: 'SmallBall Lore', icon: '📜', note: 'Moments from SmallBall history, 1999 to now.', cards: lore },
  { id: 'classics', name: 'Classic Games', icon: '🎞', note: 'The wildest Hold the Hill and PL1–3 games by Drama score, the same score the Hill and Real Stats show: 20+ makes the set, 25+ is gold. Most drama first.', cards: classicCards },
  { id: 'classic', name: 'Classic Legends', icon: '🎖', note: 'More legends from the old days (Seasons 13–483): PL1 title kings and forum legends, from hogziller\'s Record Book. Gold, with signed autos /25.', cards: CLASSIC },
  { id: 'today', name: 'Legends of Today', icon: '🌟', note: 'Anyone playing right now is a legend: one card for every owner who started a game this season (the Active Owners list), with what they\'ve earned since the lights came back on. New owners get a card the day they show up. Gold, with signed autos /25.', cards: todayCards },
  { id: 'duo', name: 'Old School · New School', icon: '🤝', note: 'Legends from back in the day who are playing again: then and now on one card. Gold, with signed autos /25.', cards: duoCards },
  { id: 'booth', name: 'SBSN Booth', icon: '🎙', note: 'The made-up cast of SBSN: SmallBall Tonight, the Stats Booth, SmallBall Radio, the Dinger Desk, The Hot Corner and Sunday Scramble. Gold for the Tonight crew, the Stats Booth and the SmallBall Radio booth (Mack, Dewey, Synthia).', cards: BOOTH },
  // Footy and Season Highlights taken off the checklist (Benton, Dec 22: "Take off season highlights and footy").
];
// Names owners go by now (Slip's calls). Record Book spellings stay in the source data.
const SHOW_AS = { New_Standard: 'N*S' };
for (const st of sets) for (const c of st.cards) for (const k of ['name', 'owner', 'then', 'now']) if (SHOW_AS[c[k]]) c[k] = SHOW_AS[c[k]];
const file = new URL('../docs/cards/sets.json', import.meta.url);
const body = sets.map(s => ({ ...s, count: s.cards.length }));
let old = null; try { old = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
// Only touch the file (and its date) when a card changed, so the robot doesn't commit every run.
if (old && JSON.stringify(old.sets) === JSON.stringify(body)) console.log('No card changes.');
else fs.writeFileSync(file, JSON.stringify({ v: 1, updated_at: new Date().toISOString(), sets: body }));
console.log(sets.map(s => `${s.icon} ${s.name}: ${s.cards.length}`).join('\n'));
