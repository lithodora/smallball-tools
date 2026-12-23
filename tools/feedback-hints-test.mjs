// 🔎 The feedback form's "Check this first" suggestions (docs/feedback/hints.js), against the kit's real list of switches.
// Fails when the kit has a switch the hints don't know (add a line to R there) or when a phrase brings up the wrong thing.
// usage: node tools/feedback-hints-test.mjs [kit.js]
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."); (0, eval)(fs.readFileSync(path.join(root, "docs/feedback/hints.js"), "utf8")); const H = globalThis.SBHints;
const src = fs.readFileSync(process.argv[2] || path.join(root, "club-kit/extension/kit.js"), "utf8"), i = src.indexOf("  const FEATURES = ["), list = src.slice(i, src.indexOf("\n  ];", i));
const F = [...list.matchAll(/\["(\w+)", "((?:[^"\\]|\\.)*)"/g)].map((m) => [m[1], m[2].split(/: | \(/)[0]]), off = new Set(/const OFF_TO_START = \[([^\]]*)/.exec(src)[1].match(/\w+/g));
let bad = 0; const ok = (c, m, x) => { console.log((c ? "  ok   " : "  FAIL ") + m + (c ? "" : "  -> " + JSON.stringify(x))); if (!c) bad++; };
const miss = F.map((x) => x[0]).filter((k) => !H.keys.includes(k)); ok(!miss.length, `every switch (${F.length}) has words that find it`, miss);
// as = switches changed from normal; want = the first suggestion as "key:kind", or "" for none
const set = (as = {}, fl = {}) => F.map(([k, n]) => [k, n, k in as ? as[k] : off.has(k) ? 0 : 1, off.has(k) ? 0 : 1, fl[k] || ""]);
const T = [
  ["My box scores are gone", "bug", { box: 0 }, "box:off"], ["my box scores are gone", "bug", {}, ""], ["The stat trends disappeared from my club page", "bug", { stattrends: 0 }, "stattrends:off"],
  ["I can’t find the speed buttons on a game", "bug", { spdhide: 1 }, "spdhide:hides"], ["the trainer won't go full screen", "bug", {}, "nofs:hides"], ["My record is stuck, stats not updating", "bug", { freeze: 1 }, "freeze:hides"],
  ["The chat button is in the way", "bug", {}, "cchat:offer"], ["I wish it would chime when my box score is ready", "idea", {}, "boxding:off"], ["the standings jump when I press Season", "bug", {}, ""], ["Radio will not play any sound", "bug", { radio: 0 }, "radio:off"],
  ["The standings page has no box scores, my box score button is gone", "bug", { box: 0 }, "box:off"], ["The standings are wrong and my game is not there", "bug", {}, ""], ["The trail of the camera looks odd", "bug", { trails: 0, cast: 0 }, ""], ["No sound when my box score is ready", "bug", {}, "boxding:off"],
  ["My guys hit no homers any more", "bug", {}, ""], ["The page is slow and the numbers look wrong", "bug", {}, ""], ["I pressed save and nothing happened", "bug", {}, ""], ["TP warning never came", "bug", {}, "tpalert:off"], ["the k korner only shows for the home team, not both", "idea", {}, "kboth:off"],
];
for (const [t, ty, as, want] of T) { const r = H.find(t, ty, set(as), []); ok((r[0] ? r[0].id : "") === want, `"${t}" → ${want || "nothing"}`, r); }
let r = H.find("clip that cards stopped showing", "bug", set({ grumpy: 1, clipnudge: 0 }, { clipnudge: "g" }), []); ok(r[0].kind === "grumpy" && r[0].to === false, "Grumpy Mode is named when it's the reason", r);
r = H.find("clip that cards stopped showing", "bug", set(), [["clip", "Clip that?"]]); ok(r[0] && r[0].kind === "mute" && r[0].pop === "clip", "a 🔕 muted pop-up is named", r);
r = H.find("where is the radio", "bug", set({ radio: 0 }, { radio: "na" }), []); ok(r[0] && r[0].kind === "na", "says when this edition doesn't have it", r);
ok(!H.find("My box scores are gone", "bug", [], []).length, "no switches known: stays quiet"); ok(H.newer("1.343.0", "1.346.0") && !H.newer("1.346.0", "1.346.0") && !H.newer("1.350.0", "1.346.0"), "knows an older version");
console.log(bad ? bad + " FAILED" : "all ok"); process.exit(bad ? 1 : 0);
