# 📱 SBSN live relay

`worker.js` is a small Cloudflare Worker with one Durable Object. On Air (private kit) sends it a snapshot of the
broadcast every few seconds (score bar, line score, box score, open Dinger lines); the SBSN Companion at
**smallball.club/sbsnlive/** reads it and draws them natively, so phone viewers don't have to read the overlay.

- `GET /state`: the latest snapshot (cached 2 seconds per Cloudflare location), or `{"live":false}` after 2 quiet minutes.
- `POST /state` `{ key, state }`: only with the `SBSN_KEY` secret.
- Memory only, no storage. Free plan: Durable Objects (SQLite-backed) are included; one call per update and at most one
  read per Cloudflare location every 2 seconds.

## Putting it live (Slip, once, about 5 minutes)
1. dash.cloudflare.com → **Compute (Workers)** → **Create** → **Start from a template** → pick the **Durable Objects**
   starter ("Hello World Durable Object"). Name it exactly **`sbsn-live`** → **Deploy**.
   (The address has to be `sbsn-live.bamafan425.workers.dev`, because On Air and the companion use that name.)
2. **Edit code** → select all in `worker.js` (or `index.js`) → paste this folder's `worker.js` from main → **Deploy**.
3. The Worker's **Settings** → **Variables and Secrets** → **Add** → type **Secret**, name `SBSN_KEY`, value = the same
   admin key you pasted in the Producer Desk's 🔴 Tell the Club Kits box → **Deploy**.
4. Open https://sbsn-live.bamafan425.workers.dev/state : it should say `{"live":false,...}`.
5. On the Producer Desk, switch on **📱 Live companion feed** (or type `!onair pub on` in chat). Within a few seconds
   the companion's 📺 Game tab shows the score.

If step 2 says a class isn't exported, send Claude the message: the starter used a different class name.

Updating later: paste the new file over the old one, like the Discord bot.
