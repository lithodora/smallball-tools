// 👥 Old SmallBall accounts, for the Active Owners page (scripts/owners.mjs).
// Once a week this reads every club in SmallBall's Team Explorer (about 1,200 pages, ~12 minutes) and keeps,
// for each owner name used by an account made before the relaunch, how many old accounts used it.
// owners.mjs uses it to tell a brand-new owner from an old-timer who came back on a new account.
// Writes .owners-old.json (kept in the Actions cache, never committed: it only holds public SmallBall names).
// Read-only on SmallBall; needs SB_COOKIE.
import fs from "fs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const OUT = arg("out", ".owners-old.json");
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(p) {
  let last = "";
  for (let tries = 0; tries < 4; tries++) {
    try {
      const r = await fetch(BASE + p, { headers: Object.assign({ Accept: "application/json", "User-Agent": "SmallBall-Tools owners directory (github.com/slipnsliders/smallball-tools)" }, COOKIE ? { Cookie: COOKIE } : {}) });
      if (r.ok) return r.json();
      if (r.status === 401 || r.status === 403) throw Object.assign(new Error("SmallBall said " + r.status + " (log-in cookie expired?)"), { stop: true });
      last = "HTTP " + r.status;
    } catch (e) { if (e.stop) throw e; last = e.message; }
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p + " (" + last + ")");
}

const norm = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/[\s_.\-]+/g, "").trim();

async function main() {
  const size = 200, seen = new Set();
  const owners = {};   // owner_id -> { n: normalized nick, old: true if it has a club from before the relaunch }
  let lastOld = 0, rows = 0;
  for (let page = 0; page < 3000; page++) {
    const d = await getJSON(`/explorer/teams?sort=id&dir=asc&page=${page}&size=${size}&set=all&status=all`);
    const list = Array.isArray(d) ? d : (d.rows || d.teams || d.items || []);
    let fresh = 0;
    for (const r of list) {
      if (!r || r.team_id == null || seen.has(r.team_id)) continue;
      seen.add(r.team_id); fresh++; rows++;
      const legacy = String(r.origin || "").startsWith("legacy");
      // The old game gave each new account a first club with the account's own number, so the newest old club
      // marks the last account made before the relaunch.
      if (legacy && +r.team_id > lastOld && +r.team_id < 5e6) lastOld = +r.team_id;
      if (r.owner_id == null) continue;
      const o = owners[r.owner_id] = owners[r.owner_id] || { n: norm(r.owner_nick), old: false };
      if (!o.n && r.owner_nick) o.n = norm(r.owner_nick);
      if (legacy) o.old = true;
    }
    if (!list.length || !fresh || list.length < size) break;
    await sleep(40);
  }
  const nicks = {};
  for (const [id, o] of Object.entries(owners)) {
    if (!o.n || +id > lastOld) continue;
    const e = nicks[o.n] = nicks[o.n] || [0, []];
    e[0]++; if (e[1].length < 3) e[1].push(+id);
  }
  fs.writeFileSync(OUT, JSON.stringify({ v: 1, at: new Date().toISOString(), lastOld, clubs: rows, nicks }));
  console.log(`Old accounts: ${rows} clubs read, ${Object.keys(owners).length} owners, ${Object.keys(nicks).length} old owner names, last old account ~${lastOld}`);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
