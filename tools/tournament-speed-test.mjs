// Plays a pretend Slow Pitch match (and a Quick Draw one) on a pretend clock through the real tournament script and
// checks how soon games are found and scored. No network, no Sheet.  node tools/tournament-speed-test.mjs [file.gs]
import fs from 'node:fs'; import vm from 'node:vm';
const file = process.argv[2] || 'tournament-script/SmallBallTournament.gs', src = fs.readFileSync(file, 'utf8');
const MIN = 60000, T0 = Date.UTC(2026, 11, 22, 15, 0, 0);
let failed = 0; const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) failed++; };

function run({ pace = 'slowpitch', games, minutes, deadline, ghFail = () => 0 }) {
  let now = T0; const props = {}, posts = [], saves = [], fetches = { all: 0, club: 0 }; let state;
  class FakeDate extends Date { constructor(...a) { a.length ? super(...a) : super(now); } static now() { return now; } }
  const rows = () => games.filter((g) => g.at <= now).map((g) => { const out = now >= g.at + g.airs;
    return { game_id: g.id, finished_at: new Date(g.at).toISOString(), kind: g.kind || 'big', away_team_id: g.away, home_team_id: g.home, away_runs: out ? g.ra : null, home_runs: out ? g.rb : null, live: out ? undefined : true }; }).reverse();
  const resp = (code, body) => ({ getResponseCode: () => code, getContentText: () => JSON.stringify(body) });
  const ctx = { console, Date: FakeDate, Math, JSON, Utilities: { sleep: (ms) => { now += ms; }, computeDigest: (a, b) => [...String(b)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7), base64Encode: (x) => String(x), DigestAlgorithm: {}, Charset: {}, formatDate: (d) => new Date(d).toISOString() },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k in props ? props[k] : null), setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock() { }, releaseLock() { } }) }, CacheService: { getScriptCache: () => ({ get: () => null, put() { } }) }, Session: {}, ScriptApp: {}, SpreadsheetApp: {}, FormApp: {}, Logger: console,
    UrlFetchApp: { fetch: (u, o) => {
      if (/games\/all$/.test(u)) { fetches.all++; return resp(200, { rows: rows() }); }
      if (/games\/all\?club=/.test(u)) { fetches.club++; const c = Number(u.split('=')[1]); return resp(200, { rows: rows().filter((g) => g.away_team_id === c || g.home_team_id === c) }); }
      if (/api\.github/.test(u)) { if ((o.method || 'get') === 'get') return resp(200, { sha: 'x' }); const n = ghFail(now); if (n) return resp(n, {}); saves.push(now); return resp(200, {}); }
      return resp(404, {}); } } };
  vm.createContext(ctx);
  vm.runInContext(src + `
    ;cfg_ = () => ({ TOURNEY_NAME: 'Test', PACE: ${JSON.stringify(pace)}, FORMAT: 'single', START: 'S', ALLOWED_KINDS: 'big', POST_DELAY_MINUTES: '25', TIE_RULE: 'replay', NO_SHOW: 'higher seed', BET_LINES: 'no', GITHUB_PATH: 'docs/t/test/bracket.json', MAX_STARS: '10', MIN_STARS: '7', MIN_CLUBS: '8' });
    when_ = () => ${T0 - MIN}; stateGet_ = () => STATE.get(); stateSet_ = (T) => STATE.set(T); log_ = (a, b, c) => LOG(b, c); flushLog_ = () => {}; flushRetries_ = () => {}; nameSync_ = () => 0; setCfg_ = () => {}; autoHealth_ = () => {}; tAlerts_ = () => {}; updateIndex_ = () => true; linksLine_ = () => ''; scr2Once_ = () => {}; crown_ = (T) => { T.done = Date.now(); };
    entrantMap_ = () => ({ 1: { Club: 'Aces', ClubID: 1, Name: 'Ann' }, 2: { Club: 'Bats', ClubID: 2, Name: 'Bob' } }); post_ = (t) => POST(t);
    snapshot_ = ((full) => (T) => SNAP(T || stateGet_()))(snapshot_);`, Object.assign(ctx, { LOG: () => { }, POST: (t) => posts.push({ t: now, text: t }), STATE: { get: () => state && JSON.parse(JSON.stringify(state)), set: (T) => { state = JSON.parse(JSON.stringify(T)); } }, SNAP: () => { } }));
  // The save itself runs through the script's own code: snapshot_'s save block, then ghPush_ → ghPut_.
  const block = /\/\/ v4\.39: marked unsaved[^\n]*\n([\s\S]*?)\n  try \{ updateIndex_/.exec(src);
  vm.runInContext(`pageHtml_ = () => 'p'; saveBlock_ = function (snap) { ${block ? block[1] : 'ghPush_(snap);'} }; SNAP = (T) => { const aired = (x) => !!(x && x.ra != null && x.airs <= Date.now()); saveBlock_({ name: 'T', m: T.matches.map((m) => [m.winner || 0, m.pend, m.legs && ['A', 'B'].map((k) => [m.legs[k] && m.legs[k].gid, aired(m.legs[k])])]) }); };`, ctx);
  const m = { id: 'M1', bracket: 'W', round: 1, slot: 0, label: 'Final', a: { club: 1 }, b: { club: 2 }, openAt: T0, deadline: pace === 'slowpitch' ? T0 + (deadline || 1440) * MIN : 0 }; if (pace === 'slowpitch') m.legs = {};
  state = { fmt: 'single', seeds: [{ club: 1, seed: 1 }, { club: 2, seed: 2 }], matches: [m], final: 'M1', wave: 1, noClock: true };
  Object.assign(props, { GITHUB_TOKEN: 'x', PAGE_VER_DONE: vm.runInContext('PAGE_DATA_VER_', ctx), HEALTH_RAN: 'x' });
  [...src.matchAll(/pr\.getProperty\('([A-Z0-9_]+_V\d+)'\)/g)].forEach((x) => { props[x[1]] = '1'; });
  let ticks = 0;
  for (let i = 0; i <= minutes; i++) { now = T0 + i * MIN + 7000; vm.runInContext('CFG_CACHE = null; typeof PEEK_ROWS_ !== "undefined" && (PEEK_ROWS_ = null);', ctx); const f = fetches.club; vm.runInContext('tickOne_()', ctx); if (fetches.club > f) ticks++; }
  const when = (re) => { const p = posts.find((x) => re.test(x.text)); return p ? +((p.t - T0) / MIN).toFixed(1) : null; };
  return { posts, saves: saves.map((x) => +((x - T0) / MIN).toFixed(1)), when, ticks, fetches, state, props };
}
const G = (id, at, away, home, ra, rb, airs) => ({ id, at: T0 + at * MIN, away, home, ra, rb, airs: airs * MIN });

{ const x = run({ games: [G(11, 31, 1, 2, 4, 2, 18), G(12, 93, 2, 1, 1, 3, 29)], minutes: 150 });
  const f1 = x.when(/Aces[\s\S]*(started|played) its game|Ann[\s\S]*(started|played) its game/), s1 = x.when(/game 1\*\*/), s2 = x.when(/game 2\*\*/);
  console.log(`Slow Pitch: game started 31, found ${f1}, over 49, scored ${s1} · second started 93, over 122 (long game), scored ${s2} · full checks ${x.ticks}`);
  ok(f1 - 31 <= 2, 'found within 2 minutes of the start'); ok(s1 - 49 <= 2, 'scored within 2 minutes of the end'); ok(s1 >= 49 && s2 >= 122, 'no score before the game has aired'); ok(s2 - 122 <= 2, 'a long game scores within 2 minutes of its end');
  ok(x.state.matches[0].winner === 1 && x.posts.filter((p) => /game [12]\*\*/.test(p.text)).length === 2, 'right winner, each score posted once'); }
{ const x = run({ games: [G(11, 31, 1, 2, 4, 2, 18), G(12, 50, 2, 1, 5, 0, 20)], minutes: 90, deadline: 55 });
  ok(x.state.matches[0].winner === 2 && !x.state.matches[0].how, 'a game started 5 minutes before the deadline counts (no forfeit)'); }
{ const x = run({ pace: 'quickdraw', games: [G(21, 10, 2, 1, 3, 3, 17), G(22, 40, 1, 2, 2, 6, 19)], minutes: 75 });
  const s = x.when(/✅|moves on|beat|def/i); console.log('Quick Draw posts at', x.posts.map((p) => ((p.t - T0) / MIN).toFixed(1)).join(', '));
  ok(x.state.matches[0].winner === 2, 'a tie is replayed and the right club wins'); ok((x.posts[0].t - T0) / MIN - 10 <= 2, 'Quick Draw game found within 2 minutes'); }
{ const x = run({ games: [G(11, 31, 1, 2, 4, 2, 18)], minutes: 70, ghFail: (t) => { const m = (t - T0) / MIN; return m >= 49 && m < 53 ? 409 : 0; } });
  console.log('Bracket saves at', x.saves.join(', ')); ok(x.saves.some((t) => t >= 53 && t <= 57), 'a bracket save GitHub turned away goes through a few minutes later'); ok(!x.props.GH_DIRTY, 'and is then marked saved'); }
process.exit(failed ? 1 : 0);
