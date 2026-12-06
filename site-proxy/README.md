# smallball.club: our own address for the site

`worker.js` is a small Cloudflare Worker that shows the GitHub Pages site at **smallball.club**.
The site itself still lives in `docs/` and still publishes to `slipnsliders.github.io/smallball-tools/`,
which keeps working. That is the point: every installed Club Kit, the bot and On Air read files from the
old address, and none of them has to change the day the new address goes live.

- `smallball.club/hill/` shows `slipnsliders.github.io/smallball-tools/hill/`, and so on for every page and file.
- `www.smallball.club` forwards to `smallball.club`.
- `smallball.club/forum-feed/latest.json` (also `categories.json`, `top.json`) reads the forum's public topic lists for the Forums page, cached for a minute.
- Read-only (GET and HEAD). No secrets, no storage, nothing to configure.
- Cloudflare's free plan allows 100,000 requests a day. Kits keep reading the old address, so only people
  visiting the site count.

## Putting it live (Slip, once, about 5 minutes)
1. dash.cloudflare.com → **Compute (Workers)** → **Create** → **Worker** → name it `smallball-site` → Deploy.
2. **Edit code** → select all → paste `site-proxy/worker.js` from main → **Deploy**.
3. The Worker's **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `smallball.club`. Add `www.smallball.club` the same way.
   Cloudflare makes the DNS records itself because the domain is in the same account.
4. Open https://smallball.club/ and https://smallball.club/hill/.

Updating later: paste the new file over the old one, like the Discord bot.

## Still to do after it is live
- Kit: accept `https://smallball.club` as well as the github.io address for the Logo Maker (`MAKER_ORIGIN` in `kit.js`), then
  move the kit's links to the new address in a normal release. Until then the kit keeps opening github.io pages, which is fine.
- Links in Discord posts, the bot and the two .gs scripts can move to the new address whenever convenient (the .gs files only in a quiet window).
