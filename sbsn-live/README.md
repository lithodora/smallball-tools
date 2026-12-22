# 📱 SBSN live relay

`worker.js` is a small Cloudflare Worker with one Durable Object. On Air (private kit) sends it a snapshot of the
broadcast every few seconds (score bar, line score, box score, open Dinger lines); the SBSN Companion at
**smallball.club/sbsnlive/** reads it and draws them natively, so phone viewers don't have to read the overlay.

- `GET /state`: the latest snapshot (cached 2 seconds per Cloudflare location), or `{"live":false}` after 2 quiet minutes.
- `POST /state` `{ key, state }`: only with the `SBSN_KEY` secret.
- `GET /room` / `POST /room`: the Club Kit's 📺 Community Channel room (1.204.0+): who's watching, crowd reactions, the next-game vote. Its own Durable Object instance, memory only, never cached.
- `/room` also keeps the 📺 Community Channel chat (1.215.0+: `POST {do:"chat"}`, last 200 in the object's storage, `GET ?c=<n>`) and who's watching (`GET ?nm=<name>` → `who`).
- `/room` also counts ⏭ skip votes (1.214.0+: `POST {do:"skip"}`, `{do:"skip-done"}`; passes at half the room, at least 2, or at once for a lone viewer).
- `/room` also says who drives the channel (1.216.0+: `POST {do:"drive", v, name, leave}` every 10 s from the kit with the channel open; stale after 25 s, `leave:true` hands off at once; `GET` → `driver`). Only the driver picks the next game.
- `/room` mod controls (1.217.0+: `POST {do:"mod", k, act}` bench / unbench / super / unsuper a viewer id, del a chat line; only the SHA-256 of the mod key is in worker.js, the key is in Slip's private kit). Benched = no drive/skip/vote; super = takes the wheel, skip passes at once.
- `/room` chat extras (1.219.0+): `do:"pick"` who-wins picks (GET with g → `pk`), `do:"rxm"` reactions on chat lines (GET with c → `crx`), mod `act:"pin"/"unpin"` (GET → `pin`).
- Booth stale after 16 s (kits beat every 6 s); picks saved in storage (1.220.0).
- `/room` also holds the 📻 shared radio booth (1.212.0+): `POST {do:"booth"}` claims or keeps the booth (one kit at a time, stale after 25 s, `leave:true` hands it off), `POST {do:"line"}` (booth only) stores a radio line, `GET /room?l=<n>` returns lines after n. Text only, last 60 lines, 2 minutes.
- Memory only, no storage. Free plan: Durable Objects (SQLite-backed) are included; one call per update and at most one
  read per Cloudflare location every 2 seconds.

## Putting it live (Slip, once, about 5 minutes, no code)
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/slipnsliders/smallball-tools/tree/main/sbsn-live)

1. Click the **Deploy to Cloudflare** button above (it opens
   https://deploy.workers.cloudflare.com/?url=https://github.com/slipnsliders/smallball-tools/tree/main/sbsn-live ).
2. Sign in to Cloudflare and, if asked, connect GitHub (it makes a small copy of this folder in your GitHub account).
3. Keep the name **`sbsn-live`** (the address has to be `sbsn-live.bamafan425.workers.dev`, because On Air and the
   companion use that name). If it asks for **SBSN_KEY**, paste the same admin key you pasted in the Producer Desk's
   🔴 Tell the Club Kits box. Click **Create and deploy** and wait for the green check (a minute or two).
4. If it didn't ask for SBSN_KEY: the Worker's **Settings** → **Variables and Secrets** → **Add** → type **Secret**, name
   `SBSN_KEY`, value = that admin key → **Deploy**.
5. Open https://sbsn-live.bamafan425.workers.dev/state : it should say `{"live":false,...}`.
6. On the Producer Desk, switch on **📱 Live companion feed** (or type `!onair pub on` in chat). Within a few seconds
   the companion's 📺 Game tab shows the score.

Why a button and not the dashboard: the Cloudflare dashboard can't create a Durable Object on its own; the button sets
it up from `wrangler.json` here (Durable Object `SbsnLive`, binding `LIVE`, free-plan SQLite class).

Updating later: the button made a copy of this folder in Slip's GitHub; change `worker.js` there and Cloudflare redeploys it by itself (or delete the Worker and press the button again).
## 📈 Viewership history (Dec 21, 2026)
- A cron (`triggers` in `wrangler.json`, every 2 minutes) samples how many Club Kits are watching the Community Channel
  and asks Twitch (public lookup, no key) for SBSN's live viewers and followers. Kept in the `room` object's storage.
- `GET /views?d=60&h=48`: daily peaks/averages (`days`), 2-minute points for the last `h` hours (`pts`), Twitch streams,
  records and goals. Cached 60 s. The page is **smallball.club/sbsn/viewers/**.
- `POST /views { do:'goals', k, goals:{ ch, tw, twPeak, fol, by } }`: change the goals (Slip's mod key).
- New records and reached goals post a line from 📈 SBSN in the Community Channel chat (each kind at most every 6 hours).

## 📣 "I could use some SBSN right now" (Dec 22, 2026)
- The button at **smallball.club/sbsn/want/** (linked from the Discord posts with `?from=hill`, `farm` or `tourney`).
- `POST /want { v, from }`: one ask per person every 2 hours, only while Twitch is off (`counted` says if it went in). At most
  4 people per internet address in 2 hours.
- `GET /want`: `live`, `now` (people asking in the last 2 hours), `today`, `people`, and `heat[day][hour]` (Eastern, 0 = Sunday)
  for the last 8 weeks, and `daily` (people per day, 15 days; Tournament Central's ecosystem report reads it). Cached 20 s. Kept in the `want` object's storage for 400 days.
- `from` is `hill`, `farm`, `tourney`, `site`, `kit`, or in the Club Kit `gpro`/`ghill` (the button on a live ProLeague / Hill game's page) and `npro`/`nhill` (the "Would you watch this on Twitch right now?" nudge). `POST /want { do:'no', v, from }` keeps a No to a nudge; `GET` returns them as `no`.
- `POST /want { do:'note', v, p, x, n }`: what they'd like from SBSN (picks, up to 300 characters, optional name). Not public:
  `POST /want { do:'notes', key }` with SBSN_KEY reads them, for Slip's ecosystem report.
- When 3 people are asking at once, the bot posts a heads-up for Slip (`/sbsn/want` over the BOT binding), at most every 6 hours.
