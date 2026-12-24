// 🃏 Local test of the bot's /cards route (discord-bot/worker.js cardsRoute) with a fake KV, a fake SB Alerts sign-in
// (clubs 33472) and the repo's own docs/cards/packs files. Run from the repo root: node tools/cards-route-test.mjs
import fs from "fs";
const real = globalThis.fetch;
globalThis.fetch = async (u, o) => {
  u = String(u);
  if (u === "https://hill.test/") return new Response(JSON.stringify(hillMock(JSON.parse(o.body))));
  if (u === "https://tc.test/" && JSON.parse(o.body).via === "cardtake") return new Response(JSON.stringify(cardTake(JSON.parse(o.body))));
  if (u === "https://tc.test/" && JSON.parse(o.body).do === "me") { ME_CALLS++; if (ME_DOWN) return new Response("<html>Service invoked too many times</html>"); }
  if (u === "https://tc.test/" && /^u\d+$/.test(JSON.parse(o.body).k)) { const n = +JSON.parse(o.body).k.slice(1); return new Response(JSON.stringify({ ok: true, email: "u" + n + "@example.com", clubs: [String(RUSH[n % RUSH.length])] })); }
  if (u === "https://tc.test/") return new Response(JSON.stringify(JSON.parse(o.body).k === "mo" ? { ok: true, email: "mo@example.com", clubs: ["654"] } : JSON.parse(o.body).k === "hill" ? { ok: true, email: "hill@example.com", clubs: ["33472", "8897"] } : JSON.parse(o.body).k === "hill2" ? { ok: true, email: "hill2@example.com", clubs: ["8897"] } : JSON.parse(o.body).k === "tour" ? { ok: true, email: "tour@example.com", clubs: [TOUR_CLUB] } : JSON.parse(o.body).k === "tour2" ? { ok: true, email: "tour2@example.com", clubs: [TOUR_CLUB] } : JSON.parse(o.body).k === "good" ? { ok: true, email: "fan@example.com", clubs: ["33472"] } : JSON.parse(o.body).k === "dtc" ? { ok: true, email: "dtc@example.com", clubs: [DTC[0][0]] } : JSON.parse(o.body).k === "dtc2" ? { ok: true, email: "dtc2@example.com", clubs: [DTC[0][1]] } : JSON.parse(o.body).k === "dts" ? { ok: true, email: "dts@example.com", clubs: [DTC[1][0]] } : JSON.parse(o.body).k === "dtk" ? { ok: true, email: "dtk@example.com", clubs: [DTC[2][0]] } : { ok: false, error: "Sign in again: your link ran out." }));
  const m = u.match(/docs\/((?:cards|hill|tournaments|t)\/[^?]+)/) || u.match(/smallball-tools\/((?:cards|hill|tournaments|t)\/[^?]+)/);
  if (m) { try { return new Response(fs.readFileSync("docs/" + m[1])); } catch { return new Response("", { status: 404 }); } }
  return real(u, o);
};
// Tournament Central's cardTake_ (SmallBallTournament.gs): one locked counter per key, never past max. TC_DOWN = the script can't be reached.
const TC = {}; let TC_DOWN = false, TC_CALLS = 0, ME_CALLS = 0, ME_DOWN = false;
function cardTake(p) { if (TC_DOWN) return { ok: false }; if (Array.isArray(p.takes)) { TC_CALLS++; return { ok: true, starts: p.takes.map((x) => cardTake(x).start) }; } const k = p.key, n = p.n || 1, max = p.max || 0, cur = Math.max(TC[k] || 0, p.floor || 0); if (max && cur + n > max) { TC[k] = cur; return { ok: true, start: 0 }; } TC[k] = cur + n; return { ok: true, start: cur + 1 }; }
let RUSH = [];
// 🏆 the gift owners' clubs, found the way the bot finds them (by fingerprint), so no club number is written here
let DTC = [];
// 📚 the Hill's binderbuy / binderme (HoldTheHill.gs v4.64): one wallet, each purchase id charged once
const HILLW = { bank: 12000, paid: new Set() };
function hillMock(p) { const prices = { 100: 5000, 250: 10000, 500: 18000 }, me = () => ({ hill: true, bank: HILLW.bank, prices, open: true });
  if (p.action === "binderme") return { content: "✅", data: me() };
  if (p.action === "binderbuy") { const pr = prices[p.n]; if (HILLW.paid.has(p.rid)) return { content: "✅ Already paid: +" + p.n + " slots.", data: me() }; if (HILLW.bank < pr) return { content: "❌ +" + p.n + " slots cost ₵" + pr + " and you have ₵" + HILLW.bank + ".", data: me() }; HILLW.bank -= pr; HILLW.paid.add(p.rid); return { content: "✅ +" + p.n + " slots for ₵" + pr + ".", data: me() }; }
  return { content: "❌ Not allowed." }; }
// 🎟 a club entered in a tournament that has started (for the mini pack tests)
const TI = JSON.parse(fs.readFileSync("docs/tournaments/index.json")).list.find((t) => +t.start <= Date.now() && fs.existsSync("docs/t/" + t.slug + "/bracket.json") && JSON.parse(fs.readFileSync("docs/t/" + t.slug + "/bracket.json")).entrants.some((e) => fs.existsSync("docs/cards/packs/486/" + e.id + ".json")));
const TOUR_CLUB = TI ? String(JSON.parse(fs.readFileSync("docs/t/" + TI.slug + "/bracket.json")).entrants.find((e) => fs.existsSync("docs/cards/packs/486/" + e.id + ".json")).id) : "0";
const { default: W } = await import("../discord-bot/worker.js");
const tick = () => new Promise((r) => setTimeout(r, Math.random() * 3));   // every KV call takes a moment, so a rush interleaves like the real thing
const store = {}, KV = { delete: async (k) => { delete store[k]; }, get: async (k) => { await tick(); return store[k] ?? null; }, put: async (k, v) => { await tick(); store[k] = v; },
  list: async ({ prefix }) => ({ keys: Object.keys(store).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
const env = { CLANS: KV, TOURNEY_URL: "https://tc.test/", HILL_URL: "https://hill.test/", SHARED_SECRET: "s" };
const go = async (body, q) => (await W.fetch(new Request("https://bot.test/cards" + (q || ""), body ? { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } } : {}), env, { waitUntil() {} })).json();
let fails = 0; const ok = (c, what) => { console.log((c ? "✅ " : "❌ ") + what); if (!c) fails++; };
const idx = JSON.parse(fs.readFileSync("docs/cards/packs/486/index.json")), other = idx.c.find((c) => String(c[0]) !== "33472")[0];
{ const { createHash } = await import("node:crypto"), FOR = JSON.parse(fs.readFileSync("discord-bot/worker.js", "utf8").match(/const CARDS_DT_FOR = (\[.*?\]\]);/)[1].replace(/'/g, '"'));
  const fp = (t) => createHash("sha256").update("dtgift|" + t).digest("hex").slice(0, 12);
  DTC = FOR.map((L) => idx.c.map((c) => String(c[0])).filter((t) => L.includes(fp(t)))); }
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
// 🎄 nothing opens until Slip presses ▶ Start (POST /cards/fix do:'party'); stopping closes the packs again
const fixP = async (b) => (await W.fetch(new Request("https://b.test/cards/fix", { method: "POST", body: JSON.stringify(b) }), env, { waitUntil() {} })).json(), partyIs = async () => (await W.fetch(new Request("https://b.test/cards/party"), env, { waitUntil() {} })).json();
{ const h = await go({ do: "xmas", email: "x", k: "good", club: "33472" }), l = await go({ do: "legends", email: "x", k: "good" }), v = await go({ do: "me", email: "x", k: "good" });
  ok(!h.ok && !l.ok && /when the rip party starts/.test(h.error) && v.xmasAt > Date.parse("2090-01-01") && (await partyIs()).on === false, "party not started: no pack opens, whatever the clock says");
  ok(!(await fixP({ key: "wrong", do: "party", on: true })).ok && (await partyIs()).on === false, "the start switch needs the admin key");
  const a = await fixP({ key: env.SHARED_SECRET, do: "party", on: true }), b = await fixP({ key: env.SHARED_SECRET, do: "party", on: false }); ok(a.ok && a.on && b.ok && !b.on && !(await go({ do: "xmas", email: "x", k: "good", club: "33472" })).ok, "start, then stop: packs are closed again");
  const c = await fixP({ key: env.SHARED_SECRET, do: "party", on: true }), d = await fixP({ key: env.SHARED_SECRET, do: "party", on: true }); ok(c.on && d.at === c.at && (await partyIs()).at === c.at, "started: everybody is told, and a second press changes nothing"); }
const x1 = await go({ do: "xmas", email: "x", k: "good", club: "33472" });
const xmasOpen = Date.now() < Date.parse("2027-01-02T05:00:00Z"), xmasOver = Date.now() >= Date.parse("2027-01-02T05:00:00Z");
if (xmasOver) ok(!x1.ok && /New Year/.test(x1.error), "Christmas packs closed after New Year's Day (" + x1.error + ")");
else if (!xmasOpen) ok(!(await go({ do: "legends", email: "x", k: "good" })).ok, "Legends pack waits for the party"), ok(!x1.ok && /Christmas Eve rip party/.test(x1.error), "Christmas pack waits for Christmas morning");
else {
  { const men = x1.pack.filter((c) => !c.kind); { const E = x1.pack.filter((c) => c.elf); ok(E.length === 3 && E.every((c) => !c.kind && !c.par && !c.vis && !c.serial && c.mint > 0) && x1.elf.cards.length === 3 && x1.elf.sig.length === 64, "🧝 3 plain men of my own pack are marked for the elves"); const kk = await go({ do: "keepman", email: "x", k: "good", club: "33472", man: E[0].id }); ok(!kk.ok && /elves/.test(kk.error), "and can't be kept free from the preview pack"); }
    ok(x1.ok && men.length === 12 && men[11].par === "holo" && x1.pack.filter((c) => c.kind === "bat").length <= 1, "Christmas pack: 12 men saved, holo last" + (x1.pack.some((c) => c.kind === "bat") ? " + a 🍪 Cookies & Milk card" : "")); }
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
  ok(!(await go({ do: "hill", email: "x", k: "good" })).ok && (await go({ do: "me", email: "x", k: "good" })).hillClub === "", "no ⛰ Hill pack without a club on the Hill");
  { const hv = await go({ do: "me", email: "x", k: "hill" }); ok(hv.hillClub === "8897" && !hv.hill, "⛰ Hill club found on the board (" + hv.hillClub + ")");
    const H1 = await go({ do: "hill", email: "x", k: "hill" });
    ok(H1.ok && H1.pack.length === 8 && H1.pack.at(-1).par === "holo" && H1.pack.at(-1).club.t === 8897 && H1.pack.every((c) => c.mint && c.ed === "hill") && H1.pack.some((c) => c.set === "Classic Games") && H1.pack.some((c) => c.set === "Playing Today"), "⛰ Hill pack: 8 cards, Hill club holo last, a Hill King and a Hill classic (" + H1.pack.map((c) => c.n).join(", ") + ")");
    ok(!(await go({ do: "hill", email: "x", k: "hill" })).ok, "one Hill pack each");
    ok(!(await go({ do: "hill", email: "x", k: "hill2" })).ok, "a second email can't rip the same Hill club's pack"); }
  { // 1 own pack + 4 from other clubs (Benton, Dec 22), mostly opponents the person plays a lot
    const A = await go({ do: "xmas", email: "x", k: "hill", club: "8897" }), Bx = await go({ do: "xmas", email: "x", k: "hill", club: "33472" });
    ok(A.ok && !Bx.ok && /already ripped your own/.test(Bx.error), "one own-club pack, the person's pick (" + (Bx.error || "") + ")");
    const OPP = JSON.parse(fs.readFileSync("docs/cards/opponents.json")).o["8897"].map((x) => x[0]), L4 = [];
    for (let i = 0; i < 4; i++) L4.push(await go({ do: "xmas", email: "x", k: "hill", league: 1 }));
    ok(L4.every((o) => o.ok && ![8897, 33472].includes(o.pack[0].club.t)) && !(await go({ do: "xmas", email: "x", k: "hill", league: 1 })).ok && L4[3].pack.some((c) => c.par === "star"), "4 packs of other clubs, never your own, Star on the 5th (" + L4.map((o) => o.pack[0].club.n + (o.opp ? " 🤝" : "")).join(" · ") + ")");
    ok(L4.filter((o) => o.opp).every((o) => OPP.includes(o.pack[0].club.t)), "🤝 opponent packs are clubs 8897 plays a lot");
  }
  if (TI) { const tv = await go({ do: "me", email: "x", k: "tour" }), T = (tv.minis || []).find((x) => x.slug === TI.slug);
    ok(T && T.club === TOUR_CLUB, "🎟 mini pack offered for " + TI.name + " (club " + TOUR_CLUB + ", " + (tv.minis || []).length + " in all)");
    const M1 = await go({ do: "mini", email: "x", k: "tour", t: TI.slug });
    const TJ = JSON.parse(fs.readFileSync("docs/cards/tourney/" + TI.slug + ".json")), TC0 = TJ.clubs[TOUR_CLUB];
    ok(M1.ok && M1.pack.length === 6 && M1.pack.every((c) => c.mint && c.ed === "mini" && c.tf && c.tf.slug === TI.slug) && M1.pack.at(-1).kind === "tour" && !(M1.minis || []).some((x) => x.slug === TI.slug),
      "🎟 mini pack: tournament card + 5 fill-in cards (" + M1.pack.map((c) => (c.kind || c.n) + (c.par ? " " + c.par : "")).join(", ") + ")");
    ok(M1.pack.at(-2).par === "holo" && M1.pack.at(-2).tf.k === "best" && M1.pack.at(-2).tf.i === 0 && M1.pack.filter((c) => c.par === "holo").length === 1 && M1.pack.filter((c) => c.par === "dog").length <= 1 , "one holo (your best man), at most one Hot Dog, never on the holo");
    const bestIds = (TC0.best || []).map((x) => String(x.id)), filled = [0, 1, 2].map((i) => M1.pack.find((c) => c.tf.k === "best" && c.tf.i === i)).filter((c) => !c.kind);
    ok(filled.every((c, i) => String(c.id) === bestIds[i] && c.tl && c.club.t === +TOUR_CLUB), "best men filled from the tournament's games (" + filled.map((c) => c.n + ": " + c.tl).join(" | ") + ")");
    ok(M1.pack.every((c) => !!c.tf.lock === !!TC0.done), "fill-in cards " + (TC0.done ? "locked (run over)" : "stay open while the run goes on"));
    const opp = M1.pack.filter((c) => c.tf.k === "opp" && !c.kind); ok(opp.every((c) => c.club.t !== +TOUR_CLUB) && new Set(opp.map((c) => c.club.t)).size === opp.length && opp.filter((c) => c.tvs).every((c) => c.tl), "opponent cards: men from two other clubs, from their best game against you when there is one (" + opp.map((c) => c.n + " · " + c.club.n + " · " + c.tvs).join(" | ") + ")");
    ok(!(await go({ do: "mini", email: "x", k: "tour", t: TI.slug })).ok, "one mini pack per tournament");
    ok(!(await go({ do: "mini", email: "x", k: "tour2", t: TI.slug })).ok, "a second email can't rip the same club's mini pack");
    ok(!(await go({ do: "mini", email: "x", k: "good", t: TI.slug })).ok, "no mini pack for a club that isn't entered"); }
  const mints = x5.cards.map((c) => c.mint); ok(mints.every(Boolean) && new Set(mints).size === mints.length, "every saved card has its own serial (" + mints.join(",") + ")");
  ok(x1.pack.filter((c) => c.par === "one").length <= 1, "at most one 1 of 1 in a pack");
}
const id = k1.id, g = await go(null, "?id=" + id);
// 🎅 Santa Small redeem: only with a Santa, only my own club, only a Vault skill, only once
{ const B = JSON.parse(store["cards:" + id]); delete B.santa; store["cards:" + id] = JSON.stringify(B); for (const k in store) if (k.includes(":r:")) delete store[k]; }   // packs above may have pulled a real Santa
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
// 🏆 Golden Deluxe Trainer: the set-aside No. 1 comes in that owner's first Christmas pack, once ever; redeem once, own club only
if (xmasOpen) {
  const d1 = await go({ do: "xmas", email: "x", k: "dtc", club: DTC[0][0] }), dc = (d1.pack || []).filter((c) => c.g === "dt");
  ok(d1.ok && dc.length === 1 && dc[0].dtNo === 1 && dc[0].of === 3 && d1.dt && d1.dt.no === 1, "the set-aside Golden Deluxe Trainer No. 1 comes in the first Christmas pack " + JSON.stringify(dc[0] || d1.error || "").slice(0, 160));
  const d2 = await go({ do: "xmas", email: "x", k: "dtc", league: 1 });
  ok(d2.ok && !(d2.pack || []).some((c) => c.g === "dt"), "and only once");
  const d3 = await go({ do: "xmas", email: "x", k: "dtc2", club: DTC[0][1] });
  ok(d3.ok && !(d3.pack || []).some((c) => c.g === "dt" && c.dtNo === 1), "a second sign-in with the same owner's clubs can't make another No. 1");
  const d4 = await go({ do: "xmas", email: "x", k: "dts", club: DTC[1][0] }), d4c = (d4.pack || []).filter((c) => c.g === "dt");
  ok(d4.ok && d4c.length === 1 && d4c[0].dtNo === 2, "the second set-aside Golden DT (No. 2) goes to its owner's first pack");
  const d5 = await go({ do: "xmas", email: "x", k: "dtk", club: DTC[2][0] });
  ok(d5.ok && (d5.pack || []).filter((c) => c.g === "dt" && c.dtNo === 3 && c.of === 3).length === 1, "the third gift (No. 3) goes to its owner's first pack");
  ok(!(await go({ do: "dtredeem", email: "x", k: "dtc", to: other })).ok, "Golden DT can't go to someone else's club");
  ok(!(await go({ do: "dtredeem", email: "x", k: "dts", regift: "pick", who: "" })).ok, "regift to someone needs a name");
  const rg = await go({ do: "dtredeem", email: "x", k: "dts", regift: "pick", who: "Somebody <b>" });
  ok(rg.ok && rg.dt.red.regift === "pick" && rg.dt.red.who === "Somebody b", "the gift can be regifted to someone they name");
  const rr = await go({ do: "dtredeem", email: "x", k: "dtk", regift: "random" });
  ok(rr.ok && rr.dt.red.regift === "random" && !(await go({ do: "dtredeem", email: "x", k: "dtk", to: DTC[2][0] })).ok, "or to a random owner, and then it can't be redeemed too");
  const dr = await go({ do: "dtredeem", email: "x", k: "dtc", to: DTC[0][0] });
  ok(dr.ok && dr.dt.red && dr.dt.red.to === DTC[0][0], "Golden DT redeemed to the owner's club");
  ok(!(await go({ do: "dtredeem", email: "x", k: "dtc", to: DTC[0][0] })).ok, "a Golden DT redeems only once");
  ok(!(await go({ do: "dtredeem", email: "x", k: "good", to: "33472" })).ok, "no Golden DT, no redeem");
  const dl = await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "santas", key: "s" }), headers: { "content-type": "application/json" } }), env)).json();
  ok(dl.ok && dl.dts.length === 3 && dl.dts.some((r) => r.no === 1 && r.to === DTC[0][0]) && dl.dts.some((r) => r.regift === "random") && dl.dtSet.length === 3 && dl.dtSet.every((x) => x.pulled) && !JSON.stringify(dl).includes("example.com"), "Slip's send list shows the Golden DT, no email");
  const ds = await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "sent", dt: 1, id: dl.dts[0].id, key: "s" }), headers: { "content-type": "application/json" } }), env)).json();
  ok(ds.ok && ds.dts[0].sent && !ds.santas.some((x) => x.id === dl.dts[0].id && x.sent && !sn.santas.some((y) => y.id === x.id && y.sent)), "✓ Sent marks the Golden DT");
}
// 🎅🏟 Lefty Santa + Stadium: redeem with Double it, regift, and the old Santa route still works
{ const B = JSON.parse(store["cards:" + id]); B.lefty = { no: 2, at: Date.now() }; B.park = { no: 4, at: Date.now() }; store["cards:" + id] = JSON.stringify(B); }
{ const a = await go({ do: "giftredeem", email: "x", k: "good", g: "lefty", to: "33472" });
  ok(!a.ok, "Lefty Santa needs a skill");
  const b = await go({ do: "giftredeem", email: "x", k: "good", g: "lefty", to: "33472", skill: "Pitching", dbl: 1 });
  ok(b.ok && b.lefty.red.skill === "Pitching" && b.lefty.red.dbl === 1, "Lefty Santa redeemed, doubled");
  const c = await go({ do: "giftredeem", email: "x", k: "good", g: "park", regift: "random" });
  ok(c.ok && c.park.red.regift === "random" && !(await go({ do: "giftredeem", email: "x", k: "good", g: "park", to: "33472" })).ok, "Stadium regifted to a random owner, once");
  ok(!(await go({ do: "giftredeem", email: "x", k: "good", g: "nope", to: "33472" })).ok, "unknown prize refused");
  const l = await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "santas", key: "s" }), headers: { "content-type": "application/json" } }), env)).json();
  ok(l.ok && l.more.lefty.list.length === 1 && l.more.park.list.length === 1 && l.more.park.max === 5 && l.more.lefty.max === 3, "Slip's send list has the Lefty Santa and the Stadium");
  const m = await (await W.fetch(new Request("https://bot.test/cards/fix", { method: "POST", body: JSON.stringify({ do: "sent", g: "park", id: l.more.park.list[0].id, key: "s" }), headers: { "content-type": "application/json" } }), env)).json();
  ok(m.ok && m.more.park.list[0].sent && !m.more.lefty.list[0].sent, "✓ Sent marks only the Stadium"); }
// 🎁 the Walk Season 1 of 1 holo goes to Mo's binder once, nobody else's
ok(!(await go({ do: "me", email: "x", k: "good" })).cards.some((c) => c.id === "LR-15-HOLO"), "no Walk Season holo for others");
const mo1 = await go({ do: "me", email: "x", k: "mo" }), mo2 = await go({ do: "me", email: "x", k: "mo" });
ok(mo1.cards.filter((c) => c.id === "LR-15-HOLO").length === 1 && mo2.cards.filter((c) => c.id === "LR-15-HOLO").length === 1 && mo1.cards[0].mint, "Mo gets the 1 of 1 Walk Season holo, once");
// 🎄 rip-party rush: 150 people open all their packs at the same moment (fake clubs from the pack index, nobody real saved)
if (xmasOpen) {
  RUSH = idx.c.filter((c) => c[1] >= 9).map((c) => c[0]).slice(0, 150);
  const rush = async (from, to) => { const all = []; for (let i = from; i < to; i++) all.push((async () => { const r = [await go({ do: "xmas", email: "x", k: "u" + i, club: String(RUSH[i % RUSH.length]) })]; for (let j = 0; j < 4; j++) r.push(await go({ do: "xmas", email: "x", k: "u" + i, league: 1 })); r.push(await go({ do: "legends", email: "x", k: "u" + i })); return r; })()); return (await Promise.all(all)).flat(); };
  TC_CALLS = 0; ME_CALLS = 0;
  const R = await rush(0, 150), bad = R.filter((o) => !o.ok);
  ok(!bad.length, "150 people x 6 packs at once all open (" + (bad[0] ? bad[0].error : "no errors") + ")");
  const cards = Object.keys(store).filter((k) => /^cards:[0-9a-f]{12}$/.test(k)).flatMap((k) => JSON.parse(store[k]).cards);
  const mints = cards.map((c) => c.mint), santas = cards.filter((c) => c.kind === "gift" && !c.g).map((c) => c.santaNo), hawts = cards.filter((c) => c.par === "hawt").map((c) => c.hawtNo), stars = cards.filter((c) => c.par === "star").map((c) => c.starNo);
  const ones = {}; cards.filter((c) => c.par === "one").forEach((c) => { const t = c.club.t; ones[t] = (ones[t] || 0) + 1; });
  const uniq = (a) => new Set(a).size === a.length;
  ok(mints.every(Boolean) && uniq(mints), "rush: " + mints.length + " serial numbers, no repeats");
  ok(santas.length <= 10 && uniq(santas), "rush: " + santas.length + " Santa cards (max 10), numbers " + santas.sort((a, b) => a - b).join(","));
  { const dts = cards.filter((c) => c.g === "dt").map((c) => c.dtNo);
  const dtClubs = cards.filter((c) => c.g === "dt").map((c) => String(c.club.t));
  ok(uniq(dts) && dts.every((n) => n >= 1 && n <= 3) && dtClubs.every((t) => DTC.flat().includes(t)), "rush: " + dts.length + " Golden Deluxe Trainers, only to the gift owners' clubs, numbers " + (dts.sort().join(",") || "none")); }
  { const L = cards.filter((c) => c.g === "lefty").map((c) => c.leftyNo), P = cards.filter((c) => c.g === "park").map((c) => c.parkNo);
  ok(L.length <= 3 && uniq(L) && P.length <= 5 && uniq(P), "rush: " + L.length + " Lefty Santas (max 3), " + P.length + " Stadium cards (max 5), no repeats"); }
  ok(hawts.length <= 12 && uniq(hawts), "rush: " + hawts.length + " HAWT DOGs (max 12), no repeats");
  { const withStar = Object.keys(store).filter((k) => /^cards:[0-9a-f]{12}$/.test(k)).filter((k) => JSON.parse(store[k]).star).length;
  ok(uniq(stars) && stars.length === withStar && withStar >= 150, "rush: " + stars.length + " Christmas Stars, one per person who ripped all 5, each its own number"); }
  ok(Object.values(ones).every((n) => n === 1), "rush: " + Object.keys(ones).length + " clubs got a 1 of 1, never two");
  { // 📜 every card handed out is in the card record, once
    const inBinders = Object.keys(store).filter((k) => /^cards:[0-9a-f]{12}$/.test(k)).flatMap((k) => JSON.parse(store[k]).cards), regs = Object.keys(store).filter((k) => k.startsWith("cards:reg:")).map((k) => JSON.parse(store[k]));
    const recd = regs.flatMap((r) => r.cards), key = (c) => (c.mint || "") + "|" + (c.id || "") + "|" + (c.at || "");
    const seen = new Set(recd.map(key)), missing = inBinders.filter((c) => !seen.has(key(c))).length;
    ok(!missing && recd.length >= inBinders.length && regs.every((r) => r.who && !JSON.stringify(r).includes("@")), "card record: " + recd.length + " cards in " + regs.length + " entries, every binder card in it (" + missing + " missing), no emails");
  }
  ok(TC_CALLS <= R.length, "rush: one Tournament Central number call per pack (" + TC_CALLS + " calls for " + R.length + " packs)");
  ok(ME_CALLS <= 150 + 40, "rush: sign-in checked about once per person (" + ME_CALLS + " checks for 150 people)");
  ME_DOWN = true; const busy = await go({ do: "me", email: "x", k: "u999" }); ME_DOWN = false;
  ok(!busy.ok && busy.busy && !/sign in/i.test(busy.error), "Tournament Central too busy to check a sign-in: 'busy', not 'sign in again' (" + busy.error + ")");
  // the script can't be reached: packs still open (the old KV way)
  TC_DOWN = true; const D = await rush(150, 160); TC_DOWN = false;
  ok(D.every((o) => o.ok), "packs still open if Tournament Central can't be reached");
}
// 📚 binder room: free 100 from Jan 2 (CARDS_CAP_AT), extras box, Club Bucks pages, trades counted, turn-in mini pack
{
  const capOn = Date.now() >= Date.parse("2027-01-02T05:00:00Z");
  const trade = async (o) => (await W.fetch(new Request("https://smallball-bot/cards/trade", { method: "POST", body: JSON.stringify(o), headers: { "content-type": "application/json" } }), env, { waitUntil() {} })).json();
  const me = await go({ do: "me", email: "x", k: "tour" }), id = me.id, tid = (c) => c.mint + "-" + Date.parse(c.at).toString(36);
  ok(me.ok && (capOn ? me.cap === 100 && me.capNext === undefined : me.cap === undefined && me.capNext === 100) && me.capAt === Date.parse("2027-01-02T05:00:00Z") && me.turnin === capOn, "binder room: 100 free slots, starts Jan 2 (no `cap` before then, so the trade relay doesn't limit early)" + (capOn ? " (on)" : " (not yet)"));
  // fill this binder to 99 regular cards + a 1 of 1 and a gift (which take no slot)
  const B = JSON.parse(store["cards:" + id] || JSON.stringify({ cards: [], kept: {}, xmas: {} })); const men = JSON.parse(fs.readFileSync("docs/cards/packs/486/" + TOUR_CLUB + ".json")).men, at = new Date().toISOString();
  B.cards = Array.from({ length: 99 }, (_, i) => Object.assign({}, men[i % men.length], { par: "", ed: "xmas", mint: 900000 + i, at, club: { t: +TOUR_CLUB, n: "T", st: 5 } }));
  B.cards.push(Object.assign({}, men[0], { par: "one", mint: 900200, at }), { kind: "gift", id: "SQ-1", n: "Santa Small", mint: 900201, at });
  store["cards:" + id] = JSON.stringify(B);
  const g0 = await go(null, "?id=" + id);
  ok(g0.used === 99 && (g0.cap || g0.capNext) === 100, "1 of 1s and gift cards take no slot (99 of 100 used)");
  if (!capOn) {
    const t0 = await trade({ do: "turnin", id: "early", who: id, at: Date.now(), cards: B.cards.slice(0, 10) });
    ok(!t0.ok, "no turn-ins before Jan 2 (" + t0.error + ")");
    const mp = xmasOpen && me.minis && me.minis[0]; if (mp) { const o = await go({ do: "mini", email: "x", k: "tour", t: mp.slug }); ok(o.ok && !o.pack.some((c) => c.box), "before Jan 2 nothing goes to the extras box"); }
  } else {
    const mp = me.minis && me.minis[0];
    if (mp) { const o = await go({ do: "mini", email: "x", k: "tour", t: mp.slug }); const bx = o.pack.filter((c) => c.box).length;
      ok(o.ok && bx === 5 && o.used === 100, "full binder: the mini pack's 6 cards, 1 fits and 5 wait in the extras box, none lost (" + o.cards.length + " cards)"); }
    const full = await go({ do: "me", email: "x", k: "tour" }), boxed = full.cards.find((c) => c.box), first = full.cards.find((c) => !c.box && !c.par && !c.kind);
    if (boxed) ok(!(await go({ do: "unbox", email: "x", k: "tour", card: tid(boxed) })).ok, "can't move a card in while the binder is full");
    const b1 = await go({ do: "box", email: "x", k: "tour", card: tid(first) });
    ok(b1.ok && b1.used === 99, "📦 a card moved to the extras box frees a slot");
    if (boxed) { const u1 = await go({ do: "unbox", email: "x", k: "tour", card: tid(boxed) }); ok(u1.ok && u1.used === 100 && !u1.cards.find((c) => tid(c) === tid(boxed)).box, "⬆ and a waiting card moves in"); }
    // the relay's counts: 5 traded away, 2 traded in
    ok((await trade({ do: "moves", b: id, out: B.cards.slice(1, 6).map(tid), in: [{ mint: 1, at, par: "" }, { mint: 2, at, par: "one" }], at: Date.now() })).ok, "relay sends its trade counts");
    ok((await trade({ do: "moves", b: id, out: [], in: [], at: Date.now() - 60000 })).old, "an older count is ignored");
    const g1 = await go(null, "?id=" + id); ok(g1.used === 100 - 5 + 1, "room counts trades: −5 away, +1 in (a 1 of 1 traded in takes no slot): " + g1.used);
    // ➕ Club Bucks pages
    const w = await go({ do: "capme", email: "x", k: "tour" }); ok(w.ok && w.wallet.bank === 12000, "wallet read from the Hill (₵" + w.wallet.bank + ")");
    const c1 = await go({ do: "buycap", email: "x", k: "tour", n: 100 }); ok(c1.ok && c1.cap === 200 && HILLW.bank === 7000, "+100 slots for ₵5,000: cap 200");
    const c2 = await go({ do: "buycap", email: "x", k: "tour", n: 250 }); ok(!c2.ok && c2.cap === undefined && /cost/.test(c2.error), "not enough Club Bucks: nothing added (" + c2.error + ")");
    ok(!(await go({ do: "buycap", email: "x", k: "tour", n: 99 })).ok, "only +100/+250/+500");
    // a lost answer: the Hill charged rid …-1 but the bot never saved; the retry is "Already paid" and adds the room, not charged again
    HILLW.paid.add(id + "-1"); const c3 = await go({ do: "buycap", email: "x", k: "tour", n: 100 }); ok(c3.ok && c3.cap === 300 && HILLW.bank === 7000, "a resend after a lost answer isn't charged twice");
    // 🎟 turn-in: the relay retired 10 and asks for the pack; a resend gives the same pack
    const ten = B.cards.slice(10, 20), n0 = JSON.parse(store["cards:" + id]).cards.length;
    const t1 = await trade({ do: "turnin", id: "tin-1", who: id, at: Date.now(), cards: ten }), t2 = await trade({ do: "turnin", id: "tin-1", who: id, at: Date.now(), cards: ten });
    ok(t1.ok && t1.pack.length === 4 && t1.pack.every((c) => c.mint && c.ed === "turnin") && JSON.stringify(t1.pack) === JSON.stringify(t2.pack), "turn-in gives one 4-card mini pack, the same one on a resend");
    ok(JSON.parse(store["cards:" + id]).cards.length === n0 + 4, "the pack is in the binder once");
    const rr = Object.keys(store).filter((k) => k.startsWith("cards:reg:486:r:")).map((k) => JSON.parse(store[k]));
    ok(rr.length === 1 && rr[0].retired && rr[0].cards.length === 10 && rr[0].who === id && !JSON.stringify(rr[0]).includes("@"), "the 10 retired cards are in the card record");
    ok(!(await trade({ do: "turnin", id: "tin-2", who: id, at: Date.now(), cards: ten.slice(0, 9) })).ok, "a turn-in needs exactly 10 cards");
  }
}
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
