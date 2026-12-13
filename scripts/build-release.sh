#!/usr/bin/env bash
# Builds everything in downloads/ from the source folders, so a release is always made from the repo.
#   bash scripts/build-release.sh          build
#   bash scripts/build-release.sh --check  build into a temp folder and report what would change (no files touched)
# Versions come from the source files themselves (manifest.json "version", userscript "@version").
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$PWD
OUT=$ROOT/downloads
CHECK=0
if [[ "${1:-}" == "--check" ]]; then OUT=$(mktemp -d); CHECK=1; fi
mkdir -p "$OUT"

# The website's top-menu list as JSON, for the Club Kit's SmallBall.club ▾ menu (reads it once a day)
if [[ $CHECK -eq 0 ]]; then node scripts/menus-json.mjs; fi

ver_manifest() { python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["version"])' "$1"; }
ver_userjs()   { grep -m1 -oP '@version\s+\K\S+' "$1"; }

# zip_folder SRC_DIR NAME_INSIDE_ZIP OUT_ZIP [exclude patterns...]
zip_folder() {
  local src=$1 inner=$2 out=$3; shift 3
  local tmp; tmp=$(mktemp -d)
  mkdir -p "$tmp/$inner"
  cp -r "$src"/. "$tmp/$inner/"
  rm -f "$tmp/$inner/README.md"                       # README.md is the technical doc; README.txt is the user's
  for pat in "$@"; do rm -rf "$tmp/$inner/$pat"; done
  rm -f "$out"
  (cd "$tmp" && find "$inner" -type f | LC_ALL=C sort | zip -X -q "$out" -@)
  rm -rf "$tmp"
  echo "  built $(basename "$out")"
}

# 📱 the phone and iPad editions are built from the computer kit's source first, so they always match it
python3 scripts/build-mobile.py

CK=$(ver_manifest club-kit/extension/manifest.json)
PH=$(ver_userjs club-kit/phone/SmallBall-Club-Kit.user.js)
IP=$(ver_userjs club-kit/ipad/SmallBall-Club-Kit-iPad.user.js)
MV=$(ver_manifest broadcast-kit/manifest.json)
TK=$(ver_manifest tournament-kit/manifest.json)
echo "Club Kit $CK · phone $PH · iPad $IP · Multiview $MV · Tournament Kit $TK"
[[ "$CK" == "$PH" && "$CK" == "$IP" ]] || echo "  ⚠️  the Club Kit, phone and iPad versions don't match"
# The kit's own KIT_VERSION (the update banner compares it with downloads/version.json) must match, or players
# who just updated get told to update again. Set it from each edition's version (skipped in --check).
if [[ "${1:-}" != "--check" ]]; then
  sed -i -E 's/(const KIT_VERSION = ")[^"]*(")/\1'"$CK"'\2/' club-kit/extension/kit.js
  sed -i -E 's/(const KIT_VERSION = ")[^"]*(")/\1'"$PH"'\2/' club-kit/phone/SmallBall-Club-Kit.user.js
  sed -i -E 's/(const KIT_VERSION = ")[^"]*(")/\1'"$IP"'\2/' club-kit/ipad/SmallBall-Club-Kit-iPad.user.js
  # The website's version labels (<span data-kit-ver>) on the Club Kit page. The page also reads
  # downloads/version.json when it opens, so this only keeps the built-in text right for no-script visitors.
  sed -i -E 's/(<span data-kit-ver>)[^<]*/\1'"$CK"'/g' docs/club-kit/index.html
fi

# 🧢 Club Kit (kokoro/build is the developer's bundling setup, not needed to run the kit)
zip_folder club-kit/extension SmallBall-Club-Kit "$OUT/SmallBall-Club-Kit-v$CK.zip" kokoro/build
cp "$OUT/SmallBall-Club-Kit-v$CK.zip" "$OUT/SmallBall-Club-Kit.zip"
# ⬆️ What computer kits update themselves from (updater.js): the unzipped kit and a list of its files with fingerprints.
# Only a release changes these, so players only ever get released versions. To roll back, put an older release's
# folder here and add "pin": true to the list (kits then move back to that version too).
rm -rf "$OUT/SmallBall-Club-Kit"; mkdir -p "$OUT/SmallBall-Club-Kit"
unzip -q "$OUT/SmallBall-Club-Kit.zip" -d "$OUT"
python3 - "$OUT/SmallBall-Club-Kit" "$CK" > "$OUT/club-kit-update.json" <<'PY'
import hashlib, json, os, sys
root, ver = sys.argv[1], sys.argv[2]
files = []
for d, _, fs in os.walk(root):
    for f in fs:
        p = os.path.join(d, f); rel = os.path.relpath(p, root).replace(os.sep, "/")
        files.append({"p": rel, "h": hashlib.sha256(open(p, "rb").read()).hexdigest(), "s": os.path.getsize(p)})
files.sort(key=lambda x: x["p"])
print(json.dumps({"version": ver, "files": files}, indent=0))
PY
cp club-kit/phone/SmallBall-Club-Kit.user.js "$OUT/SmallBall-Club-Kit.user.js"
cp club-kit/phone/SmallBall-Club-Kit.user.js "$OUT/SmallBall-Club-Kit-v$PH.user.js"
cp club-kit/ipad/SmallBall-Club-Kit-iPad.user.js "$OUT/SmallBall-Club-Kit-iPad.user.js"
cp club-kit/ipad/SmallBall-Club-Kit-iPad.user.js "$OUT/SmallBall-Club-Kit-iPad-v$IP.user.js"
cp club-kit/skins/SmallBall-Skins.user.js "$OUT/SmallBall-Skins.user.js"   # 🏟 phone/iPad skins (built by build-mobile.py)
printf '{"version":"%s"}\n' "$CK" > "$OUT/version.json"
echo "  built club kit phone/iPad scripts and version.json"

# 📺 Multiview (folder inside the zip keeps its old name so updates unzip over the old folder)
zip_folder broadcast-kit SmallBall-Broadcast-Kit "$OUT/SmallBall-Multiview.zip"
cp "$OUT/SmallBall-Multiview.zip" "$OUT/SmallBall-Broadcast-Kit.zip"   # old download link still works

# 🏆 Tournament Kit
zip_folder tournament-kit SmallBall-Tournament-Kit "$OUT/SmallBall-Tournament-Kit.zip"

# ⛰️ / 🏆 Google scripts
cp hold-the-hill/HoldTheHill.gs "$OUT/HoldTheHill.gs"
cp tournament-script/SmallBallTournament.gs "$OUT/SmallBallTournament.gs"
echo "  copied HoldTheHill.gs and SmallBallTournament.gs"

if [[ $CHECK == 1 ]]; then
  echo; echo "What a release would change (zips compared by their contents):"
  for f in "$OUT"/*; do
    b=$(basename "$f"); old="downloads/$b"
    if [[ ! -e "$old" ]]; then echo "  new      $b"
    elif [[ -d "$f" ]]; then diff -rq "$f" "$old" >/dev/null && echo "  same     $b/" || echo "  changed  $b/"
    elif [[ "$b" == *.zip ]]; then
      a=$(unzip -Z1 "$old" | sort | while read -r n; do [[ "$n" == */ ]] || echo "$n $(unzip -p "$old" "$n" | sha1sum | cut -c1-12)"; done)
      c=$(unzip -Z1 "$f"   | sort | while read -r n; do [[ "$n" == */ ]] || echo "$n $(unzip -p "$f" "$n" | sha1sum | cut -c1-12)"; done)
      [[ "$a" == "$c" ]] && echo "  same     $b" || echo "  changed  $b"
    else cmp -s "$f" "$old" && echo "  same     $b" || echo "  changed  $b"; fi
  done
  rm -rf "$OUT"
fi
