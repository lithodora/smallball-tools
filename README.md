# ⚾ SmallBall ToolKits (source code)

Free, community-made tools for [SmallBall Baseball](https://play.smallball.com), by **Slip** (slipnsliders · Discord: tetonbush).

> **Just want to use the tools?** Go to the website: **https://slipnsliders.github.io/smallball-tools/**
> It has the downloads, install steps (Chrome, Edge, Brave, Firefox, phone, iPad) and how each tool works.
> The Club Kit is in the [Chrome Web Store](https://chromewebstore.google.com/detail/smallball-club-kit/fkhbfckgfhmlakmdmciohkggjiibijee) and on [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/smallball-club-kit/).
> This page is for people reading or changing the code.

Everything here is **read-only on SmallBall**: no tool ever plays, trains, changes lineups or saves anything for a player. Player data stays in their own browser.

## How the repo is laid out

| Folder | What it is | How it runs |
|---|---|---|
| `club-kit/extension/` | 🧢 **Club Kit** browser extension (Manifest V3, Chrome/Edge/Brave/Firefox). `kit.js` is the dashboard and tabs, `radio.js` SmallBall Radio, `game-audio.js` + `audio.js` SmallBall Audio (the game player's own sound), `rotate.js` Rotate Bench, `builder.js` builder tools, `skins.js` + `trainer-bridge.js` stadium skins, `alerts-bg.js` background 🔔 Hill alerts, `po3-*.js` PlayerOptimizer III by Jon2s, `kokoro/` the radio's optional Enhanced voices. `README.txt` is the user guide that ships inside the zip. | Content scripts on play.smallball.com |
| `club-kit/phone/` | 📱 Club Kit phone edition (one userscript, **built** from `club-kit/extension/` by `scripts/build-mobile.py`) | Userscripts / Tampermonkey; updates itself from `downloads/` |
| `club-kit/ipad/` | 📱 Club Kit iPad edition (one userscript, built the same way, plus Rotate Bench) | Same as phone |
| `broadcast-kit/` | 📺 **Multiview** extension (old name kept in the folder so updates unzip over the old folder). `tk.js` holds the radio booth that `club-kit/extension/radio.js` is built from. | Extension page |
| `tournament-kit/` | 🏆 Tournament Kit extension (manual brackets) | Extension |
| `tournament-script/` | 🏆 **Tournament Central**: Google Apps Script that runs tournaments from a Sheet, posts to Discord and publishes bracket pages. `PAGE_KIT_CSS_` / `PAGE_KIT_JS_` are the shared page pieces (see `docs/PAGE-KIT.md`). | Apps Script web app |
| `hold-the-hill/` | ⛰️ **Hold the Hill** ladder script + art | Apps Script web app |
| `discord-bot/` | 🤖 SBTC Discord bot (`worker.js`) | Cloudflare Worker |
| `docs/` | 🌐 **The public website** (GitHub Pages serves this folder as-is). Bracket pages under `docs/t/`, the Hill board under `docs/hill/`, lore under `docs/lore/`. | Static site |
| `downloads/` | 📦 **Built files for users.** Made by `scripts/build-release.sh` at release time. Don't edit by hand. | Linked from the website |
| `scripts/` | `build-release.sh` builds `downloads/`; `lore_pages.py` builds lore pages | Run locally |
| `tools/` + `.github/workflows/` | `deploy-apps-script.yml` pushes the two `.gs` scripts live to Apps Script whenever they change on `main` (setup: `docs/DEPLOY-SETUP.md`). `release.yml` publishes a GitHub Release when a `v*` tag is pushed. | GitHub Actions |

### Things that update `main` automatically
Some commits land on `main` without a pull request, and that's expected: the Hill and tournament scripts push data updates (`HtH Leaderboard update`, `Bracket update: …`) to `docs/hill/` and `docs/t/`. Code changes always go through a pull request.

### Versions
Each tool's version lives in its own source: `"version"` in a `manifest.json`, `@version` in a userscript, the header of a `.gs` file. Bump it in the same pull request as the change.

## Contributing
See **[CONTRIBUTING.md](CONTRIBUTING.md)**. In short: fork, make a branch, change the files in the source folders above (never the zips in `downloads/`), and open a pull request.

## Releasing
See **[RELEASING.md](RELEASING.md)**.

## Questions, bugs, ideas
Open an [issue](https://github.com/slipnsliders/smallball-tools/issues) or ask in the Discord.
