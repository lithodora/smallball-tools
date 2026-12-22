// 🃏 Local test of the bot's /cards route (discord-bot/worker.js cardsRoute) with a fake KV, a fake SB Alerts sign-in
// (clubs 33472) and the repo's own docs/cards/packs files. Run from the repo root: node tools/cards-route-test.mjs
import fs from "fs";
const real = globalThis.fetch;
globalThis.fetch = async (u, o) => {
  u = String(u);
  if (u === "https://tc.test/") return new Response(JSON.stringify(JSON.parse(o.body).k === "mo" ? { ok: true, email: "mo@example.com", clubs: ["654"] } : JSON.parse(o.body).k === "good" ? { ok: true, email: "fan@example.com", clubs: ["33472"] } : { ok: false, error: "Sign in again: your link ran out." }));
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

const h1 = await go({ do: "holo", email: "x", k: "good", club: "33472" }), h2 = await go({ do: "holo", email: "x", k: "good", club: "33472" });
ok(h1.ok && h1.holo && h1.holo === h2.holo, "my random holo for a club stays the same (" + h1.holo + ")");
ok((await go({ do: "holo", email: "x", k: "good", club: other })).holo === null, "no locked holo for other clubs");
const k1 = await go({ do: "keep", email: "x", k: "good", club: "33472" });
ok(k1.ok && k1.cards.length === 1 && k1.cards[0].id === h1.holo && k1.cards[0].par === "holo" && k1.cards[0].ed === "preview", "kept my club's random holo: " + k1.cards[0].n);
ok(!(await go({ do: "keep", email: "x", k: "good", club: "33472" })).ok, "can't keep the same holo twice");
const reg = JSON.parse(fs.readFileSync("docs/cards/packs/486/33472.json")).men.find((m) => m.id !== h1.holo);
const km = await go({ do: "keepman", email: "x", k: "good", club: "33472", man: reg.id, par: "gold" });
ok(km.ok && km.cards.at(-1).id === reg.id && km.cards.at(-1).par === "", "kept a regular, always the plain version (" + reg.n + ")");
ok(!(await go({ do: "keepman", email: "x", k: "good", club: "33472", man: reg.id })).ok, "can't keep the same regular twice");
ok(!(await go({ do: "keepman", email: "x", k: "good", club: other, man: reg.id })).ok, "can't keep from another club");
const x1 = await go({ do: "xmas", email: "x", k: "good", club: "33472" });
const xmasOpen = Date.now() >= Date.parse("2026-12-25T00:00:00Z");
if (!xmasOpen) ok(!(await go({ do: "legends", email: "x", k: "good" })).ok, "Legends pack waits for the party"), ok(!x1.ok && /Christmas Eve rip party/.test(x1.error), "Christmas pack waits for Christmas morning");
else {
  { const men = x1.pack.filter((c) => !c.kind); ok(x1.ok && men.length === 12 && men[11].par === "holo" && x1.pack.filter((c) => c.kind === "bat").length <= 1, "Christmas pack: 12 men saved, holo last" + (x1.pack.some((c) => c.kind === "bat") ? " + a 🍪 Cookies & Milk card" : "")); }
  ok(!(await go({ do: "xmas", email: "x", k: "good", club: "33472" })).ok, "one Christmas pack per club");
  const lg = []; for (let i = 0; i < 4; i++) lg.push(await go({ do: "xmas", email: "x", k: "good", league: 1 }));
  ok(lg.slice(0, 4).every((o) => o.ok && o.pack.length >= 9), "4 league packs fill up to 5 (" + lg.map((o) => o.pack && o.pack[0].club.n).join(" · ") + ")");
  ok(lg[3].pack.some((c) => c.par === "star") && lg[3].star === 1 && lg[3].pack.find((c) => c.par === "star").club.t === 33472, "5th pack ends with the 🌟 Christmas Star, from my own club");
  ok(!(await go({ do: "xmas", email: "x", k: "good", league: 1 })).ok, "no 6th pack");
  ok(lg[2].pack.every((c) => c.par !== "star"), "no star before the 5th");
  const x5 = lg[3];
  const L1 = await go({ do: "legends", email: "x", k: "good" });
  ok(L1.ok && L1.pack.length >= 5 && L1.pack.every((c) => c.kind === "leg" && c.mint) && L1.pack.at(-1).par === "holo" && L1.pack.filter((c) => c.set === "PL1 Champions").every((c) => c.club.t === L1.team.t), "🏆 Legends pack: " + L1.team.n + " (" + L1.team.titles + " titles), " + L1.pack.length + " cards, holo last");
  ok(!(await go({ do: "legends", email: "x", k: "good" })).ok, "one Legends pack each");
  const mints = x5.cards.map((c) => c.mint); ok(mints.every(Boolean) && new Set(mints).size === mints.length, "every saved card has its own serial (" + mints.join(",") + ")");
  ok(x1.pack.filter((c) => c.par === "one").length <= 1, "at most one 1 of 1 in a pack");
}
const id = k1.id, g = await go(null, "?id=" + id);
// 🎅 Santa Small redeem: only with a Santa, only my own club, only a Vault skill, only once
ok(!(await go({ do: "redeem", email: "x", k: "good", to: "33472", skill: "Pitching" })).ok, "no Santa, no redeem");
{ const B = JSON.parse(store["cards:" + id]); B.santa = { no: 4, at: Date.now() }; store["cards:" + id] = JSON.stringify(B); }
ok(!(await go({ do: "redeem", email: "x", k: "good", to: other, skill: "Pitching" })).ok, "can't send the ticket to someone else's club");
ok(!(await go({ do: "redeem", email: "x", k: "good", to: "33472", skill: "Flying" })).ok, "only a skill the Vault has");
const rd = await go({ do: "redeem", email: "x", k: "good", to: "33472", skill: "Pitching" });
ok(rd.ok && rd.santa && rd.santa.red && rd.santa.red.skill === "Pitching", "Santa redeemed for a Pitching ticket " + JSON.stringify(rd).slice(0, 200));
ok(!(await go({ do: "redeem", email: "x", k: "good", to: "33472", skill: "Running" })).ok, "a Santa redeems only once");
const sl = await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "santas", key: "s" }), headers: { "content-type": "application/json" } }), env)).json();
ok(sl.ok && sl.santas.length === 1 && sl.santas[0].to === "33472" && !JSON.stringify(sl).includes("example.com"), "Slip's send list has it, no email");
const sn = await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "sent", id: sl.santas[0].id, key: "s" }), headers: { "content-type": "application/json" } }), env)).json();
ok(sn.ok && sn.santas[0].sent, "✓ Sent marks it");
ok(!(await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "santas", key: "nope" }), headers: { "content-type": "application/json" } }), env)).json()).ok, "send list needs the admin key");
ok(g.ok && g.cards.length >= 1 && !JSON.stringify(g).includes("example.com") && !JSON.stringify(store).includes("example.com"), "public binder by id, no email anywhere");
// 🎁 the Walk Season 1 of 1 holo goes to Mo's binder once, nobody else's
ok(!(await go({ do: "me", email: "x", k: "good" })).cards.some((c) => c.id === "LR-15-HOLO"), "no Walk Season holo for others");
const mo1 = await go({ do: "me", email: "x", k: "mo" }), mo2 = await go({ do: "me", email: "x", k: "mo" });
ok(mo1.cards.filter((c) => c.id === "LR-15-HOLO").length === 1 && mo2.cards.filter((c) => c.id === "LR-15-HOLO").length === 1 && mo1.cards[0].mint, "Mo gets the 1 of 1 Walk Season holo, once");
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
