/* 📱 SBSN live relay (Cloudflare Worker + one Durable Object).
   On Air (Slip's private kit, ⚙ switch "📱 Live companion feed") POSTs a small snapshot of what's on the broadcast every
   few seconds: the score bar, the line score and box score of the game on the air, and the open Dinger lines. The SBSN
   Companion (smallball.club/sbsnlive/) reads it with GET /state. A Durable Object holds the latest snapshot in memory,
   so every viewer sees it within a second or two (KV can take up to a minute to reach other cities).

     GET  /state                         the latest snapshot, or {"live":false} when nothing has come in for 2 minutes
     POST /state  { key, state }         key = the SBSN_KEY secret (the same admin key as the bot's 🔴 Tell the Club Kits)

   No player data beyond what is already on the stream. Play money only. Paste into Cloudflare: see README.md. */

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
const MAX = 64 * 1024;          // a snapshot is a few KB; anything bigger is refused
const STALE = 120 * 1000;       // no update for 2 minutes = off the air

import { DurableObject } from 'cloudflare:workers';

export class SbsnLive extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.v = null; this.at = 0; }
  async fetch(req) {
    if (req.method === 'POST') { this.v = await req.text(); this.at = Date.now(); return new Response('ok'); }
    const fresh = this.v && Date.now() - this.at < STALE;
    return new Response(fresh ? this.v : JSON.stringify({ live: false, at: this.at || 0 }), { headers: { 'content-type': 'application/json' } });
  }
}
// Cloudflare's "Durable Objects" starter names its class MyDurableObject; exporting both names lets this file be
// pasted straight over the starter without changing any setting.
export { SbsnLive as MyDurableObject };

function relay(env) {
  const ns = env.LIVE || env.MY_DURABLE_OBJECT || Object.values(env).find((v) => v && typeof v.idFromName === 'function');
  return ns ? ns.get(ns.idFromName('sbsn')) : null;
}
const out = (body, status = 200, extra) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers: Object.assign({ 'content-type': 'application/json' }, CORS, extra || {}) });

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === '/' ) return out({ ok: true, what: 'SBSN live relay', state: '/state' });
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
