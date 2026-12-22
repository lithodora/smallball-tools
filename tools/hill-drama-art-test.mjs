// 🎭 Hold the Hill: Drama posts carry the strip picture for their score. Run: node tools/hill-drama-art-test.mjs
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert";
const root = new URL("../", import.meta.url), ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync(new URL("hold-the-hill/HoldTheHill.gs", root), "utf8"), ctx);
const card = (n) => ctx.cardOf_(ctx.dramaHead_(n) + "\n**Ann** 19, **Bob** 16\n▶ <https://play.smallball.com/games/1>").embed;
for (let n = 5; n <= 60; n++) {
  const c = card(n); assert.equal(c.image.url, "https://smallball.club/assets/drama2/" + Math.min(40, n) + ".png");
  assert.ok(fs.existsSync(new URL("docs/assets/drama2/" + Math.min(40, n) + ".png", root)), "picture for " + n);
  assert.match(c.title, new RegExp("DRAMA SCALE: " + n + " ")); assert.doesNotMatch(c.description, /🟥|⬜|💀 20\+/); assert.match(c.description, /^\*\*Ann/);
}
assert.equal(card(4).image, undefined);                                            // a Snoozer never gets one
assert.match(ctx.dramaHead_(18), /🟥🟥🟥🟥⬜/);                                       // plain posts keep the squares
const other = ctx.cardOf_("📣 **News**\n🟥🟥🟥🟥🟥 text").embed; assert.equal(other.image, undefined); assert.match(other.description, /🟥/);
// Farm posts: the 🌱 tag goes after the heading mark, so no stray "#" shows in the title
ctx.isFarm_ = () => true; const f = ctx.cardOf_(ctx.ladPost_(ctx.dramaHead_(12) + "\nx", "talk")).embed;
assert.match(f.title, /^🌱 FARM HILL · HIGH DRAMA - DRAMA SCALE: 12/); assert.match(f.image.url, /farm-12\.png$/);
assert.equal(ctx.ladPost_("hello", ""), "🌱 **FARM HILL** · hello"); assert.equal(ctx.ladPost_("🌱 hi", ""), "🌱 hi");
// the big moments, as the Hill really words them: main ladder, then the Farm (ladPost_ adds the tag and turns the Ace into the Farm Dog)
const posts = {
  ace: ["👑 **NEW ACE!** Ann takes the hill from Bob 9–4.", "👑 **THE THRONE CHANGED HANDS**\n**Ann** is the Ace"],
  shot: ["👑 **ANN CHARGES THE MOUND!**\n> ⚔️ Ann", "🔥 **THE ACE'S REVENGE!** Ann wants the hill back from Bob. x"],
  bell: ["<@&123> 🔔🔔 **THE BELL! THE MOUND IS OPEN TO EVERYONE** until <t:1:t>.", "# 🔔🔔🔔 THE FINAL BELL! THE MOUND IS OPEN TO EVERYONE UNTIL THE BUZZER\nx", "🔔 **THE FINAL BELL IS STILL RINGING.** x", "📣 **BELL CALLOUTS**\nx"],
  "": ["🔔 **The Bell rings at <t:1:t>.** For 60 minutes", "🥊 **New charge** · #4 charges #3\nx", "🔥 **THE ACE'S REVENGE!** Ann beats Bob 5–1", "🌙 **HECKLER'S WRAP**\nx", "🎰 New Ace odds: NEW ACE tonight?"] };
for (const farm of [false, true]) { ctx.isFarm_ = () => farm;
  for (const k of Object.keys(posts)) for (const t of posts[k]) { const im = ctx.cardOf_(ctx.ladPost_(t, "")).embed.image, want = !k ? undefined : farm ? "farm-" + (k === "ace" ? "dog" : k) : k;
    assert.equal(im && im.url, want && "https://smallball.club/assets/drama2/" + want + ".png", (farm ? "farm: " : "") + t); if (want) assert.ok(fs.existsSync(new URL("docs/assets/drama2/" + want + ".png", root)), want); } }
for (let n = 5; n <= 40; n++) assert.ok(fs.existsSync(new URL("docs/assets/drama2/farm-" + n + ".png", root)), "farm " + n);
console.log("Hill drama art test: all good");
