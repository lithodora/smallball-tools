# 🤖 SmallBall Discord bot

One bot serves the tournaments and Hold the Hill. It relays through a Cloudflare Worker (`worker.js`) to the two Apps Scripts.

| Where | What |
|---|---|
| Tournament channels | **🏆 Sign me up** / **🎟️ My entry** / **Withdraw** buttons, plus `/signup`, `/withdraw`, `/entry` |
| Anywhere in the server | `/bracket` (live bracket link, or a list when several are running), `/name` (your SBTC display name) |
| Anywhere in the server | `/charge`, `/item`, `/bet`, `/reach`, `/me` for the Hill (same rules as the Master Form) |

Replies are private: only the player sees them. Public posts (new sign-up, charge, bet) still go to the usual channels.

Players are identified by their Discord user ID:
- **Tournaments:** the Roster, then the Hill's Players tab. Anyone new gets their own `discord:<id>` entry.
- **Hill:** the Players tab. Players link their ID once with 🔔 *Update my Discord ID* on the Master Form.

## Setup (once)


> 🤖 **No more pasting (Dec 14, 2026):** once the `CF_API_TOKEN` repo secret is set (docs/DEPLOY-SETUP.md, "Discord bot"), every change to `worker.js` on main goes live by itself through the **Deploy Discord bot** robot. The "paste the new worker.js" steps below are only needed without it. Bindings and secrets are still added by hand in Cloudflare.

1. **Discord app**
   1. Go to discord.com/developers → New Application.
   2. On the **Bot** tab, click Reset Token and copy it.
   3. On the **Installation** tab (or OAuth2 → URL Generator), pick the scopes `bot` and `applications.commands` and the permission Send Messages. Open the link and add the bot to the server.
2. **Tournament script**
   1. Run 🏆 Tournament → 🤖 Discord bot keys and paste the token. It shows the shared secret.
   2. Deploy → Manage deployments → Edit → New version. The web app must run as you, with access for *Anyone*.
3. **Hill script**
   1. Run ⛰️ → 🤖 Discord bot: shared secret and paste the same secret.
   2. Deploy a new web app version the same way.
4. **Cloudflare**
   1. Workers & Pages → Create → Worker. Paste `worker.js` and deploy.
   2. Under Settings → Variables, add the values listed at the top of `worker.js`.
5. **Discord app → General Information**
   1. Set *Interactions Endpoint URL* to the Worker's address and save. Discord tests it right away.
6. **Slash commands:** open `https://<worker>/register?key=<shared secret>` once.
7. **Sign-up button:** run 🏆 Tournament → 🏆 Post the Sign me up button (bot) for each tournament.
8. **🏆 Hall of Fame and 🏦 Prize Vault panels:** open `https://<worker>/panels?key=<shared secret>&hof=<channel ID>&vault=<channel ID>` once. Then add a Cron Trigger to the Worker (Settings → Triggers → Cron Triggers: `*/15 * * * *`) so both panels keep themselves up to date. They edit the same message each time.


9. **🖼 Shared club logos** (Club Kit 1.68.0+). Already set up on the live Worker: KV namespace `smallball-logos` bound as `LOGOS`.
   1. In Discord, pick a channel mods can see (for example `#logo-approvals`) and let the bot post in it. Copy the channel ID.
   2. Worker → Settings → Variables and Secrets → add `LOGO_CHANNEL` (plain text) = that channel ID.

   Club Kit users tap **📤 Share with everyone** on their club page. The logo goes live right away, and the bot posts it to the channel with a 🗑️ **Remove** button (Manage Messages or Admin only). Remove takes it down, and if it replaced an older logo, that one comes back, so a rival overwriting someone's logo is undone in one tap. Without a channel, logos still work; the backup is `https://<worker>/logos/remove?key=<SHARED_SECRET>&club=<club ID>`. A player can send 6 logos an hour at most. Free Cloudflare limits cover thousands of clubs: images are served from Cloudflare's cache.

10. **🛡️ Clan HQ** (website `clans/`). Nothing new to set up: it stores clans in the `LOGOS` KV namespace (or a `CLANS` binding, if you add one). Optional: Worker → Settings → Variables and Secrets → `CLAN_CHANNEL` (plain text) = a channel only admins see. New clan applications and claims post there with ✅ **Approve** / ✖️ **Reject** buttons (Administrator or Manage Server only); without it they go to `LOGO_CHANNEL`. Approve shows the new leader key privately to whoever pressed it, ready to DM to the leader.
    - The first visit to Clan HQ builds the heritage spots (No-LiMiT-, AcA, )TUS(, KSI, PVT, SB Devils) and XsT (open, "Clan of choice").
    - Admin page: `https://slipnsliders.github.io/smallball-tools/clans/admin/` with the shared secret: approve or reject, give a clan a new leader key (or open a heritage clan for someone directly), set a badge, add a heritage spot, put a clan back to heritage, remove one.
    - 🎟️ Invites: leaders make an invite code on the edit page. Owners paste it in the Club Kit (1.99.9+, ⚙ → 🛡️ Clan); the kit reads their own SmallBall owner page and sends every club (minus the ones they untick), then re-sends once a day so new clubs join. Leaders can hide a member's club with a tick box. One clan per owner (`clanowners`); `GET /clans/owners.json` maps owner IDs to clan tags.
    - 🏠 **Private clan channels:** approving a clan (or opening a heritage clan from the admin page) also makes its invite code, a role in the clan's trim color and a private channel under a **🛡️ Clans** category that only that role, the bot and admins can see. Clanmates get in with `/clan code:<invite code>` (`/clan do:Leave`, `/clan do:Show`; one clan channel per Discord account). The bot needs **Manage Roles** and **Manage Channels**; its own role must sit above the clan roles (new roles land at the bottom, so that's automatic). Clans opened before this (XsT) get theirs from the admin page's 🏠 button. Removing a clan or putting it back to heritage deletes its role; the channel stays for admins to keep or delete.
    - Leaders sign in at `clans/edit/` with their key, edit the page and roster, upload an emblem and make up to 5 organizer keys. Keys are stored only as SHA-256 hashes.
    - ✉️ **Email codes** (Dec 17, Tournament Central 4.09+). Nothing new to set up. The pages ask `/league/web` with city `clan:` for a 6-digit code (Tournament Central sends it from alerts@smallball.club) and get back `{ email, k }`; the bot checks `k` itself (sha256 of email, `SHARED_SECRET`, `clan`) and keeps only a hash of the address (`eh` on the member or key, KV `clanem` = hash → clan). With it, owners join without the kit (counts as ✓ Verified, same as the kit), open My Clan on any device, and leaders sign in instead of using the key once they link their email under Keys (or checked it on the apply form).

11. **🔴 SBSN live alert** (Club Kit 1.122.0+). Nothing new to set up: it stores one small entry (`sbsnlive`) in the same KV as Clan HQ. Slip presses **📣 Tell the Club Kits** on the private kit's Producer Desk (it asks once for the shared secret, the same admin key as the Clan HQ admin page); the desk sends `POST /live` with `{ key, do: 'on' | 'off' }`. Every Club Kit reads `GET /live` every two minutes and shows its red 🔴 SBSN LIVE link and one pop-up per show, linking only to the SBSN Twitch channel. A switch-on runs out by itself after 8 hours. Until this code is pasted into Cloudflare, the button says the bot doesn't know it yet and the kits just keep using `docs/live/live.json`.

12. **🎥 Players' clip videos for SmallBall Tonight** (Club Kit 1.146.0+). Needs a Cloudflare **R2** bucket (free up to 10 GB):
    1. Cloudflare dashboard → **R2 Object Storage** → turn it on if asked (it may ask for a card; the free tier is free) → **Create bucket** → name `smallball-clips` → Create.
    2. Workers & Pages → the bot Worker → **Settings → Bindings → Add → R2 bucket** → Variable name `CLIPVIDS`, bucket `smallball-clips` → Save (it redeploys).
    3. Players send videos on `smallball.club/tonight/submit/` (MP4/WebM/MOV, 50 MB, 5 a day per club). Slip approves them on `smallball.club/tonight/admin/` with the shared secret. Approved ones show on the private kit's Producer Desk 🌙 Tonight page and air in the replay box. Files are deleted after 7 days. Without the binding the pages say uploads aren't switched on yet; nothing else breaks.
13. **✨ SmallBall Tonight lines written by Claude** (private kit 1.69.5.586+). The show builder's ✨ buttons send `POST /tonight/write` with the admin key; the bot asks Claude Opus 5.5 for the crew's lines. Set up once:
    1. Get a Claude API key at `console.anthropic.com` → **API Keys** → **Create Key** (add a little credit under Billing; a whole final edition costs roughly 8 to 15 cents).
    2. Workers & Pages → the bot Worker → **Settings → Variables and Secrets → Add** → type **Secret**, name `ANTHROPIC_API_KEY`, paste the key → Deploy. Never paste the key anywhere else.
    3. Paste this `worker.js` into the Worker as usual.
    The bot allows 300 writes a day. The private kit uses the admin key already saved for 📣 Tell the Club Kits (Show settings).
    🧩 The same route also serves the private kit's **segment builder** (Dec 12): mode `segment` builds a whole segment's cards (title, subtitle, on-screen facts, the hosts' lines) from Slip's brief and the facts of a kit segment, and mode `line` takes a `prog` name for lines outside SmallBall Tonight. Sadie, Big Earl, Rusty and Chet can speak too.
14. **📖 SmallBall Tonight's story file** (private kit 1.69.5.587+). After each night's final edition, On Air sends the show's facts to `POST /tonight/story`; Claude keeps a running list of storylines (streaks, races, Hill climbs, repeat clubs) from night to night, saved 60 days in the Clan HQ KV (`tnstory:<day>`). The ✨ writer reads the latest one so the crew can call back to past nights. Nothing new to set up: same Claude key and admin key as step 13; each night's story counts as one of the 300 daily writes.
14. **📧 Emails from alerts@smallball.club** (Tournament Central 3.49+, Hold the Hill 3.88+). The scripts send their emails through `POST /mail`, so they come from alerts@smallball.club instead of the script owner's Google address. Until this is set up, nothing changes: the scripts keep sending through Google.
    1. Cloudflare dashboard → **Workers & Pages → Plans** → **Workers Paid** ($5/month; it includes 3,000 emails a month, then $0.35 per 1,000). On the free plan Cloudflare only delivers to addresses you have verified, so tests to your own Gmail work before upgrading.
    2. **smallball.club → Email → Email Routing** → turn it on → **Custom address** `alerts` → action **Send to an email** → your Gmail (Cloudflare emails you a link to verify it). Replies to alerts@ now land in your Gmail.
    3. **Email Service → Email Sending** → add `smallball.club` as a sending domain and let Cloudflare add its records (the domain is in the same account).
    4. Workers & Pages → the bot Worker → paste the new `worker.js` → Deploy. Then **Settings → Bindings → Add → Send email** → Variable name `EMAIL` → Save. Optional plain-text variables: `MAIL_FROM` (default `alerts@smallball.club`), `MAIL_REPLY_TO`.
    5. Tournament Central → 🏆 Tournament → **📧 Email: send me a test from alerts@smallball.club**. It says in plain words what is still missing, if anything. When the test arrives, run **📧 Email: send from alerts@smallball.club (on/off)**, and the same item in ⛰️ Hold the Hill.
    - Any email the bot can't send (not set up, a recipient Cloudflare won't take) goes out through Google instead and is noted on the Log tab. `GET /mail?key=<SHARED_SECRET>` shows `ready: true` once the binding is there.
15. **⚾ On Deck settings** (Tournament Central 3.50+). The alerts page's On Deck switch, send hour and per-club picks go through `/league/web` (fields `deck`, `deckHour`, `prefs`), so paste the new `worker.js` once. Until then the page shows the settings but they don't save.
16. **📲 Phone alerts for the alerts app** (Tournament Central 3.61+). Paste the new `worker.js` once. Nothing else to set up: the bot makes its own push key pair the first time a phone asks (`GET /push/key`) and keeps it in the Clan HQ KV (`vapid`; the private half never leaves the bot, and changing it would switch off every phone, so don't delete that entry). Phones that turn alerts on are stored per email (`pu:<email>`, up to 6 phones and the last 30 alerts). The scripts send each alert through `POST /push/send` with the shared secret; the page uses `/push/me`, `/push/sub`, `/push/unsub` and `/push/test`, signed in with the alerts page's own key. Until it's pasted, the page's 📲 button says it couldn't reach SmallBall.club and emails carry on as before.
17. **🃏 Club cards and matchup graphics** (Hold the Hill 4.52+). Nothing to set up. The Hill asks `POST /art` for its pictures just before it posts; the bot draws them with the kit in `discord-bot/art/` (`draw.mjs` = the layouts, looks and stickers; `resvg.*` turns them into PNG) and keeps them in R2 (`art/`). If drawing fails, the Hill posts text as before and waits ten minutes before asking again. `CLUB_CARDS` = FALSE on the Hill's Config turns them off; `CARD_PRICES` sets the upgrade prices.
    - `/card` is the owner's editor. A club belongs to the Discord account linked to its Hill spot. New words pass an automatic check (`ccCheck`), then post to `CARD_CHANNEL` (optional plain-text variable, a channel ID), else `LOGO_CHANNEL`, with **Approve**, **Reject** and **Block their words** buttons for mods.
    - 🎨 **My Look** (smallball.club/look/) is the same editor on the website, plus any two colors, one look for all of an owner's clubs and a free clan tag. `GET /looks` is the public list every page reads (`docs/assets/looks.js`); `POST /looks` (`me`, `save`, `buy`) needs the SmallBall alerts sign-in key. KV: `cc:o:<Discord ID, or e + email fingerprint>` = an owner's look, `cc:<club>` = one club's own, `cc:map` = the public list (rebuilt every 10 minutes from the records). A club of a Hill player, or one already claimed, can't be taken by typing its ID. New looks go in `draw.mjs` and `looks.js` together; stickers: `node tools/look-test.mjs --write`. Test: `node tools/look-test.mjs`.
    - 🏆 **Tournaments** use the same cards (Tournament Central 4.47+, Hold the Hill 4.67+). The tournament script asks `POST /art` with `pics`: `board` (one match's scoreboard), `golf` (a Scramble match), `news` (Round 1 stroke play), `field`, `teams` (Scramble), `champ`, `club` and `strip` (4 hours left). Records and medals come from the bracket files in `docs/t/`, read every 10 minutes and kept in KV as `cc:trec`. `/card` first asks Tournament Central which teams are yours (its **Cards** tab: the Discord account that first signed a team up), then the Hill for clubs, bought upgrades and Club Bucks. `/hook` can also edit a webhook's own message (`method: PATCH`). Test: `node tools/tournament-cards-test.mjs`.
    - 🎰 **The Sportsbook channel** asks `POST /art` with `odds` (the day's board), `ticket` or `receipt`, drawn by `art/book.mjs`. `/send` with a `message_id` changes a post the bot sent earlier. Test: `node tools/hill-book-test.mjs`.
    - After changing a picture, raise `ART_V` in `draw.mjs`, or Discord keeps showing the old one. Test: `node tools/hill-cards-test.mjs`; live check: open `/art/test` on the Worker (`ok: true` = drawing works).
