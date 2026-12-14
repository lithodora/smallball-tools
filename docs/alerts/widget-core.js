// SmallBall widget core for Scriptable. Loaded by the small script the SB Alerts app copies (widget.js), so fixes reach every widget without re-pasting.
// Runs as the body of an async function with ME (sign-in) and SAFARI passed in.
const API = "https://smallball-bot.bamafan425.workers.dev/league/web";
const APP = "https://smallball.club/alerts/?app=1";
const ICON = "https://smallball.club/alerts/img/app-192.png";
const C = { bg: new Color("#0e1b33"), row: new Color("#0b1730"), text: new Color("#f4ebd9"), dim: new Color("#aab5cd"), gold: new Color("#f2b705"), red: new Color("#ef4444"), chip: new Color("#4a1020"), chipT: new Color("#ffb4b4"), win: new Color("#22c55e") };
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
  if (due && due.ok) {
    const d = { due: due.due || [], live: (live && live.ok && live.live) || [], at: Date.now() };
    d.quiet = await quiet();   // 🔁 each club's last 10 + quick links, in the rotation (Slip, Dec 14: "Rotate with those things even when stuff is due")
    fm.writeString(CACHE, JSON.stringify(d)); return d;
  }
  if (due && due.error) return { err: /sign in/i.test(due.error) ? "Sign in again in SB Alerts, then copy a new widget script." : due.error };
  try { const d = JSON.parse(fm.readString(CACHE)); d.stale = true; return d; } catch (e) { return { err: "Can't reach SmallBall.club right now." }; }
}

// 😎 Quiet time (Slip, Dec 14: "if nothing is live or due we should fill the widget with something else. Quick link icons and last 10 for each club rotating"):
// your clubs' last 10 finished games from SmallBall's public game list, one club per refresh (two or three on large), plus quick links.
const SITE = "https://smallball.club/";
const QUICK = [["⚾", "https://play.smallball.com/"], ["🏋️", "https://play.smallball.com/training"], ["🏆", SITE + "tournaments/"], ["⛰️", SITE + "hill/"], ["📺", SITE + "sbsnlive/"], ["🔔", ""]];
async function last10(id) {
  try {
    const r = new Request("https://play.smallball.com/games/all?club=" + encodeURIComponent(id)); r.headers = { Accept: "application/json" }; r.timeoutInterval = 20;
    const rows = ((await r.loadJSON()) || {}).rows || [];
    const done = rows.filter((g) => g.away_runs != null && g.home_runs != null && (String(g.away_team_id) === id || String(g.home_team_id) === id))
      .sort((a, b) => (Date.parse(b.finished_at) || 0) - (Date.parse(a.finished_at) || 0)).slice(0, 10);
    if (!done.length) return null;
    const res = done.map((g) => { const away = String(g.away_team_id) === id, me = +(away ? g.away_runs : g.home_runs), op = +(away ? g.home_runs : g.away_runs);
      return { w: me > op, s: me + "–" + op, opp: String(away ? g.home_name : g.away_name || "").trim(), name: String(away ? g.away_name : g.home_name || "").trim() }; });
    return { id: id, name: res[0].name || id, res: res.reverse() };   // oldest → newest, newest on the right
  } catch (e) { return null; }
}
async function quiet() {
  const me = await call("me"); const clubs = (me && me.ok && me.clubs) || []; if (!clubs.length) return null;
  const turn = Math.floor(Date.now() / 6e5), n = Math.min(3, clubs.length), pick = [];
  for (let i = 0; i < n; i++) pick.push(String(clubs[(turn + i) % clubs.length]));
  const out = (await Promise.all(pick.map(last10))).filter(Boolean);
  return out.length ? out : null;
}
function clubCard(st, q, compact) {
  const c = st.addStack(); c.layoutVertically(); c.backgroundColor = C.row; c.cornerRadius = 8; c.setPadding(5, 8, 5, 8); c.url = appLink();
  const t = c.addStack(); t.centerAlignContent(); const wins = q.res.filter((x) => x.w).length;
  txt(t, q.name, 12, C.text, "b", 1); t.addSpacer(); txt(t, wins + "–" + (q.res.length - wins), 12, C.gold, "h");
  c.addSpacer(3); const d = c.addStack(); d.spacing = compact ? 2 : 3;
  q.res.forEach((x) => { const b = d.addStack(); b.size = new Size(compact ? 9 : 12, compact ? 9 : 12); b.cornerRadius = compact ? 4.5 : 6; b.backgroundColor = x.w ? C.win : C.red; });
  const L = q.res[q.res.length - 1]; c.addSpacer(3); txt(c, "Last: " + (L.w ? "W " : "L ") + L.s + " vs " + L.opp, 10, C.dim, "s", 1);
}
function quick(w) {
  const q = w.addStack(); q.spacing = 6; q.centerAlignContent();
  QUICK.forEach(([i, u]) => { const b = q.addStack(); b.size = new Size(30, 26); b.cornerRadius = 8; b.backgroundColor = C.row; b.centerAlignContent(); b.url = u ? link(u) : appLink(); const t = b.addText(i); t.font = Font.systemFont(14); });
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
  const r = w.addStack(); r.backgroundColor = C.row; r.cornerRadius = 8; r.setPadding(4, 7, 4, 7); r.centerAlignContent(); r.url = appLink();
  const bar = r.addStack(); bar.size = new Size(3, 14); bar.backgroundColor = live ? C.red : C.gold; bar.cornerRadius = 1.5; r.addSpacer(6);
  txt(r, (icon ? icon + " " : "") + main, 12, C.text, "b", 1); r.addSpacer();
  if (right) { const c = r.addStack(); c.setPadding(1, 6, 1, 6); c.cornerRadius = 8; c.backgroundColor = rightRed ? C.chip : C.row; txt(c, right, 10, rightRed ? C.chipT : C.dim, "b", 1); }
}
function rows(D, n) {
  const out = D.live.map((g) => ({ i: "📺", m: (g.my || g.me) + " vs " + (g.opp || g.oid), r: endsIn(g.ends), red: false, u: link(g.url), live: true }));
  D.due.forEach((x) => { const l = left(x.by); out.push({ i: "", m: evShort(x.ev).split(" · ")[0] + " " + lineShort(x.line, 1), r: l || "to start", red: !!l && !/d left/.test(l), u: link(x.play || x.url) || appLink() }); });
  return out.slice(0, n);
}

async function build(fam) {
  const w = new ListWidget(); w.backgroundColor = C.bg; w.url = appLink(); w.refreshAfterDate = new Date(Date.now() + 10 * 60000);
  if (/__SBX_/.test(ME.e + ME.k)) { txt(w, "Copy your widget script from SB Alerts (📱 Home Screen widget).", 12, C.text, "b"); return w; }
  const D = await load(), CLUBS = !!(D.quiet && (!(D.live || []).length && !(D.due || []).length || Math.floor(Date.now() / 6e5) % 2)), img = fam.startsWith("accessory") ? null : await icon();
  if (D.err) { head(w, img, {}, false); w.addSpacer(6); txt(w, D.err, 12, C.text, "b"); return w; }
  if (fam === "accessoryInline") { txt(w, "⚾ " + D.live.length + " live · " + D.due.length + " due", 12); return w; }
  if (fam === "accessoryCircular" || fam === "accessoryRectangular") { w.backgroundColor = Color.clear(); txt(w, "⚾ SmallBall", 11, null, "h"); txt(w, "🔴 " + D.live.length + "   ⚡ " + D.due.length, 15, null, "h"); if (fam === "accessoryRectangular" && D.due[0]) txt(w, evShort(D.due[0].ev).split(" · ")[0], 11, null, "s", 1); return w; }
  w.setPadding(12, 13, 12, 13);
  if (fam === "small") {
    head(w, img, D, false); w.addSpacer(6); if (!CLUBS) { nums(w, D, false); w.addSpacer(6); } else { txt(w, D.live.length || D.due.length ? "🔴 " + D.live.length + " live · ⚡ " + D.due.length + " due" : "😎 Nothing live or due", 10, D.live.length || D.due.length ? C.gold : C.dim, "b"); w.addSpacer(4); }
    const nx = D.live[0] ? null : D.due[0];
    if (CLUBS) { }
    else if (D.live[0]) { txt(w, "📺 " + (D.live[0].my || D.live[0].me), 12, C.text, "b", 1); txt(w, "vs " + (D.live[0].opp || D.live[0].oid) + " · " + endsIn(D.live[0].ends), 10, C.dim, "s", 1); }
    else if (nx) { txt(w, "Next: " + evShort(nx.ev).split(" · ")[0], 12, C.text, "b", 1); txt(w, lineShort(nx.line), 10, C.dim, "s", 2); const l = left(nx.by); if (l) { w.addSpacer(3); const c = w.addStack(); c.backgroundColor = C.chip; c.cornerRadius = 8; c.setPadding(1, 6, 1, 6); txt(c, "⏰ " + l, 10, C.chipT, "b"); } }
    if (CLUBS) { const q = D.quiet[0], wins = q.res.filter((x) => x.w).length, L = q.res[q.res.length - 1];
      txt(w, q.name, 12, C.text, "b", 1); txt(w, "Last 10: " + wins + "–" + (q.res.length - wins), 10, C.gold, "b"); w.addSpacer(3);
      const d = w.addStack(); d.spacing = 2; q.res.forEach((x) => { const b = d.addStack(); b.size = new Size(9, 9); b.cornerRadius = 4.5; b.backgroundColor = x.w ? C.win : C.red; });
      w.addSpacer(3); txt(w, (L.w ? "W " : "L ") + L.s + " vs " + L.opp, 10, C.dim, "s", 1); }
    else if (!D.live[0] && !nx) txt(w, "Nothing due. 😎", 12, C.dim, "b");
    w.addSpacer(); return w;
  }
  head(w, img, D, true); w.addSpacer(6);
  const body = w.addStack(); body.spacing = 10;
  const l = body.addStack(); l.layoutVertically(); l.size = new Size(fam === "medium" ? 62 : 70, 0); nums(l, D, true);
  const r = body.addStack(); r.layoutVertically(); r.spacing = 4;
  const R = rows(D, fam === "medium" ? 4 : fam === "large" ? 9 : 12);
  if (CLUBS) { D.quiet.slice(0, fam === "medium" ? 1 : 3).forEach((q) => clubCard(r, q, fam === "medium")); r.addSpacer(2); quick(r); }
  else if (!R.length) { txt(r, "Nothing due or live right now. 😎", 12, C.dim, "b"); r.addSpacer(4); quick(r); }
  else R.forEach((x) => row(r, x.i, x.m, x.r, x.red, x.u, x.live));
  w.addSpacer(); return w;
}

const fam = config.widgetFamily || "medium";
const W = await build(fam);
if (config.runsInWidget) Script.setWidget(W);
else if (fam === "small") await W.presentSmall(); else if (fam === "large") await W.presentLarge(); else await W.presentMedium();
Script.complete();
