# Working in this repo (for Claude sessions)

The owner, Slip (Benton), isn't a coder and doesn't use Git. Do the GitHub work for him and explain each step in plain language.

## Workflow rules
- **Every code change goes on a new branch with a pull request.** Never push code straight to `main`, and never upload a zip.
- **Your own pull requests:** merge them yourself as soon as GitHub shows no conflicts. Don't wait for Slip; tell him in one line what changed.
- **Pull requests from anyone else:** explain them to Slip in plain words and wait for his yes. Once he says yes, you do the merge for him.
- **After every merge**, load `club-kit/extension` from `main` in Chrome (unpacked) and check that it loads with no errors (`node tools/chrome-load-test.mjs club-kit/extension` does this; it needs Chrome and playwright-core); tell Slip right away if anything broke.
- Exception: the automatic data commits (`HtH Leaderboard update`, `Bracket update: …`) that the Google scripts push to `docs/hill/` and `docs/t/`.
- Edit source folders only. `downloads/` is built by `scripts/build-release.sh` at release time.
- If a change conflicts with someone else's merged work, show Slip the conflict and recommend a fix before overwriting anything.
- Bump the tool's version and add a line under **Unreleased** in `RELEASE_NOTES.md`.
- Merging changes to `hold-the-hill/HoldTheHill.gs` or `tournament-script/SmallBallTournament.gs` deploys them live right away; say so in the pull request.

## Chrome AND Firefox (both, always)
The Club Kit extension must work in both Chrome and Firefox. Lithodora maintains the Firefox side.
- Whenever you add or change a feature, make sure it works in both browsers.
- Use only extension features both browsers support (e.g. `chrome.storage`, `alarms`, `notifications`, `runtime`, `tabs.create`, content scripts; Firefox needs 128+ for `"world": "MAIN"`). Nothing Chrome-only such as `offscreen`, `sidePanel`, `tabGroups`, `chrome.debugger`.
- Keep the Firefox settings in `manifest.json`: the `browser_specific_settings.gecko` block, and `background` listing both `service_worker` (Chrome) and `scripts` (Firefox).
- If something can only work in one browser, **tell Slip before you build it.**

## SmallBall Radio belongs to Lithodora
Lithodora is building the radio, so don't edit his files: `club-kit/extension/radio.js` and everything in `club-kit/extension/kokoro/`.
- If Slip wants a radio change, open a GitHub issue for it (title starts with "Radio:", in plain words, with the data it could use) and leave the code to Lithodora.
- If another change really has to touch those files (a bug fix that can't wait, a version bump), tell Slip first and keep it to the smallest possible edit.
- The Multiview radio (`broadcast-kit/tk.js`) is where the Club Kit radio came from. If you change the radio part there, say so to Slip so he can tell Lithodora.

## Two kinds of docs: update the right one
- **Technical** (how the code is laid out and works, how to contribute): `README.md`, `CONTRIBUTING.md`, `RELEASING.md`, each tool's `README.md`, `docs/*.md`.
- **For players** (what each tool does and how to use it, no jargon): the website pages in `docs/`, `RELEASE_NOTES.md`, and the `README.txt` files that ship inside the zips.

## "Make a release"
Follow `RELEASING.md`: release branch → bump/check versions → `bash scripts/build-release.sh` → release notes → website → set `RELEASE_TAG` to `vYYYY.MM.DD` → pull request, merge (it is your own PR) → check it loads in Chrome → the Release workflow tags the merge and publishes the GitHub Release (this session type can't push tags or create releases itself, so don't try) → give Slip a Discord announcement.

## Privacy
Slip's own lineup optimizer, rookie evaluation and PL-qual opponent picks are private (smallball-private repo). Never add them here.
