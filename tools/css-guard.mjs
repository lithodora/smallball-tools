// 🛡 Builds the kit's style guard (SB_GUARD_CSS in kit.js) from tools/smallball-classes.json: for every class name the
// kit shares with SmallBall that tools/css-clash-baseline.json marks "GUARD", each of SmallBall's rules for it is
// undone ("revert") inside the kit's own boxes. The guard sits after SmallBall's styles and before the kit's own, so
// SmallBall's look never leaks into the kit while the kit's own styling still wins.
//   node tools/css-guard.mjs          rewrite the block in club-kit/extension/kit.js
//   node tools/css-guard.mjs --check  exit 1 if the block is out of date (run after a "SmallBall styles update")
import fs from "fs"; import path from "path"; import url from "url";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..");
const SB = JSON.parse(fs.readFileSync(path.join(root, "tools/smallball-classes.json"), "utf8"));
const base = JSON.parse(fs.readFileSync(path.join(root, "tools/css-clash-baseline.json"), "utf8"));
const names = Object.keys(base).filter((k) => /^GUARD/.test(base[k])).sort();
// the kit's own boxes: anything with an sbx- id, plus the kit's class-only containers
const KIT = ':where([id^="sbx-"],.sbx-tbs,.sbx-tabbody,.sbx-dtrail,.sbx-rail,.sbx-gut,.sbx-strip,.sbx-gsum,.sbx-gsum-wrap)';
// Only SmallBall's "box look" is undone (borders, fills, shadows, padding, display and grid): that is what turned kit
// lines into pills and boxes. Spacing, sizes and text styling are left alone, since some kit parts rely on them.
const BOX = /^(border(-[a-z]+)*|background(-[a-z]+)*|box-shadow|outline(-[a-z]+)*|padding(-[a-z]+)*|display|grid-template-columns|grid-template-rows|text-transform|letter-spacing|mix-blend-mode)$/;
const out = [];
for (const k of names) for (const r of SB.rules[k] || []) {
  const m = /^(.*?)\s*\{\s*(.*?)\s*\}$/.exec(r); if (!m) continue;
  const sel = m[1].trim(); if (/^(html|body|header|main|:root)\b/.test(sel) || sel.length > 160) continue;
  const props = [...new Set(m[2].split(";").map((d) => d.split(":")[0].trim().toLowerCase()).filter((p) => /^-?[a-z-]+$/.test(p) && !/^--/.test(p) && BOX.test(p)))];
  if (!props.length) continue;
  const decl = props.map((p) => p + ":revert").join(";");
  out.push(KIT + " " + sel + "{" + decl + "}");
  if (new RegExp("^\\." + k.replace(/-/g, "\\-") + "(?![\\w-])[^\\s>+~]*$").test(sel)) out.push(sel + ":where([id^=\"sbx-\"]){" + decl + "}");
}
const css = [...new Set(out)].join("\n");
const block = "  /* SBX_GUARD_START (built by tools/css-guard.mjs from SmallBall's own styles: don't hand-edit) */\n  const SB_GUARD_CSS = " + JSON.stringify(css) + ";\n  /* SBX_GUARD_END */";
const kf = path.join(root, "club-kit/extension/kit.js"), src = fs.readFileSync(kf, "utf8");
const re = /  \/\* SBX_GUARD_START[\s\S]*?\/\* SBX_GUARD_END \*\//;
if (!re.test(src)) { console.log("No SBX_GUARD block in kit.js"); process.exit(2); }
const now = src.match(re)[0];
if (process.argv.includes("--check")) { if (now !== block) { console.log("The kit's style guard is out of date: run node tools/css-guard.mjs"); process.exit(1); } console.log("Style guard up to date (" + names.length + " names, " + out.length + " rules)."); process.exit(0); }
fs.writeFileSync(kf, src.replace(re, () => block));
console.log("Style guard: " + names.length + " names, " + out.length + " rules, " + css.length + " bytes.");
