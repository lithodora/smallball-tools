// 🏆 Local test of the bot's /fantasy route (discord-bot/worker.js fantasyRoute) with a fake KV, a fake Tournament
// Central sign-in and the repo's own docs/fantasy files. Run from the repo root: node tools/fantasy-route-test.mjs
import fs from "fs";
const real = globalThis.fetch;
globalThis.fetch = async (u, o) => {
  u = String(u);
  if (u === "https://tc.test/") return new Response(JSON.stringify(JSON.parse(o.body).k === "good" ? { ok: true, email: "fan@example.com" } : { ok: false, error: "Sign in again: your link ran out." }));
  const m = u.match(/docs\/(fantasy\/[^?]+)/) || u.match(/smallball-tools\/(fantasy\/[^?]+)/);
  if (m) return new Response(fs.readFileSync("docs/" + m[1]));
  return real(u, o);
};
const { default: W } = await import("../discord-bot/worker.js");
const store = {}, KV = { get: async (k) => store[k] ?? null, put: async (k, v) => { store[k] = v; } };
const env = { CLANS: KV, TOURNEY_URL: "https://tc.test/", SHARED_SECRET: "s" };
const go = async (method, body) => (await W.fetch(new Request("https://bot.test/fantasy", method === "GET" ? {} : { method, body: JSON.stringify(body), headers: { "content-type": "application/json" } }), env, { waitUntil() {} })).json();
const B = JSON.parse(fs.readFileSync("docs/fantasy/" + JSON.parse(fs.readFileSync("docs/fantasy/index.json")).current + "/board.json"));
const best = B.best.men;   // a legal roster the robot built
let fails = 0; const ok = (c, what) => { console.log((c ? "✅ " : "❌ ") + what); if (!c) fails++; };
ok(!(await go("POST", { do: "me", email: "fan@example.com", k: "bad" })).ok, "bad sign-in refused");
ok((await go("POST", { do: "me", email: "fan@example.com", k: "good" })).roster === null, "no roster yet");
ok(/name/.test((await go("POST", { do: "save", email: "x", k: "good", name: "", men: best })).error), "team name needed");
ok(/Fill all/.test((await go("POST", { do: "save", email: "x", k: "good", name: "Mice", men: best.slice(0, 8) })).error), "all slots needed");
const swapped = best.map((x) => x.slice()); const t = swapped[0][1]; swapped[0][1] = swapped[1][1]; swapped[1][1] = t;
const wrong = await go("POST", { do: "save", email: "x", k: "good", name: "Mice", men: swapped });
ok(!wrong.ok, "man in the wrong level slot refused (" + wrong.error + ")");
const s1 = await go("POST", { do: "save", email: "x", k: "good", name: "Moneyball Mice", men: best });
ok(s1.ok && s1.roster.men.length === 9, "legal roster saved ($" + s1.spent + ")");
ok(s1.roster && s1.roster.men.every((x) => x[2] > new Date().toISOString().slice(0, 10) || x[2].length === 10), "every man starts on a day");
const pub = await go("GET");
ok(pub.rosters.length === 1 && !JSON.stringify(pub).includes("example.com"), "public list has the team and no email");
const s2 = await go("POST", { do: "save", email: "x", k: "good", name: "Moneyball Mice", men: best });
ok(s2.ok && s2.roster.swaps === 0, "saving the same roster again costs no swaps");
// a man swapped out keeps his points: back-date the roster, swap slot 0 for a same-level, same-role man no dearer
{ const key = Object.keys(store).find((k) => /^fantasy:\d+$/.test(k)), all = JSON.parse(store[key]); Object.values(all)[0].men.forEach((x) => { x[2] = "2026-01-01"; }); store[key] = JSON.stringify(all);
  const I = (k) => B.cols.indexOf(k), CI = (k) => B.ccols.indexOf(k), byId = Object.fromEntries(B.men.map((m) => [m[I("id")], m]));
  const [si0, id0] = best[0], m0 = byId[id0], lg0 = B.clubs[m0[I("t")]][CI("lg")], used = new Set(best.map((x) => x[1])), clubsUsed = best.map((x) => byId[x[1]][I("t")]);
  const alt = B.men.find((m) => !used.has(m[I("id")]) && m[I("role")] === m0[I("role")] && m[I("$")] <= m0[I("$")] && B.clubs[m[I("t")]] && B.clubs[m[I("t")]][CI("lg")] === lg0 && B.clubs[m[I("t")]][CI("active")] && !clubsUsed.includes(m[I("t")]));
  if (alt) { const nx = best.map((x) => x.slice()); nx[0] = [si0, alt[I("id")]];
    const s3 = await go("POST", { do: "save", email: "x", k: "good", name: "Moneyball Mice", men: nx });
    ok(s3.ok && s3.roster.swapLog.length === 1 && s3.roster.swaps === 1 && s3.roster.past.length === 1 && s3.roster.past[0][1] === id0 && s3.roster.past[0][2] === "2026-01-01", "swapped-out man kept in past with his days" + (s3.ok ? "" : " (" + s3.error + ")"));
    // the week's swaps are used up: the next one is refused
    if (s3.ok) { const all2 = JSON.parse(store[key]), r = Object.values(all2)[0]; r.men.forEach((x) => { x[2] = "2026-01-01"; }); r.swapLog = [r.swapLog[0], r.swapLog[0]]; store[key] = JSON.stringify(all2);
      const s4 = await go("POST", { do: "save", email: "x", k: "good", name: "Moneyball Mice", men: best });
      ok(!s4.ok && /left this week/.test(s4.error || ""), "a 3rd swap in one week is refused (" + (s4.error || "saved!") + ")"); } }
  else ok(true, "(no same-level swap candidate on this board; past check skipped)"); }
// ⚾ MLB Daily Dugout (/fantasy/daily)
const dgo = async (method, body) => (await W.fetch(new Request("https://bot.test/fantasy/daily", method === "GET" ? {} : { method, body: JSON.stringify(body), headers: { "content-type": "application/json" } }), env, { waitUntil() {} })).json();
const DJ = JSON.parse(fs.readFileSync("docs/fantasy/daily.json")), RU = JSON.parse(fs.readFileSync("docs/fantasy/rules.json")).daily;
const day = DJ.pickDays[0], I = (k) => DJ.cols.indexOf(k), plays = DJ.days[day] || {};
if (!day) console.log("(no pick day in daily.json; Daily Dugout checks skipped)"); else {
  const avail = DJ.men.filter((m) => plays[m[I("t")]]), per = {}, lineup = [];
  for (const role of ["P", "H"]) for (const m of avail.filter((x) => x[I("role")] === role)) {
    const need = role === "P" ? RU.pitchers : RU.picks - RU.pitchers; if (lineup.filter((x) => x[I("role")] === role).length >= need) break;
    if ((per[m[I("t")]] || 0) >= RU.perClub) continue; per[m[I("t")]] = (per[m[I("t")]] || 0) + 1; lineup.push(m); }
  const ids = lineup.map((m) => m[0]);
  ok(/locked/.test((await dgo("POST", { do: "save", email: "x", k: "good", day: DJ.today, name: "Dugout Dogs", men: ids, cap: ids[0] })).error), "today's picks are locked");
  ok(/captain/.test((await dgo("POST", { do: "save", email: "x", k: "good", day, name: "Dugout Dogs", men: ids, cap: 1 })).error), "captain must be in the lineup");
  ok(/Pick/.test((await dgo("POST", { do: "save", email: "x", k: "good", day, name: "Dugout Dogs", men: ids.slice(1), cap: ids[1] })).error), "full lineup needed");
  const d1 = await dgo("POST", { do: "save", email: "x", k: "good", day, name: "Dugout Dogs", men: ids, cap: ids[0] });
  ok(d1.ok, "legal Daily Dugout lineup saved for " + day + (d1.ok ? "" : " (" + d1.error + ")"));
  const dl = await dgo("GET");
  ok((dl.days[day] || []).length === 1 && !JSON.stringify(dl).includes("example.com"), "public daily list has the lineup and no email");
  ok(((await dgo("POST", { do: "me", email: "x", k: "good" })).picks || {})[day], "my picks come back");
}
// ⬆⬇ More or Less
{ const lines = (DJ.props || {})[DJ.pickDays[0]];
  if (!lines) console.log("(no More or Less lines; checks skipped)"); else {
    const picks = Object.fromEntries(lines.map(([id], i) => [id, i % 2 ? "l" : "m"]));
    ok(/all/.test((await dgo("POST", { do: "mol", email: "x", k: "good", day: DJ.pickDays[0], name: "Dugout Dogs", picks: { [lines[0][0]]: "m" } })).error), "More or Less needs every line");
    ok(/locked/.test((await dgo("POST", { do: "mol", email: "x", k: "good", day: DJ.today, name: "Dugout Dogs", picks })).error), "today's More or Less is locked");
    const m1 = await dgo("POST", { do: "mol", email: "x", k: "good", day: DJ.pickDays[0], name: "Dugout Dogs", picks });
    ok(m1.ok, "More or Less calls saved" + (m1.ok ? "" : " (" + m1.error + ")"));
    const g = await dgo("GET"); ok((g.mol[DJ.pickDays[0]] || []).length === 1 && !JSON.stringify(g).includes("example.com"), "public More or Less list, no email");
    ok(((await dgo("POST", { do: "me", email: "x", k: "good" })).mol || {})[DJ.pickDays[0]], "my More or Less calls come back");
  } }
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
