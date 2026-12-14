// SmallBall Home Screen widget for Scriptable (iPhone / iPad).
// Get your own copy from the SB Alerts app: 📱 Home Screen widget → Copy widget script.
// That copy has your alerts sign-in filled in below. Keep it to yourself, like your sign-in link.
// Small: 🔴 live count, ⚡ due count, your next game. Medium/Large: those plus a row per game (tap a row to watch or play).
// Lock Screen: a one-line count. Read-only: links only, it never plays or changes anything on SmallBall.
const ME = { e: "__SBX_EMAIL__", k: "__SBX_KEY__" };
const SAFARI = true;   // open SmallBall links in Safari (where the Club Kit runs), even if Chrome is your default
const API = "https://smallball-bot.bamafan425.workers.dev/league/web";
const APP = "https://smallball.club/alerts/";
const ICON = "https://smallball.club/alerts/img/app-192.png";
const C = { bg: new Color("#0e1b33"), row: new Color("#0b1730"), text: new Color("#f4ebd9"), dim: new Color("#aab5cd"), gold: new Color("#f2b705"), red: new Color("#ef4444"), chip: new Color("#4a1020"), chipT: new Color("#ffb4b4") };
const fm = FileManager.local(), CACHE = fm.joinPath(fm.cacheDirectory(), "smallball-widget.json"), ICACHE = fm.joinPath(fm.cacheDirectory(), "smallball-icon.png");

const link = (u) => (SAFARI && /^https:\/\//.test(u || "") ? "x-safari-" + u : u);
const appLink = () => link(APP + "#e=" + encodeURIComponent(ME.e) + "&k=" + encodeURIComponent(ME.k));
async function call(what) {
  const r = new Request(API); r.method = "POST"; r.timeoutInterval = 25;
  r.headers = { "content-type": "application/json" };
  r.body = JSON.stringify({ city: "alerts:", do: what, email: ME.e, k: ME.k });
  try { return await r.loadJSON(); } catch (e) { return null; }
}
async function icon() {
  try { if (fm.fileExists(ICACHE)) return fm.readImage(ICACHE); const i = await new Request(ICON).loadImage(); fm.writeImage(ICACHE, i); return i; } catch (e) { return null; }
}
const left = (by) => { if (!by) return ""; const m = Math.round((by - Date.now()) / 60000); if (m <= 0) return "now"; return m < 60 ? m + "m left" : m < 48 * 60 ? Math.round(m / 60) + "h left" : Math.round(m / 1440) + "d left"; };
const endsIn = (t) => { if (!t) return "live"; const m = Math.round((t - Date.now()) / 60000); return m <= 0 ? "ending" : "ends in " + (m < 60 ? m + "m" : Math.round(m / 60) + "h"); };
const evShort = (ev) => String(ev || "").replace(/\bSBTC\s+/i, "").replace(/\s+·\s+/g, " · ");
const lineShort = (ln, n) => String(ln || "").replace(/^Your\s+\d+\s+/i, "").replace(/^Your\s+/i, "").split(" · ").slice(0, n || 2).join(" · ");

async function load() {
  const [due, live] = await Promise.all([call("due"), call("live")]);
  if (due && due.ok) { const d = { due: due.due || [], live: (live && live.ok && live.live) || [], at: Date.now() }; fm.writeString(CACHE, JSON.stringify(d)); return d; }
  if (due && due.error) return { err: /sign in/i.test(due.error) ? "Sign in again in SB Alerts, then copy a new widget script." : due.error };
  try { const d = JSON.parse(fm.readString(CACHE)); d.stale = true; return d; } catch (e) { return { err: "Can't reach SmallBall.club right now." }; }
}

function txt(st, s, size, color, weight, lines) {
  const t = st.addText(String(s)); t.font = weight === "h" ? Font.heavySystemFont(size) : weight === "b" ? Font.boldSystemFont(size) : Font.semiboldSystemFont(size);
  t.textColor = color || C.text; if (lines) t.lineLimit = lines; t.minimumScaleFactor = 0.7; return t;
}
function head(w, img, D, right) {
  const h = w.addStack(); h.centerAlignContent();
  if (img) { const i = h.addImage(img); i.imageSize = new Size(15, 15); i.cornerRadius = 4; h.addSpacer(5); }
  txt(h, "SMALLBALL", 11, C.gold, "h");
  if (right) { h.addSpacer(); txt(h, (D.stale ? "⚠︎ " : "") + "updated " + new Date(D.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), 9, C.dim, "s"); }
}
function nums(st, D, col) {
  const n = col ? st.addStack() : st.addStack(); if (col) n.layoutVertically(); n.spacing = col ? 4 : 12;
  [[D.live.length, "🔴 LIVE", C.red], [D.due.length, "⚡ DUE", C.gold]].forEach(([v, l, c]) => { const b = n.addStack(); b.layoutVertically(); txt(b, v, 28, c, "h"); txt(b, l, 10, C.dim, "b"); });
}
function row(w, icon, main, right, rightRed, url, live) {
  const r = w.addStack(); r.backgroundColor = C.row; r.cornerRadius = 8; r.setPadding(4, 7, 4, 7); r.centerAlignContent(); if (url) r.url = url;
  const bar = r.addStack(); bar.size = new Size(3, 14); bar.backgroundColor = live ? C.red : C.gold; bar.cornerRadius = 1.5; r.addSpacer(6);
  txt(r, (icon ? icon + " " : "") + main, 12, C.text, "b", 1); r.addSpacer();
  if (right) { const c = r.addStack(); c.setPadding(1, 6, 1, 6); c.cornerRadius = 8; c.backgroundColor = rightRed ? C.chip : C.row; txt(c, right, 10, rightRed ? C.chipT : C.dim, "b", 1); }
}
function rows(D, n) {
  const out = D.live.map((g) => ({ i: "📺", m: (g.my || g.me) + " vs " + (g.opp || g.oid), r: endsIn(g.ends), red: false, u: link(g.url), live: true }));
  D.due.forEach((x) => { const l = left(x.by); out.push({ i: "", m: evShort(x.ev).split(" · ")[0] + " " + lineShort(x.line, 1), r: l || "▶ Play", red: !!l && !/d left/.test(l), u: link(x.play || x.url) || appLink() }); });
  return out.slice(0, n);
}

async function build(fam) {
  const w = new ListWidget(); w.backgroundColor = C.bg; w.url = appLink(); w.refreshAfterDate = new Date(Date.now() + 10 * 60000);
  if (/__SBX_/.test(ME.e + ME.k)) { txt(w, "Copy your widget script from SB Alerts (📱 Home Screen widget).", 12, C.text, "b"); return w; }
  const D = await load(), img = fam.startsWith("accessory") ? null : await icon();
  if (D.err) { head(w, img, {}, false); w.addSpacer(6); txt(w, D.err, 12, C.text, "b"); return w; }
  if (fam === "accessoryInline") { txt(w, "⚾ " + D.live.length + " live · " + D.due.length + " due", 12); return w; }
  if (fam === "accessoryCircular" || fam === "accessoryRectangular") { w.backgroundColor = Color.clear(); txt(w, "⚾ SmallBall", 11, null, "h"); txt(w, "🔴 " + D.live.length + "   ⚡ " + D.due.length, 15, null, "h"); if (fam === "accessoryRectangular" && D.due[0]) txt(w, evShort(D.due[0].ev).split(" · ")[0], 11, null, "s", 1); return w; }
  w.setPadding(12, 13, 12, 13);
  if (fam === "small") {
    head(w, img, D, false); w.addSpacer(6); nums(w, D, false); w.addSpacer(6);
    const nx = D.live[0] ? null : D.due[0];
    if (D.live[0]) { txt(w, "📺 " + (D.live[0].my || D.live[0].me), 12, C.text, "b", 1); txt(w, "vs " + (D.live[0].opp || D.live[0].oid) + " · " + endsIn(D.live[0].ends), 10, C.dim, "s", 1); }
    else if (nx) { txt(w, "Next: " + evShort(nx.ev).split(" · ")[0], 12, C.text, "b", 1); txt(w, lineShort(nx.line), 10, C.dim, "s", 2); const l = left(nx.by); if (l) { w.addSpacer(3); const c = w.addStack(); c.backgroundColor = C.chip; c.cornerRadius = 8; c.setPadding(1, 6, 1, 6); txt(c, "⏰ " + l, 10, C.chipT, "b"); } }
    else txt(w, "Nothing due. 😎", 12, C.dim, "b");
    w.addSpacer(); return w;
  }
  head(w, img, D, true); w.addSpacer(6);
  const body = w.addStack(); body.spacing = 10;
  const l = body.addStack(); l.layoutVertically(); l.size = new Size(fam === "medium" ? 62 : 70, 0); nums(l, D, true);
  const r = body.addStack(); r.layoutVertically(); r.spacing = 4;
  const R = rows(D, fam === "medium" ? 4 : fam === "large" ? 9 : 12);
  if (!R.length) txt(r, "Nothing due or live right now. 😎", 12, C.dim, "b");
  R.forEach((x) => row(r, x.i, x.m, x.r, x.red, x.u, x.live));
  w.addSpacer(); return w;
}

const fam = config.widgetFamily || "medium";
const W = await build(fam);
if (config.runsInWidget) Script.setWidget(W);
else if (fam === "small") await W.presentSmall(); else if (fam === "large") await W.presentLarge(); else await W.presentMedium();
Script.complete();
