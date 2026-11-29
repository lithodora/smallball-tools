# Working in this repo (for Claude sessions)

The owner, Slip (Benton), isn't a coder and doesn't use Git. Do the GitHub work for him and explain each step in plain language.

## Workflow rules
- **Every code change goes on a new branch with a pull request.** Tell Slip in plain language what it does, and merge only after he approves. Never push code straight to `main`, and never upload a zip.
- Exception: the automatic data commits (`HtH Leaderboard update`, `Bracket update: …`) that the Google scripts push to `docs/hill/` and `docs/t/`.
- Edit source folders only. `downloads/` is built by `scripts/build-release.sh` at release time.
- If a change conflicts with someone else's merged work, show Slip the conflict and recommend a fix before overwriting anything.
- Bump the tool's version and add a line under **Unreleased** in `RELEASE_NOTES.md`.
- Merging changes to `hold-the-hill/HoldTheHill.gs` or `tournament-script/SmallBallTournament.gs` deploys them live right away; say so in the pull request.

## Two kinds of docs: update the right one
- **Technical** (how the code is laid out and works, how to contribute): `README.md`, `CONTRIBUTING.md`, `RELEASING.md`, each tool's `README.md`, `docs/*.md`.
- **For players** (what each tool does and how to use it, no jargon): the website pages in `docs/`, `RELEASE_NOTES.md`, and the `README.txt` files that ship inside the zips.

## "Make a release"
Follow `RELEASING.md`: release branch → bump/check versions → `bash scripts/build-release.sh` → release notes → website → pull request, merge after approval → tag `vYYYY.MM.DD` (the Release workflow publishes the GitHub Release) → give Slip a Discord announcement.

## Privacy
Slip's own lineup optimizer, rookie evaluation and PL-qual opponent picks are private (smallball-private repo). Never add them here.
