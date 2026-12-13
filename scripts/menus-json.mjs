// Builds docs/assets/menus.json from docs/assets/menus.js (the website's top-menu list), so the Club Kit's
// SmallBall.club ▾ menu shows the same pages. Run by scripts/build-release.sh; safe to run any time.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = fs.readFileSync(path.join(root, "docs/assets/menus.js"), "utf8");
const stub = { addEventListener() {}, querySelectorAll: () => [], querySelector: () => null, readyState: "loading", createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} } };
const win = { document: stub, location: { pathname: "/", href: "https://smallball.club/" }, addEventListener() {}, matchMedia: () => ({ matches: false }) };
win.window = win;
vm.runInNewContext(src, Object.assign(win, { fetch: () => Promise.reject(new Error("no")), setTimeout: () => 0 }));
const M = win.SBMenus && win.SBMenus.menus;
if (!M || !Object.keys(M).length) { console.error("menus-json: no menus found in menus.js"); process.exit(1); }
const out = Object.entries(M).map(([home, m]) => ({ home, label: m.label, sbsn: !!m.sbsn, groups: (m.groups || []).map(([t, items]) => [t || "", items.map((x) => x.slice(0, 4))]) }));
const file = path.join(root, "docs/assets/menus.json");
const txt = JSON.stringify({ v: 1, menus: out }) + "\n";
if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== txt) fs.writeFileSync(file, txt);
console.log("menus-json: " + out.length + " menus, " + out.reduce((n, m) => n + m.groups.reduce((k, g) => k + g[1].length, 0), 0) + " links");
