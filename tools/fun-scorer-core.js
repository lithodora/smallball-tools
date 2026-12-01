// 🏆 Fun modes leaderboard scorer, browser side. Runs on a play.smallball.com page (signed in) next to the
// Club Kit's range.js, which provides the scoring rules as window.sbxFunModes.
// SmallBall games replay the same way every time (seeded), so a finished game can be replayed in a hidden
// frame and fast-forwarded to the end (the player's own inning jump): every ball's flight is computed on the
// way, and the final score is checked against the official result before anything is kept.
// Used by tools/fun-scorer.mjs (GitHub Actions) and can be pasted into a signed-in tab by hand.
(() => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const game = (id) => fetch("/games/" + id, { headers: { Accept: "application/json" } })
    .then((r) => (r.status === 200 ? r.json() : { _status: r.status })).catch(() => ({ _status: 0 }));

  function side(team) {
    return { id: team.id, name: team.name, pts: 0, inPlay: 0, scored: 0, bulls: 0, hr: 0, best: null, legs: 0, left: 301, busts: 0 };
  }

  function summarize(F, parkId, hits, j) {
    const S = [side({ id: j.away_team_id, name: j.away_name }), side({ id: j.home_team_id, name: j.home_name })];
    const darts = !!F.DARTS[parkId];
    for (const [s, res] of hits) {
      if (!res) continue;
      const t = S[s];
      t.inPlay++;
      if (res.pts > 0) t.scored++;
      t.pts += res.pts;
      if (/^bull/i.test(res.label)) t.bulls++;
      if (res.label === "Home run") t.hr++;
      if (!t.best || res.pts > t.best.pts) t.best = { pts: res.pts, label: res.label };
      if (darts && res.pts > 0) {
        if (res.pts > t.left) t.busts++;
        else if (res.pts === t.left) { t.legs++; t.left = 301; }
        else t.left -= res.pts;
      }
    }
    if (!darts) for (const t of S) { delete t.legs; delete t.left; delete t.busts; }
    return S;
  }

  // Replay one finished game in a hidden frame and score both sides. Returns null if it isn't a fun-mode park.
  async function scoreGame(id, j) {
    const F = window.sbxFunModes;
    if (!F) throw new Error("range.js (window.sbxFunModes) is not loaded on this page");
    j = j || await game(id);
    if (!j || j._status || j.status !== "final") return { id, skip: "not final" };
    if (!F.MODES[j.park_id]) return null;
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0";
    f.src = "/training?watch=" + id;
    document.body.appendChild(f);
    try {
      let w = null, sb = null;
      for (let i = 0; i < 200; i++) {
        await sleep(100);
        w = f.contentWindow; sb = w && w.smallball;
        if (sb && sb.park && sb.park.id === j.park_id && String(sb.seed) === String(j.seed) && w.document.getElementById("rv-inn")) break;
        sb = null;
      }
      if (!sb) return { id, error: "player did not load" };
      const hits = [];
      let h = sb.hit;
      Object.defineProperty(sb, "hit", {
        configurable: true, get: () => h,
        set: (v) => { h = v; if (v && v.path && v.path.points) hits.push([sb.top ? 0 : 1, F.score(v, j.park_id)]); },
      });
      const b = w.document.createElement("button");
      b.dataset.inn = "99"; b.style.display = "none";
      w.document.getElementById("rv-inn").appendChild(b);
      b.click(); // fast-forward to the end of the game
      for (let i = 0; i < 50 && sb.phase !== "result"; i++) await sleep(100);
      const sc = sb.score || [];
      if (sb.phase !== "result" || sc[0] !== j.away_runs || sc[1] !== j.home_runs)
        return { id, error: `replay ended ${sc.join("-")} (${sb.phase}), official ${j.away_runs}-${j.home_runs}` };
      return {
        id, park: j.park_id, season: j.season_id, kind: j.kind, league: j.league_id,
        at: j.finished_at || j.started_at, runs: [j.away_runs, j.home_runs],
        sides: summarize(F, j.park_id, hits, j),
      };
    } finally { f.remove(); }
  }

  // Walk game numbers upward from `from`. Stops after `gap` numbers in a row that don't exist yet.
  // Returns { results, next } where `next` is the first number that still needs looking at later
  // (the first game that isn't final yet, or the first missing number).
  async function run(from, opts = {}) {
    const max = opts.max || 400, gap = opts.gap || 25, par = opts.par || 6, log = opts.log || (() => {});
    const results = [];
    let id = from, misses = 0, looked = 0, pending = null, lastSeen = from - 1;
    const hold = (gid) => { if (pending == null || gid < pending) pending = gid; };
    const recent = (j) => Date.now() - Date.parse(j.requested_at || j.started_at || 0) < 2 * 864e5;
    while (looked < max && misses < gap) {
      const ids = Array.from({ length: par }, (_, i) => id + i);
      const js = await Promise.all(ids.map(game));
      for (let i = 0; i < ids.length; i++) {
        const gid = ids[i], j = js[i];
        looked++;
        if (j._status === 404) { misses++; continue; }
        if (j._status) { hold(gid); log(gid + ": HTTP " + j._status); continue; }
        misses = 0; lastSeen = Math.max(lastSeen, gid);
        if (j.status !== "final") { if (recent(j)) hold(gid); continue; } // still being played: come back later
        if (!window.sbxFunModes.MODES[j.park_id]) continue;
        if (j.kind !== "exhibition") continue; // Fun modes are for exhibition games only
        const r = await scoreGame(gid, j);
        if (r && r.error) hold(gid);
        if (r) { results.push(r); log(gid + ": " + (r.error || r.skip || r.sides.map((s) => s.name + " " + (s.left != null ? s.left + "/" + s.legs + "L" : s.pts)).join(" vs "))); }
      }
      id += par;
    }
    const next = Math.min(pending == null ? Infinity : pending, misses >= gap ? lastSeen + 1 : id);
    return { results, next };
  }

  window.sbxFunScorer = { scoreGame, run, game };
})();
