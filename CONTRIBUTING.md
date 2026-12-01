# Contributing to SmallBall ToolKits

Thanks for helping! A few rules keep the code and the public downloads in step.

## The golden rules
1. **Change source files, not downloads.** Edit the folders listed in the [README](README.md) (`club-kit/extension/`, `broadcast-kit/`, …). Never upload or edit a zip, and don't touch `downloads/`: it's rebuilt from the source at release time.
2. **One pull request per change.** Make a branch, commit, open a pull request against `main`. Nobody pushes code straight to `main`.
3. **Read-only on SmallBall.** No tool may play, train, change lineups, buy or save anything on a player's behalf.
4. **Information, not decisions.** Tools show players facts (stats, highlights, hot and cold players). They don't tell players how to manage their team.
5. **Bump the version** of the tool you changed (`manifest.json` `"version"`, userscript `@version`) and say what changed in `RELEASE_NOTES.md` under **Unreleased**.
6. **Chrome and Firefox, both.** The Club Kit must work in both browsers (Lithodora looks after the Firefox side).
   - Test your change in both: Chrome (`chrome://extensions` → Load unpacked) and Firefox (`about:debugging` → Load Temporary Add-on → `manifest.json`).
   - Use only extension features both browsers support. Don't use Chrome-only APIs (`offscreen`, `sidePanel`, `tabGroups`, `debugger`, …).
   - Keep the Firefox settings in `manifest.json`: the `browser_specific_settings.gecko` block, and `background` with both `service_worker` and `scripts`.
   - If a feature can only work in one browser, say so in an issue **before** building it, so Slip can decide.
7. **SmallBall Radio is Lithodora's.** `club-kit/extension/radio.js` and `club-kit/extension/kokoro/` are his. Want something in the radio? Open an issue titled "Radio: …" instead of changing those files. Lithodora: sync your branch with `main` before you start, and send small pull requests often so they merge cleanly.
8. **Update the right docs.**
   - How the code works or is laid out changed → `README.md`, the tool's `README.md`, or a note in `docs/*.md`.
   - What a player sees or does changed → the website page in `docs/` for that tool (plain language, no jargon) and the `README.txt` that ships inside the zip.

## Step by step
1. Fork the repo on GitHub, then make a branch with a short name, e.g. `radio-new-guest`.
2. Make your change. Test it: load the folder unpacked (`chrome://extensions` → Developer mode → Load unpacked, or Firefox `about:debugging` → Load Temporary Add-on → `manifest.json`) and use it on play.smallball.com.
3. Optional check: `bash scripts/build-release.sh --check` shows which downloads your change would affect, without changing anything.
4. Open a pull request. The template asks what it does and how you tested it.

## Phone and iPad editions
Don't edit `club-kit/phone/` or `club-kit/ipad/` by hand: they're built from `club-kit/extension/` with `python3 scripts/build-mobile.py`, so every change reaches the iPhone and iPad at the same time. Change kit.js (use `MOBILE` / `TABLET` for anything that should differ per device), run the builder, and commit the rebuilt files with your change.

## Heads-up on the Google scripts
`hold-the-hill/HoldTheHill.gs` and `tournament-script/SmallBallTournament.gs` **go live the moment they're merged** into `main` (the Deploy Apps Script workflow). A change there affects running tournaments and the Hill right away, so describe it carefully and expect extra review.
