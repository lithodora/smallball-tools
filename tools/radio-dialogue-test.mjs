// SmallBall Radio dialogue library check (no browser needed):
//   node tools/radio-dialogue-test.mjs [extension dir]
// Loads radio/lib.js and every radio/dialogue/*.js the way the extension does, then checks that:
//   • the library loads with no problems (every line has words, every conversation line a speaker)
//   • manifest.json loads radio/lib.js, every dialogue file, then radio.js, in that order
//   • Slip's lore, the historical stories, the trivia, Synthia Small, the ballparks and the network's reactions are
//     word for word what they were before the library (fingerprints below; change them only with Slip's say-so)
//   • every "needs" a line asks for is a situation radio.js knows (NEEDS), and every speaker is a real one
//   • the play-by-play and the rest have at least the planned number of lines
//   • no two lines in a category share an id
// Exit code 1 on any failure.
import fs from "fs"; import path from "path"; import vm from "vm"; import crypto from "crypto";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ext = path.resolve(process.argv[2] || root + "/club-kit/extension");
const fails = [], ok = (c, msg) => { if (!c) fails.push(msg); return c; };
const sha = (x) => crypto.createHash("sha256").update(JSON.stringify(x)).digest("hex");

// load it as the browser does: one shared global, lib.js first
const man = JSON.parse(fs.readFileSync(ext + "/manifest.json", "utf8"));
const cs = (man.content_scripts || []).find((c) => (c.js || []).includes("radio.js"));
const files = fs.readdirSync(ext + "/radio/dialogue").filter((f) => f.endsWith(".js")).sort();
ok(cs, "manifest.json has no content script with radio.js");
if (cs) {
  const want = ["radio/lib.js", ...files.map((f) => "radio/dialogue/" + f), "radio.js"];
  ok(JSON.stringify(cs.js) === JSON.stringify(want), `manifest.json should load ${want.join(", ")} (it loads ${cs.js.join(", ")})`);
}
const ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync(ext + "/radio/lib.js", "utf8"), ctx, { filename: "radio/lib.js" });
for (const f of files) vm.runInContext(fs.readFileSync(ext + "/radio/dialogue/" + f, "utf8"), ctx, { filename: "radio/dialogue/" + f });
const L = ctx.SBXR.LIB, D = L.data;
ok(!L.problems.length, "library problems: " + L.problems.join("; "));

// word for word
const VERBATIM = {
  lore: "77c40e9138e4ff0d35d89dc4f3ee4d4e845116aba0dceeae625a5a5eb0014da4",
  stories: "2e6fdf3a1b71a9440a5b18cb99e18198f9247dff9af86ec48f05b6b4b918d9d2",
  trivia: "5066b604e8ced039715eb008c81f55025010cfe329817538aafe2cbb0304e942",
  synthia: "29eb6ca62159786b782add1661ef02e23011fbaeee073ff8338c4276b93fa369",
  park: "236106a628260f25be7e050a9975d8a901251a671875d78104b6698f673202e5",
  react: "4f73115be1de170f43e76ba3b7122d12d3ce84266ab16a7794a33b0ddd0bc124",
};
for (const [k, h] of Object.entries(VERBATIM)) ok(D[k] && sha(D[k]) === h, `${k} has changed (it must stay word for word)`);

// needs and speakers
const src = fs.readFileSync(ext + "/radio.js", "utf8");
const nb = src.slice(src.indexOf("const NEEDS = {"), src.indexOf("const needList"));
const NEEDS = new Set([...nb.matchAll(/^\s*(\w+):\s*\(x\)/gm)].map((m) => m[1]).concat([...nb.matchAll(/[,{]\s*(\w+):\s*\(x\)/g)].map((m) => m[1])));
ok(NEEDS.size > 30, "couldn't read NEEDS from radio.js");
const WHO = new Set(["p", "c", "s", "g", "quiz", "qb", "obvious", "pause"]);
const needsOf = (n) => (Array.isArray(n) ? n : String(n).split("+")).map((s) => s.trim()).filter(Boolean);
const checkNeeds = (where, n) => { if (n) for (const k of needsOf(n)) ok(NEEDS.has(k), `${where}: unknown needs "${k}"`); };
let lines = 0, convs = 0;
for (const [cat, a] of Object.entries(L.pools)) {
  const ids = new Set();
  for (const e of a) { lines++; checkNeeds(cat, e.needs); if (e.who) ok(WHO.has(e.who), `${cat}: unknown speaker "${e.who}"`); ok(!ids.has(e.id), `${cat}: two lines share the id ${e.id}`); ids.add(e.id); if (e.humor) ok(["comedy", "classic"].includes(e.humor), `${cat}: humor must be comedy or classic`); }
}
for (const [cat, a] of Object.entries(L.convs)) {
  const ids = new Set();
  for (const c of a) { convs++; checkNeeds(cat, c.needs); for (const l of c.lines) ok(WHO.has(l.w), `${cat}: unknown speaker "${l.w}"`); ok(!ids.has(c.id), `${cat}: two conversations share the id ${c.id}`); ids.add(c.id); }
}
for (const [gk, G] of Object.entries(D.guests || {})) {
  ok(G.name && G.intro && G.hello && G.lines && G.roast, `guest ${gk} is missing a part (name, intro, hello, lines, roast)`);
  for (const k of G.know || []) checkNeeds("guests." + gk + ".know", k.needs);
}

// the planned sizes (play by play, the booth's reactions and conversation)
const n = (...cats) => cats.reduce((s, c) => s + (L.pools[c] || []).length + (L.convs[c] || []).length, 0);
const TARGET = [
  ["singles", n("pbp.1b"), 20], ["doubles", n("pbp.2b"), 20], ["triples", n("pbp.3b"), 15], ["home runs", n("pbp.hr"), 25],
  ["strikeouts", n("pbp.k"), 25], ["called strikeouts", n("pbp.kc"), 15], ["walks", n("pbp.bb"), 15], ["groundouts", n("pbp.ground"), 20],
  ["flyouts", n("pbp.fly"), 20], ["popouts", n("pbp.pop"), 15], ["lineouts", n("pbp.line"), 15], ["hit by pitch", n("pbp.hbp"), 10],
  ["double plays", n("pbp.dp"), 15], ["errors", n("pbp.miscue"), 15], ["batter intros", n("pbp.batter"), 25],
  ["inning transitions", n("pbp.endhalf", "pbp.endinn", "pbp.midinn", "pbp.newinning"), 25], ["score announcements", n("pbp.score.lead", "pbp.score.tie", "pbp.score.homer"), 20],
  ["general banter", n("banter", "banter.idle", "comedy.mack"), 75], ["network banter", n("net.banter"), 40], ["acknowledgments", n("resp.ack", "resp.agree", "resp.dry", "respC.agree"), 30],
];
for (const [what, have, want] of TARGET) ok(have >= want, `${what}: ${have} lines, the plan is at least ${want}`);

console.log(`SmallBall Radio dialogue library · ${files.length} files, ${lines} lines in ${Object.keys(L.pools).length} pools, ${convs} conversations in ${Object.keys(L.convs).length} sets`);
console.log(TARGET.map(([w, h]) => `${w} ${h}`).join(" · "));
console.log(`lore ${D.lore.length}, stories ${D.stories.length}, trivia ${D.trivia.length}: word for word ${Object.keys(VERBATIM).every((k) => D[k] && sha(D[k]) === VERBATIM[k]) ? "✓" : "✗"}`);
if (fails.length) { console.log("FAILED:\n  " + fails.join("\n  ")); process.exit(1); }
console.log("all checks passed");
