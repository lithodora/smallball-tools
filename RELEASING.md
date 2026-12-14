# Making a release

A release is when players get new downloads. Between releases, `main` has the newest code but `downloads/` stays on the last release.

## Steps
1. **Start a release branch** from `main`, e.g. `release-2026.12.01`.
2. **Check versions.** Every tool that changed since the last release has a bumped version in its source (`manifest.json`, `@version`). The Club Kit, phone and iPad editions share one version number.
3. **Build the downloads:** `bash scripts/build-release.sh`. It rebuilds everything in `downloads/` from the source folders (zips, phone and iPad scripts, `version.json`, the two `.gs` copies). Run `bash scripts/build-release.sh --check` first to preview what will change.
4. **Release notes:** in `RELEASE_NOTES.md`, turn the **Unreleased** section into this release (date and versions), in plain language for players, and update the version table.
5. **Website:** update the tool pages in `docs/` for anything players will notice (new features, new install steps, new screenshots). Plain language, no jargon. Add the new version to the top of ONE of the three What's new lists on `docs/club-kit/index.html`: `#log-big` (⭐ a major feature), `#log-small` (✨ a small feature or change) or `#log-fix` (🛠 a fix or tidy-up). The "Latest" box at the top copies the newest five ⭐ lines. Tag the matching `CHANGELOG` entry in `kit.js` the same way: `k: "big"` or `k: "fix"` (no `k` = small). Only `big` entries pop up after an update, so keep it for things a player would want to hear about (a new page, tool or look), roughly one release in five. The version labels (`<span data-kit-ver>`) and the home page's version read `downloads/version.json` by themselves, and the build stamps them too, so don't edit them by hand. Every download button links to `raw/main/downloads/…`, which is always the latest release.
6. **Set the tag:** put the release's name in the one-line file `RELEASE_TAG`, e.g. `v2026.12.01`.
7. **Pull request** the release branch into `main` and merge it. The website and download links update within a minute or two (GitHub Pages), and because `RELEASE_TAG` changed, the **Release** workflow tags that merge and publishes a GitHub Release with every file in `downloads/` and the notes from `RELEASE_NOTES.md`. (Pushing a `v*` tag by hand also works.)
8. **Check** that the release appeared under Releases on GitHub, then **announce** in the Discord with a link to the website.
9. **Store editions** (once the kit is listed): `python3 scripts/build-store.py` makes the Chrome Web Store / Edge Add-ons zip and the Firefox Add-ons zip in `dist-store/`. Upload the Chrome zip to the Chrome Web Store; Firefox Add-ons needs nothing: the **Firefox Add-ons** workflow sends the latest release by itself every 3 days. Every upload is reviewed, so batch store updates. Details: `docs/STORE.md`.

## Good to know
- The phone and iPad scripts update themselves from `downloads/` on `main`, so they reach players as soon as step 6 is merged.
- **Computer kits update themselves too (Club Kit 1.70.0+).** The build also writes `downloads/SmallBall-Club-Kit/` (the unzipped kit) and `downloads/club-kit-update.json` (its files with SHA-256 fingerprints). `club-kit/extension/updater.js` reads that list every 3 hours, downloads only the changed files into `Downloads/SmallBall-Club-Kit`, and reloads. So a merged release reaches computer players within a few hours too; nothing between releases does.
- **Rolling back a bad release:** put the previous release's kit back into `downloads/SmallBall-Club-Kit/` (e.g. unzip `downloads/SmallBall-Club-Kit-v<old>.zip` there), rebuild the list for it, and add `"pin": true` to `club-kit-update.json`. Kits newer than the pinned version then move back to it on their next check. Remove `"pin"` with the next real release.
- Old versioned files (e.g. `SmallBall-Club-Kit-v1.56.0.zip`) stay in `downloads/` so older links keep working.
