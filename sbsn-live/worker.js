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
     POST /room { do:'chat', v, name, text }   📺 the Community Channel's own chat (kept in this object's storage, last 200); GET /room?...&c=<cseq> answers cm: messages after cseq
     POST /room { do:'skip', v, g, on }    ⏭ skip this game: passes at half the room (at least 2; a lone viewer skips at once), then anyone picks the next
     POST /room { do:'skip-done', v, g, pick }   the picker's new game (so every kit swaps right away)
     POST /room { do:'line', v, g, who, text, ck, k }   the booth's line (text only); GET /room?...&l=<lseq> answers ln: lines after lseq

   No player data beyond what is already on the stream. Play money only. Paste into Cloudflare: see README.md. */

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
const MAX = 64 * 1024;          // a snapshot is a few KB; anything bigger is refused
const STALE = 120 * 1000;       // no update for 2 minutes = off the air

import { DurableObject } from 'cloudflare:workers';

const RX = ['🔥', '😱', '⚾', '👏', '😂', '💪'];
const VID = /^[a-z0-9]{6,20}$/;
const RXM = ['🔥', '😂', '👏', '😱'];
const VK = /^[a-z0-9]{16,40}$/;   // each kit's private room key: viewer ids are seen by others, this never is
// 🛡 Community Channel mods: only the SHA-256 of Slip's mod key lives here (the key itself is in his private kit only).
const MOD_HASH = '047bec4e82e2d81140e4deae4f881c35fb4c34446183b9e099c4bb67edf4d4bc';
async function modOk(k) {
  if (typeof k !== 'string' || k.length < 16 || k.length > 100) return false;
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('') === MOD_HASH;
}
const txt = (x, n) => String(x == null ? '' : x).replace(/[<>]/g, '').slice(0, n);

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
  async room(req) {
    const url = new URL(req.url), now = Date.now(), ip = req.headers.get('x-ip') || '?';
    await this.chatLoad(); await this.modsLoad();
    const J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json' } });
    if (req.method === 'GET') {
      const v = url.searchParams.get('v') || '';
      if (VID.test(v) && (this.seen.has(v) || this.seen.size < 5000) && this.limit('h:' + ip, 40, 60000)) {
        this.seen.set(v, now);   // 👀 who's watching: the name the kit sends (its SmallBall owner name), or none = "a fan"
        const nm = String(url.searchParams.get('nm') || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
        if (nm) this.names.set(v, nm); else this.names.delete(v);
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
  async fetch(req) {
    if (new URL(req.url).pathname === '/room') return this.room(req);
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
