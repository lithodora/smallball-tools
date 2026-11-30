# Making a release

A release is when players get new downloads. Between releases, `main` has the newest code but `downloads/` stays on the last release.

## Steps
1. **Start a release branch** from `main`, e.g. `release-2026.12.01`.
2. **Check versions.** Every tool that changed since the last release has a bumped version in its source (`manifest.json`, `@version`). The Club Kit, phone and iPad editions share one version number.
3. **Build the downloads:** `bash scripts/build-release.sh`. It rebuilds everything in `downloads/` from the source folders (zips, phone and iPad scripts, `version.json`, the two `.gs` copies). Run `bash scripts/build-release.sh --check` first to preview what will change.
4. **Release notes:** in `RELEASE_NOTES.md`, turn the **Unreleased** section into this release (date and versions), in plain language for players, and update the version table.
5. **Website:** update the tool pages in `docs/` for anything players will notice (new features, new install steps, new screenshots). Plain language, no jargon.
6. **Pull request** the release branch into `main`, review it, merge it. The website and download links update within a minute or two (GitHub Pages).
7. **Tag it:** create the tag `vYYYY.MM.DD` on the merged commit (e.g. `v2026.12.01`) and push it. The **Release** workflow then publishes a GitHub Release with every file in `downloads/` and the notes from `RELEASE_NOTES.md`.
8. **Announce** in the Discord with a link to the website.

## Good to know
- The phone and iPad scripts update themselves from `downloads/` on `main`, so they reach players as soon as step 6 is merged.
- Old versioned files (e.g. `SmallBall-Club-Kit-v1.56.0.zip`) stay in `downloads/` so older links keep working.
