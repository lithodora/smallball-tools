// SmallBall widget core for Scriptable. Loaded by the small script the SB Alerts app copies (widget.js), so fixes reach every widget without re-pasting.
// Runs as the body of an async function with ME (sign-in) and SAFARI passed in.
const API = "https://smallball-bot.bamafan425.workers.dev/league/web";
const APP = "https://smallball.club/alerts/?app=1";
const ICON = "https://smallball.club/alerts/img/app-192.png";
const C = { bg: new Color("#0e1b33"), row: new Color("#0b1730"), text: new Color("#f4ebd9"), dim: new Color("#aab5cd"), gold: new Color("#f2b705"), red: new Color("#ef4444"), chip: new Color("#4a1020"), chipT: new Color("#ffb4b4"), win: new Color("#22c55e"), pill: new Color("#15264a"), edge: new Color("#2a3c66"), dueBg: new Color("#4a3a05"), dueT: new Color("#fcd34d") };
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
    const d = { due: due.due || [], deck: due.deck || [], gm: due.gm || [], live: (live && live.ok && live.live) || [], at: Date.now() };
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
  const turn = Math.floor(Date.now() / 6e5), n = Math.min(4, clubs.length), pick = [];
  for (let i = 0; i < n; i++) pick.push(String(clubs[(turn + i) % clubs.length]));
  const out = (await Promise.all(pick.map(last10))).filter(Boolean);
  return out.length ? out : null;
}
function clubCard(st, q) {
  const c = st.addStack(); c.backgroundColor = C.row; c.cornerRadius = 8; c.url = appLink(); c.centerAlignContent();
  const bar = c.addStack(); bar.size = new Size(3, 30); bar.backgroundColor = C.gold; bar.cornerRadius = 1.5;
  const in_ = c.addStack(); in_.layoutVertically(); in_.setPadding(4, 7, 4, 8); in_.spacing = 1;
  const t = in_.addStack(); t.centerAlignContent(); const wins = q.res.filter((x) => x.w).length;
  txt(t, q.name, 12.5, C.text, "b", 1); t.addSpacer();
  const d = t.addStack(); d.spacing = 2; q.res.forEach((x) => { const b = d.addStack(); b.size = new Size(8, 8); b.cornerRadius = 4; b.backgroundColor = x.w ? C.win : C.red; });
  t.addSpacer(6); txt(t, wins + "–" + (q.res.length - wins), 12.5, C.gold, "h");
  const L = q.res[q.res.length - 1]; let k = 0; for (let i = q.res.length - 1; i >= 0 && q.res[i].w === L.w; i--) k++;
  const l2 = in_.addStack(); l2.centerAlignContent(); txt(l2, "Last: " + (L.w ? "W " : "L ") + L.s + " vs " + L.opp, 10.5, C.dim, "s", 1); l2.addSpacer(5); txt(l2, (L.w ? "W" : "L") + k, 10.5, L.w ? C.win : C.red, "h"); l2.addSpacer();
}
function sec(st, s) { txt(st, s.toUpperCase(), 9.5, C.dim, "h"); }
function inT(by) { if (!by) return ""; const m = Math.round((by - Date.now()) / 60000); if (m <= 0) return "now"; return m < 60 ? "in " + m + "m" : m < 36 * 60 ? "in " + Math.round(m / 60) + "h" : new Date(by).toLocaleDateString([], { weekday: "short" }); }
function line(st, main, right, edge) {
  const r = st.addStack(); r.backgroundColor = C.row; r.cornerRadius = 8; r.setPadding(4, 7, 4, 7); r.centerAlignContent(); r.url = appLink();
  const bar = r.addStack(); bar.size = new Size(3, 14); bar.backgroundColor = edge || C.edge; bar.cornerRadius = 1.5; r.addSpacer(6);
  txt(r, main, 11.5, C.text, "b", 1); r.addSpacer(); if (right) txt(r, right, 10, C.dim, "b", 1);
}
function strip(w, img, D) {
  const h = w.addStack(); h.centerAlignContent();
  if (img) { const i = h.addImage(img); i.imageSize = new Size(15, 15); i.cornerRadius = 4; h.addSpacer(5); }
  txt(h, "SMALLBALL", 11, C.gold, "h"); h.addSpacer();
  [[D.live.length, "🔴 " + D.live.length + " live", C.chip, C.chipT], [D.due.length, "⚡ " + D.due.length + " due", C.dueBg, C.dueT]].forEach(([n, s, bg, fg]) => {
    const p = h.addStack(); p.setPadding(2, 7, 2, 7); p.cornerRadius = 9; p.backgroundColor = n ? bg : C.pill; txt(p, s, 10.5, n ? fg : C.dim, "h"); h.addSpacer(4); });
  txt(h, (D.stale ? "⚠︎ " : "") + new Date(D.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }), 9, C.dim, "s");
}
function quick(w) {
  const q = w.addStack(); q.centerAlignContent(); const L = ["Play", "Train", "Tourneys", "Hill", "SBSN", "Alerts"];
  QUICK.forEach(([i, u], n) => { if (n) q.addSpacer(); const b = q.addStack(); b.layoutVertically(); b.size = new Size(48, 36); b.cornerRadius = 9; b.backgroundColor = C.pill; b.url = u ? link(u) : appLink();
    const r1 = b.addStack(); r1.addSpacer(); const t = r1.addText(i); t.font = Font.systemFont(15); r1.addSpacer();
    const r2 = b.addStack(); r2.addSpacer(); txt(r2, L[n], 8.5, C.dim, "h", 1); r2.addSpacer(); });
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
  // 📐 Slip, Dec 14 ("make this size widget and bigger look better/use space more efficiently", OK'd the mockup): counts in a slim strip,
  // full-width club cards with a streak, the empty space filled (Feeling frisky? when quiet; Due up + On Deck + a club when busy), quick links along the bottom.
  strip(w, img, D); w.addSpacer(6);
  const big = fam !== "medium", R = rows(D, 4), Q = D.quiet || [], body = w.addStack(); body.layoutVertically(); body.spacing = 4;
  const gm = (D.gm || []).slice(0, 2), deck = (D.deck || []).slice(0, 2), gmL = (x) => line(body, "🎯 " + lineShort(x.line, 2), x.q || "", C.gold);
  if (!big) {
    if (CLUBS || !R.length) { if (Q[0]) clubCard(body, Q[0]); else txt(body, "Nothing due or live right now. 😎", 12, C.dim, "b"); w.addSpacer(); quick(w); return w; }
    R.forEach((x) => row(body, x.i, x.m, x.r, x.red, x.u, x.live));
  } else if (CLUBS || !R.length) {
    Q.slice(0, R.length ? 3 : 4).forEach((q) => clubCard(body, q));
    if (R.length) { sec(body, "⚡ Next up"); row(body, R[0].i, R[0].m, R[0].r, R[0].red, R[0].u, R[0].live); }
    else if (gm.length) { sec(body, "😎 Feeling frisky?"); gm.forEach(gmL); }
    else if (!Q.length) txt(body, "Nothing due or live right now. 😎", 12, C.dim, "b");
  } else {
    sec(body, "⚡ Due up"); R.forEach((x) => row(body, x.i, x.m, x.r, x.red, x.u, x.live));
    if (deck.length) { sec(body, "⚾ On deck"); deck.forEach((x) => line(body, evShort(x.ev).split(" · ").slice(0, 2).join(" · "), inT(x.by))); }
    if (Q[0]) { sec(body, "Your clubs"); Q.slice(0, fam === "extraLarge" ? 3 : deck.length ? 1 : 2).forEach((q) => clubCard(body, q)); }
  }
  w.addSpacer(); if (big) quick(w); return w;
}

const fam = config.widgetFamily || "medium";
const W = await build(fam);
if (config.runsInWidget) Script.setWidget(W);
else if (fam === "small") await W.presentSmall(); else if (fam === "large") await W.presentLarge(); else await W.presentMedium();
Script.complete();
