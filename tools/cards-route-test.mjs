// 🃏 Local test of the bot's /cards route (discord-bot/worker.js cardsRoute) with a fake KV, a fake SB Alerts sign-in
// (clubs 33472) and the repo's own docs/cards/packs files. Run from the repo root: node tools/cards-route-test.mjs
import fs from "fs";
const real = globalThis.fetch;
globalThis.fetch = async (u, o) => {
  u = String(u);
  if (u === "https://tc.test/") return new Response(JSON.stringify(JSON.parse(o.body).k === "good" ? { ok: true, email: "fan@example.com", clubs: ["33472"] } : { ok: false, error: "Sign in again: your link ran out." }));
  const m = u.match(/docs\/(cards\/[^?]+)/) || u.match(/smallball-tools\/(cards\/[^?]+)/);
  if (m) { try { return new Response(fs.readFileSync("docs/" + m[1])); } catch { return new Response("", { status: 404 }); } }
  return real(u, o);
};
const { default: W } = await import("../discord-bot/worker.js");
const store = {}, KV = { get: async (k) => store[k] ?? null, put: async (k, v) => { store[k] = v; } };
const env = { CLANS: KV, TOURNEY_URL: "https://tc.test/", SHARED_SECRET: "s" };
const go = async (body, q) => (await W.fetch(new Request("https://bot.test/cards" + (q || ""), body ? { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } } : {}), env, { waitUntil() {} })).json();
let fails = 0; const ok = (c, what) => { console.log((c ? "✅ " : "❌ ") + what); if (!c) fails++; };
const idx = JSON.parse(fs.readFileSync("docs/cards/packs/486/index.json")), other = idx.c.find((c) => String(c[0]) !== "33472")[0];
const holo = JSON.parse(fs.readFileSync("docs/cards/packs/486/33472.json")).men.find((m) => m.holo);
ok(!(await go({ do: "me", email: "x", k: "bad" })).ok, "bad sign-in refused");
const m0 = await go({ do: "me", email: "x", k: "good" });
ok(m0.ok && m0.cards.length === 0 && m0.clubs[0] === "33472", "empty binder, my clubs listed");
const o1 = await go({ do: "keep", email: "x", k: "good", club: other });
ok(!o1.ok && o1.needClub, "can't keep another club's holo (" + o1.error + ")");
const k1 = await go({ do: "keep", email: "x", k: "good", club: "33472" });
ok(k1.ok && k1.cards.length === 1 && k1.cards[0].id === holo.id && k1.cards[0].par === "holo" && k1.cards[0].ed === "preview", "kept my club's holo: " + holo.n);
ok(!(await go({ do: "keep", email: "x", k: "good", club: "33472" })).ok, "can't keep the same holo twice");
const x1 = await go({ do: "xmas", email: "x", k: "good", club: "33472" });
const xmasOpen = Date.now() >= Date.parse("2026-12-25T00:00:00Z");
if (!xmasOpen) ok(!x1.ok && /Christmas Eve rip party/.test(x1.error), "Christmas pack waits for Christmas morning");
else {
  ok(x1.ok && x1.pack.length === 12 && x1.pack[11].par === "holo" && x1.cards.length === 13, "Christmas pack: 12 cards saved, holo last");
  ok(!(await go({ do: "xmas", email: "x", k: "good", club: "33472" })).ok, "one Christmas pack per club");
  const mints = x1.cards.map((c) => c.mint); ok(mints.every(Boolean) && new Set(mints).size === mints.length, "every saved card has its own serial (" + mints.join(",") + ")");
  ok(x1.pack.filter((c) => c.par === "one").length <= 1, "at most one 1 of 1 in a pack");
}
const id = k1.id, g = await go(null, "?id=" + id);
ok(g.ok && g.cards.length >= 1 && !JSON.stringify(g).includes("example.com") && !JSON.stringify(store).includes("example.com"), "public binder by id, no email anywhere");
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
