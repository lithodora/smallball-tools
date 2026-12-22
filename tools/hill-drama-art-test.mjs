// 🎭 Hold the Hill: Drama posts carry the strip picture for their score. Run: node tools/hill-drama-art-test.mjs
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert";
const root = new URL("../", import.meta.url), ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync(new URL("hold-the-hill/HoldTheHill.gs", root), "utf8"), ctx);
const card = (n) => ctx.cardOf_(ctx.dramaHead_(n) + "\n**Ann** 19, **Bob** 16\n▶ <https://play.smallball.com/games/1>").embed;
for (let n = 5; n <= 60; n++) {
  const c = card(n); assert.equal(c.image.url, "https://smallball.club/assets/drama/" + Math.min(40, n) + ".png");
  assert.ok(fs.existsSync(new URL("docs/assets/drama/" + Math.min(40, n) + ".png", root)), "picture for " + n);
  assert.match(c.title, new RegExp("DRAMA SCALE: " + n + " ")); assert.doesNotMatch(c.description, /🟥|⬜|💀 20\+/); assert.match(c.description, /^\*\*Ann/);
}
assert.equal(card(4).image, undefined);                                            // a Snoozer never gets one
assert.match(ctx.dramaHead_(18), /🟥🟥🟥🟥⬜/);                                       // plain posts keep the squares
const other = ctx.cardOf_("👑 **NEW ACE!**\n🟥🟥🟥🟥🟥 text").embed; assert.equal(other.image, undefined); assert.match(other.description, /🟥/);
// Farm posts: the 🌱 tag goes after the heading mark, so no stray "#" shows in the title
ctx.isFarm_ = () => true; const f = ctx.cardOf_(ctx.ladPost_(ctx.dramaHead_(12) + "\nx", "talk")).embed;
assert.match(f.title, /^🌱 FARM HILL · HIGH DRAMA - DRAMA SCALE: 12/); assert.match(f.image.url, /12\.png$/);
assert.equal(ctx.ladPost_("hello", ""), "🌱 **FARM HILL** · hello"); assert.equal(ctx.ladPost_("🌱 hi", ""), "🌱 hi");
console.log("Hill drama art test: all good");
