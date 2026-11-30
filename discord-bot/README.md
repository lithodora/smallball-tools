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


9. **🖼 Shared club logos** (Club Kit 1.68.0+):
   1. In Discord, make a private channel only mods can see (for example `#logo-approvals`) and let the bot post in it. Copy the channel ID.
   2. In Cloudflare: Storage & Databases → KV → Create a namespace called `smallball-logos`.
   3. In the Worker: Settings → Bindings → Add → KV namespace. Variable name `LOGOS`, namespace `smallball-logos`.
   4. Settings → Variables and Secrets → Add `LOGO_CHANNEL` (plain text) = that channel ID. Deploy the latest `worker.js`.
   5. Check `https://<worker>/logos/index.json` shows `{}`.

   Club Kit users tap **📤 Share with everyone** on their club page. The bot posts the logo to the channel with ✅ Approve / ✖️ Decline; anyone with Manage Messages (or Admin) can tap them. Approved logos show in every Club Kit within a few hours, and the post keeps a 🗑️ Remove button. A player can send 6 logos an hour at most; unanswered ones expire after 30 days. Free Cloudflare limits cover thousands of clubs: images are served from Cloudflare's cache.