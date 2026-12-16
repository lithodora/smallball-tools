// SmallBall widget core for Scriptable. Loaded by the small script the SB Alerts app copies (widget.js), so fixes reach every widget without re-pasting.
// Runs as the body of an async function with ME (sign-in) and SAFARI passed in.
const API = "https://smallball-bot.bamafan425.workers.dev/league/web";
const APP = "https://smallball.club/alerts/?app=1";
const ICON = "https://smallball.club/alerts/img/app-192.png";
const C = { bg: new Color("#0e1b33"), row: new Color("#0b1730"), text: new Color("#f4ebd9"), dim: new Color("#aab5cd"), gold: new Color("#f2b705"), red: new Color("#ef4444"), chip: new Color("#4a1020"), chipT: new Color("#ffb4b4"), win: new Color("#22c55e"), pill: new Color("#15264a"), edge: new Color("#2a3c66"), dueBg: new Color("#4a3a05"), dueT: new Color("#fcd34d") };
const fm = FileManager.local(), CACHE = fm.joinPath(fm.cacheDirectory(), "smallball-widget.json"), ICACHE = fm.joinPath(fm.cacheDirectory(), "smallball-icon.png");

const link = (u) => (SAFARI && /^https:\/\//.test(u || "") ? "x-safari-" + u : u);
const appLink = () => link(APP + "#e=" + encodeURIComponent(ME.e) + "&k=" + encodeURIComponent(ME.k));
async function call(what, t) {
  const r = new Request(API); r.method = "POST"; r.timeoutInterval = 25;
  r.headers = { "content-type": "application/json" };
  r.body = JSON.stringify({ city: "alerts:", do: what, email: ME.e, k: ME.k, t: t || "" });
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
  // ⚡ Slip, Dec 15 ("they're slow to show up"): a Smart Stack runs this once per widget at about the same time, so a fetch made in the
  // last 3 minutes is shared by all of them, and everything is fetched at once instead of one after another.
  try { const c = JSON.parse(fm.readString(CACHE)); if (c && c.at && Date.now() - c.at < 3 * 60000 && (!BIG || c.big)) return c; } catch (e) { }
  const meP = call("me"), clubsP = meP.then((m) => (m && m.ok && m.clubs) || []);
  const [due, live, Q, extra] = await Promise.all([call("due"), call("live"), quiet(clubsP), BIG ? Promise.all([call("results"), board(), call("ru", "brief"), clubsP.then(mtl)]) : null]);
  if (due && due.ok) {
    const d = { due: due.due || [], deck: due.deck || [], gm: due.gm || [], live: (live && live.ok && live.live) || [], at: Date.now(), quiet: Q };
    if (extra) { const [res, H, ru, M] = extra, myClubs = await clubsP;   // 🔄 the large widget's panels
      d.big = true; d.res = (res && res.ok && res.results) || []; d.hill = hillMine(H, myClubs); d.hr = hillRep(H); d.ru = ru && ru.ok && ru.brief || null; d.mtl = M; }   // 🔁 each club's last 10 + quick links, in the rotation (Slip, Dec 14: "Rotate with those things even when stuff is due")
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
async function quiet(clubsP) {
  const clubs = await clubsP; if (!clubs.length) return null;
  const turn = Math.floor(Date.now() / 6e5), n = Math.min(4, clubs.length), pick = [];
  for (let i = 0; i < n; i++) pick.push(String(clubs[(turn + i) % clubs.length]));
  const out = (await Promise.all(pick.map(last10))).filter(Boolean);
  return out.length ? out : null;
}
// 🔄 Slip, Dec 15 ("rotate panels of SB alerts into the widget? Recent Scores, Due Up, Charge the Hill … Morning round up?
// This is for the large widgets"; mockup alerts-app/widget-panels-mockup.png): the large widget shows one panel per refresh,
// styled like the app's cards: ⚡ Due Up (every other turn while something's due), 🥊 Charge the Hill, 📦 Recent scores,
// ☀ Morning Round-Up front page, 🏟 Your clubs. Quick links stay along the bottom.
let BIG = false;
// 📌 The widget's Parameter. Scriptable's args may not reach code the loader runs, so the loader (from Dec 15) hands it over as ARGS.
const PARAM = () => { for (const A of [typeof ARGS !== "undefined" ? ARGS : null, typeof args !== "undefined" ? args : null, globalThis.args]) { try { if (A && A.widgetParameter) return A.widgetParameter; } catch (e) { } } return ""; };
// 📋 Slip, Dec 15 ("owners with a LONG list of teams? List1 List2?"): list1, list2, list3… hold one page (9 clubs) each; plain list turns the pages.
const LPAGE = () => { try { const m = String(PARAM() || "").trim().toLowerCase().match(/^(list|master|mtl|teams)\s*(\d+)$/); return m ? Math.max(1, Number(m[2])) : 0; } catch (e) { return 0; } };
const want = () => { try { return String(PARAM() || "").trim().toLowerCase().replace(/[^a-z]/g, ""); } catch (e) { return ""; } };
async function board() {
  try { const r = new Request("https://api.github.com/repos/slipnsliders/smallball-tools/contents/docs/hill/board.json?ref=main"); r.headers = { Accept: "application/vnd.github.raw+json", "User-Agent": "SB-Widget" }; r.timeoutInterval = 20; return await r.loadJSON(); }
  catch (e) { try { return await new Request(SITE + "hill/board.json").loadJSON(); } catch (x) { return null; } }
}
// Your Hill and Farm clubs with who they can charge (the alerts app's rules, without items; the Hill checks every rule).
function hillMine(H, clubs) {
  if (!H || !H.ladder) return []; const mine = {}, out = []; clubs.forEach((c) => { mine[String(c)] = 1; });
  const views = [H]; if (H.farm && H.farm.ladder) views.push(Object.assign({}, H.farm, { isFarm: true, reach: H.reach }));
  const is = (c, sd, p) => { const id = c && c[sd + "Id"]; return id ? String(id) === String(p.clubId) : !!c && c[sd] === p.name; }, inC = (c, p) => is(c, "ch", p) || is(c, "df", p), opp = (c, p) => is(c, "ch", p) ? c.df : c.ch;
  views.forEach((V) => {
    const all = (V.ace ? [V.ace] : []).concat(V.ladder || []), chs = (V.charges || []).filter((c) => c.ch && c.df), fight = (q) => chs.find((c) => inC(c, q));
    all.filter((p) => mine[String(p.clubId)]).forEach((me) => {
      const r = Number(me.rank), o = { farm: !!V.isFarm, rank: r, club: me.club || me.name, w: me.w, l: me.l, t: [], msg: "" }, ch = fight(me);
      if (ch) { const k = is(ch, "ch", me) ? "df" : "ch", oid = ch[k + "Id"] || ((all.find((q) => q.name === ch[k]) || {}).clubId) || "";
        o.msg = /reported|airing/i.test(ch.status || "") ? "📡 Game vs " + opp(ch, me) + " is in" : is(ch, "ch", me) ? "🥊 You charged " + opp(ch, me) : "🛡️ " + opp(ch, me) + " charged you";
        if (is(ch, "ch", me) && !/reported|airing/i.test(ch.status || "") && oid) o.play = "https://play.smallball.com/?sbx_as=" + encodeURIComponent(me.clubId) + "#/team/" + encodeURIComponent(oid);
        if (/reported|airing/i.test(ch.status || "") && /^\d+$/.test(String(ch.game || ""))) o.play = "https://play.smallball.com/training?watch=" + ch.game; }
      else if (r === 0) o.msg = (V.isFarm ? "🌱" : "♠") + " You hold the mound";
      else if (me.rest && Date.parse(me.rest) > Date.now()) o.msg = "🩹 Recovering after the Ace";
      else { const reach = V.isFarm ? 999 : Number(V.reach) || 3, openTo = V.isFarm ? 999 : Number(V.moundOpenTo) || 0, B = V.bell, need = (g) => V.isFarm || g <= 1 ? 1 : g + 1;
        if (V.ace && V.ace.name !== me.name && String(V.ace.clubId) !== String(me.clubId)) { if (r === 1 || (openTo && r <= openTo)) o.t.push({ n: (V.isFarm ? "🌱 " : "♠ ") + V.ace.name, s: "title shot · any win", ace: 1 }); else if (B && B.open) o.t.push({ n: "♠ " + V.ace.name, s: "🔔 Bell · win by " + (B.margin || 3) + "+", ace: 1 }); }
        (V.ladder || []).filter((p) => { const g = r - Number(p.rank); return String(p.clubId) !== String(me.clubId) && p.name !== me.name && g >= 1 && g <= reach; }).sort((a, b) => a.rank - b.rank)
          .forEach((p) => { const n = need(r - Number(p.rank)), f = fight(p); o.t.push({ n: "#" + p.rank + " " + p.name, s: f ? "🔒 busy" : n > 1 ? "win by " + n + "+" : "just win", busy: !!f }); });
        if (!o.t.length) o.msg = "Nobody in reach right now"; }
      out.push(o);
    });
  });
  return out;
}
// 📋 Slip, Dec 15: "rotate in a Master Team List where an owner can have ALL his teams. Some folks … have like 15+": every club
// of the owner(s) behind your alerts clubs, from the public Active Owners list (owners.json, kept 6 hours), not just the 10 on alerts.
async function mtl(clubs) {
  if (!clubs.length) return []; const F = fm.joinPath(fm.cacheDirectory(), "smallball-owners.json"); let O = null;
  try { if (fm.fileExists(F) && Date.now() - fm.modificationDate(F).getTime() < 6 * 3600e3) O = JSON.parse(fm.readString(F)); } catch (e) { O = null; }
  if (!O) { try { O = await new Request(SITE + "owners/owners.json").loadJSON(); fm.writeString(F, JSON.stringify(O)); } catch (e) { try { O = JSON.parse(fm.readString(F)); } catch (x) { return []; } } }
  const want = {}; clubs.forEach((c) => { want[String(c)] = 1; }); const out = [], seen = {};
  ((O && O.owners) || []).filter((o) => (o.teams || []).some((t) => want[String(t.id)])).forEach((o) => (o.teams || []).forEach((t) => { if (!seen[t.id]) { seen[t.id] = 1; out.push(t); } }));
  // 🕒 Slip, Dec 16: "Sort by last active. So the most recent are at top": newest ACTIVE first (same time the row shows), then stars, then name.
  const act = (t) => Number(t.la || t.lt) || 0;
  return out.sort((a, b) => act(b) - act(a) || (Number(b.st) || 0) - (Number(a.st) || 0) || String(a.n).localeCompare(String(b.n)));
}
function panelMtl(b, D, page) {
  const L = D.mtl, per = 9, pages = Math.ceil(L.length / per), fixed = page < 0, pg = fixed ? -page - 1 : page % pages, ago = (u) => { if (!u) return ""; const h = (Date.now() / 1000 - u) / 3600; return h < 1 ? "now" : h < 24 ? Math.round(h) + "h" : Math.round(h / 24) + "d"; };
  if (fixed && pg >= pages) { txt(b, "You have " + L.length + " clubs, so " + pages + " page" + (pages === 1 ? "" : "s") + " (list1" + (pages > 1 ? " to list" + pages : "") + "). Nothing on page " + (pg + 1) + ". 😎", 12, C.dim, "b"); return; }
  const hd = b.addStack(); txt(hd, L.length + " clubs" + (pages > 1 ? " · page " + (pg + 1) + " of " + pages : ""), 9.5, C.dim, "h"); hd.addSpacer(); txt(hd, "★   BIGLEAGUE   ACTIVE", 8, C.dim, "h");
  L.slice(pg * per, pg * per + per).forEach((t) => {
    const r = b.addStack(); r.backgroundColor = C.row; r.cornerRadius = 7; r.setPadding(3, 8, 3, 8); r.centerAlignContent(); r.url = link(teamUrl(t.id, true));
    txt(r, t.n || ("Club " + t.id), 11.5, C.text, "b", 1); r.addSpacer(4); txt(r, String(t.id), 8.5, C.dim, "s"); r.addSpacer();
    const st = r.addStack(); st.setPadding(0, 5, 0, 5); st.cornerRadius = 5; st.backgroundColor = new Color("#3a2a00"); txt(st, (t.st || 0) + "★", 9.5, new Color("#ffd75e"), "h");
    r.addSpacer(8); txt(r, t.big ? t.big[1] + "–" + t.big[2] : "—", 10.5, C.text, "h"); r.addSpacer(8); txt(r, ago(t.la || t.lt) || "—", 9.5, C.dim, "b");
  });
}
// 🧭 Slip, Dec 15 ("a SmallBall menu, can you click on different icons and end up different places?"): Parameter "menu" turns a
// large or medium widget into a grid of shortcut tiles, each its own link. Large = SmallBall + all 12 SmallBall.club spots, medium = 8.
const MENU_SB = [["⚾", "Play", "https://play.smallball.com/"], ["🏋️", "Training", "https://play.smallball.com/training"], ["📅", "Season", "https://play.smallball.com/season"], ["🧰", "Club Kit", SITE + "club-kit/"]];
const MENU_CL = [["🏆", "Tourneys", SITE + "tournaments/"], ["⛰️", "The Hill", SITE + "hill/"], ["⚾", "Lockout", SITE + "league/"], ["🏈", "CFB", SITE + "playoff/"], ["📺", "SBSN Live", SITE + "sbsnlive/"], ["📖", "Records", SITE + "records/"], ["🎖️", "Honor", SITE + "honor/"], ["🛡️", "Clans", SITE + "clans/"], ["💬", "Discord", "https://discord.gg/DH6KxXHgR"], ["🗣️", "Forums", SITE + "forums/"], ["📚", "Guides", SITE + "guides/"], ["🔔", "Alerts", ""]];
function tiles(b, list, per, h, sz) {
  for (let i = 0; i < list.length; i += per) { const r = b.addStack(); r.spacing = 6;
    list.slice(i, i + per).forEach(([ic, lb, u]) => { const t = r.addStack(); t.layoutVertically(); t.size = new Size(72, h); t.cornerRadius = 10; t.backgroundColor = C.pill; t.borderWidth = 1; t.borderColor = C.edge; t.url = u ? link(u) : appLink();
      t.addSpacer(); const a = t.addStack(); a.addSpacer(); const x = a.addText(ic); x.font = Font.systemFont(sz); a.addSpacer(); t.addSpacer(2);
      const c = t.addStack(); c.addSpacer(); txt(c, lb, 9, C.text, "b", 1); c.addSpacer(); t.addSpacer(); }); }
}
function menuBig(w, img, D) {
  strip(w, img, D); w.addSpacer(8); const b = w.addStack(); b.layoutVertically(); b.spacing = 6;
  kicker(b, "SmallBall"); tiles(b, MENU_SB, 4, 50, 18); b.addSpacer(4); kicker(b, "SmallBall.club"); tiles(b, MENU_CL, 4, 50, 18);
  w.addSpacer(); return w;
}
function menuMed(w) {
  const b = w.addStack(); b.layoutVertically(); b.spacing = 6;
  tiles(b, MENU_SB.concat([MENU_CL[0], MENU_CL[1], MENU_CL[4], MENU_CL[11]]), 4, 58, 20); return w;
}
function kicker(st, s, col) { txt(st, String(s).toUpperCase(), 8.5, col || C.gold, "h", 1); }
function pbtn(st, label, url, bg) { const b = st.addStack(); b.backgroundColor = bg || new Color("#c8102e"); b.cornerRadius = 11; b.setPadding(4, 9, 4, 9); b.url = link(url); txt(b, label, 11, Color.white(), "h"); }
// 👆 Slip, Dec 15 ("refine what goes where on what clicks"): every card and row opens the most useful page for it, not the app:
// a game's Play/Watch, a result's replay, a team's page, the Hill. Only things with no page of their own open SB Alerts.
function card(st, edge, k, m, sub, btn, to) {
  const c = st.addStack(); c.backgroundColor = C.row; c.cornerRadius = 10; c.borderWidth = 1; c.borderColor = C.edge; c.centerAlignContent(); c.url = to ? link(to) : btn && btn[1] ? link(btn[1]) : appLink();
  const e = c.addStack(); e.size = new Size(4, 40); e.backgroundColor = edge; c.addSpacer(7);
  const t = c.addStack(); t.layoutVertically(); t.setPadding(5, 0, 5, 0); kicker(t, k); txt(t, m, 12.5, C.text, "h", 1); if (sub) txt(t, sub, 10, C.dim, "s", 1);
  c.addSpacer(); if (btn) pbtn(c, btn[0], btn[1], btn[2]); c.addSpacer(7);
}
function dots(w, n, on, label) {
  const d = w.addStack(); d.centerAlignContent(); d.spacing = 4;
  for (let i = 0; i < n; i++) { const b = d.addStack(); b.size = new Size(i === on ? 14 : 6, 6); b.cornerRadius = 3; b.backgroundColor = i === on ? C.gold : C.edge; }
  d.addSpacer(4); txt(d, label, 12, C.text, "h");
}
function panelDue(b, D) {
  D.live.slice(0, 2).forEach((g) => card(b, C.red, "🔴 Live", (g.my || g.me) + " vs " + (g.opp || g.oid), endsIn(g.ends), g.url ? ["📺 Watch", g.url, C.pill] : null));
  D.due.slice(0, Math.max(0, 5 - Math.min(2, D.live.length))).forEach((x) => { const l = left(x.by); card(b, new Color("#c8102e"), evShort(x.ev), String(x.line || "").replace(/^Your\s+/i, "").split(" · ").slice(0, 2).join(" · "), l ? (l === "now" ? "due now" : l) : "to start", (x.play || x.url) ? ["▶ Play", x.play || x.url] : null); });
}
// ⛰️ Slip, Dec 15 ("how about a hill report one?"): Parameter "report" = the whole Hill at a glance: the Ace and his reign, who the
// mound is open to, the top of the ladder, open charges, the last results, the Farm Ace and the season clock. Pin only.
function hillRep(H) {
  if (!H || !H.ladder) return null; const A = H.ace || {}, F = (H.farm && H.farm.ace) || null;
  return { ace: A.name ? { n: A.name, c: A.club, id: A.clubId, since: Date.parse(A.since) || 0, d: A.rdef || 0, p: A.rpts || 0 } : null, open: H.moundOpenTo || 0, next: Date.parse(H.moundNextAt) || 0,
    top: H.ladder.slice(0, 5).map((p) => ({ r: p.rank, n: p.name, w: p.w, l: p.l, id: p.clubId })), ch: (H.charges || []).filter((c) => !/done|played|void|expired/i.test(c.status || "")).slice(0, 3).map((c) => ({ ch: c.ch, df: c.df, t: c.type, s: c.status, by: Date.parse(c.deadline) || 0, g: c.game || "" })),
    res: (H.matches || []).slice(0, 3).map((m) => ({ w: m.w, l: m.l, s: m.wr + "–" + m.lr, o: m.outcome, t: m.type, g: m.game || "" })), farm: F && F.name ? { n: F.name, d: F.rdef || 0 } : null, end: Date.parse(H.seasonEnd) || 0, closed: !!H.seasonClosed };
}
const WATCH = "https://play.smallball.com/training?watch=";
const since = (t) => { if (!t) return ""; const m = Math.round((Date.now() - t) / 60000); return m < 60 ? m + "m" : m < 48 * 60 ? Math.round(m / 60) + "h" : Math.round(m / 1440) + "d"; };
function panelHillRep(b, D) {
  const R = D.hr; if (!R) { txt(b, "The Hill board isn't loading right now.", 12, C.dim, "b"); return; }
  const go = SITE + "hill/", a = b.addStack(); a.backgroundColor = new Color("#3a2a00"); a.cornerRadius = 10; a.setPadding(6, 10, 6, 10); a.centerAlignContent(); a.url = link(R.ace && R.ace.id ? teamUrl(R.ace.id) : go);
  txt(a, "♠", 18, C.gold, "h"); a.addSpacer(8); const ac = a.addStack(); ac.layoutVertically();
  if (R.ace) { txt(ac, R.ace.n + " holds the Hill", 13, C.text, "h", 1); txt(ac, [R.ace.c, since(R.ace.since), R.ace.d + " defense" + (R.ace.d === 1 ? "" : "s")].filter(Boolean).join(" · "), 10, C.dim, "b", 1); } else txt(ac, "The mound is empty", 13, C.text, "h");
  a.addSpacer(); const mo = a.addStack(); mo.layoutVertically(); txt(mo, "MOUND OPEN TO", 7, C.dim, "h"); txt(mo, R.open <= 1 ? "#1 only" : "top " + R.open, 11, C.dueT, "h"); if (R.next > Date.now()) txt(mo, "wider " + inT(R.next), 8.5, C.dim, "b");
  const cols = b.addStack(); cols.spacing = 10; const L = cols.addStack(); L.layoutVertically(); L.spacing = 2; L.url = link(go); const Rt = cols.addStack(); Rt.layoutVertically(); Rt.spacing = 2; Rt.url = link(go);
  kicker(L, "Ladder"); R.top.forEach((p) => { const r = L.addStack(); r.centerAlignContent(); if (p.id) r.url = link(teamUrl(p.id)); txt(r, "#" + p.r, 10.5, C.gold, "h"); r.addSpacer(5); txt(r, p.n, 10.5, C.text, "b", 1); r.addSpacer(); txt(r, p.w + "–" + p.l, 9.5, C.dim, "b"); });
  kicker(Rt, "Latest"); if (!R.res.length) txt(Rt, "No results yet", 10, C.dim, "b");
  R.res.forEach((m) => { const x = Rt.addStack(); x.layoutVertically(); if (m.g) x.url = link(WATCH + m.g); txt(x, m.w + " def. " + m.l + " " + m.s, 10, C.text, "b", 1); txt(x, (m.t === "Title" ? "👑 " : "") + m.o, 8.5, C.dim, "s", 1); });
  if (R.ch.length) { kicker(b, "🥊 Open charges"); R.ch.forEach((c) => { const r = b.addStack(); r.backgroundColor = C.row; r.cornerRadius = 7; r.setPadding(3, 8, 3, 8); r.centerAlignContent(); r.url = link(c.g ? WATCH + c.g : go); txt(r, (c.g ? "📺 " : "") + c.ch + " → " + c.df, 10.5, C.text, "b", 1); r.addSpacer(); txt(r, c.s || (c.by ? left(c.by) : ""), 9, C.dueT, "b", 1); }); }
  const f = b.addStack(); f.url = link(go); txt(f, [R.farm ? "🌱 Farm Ace " + R.farm.n : "", R.closed ? "Season closed" : R.end > Date.now() ? "Season ends " + inT(R.end) : ""].filter(Boolean).join(" · "), 9.5, C.dim, "b", 1);
}
function panelHill(b, D) {
  D.hill.slice(0, 3).forEach((o) => {
    const c = b.addStack(); c.layoutVertically(); c.backgroundColor = C.row; c.cornerRadius = 10; c.borderWidth = 1; c.borderColor = C.edge; c.setPadding(5, 9, 6, 9); c.url = link(SITE + (o.farm ? "hill/#farm" : "hill/")); c.spacing = 3;
    kicker(c, o.farm ? "🌱 Farm Hill" : "⛰️ Hold the Hill", C.dim);
    const h = c.addStack(); h.centerAlignContent(); txt(h, o.rank === 0 ? (o.farm ? "🌱" : "♠") : "#" + o.rank, 15, C.gold, "h"); h.addSpacer(6); txt(h, o.club, 13, C.text, "h", 1); h.addSpacer();
    if (o.w != null) { const r = h.addStack(); r.layoutVertically(); txt(r, (o.farm ? "FARM" : "HILL") + " SEASON", 7, C.dim, "h"); txt(r, o.w + "–" + o.l, 12, C.text, "h"); }
    if (o.msg) { const m = c.addStack(); m.centerAlignContent(); txt(m, o.msg, 11, C.text, "b", 1); m.addSpacer(); if (o.play) pbtn(m, /watch/.test(o.play) ? "📺 Watch" : "▶ Play", o.play); }
    if (o.t.length) { const g = c.addStack(); g.spacing = 4; o.t.slice(0, 3).forEach((x) => { const p = g.addStack(); p.layoutVertically(); p.cornerRadius = 8; p.setPadding(3, 7, 3, 7);
      p.backgroundColor = x.busy ? C.pill : x.ace ? new Color("#3a2a00") : new Color("#14532d"); txt(p, x.n, 10.5, x.busy ? C.dim : x.ace ? new Color("#ffd75e") : new Color("#eafff0"), "h", 1); txt(p, x.s, 8.5, x.busy ? C.dim : x.ace ? new Color("#e9c46a") : new Color("#b7e4c7"), "s", 1); }); }
  });
}
function panelRes(b, D) {
  D.res.slice(0, 5).forEach((g) => {
    const c = b.addStack(); c.backgroundColor = C.row; c.cornerRadius = 10; c.borderWidth = 1; c.borderColor = C.edge; c.centerAlignContent(); c.url = g.url ? link(g.url) : g.gid ? link("https://play.smallball.com/training?watch=" + g.gid) : appLink();
    const e = c.addStack(); e.size = new Size(4, 34); e.backgroundColor = g.won ? C.win : new Color("#64748b"); c.addSpacer(7); txt(c, g.won ? "✅" : "❌", 12); c.addSpacer(6);
    const ago = Math.max(1, Math.round((Date.now() - g.at) / 60000)), when = ago < 60 ? ago + "m ago" : ago < 1440 ? Math.round(ago / 60) + "h ago" : new Date(g.at).toLocaleDateString([], { weekday: "short" });
    const t = c.addStack(); t.layoutVertically(); t.setPadding(4, 0, 4, 0); txt(t, (g.kind + " · " + (g.side === "started" ? "you started" : "challenged") + " · " + when).toUpperCase(), 8, C.dim, "h", 1); txt(t, g.my + " vs " + g.opp, 12, C.text, "h", 1);
    c.addSpacer(); txt(c, g.r + "–" + g.ra, 16, C.text, "h"); c.addSpacer(8);
  });
}
function panelRu(b, D) {
  const R = D.ru, p = b.addStack(); p.layoutVertically(); p.backgroundColor = new Color("#f4ecd8"); p.cornerRadius = 10; p.setPadding(8, 10, 8, 10); p.spacing = 3; p.url = appLink().replace("#", "#ru&");
  const ink = new Color("#1b1712"), red = new Color("#a3120f"), serif = (sz, b) => { try { return new Font(b ? "Georgia-Bold" : "Georgia", sz); } catch (e) { return Font.boldSystemFont(sz); } };
  const t = (st, s, f, col, n) => { const x = st.addText(String(s)); x.font = f; x.textColor = col || ink; if (n) x.lineLimit = n; x.minimumScaleFactor = 0.75; return x; };
  const m = p.addStack(); m.addSpacer(); t(m, "The SmallBall Morning Round-Up", serif(15, true), ink, 1); m.addSpacer();
  const f = p.addStack(); t(f, ((R.season ? R.season : "SmallBall") + (R.no ? " · No. " + R.no : "")).toUpperCase(), serif(7.5, true)); f.addSpacer(); t(f, String(R.date || "").toUpperCase(), serif(7.5, true));
  if (R.lead) { t(p, String(R.lead.k).toUpperCase(), Font.heavySystemFont(8), red, 1); t(p, String(R.lead.h).toUpperCase(), serif(15, true), ink, 2); t(p, R.lead.d, Font.italicSystemFont(10.5), new Color("#3b352d"), 2); }
  if ((R.items || []).length) { const g = p.addStack(); g.spacing = 8; R.items.slice(0, 2).forEach((x) => { const c = g.addStack(); c.layoutVertically(); t(c, String(x.k).toUpperCase(), Font.heavySystemFont(7.5), red, 1); t(c, x.h, serif(10), ink, 2); }); }
  p.addSpacer(); t(p, (R.due ? "⚾ " + R.due + " game" + (R.due === 1 ? "" : "s") + " due today · " : "") + "tap to read the paper", Font.boldSystemFont(9.5), red, 1);
}
function panelClubs(b, D) {
  (D.quiet || []).slice(0, 3).forEach((q) => clubCard(b, q));
  const g = (D.gm || [])[0]; if (g) card(b, C.gold, "😎 Feeling frisky?", lineShort(g.line, 2), g.q || "", (g.play || g.url) ? ["▶ Play", g.play || g.url, new Color("#16a34a")] : null);
}
async function bigBuild(w, img, D) {
  if (/^(menu|links|shortcuts)$/.test(want())) return menuBig(w, img, D);
  const P = [];
  if (D.live.length || D.due.length) P.push(["⚡ Due Up", panelDue]);
  if ((D.hill || []).length) P.push(["🥊 Charge the Hill", panelHill]);
  if ((D.res || []).length) P.push(["📦 Recent scores", panelRes]);
  if (D.ru && D.ru.lead) P.push(["☀ Morning Round-Up", panelRu]);
  if ((D.quiet || []).length || (D.gm || []).length) P.push(["🏟 Your clubs", panelClubs]);
  if ((D.mtl || []).length) P.push(["📋 Master Team List", panelMtl]);
  if (!P.length) P.push(["😎 All quiet", (b) => txt(b, "Nothing due or live right now. 😎", 12, C.dim, "b")]);
  const TF = fm.joinPath(fm.cacheDirectory(), "smallball-turn.txt"); let n = 0; try { n = Number(fm.readString(TF)) || 0; } catch (e) { } if (config.runsInWidget) try { fm.writeString(TF, String(n + 1)); } catch (e) { }
  // 📌 Slip, Dec 15 ("rotate faster … every 10-15 seconds since we can't manually swipe"): iOS decides when widgets refresh, so
  // instead each widget can be pinned to one panel with its Parameter (long-press the widget → Edit Widget → Parameter: due, hill,
  // scores, paper, clubs or list). Stack several large widgets in a Smart Stack and swipe between them. No parameter = rotate.
  const PIN = { report: panelHillRep, hillreport: panelHillRep, board: panelHillRep, ladder: panelHillRep, due: panelDue, hill: panelHill, charge: panelHill, scores: panelRes, results: panelRes, paper: panelRu, roundup: panelRu, ru: panelRu, clubs: panelClubs, list: panelMtl, master: panelMtl, mtl: panelMtl, teams: panelMtl };
  if (PIN[want()] === panelHillRep && D.hr) P.push(["⛰️ Hill Report", panelHillRep]);
  const WANT = want(), pinned = PIN[WANT] ? P.find((x) => x[1] === PIN[WANT]) || [{ report: "⛰️ Hill Report", hillreport: "⛰️ Hill Report", board: "⛰️ Hill Report", ladder: "⛰️ Hill Report", due: "⚡ Due Up", hill: "🥊 Charge the Hill", charge: "🥊 Charge the Hill", scores: "📦 Recent scores", results: "📦 Recent scores", paper: "☀ Morning Round-Up", roundup: "☀ Morning Round-Up", ru: "☀ Morning Round-Up", clubs: "🏟 Your clubs", list: "📋 Master Team List", master: "📋 Master Team List", mtl: "📋 Master Team List", teams: "📋 Master Team List" }[WANT], (b) => txt(b, "Nothing here right now. 😎", 12, C.dim, "b")] : null;
  const due = P[0][1] === panelDue && P.length > 1, rest = due ? P.slice(1) : P, pick = pinned || (due && n % 2 === 0 ? P[0] : rest[(due ? n >> 1 : n) % rest.length]);
  strip(w, img, D); w.addSpacer(6); dots(w, pinned ? 0 : P.length, P.indexOf(pick), pick[0]); w.addSpacer(6);
  const b = w.addStack(); b.layoutVertically(); b.spacing = pick[1] === panelMtl ? 3 : 5;
  let mp = 0; if (pick[1] === panelMtl && LPAGE()) mp = -LPAGE(); else if (pick[1] === panelMtl) { const MF = fm.joinPath(fm.cacheDirectory(), "smallball-mtl-page.txt"); try { mp = Number(fm.readString(MF)) || 0; } catch (e) { } if (config.runsInWidget) try { fm.writeString(MF, String(mp + 1)); } catch (e) { } }
  pick[1](b, D, mp);
  w.addSpacer(); quick(w); return w;
}
// 🔗 Slip, Dec 15: a tap on a team opened SmallBall's home page, not the team. Team links now end in #/team/<id> (the team's own
// page); for your own clubs ?sbx_as= also switches SmallBall to that club (the Club Kit does that part).
const teamUrl = (id, mine) => "https://play.smallball.com/" + (mine ? "?sbx_as=" + encodeURIComponent(id) : "") + "#/team/" + encodeURIComponent(id);
function clubCard(st, q) {
  const c = st.addStack(); c.backgroundColor = C.row; c.cornerRadius = 8; c.url = q.id ? link(teamUrl(q.id, true)) : appLink(); c.centerAlignContent();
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
function line(st, main, right, edge, url) {
  const r = st.addStack(); r.backgroundColor = C.row; r.cornerRadius = 8; r.setPadding(4, 7, 4, 7); r.centerAlignContent(); r.url = url ? link(url) : appLink();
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
  const r = w.addStack(); r.backgroundColor = C.row; r.cornerRadius = 8; r.setPadding(4, 7, 4, 7); r.centerAlignContent(); r.url = url || appLink();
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
  if (fam === "medium" && /^(menu|links|shortcuts)$/.test(want())) { w.setPadding(12, 13, 12, 13); return menuMed(w); }   // 🧭 no data needed, so it shows at once
  if (/__SBX_/.test(ME.e + ME.k)) { txt(w, "Copy your widget script from SB Alerts (📱 Home Screen widget).", 12, C.text, "b"); return w; }
  const D = await load(), CLUBS = !!(D.quiet && (!(D.live || []).length && !(D.due || []).length || Math.floor(Date.now() / 6e5) % 2)), img = fam.startsWith("accessory") ? null : await icon();
  if (D.err) { head(w, img, {}, false); w.addSpacer(6); txt(w, D.err, 12, C.text, "b"); return w; }
  if (fam === "accessoryInline") { txt(w, "⚾ " + D.live.length + " live · " + D.due.length + " due", 12); return w; }
  if (fam === "accessoryCircular" || fam === "accessoryRectangular") { w.backgroundColor = Color.clear(); txt(w, "⚾ SmallBall", 11, null, "h"); txt(w, "🔴 " + D.live.length + "   ⚡ " + D.due.length, 15, null, "h"); if (fam === "accessoryRectangular" && D.due[0]) txt(w, evShort(D.due[0].ev).split(" · ")[0], 11, null, "s", 1); return w; }
  w.setPadding(12, 13, 12, 13);
  if (fam === "small") {
    head(w, img, D, false); w.addSpacer(6); if (!CLUBS) { nums(w, D, false); w.addSpacer(6); } else { txt(w, D.live.length || D.due.length ? "🔴 " + D.live.length + " live · ⚡ " + D.due.length + " due" : "😎 Nothing live or due", 10, D.live.length || D.due.length ? C.gold : C.dim, "b"); w.addSpacer(4); }
    const nx = D.live[0] ? null : D.due[0];
    if (!CLUBS && D.live[0] && D.live[0].url) w.url = link(D.live[0].url); else if (!CLUBS && nx && (nx.play || nx.url)) w.url = link(nx.play || nx.url); else if (CLUBS && D.quiet[0] && D.quiet[0].id) w.url = link(teamUrl(D.quiet[0].id, true));   // 👆 small = one tap: what it's showing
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
  if (fam === "large" || fam === "extraLarge") return await bigBuild(w, img, D);
  strip(w, img, D); w.addSpacer(6);
  const big = fam !== "medium", R = rows(D, 4), Q = D.quiet || [], body = w.addStack(); body.layoutVertically(); body.spacing = 4;
  const gm = (D.gm || []).slice(0, 2), deck = (D.deck || []).slice(0, 2), gmL = (x) => line(body, "🎯 " + lineShort(x.line, 2), x.q || "", C.gold, x.play || x.url);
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
    if (deck.length) { sec(body, "⚾ On deck"); deck.forEach((x) => line(body, evShort(x.ev).split(" · ").slice(0, 2).join(" · "), inT(x.by), null, x.url || x.play)); }
    if (Q[0]) { sec(body, "Your clubs"); Q.slice(0, fam === "extraLarge" ? 3 : deck.length ? 1 : 2).forEach((q) => clubCard(body, q)); }
  }
  w.addSpacer(); if (big) quick(w); return w;
}

const fam = config.widgetFamily || "medium"; BIG = fam === "large" || fam === "extraLarge";
const W = await build(fam);
if (config.runsInWidget) Script.setWidget(W);
else if (fam === "small") await W.presentSmall(); else if (fam === "large") await W.presentLarge(); else await W.presentMedium();
Script.complete();
