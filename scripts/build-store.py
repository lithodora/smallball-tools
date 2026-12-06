#!/usr/bin/env python3
"""Build the store editions of the Club Kit: one zip for the Chrome Web Store, one for Firefox Add-ons (AMO).

    python3 scripts/build-store.py            -> dist-store/SmallBall-Club-Kit-chrome-<ver>.zip
                                                 dist-store/SmallBall-Club-Kit-firefox-<ver>.zip
                                                 dist-store/SmallBall-Club-Kit-firefox-source-<ver>.zip

The source zip is for Firefox Add-ons' reviewers: Mozilla asks for the source of minified code (the Kokoro bundle),
and the Firefox Add-ons workflow (.github/workflows/firefox-addons.yml) uploads it with each version.

Why a separate edition: the download edition updates itself by saving .js files into Downloads (updater.js),
which antivirus software (Windows Defender) can flag as a trojan "dropper", and which store rules don't allow.
Store installs are signed and kept up to date by the browser, so the store edition leaves out:
  - updater.js, and the line in alerts-bg.js that loads it
  - the "downloads" and "downloads.ui" permissions
popup.js and kit.js notice the missing "downloads" permission and switch off the update button and banner.

Firefox also drops "offscreen" (Chrome-only; alerts-bg.js already checks for it before using it).
Everything else is the same code as club-kit/extension/. Nothing in the source folder is changed.
"""
import json, os, re, shutil, sys, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "club-kit", "extension")
OUT = os.path.join(ROOT, "dist-store")
SKIP_FILES = {"updater.js"}
SKIP_NAMES = {".DS_Store", "Thumbs.db"}


def build(target):
    work = os.path.join(OUT, target)
    shutil.rmtree(work, ignore_errors=True)
    shutil.copytree(SRC, work, ignore=lambda d, names: [n for n in names if n in SKIP_NAMES or (d == SRC and n in SKIP_FILES)])

    mpath = os.path.join(work, "manifest.json")
    m = json.load(open(mpath, encoding="utf-8"))
    drop = {"downloads", "downloads.ui"} | ({"offscreen"} if target == "firefox" else set())
    m["permissions"] = [p for p in m.get("permissions", []) if p not in drop]
    bg = m.get("background", {})
    if "scripts" in bg:
        bg["scripts"] = [s for s in bg["scripts"] if s != "updater.js"]
    if target == "chrome":   # each store gets only its own keys (the download edition carries both)
        bg.pop("scripts", None); m.pop("browser_specific_settings", None)
    else:
        bg.pop("service_worker", None); m.pop("minimum_chrome_version", None)
    m["action"]["default_title"] = "SmallBall Club Kit"
    if len(m.get("description", "")) > 132:   # the Chrome Web Store refuses longer descriptions
        sys.exit("build-store: manifest description is %d characters; the stores allow 132" % len(m["description"]))
    if len(m.get("name", "")) > 75:
        sys.exit("build-store: manifest name is longer than 75 characters")
    json.dump(m, open(mpath, "w", encoding="utf-8"), indent=2, ensure_ascii=False)

    bgjs = os.path.join(work, "alerts-bg.js")
    s = open(bgjs, encoding="utf-8").read()
    s2 = re.sub(r'^.*importScripts\("updater\.js"\).*\n', "", s, flags=re.M)
    if s2 == s:
        sys.exit("build-store: couldn't find the updater.js line in alerts-bg.js")
    open(bgjs, "w", encoding="utf-8").write(s2)

    # Nothing left that writes files or loads the updater
    for dp, _, fs in os.walk(work):
        for f in fs:
            if f.endswith(".js") and re.search(r'importScripts\(\s*["\']updater\.js', open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()):
                sys.exit("build-store: %s still loads updater.js" % os.path.relpath(os.path.join(dp, f), work))

    zpath = os.path.join(OUT, "SmallBall-Club-Kit-%s-%s.zip" % (target, m["version"]))
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for dp, _, fs in os.walk(work):
            for f in sorted(fs):
                full = os.path.join(dp, f)
                z.write(full, os.path.relpath(full, work))   # manifest.json at the top of the zip, as the stores want
    print("  %s: %s (%d KB)" % (target, os.path.relpath(zpath, ROOT), os.path.getsize(zpath) // 1024))
    return work


SOURCE_README = """SmallBall Club Kit: source code for Firefox Add-ons review
==========================================================

This archive is club-kit/extension/ from https://github.com/slipnsliders/smallball-tools as it was for
version {ver}. All of it is hand-written, unminified JavaScript except these generated third-party files:

  kokoro/vendor/kokoro.bundle.js                 kokoro-js 1.2.1 + @huggingface/transformers 4.3.2 +
                                                 phonemizer 1.2.1, bundled and minified with esbuild 0.28.2
  kokoro/vendor/ort-wasm-simd-threaded.asyncify.*  onnxruntime-web, copied unmodified from its npm dist/

To rebuild them (Node.js 20 or newer, npm, any OS):

  cd kokoro/build
  npm ci
  npm run build

That writes all three files into kokoro/vendor/ again. They match byte for byte; the SHA-256 of each is in
kokoro/vendor/SOURCES.txt (check with: sha256sum ../vendor/kokoro.bundle.js ../vendor/ort-wasm-*).

The submitted add-on is this folder with three changes (scripts/build-store.py in the repository):
  - updater.js left out, and its importScripts line removed from alerts-bg.js
  - "downloads", "downloads.ui" and "offscreen" left out of the permissions
  - manifest.json: background.service_worker and minimum_chrome_version left out (Chrome-only keys)
"""


def build_source(ver):
    zpath = os.path.join(OUT, "SmallBall-Club-Kit-firefox-source-%s.zip" % ver)
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("SOURCE-README.txt", SOURCE_README.format(ver=ver))
        for dp, dns, fs in os.walk(SRC):
            dns[:] = sorted(d for d in dns if d != "node_modules")
            for f in sorted(fs):
                if f in SKIP_NAMES:
                    continue
                full = os.path.join(dp, f)
                z.write(full, os.path.relpath(full, SRC))
    print("  firefox source: %s (%d KB)" % (os.path.relpath(zpath, ROOT), os.path.getsize(zpath) // 1024))


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for t in ("chrome", "firefox"):
        build(t)
    build_source(json.load(open(os.path.join(SRC, "manifest.json"), encoding="utf-8"))["version"])
