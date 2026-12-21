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
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
