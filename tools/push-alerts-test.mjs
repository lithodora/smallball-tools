// 📲 Local test of the bot's phone alerts (discord-bot/worker.js /push/…) with a fake KV and pretend push services.
// Nothing is sent to a real phone. Run from the repo root: node tools/push-alerts-test.mjs
import crypto from "node:crypto";
const calls = []; let answer = () => new Response("", { status: 201 });
globalThis.fetch = async (u, o) => { const c = { u: String(u), h: o.headers }; calls.push(c); const r = answer(c); if (r instanceof Error) throw r; return r; };
const { default: W } = await import("../discord-bot/worker.js");
const store = {}, KV = { get: async (k) => store[k] ?? null, put: async (k, v) => { store[k] = v; } };
const env = { CLANS: KV, SHARED_SECRET: "s" }, email = "fan@example.com";
const k = crypto.createHash("sha256").update(email + "|s|alerts").digest("base64url").slice(0, 22);
const post = async (what, body) => (await W.fetch(new Request("https://bot.test/push/" + what, { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } }), env, { waitUntil() {} })).json();
const phone = (ep) => { const e = crypto.createECDH("prime256v1"); e.generateKeys(); return { endpoint: ep, keys: { p256dh: e.getPublicKey().toString("base64url"), auth: crypto.randomBytes(16).toString("base64url") } }; };
const A = "https://web.push.apple.com/abc", G = "https://fcm.googleapis.com/fcm/send/xyz";
const send = (x) => post("send", { secret: "s", to: email, title: "Match open", body: "b", url: "https://smallball.club/", tag: "mR1M1", kind: "m", push: true, ...x });
const subs = () => JSON.parse(store["pu:" + email]).subs.map((x) => x.ep), log = () => JSON.parse(store["pu:" + email]).log[0];
let fails = 0; const ok = (c, what) => { console.log((c ? "✅ " : "❌ ") + what); if (!c) fails++; };

await post("sub", { email, k, sub: phone(A) }); await post("sub", { email, k, sub: phone(G) });
ok(subs().length === 2, "two phones signed up");
let r = await send();
const ap = calls.find((c) => c.u === A), go = calls.find((c) => c.u === G);
ok(r.sent === 2 && r.failed === 0, "both accepted");
ok(!("Topic" in ap.h), "no Topic label to Apple"); ok(go.h.Topic === "mR1M1", "Topic label kept for Google");
ok(ap.h.TTL && ap.h.Urgency && /^vapid t=/.test(ap.h.Authorization), "the other headers are still there");
ok(log().p === 1 && !log().f, "recent alert marked delivered");

answer = (c) => c.u === A ? new Response('{"reason":"BadWebPushTopic"}', { status: 400 }) : new Response("", { status: 201 });
r = await send(); ok(r.sent === 1 && r.failed === 1 && r.fails[0] === "Apple 400 BadWebPushTopic", "refusal reported with its reason: " + r.fails);
ok(subs().length === 2, "a refused phone stays signed up"); ok(log().p === 1 && log().f === "Apple 400 BadWebPushTopic", "refusal kept on the recent alert");
let t = await post("test", { email, k, ep: A }); ok(t.here === "fail" && t.why === "Apple 400 BadWebPushTopic", "test tells the iPhone it was refused");
t = await post("test", { email, k, ep: G }); ok(t.here === "ok", "test tells the other phone it worked");
t = await post("test", { email, k, ep: "https://web.push.apple.com/other" }); ok(t.here === "none", "test spots a phone that isn't signed up");
t = await post("test", { email, k }); ok(t.ok && t.sent === 1 && t.here === "", "the old page's test call still works");
answer = () => new Error("down"); r = await send(); ok(r.failed === 2 && /no answer/.test(r.fails[0]), "a push service that doesn't answer counts as failed");
answer = (c) => new Response(c.u === A ? '{"reason":"Unregistered"}' : "", { status: c.u === A ? 410 : 201 });
t = await post("test", { email, k, ep: A }); ok(t.here === "gone" && t.failed === 0 && subs().join() === G, "an expired phone is forgotten, not counted as failed");
r = await send({ push: false }); ok(r.ok && r.sent === 0 && !log().f, "email-only alerts are just logged");
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
