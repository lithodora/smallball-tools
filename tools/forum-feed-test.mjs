// 🗣️ The bot's /forum-feed: reads the SmallBall forums' public feed (Atom or RSS) into a short topic list.
// Run: node tools/forum-feed-test.mjs
import fs from 'node:fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../discord-bot/worker.js', import.meta.url), 'utf8');
const a = src.indexOf('const FORUM_URL ='), b = src.indexOf('async function forumFeedRoute'), forumTopics = new Function(src.slice(a, b) + '\nreturn forumTopics;')();
const U = 'https://smallball-sports.forumotion.com/';
const atom = `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom"><title>SmallBall</title><link href="${U}"/>
<entry><title>Older</title><link rel="alternate" type="text/html" href="${U}t8-mlb-lockout-2027"/><category term="Off Topic" label="Off Topic"/><updated>2026-12-04T10:38:19Z</updated><author><name>Somebody</name></author></entry>
<entry><title type="html"><![CDATA[Bugs &amp; "ideas" <b>]]></title><link href="${U}t16-baseball-suggestions-for-commish#20"/><category term="Baseball Bugs, Problems, Suggestions &amp; More"/><updated>2026-12-18T08:51:54Z</updated></entry>
<entry><title>Same topic again</title><link href="${U}t16-baseball-suggestions-for-commish#19"/><updated>2026-12-17T08:51:54Z</updated></entry>
<entry><title>Elsewhere</title><link href="https://example.com/t1-x"/><updated>2026-12-19T08:51:54Z</updated></entry></feed>`;
const L = forumTopics(atom);
assert.equal(L.length, 2); assert.equal(L[0].u, U + 't16-baseball-suggestions-for-commish'); assert.equal(L[0].t, 'Bugs & "ideas" <b>');
assert.equal(L[0].c, 'Baseball Bugs, Problems, Suggestions & More'); assert.equal(L[1].c, 'Off Topic'); assert(!JSON.stringify(L).includes('Somebody'));
const rss = `<rss><channel><item><title>Hi</title><link>${U}t20-hi</link><category domain="x">Baseball Dugout</category><pubDate>Tue, 22 Dec 2026 08:48:00 GMT</pubDate></item></channel></rss>`;
assert.deepEqual(forumTopics(rss), [{ t: 'Hi', u: U + 't20-hi', c: 'Baseball Dugout', at: '2026-12-22T08:48:00.000Z' }]);
assert.deepEqual(forumTopics('<html>down</html>'), []);
console.log('forum feed: ok');
