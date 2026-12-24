/* 📱 SBSN live relay (Cloudflare Worker + one Durable Object).
   On Air (Slip's private kit, ⚙ switch "📱 Live companion feed") POSTs a small snapshot of what's on the broadcast every
   few seconds: the score bar, the line score and box score of the game on the air, and the open Dinger lines. The SBSN
   Companion (smallball.club/sbsnlive/) reads it with GET /state. A Durable Object holds the latest snapshot in memory,
   so every viewer sees it within a second or two (KV can take up to a minute to reach other cities).

     GET  /state                         the latest snapshot, or {"live":false} when nothing has come in for 2 minutes
     POST /state  { key, state }         key = the SBSN_KEY secret (the same admin key as the bot's 🔴 Tell the Club Kits)

     GET  /room?v=<viewer>&g=<game>&s=<seq>   📺 Community Channel room (Club Kit 1.204.0+): marks this viewer as watching
                                         and answers { n: watching now, rx: crowd reactions after seq s, seq, vote, now }
     POST /room { do:'rx', v, e }        a crowd reaction (one of RX), floats over the park on every open channel
     POST /room { do:'vote-open', for, opts:[{id,away,home,tag}] }   late innings: "pick the next game" (2-3 live games)
     POST /room { do:'vote', v, for, pick }
     POST /room { do:'booth', v, g }     📻 shared radio: claim (or keep) the booth; the first kit with its radio on calls the game
     POST /room { do:'pick', v, g, side:'a'|'h' }   🔮 who-wins picks (GET with g → pk {g,a,h,mine})
     POST /room { do:'rxm', v, s, e }   🔥 react to a chat line (GET with c → crx); GET → pin (📌 set by a mod: act 'pin' text / 'unpin')
     POST /room { do:'mod', k | me+vk, act:'bench'|'unbench'|'super'|'unsuper'|'del'|'pin'|'unpin'|'mod'|'unmod', v, name, s, text }   key = Slip; me+vk = an appointed mod (no mod/unmod, can't touch mods)   🛡 mod key only (SHA-256 checked); GET &k= adds whoV + marks
     POST /room { do:'drive', v, name, leave }   🚌 one kit "drives" the channel (picks the next game); stale after 25 s, then the next kit takes over
     GET  /views?d=<days>&h=<hours>      📈 SBSN viewership history (Dec 21): Community Channel watchers + Twitch viewers and
                                        followers, sampled every 2 minutes by the cron below; days = daily peaks/averages,
                                        pts = [time, channel, twitch] for the last h hours (max 168), streams, records, goals
    POST /views { do:'goals', k, goals }  🎯 set the goals (Slip's mod key only)
    POST /room { do:'chat', v, name, text }   📺 the Community Channel's own chat (kept in this object's storage, last 200); GET /room?...&c=<cseq> answers cm: messages after cseq
     POST /room { do:'skip', v, g, on }    ⏭ skip this game: passes at half the room (at least 2; a lone viewer skips at once), then anyone picks the next
     POST /room { do:'skip-done', v, g, pick }   the picker's new game (so every kit swaps right away)
     POST /pm   { do:'hi'|'list'|'n'|'read'|'send'|'block'|'unblock'|'set'|'report', e, k, ... }   ✉️ owner-to-owner messages
                                         (e + k = the SB Alerts sign-in; the bot checks it with Tournament Central through the BOT
                                         service binding). { do:'reports'|'report-done', mk } = Slip's mod key: reported chats.
     GET  /want                          📣 "I could use some SBSN right now" (Dec 22): is Twitch live, how many are asking, and when people ask
     POST /want { v, from }              one ask per person every 2 hours, only while Twitch is off
     POST /want { do:'no', v, from }     No to a Club Kit nudge (from: npro, nhill); GET's `no` counts them next to `from`'s yeses
     POST /want { do:'note', v, p:[…], x, n }   what they'd like from SBSN (picks from WANT_PICKS, words, name); { do:'notes', key } reads them (SBSN_KEY)
     POST /club { do:'lread' }  💬 league community chat + every series' chirps, public; { do:'lme'|'lpost'|'ldel'|'lrx', e, k, x|s|em } = any league rep
     (cread/cme/chirp/cdel/crx take mu: 'CityA|CityB' instead of sid for a 📜 Matchup HQ rivalry board that never resets)
     POST /club { do:'cread', sid, s }   🗣 Series HQ chirp board, public read; { do:'cme'|'chirp'|'cdel'|'crx', e, k, sid, x|s|em } = the two teams' reps
     POST /club { do:'hi'|'poll'|'send'|'del'|'pin'|'n', e, k, t: city, s, x }   🏠 Lockout League team clubhouse chat (reps only;
                                         e + k = the League Central sign-in, checked with Tournament Central through BOT).
                                         { mk, do:'teams'|'del'|'pin', t } = Slip's mod key.
     GET  /trade                         🔁 Collector Cards trade forum: cards up for trade, posts, the last trades (cached 10 s)
     GET  /trade?b=<binder>              what trades changed in a binder: { out: [card ids traded away], in: [cards traded in] }
     GET  /trade?b=<binder>&held=1       also held: [card ids that are up for trade or in an open offer]
     POST /trade { do:'retire', cards:[10 card ids], e, k }   turn in 10 regular cards for a mini pack (only once the bot says turnin)
     POST /trade { key, do:'switch', off? } or { key, do:'mdel', id, r? }   admin key: pause or open trading; take down a post
     POST /trade { do:'me'|'name'|'up'|'down'|'post'|'reply'|'del'|'offer'|'accept'|'no'|'cancel', e, k, ... }   (e + k = SB Alerts sign-in)
                                         { mk, do:'del', id, r } = Slip's mod key: remove any post or reply.
     GET  /rips                          🃏 Rip Party feed (Dec 23): the latest finished packs, big pulls, cards people show off, party
                                         totals, the Pull of the Party vote (cached 4 s)
     POST /rips { do:'pull', b, cards:[card ids], src }   a pack is all flipped: checked against that binder before it shows
     POST /rips { do:'rx', v, id, e }    🔥 / 😱 on a pull     POST /rips { do:'vote', v, id }   Pull of the Party
     POST /rips { do:'me'|'set'|'show', e, k, on, x, c, line }   show my pulls on SBSN or not, my name, show off one card
     POST /rips { mk, do:'hide'|'pause', id, off }   Slip's mod key: take one pull off the air, or pause the whole feed
     POST /room { do:'line', v, g, who, text, ck, k }   the booth's line (text only); GET /room?...&l=<lseq> answers ln: lines after lseq

   No player data beyond what is already on the stream. Play money only. Paste into Cloudflare: see README.md. */

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
const MAX = 64 * 1024;          // a snapshot is a few KB; anything bigger is refused
const STALE = 120 * 1000;       // no update for 2 minutes = off the air

import { DurableObject } from 'cloudflare:workers';

const RX = ['🔥', '😱', '⚾', '👏', '😂', '💪'];
const VID = /^[a-z0-9]{6,20}$/;
const RXM = ['🔥', '😂', '👏', '😱'];
const VK = /^[a-z0-9]{16,40}$/;
// 👍 reactions on SmallBall's own Community chat (Slip, Dec 19: "reactions inside the SB community chat itself", kit-only).
// SmallBall's chat has no reactions, so the Club Kit keeps them here, by SmallBall's message id. Only kit users see them.
const SBRX = ['👍', '😂', '🔥', '⚾', '👏', '😮'];   // each kit's private room key: viewer ids are seen by others, this never is
// 🛡 Community Channel mods: only the SHA-256 of Slip's mod key lives here (the key itself is in his private kit only).
const MOD_HASH = '047bec4e82e2d81140e4deae4f881c35fb4c34446183b9e099c4bb67edf4d4bc';
async function modOk(k) {
  if (typeof k !== 'string' || k.length < 16 || k.length > 100) return false;
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('') === MOD_HASH;
}
async function sha(t) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join(''); }
const txt = (x, n) => String(x == null ? '' : x).replace(/[<>]/g, '').slice(0, n);

// 📈 Viewership history (Slip, Dec 21: "viewer ship history graph for SBSN Community channel and twitch. Help charge the
// chat to reach goals and share"). Every 2 minutes the cron asks the room how many are watching the Community Channel
// (kits seen in the last 40 s) and asks Twitch (same public lookup the bot's /live uses) for live viewers + followers.
// Kept in the room object's storage: 'vp:<UTC day>' = [[minute of day, channel, twitch (-1 = off air, null = unknown)]]
// for 40 days, 'vsum' = one line per day for 400 days, 'vstr' = the last 60 Twitch streams, 'vbest' = records, 'vgoals'.
const TW_LOGIN = 'smallballsportsnetwork';
const VGOALS = { ch: 10, tw: 10, twPeak: 25, fol: 60, by: '2026-12-31' };   // starting goals (twitch-stats.md, Dec 31 row); Slip can change them
async function twitchNow() {
  try {
    const r = await fetch('https://gql.twitch.tv/gql', { method: 'POST', headers: { 'Client-Id': 'kimne78kx3ncx6brgo4mv6wki5h1ko', 'content-type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ query: 'query{user(login:"' + TW_LOGIN + '"){followers{totalCount} stream{id type viewersCount title createdAt}}}' }), signal: AbortSignal.timeout(5000) });
    const j = r.ok ? await r.json() : null, u = j && j.data && j.data.user;
    if (!u) return null;
    const st = u.stream && u.stream.id && (!u.stream.type || u.stream.type === 'live') ? u.stream : null;
    return { live: !!st, n: st ? Number(st.viewersCount) || 0 : -1, fol: u.followers && Number.isFinite(u.followers.totalCount) ? u.followers.totalCount : null, title: st ? String(st.title || '').slice(0, 140) : '', since: st ? Date.parse(st.createdAt) || 0 : 0, sid: st ? String(st.id) : '' };
  } catch (e) { return null; }
}
// 📣 "I could use some SBSN right now": an ask counts for 2 hours; the when-chart covers 8 weeks; 3 at once = tell Slip
const WANT_MS = 2 * 3600e3, WANT_DAYS = 56, WANT_TELL = 3, WANT_FROM = ['hill', 'farm', 'tourney', 'kit', 'site', 'gpro', 'ghill', 'npro', 'nhill'];   // g… = the button on a live ProLeague / Hill game's page, n… = the Club Kit's "Would you watch this on Twitch right now?" nudge
const WANT_NO = ['npro', 'nhill'];   // nudges that can also be answered No
const WANT_PICKS = ['mine', 'hill', 'tourney', 'pro', 'tonight', 'dingers', 'chat', 'sched'];   // the choices on the page (their names: WP_ in docs/sbsn/want/ and WANT_PICK_ in Tournament Central)
const ET_FMT = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit' });
function etSlot(t) { const p = {}; for (const x of ET_FMT.formatToParts(new Date(t))) p[x.type] = x.value; return { w: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: Number(p.hour) % 24, d: p.year + '-' + p.month + '-' + p.day }; }
// 🃏 Rip Party (Benton, Dec 23: "Build it", on the SBSN Rip Party plan). RIP_LINES are the only words a person can put next to a
// card they show off (nothing is typed), so nothing on the broadcast needs a moderator.
const RIP_BIG = (c) => (c.g === 'dt' ? 5 : c.par === 'hawt' ? 4 : c.kind === 'gift' ? (c.g ? 3.5 : 3) : c.par === 'one' || c.one ? 2 : 0);
const RIP_RANK = (c) => RIP_BIG(c) * 100 + (c.par === 'star' ? 60 : c.par === 'gold' ? 40 : c.par === 'holo' ? 30 : c.kind === 'tour' ? 28 : c.kind === 'leg' ? 25 : c.kind === 'bat' ? 22 : c.vis ? 20 : c.par === 'sweater' ? 14 : c.par === 'dog' ? 12 : c.par === 'ref' ? 10 : 0);
const RIP_LINES = ['Look what I pulled!', 'Best card in my binder', 'Not for trade. Ever.', 'Make me an offer', 'My favorite player', 'Merry Christmas, SmallBall!'];
const RIP_RX = ['🔥', '😱'];
const RIP_RETRY = [0, 12, 35, 70, 110, 170, 240].map((x) => x * 1000);   // the bot's binder can take a minute to show a new pack everywhere
const RIP_VOTE = [Date.parse('2026-12-25T17:00:00Z'), Date.parse('2026-12-26T03:00:00Z')];   // Pull of the Party: Christmas Day, noon to 10 PM Eastern
const RIP_WATCH = [Date.parse('2026-12-24T00:00:00Z'), Date.parse('2026-12-26T05:00:00Z')];   // tell Slip if the stream drops (the whole party)
const vDay = (t) => new Date(t).toISOString().slice(0, 10);

const ELF_MS = 864e5;   // 🧝 how long an elf card waits for a partner before he goes home (docs/cards/trades.mjs has the same)
export class SbsnLive extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.v = null; this.at = 0; this.seen = new Map(); this.rx = []; this.seq = 0; this.vote = null; this.lim = new Map(); this.booth = null; this.lines = []; this.lseq = 0; this.skip = null; this.chat = null; this.cseq = 0; this.names = new Map(); this.driver = null; this.mods = null; this.cdel = []; this.picks = new Map(); this.vkb = new Map(); }
  // 📺 The Community Channel's room (its own object, "room"): who's watching (seen in the last 40 s), the last few seconds of
  // crowd reactions, and the next-game vote. Memory only: a restart just empties the room.
  limit(k, max, ms) {
    const now = Date.now(), L = (this.lim.get(k) || []).filter((t) => now - t < ms);
    if (L.length >= max) { this.lim.set(k, L); return false; }
    L.push(now); this.lim.set(k, L); if (this.lim.size > 5000) this.lim.clear(); return true;
  }
  boothOk() { return this.booth && Date.now() - this.booth.at < 16000 ? this.booth : null; }   // kits beat every 6 s: a booth that vanishes is replaced within ~16 s
  roomOut(since, lsince) {
    const now = Date.now();
    for (const [k, x] of this.seen) if (now - x > 40000) this.seen.delete(k);
    this.rx = this.rx.filter((r) => now - r.t < 15000);
    const vt = this.vote && now < this.vote.ends + 10 * 60000 ? this.vote : null;
    let vote = null;
    if (vt) { const c = {}; for (const p of Object.values(vt.by)) c[p] = (c[p] || 0) + 1; vote = { for: vt.for, ends: vt.ends, opts: vt.opts.map((o) => Object.assign({ n: c[o.id] || 0 }, o)) }; }
    this.lines = this.lines.filter((l) => now - l.t < 120000);
    const b = this.boothOk();
    for (const k of this.names.keys()) if (!this.seen.has(k)) this.names.delete(k);
    const who = [...new Set([...this.names.values()])].slice(0, 40);
    let skip = null, sk = this.skip;
    if (sk && now - (sk.passAt || sk.at) > 5 * 60000) sk = this.skip = null;
    if (sk) { const need = this.seen.size <= 1 ? 1 : Math.max(2, Math.ceil(this.seen.size / 2)), n = Object.keys(sk.by).filter((v) => this.seen.has(v)).length;
      if (!sk.passAt && n >= need) sk.passAt = now;
      skip = { g: sk.g, n, need, pass: !!sk.passAt, passAt: sk.passAt || 0, done: sk.done || 0, by: Object.keys(sk.by).slice(0, 50) }; }
    const dr = this.driver && now - this.driver.at < 25000 ? this.driver : null;
    return { driver: dr ? { v: dr.v, name: dr.name, since: dr.since, s: !!dr.s } : null, who, skip, n: this.seen.size, seq: this.seq, rx: this.rx.filter((r) => r.s > since).map((r) => [r.s, r.e, r.v]), vote, booth: b ? { v: b.v, g: b.g, at: b.at } : null, lseq: this.lseq,
      ln: lsince == null ? [] : this.lines.filter((l) => l.s > lsince).slice(-20).map((l) => ({ s: l.s, g: l.g, who: l.who, text: l.text, ck: l.ck, k: l.k, t: l.t })), now };
  }
  async chatLoad() {
    if (this.chat) return;
    try { const c = this.ctx && this.ctx.storage ? await this.ctx.storage.get('chat') : null; this.chat = Array.isArray(c) ? c : []; } catch (e) { this.chat = []; }
    this.cseq = this.chat.length ? this.chat[this.chat.length - 1].s : 0;
  }
  // 🚫 benched viewers (can watch and chat, can't drive, skip or vote) and ⭐ super drivers (take the wheel whenever they're
  // watching, skip without a vote), by viewer id; kept in the object's storage. Set only with the mod key.
  async modsLoad() {
    if (this.mods) return;
    try { const m = this.ctx && this.ctx.storage ? await this.ctx.storage.get('mods') : null; this.mods = m && typeof m === 'object' ? { b: m.b || {}, s: m.s || {}, pin: m.pin || null, m: m.m || {}, root: m.root || '' } : { b: {}, s: {}, pin: null, m: {}, root: '' }; } catch (e) { this.mods = { b: {}, s: {} }; }
    try { const d = this.ctx && this.ctx.storage ? await this.ctx.storage.get('cdel') : null; this.cdel = Array.isArray(d) ? d : []; } catch (e) { this.cdel = []; }
    try { const pk = this.ctx && this.ctx.storage ? await this.ctx.storage.get('picks') : null; if (pk && typeof pk === 'object') for (const [g, P] of Object.entries(pk)) this.picks.set(Number(g), P); } catch (e) {}
  }
  async modsSave() { try { if (this.ctx && this.ctx.storage) { await this.ctx.storage.put('mods', this.mods); await this.ctx.storage.put('cdel', this.cdel); } } catch (e) {} }
  isSuper(v) { return !!(this.mods && (Object.prototype.hasOwnProperty.call(this.mods.s, v) || Object.prototype.hasOwnProperty.call(this.mods.m, v))); }
  // 🛡 an appointed mod: the viewer id Slip appointed, asking with that kit's own private key (vk)
  isModV(v, vk) { const x = this.mods && Object.prototype.hasOwnProperty.call(this.mods.m, v) ? this.mods.m[v] : null; return !!(x && x.vk && VK.test(vk || '') && x.vk === vk); }
  isModMark(v) { return !!(this.mods && (Object.prototype.hasOwnProperty.call(this.mods.m, v) || (this.mods.root && this.mods.root === v))); }
  isBench(v) { return !!(this.mods && Object.prototype.hasOwnProperty.call(this.mods.b, v)); }
  chatOut(since) { return (this.chat || []).filter((m) => m.s > since).slice(-60); }
  // 📈 a line from SBSN itself in the 📺 Channel chat (records and goals), so the room sees it and shares it
  async sbsnSay(text) {
    await this.chatLoad();
    const m = { s: ++this.cseq, v: 'sbsnbot', name: '📈 SBSN', text: txt(text, 280), t: Date.now(), sys: 1 }; this.chat.push(m); if (this.chat.length > 200) this.chat.splice(0, this.chat.length - 200);
    try { await this.ctx.storage.put('chat', this.chat); } catch (e) {}
  }
  async vTick() {   // the cron, every 2 minutes (room object only)
    const S = this.ctx.storage, now = Date.now();
    for (const [k, x] of this.seen) if (now - x > 40000) this.seen.delete(k);
    const ch = this.seen.size, tw = await twitchNow(), tn = tw ? tw.n : null, d = vDay(now), mi = Math.floor((now % 864e5) / 60000);
    const pk = 'vp:' + d, P = (await S.get(pk)) || []; P.push([mi, ch, tn]); await S.put(pk, P);
    const sum = (await S.get('vsum')) || {}, D = sum[d] || (sum[d] = { cP: 0, cS: 0, cK: 0, tP: 0, tS: 0, tK: 0, f: null, f0: null, n: 0 });
    D.n++; if (ch > 0) { D.cK++; D.cS += ch; } if (ch > D.cP) D.cP = ch;
    if (tn != null && tn >= 0) { D.tK++; D.tS += tn; if (tn > D.tP) D.tP = tn; }
    if (tw && tw.fol != null) { D.f = tw.fol; if (D.f0 == null) D.f0 = tw.fol; }
    const days = Object.keys(sum).sort(); for (const k of days.slice(0, Math.max(0, days.length - 400))) delete sum[k];
    await S.put('vsum', sum);
    // 🔴 Twitch streams: one row per broadcast (start, end, peak, average)
    if (tw && tw.live) {
      const L = (await S.get('vstr')) || []; let r = L.find((x) => x.id === tw.sid);
      if (!r) { r = { id: tw.sid, a: tw.since || now, b: now, pk: 0, s: 0, k: 0, title: tw.title }; L.push(r); if (L.length > 60) L.splice(0, L.length - 60); }
      r.b = now; r.s += tn; r.k++; if (tn > r.pk) r.pk = tn; if (tw.title) r.title = tw.title; if (tw.fol != null) { if (r.f0 == null) r.f0 = tw.fol; r.f = tw.fol; }
      await S.put('vstr', L);
    }
    // 🎉 records and goals → a line in the Channel chat (at most one of each kind every 6 hours)
    const best = (await S.get('vbest')) || { c: { n: 0, t: 0 }, t: { n: 0, t: 0 }, said: {} }, G = Object.assign({}, VGOALS, (await S.get('vgoals')) || {}); best.said = best.said || {};
    const say = async (key, text) => { if (now - (best.said[key] || 0) > 6 * 3600e3) { best.said[key] = now; await this.sbsnSay(text); } };
    if (ch > best.c.n) { const was = best.c.n; best.c = { n: ch, t: now }; if (was >= 3) await say('crec', '🎉 New Community Channel record: ' + ch + ' watching together! Share the channel and push it higher.'); }
    if (tn != null && tn > best.t.n) { const was = best.t.n; best.t = { n: tn, t: now }; if (was >= 3) await say('trec', '🎉 SBSN on Twitch just set a record: ' + tn + ' viewers! twitch.tv/' + TW_LOGIN); }
    if (G.ch && ch >= G.ch) await say('cgoal', '🎯 Goal reached: ' + ch + ' watching the Community Channel (goal ' + G.ch + ')! Thanks for sharing.');
    if (G.tw && tn != null && tn >= G.tw) await say('tgoal', '🎯 Goal reached on Twitch: ' + tn + ' viewers (goal ' + G.tw + ')!');
    if (G.fol && tw && tw.fol != null && tw.fol >= G.fol) await say('fgoal', '🎯 SBSN hit ' + tw.fol + ' Twitch followers (goal ' + G.fol + ')! Thank you.');
    await S.put('vbest', best);
    // forget points older than 40 days
    if (!this.vSwept || now - this.vSwept > 864e5) { this.vSwept = now; const all = await S.list({ prefix: 'vp:', limit: 500 }), cut = vDay(now - 40 * 864e5), old = [...all.keys()].filter((k) => k.slice(3) < cut); for (let j = 0; j < old.length; j += 128) await S.delete(old.slice(j, j + 128)); }
    if (now >= RIP_WATCH[0] && now < RIP_WATCH[1]) await this.ripWatch(now, tw).catch(() => {});
    this.vLast = { t: now, ch, tw: tn, fol: tw ? tw.fol : null, live: tw ? tw.live : null, title: tw ? tw.title : '' };
  }
  async views(req) {
    const url = new URL(req.url), S = this.ctx.storage, now = Date.now();
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    if (req.method === 'POST') {
      let o = null; try { o = await req.json(); } catch (_) {}
      if (!o || o.do !== 'goals' || !(await modOk(o.k))) return J({ ok: false, error: 'Mod key needed.' }, 403);
      const g = o.goals || {}, G = Object.assign({}, VGOALS, (await S.get('vgoals')) || {});
      for (const k of ['ch', 'tw', 'twPeak', 'fol']) if (k in g) { const n = Math.round(Number(g[k])); if (Number.isFinite(n) && n >= 0 && n < 1e6) G[k] = n; }
      if (typeof g.by === 'string' && /^\d{4}-\d\d-\d\d$/.test(g.by)) G.by = g.by;
      await S.put('vgoals', G); return J({ ok: true, goals: G });
    }
    const nd = Math.min(400, Math.max(1, Number(url.searchParams.get('d')) || 60)), nh = Math.min(168, Math.max(1, Number(url.searchParams.get('h')) || 48));
    const sum = (await S.get('vsum')) || {}, cut = vDay(now - nd * 864e5);
    const days = Object.keys(sum).sort().filter((k) => k >= cut).map((k) => { const D = sum[k]; return { d: k, cP: D.cP, cA: D.cK ? Math.round((D.cS / D.cK) * 10) / 10 : 0, cH: Math.round(D.cS * 2 / 60 * 10) / 10, tP: D.tP, tA: D.tK ? Math.round((D.tS / D.tK) * 10) / 10 : 0, tL: D.tK * 2, f: D.f, fN: D.f != null && D.f0 != null ? D.f - D.f0 : null }; });
    const pts = [], t0 = now - nh * 3600e3;
    for (let t = t0 - 864e5; t <= now + 864e5; t += 864e5) { const d = vDay(t), dt = Date.parse(d + 'T00:00:00Z'); for (const [m, c, w] of (await S.get('vp:' + d)) || []) { const at = dt + m * 60000; if (at >= t0 && at <= now) pts.push([at, c, w]); } }
    const best = (await S.get('vbest')) || null, G = Object.assign({}, VGOALS, (await S.get('vgoals')) || {});
    const streams = ((await S.get('vstr')) || []).slice(-30).map((r) => ({ a: r.a, b: r.b, pk: r.pk, avg: r.k ? Math.round((r.s / r.k) * 10) / 10 : 0, fol: r.f != null && r.f0 != null ? r.f - r.f0 : null, title: r.title || '' }));
    for (const [k, x] of this.seen) if (now - x > 40000) this.seen.delete(k);
    const last = this.vLast || null;
    return J({ ok: true, now: { t: now, ch: this.seen.size, tw: last ? last.tw : null, live: last ? last.live : null, fol: last ? last.fol : (days.length ? days[days.length - 1].f : null), title: last ? last.title : '' }, goals: G, best: best ? { c: best.c, t: best.t } : null, days, pts, streams, every: 2 });
  }
  async room(req) {
    const url = new URL(req.url), now = Date.now(), ip = req.headers.get('x-ip') || '?';
    await this.chatLoad(); await this.modsLoad();
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    if (req.method === 'GET') {
      const v = url.searchParams.get('v') || '';
      if (url.searchParams.get('peek') === '1') {   // 📣 the kit's nudge outside the channel: how many are watching and who drives, without joining the room
        const o = this.roomOut(0, null), d = o.driver || null;
        return J({ n: o.n || 0, driver: d ? { name: d.name || '' } : null }, 200);
      }
      if (VID.test(v) && (this.seen.has(v) || this.seen.size < 5000) && this.limit('h:' + ip, 40, 60000)) {
        this.seen.set(v, now);   // 👀 who's watching: the name the kit sends (its SmallBall owner name), or none = "a fan"
        const nm = String(url.searchParams.get('nm') || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
        if (nm) this.names.set(v, nm); else if (url.searchParams.get('anon') === '1') this.names.delete(v);   // a check-in without a name keeps the last one (Dec 15: a viewer showed as 'a fan' right after joining by name); only 'Show me as a fan' clears it
        const vk = url.searchParams.get('vk') || ''; if (VK.test(vk) && !this.vkb.has(v)) { this.vkb.set(v, vk); if (this.vkb.size > 10000) this.vkb.clear(); }
      }
      const l = url.searchParams.get('l');
      const out = this.roomOut(Number(url.searchParams.get('s')) || 0, l == null ? null : Number(l) || 0), c = url.searchParams.get('c');
      out.cseq = this.cseq; if (c != null) { out.cm = this.chatOut(Number(c) || 0); out.cdel = this.cdel.slice(-100);
        // 🔥 reactions on the last 80 chat lines: [line, {emoji: count}, [the emoji this viewer gave]]
        out.crx = this.chat.slice(-80).filter((m) => m.r && Object.keys(m.r).length).map((m) => [m.s, Object.fromEntries(Object.entries(m.r).map(([e, L]) => [e, L.length])), Object.keys(m.r).filter((e) => m.r[e].includes(v))]); }
      out.pin = this.mods.pin || null;
      { const g = Number(url.searchParams.get('g')) || 0, P = this.picks.get(g);   // 🔮 who-wins picks for the channel's game
        if (g) { let a = 0, h = 0; if (P) for (const x of Object.values(P.by)) x === 'a' ? a++ : h++; out.pk = { g, a, h, mine: (P && P.by[v]) || '' }; } }
      const master = !!(url.searchParams.get('k') && await modOk(url.searchParams.get('k'))), amod = VID.test(v) && this.isModV(v, url.searchParams.get('vk'));
      if (master && VID.test(v) && this.mods.root !== v) { this.mods.root = v; await this.modsSave(); }
      if (VID.test(v)) out.me = { b: this.isBench(v), s: this.isSuper(v), m: amod };
      if (master || amod) {   // 🛡 the mod's list: every viewer with their id and marks (m = appointed mod; only the key can appoint)
        out.mod = true; out.master = master;
        out.whoV = [...this.seen.keys()].slice(0, 100).map((x) => ({ v: x, name: this.names.get(x) || '', b: this.isBench(x), s: Object.prototype.hasOwnProperty.call(this.mods.s, x), m: Object.prototype.hasOwnProperty.call(this.mods.m, x), r: x === this.mods.root }));
        out.marks = { b: Object.entries(this.mods.b).map(([x, n]) => ({ v: x, name: n })), s: Object.entries(this.mods.s).map(([x, n]) => ({ v: x, name: n })), m: Object.entries(this.mods.m).map(([x, o]) => ({ v: x, name: (o && o.name) || '' })) };
      }
      return J(out);
    }
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || typeof o !== 'object') return J({ error: 'Bad request.' }, 400);
    if (o.do === 'rx') {
      if (!VID.test(o.v || '') || RX.indexOf(o.e) < 0) return J({ error: 'Bad reaction.' }, 400);
      if (!this.limit('r:' + o.v, 3, 2000) || !this.limit('ri:' + ip, 8, 3000)) return J({ ok: false, slow: true }, 429);
      this.rx.push({ s: ++this.seq, e: o.e, v: o.v, t: now }); if (this.rx.length > 200) this.rx.splice(0, this.rx.length - 200);
      return J({ ok: true, seq: this.seq });
    }
    if (o.do === 'vote-open') {
      const f = Number(o.for), opts = (Array.isArray(o.opts) ? o.opts : []).map((x) => ({ id: Number(x && x.id), away: txt(x && x.away, 40), home: txt(x && x.home, 40), tag: txt(x && x.tag, 60) }))
        .filter((x, i, L) => Number.isInteger(x.id) && x.id >= 1000 && x.id !== f && L.findIndex((y) => y.id === x.id) === i).slice(0, 3);
      if (!Number.isInteger(f) || f < 1000 || opts.length < 2) return J({ error: 'Bad vote.' }, 400);
      if (this.vote && this.vote.for === f && now < this.vote.ends) return J({ ok: false, vote: this.roomOut(this.seq).vote });
      if (!this.limit('vo:' + ip, 6, 3600e3)) return J({ ok: false, slow: true }, 429);
      this.vote = { for: f, opts, by: {}, ips: {}, at: now, ends: now + 20 * 60000 };
      return J({ ok: true, vote: this.roomOut(this.seq).vote });
    }
    if (o.do === 'vote') {
      const vt = this.vote, pick = Number(o.pick);
      if (!vt || vt.for !== Number(o.for) || now > vt.ends || !VID.test(o.v || '') || !vt.opts.some((x) => x.id === pick)) return J({ error: 'That vote is closed.' }, 400);
      const L = vt.ips[ip] || (vt.ips[ip] = []);
      if (L.indexOf(o.v) < 0) { if (L.length >= 3) return J({ ok: false, slow: true }, 429); L.push(o.v); }
      if (this.isBench(o.v)) return J({ ok: false, error: 'Benched.' }, 403);
      vt.by[o.v] = pick;
      return J({ ok: true, vote: this.roomOut(this.seq).vote });
    }
    if (o.do === 'drive') {
      if (!VID.test(o.v || '') || !this.limit('d:' + o.v, 12, 60000)) return J({ ok: false }, 429);
      const dr = this.driver && now - this.driver.at < 25000 ? this.driver : null, sup = this.isSuper(o.v) || (o.k ? await modOk(o.k) : false);
      if (this.isBench(o.v)) { if (dr && dr.v === o.v) this.driver = null; const c0 = this.driver && now - this.driver.at < 25000 ? this.driver : null; return J({ ok: false, benched: true, driver: c0 ? { v: c0.v, name: c0.name, since: c0.since, s: !!c0.s } : null }); }
      const name = String(o.name || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
      if (o.leave === true) { if (dr && dr.v === o.v) this.driver = null; }
      else if (!dr || dr.v === o.v || (sup && !dr.s)) this.driver = { v: o.v, name, s: sup, at: now, since: dr && dr.v === o.v ? dr.since : now };
      const cur = this.driver && now - this.driver.at < 25000 ? this.driver : null;
      return J({ ok: true, driver: cur ? { v: cur.v, name: cur.name, since: cur.since, s: !!cur.s } : null });
    }
    if (o.do === 'chat') {   // 📺 Community Channel chat: plain text, 280 chars, 4 per 10 s per viewer, 20 a minute per address
      const clean = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
      const text = clean(o.text, 280), name = clean(o.name, 24) || 'Guest';
      if (!VID.test(o.v || '')) return J({ error: 'Bad viewer.' }, 400);
      if (!text) return J({ ok: false, error: 'Say something first.' }, 400);
      if (!this.limit('c:' + o.v, 4, 10000) || !this.limit('ci:' + ip, 20, 60000)) return J({ ok: false, error: 'Slow down a little.' }, 429);
      const m = { s: ++this.cseq, v: o.v, name, text, t: now }; this.chat.push(m); if (this.chat.length > 200) this.chat.splice(0, this.chat.length - 200);
      try { if (this.ctx && this.ctx.storage) await this.ctx.storage.put('chat', this.chat); } catch (e) {}
      return J({ ok: true, m, cseq: this.cseq });
    }
    if (o.do === 'pick') {   // 🔮 one who-wins pick per viewer per game (change it until the kit closes picks)
      const g = Number(o.g) || 0;
      if (!VID.test(o.v || '') || g < 1000 || (o.side !== 'a' && o.side !== 'h')) return J({ error: 'Bad pick.' }, 400);
      if (this.isBench(o.v)) return J({ ok: false, error: 'Benched.' }, 403);
      if (!this.limit('p:' + o.v, 10, 60000) || !this.limit('pi:' + ip, 60, 60000)) return J({ ok: false }, 429);
      let P = this.picks.get(g); if (!P) { P = { by: {}, at: now }; this.picks.set(g, P); if (this.picks.size > 30) this.picks.delete(this.picks.keys().next().value); }
      if (Object.keys(P.by).length < 2000 || P.by[o.v]) P.by[o.v] = o.side;
      try { if (this.ctx && this.ctx.storage) await this.ctx.storage.put('picks', Object.fromEntries([...this.picks.entries()].slice(-10))); } catch (e) {}
      let a = 0, h = 0; for (const x of Object.values(P.by)) x === 'a' ? a++ : h++;
      return J({ ok: true, pk: { g, a, h, mine: P.by[o.v] } });
    }
    if (o.do === 'rxm') {   // 🔥 react to a chat line (tap again to take it back)
      if (!VID.test(o.v || '') || RXM.indexOf(o.e) < 0) return J({ error: 'Bad reaction.' }, 400);
      if (!this.limit('x:' + o.v, 10, 10000) || !this.limit('xi:' + ip, 40, 10000)) return J({ ok: false }, 429);
      const m = this.chat.find((x) => x.s === Number(o.s)); if (!m) return J({ ok: false, error: 'No such line.' }, 404);
      m.r = m.r || {}; const L = m.r[o.e] || (m.r[o.e] = []), i = L.indexOf(o.v);
      if (i >= 0) L.splice(i, 1); else if (L.length < 500) L.push(o.v);
      if (!L.length) delete m.r[o.e];
      try { if (this.ctx && this.ctx.storage) await this.ctx.storage.put('chat', this.chat); } catch (e) {}
      return J({ ok: true, s: m.s, r: Object.fromEntries(Object.entries(m.r).map(([e, X]) => [e, X.length])) });
    }
    if (o.do === 'skip') {   // ⏭ one vote per viewer per game; taking it back is allowed until it passes
      const g = Number(o.g) || 0; if (!g || !this.limit('k:' + o.v, 10, 60000)) return J({ ok: false }, 429);
      if (this.isBench(o.v)) return J({ ok: false, error: 'Benched.' }, 403);
      if (!this.skip || this.skip.g !== g) this.skip = { g, by: {}, at: now, passAt: 0, done: 0 };
      if (!this.skip.passAt) { if (o.on === false) delete this.skip.by[o.v]; else { this.skip.by[o.v] = now; if (this.isSuper(o.v) || (o.k && await modOk(o.k))) this.skip.passAt = now; } }
      return J({ ok: true, skip: this.roomOut(this.seq).skip });
    }
    if (o.do === 'skip-done') {
      const g = Number(o.g) || 0, pk = Number(o.pick) || 0;
      if (this.skip && this.skip.g === g && this.skip.passAt && pk && !this.skip.done) this.skip.done = pk;
      return J({ ok: true, skip: this.roomOut(this.seq).skip });
    }
    if (o.do === 'mod') {   // 🛡 mod actions, key only: bench / unbench / super / unsuper a viewer id, del a chat line
      if (!this.limit('m:' + ip, 60, 60000)) return J({ ok: false }, 429);
      const master = await modOk(o.k), amod = this.isModV(o.me, o.vk);
      if (!master && !amod) return J({ ok: false, error: 'Not a mod.' }, 403);
      const v = String(o.v || ''), nm = txt(o.name, 24), a = o.act;
      if (['bench', 'unbench', 'super', 'unsuper', 'mod', 'unmod'].includes(a) && !VID.test(v)) return J({ error: 'Bad viewer.' }, 400);
      if (!master && (a === 'mod' || a === 'unmod')) return J({ ok: false, error: 'Only Slip can appoint mods.' }, 403);
      if (!master && ['bench', 'unbench', 'super', 'unsuper'].includes(a) && this.isModMark(v)) return J({ ok: false, error: 'Mods can\'t change another mod.' }, 403);
      if (a === 'mod') { const tvk = this.vkb.get(v); if (!tvk) return J({ ok: false, error: 'They need to update their Club Kit (and have the channel open) first.' }, 409); this.mods.m[v] = { name: nm || this.names.get(v) || '', vk: tvk }; delete this.mods.b[v]; }
      else if (a === 'unmod') delete this.mods.m[v];
      else
      if (a === 'bench') { this.mods.b[v] = nm || this.names.get(v) || ''; delete this.mods.s[v]; if (this.driver && this.driver.v === v) this.driver = null; if (this.skip && this.skip.by[v] && !this.skip.passAt) delete this.skip.by[v]; }
      else if (a === 'unbench') delete this.mods.b[v];
      else if (a === 'super') { this.mods.s[v] = nm || this.names.get(v) || ''; delete this.mods.b[v]; }
      else if (a === 'unsuper') { delete this.mods.s[v]; if (this.driver && this.driver.v === v) this.driver.s = false; }
      else if (a === 'pin') { const t = String(o.text || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200); this.mods.pin = t ? { text: t, t: now } : null; }
      else if (a === 'unpin') this.mods.pin = null;
      else if (a === 'del') { const s0 = Number(o.s) || 0, i = this.chat.findIndex((m) => m.s === s0); if (i < 0) return J({ ok: false, error: 'No such line.' }, 404); this.chat.splice(i, 1); this.cdel.push(s0); if (this.cdel.length > 200) this.cdel.splice(0, this.cdel.length - 200); try { if (this.ctx && this.ctx.storage) await this.ctx.storage.put('chat', this.chat); } catch (e) {} }
      else return J({ error: 'Unknown mod action.' }, 400);
      await this.modsSave();
      return J({ ok: true, cdel: this.cdel.slice(-100) });
    }
    if (o.do === 'booth') {   // 📻 the first kit with its radio on is the booth; it keeps it while it checks in (every ~10 s)
      if (!VID.test(o.v || '')) return J({ error: 'Bad viewer.' }, 400);
      const b = this.boothOk();
      if (o.leave === true) { if (b && b.v === o.v) this.booth = null; }
      else if (!b || b.v === o.v) this.booth = { v: o.v, g: Number(o.g) || 0, at: now };
      const cur = this.boothOk(); return J({ ok: true, booth: cur ? { v: cur.v, g: cur.g, at: cur.at } : null });
    }
    if (o.do === 'line') {
      const b = this.boothOk();
      if (!b || b.v !== o.v) return J({ ok: false, error: 'Not the booth.' }, 409);
      if (!this.limit('l:' + o.v, 4, 3000) || !this.limit('lh:' + ip, 400, 3600e3)) return J({ ok: false, slow: true }, 429);
      const text = txt(o.text, 400).trim(); if (!text) return J({ error: 'Empty line.' }, 400);
      b.at = now; b.g = Number(o.g) || b.g;
      this.lines.push({ s: ++this.lseq, g: Number(o.g) || 0, who: txt(o.who, 24), text, ck: Number(o.ck) || 0, k: txt(o.k, 16), t: now });
      if (this.lines.length > 60) this.lines.splice(0, this.lines.length - 60);
      return J({ ok: true, s: this.lseq });
    }
    return J({ error: 'Unknown action.' }, 400);
  }
  // ✉️ Owner-to-owner messages (Slip, Dec 15): the "post office" object ("pm"). Every request carries the owner's SB Alerts
  // sign-in (email + key from smallball.club/alerts); the bot asks Tournament Central if it's real (once a week per key).
  // Chats are club to club ("Dave · #512338"); a club belongs to the first signed-in email that claims it (a claim from the
  // Club Kit, which reads SmallBall's own club list, beats one from the web inbox, which only has the clubs typed into SB Alerts).
  // Messages to a club nobody has claimed yet wait for 30 days. Text only, 500 characters, kept 90 days.
  async pmAuth(o) {
    const e = String(o.e || '').trim().toLowerCase().slice(0, 160), k = String(o.k || '').slice(0, 160);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) || k.length < 8) return { err: 'Sign in with your SB Alerts email first.' };
    const h = await sha(e + '|' + k), now = Date.now();
    this.pmOk = this.pmOk || new Map();
    const hit = this.pmOk.get(e);
    if (hit && hit.h === h && now - hit.at < 7 * 864e5) return { e, clubs: hit.clubs };
    const st = await this.ctx.storage.get('ok:' + e);
    if (st && st.h === h && now - st.at < 7 * 864e5) { this.pmOk.set(e, st); return { e, clubs: st.clubs || [] }; }
    if (!this.limit('au:' + e, 6, 3600e3)) return { err: 'Too many sign-in checks. Try again in an hour.' };
    let me = null;
    try {
      const body = JSON.stringify({ do: 'me', city: 'alerts:', email: e, k });
      const init = { method: 'POST', headers: { 'content-type': 'application/json' }, body };
      const r = this.env && this.env.BOT ? await this.env.BOT.fetch('https://smallball-bot/league/web', init) : await fetch('https://smallball-bot.bamafan425.workers.dev/league/web', init);
      me = await r.json();
    } catch (x) { me = null; }
    if (!me) return { err: 'Couldn\'t check your sign-in just now. Try again in a minute.' };
    if (!me.ok || String(me.email || '').toLowerCase() !== e) return { err: 'Sign in again: ' + String((me && me.error) || 'that sign-in didn\'t check out.'), out: true };
    const rec = { h, at: now, clubs: (Array.isArray(me.clubs) ? me.clubs : []).map((c) => String(c).replace(/\D/g, '')).filter((c) => c.length >= 3).slice(0, 40) };
    this.pmOk.set(e, rec); await this.ctx.storage.put('ok:' + e, rec);
    return { e, clubs: rec.clubs };
  }
  // 📲📧 new-message alert (Dec 15, Slip: "Yeah Phone/Email"): hand it to the bot over the BOT service binding (no secret to
  // keep here); the bot checks the sender's sign-in and Tournament Central sends the phone push / email by each owner's
  // SB Alerts settings (letter p). Waits at most 3 s, never blocks or fails the send.
  async pmNotify(n) {
    if (!this.env || !this.env.BOT) return;
    try {
      const r = this.env.BOT.fetch('https://smallball-bot/pm/note', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(n) });
      await Promise.race([r, new Promise((ok) => setTimeout(ok, 3000))]);
    } catch (_) {}
  }
  async pmUser(e) { return (await this.ctx.storage.get('u:' + e)) || { e, n: '', clubs: [], who: 'any', bl: [], t: 0 }; }
  pmTk(a, b) { return Number(a) < Number(b) ? a + '-' + b : b + '-' + a; }
  pmPrune(th, now) {   // 90 days for everything; 30 days for messages still waiting on a club nobody has claimed
    const before = th.m.length;
    th.m = th.m.filter((m) => now - m.t < 90 * 864e5 && !(m.w && now - m.t > 30 * 864e5));
    return th.m.length !== before;
  }
  async pm(req) {
    const now = Date.now(), ip = req.headers.get('x-ip') || '?';
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    if (req.method !== 'POST') return J({ ok: true, what: 'SmallBall owner messages' });
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || typeof o !== 'object') return J({ error: 'Bad request.' }, 400);
    if (!this.limit('pi:' + ip, 120, 60000)) return J({ ok: false, error: 'Slow down a little.' }, 429);
    const S = this.ctx.storage, cid = (x) => String(x == null ? '' : x).replace(/\D/g, '').slice(0, 12);
    const clean = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
    // 🛡 Slip's mod key (same key and fingerprint as the Community Channel): the reported chats, newest first
    if (o.do === 'reports' || o.do === 'report-done') {
      if (!(await modOk(o.mk))) return J({ ok: false, error: 'Not a mod.' }, 403);
      const R = (await S.get('reports')) || [];
      if (o.do === 'report-done') { const i = R.findIndex((r) => r.id === o.id); if (i >= 0) { R.splice(i, 1); await S.put('reports', R); } return J({ ok: true }); }
      const out = [];
      for (const r of R.slice(-50).reverse()) { const th = await S.get('th:' + r.tk); out.push(Object.assign({}, r, { msgs: th ? th.m.slice(-40).map((m) => ({ f: m.f, x: m.x, t: m.t })) : [], names: th ? th.nm : {} })); }
      return J({ ok: true, reports: out });
    }
    const A = await this.pmAuth(o); if (A.err) return J({ ok: false, error: A.err, out: !!A.out }, A.out ? 401 : 200);
    const e = A.e, U = await this.pmUser(e);
    this.pmOn = this.pmOn || new Map(); if (['list', 'read', 'send'].includes(o.do)) this.pmOn.set(e, now);   // has Messages open (no alert while they're reading)
    const mine = new Set(U.clubs);
    const saveU = async () => { U.t = now; await S.put('u:' + e, U); };
    // the clubs this sign-in may use: claimed by this email
    if (o.do === 'hi') {   // sign in: claim clubs (from the kit: SmallBall's own list; from the web inbox: the SB Alerts clubs)
      const kit = o.kit === true, want = kit ? (Array.isArray(o.clubs) ? o.clubs : []) : A.clubs.map((id) => ({ id }));
      const taken = [];
      U.n = clean(o.name, 24) || U.n || '';
      for (const c of want.slice(0, 40)) {
        const id = cid(c && c.id); if (id.length < 3) continue;
        const C = await S.get('c:' + id), s = kit ? 2 : 1, nm = clean(c && c.n, 40);
        if (!C || C.e === e || (C.s || 1) < s) {
          if (C && C.e !== e) { const V = await this.pmUser(C.e); V.clubs = V.clubs.filter((x) => x !== id); await S.put('u:' + C.e, V); }
          await S.put('c:' + id, { e, s: Math.max(s, C && C.e === e ? C.s || 1 : 0), n: nm || (C && C.n) || '', o: U.n, at: now });
          if (!mine.has(id)) { mine.add(id); U.clubs.push(id); }
        } else taken.push(id);
      }
      if (taken.length) { const T = (await S.get('taken')) || []; T.push({ e: e.replace(/(.).*@/, '$1…@'), clubs: taken, t: now }); await S.put('taken', T.slice(-100)); }
      await saveU();
      return J({ ok: true, me: { name: U.n, clubs: U.clubs, who: U.who, bl: U.bl.length }, taken });
    }
    const myClubs = U.clubs.slice(0, 40);
    // 👥 owner to owner (Slip, Dec 15: "Combine multiple chats into just a single chat owner to owner, not team to team"):
    // messages are still kept per club pair, but every chat with the same owner (all the clubs that email has claimed) shows
    // as one chat. A club nobody has claimed is its own owner until someone does.
    const partner = async (club) => { const C = await S.get('c:' + club); return C ? 'e:' + C.e : 'c:' + club; };
    const mineThreads = async () => {   // every chat of yours: [{ tk, th, me, oth, pk }]
      const out = [], seen = new Set();
      for (const c of myClubs) {
        const ix = (await S.get('ix:' + c)) || [];
        for (const tk of ix) {
          if (seen.has(tk)) continue; seen.add(tk);
          const th = await S.get('th:' + tk); if (!th) continue;
          if (this.pmPrune(th, now)) await S.put('th:' + tk, th);
          if (!th.m.length) continue;
          const me = mine.has(th.a) ? th.a : th.b, oth = me === th.a ? th.b : th.a;
          if (mine.has(oth) && mine.has(me) && me !== th.a) continue;
          out.push({ tk, th, me, oth, pk: await partner(oth) });
        }
      }
      return out;
    };
    const theirClubs = async (pk, oth) => { if (pk.indexOf('e:') !== 0) return [oth]; const V = await this.pmUser(pk.slice(2)); return V.clubs.length ? V.clubs.slice(0, 40) : [oth]; };
    if (o.do === 'list' || o.do === 'n') {   // your chats (newest first, one per owner) and how many unread
      let unread = 0; const G = new Map();
      for (const T of await mineThreads()) {
        const { tk, th, me, oth } = T;
        if (U.bl.includes(oth)) continue;
        const rd = (th.r && th.r[me]) || 0, n = th.m.filter((m) => m.s > rd && m.f !== me).length;
        let ch = false; for (const m of th.m) if (m.w && m.f !== me) { delete m.w; ch = true; }   // delivered: no longer "waiting"
        if (ch) await S.put('th:' + tk, th);
        unread += n;
        if (o.do !== 'list') continue;
        const L = th.m[th.m.length - 1], g = G.get(T.pk);
        const row = { tk, me, oth, nm: th.nm || {}, ow: th.ow || {}, n, last: { x: L.x.slice(0, 90), t: L.t, f: L.f }, wait: T.pk.indexOf('c:') === 0, k: T.pk.indexOf('c:') === 0 ? T.pk : 'o' + (await sha(T.pk)).slice(0, 12), tks: [tk] };
        if (!g) { G.set(T.pk, row); continue; }
        g.n += n; g.tks.push(tk); Object.assign(g.nm, row.nm); for (const c in row.ow) if (row.ow[c]) g.ow[c] = row.ow[c];
        if (row.last.t > g.last.t) { g.tk = tk; g.me = me; g.oth = oth; g.last = row.last; }
      }
      if (o.do === 'n') return J({ ok: true, unread });
      const rows = [...G.values()].sort((x, y) => y.last.t - x.last.t);
      return J({ ok: true, unread, rows: rows.slice(0, 100), me: { name: U.n, clubs: myClubs, who: U.who, bl: U.bl } });
    }
    if (o.do === 'read') {   // one owner's chat: every club pair with them, merged by time
      const tk = String(o.tk || ''), th0 = await S.get('th:' + tk);
      if (!th0 || !(mine.has(th0.a) || mine.has(th0.b))) return J({ ok: false, error: 'No such chat.' }, 404);
      const me0 = mine.has(th0.a) ? th0.a : th0.b, oth0 = me0 === th0.a ? th0.b : th0.a, pk = await partner(oth0);
      const all = pk.indexOf('e:') === 0 ? (await mineThreads()).filter((T) => T.pk === pk) : [{ tk, th: th0, me: me0, oth: oth0 }];
      if (!all.some((T) => T.tk === tk)) all.push({ tk, th: th0, me: me0, oth: oth0 });
      const msgs = [], nm = {}, ow = {}; let last = null;
      for (const T of all) {
        const th = T.th; this.pmPrune(th, now);
        th.r = th.r || {}; th.r[T.me] = th.seq || 0; for (const m of th.m) if (m.w && m.f !== T.me) delete m.w; await S.put('th:' + T.tk, th);
        Object.assign(nm, th.nm || {}); for (const c in th.ow || {}) if (th.ow[c]) ow[c] = th.ow[c];
        for (const m of th.m) { msgs.push({ s: m.s, f: m.f, x: m.x, t: m.t, g: m.g || 0, w: !!m.w, me: m.f === T.me ? 1 : 0, tk: T.tk }); if (!last || m.t > last.t) last = { t: m.t, T }; }
      }
      msgs.sort((a, b) => a.t - b.t);
      const L = (last && last.T) || { tk, me: me0, oth: oth0 }, oc = await theirClubs(pk, L.oth);
      return J({ ok: true, tk: L.tk, me: L.me, oth: L.oth, nm, ow, msgs: msgs.slice(-300), oc, mc: [...new Set(all.map((T) => T.me))], tks: all.map((T) => T.tk),
        wait: pk.indexOf('c:') === 0, blocked: U.bl.includes(L.oth) });
    }
    if (o.do === 'send') {
      const from = cid(o.from), to = cid(o.to), x = clean(o.x, 500);
      if (!mine.has(from)) return J({ ok: false, error: 'That club isn\'t signed in to Messages on this device. Open ✉️ Messages once to sign it in.' }, 403);
      if (to.length < 3 || to === from) return J({ ok: false, error: 'Pick who to write to.' }, 400);
      if (!x) return J({ ok: false, error: 'Say something first.' }, 400);
      if (!this.limit('ps:' + e, 30, 3600e3)) return J({ ok: false, error: 'That\'s a lot of messages. Try again in a little while.' }, 429);
      const C = await S.get('c:' + to);
      if (C) { const V = await this.pmUser(C.e); if (V.who === 'none' || V.bl.includes(from)) return J({ ok: false, error: 'This owner isn\'t taking messages right now.' }, 403); }
      const tk = this.pmTk(from, to); let th = await S.get('th:' + tk);
      if (!th) {
        if (!this.limit('pn:' + e, 10, 864e5)) return J({ ok: false, error: 'You can start 10 new chats a day. Try again tomorrow.' }, 429);
        th = { tk, a: Number(from) < Number(to) ? from : to, b: Number(from) < Number(to) ? to : from, m: [], seq: 0, r: {}, nm: {}, ow: {} };
        for (const c of [from, to]) { const ix = (await S.get('ix:' + c)) || []; if (!ix.includes(tk)) { ix.unshift(tk); await S.put('ix:' + c, ix.slice(0, 300)); } }
      }
      this.pmPrune(th, now);
      // 📨 message requests: until they write back, you can send 3
      if (!th.m.some((m) => m.f === to) && th.m.filter((m) => m.f === from).length >= 3) return J({ ok: false, error: 'They haven\'t written back yet. You can send more once they reply.' }, 429);
      th.nm = th.nm || {}; th.ow = th.ow || {};
      if (o.fromName) th.nm[from] = clean(o.fromName, 40); if (o.toName) th.nm[to] = clean(o.toName, 40);
      th.ow[from] = U.n || th.ow[from] || ''; if (o.toOwner && !th.ow[to]) th.ow[to] = clean(o.toOwner, 24);
      if (C && C.o) th.ow[to] = C.o;
      const m = { s: ++th.seq, f: from, x, t: now, g: Number(o.g) || 0 }; if (!C) m.w = 1;
      th.m.push(m); if (th.m.length > 200) th.m.splice(0, th.m.length - 200);
      th.r = th.r || {}; th.r[from] = th.seq;
      await S.put('th:' + tk, th); await saveU();
      await this.pmNotify({ e, k: o.k, to, toE: C ? C.e : '', from, fromName: th.nm[from] || '', fromOwner: U.n || '', x, tk, active: !!(C && now - ((this.pmOn && this.pmOn.get(C.e)) || 0) < 180e3) });
      return J({ ok: true, tk, m: { s: m.s, f: m.f, x: m.x, t: m.t, g: m.g, w: !!m.w }, wait: !C });
    }
    if (o.do === 'block' || o.do === 'unblock') {
      const c = cid(o.club); if (c.length < 3) return J({ error: 'Bad club.' }, 400);
      const pk0 = await partner(c), cs = pk0.indexOf('e:') === 0 ? [...new Set([c].concat(await theirClubs(pk0, c)))] : [c];   // 👥 block / unblock the owner, every club they have
      U.bl = U.bl.filter((x) => !cs.includes(x)); if (o.do === 'block') U.bl.push(...cs); U.bl = U.bl.slice(-300);
      await saveU(); return J({ ok: true, bl: U.bl });
    }
    if (o.do === 'set') { if (['any', 'none'].includes(o.who)) U.who = o.who; await saveU(); return J({ ok: true, who: U.who }); }
    if (o.do === 'report') {
      const tk = String(o.tk || ''), th = await S.get('th:' + tk);
      if (!th || !(mine.has(th.a) || mine.has(th.b))) return J({ ok: false, error: 'No such chat.' }, 404);
      if (!this.limit('pr:' + e, 10, 864e5)) return J({ ok: false }, 429);
      const me = mine.has(th.a) ? th.a : th.b, oth = me === th.a ? th.b : th.a;
      const R = (await S.get('reports')) || []; R.push({ id: now.toString(36) + Math.random().toString(36).slice(2, 6), tk, by: me, about: oth, why: clean(o.why, 200), t: now }); await S.put('reports', R.slice(-200));
      if (o.block !== false && !U.bl.includes(oth)) { U.bl.push(oth); await saveU(); }
      return J({ ok: true });
    }
    if (o.do === 'out') {   // sign out on this device: nothing to do on the server; the device forgets the key
      return J({ ok: true });
    }
    return J({ error: 'Unknown action.' }, 400);
  }
  // 🏠 Lockout League team clubhouses (Slip, Dec 17: "a team clubhouse page and private chat for each mlb team to meet up and
  // build community"): one private chat per team, its own object ("club"). Only that team's reps can read or write it. Reps
  // sign in with their League Central email sign-in (localStorage sblg_me {e,k}); the bot asks Tournament Central who they
  // rep ({do:'me'} on /league/web), checked again every 15 minutes so a rep who leaves loses the chat. The 🧢 captain pins a
  // note; Slip's mod key reads any team and deletes. Text only, 500 characters, last 300 messages, kept 120 days.
  async clubAuth(o) {
    const e = String(o.e || '').trim().toLowerCase().slice(0, 160), k = String(o.k || '').slice(0, 160);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) || k.length < 8) return { err: 'Sign in with your League email first.', out: true };
    const h = await sha(e + '|' + k), now = Date.now();
    this.clOk = this.clOk || new Map();
    const hit = this.clOk.get(e);
    if (hit && hit.h === h && now - hit.at < 15 * 60e3) return { e, reps: hit.reps };
    if (!this.limit('ca:' + e, 20, 3600e3)) return { err: 'Too many sign-in checks. Try again in a little while.' };
    let me = null;
    try {
      const body = JSON.stringify({ do: 'me', email: e, k });
      const init = { method: 'POST', headers: { 'content-type': 'application/json' }, body };
      const r = this.env && this.env.BOT ? await this.env.BOT.fetch('https://smallball-bot/league/web', init) : await fetch('https://smallball-bot.bamafan425.workers.dev/league/web', init);
      me = await r.json();
    } catch (x) { me = null; }
    if (!me) { if (hit && hit.h === h) return { e, reps: hit.reps }; return { err: 'Couldn\'t check your sign-in just now. Try again in a minute.' }; }
    if (!me.ok || String(me.email || '').toLowerCase() !== e) { this.clOk.delete(e); return { err: String((me && me.error) || 'That sign-in didn\'t check out.'), out: true }; }
    const reps = (Array.isArray(me.reps) ? me.reps : []).map((r) => ({ city: String(r.city || ''), id: String(r.id || '').replace(/\D/g, ''), cap: r.cap ? 1 : 0 })).filter((r) => r.city && r.id).slice(0, 10);
    const rec = { h, at: now, reps }; this.clOk.set(e, rec);
    return { e, reps };
  }
  // owner names for the chat (League Central's league.json: owner name · club ID, the league's display rule), 5 minutes
  async clubNames() {
    const now = Date.now();
    if (this.clN && now - this.clN.at < 300e3) return this.clN.m;
    const m = {};
    try {
      const r = await fetch('https://slipnsliders.github.io/smallball-tools/league/league.json?t=' + Math.floor(now / 300e3));
      const d = await r.json();
      for (const c of (d && d.cities) || []) if (c && c.city) m['t:' + c.city] = 1;
      for (const c of (d && d.cities) || []) for (const x of c.reps || []) m[String(x.id)] = { n: String(x.name || ''), c: c.city, cap: x.cap ? 1 : 0, st: x.stars };
      for (const x of ((d && d.series) || []).concat((d && d.past) || [])) if (x && x.id) m['s:' + x.id] = { h: String(x.home || ''), a: String(x.away || ''), open: x.status === 'open' || x.status === 'drawn' };
    } catch (_) { if (this.clN) return this.clN.m; }
    this.clN = { at: now, m }; return m;
  }
  async club(req) {
    const now = Date.now(), ip = req.headers.get('x-ip') || '?';
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    if (req.method !== 'POST') return J({ ok: true, what: 'Lockout League clubhouse chats' });
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || typeof o !== 'object') return J({ error: 'Bad request.' }, 400);
    if (!this.limit('ci:' + ip, 120, 60000)) return J({ ok: false, error: 'Slow down a little.' }, 429);
    const S = this.ctx.storage;
    const clean = (x, n) => String(x == null ? '' : x).replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
    const city = clean(o.t, 40);
    const load = async (c) => { const R = (await S.get('m:' + c)) || { seq: 0, m: [], pin: null }; const n0 = R.m.length; R.m = R.m.filter((m) => now - m.t < 120 * 864e5); return { R, pruned: R.m.length !== n0 }; };
    this.clSeen = this.clSeen || new Map();
    const around = (c) => { const M = this.clSeen.get(c); if (!M) return []; const L = []; for (const [id, x] of M) if (now - x.at < 10 * 60e3) L.push({ id, n: x.n, at: x.at }); else M.delete(id); return L.sort((a, b) => b.at - a.at).slice(0, 20); };
    const view = (R, since, me) => ({ seq: R.seq, msgs: R.m.filter((m) => m.s > (since || 0)).slice(-150).map((m) => ({ s: m.s, c: m.c, n: m.n, x: m.x, t: m.t, mine: me && me.e0 === m.e ? 1 : 0 })), gone: (R.gone || []).slice(-50), pin: R.pin, around: around(city), me: me && Object.assign({}, me, { e0: undefined }) });
    // 🗣 Series HQ chirp board (Slip, Dec 17: "a Series Page that has a chirp board"): one public board per series. Anyone can
    // read it; only the two teams' reps (League sign-in) can chirp. 280 characters, last 300, kept 60 days. Reactions 🔥😂🧂👏.
    // 📜 Matchup HQ (Slip, Dec 17): the same board for a pair of teams (o.mu = 'CityA|CityB', sorted) that never resets
    const mu = typeof o.mu === 'string' ? o.mu.split('|').map((x) => clean(x, 40)).filter(Boolean).sort().slice(0, 2).join('|') : '';
    const sid = mu ? '' : String(o.sid || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 20), bkey = mu ? 'mu:' + mu : 'ch:' + sid;
    const cload = async () => { const B = (await S.get(bkey)) || { seq: 0, m: [] }; B.m = B.m.filter((m) => now - m.t < 60 * 864e5); return B; };
    const cview = (B, since, me) => ({ ok: true, seq: B.seq, msgs: B.m.filter((m) => m.s > (since || 0) || (m.rt || 0) > (o.rt || 0)).slice(-150).map((m) => ({ s: m.s, c: m.c, n: m.n, tm: m.tm, x: m.x, t: m.t, rx: Object.fromEntries(Object.entries(m.rx || {}).map(([k, v]) => [k, v.length])), my: me ? Object.keys(m.rx || {}).filter((k) => m.rx[k].includes(me.club)) : [], mine: me && m.e === me.e ? 1 : 0 })), gone: (B.gone || []).slice(-50), rt: B.rt || 0, me: me ? { club: me.club, name: me.name, team: me.team } : null });
    // 💬 League community chat + master chirp board (Slip, Dec 17: "A master chirp board/community chat that includes the series
    // chirp boards (marked with chirp icon and option to chirp from the community page)"): board 'lc' = the league's own
    // community chat (any Lockout League rep posts, anyone reads); lread/lme merge it with every series' chirps (src = series id).
    const lcload = async () => { const B = (await S.get('lc')) || { seq: 0, m: [] }; B.m = B.m.filter((m) => now - m.t < 60 * 864e5); return B; };
    const lfeed = async (me) => {
      if (!this.lcF || now - this.lcF.at > 5000) {
        const N1 = await this.clubNames(), items = [], series = [];
        const B = await lcload(); for (const m of B.m.slice(-150)) items.push(Object.assign({ src: 'c' }, m));
        for (const k of Object.keys(N1)) if (k.indexOf('s:') === 0) {
          const id = k.slice(2), SR = N1[k]; series.push({ id, h: SR.h, a: SR.a, open: SR.open });
          const C = await S.get('ch:' + id); if (C) for (const m of C.m.slice(-60)) if (now - m.t < 60 * 864e5) items.push(Object.assign({ src: id, sh: SR.h, sa: SR.a }, m));
        }
        const pairs = new Set(series.map((x) => [x.h, x.a].sort().join('|')));
        for (const pr of pairs) { const C = await S.get('mu:' + pr); if (C) for (const m of C.m.slice(-40)) if (now - m.t < 60 * 864e5) items.push(Object.assign({ src: 'M' + pr, sh: pr.split('|')[1], sa: pr.split('|')[0] }, m)); }
        items.sort((x, y) => x.t - y.t);
        this.lcF = { at: now, items: items.slice(-250), series };
      }
      return { ok: true, at: now, series: this.lcF.series, msgs: this.lcF.items.map((m) => ({ k: m.src + ':' + m.s, src: m.src, s: m.s, sh: m.sh, sa: m.sa, c: m.c, n: m.n, tm: m.tm, x: m.x, t: m.t,
        rx: Object.fromEntries(Object.entries(m.rx || {}).map(([q, v]) => [q, v.length])), my: me ? Object.keys(m.rx || {}).filter((q) => m.rx[q].includes(me.club)) : [], mine: me && m.e === me.e ? 1 : 0 })) };
    };
    if (o.do === 'lread') return J(await lfeed(null));
    if (o.mk && o.do === 'ldel') { if (!(await modOk(o.mk))) return J({ ok: false, error: 'Not a mod.' }, 403); const B = await lcload(); B.m = B.m.filter((m) => m.s !== Number(o.s)); await S.put('lc', B); this.lcF = null; return J({ ok: true }); }
    if (o.do === 'cread') { if (!sid && !mu) return J({ error: 'Which series?' }, 400); return J(cview(await cload(), Number(o.s) || 0, null)); }
    if (o.mk && o.do === 'cdel') { if (!(await modOk(o.mk))) return J({ ok: false, error: 'Not a mod.' }, 403); const B = await cload(); B.m = B.m.filter((m) => m.s !== Number(o.s)); B.gone = (B.gone || []).concat(Number(o.s)).slice(-100); await S.put(bkey, B); this.lcF = null; return J({ ok: true }); }
    // 🛡 Slip's mod key: read any team, delete any message, pin or clear the pin
    if (o.mk && o.do !== 'cdel' && o.do !== 'cread') {
      if (!(await modOk(o.mk))) return J({ ok: false, error: 'Not a mod.' }, 403);
      if (o.do === 'teams') { const L = await S.list({ prefix: 'm:' }); const out = []; for (const [key, R] of L) out.push({ t: key.slice(2), n: R.m.length, last: R.m.length ? R.m[R.m.length - 1].t : 0 }); return J({ ok: true, teams: out }); }
      if (!city) return J({ error: 'Which team?' }, 400);
      const { R } = await load(city);
      if (o.do === 'del') { R.m = R.m.filter((m) => m.s !== Number(o.s)); R.gone = (R.gone || []).concat(Number(o.s)).slice(-100); await S.put('m:' + city, R); }
      if (o.do === 'pin') { const x = clean(o.x, 300); R.pin = x ? { x, n: 'SmallBall.Club', t: now } : null; await S.put('m:' + city, R); }
      return J(Object.assign({ ok: true }, view(R, Number(o.s0) || 0, { mod: 1 })));
    }
    const A = await this.clubAuth(o); if (A.err) return J({ ok: false, error: A.err, out: !!A.out }, A.out ? 401 : 200);
    const e = A.e;
    if (o.do === 'lme' || o.do === 'lpost' || o.do === 'ldel' || o.do === 'lrx') {
      if (!A.reps.length) return J(o.do === 'lme' ? Object.assign(await lfeed(null), { me: null, notRep: true }) : { ok: false, error: 'Only Lockout League reps can post. Everyone can read.', notRep: true }, o.do === 'lme' ? 200 : 403);
      const N1 = await this.clubNames(), pick = A.reps.find((r) => r.id === String(o.club || '').replace(/\D/g, '')) || A.reps[0];
      const me = { club: pick.id, name: (N1[pick.id] && N1[pick.id].n) || 'Rep', team: pick.city, e };
      const mine = A.reps.map((r) => ({ club: r.id, team: r.city }));
      const can = Object.keys(N1).filter((k) => k.indexOf('s:') === 0 && N1[k].open && A.reps.some((r) => r.city === N1[k].h || r.city === N1[k].a)).map((k) => k.slice(2));
      if (o.do !== 'lme') {
        const B = await lcload();
        if (o.do === 'lpost') {
          const x = clean(o.x, 400); if (!x) return J({ ok: false, error: 'Say something first.' }, 400);
          if (!this.limit('lp:' + e, 8, 60000) || !this.limit('lP:' + e, 200, 864e5)) return J({ ok: false, error: 'Easy, slugger. Give it a minute.' }, 429);
          B.m.push({ s: ++B.seq, c: me.club, n: me.name, tm: me.team, x, t: now, e, rx: {} }); if (B.m.length > 400) B.m.splice(0, B.m.length - 400);
        } else if (o.do === 'ldel') {
          const i = B.m.findIndex((m) => m.s === Number(o.s)); if (i >= 0) { if (B.m[i].e !== e) return J({ ok: false, error: 'You can only delete your own posts.' }, 403); B.m.splice(i, 1); }
        } else {
          const em = ['🔥', '😂', '🧂', '👏'].find((q) => q === o.em), m = B.m.find((q) => q.s === Number(o.s));
          if (!em || !m) return J({ ok: false, error: 'Can\'t react to that.' }, 400);
          if (!this.limit('cr:' + e, 40, 60000)) return J({ ok: false }, 429);
          m.rx = m.rx || {}; const L = m.rx[em] || []; m.rx[em] = L.includes(me.club) ? L.filter((q) => q !== me.club) : L.concat(me.club);
        }
        await S.put('lc', B); this.lcF = null;
      }
      return J(Object.assign(await lfeed(me), { me: { club: me.club, name: me.name, team: me.team, clubs: mine, can } }));
    }
    if (o.do === 'chirp' || o.do === 'cme' || o.do === 'cdel' || o.do === 'crx') {
      const N0 = await this.clubNames(), mp = mu.split('|'), SR = mu ? (mp.length === 2 && mp[0] !== mp[1] && N0['t:' + mp[0]] && N0['t:' + mp[1]] ? { h: mp[0], a: mp[1], open: true } : null) : N0['s:' + sid];
      if (!SR) return J({ ok: false, error: 'That series isn\'t on the schedule.' }, 404);
      const mine0 = A.reps.filter((r) => r.city === SR.h || r.city === SR.a);
      if (!mine0.length) return J(o.do === 'cme' ? { ok: true, me: null, notRep: true } : { ok: false, error: 'Only the two teams\' reps can chirp. Everyone can read.', notRep: true }, o.do === 'cme' ? 200 : 403);
      const r0 = mine0[0], me = { club: r0.id, name: (N0[r0.id] && N0[r0.id].n) || 'Rep', team: r0.city, e };
      const B = await cload();
      if (o.do === 'cme') return J(cview(B, Number(o.s) || 0, me));
      if (o.do === 'chirp') {
        if (!SR.open) return J({ ok: false, error: 'This series is over. The board is read-only now.' }, 403);
        const x = clean(o.x, 280); if (!x) return J({ ok: false, error: 'Chirp something first.' }, 400);
        if (!this.limit('cc:' + e, 6, 60000) || !this.limit('cC:' + e, 150, 864e5)) return J({ ok: false, error: 'Easy, slugger. Give it a minute.' }, 429);
        B.m.push({ s: ++B.seq, c: me.club, n: me.name, tm: me.team, x, t: now, e, rx: {} }); if (B.m.length > 300) B.m.splice(0, B.m.length - 300);
      } else if (o.do === 'cdel') {
        const i = B.m.findIndex((m) => m.s === Number(o.s)); if (i >= 0) { if (B.m[i].e !== e) return J({ ok: false, error: 'You can only delete your own chirps.' }, 403); B.m.splice(i, 1); B.gone = (B.gone || []).concat(Number(o.s)).slice(-100); }
      } else {
        const em = ['🔥', '😂', '🧂', '👏'].find((k) => k === o.em), m = B.m.find((x) => x.s === Number(o.s));
        if (!em || !m) return J({ ok: false, error: 'Can\'t react to that.' }, 400);
        if (!this.limit('cr:' + e, 40, 60000)) return J({ ok: false }, 429);
        m.rx = m.rx || {}; const L = m.rx[em] || []; m.rx[em] = L.includes(me.club) ? L.filter((c) => c !== me.club) : L.concat(me.club); m.rt = now; B.rt = now;
      }
      await S.put(bkey, B); this.lcF = null;
      return J(cview(B, Number(o.s0) || 0, me));
    }
    if (o.do === 'n') {   // unread count for each of your teams (League Central's 💬 badge)
      const rd = (await S.get('r:' + e)) || {}, out = {};
      for (const r of A.reps) { if (out[r.city] != null) continue; const R = await S.get('m:' + r.city); out[r.city] = R ? R.m.filter((m) => m.s > (rd[r.city] || 0) && m.e !== e).length : 0; }
      return J({ ok: true, unread: out, teams: [...new Set(A.reps.map((r) => r.city))] });
    }
    const mine = A.reps.filter((r) => r.city === city);
    if (!mine.length) return J({ ok: false, error: 'This chat is just for the team\'s reps.', notRep: true, teams: [...new Set(A.reps.map((r) => r.city))] }, 403);
    const N = await this.clubNames(), club = mine.find((r) => r.id === String(o.club || '').replace(/\D/g, '')) || mine[0];
    const name = (N[club.id] && N[club.id].n) || 'Rep', cap = mine.some((r) => r.cap || (N[r.id] && N[r.id].cap));
    let M = this.clSeen.get(city); if (!M) { M = new Map(); this.clSeen.set(city, M); } M.set(club.id, { n: name, at: now });
    const { R, pruned } = await load(city);
    const me = { club: club.id, name, cap: cap ? 1 : 0, clubs: mine.map((r) => r.id), e0: e };
    const markRead = async () => { const rd = (await S.get('r:' + e)) || {}; if (rd[city] !== R.seq) { rd[city] = R.seq; await S.put('r:' + e, rd); } };
    if (o.do === 'hi' || o.do === 'poll') {
      if (pruned) await S.put('m:' + city, R);
      if (o.do === 'hi' || R.seq > (Number(o.s) || 0)) await markRead();
      return J(Object.assign({ ok: true }, view(R, o.do === 'hi' ? 0 : Number(o.s) || 0, me)));
    }
    if (o.do === 'send') {
      const x = clean(o.x, 500); if (!x) return J({ ok: false, error: 'Say something first.' }, 400);
      if (!this.limit('cs:' + e, 12, 60000) || !this.limit('cd:' + e, 300, 864e5)) return J({ ok: false, error: 'That\'s a lot of messages. Give it a minute.' }, 429);
      const m = { s: ++R.seq, c: club.id, n: name, x, t: now, e };
      R.m.push(m); if (R.m.length > 300) R.m.splice(0, R.m.length - 300);
      await S.put('m:' + city, R); await markRead();
      return J(Object.assign({ ok: true }, view(R, Number(o.s) || 0, me)));
    }
    if (o.do === 'del') {   // your own message, or any message if you're the 🧢 captain
      const i = R.m.findIndex((m) => m.s === Number(o.s));
      if (i < 0) return J({ ok: false, error: 'Already gone.' });
      if (R.m[i].e !== e && !cap) return J({ ok: false, error: 'Only the captain can delete other reps\' messages.' }, 403);
      R.m.splice(i, 1); R.gone = (R.gone || []).concat(Number(o.s)).slice(-100); await S.put('m:' + city, R);
      return J(Object.assign({ ok: true }, view(R, Number(o.s0) || 0, me)));
    }
    if (o.do === 'pin') {   // 📌 the 🧢 captain's note at the top of the chat (empty = take it down)
      if (!cap) return J({ ok: false, error: 'Only the 🧢 captain can pin a note.' }, 403);
      const x = clean(o.x, 300); R.pin = x ? { x, n: name, t: now } : null; await S.put('m:' + city, R);
      return J(Object.assign({ ok: true }, view(R, Number(o.s) || 0, me)));
    }
    return J({ error: 'Unknown action.' }, 400);
  }
  // 👍 /sbrx (its own object, "sbrx"): reactions on SmallBall Community chat messages, kept in storage ('x:<message id>'
  // = { emoji: [viewer ids] }) for 30 days. GET ?ids=1,2,3&v=<viewer> → { r: { id: [{emoji: count}, [mine]] } };
  // POST { do: 'rx', id, e, v } turns that viewer's emoji on or off.
  async sbrx(req) {
    const url = new URL(req.url), now = Date.now(), ip = req.headers.get('x-ip') || '?', S = this.ctx.storage;
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    const view = (id, X, v) => [Object.fromEntries(Object.entries(X || {}).filter(([, L]) => L.length).map(([e, L]) => [e, L.length])), Object.keys(X || {}).filter((e) => v && X[e].includes(v))];
    if (req.method === 'GET') {
      if (!this.limit('g:' + ip, 60, 60000)) return J({ ok: false, slow: true }, 429);
      const ids = String(url.searchParams.get('ids') || '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 120), v = url.searchParams.get('v') || '';
      const out = {};
      for (let i = 0; i < ids.length; i += 100) {
        const got = await S.get(ids.slice(i, i + 100).map((n) => 'x:' + n));
        for (const [k, X] of got) { const r = view(0, X && X.r, VID.test(v) ? v : ''); if (Object.keys(r[0]).length) out[k.slice(2)] = r; }
      }
      return J({ ok: true, r: out, em: SBRX });
    }
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || o.do !== 'rx') return J({ error: 'Bad request.' }, 400);
    const id = Number(o.id);
    if (!Number.isInteger(id) || id <= 0 || SBRX.indexOf(o.e) < 0 || !VID.test(o.v || '')) return J({ error: 'Bad reaction.' }, 400);
    if (!this.limit('r:' + o.v, 6, 5000) || !this.limit('ri:' + ip, 30, 10000)) return J({ ok: false, slow: true }, 429);
    const k = 'x:' + id, X = (await S.get(k)) || { r: {}, t: now }, L = X.r[o.e] || [];
    const i = L.indexOf(o.v); if (i >= 0) L.splice(i, 1); else { if (L.length >= 500) return J({ ok: false, full: true }, 429); L.push(o.v); }
    X.r[o.e] = L; X.t = now; if (!Object.values(X.r).some((x) => x.length)) await S.delete(k); else await S.put(k, X);
    if (!this.sbrxSwept || now - this.sbrxSwept > 864e5) {   // once a day: forget reactions older than 30 days
      this.sbrxSwept = now; const all = await S.list({ prefix: 'x:', limit: 2000 }), old = [...all].filter(([, x]) => !x || now - (x.t || 0) > 30 * 864e5).map(([kk]) => kk);
      for (let j = 0; j < old.length; j += 128) await S.delete(old.slice(j, j + 128));
    }
    return J({ ok: true, id, r: view(id, X.r, o.v) });
  }
  // 📣 /want (its own object, "want"): Slip, Dec 22: 'a "request a SBSN broadcast button" where folks can tell me when they
  // want twitch to be live and it isn't. Gauge when folks wanna watch.' One ask per person every 2 hours, only while Twitch is
  // off. Kept in storage: 'w:<UTC day>' = [[time, person, where from]] for 400 days. The person is a random id their own
  // browser made up, and it never leaves here. At 3 people asking at once the bot tells Slip (at most every 6 hours).
  async wantLive() {   // Twitch live? true / false / null = couldn't tell; asked at most once a minute
    const now = Date.now();
    if (!this.wLv || now - this.wLv.t > 60000) { const tw = await twitchNow(); this.wLv = { t: now, live: tw ? tw.live : null }; }
    return this.wLv.live;
  }
  async wantRows(days, pre = 'w:') {   // 'w:' = asks, 'x:' = people who said No to a nudge
    const now = Date.now(), keys = []; for (let i = days; i >= 0; i--) keys.push(pre + vDay(now - i * 864e5));
    const R = []; for (const L of (await this.ctx.storage.get(keys)).values()) R.push(...L);
    return R.sort((a, b) => a[0] - b[0]);
  }
  async wantOut(live, R) {
    const no = {}; for (const r of await this.wantRows(WANT_DAYS, 'x:')) no[r[2]] = (no[r[2]] || 0) + 1;
    const now = Date.now(), near = new Set(R.filter((r) => now - r[0] < WANT_MS).map((r) => r[1])), today = etSlot(now).d;
    const heat = Array.from({ length: 7 }, () => Array(24).fill(0)), from = {}, who = new Set(), td = new Set();   // heat[0 = Sunday][hour, Eastern]
    const by = {}, daily = [], d0 = R.length ? etSlot(R[0][0]).d : today;   // daily = [Eastern day, people who asked], 15 days, today last; null before the first ask
    for (const [t, v, f] of R) { const e = etSlot(t); (by[e.d] = by[e.d] || new Set()).add(v); heat[e.w][e.h]++; from[f] = (from[f] || 0) + 1; who.add(v); if (e.d === today) td.add(v); }
    const noon = Date.parse(today + 'T17:00:00Z'); for (let i = 14; i >= 0; i--) { const d = etSlot(noon - i * 864e5).d; daily.push([d, d < d0 ? null : by[d] ? by[d].size : 0]); }
    return { ok: true, live, daily, now: near.size, today: td.size, asks: R.length, people: who.size, days: WANT_DAYS, heat, from, no, last: R.length ? R[R.length - 1][0] : 0, t: now };
  }
  async want(req) {
    const S = this.ctx.storage, now = Date.now(), J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    const live = await this.wantLive();
    if (req.method !== 'POST') return J(await this.wantOut(live, await this.wantRows(WANT_DAYS)));
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || (o.do !== 'notes' && !VID.test(o.v || ''))) return J({ ok: false, error: 'Bad request.' }, 400);
    const ip = req.headers.get('x-ip') || '?';
    if (!this.limit('wp:' + ip, 20, 60000)) return J({ ok: false, error: 'Slow down a second and try again.' }, 429);
    // 💬 Slip, Dec 22: "ask for feedback on what they want in a broadcast and SBSN in general". 'n:<time>' = { t, v, p, x, n }, kept
    // 400 days, one per person every 2 hours (a second one replaces it). Never public: only Slip's report reads them, with the key.
    if (o.do === 'notes') {
      if (!this.env || !this.env.SBSN_KEY || o.key !== this.env.SBSN_KEY) return J({ ok: false, error: 'Wrong key.' }, 403);
      const N = [...(await S.list({ prefix: 'n:', reverse: true, limit: 500 })).values()], picks = {}; for (const x of N) for (const p of x.p) picks[p] = (picks[p] || 0) + 1;
      return J({ ok: true, total: N.length, picks, notes: N.slice(0, 60).map((x) => ({ t: x.t, p: x.p, x: x.x, n: x.n })) });
    }
    if (o.do === 'note') {
      const say = (x, n) => txt(x, 2000).replace(/\s+/g, ' ').trim().slice(0, n), N = { t: now, v: o.v, p: WANT_PICKS.filter((p) => Array.isArray(o.p) && o.p.includes(p)), x: say(o.x, 300), n: say(o.n, 40) };
      if (!N.p.length && !N.x) return J({ ok: false, error: 'Pick something or write a line first.' }, 400);
      if (!this.limit('wn:' + ip, 6, 3600e3)) return J({ ok: false, error: 'That\'s a lot for one hour. Try again later.' }, 429);
      const near = await S.list({ prefix: 'n:', start: 'n:' + (now - WANT_MS) });
      for (const [k, x] of near) if (x.v === o.v) await S.delete(k);
      if (near.size >= 500) return J({ ok: false, error: 'Full right now. Try again later.' }, 429);
      await S.put('n:' + now + ':' + o.v, N);
      const old = await S.list({ prefix: 'n:', end: 'n:' + (now - 400 * 864e5), limit: 100 }); if (old.size) await S.delete([...old.keys()]);
      return J({ ok: true });
    }
    // 👎 Slip, Dec 22: "Pro league and hill starts should be nudges 'would you watch this on twitch right now?'" The No is kept too
    // ('x:<UTC day>', same shape as the asks), so the report can say how many of those asked said yes. One per person every 2 hours.
    if (o.do === 'no') {
      if (!WANT_NO.includes(o.from)) return J({ ok: false, error: 'Bad request.' }, 400);
      if ((await this.wantRows(1, 'x:')).some((r) => r[1] === o.v && now - r[0] < WANT_MS)) return J({ ok: true, counted: false });
      if (!this.limit('wx:' + ip, 4, WANT_MS)) return J({ ok: false, error: 'Try again later.' }, 429);
      const k = 'x:' + vDay(now), L = (await S.get(k)) || []; if (L.length >= 2000) return J({ ok: false, error: 'Full for today.' }, 429);
      L.push([now, o.v, o.from]); await S.put(k, L);
      const old = await S.list({ prefix: 'x:', end: 'x:' + vDay(now - 400 * 864e5), limit: 100 }); if (old.size) await S.delete([...old.keys()]);
      return J({ ok: true, counted: true });
    }
    if (live) return J(Object.assign(await this.wantOut(live, await this.wantRows(WANT_DAYS)), { counted: false }));
    const k = 'w:' + vDay(now), R0 = await this.wantRows(1);
    let counted = false;
    if (!R0.some((r) => r[1] === o.v && now - r[0] < WANT_MS)) {
      if (!this.limit('wi:' + ip, 4, WANT_MS)) return J({ ok: false, error: 'That\'s a lot of asks from one place. Try again later.' }, 429);   // a household, not a crowd
      const L = (await S.get(k)) || []; if (L.length >= 2000) return J({ ok: false, error: 'Full for today.' }, 429);
      L.push([now, o.v, WANT_FROM.indexOf(o.from) >= 0 ? o.from : 'site']); await S.put(k, L); counted = true;
      const old = await S.list({ prefix: 'w:', end: 'w:' + vDay(now - 400 * 864e5), limit: 100 }); if (old.size) await S.delete([...old.keys()]);
    }
    const W = await this.wantOut(live, await this.wantRows(WANT_DAYS));
    if (counted && W.now >= WANT_TELL && now - ((await S.get('told')) || 0) > 6 * 3600e3) {
      await S.put('told', now); if (!(await this.wantTell(W))) await S.delete('told');   // didn't go through: the next ask tries again
    }
    return J(Object.assign(W, { counted }));
  }
  async wantTell(W) {   // the bot's Discord heads-up, over the BOT service binding (3 s at most)
    if (!this.env || !this.env.BOT) return false;
    try {
      const r = await Promise.race([this.env.BOT.fetch('https://smallball-bot/sbsn/want', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ now: W.now, today: W.today }) }), new Promise((ok) => setTimeout(ok, 3000))]);
      return !!(r && r.ok);
    } catch (_) { return false; }
  }
  // 🔁 Collector Cards trading (Benton, Dec 22: "Need an up for trade option and trade forum"). Its own object ("trade").
  // Binders stay as the bot saved them; this object only keeps who owns each TRADED card now. A binder is the bot's cards, minus
  // the ones traded away, plus the ones traded in. Every swap is one storage transaction in this one object, so a card can't be
  // in two places or go missing, however many people tap at once. Outside calls (the bot) are always made BEFORE the
  // transaction, and who owns what is checked again inside it.
  //   own:<card> = { to, orig, card, at, tid }     in:<binder>:<card> = card     out:<binder>:<card> = 1
  //   l:<card> = up for trade     o:<id> = offer     p:<id> = post (with replies)     t:<time>:<id> = finished trade, for good
  //   off = 1 while Benton has trading paused (cards/fixes/): nothing can be offered or swapped; binders keep the trades already made
  //   rq:<id> = 10 cards turned in, waiting for the bot to answer with the mini pack     mq:<binder> = tell the bot what trades changed there
  //   n:<binder> = name on the forum (nk:<name> = whose it is)     log:<id> = record lines the bot hasn't saved yet
  // A card's id is its serial + the moment it was made: <mint>-<ms in base 36>. Never an email anywhere in here except 'ok:'.
  tCid(c) { const m = Number(c && c.mint), t = Date.parse((c && c.at) || ''); return m > 0 && t > 0 ? m + '-' + t.toString(36) : ''; }
  tNo(c) { return !c || c.kind === 'gift' ? 'Gift cards can\'t be traded.' : c.limbo ? 'The elves still have this card. He\'s swapped or back home within a day.' : this.tOpen(c) ? 'This card is still filling in. It can be traded once your club\'s tournament run is over.' : !this.tCid(c) ? 'That card has no serial number yet, so it can\'t be traded.' : ''; }
  tOpen(c) { return !!(c && (c.kind === 'tph' || (c.tf && !c.tf.lock))); }   // 🎟 a tournament mini pack card whose man can still change
  tFree(c) { return !!(c && (c.kind === 'gift' || c.par === 'one' || c.one || c.box)); }   // takes no binder room (box = the extras box of a full binder)
  tCap(B) { return Number(B.capAt) > Date.now() ? 0 : Number(B.cap) || 0; }   // 0 = no limit (yet)
  async tBot(path, body) {   // null = the bot didn't answer
    try {
      const init = body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {};
      const r = this.env && this.env.BOT ? await this.env.BOT.fetch('https://smallball-bot' + path, init) : null;
      return r ? await r.json() : null;
    } catch (_) { return null; }
  }
  async tBase(id) { const o = await this.tBot('/cards?id=' + id); return o && o.ok && Array.isArray(o.cards) ? o : null; }
  async tMoves(id, S) {
    const i = await S.list({ prefix: 'in:' + id + ':' }), o = await S.list({ prefix: 'out:' + id + ':' });
    const E = await S.get('elf:' + id); return Object.assign({ in: [...i.values()], out: [...o.keys()].map((k) => k.split(':')[2]) }, E ? { elf: E.s.map((x) => x.lost) } : {});
  }
  async tHas(id, base, S) {   // the binder as it really is now: Map(card id → card)
    const mv = await this.tMoves(id, S), gone = new Set(mv.out), M = new Map();
    for (const c of base.cards) { const k = this.tCid(c); if (k && !gone.has(k)) M.set(k, c); }
    for (const c of mv.in) M.set(this.tCid(c), c);
    for (const [k, c] of M) if (c.elf) { const y = Object.assign({}, c); delete y.elf; if (Date.now() - Date.parse(c.at) < ELF_MS && !(await S.get('own:' + k))) y.limbo = 1; M.set(k, y); }
    return M;
  }
  // 🧝 the elves mixed up the packs: 3 men of each owner's own Christmas pack are swapped 1 for 1 with 3 different owners. It only
  // pairs people who have both opened that pack, so nobody waits on someone who never comes; the few still unpaired wait in line
  // (ew:<time>:<binder>), and after a day a man goes home. A swap is written like any trade, so no card is copied or lost.
  //   elf:<binder> = { at, club, s: [{ b, lost, got, ln, gn, gc }] }   (their binder, my card they have, their card I have, names, their club)
  async tElves(me, cards, clubs) {
    const S = this.ctx.storage, fresh = (cards || []).filter((c) => c && c.elf && !c.kind && this.tCid(c) && c.club && Date.now() - Date.parse(c.at) < ELF_MS).slice(0, 3);
    if (!fresh.length) return;
    await S.transaction(async (T) => {
      if (await T.get('off') || await T.get('elf:' + me)) return;
      const club = String(fresh[0].club.t), mine = [...new Set([club, ...(clubs || []).map(String)])], left = [], E = { at: Date.parse(fresh[0].at), club, s: [] }, now = Date.now();
      for (const c of fresh) if (!(await T.get('own:' + this.tCid(c)))) left.push(c);
      for (const [k, w] of await T.list({ prefix: 'ew:' })) {
        if (now - w.at >= ELF_MS || !w.left.length) { await T.delete(k); continue; }
        if (!left.length) break; if (w.b === me || w.clubs.some((c) => mine.includes(c))) continue;   // never your own club's men
        const a = left.shift(), z = w.left.shift(), ka = this.tCid(a), kz = this.tCid(z), id = 'elf-' + ka, WE = await T.get('elf:' + w.b), rows = [];
        for (const [c, k, from, to] of [[a, ka, me, w.b], [z, kz, w.b, me]]) {
          const y = Object.assign({}, c); delete y.elf; delete y.box;
          await T.put('out:' + from + ':' + k, 1); await T.put('in:' + to + ':' + k, y); await T.put('own:' + k, { to, orig: from, at: now, tid: id });
          rows.push({ at: now, src: id, from, to, name: (await T.get('n:' + to)) || '', card: y });
        }
        E.s.push({ b: w.b, lost: ka, got: kz, ln: a.n, gn: z.n, gc: z.club.n }); WE.s.push({ b: me, lost: kz, got: ka, ln: z.n, gn: a.n, gc: a.club.n });
        await T.put('elf:' + w.b, WE); if (w.left.length) await T.put(k, w); else await T.delete(k);
        await T.put('log:' + id, rows); await T.put('mq:' + w.b, 1); await T.put('mq:' + me, 1);
      }
      await T.put('elf:' + me, E); if (left.length) await T.put('ew:' + String(now).padStart(14, '0') + ':' + me, { b: me, at: E.at, clubs: mine, left });
    });
  }
  async tElfView(me, S) {   // my swaps as they stand: st 'open' (we still have each other's man), 'home' (mine is back) or 'moved'
    const E = await S.get('elf:' + me); if (!E) return null; const s = [], names = {};
    for (const x of E.s) { const L = await S.get('own:' + x.lost), G = await S.get('own:' + x.got); names[x.b] = (await S.get('n:' + x.b)) || 'The owner of ' + x.gc;
      s.push(Object.assign({}, x, { st: L && L.to === me ? 'home' : L && L.to === x.b && G && G.to === me ? 'open' : 'moved', lc: (await S.get('in:' + x.b + ':' + x.lost)) || null, gcd: (await S.get('in:' + me + ':' + x.got)) || null })); }
    return { at: E.at, club: E.club, s, names };
  }
  // 🧩 who has which man: a small list of every binder's player cards, asked from the bot at most every 10 minutes and only when
  // somebody looks. Trades made since then are put right from own:, so a traded card always shows with its new owner.
  async tIndex() {
    const old = this.tIx, now = Date.now(); if (old && now - old.at < 600e3) return old;
    if (!this.tIxP) this.tIxP = (async () => {
      const M = new Map(), D = [...'0123456789abcdef'];
      for (let i = 0; i < 16; i += 4) for (const o of await Promise.all(D.slice(i, i + 4).map((d) => this.tBot('/cards/trade', { do: 'who', d })))) {
        if (!o || !o.ok) return null;
        for (const x of o.list) for (const [k, club, man, par, at, elf] of x.c) { const c = String(club); if (!M.has(c)) M.set(c, []); M.get(c).push({ k, b: x.b, m: man, p: par, at, elf }); }
      }
      return (this.tIx = { at: Date.now(), M });
    })().catch(() => null).finally(() => { this.tIxP = null; });
    return (await this.tIxP) || old || null;   // the bot didn't answer: the last list is better than none
  }
  async tWho(club, S) {   // { list: [{ id, who, m: man, p: parallel, up }], names }, or null
    const I = await this.tIndex(); if (!I) return null;
    const names = {}, hide = new Set([...(await S.list({ prefix: 'hide:' })).keys()].map((k) => k.slice(5))), list = [], now = Date.now();
    for (const x of (I.M.get(club) || []).filter((y) => now - y.at > 900e3).slice(0, 1500)) {   // 15 minutes, so nobody's pack is spoiled while they flip it
      const W = await S.get('own:' + x.k), who = W ? W.to : x.b; if (who === 'retired' || (x.elf && !W && now - x.at < ELF_MS)) continue;
      const L = await S.get('l:' + x.k), up = !!(L && L.who === who); if (!up && hide.has(who) && !(W && /^elf-/.test(W.tid))) continue;
      if (!(who in names)) names[who] = (await S.get('n:' + who)) || 'Collector';
      list.push({ id: x.k, who, m: x.m, p: x.p, up: up ? 1 : 0 });
    }
    return { list, names, at: I.at };
  }
  async tMail(o, to, B, text) {   // ✉️ an owner message about an offer, sent as the person making it (their sign-in, their Messages limits and blocks)
    const own = Object.keys(B.xmas || {}).find((k) => B.xmas[k] > 0) || String(((B.cards || []).find((c) => c.ed === 'preview' && c.club && c.club.t) || { club: {} }).club.t || ''), stub = this.ripStub('pm');
    if (!own || !stub) return false;
    try { const r = await (await stub.fetch('https://relay/pm', { method: 'POST', headers: { 'x-ip': 'trade:' + to }, body: JSON.stringify({ do: 'send', e: o.e, k: o.k, from: o.from, to: own, x: text, fromName: o.fromName }) })).json(); return !!(r && r.ok); } catch (_) { return false; }
  }
  async tHeld(id, S, live) {   // cards of this binder that are up for trade, or in an offer still open
    const H = new Set(); for (const x of (await S.list({ prefix: 'l:' })).values()) if (x.who === id) H.add(x.id);
    for (const x of (await S.list({ prefix: 'o:' })).values()) if (live(x)) { if (x.a === id) x.give.forEach((c) => H.add(c.cid)); if (x.b === id) x.get.forEach((c) => H.add(c.cid)); }
    return H;
  }
  async tTell(id) {   // the bot can't ask this relay, so it's told what trades changed in a binder: { b, out: [card ids], in: [cards], at }
    const S = this.ctx.storage, k = 'mq:' + id; await S.delete(k); const at = Date.now(), m = await this.tMoves(id, S), r = await this.tBot('/cards/trade', { do: 'moves', b: id, out: m.out, in: m.in, at });
    if (r && r.ok) return true; await S.put(k, 1); return false;
  }
  async tFlush() {   // hand finished trades to the bot's permanent card record; anything it misses is sent again next time
    if (this.tFl) return; this.tFl = true;
    try {
      for (let go = true; go;) {   // until nothing is waiting (trades can finish while this runs)
        const L = [...await this.ctx.storage.list({ prefix: 'log:', limit: 10 })]; if (!L.length) break;
        for (const [k, v] of L) { const r = await this.tBot('/cards/trade', { do: 'log', rows: v }); if (!r || !r.ok) { go = false; break; } await this.ctx.storage.delete(k); }
      }
      for (const k of (await this.ctx.storage.list({ prefix: 'mq:', limit: 20 })).keys()) if (!(await this.tTell(k.slice(3)))) break;
      for (const [k, v] of await this.ctx.storage.list({ prefix: 'rq:', limit: 10 })) { const r = await this.tBot('/cards/trade', Object.assign({ do: 'turnin' }, v)); if (!r || !r.ok) break; await this.ctx.storage.delete(k); }
    } catch (_) {}
    try { for (const [k, x] of await this.ctx.storage.list({ prefix: 'o:' })) if (Date.now() - x.at > 30 * 864e5) await this.ctx.storage.delete(k); } catch (_) {}   // old offers; finished trades stay under t:
    this.tFl = false;
  }
  async trade(req) {
    const S = this.ctx.storage, now = Date.now(), ip = req.headers.get('x-ip') || '?', DAY = 864e5;
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    const bid = (x) => String(x == null ? '' : x).replace(/[^0-9a-f]/g, '').slice(0, 12), ids = (x) => [...new Set((Array.isArray(x) ? x : []).map((y) => String(y).replace(/[^0-9a-z-]/g, '').slice(0, 24)).filter(Boolean))];
    const live = (o) => o.st === 'open' && now - o.at < 7 * DAY;
    const nameOf = async (id) => (await S.get('n:' + id)) || 'Collector';
    if (req.method !== 'POST') {
      const q = new URL(req.url).searchParams, b = bid(q.get('b')); if (b) return J(Object.assign({ ok: true }, await this.tMoves(b, S), q.get('held') ? { held: [...await this.tHeld(b, S, live)] } : {}));
      const cl = String(q.get('club') || '').replace(/\D/g, '').slice(0, 9); if (cl) { const w = await this.tWho(cl, S); return w ? J(Object.assign({ ok: true }, w)) : J({ ok: false, error: 'Couldn\'t look in the binders just now. Try again in a minute.' }, 503); }
      const L = [...(await S.list({ prefix: 'l:' })).values()].sort((x, y) => y.at - x.at).slice(0, 400), names = {};
      const P = [...(await S.list({ prefix: 'p:' })).values()].filter((x) => now - x.at < 30 * DAY).sort((x, y) => y.up - x.up).slice(0, 100);
      const T = [...(await S.list({ prefix: 't:', reverse: true, limit: 30 })).values()];
      for (const id of new Set([...L.map((x) => x.who), ...P.flatMap((x) => [x.who, ...x.re.map((r) => r.who)]), ...T.flatMap((x) => [x.a, x.b])])) names[id] = await nameOf(id);
      return J({ ok: true, now, list: L, posts: P, done: T, names, off: !!(await S.get('off')) });
    }
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || typeof o !== 'object') return J({ ok: false, error: 'Bad request.' }, 400);
    if (!this.limit('ti:' + ip, 120, 60000)) return J({ ok: false, error: 'Slow down a little.' }, 429);
    if (o.mk) {   // 🛡 Slip's mod key: take down a post, or one reply
      if (!(await modOk(o.mk))) return J({ ok: false, error: 'Not a mod.' }, 403);
      const P = await S.get('p:' + o.id); if (!P || o.do !== 'del') return J({ ok: false, error: 'That post is gone.' });
      if (o.r) { P.re = P.re.filter((r) => r.id !== o.r); await S.put('p:' + P.id, P); } else await S.delete('p:' + P.id);
      return J({ ok: true });
    }
    if (o.do === 'switch' || o.do === 'mdel') {   // 🛡 the admin page (cards/fixes/): the bot checks its admin key
      if (!this.limit('ta:' + ip, 20, 60000)) return J({ ok: false, error: 'Slow down a little.' }, 429);
      const r = await this.tBot('/cards/trade', { do: 'admin', key: String(o.key || '').slice(0, 200) }); if (!r || !r.ok) return J({ ok: false, error: r ? 'Wrong key.' : 'The bot didn\'t answer. Try again.' }, 403);
      if (o.do === 'switch') { if (o.off === true) await S.put('off', 1); else if (o.off === false) await S.delete('off'); return J({ ok: true, off: !!(await S.get('off')) }); }
      const P = await S.get('p:' + String(o.id || '')); if (P && o.r) { P.re = P.re.filter((x) => x.id !== o.r); await S.put('p:' + P.id, P); } else if (P) await S.delete('p:' + P.id);
      return J({ ok: true });
    }
    const A = await this.pmAuth(o); if (A.err) return J({ ok: false, error: A.err, out: !!A.out });
    const me = (await sha('cards|' + A.e)).slice(0, 12), nid = () => now.toString(36) + Math.floor(Math.random() * 1679616).toString(36).padStart(4, '0');
    const no = (error, more) => J(Object.assign({ ok: false, error }, more || {}));
    const words = async (x, max, name) => { const r = await this.tBot('/cards/trade', { do: 'check', x: String(x || '').slice(0, 400), max, name: !!name }); return !r ? { why: 'SmallBall.club is busy. Try again in a few seconds.' } : r.why ? { why: 'Please ' + r.why + '.' } : { t: r.t || '' }; };
    const base = async (id) => { const b = await this.tBase(id || me); return b; };
    const BUSY = 'Couldn\'t open the binder just now. Try again in a few seconds.';
    const mineOut = async () => {
      const B = await base(); if (!B) return no(BUSY);
      await this.tElves(me, B.cards, A.clubs);   // 🧝 in case the Rip page couldn't ask
      const M = await this.tHas(me, B, S), L = await S.list({ prefix: 'l:' }), up = [];
      const O = [...(await S.list({ prefix: 'o:' })).values()].filter((x) => (x.a === me || x.b === me) && (live(x) || now - x.at < 7 * DAY)).sort((x, y) => y.at - x.at).slice(0, 60), names = {};
      for (const [k, v] of L) if (v.who === me) { const c = k.slice(2); if (M.has(c)) up.push(c); else await S.delete(k); }
      for (const x of O) { names[x.a] = await nameOf(x.a); names[x.b] = await nameOf(x.b); if (x.st === 'open' && !live(x)) x.st = 'old'; }
      return J({ ok: true, me, clubs: A.clubs || [], name: (await S.get('n:' + me)) || '', cards: [...M].map(([k, c]) => Object.assign({}, c, { cid: k, no: this.tNo(c) || undefined })), cap: this.tCap(B), up, hide: !!(await S.get('hide:' + me)), elves: await this.tElfView(me, S), offers: O, names });
    };
    if (o.do === 'elves') {   // 🧝 the Rip page, right after your own Christmas pack (cards + the bot's signature), or later (cards read from the binder)
      const C = Array.isArray(o.cards) ? o.cards.slice(0, 3) : null, sig = C ? await this.tBot('/cards/trade', { do: 'elfsig', b: me, cards: C, sig: String(o.sig || '').slice(0, 64) }) : null;
      if (sig && sig.ok) await this.tElves(me, C, A.clubs); else { const B = await base(); if (!B) return no(BUSY); await this.tElves(me, B.cards, A.clubs); }
      const v = await this.tElfView(me, S); await this.tFlush(); return J({ ok: true, elves: v });
    }
    if (o.do === 'me') { const r = await mineOut(); await this.tFlush(); return r; }
    const PAUSED = 'Trading is paused right now. Your cards and offers are safe.';
    if (!['down', 'del', 'no', 'cancel'].includes(o.do) && await S.get('off')) return no(PAUSED);
    if (!this.limit('tw:' + me, 60, 10 * 60000)) return no('That\'s a lot of taps. Wait a few minutes.');
    if (o.do === 'name') { const w = await words(o.x, 20, true); if (w.why) return no(w.why); if (w.t.length < 2) return no('Pick a name with at least 2 letters.'); 
      const key = (x) => 'nk:' + x.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), had = await S.get('n:' + me), own = await S.get(key(w.t));   // one name per collector, so nobody can pose as someone else
      if (own && own !== me) return no('Another collector already uses "' + w.t + '". Try adding your club ID.');
      if (had) await S.delete(key(had)); await S.put(key(w.t), me); await S.put('n:' + me, w.t); return mineOut();
    }
    if (!(await S.get('n:' + me))) return no('Pick the name other collectors will see first.', { needName: true });
    if (o.do === 'up') {   // 🔁 mark a card Up for trade, with an optional "looking for" note
      const k = ids([o.c])[0], w = await words(o.x, 80); if (w.why) return no(w.why);
      const B = await base(); if (!B) return no(BUSY);
      const bad = await S.transaction(async (T) => {
        const c = (await this.tHas(me, B, T)).get(k); if (!c) return 'That card isn\'t in your binder.';
        if (this.tNo(c)) return this.tNo(c);
        if ([...(await T.list({ prefix: 'l:' })).values()].filter((x) => x.who === me && x.id !== k).length >= 40) return 'You can have 40 cards up for trade at once. Take one down first.';
        await T.put('l:' + k, { id: k, who: me, c, x: w.t, at: now }); return '';
      });
      return bad ? no(bad) : mineOut();
    }
    if (o.do === 'down') { const k = ids([o.c])[0], L = await S.get('l:' + k); if (L && L.who === me) await S.delete('l:' + k); return mineOut(); }
    if (o.do === 'hide') { if (o.on === true) await S.put('hide:' + me, 1); else if (o.on === false) await S.delete('hide:' + me); return mineOut(); }   // 🙈 only my cards up for trade can be seen here and asked for
    if (o.do === 'post' || o.do === 'reply') {
      const w = await words(o.x, o.do === 'post' ? 280 : 200); if (w.why) return no(w.why); if (!w.t) return no('Write something first.');
      if (o.do === 'post') {
        const P = [...(await S.list({ prefix: 'p:' })).values()].filter((x) => x.who === me && now - x.at < 30 * DAY); if (P.length >= 5) return no('You can have 5 posts up at once. Delete an old one first.');
        const id = nid(); await S.put('p:' + id, { id, who: me, x: w.t, at: now, up: now, re: [] }); return J({ ok: true, id });
      }
      const P = await S.get('p:' + String(o.id || '')); if (!P) return no('That post is gone.'); if (P.re.length >= 60) return no('That post is full. Start a new one.');
      P.re.push({ id: nid(), who: me, x: w.t, at: now }); P.up = now; await S.put('p:' + P.id, P); return J({ ok: true, id: P.id });
    }
    if (o.do === 'del') {
      const P = await S.get('p:' + String(o.id || '')); if (!P) return J({ ok: true });
      if (o.r) { P.re = P.re.filter((r) => !(r.id === o.r && r.who === me)); await S.put('p:' + P.id, P); } else if (P.who === me) await S.delete('p:' + P.id); else return no('That isn\'t your post.');
      return J({ ok: true });
    }
    if (o.do === 'offer') {   // my cards (give) for theirs (get): cards they marked Up for trade, or any other card unless they turned that off
      const give = ids(o.give), get = ids(o.get), to = bid(o.to);
      if (to === me) return no('That\'s your own card.'); if (!give.length || !get.length) return no('Pick at least one card on each side.'); if (give.length > 6 || get.length > 6) return no('Up to 6 cards on each side.');
      const w = await words(o.x, 120); if (w.why) return no(w.why);
      const [B, BT] = await Promise.all([base(), base(to)]); if (!B || !BT) return no(BUSY);
      const r = await S.transaction(async (T) => {
        const M = await this.tHas(me, B, T), g = give.map((k) => M.get(k)); if (g.some((c) => !c)) return no('One of those cards isn\'t in your binder any more.');
        const bad = g.map((c) => this.tNo(c)).find(Boolean); if (bad) return no(bad);
        const L = [], H = await this.tHas(to, BT, T), shut = await T.get('hide:' + to);
        for (const k of get) { const c = H.get(k), l = await T.get('l:' + k); if (!c) return no('They don\'t have one of those cards any more.'); if (this.tNo(c)) return no(this.tNo(c)); const W = shut ? await T.get('own:' + k) : null; if (shut && !(l && l.who === to) && !(W && /^elf-/.test(W.tid))) return no('This collector only trades cards they put up for trade.'); L.push({ c }); }
        const mine = [...(await T.list({ prefix: 'o:' })).values()].filter((x) => x.a === me && live(x)); if (mine.length >= 20) return no('You have 20 offers waiting. Take one back first.');
        if (mine.some((x) => x.b === to && x.give.map((c) => c.cid).sort().join() === give.slice().sort().join() && x.get.map((c) => c.cid).sort().join() === get.slice().sort().join())) return no('You already made that offer.');
        const id = nid(), tag = (c, k) => Object.assign({}, c, { cid: k });
        await T.put('o:' + id, { id, a: me, b: to, give: g.map((c, i) => tag(c, give[i])), get: L.map((x, i) => tag(x.c, get[i])), x: w.t, at: now, st: 'open' });
        return { ok: true, id, n: String(L[0].c.n || 'one of your cards').slice(0, 40) };
      });
      if (r instanceof Response) return r;
      const told = o.tell === true && await this.tMail(o, to, BT, '🃏 I made you a trade offer for ' + r.n + (get.length > 1 ? ' and ' + (get.length - 1) + ' more' : '') + '.' + (w.t ? ' "' + w.t + '"' : '') + ' See it: https://smallball.club/cards/trade/#offers');
      return J({ ok: true, id: r.id, told });
    }
    if (o.do === 'retire') {   // ♻️ turn in 10 regular cards for a mini pack: the cards leave every binder for good, then the bot makes the pack
      const k10 = ids(o.cards); if (k10.length !== 10) return no('Pick 10 cards to turn in.');
      const B = await base(); if (!B) return no(BUSY); if (B.turnin !== true) return no('Turn-ins aren\'t open yet.');
      const r = await S.transaction(async (T) => {
        if (await T.get('off')) return { error: PAUSED };
        const M = await this.tHas(me, B, T), C = k10.map((k) => M.get(k)); if (C.some((c) => !c)) return { error: 'One of those cards isn\'t in your binder any more.' };
        if (C.some((c) => c.limbo)) return { error: 'The elves still have one of those cards.' };
        if (C.some((c) => this.tOpen(c))) return { error: 'One of those cards is still filling in from its tournament.' };
        if (C.some((c) => c.kind || c.par || c.one)) return { error: 'Only regular player cards can be turned in.' };
        const H = await this.tHeld(me, T, live); if (k10.some((k) => H.has(k))) return { error: 'One of those cards is up for trade or in an open offer. Take it down first.' };
        const id = nid(), at = Date.now();
        for (const k of k10) { const W = await T.get('own:' + k), orig = W ? W.orig : me; await T.delete('in:' + me + ':' + k); if (orig === me) await T.put('out:' + me + ':' + k, 1); await T.put('own:' + k, { to: 'retired', orig, at, tid: id }); }
        const q = { id, who: me, at, cards: C }; await T.put('rq:' + id, q); await T.put('mq:' + me, 1); return { ok: true, q };
      });
      if (!r.ok) return no(r.error);
      await this.tTell(me);   // first, so the bot counts the 10 free slots before the new cards arrive
      const a = await this.tBot('/cards/trade', Object.assign({ do: 'turnin' }, r.q)); if (a && a.ok) await S.delete('rq:' + r.q.id);   // the bot answers the same id with the same pack, so asking twice is safe
      await this.tFlush(); return J({ ok: true, id: r.q.id, pack: (a && a.ok && a.pack) || null });   // null = the pack is on its way
    }
    if (o.do === 'no' || o.do === 'cancel') {
      const O = await S.get('o:' + String(o.id || '')); if (!O || O.st !== 'open' || (o.do === 'no' ? O.b : O.a) !== me) return no('That offer is already closed.');
      O.st = o.do === 'no' ? 'no' : 'back'; O.end = now; await S.put('o:' + O.id, O); return mineOut();
    }
    if (o.do === 'accept') {
      const O = await S.get('o:' + String(o.id || '')); if (!O || O.b !== me || !live(O)) return no('That offer is already closed.');
      const [BA, BB] = await Promise.all([base(O.a), base(O.b)]); if (!BA || !BB) return no(BUSY);
      const r = await S.transaction(async (T) => {
        if (await T.get('off')) return { error: PAUSED };
        const F = await T.get('o:' + O.id); if (!F || !live(F)) return { error: 'That offer is already closed.' };
        const MA = await this.tHas(F.a, BA, T), MB = await this.tHas(F.b, BB, T);
        if (F.give.some((c) => !MA.has(c.cid)) || F.get.some((c) => !MB.has(c.cid))) { F.st = 'void'; F.end = now; await T.put('o:' + F.id, F); return { error: 'One of those cards has already been traded, so this offer is closed.' }; }
        for (const [M, B, lose, gain, who] of [[MA, BA, F.give, F.get, 'Their'], [MB, BB, F.get, F.give, 'Your']]) {   // binder room: only a trade that adds cards can be refused
          const cap = this.tCap(B), was = [...M.values()].filter((c) => !this.tFree(c)).length, n = was - lose.filter((c) => !this.tFree(c)).length + gain.filter((c) => !this.tFree(c)).length;
          if (cap && n > was && n > cap) return { error: who + ' binder doesn\'t have room for this trade.' };
        }
        const rows = [], moved = new Set(); let at = Date.now();
        for (const x of [...F.give, ...F.get]) { const W = await T.get('own:' + x.cid); if (W && W.at >= at) at = W.at + 1; }   // a card's trades are always in time order
        for (const [cards, M, from, to] of [[F.give, MA, F.a, F.b], [F.get, MB, F.b, F.a]]) for (const x of cards) {
          const k = x.cid, c = M.get(k), W = await T.get('own:' + k), orig = W ? W.orig : from; moved.add(k);
          await T.delete('in:' + from + ':' + k); if (from === orig) await T.put('out:' + from + ':' + k, 1);
          if (to === orig) await T.delete('out:' + to + ':' + k); else { const y = Object.assign({}, c); delete y.box; await T.put('in:' + to + ':' + k, y); }   // the extras box is its old owner's
          await T.put('own:' + k, { to, orig, at, tid: F.id }); await T.delete('l:' + k);
          rows.push({ at, src: 'trade:' + F.id, from, to, name: (await T.get('n:' + to)) || '', card: c });
        }
        F.st = 'done'; F.end = at; await T.put('o:' + F.id, F);
        for (const [k, x] of await T.list({ prefix: 'o:' })) if (x.st === 'open' && x.id !== F.id && [...x.give, ...x.get].some((c) => moved.has(c.cid))) { x.st = 'void'; x.end = now; await T.put(k, x); }   // other offers with these cards close
        await T.put('t:' + String(at).padStart(14, '0') + ':' + F.id, { id: F.id, a: F.a, b: F.b, give: F.give, get: F.get, at });
        await T.put('log:' + F.id, rows); await T.put('mq:' + F.a, 1); await T.put('mq:' + F.b, 1); return { ok: true };
      });
      if (!r.ok) return no(r.error); await this.tFlush(); return mineOut();
    }
    return no('Unknown action.');
  }
  // 🃏 /rips (its own object, "rips"). The Rip page says "this pack is all flipped" (never earlier, so nobody's pull is spoiled);
  // the cards themselves are read from the bot's binder, never from the page, so nobody can put a made-up card on the air.
  //   p:<time>:<id> = a finished pack (id = binder + its lowest serial)     id:<id> = its key     q:<id> = waiting for the binder to catch up
  //   s:<binder> = { off, name, at }     h:<time>:<binder> = a card shown off     b:<time>:<id> = big pulls     tot = party totals
  //   v:<viewer> = their vote     vc = the vote's cards     off = 1 while paused
  ripSlim(c) { const x = Object.assign({}, c); for (const k of ['b', 'best', 's', 'raw', 'box']) delete x[k]; return x; }
  ripStub(n) { return relay(this.env, n); }
  async ripNames() {   // the names people picked on the trade forum, for anyone who hasn't set one here (asked at most once a minute)
    const now = Date.now();
    if (!this.ripNm || now - this.ripNm.t > 60000) {
      const N = { t: now, n: (this.ripNm && this.ripNm.n) || {} }; this.ripNm = N;
      try { const st = this.ripStub('trade'), j = st ? await (await st.fetch('https://relay/trade')).json() : null; if (j && j.names) for (const [k, v] of Object.entries(j.names)) if (v && v !== 'Collector') N.n[k] = v; } catch (_) {}
    }
    return this.ripNm.n;
  }
  async ripFlush() {   // put waiting packs on the air once the bot's binder has their cards
    if (this.ripFl) return; this.ripFl = true; const S = this.ctx.storage;
    try {
      const t0 = Date.now(), due = [...await S.list({ prefix: 'q:' })].filter(([, q]) => t0 >= q.next).sort((x, y) => x[1].next - y[1].next).slice(0, 40);
      const bases = await Promise.all(due.map(([, q]) => this.tBase(q.b)));
      for (let i = 0; i < due.length; i++) {
        const [k, q] = due[i], B = bases[i], M = new Map((B ? B.cards : []).map((c) => [this.tCid(c), c])), C = q.cards.map((x) => M.get(x)).filter(Boolean);
        if (C.length < q.cards.length) {
          q.n++; if (q.n >= RIP_RETRY.length) await S.delete(k); else { q.next = q.at + RIP_RETRY[q.n]; await S.put(k, q); }
          continue;
        }
        await S.delete(k); if (await S.get('id:' + q.id)) continue;
        const set = (await S.get('s:' + q.b)) || {}, T = (await S.get('tot')) || { packs: 0, cards: 0, santa: 0, hawt: 0, one: 0, gold: 0, holo: 0, star: 0, people: 0 };
        T.packs++; T.cards += C.length; if (!(await S.get('w:' + q.b))) { await S.put('w:' + q.b, 1); T.people++; }
        for (const c of C) { if (c.kind === 'gift' && c.g) { T.gifts = T.gifts || {}; T.gifts[c.g] = (T.gifts[c.g] || 0) + 1; } else if (c.kind === 'gift') T.santa = Math.max(T.santa + 1, Number(c.santaNo) || 0); else if (c.par === 'hawt') T.hawt = Math.max(T.hawt + 1, Number(c.hawtNo) || 0); else if (c.par === 'one') T.one++; else if (c.par === 'gold') T.gold++; else if (c.par === 'holo') T.holo++; else if (c.par === 'star') T.star++; }
        await S.put('tot', T);
        const key = 'p:' + String(q.at).padStart(14, '0') + ':' + q.id; await S.put('id:' + q.id, key);
        if (set.off) continue;   // counted, never shown
        const cards = C.filter((c) => c.kind !== 'tph').sort((a, b) => RIP_RANK(b) - RIP_RANK(a)).map((c) => this.ripSlim(c)); if (!cards.length) continue;
        const club = (C.find((c) => c.club && c.club.n) || {}).club || {};
        await S.put(key, { id: q.id, b: q.b, at: q.at, src: q.src, n: C.length, no: Number(q.no) || 0, club: { t: club.t || 0, n: club.n || '' }, cards, rx: {} });
        if (RIP_BIG(cards[0])) await S.put('b:' + key.slice(2), { id: q.id, b: q.b, at: q.at, card: cards[0] });
        this.ripV = null;
      }
      if (!this.ripSw || Date.now() - this.ripSw > 3600e3) {   // keep the last 300 packs and a day of shown-off cards
        this.ripSw = Date.now(); const P = [...(await S.list({ prefix: 'p:' })).keys()]; for (const k of P.slice(0, Math.max(0, P.length - 300))) await S.delete(k);
        const H = await S.list({ prefix: 'h:', end: 'h:' + String(Date.now() - 864e5).padStart(14, '0') }); for (const k of H.keys()) await S.delete(k);
      }
    } catch (_) {}
    this.ripFl = false;
  }
  async ripCands() {   // the vote's cards are picked once, when it opens: the rarest pulls of the party, earliest first among equals
    const S = this.ctx.storage, had = await S.get('vc'); if (had) return had;
    let L = [...(await S.list({ prefix: 'b:' })).values()].sort((a, b) => RIP_BIG(b.card) - RIP_BIG(a.card) || a.at - b.at).slice(0, 6);
    if (L.length < 3) L = L.concat([...(await S.list({ prefix: 'p:' })).values()].filter((p) => !L.some((x) => x.id === p.id)).sort((a, b) => RIP_RANK(b.cards[0]) - RIP_RANK(a.cards[0]) || a.at - b.at).slice(0, 6 - L.length).map((p) => ({ id: p.id, b: p.b, at: p.at, card: p.cards[0] })));
    if (L.length >= 2) await S.put('vc', L); return L;
  }
  async ripOut() {
    const S = this.ctx.storage, now = Date.now(); if (this.ripV && now - this.ripV.now < 3000) return this.ripV;
    if (await S.get('off')) return { ok: true, off: true, now, packs: [], big: [], show: [], tot: null, vote: null };
    const F = await this.ripNames(), names = {}, off = {};
    const who = async (b) => { if (!(b in names)) { const s = (await S.get('s:' + b)) || {}; off[b] = !!s.off; names[b] = s.name || F[b] || 'A collector'; } return names[b]; };
    const tidy = async (L) => { const out = []; for (const x of L) { const n = await who(x.b); if (!off[x.b]) out.push(Object.assign({}, x, { who: n })); } return out; };
    const packs = await tidy([...(await S.list({ prefix: 'p:', reverse: true, limit: 12 })).values()]), big = await tidy([...(await S.list({ prefix: 'b:', reverse: true, limit: 12 })).values()]);
    const show = await tidy([...(await S.list({ prefix: 'h:', reverse: true, limit: 8 })).values()]);
    let vote = null;
    if (now >= RIP_VOTE[0] && now < RIP_VOTE[1] + 6 * 3600e3) { const c = {}; let n = 0; for (const x of (await S.list({ prefix: 'v:' })).values()) { c[x] = (c[x] || 0) + 1; n++; } const L = await tidy(await this.ripCands()); vote = { open: now < RIP_VOTE[1], ends: RIP_VOTE[1], n, opts: L.map((x) => Object.assign({}, x, { votes: c[x.id] || 0 })) }; }
    return (this.ripV = { ok: true, now, packs, big, show, lines: RIP_LINES, tot: (await S.get('tot')) || null, vote });
  }
  async rips(req) {
    const S = this.ctx.storage, now = Date.now(), ip = req.headers.get('x-ip') || '?', J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } }), no = (error, st) => J({ ok: false, error }, st || 200);
    if (req.method !== 'POST') { await this.ripFlush(); return J(await this.ripOut()); }
    let o = null; try { o = await req.json(); } catch (_) {}
    if (!o || typeof o !== 'object') return no('Bad request.', 400);
    if (!this.limit('ri:' + ip, 90, 60000)) return no('Slow down a little.', 429);
    const pid = String(o.id || '').replace(/[^0-9a-f-]/g, '').slice(0, 40);
    if (o.mk) {
      if (!(await modOk(o.mk))) return no('Not a mod.', 403);
      if (o.do === 'pause') { if (o.off) await S.put('off', 1); else await S.delete('off'); this.ripV = null; return J({ ok: true, off: !!o.off }); }
      if (o.do === 'hide') { const k = await S.get('id:' + pid); if (k) { await S.delete(k); await S.delete('b:' + k.slice(2)); } for (const [hk, h] of await S.list({ prefix: 'h:' })) if (h.id === pid) await S.delete(hk); const V = await S.get('vc'); if (V) await S.put('vc', V.filter((x) => x.id !== pid)); this.ripV = null; return J({ ok: true }); }
      return no('Unknown action.', 400);
    }
    if (o.do === 'pull') {
      const b = String(o.b || ''), cards = [...new Set((Array.isArray(o.cards) ? o.cards : []).map(String).filter((x) => /^\d{1,9}-[0-9a-z]{6,10}$/.test(x)))].slice(0, 14);
      if (!/^[0-9a-f]{12}$/.test(b) || !cards.length) return no('Bad request.', 400);
      if (cards.some((x) => Math.abs(now - parseInt(x.split('-')[1], 36)) > 2 * 864e5)) return no('That pack is old news.');
      const id = b + '-' + Math.min(...cards.map((x) => Number(x.split('-')[0])));
      if (await S.get('id:' + id) || await S.get('q:' + id)) return J({ ok: true, id });
      if (!this.limit('rp:' + b, 20, 3600e3) || !this.limit('rq:' + ip, 40, 60000)) return no('Slow down a little.', 429);
      if ((await S.list({ prefix: 'q:', limit: 2000 })).size >= 2000) return no('Busy.', 429);
      await S.put('q:' + id, { id, b, cards, at: now, next: now, n: 0, src: ['xmas', 'leg', 'hill', 'mini', 'turnin'].includes(o.src) ? o.src : 'xmas', no: Math.min(12, Math.max(0, Math.floor(Number(o.no)) || 0)) });
      await this.ripFlush(); return J({ ok: true, id });
    }
    if (o.do === 'rx') {
      if (!VID.test(o.v || '') || !RIP_RX.includes(o.e)) return no('Bad reaction.', 400);
      if (!this.limit('rr:' + o.v, 12, 60000)) return no('Slow down a little.', 429);
      const k = await S.get('id:' + pid), P = k ? await S.get(k) : null; if (!P) return no('That pull is gone.');
      const mk = o.v + '|' + pid + '|' + o.e; this.ripRx = this.ripRx || new Set(); if (this.ripRx.size > 20000) this.ripRx.clear(); if (this.ripRx.has(mk)) return J({ ok: true, rx: P.rx }); this.ripRx.add(mk);
      P.rx[o.e] = (P.rx[o.e] || 0) + 1; await S.put(k, P); this.ripV = null; return J({ ok: true, rx: P.rx });
    }
    if (o.do === 'vote') {
      if (!VID.test(o.v || '')) return no('Bad request.', 400); if (now < RIP_VOTE[0] || now >= RIP_VOTE[1]) return no('Voting isn\'t open.');
      if (!(await this.ripCands()).some((x) => x.id === pid)) return no('That card isn\'t in the vote.');
      if (!(await S.get('v:' + o.v)) && !this.limit('rv:' + ip, 6, 12 * 3600e3)) return no('That\'s a lot of votes from one place.', 429);
      await S.put('v:' + o.v, pid); this.ripV = null; return J({ ok: true });
    }
    if (!['me', 'set', 'show'].includes(o.do)) return no('Unknown action.', 400);
    const A = await this.pmAuth(o); if (A.err) return J({ ok: false, error: A.err, out: !!A.out });
    const me = (await sha('cards|' + A.e)).slice(0, 12), s = (await S.get('s:' + me)) || {}, mine = async () => J({ ok: true, on: !s.off, name: s.name || (await this.ripNames())[me] || '', lines: RIP_LINES });
    if (o.do === 'me') return mine();
    if (!this.limit('rw:' + me, 30, 10 * 60000)) return no('That\'s a lot of taps. Wait a few minutes.');
    if (o.do === 'set') {
      if (typeof o.on === 'boolean') { s.off = !o.on; s.at = now; await S.put('s:' + me, s); this.ripV = null; }
      if (o.x != null) {   // the name is the trade forum's own (word check, first-name rule, nobody can pose as someone else)
        let r = null; try { const st = this.ripStub('trade'); r = st ? await (await st.fetch('https://relay/trade', { method: 'POST', headers: { 'x-ip': ip }, body: JSON.stringify({ do: 'name', e: o.e, k: o.k, x: String(o.x).slice(0, 60) }) })).json() : null; } catch (_) {}
        if (!r || !r.ok) return no((r && r.error) || 'Couldn\'t save the name just now. Try again in a minute.');
        s.name = String(r.name || '').slice(0, 24); await S.put('s:' + me, s); this.ripV = null;
      }
      return mine();
    }
    // 🙌 show off one card you own right now (trades counted), with one of the ready-made lines, at most every 5 minutes
    const cid = String(o.c || ''), line = Number(o.line); if (!/^\d{1,9}-[0-9a-z]{6,10}$/.test(cid) || !RIP_LINES[line]) return no('Pick a card and a line.');
    if (s.off) return no('You turned SBSN off for your cards. Turn it on first.');
    if (s.sh && now - s.sh < 5 * 60000) return no('One card every 5 minutes. Yours was just on its way.');
    const B = await this.tBase(me); let mv = null; try { mv = await (await this.ripStub('trade').fetch('https://relay/trade?b=' + me)).json(); } catch (_) {}
    if (!B || !mv || !mv.ok) return no('Couldn\'t open your binder just now. Try again in a few seconds.');
    const c = (mv.in || []).find((x) => this.tCid(x) === cid) || (!(mv.out || []).includes(cid) && B.cards.find((x) => this.tCid(x) === cid));
    if (!c || c.kind === 'tph') return no('That card isn\'t in your binder.');
    s.sh = now; await S.put('s:' + me, s); await S.put('h:' + String(now).padStart(14, '0') + ':' + me, { id: me + '-s' + Number(cid.split('-')[0]), b: me, at: now, line, card: this.ripSlim(c) });
    this.ripV = null; return J({ ok: true });
  }
  // 🚨 the party runs with nobody at the desk: if Twitch goes off, or On Air stops sending while Twitch is on, the bot tells Slip
  async ripWatch(now, tw) {
    const S = this.ctx.storage, W = (await S.get('ripw')) || { live: 0, off: 0, told: {}, mute: 0 }; if (!tw) return;
    let why = '';
    if (tw.live) {
      W.live = now; W.off = 0; let st = null; try { st = await (await this.ripStub('sbsn').fetch('https://relay/state')).json(); } catch (_) {}
      if (st && st.live !== false) { W.oa = now; W.mute = 0; } else if (st && W.oa) { W.mute++; if (W.mute >= 2) why = 'onair'; }
    } else if (W.live) { W.off++; if (W.off >= 2) why = 'twitch'; }
    if (why && now - (W.told[why] || 0) > 30 * 60000) {
      let r = null; try { r = await Promise.race([this.env.BOT.fetch('https://smallball-bot/sbsn/want', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ down: why }) }), new Promise((ok) => setTimeout(ok, 3000))]); } catch (_) {}
      if (r && r.ok) { W.told[why] = now; if (why === 'twitch') { W.live = 0; W.oa = 0; } }   // said once per drop; armed again when it's back
    }
    await S.put('ripw', W);
  }
  async fetch(req) {
    if (new URL(req.url).pathname === '/rips') return this.rips(req);
    if (new URL(req.url).pathname === '/trade') return this.trade(req);
    if (new URL(req.url).pathname === '/want') return this.want(req);
    if (new URL(req.url).pathname === '/sbrx') return this.sbrx(req);
    if (new URL(req.url).pathname === '/room') return this.room(req);
    if (new URL(req.url).pathname === '/views') return this.views(req);
    if (new URL(req.url).pathname === '/vtick') { await this.vTick(); return new Response('ok'); }
    if (new URL(req.url).pathname === '/pm') return this.pm(req);
    if (new URL(req.url).pathname === '/club') return this.club(req);
    if (req.method === 'POST') { this.v = await req.text(); this.at = Date.now(); return new Response('ok'); }
    const fresh = this.v && Date.now() - this.at < STALE;
    return new Response(fresh ? this.v : JSON.stringify({ live: false, at: this.at || 0 }), { headers: { 'content-type': 'application/json' } });
  }
}
// Cloudflare's "Durable Objects" starter names its class MyDurableObject; exporting both names lets this file be
// pasted straight over the starter without changing any setting.
export { SbsnLive as MyDurableObject };

function relay(env, name) {
  const ns = env.LIVE || env.MY_DURABLE_OBJECT || Object.values(env).find((v) => v && typeof v.idFromName === 'function');
  return ns ? ns.get(ns.idFromName(name || 'sbsn')) : null;
}
const out = (body, status = 200, extra) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers: Object.assign({ 'content-type': 'application/json' }, CORS, extra || {}) });

export default {
  // 📈 every 2 minutes (wrangler.json "triggers"): sample the viewership into the room object
  async scheduled(ev, env, ctx) { const stub = relay(env, 'room'); if (stub) ctx.waitUntil(stub.fetch('https://relay/vtick').catch(() => {})); },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === '/' ) return out({ ok: true, what: 'SBSN live relay', state: '/state', room: '/room' });
    if (url.pathname === '/room') {   // 📺 Community Channel room: never cached (it counts who's watching)
      const stub = relay(env, 'room'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST' && Number(req.headers.get('content-length') || 0) > 4096) return out({ error: 'Too big.' }, 413);
      const r = await stub.fetch('https://relay/room' + url.search, { method: req.method === 'POST' ? 'POST' : 'GET', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: req.method === 'POST' ? (await req.text()).slice(0, 4096) : undefined });
      return out(await r.text(), r.status, { 'cache-control': 'no-store' });
    }
    if (url.pathname === '/views') {   // 📈 viewership history: the room object; GETs cached 60 s per Cloudflare location
      const stub = relay(env, 'room'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST') { const r = await stub.fetch('https://relay/views', { method: 'POST', body: (await req.text()).slice(0, 2048) }); return out(await r.text(), r.status, { 'cache-control': 'no-store' }); }
      const cache = caches.default, ck = new Request(url.origin + '/views' + url.search);
      const hit = await cache.match(ck); if (hit) return hit;
      const r = await stub.fetch('https://relay/views' + url.search);
      const res = out(await r.text(), r.status, { 'cache-control': 'public, max-age=60' });
      if (r.ok) ctx.waitUntil(cache.put(ck, res.clone()));
      return res;
    }
    if (url.pathname === '/want') {   // 📣 "I could use some SBSN right now": its own object ("want"); GETs cached 20 s per Cloudflare location
      const stub = relay(env, 'want'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST') {
        if (Number(req.headers.get('content-length') || 0) > 2048) return out({ error: 'Too big.' }, 413);
        const r = await stub.fetch('https://relay/want', { method: 'POST', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: (await req.text()).slice(0, 2048) });
        return out(await r.text(), r.status, { 'cache-control': 'no-store' });
      }
      const cache = caches.default, ck = new Request(url.origin + '/want'), hit = await cache.match(ck); if (hit) return hit;
      const r = await stub.fetch('https://relay/want'), res = out(await r.text(), r.status, { 'cache-control': 'public, max-age=20' });
      if (r.ok) ctx.waitUntil(cache.put(ck, res.clone()));
      return res;
    }
    if (url.pathname === '/trade') {   // 🔁 Collector Cards trading: its own object ("trade"); the public board is cached 10 s per Cloudflare location
      const stub = relay(env, 'trade'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST') {
        if (Number(req.headers.get('content-length') || 0) > 8192) return out({ error: 'Too big.' }, 413);
        const r = await stub.fetch('https://relay/trade', { method: 'POST', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: (await req.text()).slice(0, 8192) });
        return out(await r.text(), r.status, { 'cache-control': 'no-store' });
      }
      const b = String(url.searchParams.get('b') || '').replace(/[^0-9a-f]/g, '').slice(0, 12);
      if (b) { const r = await stub.fetch('https://relay/trade?b=' + b + (url.searchParams.get('held') ? '&held=1' : '')); return out(await r.text(), r.status, { 'cache-control': 'no-store' }); }
      const cl = String(url.searchParams.get('club') || '').replace(/\D/g, '').slice(0, 9);
      if (cl) {   // 🧩 who has this club's men: cached 30 s
        const cache = caches.default, ck = new Request(url.origin + '/trade?club=' + cl), hit = await cache.match(ck); if (hit) return hit;
        const r = await stub.fetch('https://relay/trade?club=' + cl), res = out(await r.text(), r.status, { 'cache-control': r.ok ? 'public, max-age=30' : 'no-store' }); if (r.ok) ctx.waitUntil(cache.put(ck, res.clone())); return res;
      }
      const cache = caches.default, ck = new Request(url.origin + '/trade'), hit = await cache.match(ck); if (hit && !url.searchParams.has('now')) return hit;
      const r = await stub.fetch('https://relay/trade'), res = out(await r.text(), r.status, { 'cache-control': 'public, max-age=10' });
      if (r.ok) ctx.waitUntil(cache.put(ck, res.clone()));
      return res;
    }
    if (url.pathname === '/rips') {   // 🃏 Rip Party feed: its own object ("rips"); the feed is cached 4 s per Cloudflare location
      const stub = relay(env, 'rips'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST') {
        if (Number(req.headers.get('content-length') || 0) > 2048) return out({ error: 'Too big.' }, 413);
        const r = await stub.fetch('https://relay/rips', { method: 'POST', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: (await req.text()).slice(0, 2048) });
        return out(await r.text(), r.status, { 'cache-control': 'no-store' });
      }
      const cache = caches.default, ck = new Request(url.origin + '/rips'), hit = await cache.match(ck); if (hit) return hit;
      const r = await stub.fetch('https://relay/rips'), res = out(await r.text(), r.status, { 'cache-control': 'public, max-age=4' });
      if (r.ok) ctx.waitUntil(cache.put(ck, res.clone()));
      return res;
    }
    if (url.pathname === '/sbrx') {   // 👍 reactions on SmallBall's Community chat (kit only): their own object ("sbrx"), never cached
      const stub = relay(env, 'sbrx'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST' && Number(req.headers.get('content-length') || 0) > 1024) return out({ error: 'Too big.' }, 413);
      const r = await stub.fetch('https://relay/sbrx' + url.search, { method: req.method === 'POST' ? 'POST' : 'GET', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: req.method === 'POST' ? (await req.text()).slice(0, 1024) : undefined });
      return out(await r.text(), r.status, { 'cache-control': 'no-store' });
    }
    if (url.pathname === '/pm') {   // ✉️ owner-to-owner messages: its own object ("pm"), never cached
      const stub = relay(env, 'pm'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST' && Number(req.headers.get('content-length') || 0) > 8192) return out({ error: 'Too big.' }, 413);
      const r = await stub.fetch('https://relay/pm', { method: req.method === 'POST' ? 'POST' : 'GET', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: req.method === 'POST' ? (await req.text()).slice(0, 8192) : undefined });
      return out(await r.text(), r.status, { 'cache-control': 'no-store' });
    }
    if (url.pathname === '/club') {   // 🏠 Lockout League clubhouse chats: their own object ("club"), never cached
      const stub = relay(env, 'club'); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);
      if (req.method === 'POST' && Number(req.headers.get('content-length') || 0) > 4096) return out({ error: 'Too big.' }, 413);
      const r = await stub.fetch('https://relay/club', { method: req.method === 'POST' ? 'POST' : 'GET', headers: { 'x-ip': req.headers.get('cf-connecting-ip') || '?' }, body: req.method === 'POST' ? (await req.text()).slice(0, 4096) : undefined });
      return out(await r.text(), r.status, { 'cache-control': 'no-store' });
    }
    if (url.pathname !== '/state') return out({ error: 'Not found' }, 404);
    const stub = relay(env); if (!stub) return out({ error: 'The Durable Object binding is missing.' }, 503);

    if (req.method === 'GET') {
      // Each Cloudflare location keeps a copy for 2 seconds, so a crowd of viewers costs one Durable Object call per city.
      const cache = caches.default, ck = new Request(url.origin + '/state');
      const hit = await cache.match(ck); if (hit) return hit;
      const r = await stub.fetch('https://relay/state');
      const res = out(await r.text(), 200, { 'cache-control': 'public, max-age=2' });
      ctx.waitUntil(cache.put(ck, res.clone()));
      return res;
    }
    if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
    const len = Number(req.headers.get('content-length') || 0); if (len > MAX) return out({ error: 'Too big.' }, 413);
    const text = await req.text(); if (text.length > MAX) return out({ error: 'Too big.' }, 413);
    let o = null; try { o = JSON.parse(text); } catch (_) {}
    const secret = env.SBSN_KEY || env.SHARED_SECRET;
    if (!o || !secret || o.key !== secret) return out({ error: 'Wrong key.' }, 403);
    const st = o.state && typeof o.state === 'object' ? o.state : { live: false };
    st.at = Date.now();
    await stub.fetch('https://relay/state', { method: 'POST', body: JSON.stringify(st) });
    return out({ ok: true, at: st.at });
  }
};
