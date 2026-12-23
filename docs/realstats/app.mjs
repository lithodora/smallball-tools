// 📚 SmallBall Real Stats page (smallball.club/realstats/). Reads the files the Real Stats robot (scripts/archive.mjs)
// writes next to this page. Routes: #/ · #/leaders · #/parks · #/park/<id> · #/clubs · #/c/<club> · #/p/<player> ·
// #/g/<game> · #/hot · #/vs/<player>/<player> · #/classics · #/upsets · #/top · #/top/<club> · #/records · #/glossary · #/q/<question>. Stat formulas live in stats.mjs (shared with the robot).
import { cardName } from "../cards/card-names.mjs";
import { RANK_PA, RANK_IP, RANK_BAT, RANK_PIT, HOT_G, HOT_ST, rankOf, streak, hitGame, hrGame, winChance, turningPoint } from "./deep.mjs";
import { TIERS, inTier, C, context, line, pythag, fmt3, fmt2, pct, GLOSS, GLOSS_GROUPS, MATCH, LEAGUE, modeOK, drama, CLASSIC, upsetOf } from "./stats.mjs";

const $ = (s, el = document) => el.querySelector(s);
const view = $("#view");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const n0 = (v) => (v == null || !isFinite(v) ? "—" : Math.round(v).toLocaleString("en-US"));
const n1 = (v) => (v == null || !isFinite(v) ? "—" : v.toFixed(1));
const cache = {};
// data files sit beside this script, whatever the page address looks like (smallball.club/realstats without the
// trailing slash made "index.json" point at the site root and the page said "first box scores are on their way")
const BASE = new URL(".", import.meta.url);
if (/\/realstats$/.test(location.pathname)) location.replace(location.pathname + "/" + location.search + location.hash);
async function J(p) {
  const get = () => fetch(new URL(p, BASE), { cache: "no-cache" }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  if (!cache[p]) cache[p] = get().catch(() => new Promise((res) => setTimeout(res, 1500)).then(get)).catch(() => { delete cache[p]; return null; });   // one retry (a site update can blink a file)
  return cache[p];
}
let IDX = null, S = null, SD = "", X = null, CTX = null, CLUBS = {}, OWN = {}, NAMES = null, PARKS = {};
let tier = "all", match = "good", league = "any", sea = "";
try { sea = localStorage.getItem("rs-season") || ""; tier = localStorage.getItem("rs-tier") || "all"; match = localStorage.getItem("rs-match") || "good"; league = localStorage.getItem("rs-league") || "any"; } catch (_) {}
const ok = (f) => modeOK(+f, match, league);
const modeLabel = () => (MATCH.find((m) => m[0] === match) || MATCH[0])[1] + (league === "pl" ? " · Pro League" : "");
const LF = () => SD + "leaders/" + match + "-" + league + ".json";

const th = (label, l) => `<th${l ? ' class="l"' : ""}${GLOSS[label] ? ` title="${esc(GLOSS[label])}"` : ""}>${esc(label)}</th>`;
const lefty = (L) => (L ? '<span class="lh" title="Left-handed">L</span>' : "");
const club = (t) => { const c = CLUBS[t], o = (OWN[t] && OWN[t].o) || (c && c[1]) || ""; return `<a href="#/c/${t}">${esc(o || (c && c[0]) || "Club")} · #${t}</a>`; };
const clubName = (t) => (CLUBS[t] ? CLUBS[t][0] : "");
const pname = (id, n, L) => `<a href="#/p/${id}">${esc(n || "#" + id)}</a>${lefty(L)}`;
const park = (id) => PARKS[id] || (id == null ? "—" : "Park " + id);
const tierLabel = () => (TIERS.find((t) => t[0] === tier) || TIERS[0])[1];

// ---------- boot ----------
async function boot() {
  IDX = await J("index.json");
  if (!IDX) { view.innerHTML = `<div class="card"><h2>Couldn't load the stats just now</h2><p class="sub">The website may be updating (it does every few minutes). <button type="button" class="sharebtn" onclick="location.reload()">↻ Try again</button></p></div>`; return; }
  if (!IDX.seasons || !IDX.seasons.length) { view.innerHTML = `<div class="card"><h2>The first box scores are on their way</h2><p class="sub">The Real Stats robot reads SmallBall every 30 minutes. Check back soon.</p></div>`; return; }
  PARKS = IDX.parks || {};
  OWN = ((await J("owners.json")) || {}).c || {};
  await useSeason(sea);
  if (SOLO) return soloTracker();
  route();
  addEventListener("hashchange", route);
}
// 🏛 which season the page shows: one season, or "all" = every season (Season 485 on). With one season so far,
// All time reads that season's own files (the robot only builds all/ once there are two).
async function useSeason(k) {
  const newest = IDX.seasons[0];
  if (k === "all") { const n = IDX.seasons.length; S = Object.assign({}, n > 1 && IDX.all ? IDX.all : newest, { n: "all", name: "All time", days: newest.days, dayIds: newest.dayIds, complete: IDX.seasons.every((x) => x.complete) }); SD = n > 1 && IDX.all ? "all/" : newest.n + "/"; }
  else { S = IDX.seasons.find((x) => String(x.n) === String(k)) || newest; SD = S.n + "/"; }
  sea = k === "all" ? "all" : String(S.n);
  NAMES = null;
  const [x, cl] = await Promise.all([J(SD + "explore.json"), J(SD + "clubs.json")]);
  X = x || { bat: {}, team: {}, fld: {} }; CTX = context(X, match, league); CLUBS = (cl && cl.c) || {};
  paintTiers();
}
// 📊 Games read per season (Slip, Dec 16): how far the robot has got through each season. "listed" = every finished
// game SmallBall lists for the season (the robot counts them); read = box scores saved + games with no usable box.
function paintRead() {
  const el = $("#readbar"); if (!el) return;
  el.innerHTML = IDX.seasons.map((x) => {
    const read = (x.games || 0) + (x.skipped || 0), tot = Math.max(x.listed || 0, read), pc = tot ? Math.min(100, Math.floor(read / tot * 100)) : 0;
    const open = x.closes_at && Date.parse(x.closes_at) > Date.now();
    const txt = x.complete ? `✓ all ${n0(read)} games read${open ? " · new games added every half hour" : ""}`
      : tot > read ? `${n0(read)} of ${n0(tot)} games read · ${pc}%` : `${n0(read)} games read so far · still counting the season's total`;
    return `<div class="rb${x.complete ? " done" : ""}" title="Every finished SmallBall game of the season (all leagues and exhibitions). The switches above pick which of them count."><b>${esc(x.name || "Season " + x.n)}</b><div class="rt" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${x.complete ? 100 : pc}" aria-label="${esc((x.name || "Season " + x.n) + " games read")}"><i style="width:${x.complete ? 100 : tot > read ? pc : 0}%"></i></div><span>${txt}</span></div>`;
  }).join("");
}
function paintTiers() {
  const el = $("#tiers"), md = $("#modes"), lg = $("#leagues"), se = $("#seasons");
  se.innerHTML = IDX.seasons.map((x) => `<button type="button" data-s="${x.n}" aria-pressed="${sea === String(x.n)}">${esc(x.name || "Season " + x.n)}</button>`).join("") + `<button type="button" data-s="all" aria-pressed="${sea === "all"}" title="Every season from Season 485 on, added together">All time</button>`;
  el.innerHTML = TIERS.map(([k, l]) => `<button type="button" data-t="${k}" aria-pressed="${k === tier}">${k === "all" ? "All" : l}</button>`).join("");
  md.innerHTML = MATCH.map(([k, l, t]) => `<button type="button" data-m="${k}" title="${esc(t)}" aria-pressed="${k === match}">${l}</button>`).join("");
  lg.innerHTML = LEAGUE.map(([k, l]) => `<button type="button" data-l="${k}" aria-pressed="${k === league}">${k === "any" ? "All" : "Pro League"}</button>`).join("");
  const mt = (MATCH.find((m) => m[0] === match) || MATCH[0])[2];
  $("#fnote").innerHTML = `Counting: <span class="c1">${sea === "all" ? "all time (Season 485 on)" : esc(S.name)}</span> · <span class="c2">${esc(mt)}</span> · <span class="c3">${league === "pl" ? "Pro League games only" : "every league"}</span> · <span class="c4">${tier === "all" ? "clubs of every star rating" : "clubs rated " + esc(tierLabel())}</span>. Every number on the page follows these. Tap a stat name with a dotted underline for what it means.`;
  paintRead();
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  se.querySelectorAll("button").forEach((b) => b.addEventListener("click", async () => { set("rs-season", b.dataset.s); await useSeason(b.dataset.s); route(); }));
  el.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { tier = b.dataset.t; set("rs-tier", tier); paintTiers(); route(); }));
  [md, lg].forEach((g) => g.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { if (b.dataset.m) { match = b.dataset.m; set("rs-match", match); } else { league = b.dataset.l; set("rs-league", league); } CTX = context(X, match, league); paintTiers(); route(); })));
}
let routeN = 0;
function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, "")), [k, a] = h.split("/");
  document.querySelectorAll("nav a").forEach((x) => x.removeAttribute("aria-current"));
  const cur = document.querySelector(`nav a[href="#/${k || ""}"]`); if (cur) cur.setAttribute("aria-current", "page");
  const go = { "": home, leaders, parks, park: parkPage, clubs, c: clubPage, p: playerPage, g: gamePage, hot, vs: () => comparePage(h.split("/")[1], h.split("/")[2]), classics, upsets, top: () => atTheTop(a), records, glossary, adv: advanced, q: (s) => answer(s) }[k || ""] || home;
  if (k !== "q") $("#q").value = "";
  $("#qx").style.display = $("#q").value ? "block" : "none";
  $("#ex").style.display = !k ? "" : "none";
  [".filters", "#readbar"].forEach((x) => { $(x).style.display = k === "top" ? "none" : ""; });   // 🔝 At the Top counts stars, not games: the switches don't apply
  view.innerHTML = '<p class="loading">Loading…</p>';
  const mine = ++routeN;
  Promise.resolve(go(a ?? h.slice(2))).then(addShareIcons).catch((e) => { view.innerHTML = `<div class="card">Something went wrong: ${esc(e.message)}</div>`; }).then(() => switchHint(k || "", h.split("/"), mine)).catch(() => {});
  scrollTo(0, 0);
}

// ---------- 🎚 nothing to show? say which switch hides it (Slip, Dec 23) ----------
// "If it ever shows up no games when there should be check if users have stuff toggled wrong and suggest a change."
// Counts the page's games under the switches; if there are none, tries other settings and offers the ones that have games.
const HINT_PAGES = ["", "leaders", "hot", "parks", "park", "clubs", "classics", "records", "adv", "q", "c", "p", "vs"];
const tierName = (t) => (TIERS.find((x) => x[0] === t) || TIERS[0])[1];
// how many games page k has under a set of switches { match, league, tier, sea }
async function gamesFor(k, a, w) {
  const dir = w.sea === sea ? SD : w.sea === "all" ? "all/" : w.sea + "/", yes = (f) => modeOK(+f, w.match, w.league);
  const man = async (id) => { const f = await J(dir + "players/" + (+id % 128) + ".json"), P = f && f.p[+id]; return P ? P.gl.filter((r) => yes(r[C.f]) && inTier(r[C.s], w.tier)) : []; };
  if (k === "p") return (await man(a[1])).length;
  if (k === "vs") { const n = await Promise.all([a[1], a[2]].filter((x) => +x).map(man)); return n.length ? Math.min(...n.map((x) => x.length)) : 1; }
  if (k === "c") {   // a club's own games; with a star tier picked, the ones its men played at that tier
    const f = await J(dir + "clubs/" + (+a[1] % 32) + ".json"), c = f && f.c[+a[1]]; if (!c) return 0;
    if (w.tier === "all") return c.g.filter((x) => yes(x[6])).length;
    const files = await Promise.all([...new Set(c.roster.map((id) => id % 128))].map((s) => J(dir + "players/" + s + ".json"))), g = new Set();
    for (const s of files) if (s) for (const id of c.roster) for (const r of (s.p[id] || { gl: [] }).gl) if (r[C.t] === +a[1] && yes(r[C.f]) && inTier(r[C.s], w.tier)) g.add(r[C.g]);
    return g.size;
  }
  const E = dir === SD ? X : await J(dir + "explore.json"); let n = 0;
  for (const [key, c] of Object.entries((E && E.team) || {})) { const [pk, s, , fl] = key.split("|").map(Number); if (yes(fl) && inTier(s, w.tier) && (k !== "park" || pk === +a[1])) n += c[0]; }
  return Math.ceil(n / 2);   // the table has one row a club, so two a game
}
async function switchHint(k, a, mine) {
  if (!HINT_PAGES.includes(k)) return;
  const now = { match, league, tier, sea }, here = () => mine === routeN;
  if (await gamesFor(k, a, now) || !here()) return;
  const open = { match: "all", league: "any", tier: "all" };
  const one = [{ match: "near" }, { match: "all" }, { tier: "all" }, { league: "any" }, { sea: "all" }], more = [{ match: "all", tier: "all" }, { match: "all", league: "any" }, open, { ...open, sea: "all" }];
  const picks = [];
  for (const set of [one, more]) { if (picks.length) break;
    for (const o of set) {
      if (Object.keys(o).every((x) => o[x] === now[x]) || (o.match === "near" && match === "all") || (o.sea === "all" && IDX.seasons.length < 2)) continue;
      const n = await gamesFor(k, a, { ...now, ...o }); if (n && !picks.some((p) => p.n === n && set === more)) picks.push({ o, n });
    } }
  if (!here() || !picks.length) return;   // truly no games anywhere: the page's own words stand
  const said = (o) => [o.match && o.match !== match ? MATCH.find((m) => m[0] === o.match)[1] : "", o.league && o.league !== league ? "All leagues" : "", o.tier && o.tier !== tier ? "All club stars" : "", o.sea && o.sea !== sea ? "All time" : ""].filter(Boolean).join(" + ");
  const who = k === "p" ? "this player" : k === "c" ? "this club" : k === "vs" ? "at least one of these players" : k === "park" ? "this park" : "";
  const why = match === "good" && league === "pl" ? "SmallBall never marks Pro League games as good matches, so <b>Good matches</b> and <b>Pro League</b> together always come up empty." : `The switches at the top are set to ${[esc(S.name), esc(modeLabel()), tier === "all" ? "" : esc(tierName(tier))].filter(Boolean).map((t) => `<b>${t}</b>`).join(" · ")}, and no games${who ? " for " + who : ""} fit all of that.`;
  const box = document.createElement("section"); box.className = "card swhint"; box.setAttribute("role", "status");
  box.innerHTML = `<h2>🎚 Your switches are hiding the games</h2><p>${why}</p><p class="swgo">Try one of these:</p><div class="swbtns">${picks.slice(0, 3).map((p, i) => `<button type="button" class="${i ? "sharebtn" : "sharebtn one-main"}" data-i="${i}">${esc(said(p.o))} <small>${n0(p.n)} game${p.n === 1 ? "" : "s"}</small></button>`).join("")}</div>`;
  box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => useSwitches(picks[+b.dataset.i].o)));
  // the empty tables go away; the title, the search and compare boxes and search answers stay
  const keep = ["q", "adv", "vs"].includes(k) || (k === "c" && await gamesFor(k, a, { ...now, tier: "all" }));
  if (!here()) return;
  if (!keep) { [...view.children].forEach((el) => { if (!el.classList.contains("hero") && !el.classList.contains("pbanner")) el.remove(); }); view.querySelectorAll(".hero .kpis, .hero .ptiles, .hero .clk, .hero #perseg").forEach((el) => el.remove()); }
  const hero = view.querySelector(":scope > .hero"); if (hero) hero.after(box); else view.prepend(box);
}
async function useSwitches(o) {
  match = o.match || match; league = o.league || league; tier = o.tier || tier;
  try { localStorage.setItem("rs-match", match); localStorage.setItem("rs-league", league); localStorage.setItem("rs-tier", tier); if (o.sea) localStorage.setItem("rs-season", o.sea); } catch (_) {}
  await useSeason(o.sea || sea); route();
}

// ---------- the cube (explore.json) ----------
// batting lines filtered by park / batter hand / pitcher hand / star
function batSum(f) {
  const z = { lines: 0, ab: 0, h: 0, b2: 0, b3: 0, hr: 0, bb: 0, k: 0, rbi: 0 };
  for (const [key, c] of Object.entries(X.bat)) {
    const [pk, L, oL, s, fl] = key.split("|").map(Number); if (!ok(fl)) continue;
    if ((f.pk != null && pk !== f.pk) || (f.L != null && L !== f.L) || (f.oL != null && oL !== f.oL) || (f.s != null && !f.s.includes(s)) || (f.s == null && !inTier(s, tier))) continue;
    ["lines", "ab", "h", "b2", "b3", "hr", "bb", "k", "rbi"].forEach((k, i) => { z[k] += c[i]; });
  }
  const pa = z.ab + z.bb;
  return Object.assign(z, { pa, avg: z.ab ? z.h / z.ab : null, obp: pa ? (z.h + z.bb) / pa : null, slg: z.ab ? (z.h + z.b2 + 2 * z.b3 + 3 * z.hr) / z.ab : null,
    hr100: z.ab ? 100 * z.hr / z.ab : null, kp: pa ? z.k / pa : null, bbp: pa ? z.bb / pa : null, ops: pa && z.ab ? (z.h + z.bb) / pa + (z.h + z.b2 + 2 * z.b3 + 3 * z.hr) / z.ab : null });
}
function teamSum(f) {
  const z = { g: 0, r: 0, w: 0, hr: 0, ra: 0, ip: 0, hg: 0, hw: 0 };
  for (const [key, c] of Object.entries(X.team)) {
    const [pk, s, home, fl] = key.split("|").map(Number); if (!ok(fl)) continue;
    if ((f.pk != null && pk !== f.pk) || (f.s != null && !f.s.includes(s)) || (f.s == null && !inTier(s, tier))) continue;
    z.g += c[0]; z.r += c[1]; z.w += c[2]; z.hr += c[3]; z.ra += c[4]; z.ip += c[5] || 0; if (home) { z.hg += c[0]; z.hw += c[2]; }
  }
  return Object.assign(z, { rpg: z.g ? z.r / z.g : null, both: z.g ? 2 * z.r / z.g : null, hrpg: z.g ? 2 * z.hr / z.g : null, homeW: z.hg ? z.hw / z.hg : null });
}
// park factor: runs (or HR) at this park vs what the same star tiers score everywhere
function parkFactor(pk, what) {
  const byS = {}, all = {};
  for (const [key, c] of Object.entries(X.team)) {
    const [p, s, , fl] = key.split("|").map(Number); if (!inTier(s, tier) || !ok(fl)) continue;
    const v = what === "hr" ? c[3] : c[1], a = all[s] = all[s] || { g: 0, v: 0 }; a.g += c[0]; a.v += v;
    if (p === pk) { const b = byS[s] = byS[s] || { g: 0, v: 0 }; b.g += c[0]; b.v += v; }
  }
  let act = 0, exp = 0, g = 0; for (const [s, b] of Object.entries(byS)) { act += b.v; exp += b.g * (all[s].v / all[s].g); g += b.g; }
  return exp > 0 && g >= 20 ? Math.round(100 * act / exp) : null;
}
const parkIds = () => [...new Set(Object.keys(X.team).filter((k) => ok(k.split("|")[3])).map((k) => +k.split("|")[0]))].filter((p) => !isNaN(p)).sort((a, b) => teamSum({ pk: b }).g - teamSum({ pk: a }).g);

// a game's flags (same rule as flagsOf in scripts/archive.mjs) and its tags
const gFlags = (g) => { let f = 0; const gm = g.gm !== false; if (gm) f |= 5; if (g.k === "pro") f |= 2; if (g.k === "exhibition") f |= 8; if (g.a.s10 && g.h.s10 && Math.abs(g.a.s10 - g.h.s10) <= 10) f |= 4; return f; };
const tags = (g) => { const f = gFlags(g); return [f & 1 ? "Good match" : f & 4 ? "Within 1★" : "Mismatch", f & 2 ? "Pro League" : f & 8 ? "Exhibition" : "BigLeague"]; };

// 🎨 The look (Slip, Dec 16: "presentation is hard to follow, just a long list … act like a professional spreadsheet
// designer … and like you've played SmallBall since 1999: sprites for the stat, pictures of the stadium").
// Sprites: SmallBall's own player poses (img/s/<pose>.png). Parks: SmallBall's park pictures (img/p/<id>.jpg).
const SPR = { opsPlus: "stance", woba: "stance", ops: "stance", obp: "loosen", avg: "swing", slg: "swing", iso: "swing", hr: "swing", h: "swing", rbi: "clap", b2: "sprint", b3: "slide", bb: "loosen",
  wadd: "high", raa: "swing", rsv: "windup", ra9Plus: "windup", fip: "windup", ra9: "stretch", whip: "stretch", k9: "windup", w: "cap", ka: "windup", ip: "breather", hr10: "swing", h10: "swing", rbi10: "clap", b2_10: "sprint", b3_10: "slide", bb10: "loosen" };
const sprite = (pose, alt, cls) => `<img class="spr${cls ? " " + cls : ""}" src="img/s/${pose}.png" alt="${esc(alt || "")}" loading="lazy" width="66" height="70">`;
// 🤚 SmallBall draws a lefty's windup and batting stance mirrored; fielding poses stay as they are
const lhPose = (L, pose) => !!L && /^(windup|stance|swing)$/.test(pose);
const POS_SPR = { P: "windup", C: "catcher", SS: "gun", "2B": "gun", LF: "flyball", CF: "flyball", RF: "flyball" };
const parkImg = (p) => (+p >= 2 && +p <= 13 ? `img/p/${+p}.jpg` : "");
// a park's personality, from its own numbers (labels only: what it does, not why)
function parkKind(pf, hf, lo, ro) {
  const k = hf >= 200 ? ["💥", "Homer haven", "hot"] : hf != null && hf <= 40 && pf >= 95 ? ["🏃", "Gap park: few homers, lots of running", "warm"] : pf >= 115 ? ["🔥", "Launch pad", "hot"] : pf != null && pf <= 80 ? ["🧱", "Pitcher's park", "cold"] : ["⚖️", "Plays fair", "even"];
  const side = lo != null && ro != null ? (lo - ro >= 0.1 ? "Lefties hit better here" : ro - lo >= 0.1 ? "Righties hit better here" : "") : "";
  return { icon: k[0], label: k[1], tone: k[2], side };
}
// 📊 Spreadsheet colors: every number column with a good/bad direction gets a soft green (good) to red (bad) tint,
// centred on 100 for the "+" stats and park factors, else on the column's middle value. Park columns (runs, homers)
// get warm (more) / cool (fewer) instead, since more runs isn't good or bad. Counting stats (HR, RBI, W) aren't
// coloured: they grow with games played, so a part-timer would look bad.
const DIR = { AVG: 1, OBP: 1, SLG: 1, OPS: 1, "OPS+": 1, ISO: 1, wOBA: 1, BABIP: 0, "HR/100": 1, "HR per PA": 1, "Lefty OPS": 1, "Righty OPS": 1,
  "RA/9": -1, "RA9+": 1, FIP: -1, WHIP: -1, "K/9": 1, "BB/9": -1, "K-BB%": 1, "W%": 1, "FLD%": 1, E: -1, "RS/G": 1, "RA/G": -1, Luck: 1, "Runs added": 1, "Runs saved": 1, "Wins added": 1,
  "Runs/G": "park", PF: "park", "HR PF": "park", "HR/G": "park", "Home W%": "park" };
const CENTER = { "OPS+": 100, "RA9+": 100, PF: 100, "HR PF": 100, Luck: 0, "Runs added": 0, "Runs saved": 0, "Wins added": 0, "Home W%": 50, "W%": 50 };
const numOf = (td) => { const t = (td.textContent || "").replace(/[,%+]/g, "").replace("−", "-").trim(); if (!t || t === "—") return null; const v = parseFloat(t); return isFinite(v) ? v : null; };
function paintHeat(root) {
  root.querySelectorAll("table").forEach((tb) => {
    if (tb.dataset.heat) return; tb.dataset.heat = 1;
    const heads = [...tb.querySelectorAll("thead th")]; if (!heads.length) return;
    const rows = [...tb.querySelectorAll("tbody tr")].filter((r) => !r.classList.contains("tot")); if (rows.length < 3) return;
    heads.forEach((h, ci) => {
      const lab = (h.textContent || "").trim(), d = DIR[lab] !== undefined ? DIR[lab] : DIR[glKey(h) || ""]; if (!d) return;
      const cells = rows.map((r) => r.children[ci]).filter(Boolean), vals = cells.map(numOf), ok = vals.filter((v) => v != null); if (ok.length < 3) return;
      const srt = [...ok].sort((a, b) => a - b), mid = CENTER[lab] ?? srt[Math.floor(srt.length / 2)], span = Math.max(...ok.map((v) => Math.abs(v - mid))) || 1;
      cells.forEach((td, i) => { const v = vals[i]; if (v == null) return; let z = (v - mid) / span; if (d === -1) z = -z;
        const a = Math.round(Math.min(1, Math.abs(z)) * 42); if (a < 5) return;
        const col = d === "park" ? (z > 0 ? "var(--hot)" : "var(--cool)") : z > 0 ? "var(--good)" : "var(--bad)";
        td.style.background = `color-mix(in srgb, ${col} ${a}%, transparent)`; td.classList.add("heat"); });
    });
  });
}
new MutationObserver(() => paintHeat(view)).observe(view, { childList: true, subtree: true });
// 📊 "How he stacks up": each stat against the average player under the same switches. The middle line is average;
// the bar grows right (green) when he's better, left (red) when worse. ±50% fills the bar.
function meters(rows) {
  return `<div class="meters">${rows.filter((r) => r[1] != null && r[2]).map(([lab, v, avg, dir, fmt]) => {
    const d = (v / avg - 1) * (dir < 0 ? -1 : 1), w = Math.min(50, Math.abs(d) * 100), good = d >= 0;
    return `<div class="mrow"><span class="ml"><b class="gl-k">${esc(lab)}</b></span><div class="mt"><i class="${good ? "up" : "dn"}" style="${good ? "left:50%" : "right:50%"};width:${w}%"></i><em></em></div><span class="mv"><b>${fmt(v)}</b><small>avg ${fmt(avg)}</small></span></div>`; }).join("")}</div>`;
}
// ↕ Every table sorts (Slip, Dec 16: "All tables should be sortable too"): tap a column header to sort by it (numbers high
// to low first, names A to Z), tap again to flip. Stat headers still show what the stat means as you sort. Total rows stay last.
function sortTable(th) {
  const tb = th.closest("table"), body = tb && tb.tBodies[0]; if (!body) return;
  const ci = [...th.parentElement.children].indexOf(th), rows = [...body.rows], fixed = rows.filter((r) => r.classList.contains("tot")), list = rows.filter((r) => !r.classList.contains("tot"));
  if (list.length < 2) return;
  if (!tb.dataset.orig) { list.forEach((r, i) => { r.dataset.o = i; }); tb.dataset.orig = 1; }
  const key = (r) => { const td = r.children[ci]; if (!td) return null; const v = numOf(td); return v != null ? v : (td.textContent || "").trim().toLowerCase(); };
  const isNum = list.some((r) => typeof key(r) === "number");
  const prev = th.dataset.dir, dir = prev ? (prev === "d" ? "a" : "d") : isNum ? "d" : "a";
  th.parentElement.querySelectorAll("th").forEach((h) => { delete h.dataset.dir; h.removeAttribute("aria-sort"); });
  th.dataset.dir = dir; th.setAttribute("aria-sort", dir === "d" ? "descending" : "ascending");
  list.sort((a, b) => { const x = key(a), y = key(b); if (x == null || x === "" || x === "—") return 1; if (y == null || y === "" || y === "—") return -1;
    const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)); return dir === "d" ? -c : c; });
  list.concat(fixed).forEach((r) => body.appendChild(r));
}
function markSortable(root) {
  root.querySelectorAll("table").forEach((tb) => { if (tb.dataset.sortable || !tb.tHead || !tb.tBodies[0] || tb.tBodies[0].rows.length < 2) return; tb.dataset.sortable = 1;
    tb.tHead.querySelectorAll("th").forEach((h) => { if (!(h.textContent || "").trim()) return; h.classList.add("sortable"); if (!h.classList.contains("gl")) { h.tabIndex = 0; h.setAttribute("role", "button"); } }); });
}
document.addEventListener("click", (e) => { const th = e.target.closest && e.target.closest("th.sortable"); if (th && !e.target.closest("a")) sortTable(th); }, true);
document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("th.sortable")) { e.preventDefault(); sortTable(e.target); } });
new MutationObserver(() => markSortable(view)).observe(view, { childList: true, subtree: true });
// 🏆 a leader board card: sprite + title, a big #1, then the chasing pack
function leaderCard(key, l, n, extra) {
  const rows = l[1].slice(0, n), top = rows[0]; if (!top) return "";
  const medal = ["🥇", "🥈", "🥉"];
  return `<div class="card lcard"><div class="lhead">${sprite(SPR[key] || "stance", "")}<div><h3>${esc(l[0])}</h3>${l[2] ? `<p class="sub">${esc(l[2])}</p>` : ""}</div></div>
  <div class="lone"><span class="medal">🥇</span><div><b>${pname(top[0], top[1], top[3])}</b><span class="who">${club(top[2])}${top[5] ? " · " + top[5] + " G" : ""}</span></div><strong>${fmtV(key, top[4])}</strong></div>
  <ol class="lrest">${rows.slice(1).map((r, i) => `<li><span class="rk">${medal[i + 1] || i + 2}</span><span class="nm">${pname(r[0], r[1], r[3])} <span class="who">${club(r[2])}</span></span><span class="v">${fmtV(key, r[4])}</span></li>`).join("")}</ol>${extra || ""}</div>`;
}
// 🏟 a park card: picture, personality, four numbers
function parkCard(p) {
  const t = teamSum({ pk: p }), l = batSum({ pk: p, L: 1 }), r = batSum({ pk: p, L: 0 }), pf = parkFactor(p, "r"), hf = parkFactor(p, "hr"), k = parkKind(pf, hf, l.ops, r.ops), img = parkImg(p);
  const few = t.g / 2 < 30;
  return `<a class="pcard ${k.tone}" href="#/park/${p}">${img ? `<div class="pimg" style="background-image:url(${img})"><span class="pkind">${k.icon} ${esc(k.label)}</span></div>` : ""}
  <div class="pbody"><h3>${esc(park(p))}</h3><p class="sub">${n0(t.g / 2)} games${few ? " · ⚠ small sample" : ""}${k.side ? " · " + esc(k.side) : ""}</p>
  <div class="pnums"><div><b>${n1(t.both)}</b><span>runs a game</span></div><div><b>${pf ?? "—"}</b><span>park factor</span></div><div><b>${n1(t.hrpg)}</b><span>homers a game</span></div><div><b>${pct(t.homeW)}</b><span>home wins</span></div></div>
  <div class="lr"><span>Lefties <b>${fmt3(l.ops)}</b></span><i style="--l:${l.ops && r.ops ? Math.round(l.ops / (l.ops + r.ops) * 100) : 50}%"></i><span><b>${fmt3(r.ops)}</b> Righties</span></div><p class="sub lrcap">OPS by batting side</p></div></a>`;
}

// ---------- home ----------
// 💬 What players say (Slip, Dec 16: add Mo's words as a testimonial). Newest first; the home page shows the first.
const QUOTES = [{ t: "Smallball Real Stats is the greatest thing ever invented!", by: "Mo" }];
async function home() {
  const T = teamSum({}), B = batSum({}), L = await J(LF());
  const NS = IDX.seasons[0], day = NS.days && NS.days[NS.days.length - 1], D = day ? await J(NS.n + "/days/" + day + ".json") : null;
  const latest = D ? D.games.filter((g) => ok(gFlags(g))).slice(-12).reverse() : [];
  const lt = (L && L.tiers && L.tiers[tier]) || {};
  view.innerHTML = `
  <section class="hero"><div><h1>${S.n === "all" ? "All time" : esc(S.name)}: ${n0(L ? L.games : S.games)} ${match === "good" ? "good matches" : match === "near" ? "good matches+ games" : "games"}${league === "pl" ? " in the Pro League" : ""}</h1><p class="sub">${tier === "all" ? "Every star tier" : tierLabel()} · updated ${IDX.updated_at ? new Date(IDX.updated_at).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET" : "soon"}${S.complete ? "" : " · still filling in the season's early games"}</p></div>
</section>
  ${QUOTES.length ? `<figure class="quote">${sprite("clap", "")}<div><blockquote>“${esc(QUOTES[0].t)}”</blockquote><figcaption>— ${esc(QUOTES[0].by)}</figcaption></div></figure>` : ""}
  <section class="tiles">${[["sprint", n1(T.both), "runs a game", "Runs/G"], ["swing", fmt3(B.avg), "league AVG", "AVG"], ["high", n1(T.hrpg), "homers a game", "HR/G"], ["clap", pct(T.homeW), "home clubs win", "Home W%"], ["cap", n0(S.players), "players", ""]].map(([sp, v, l], i) => `<div class="tile${i === 0 ? " hot" : ""}">${sprite(sp, "")}<div class="kpi"><b>${v}</b><span>${l}</span></div></div>`).join("")}</section>
  <h2 class="sect">🏆 Leaders</h2>
  <section class="grid">${["opsPlus", "hr", "ra9Plus", "w"].map((k) => lt[k] ? leaderCard(k, lt[k], 5, '<p class="sub"><a href="#/leaders">All leaders →</a></p>') : "").join("")}</section>
  <section class="card"><h2>Latest games</h2><p class="sub">${esc(day || "")} (Eastern)</p><div class="scroll"><table><thead><tr>${th("Game", 1)}<th class="l">Away</th><th>R</th><th class="l">Home</th><th>R</th><th>Inn</th><th class="l">Park</th></tr></thead><tbody>
  ${latest.map((g) => `<tr><td class="l"><a href="#/g/${g.id}">${g.id}</a></td><td class="l">${club(g.a.t)} <span class="who">${g.a.s ? g.a.s + "★" : ""}</span></td><td class="${g.a.r > g.h.r ? "hi" : ""}">${g.a.r}</td><td class="l">${club(g.h.t)}</td><td class="${g.h.r > g.a.r ? "hi" : ""}">${g.h.r}</td><td>${g.inn}</td><td class="l">${esc(park(g.pk))}</td></tr>`).join("")}
  </tbody></table></div></section>
  <h2 class="sect">🏟 Parks</h2>
  <section class="pgrid">${parkIds().slice(0, 6).map(parkCard).join("")}</section><p class="sub"><a href="#/parks">Every park →</a></p>`;
}
const fmtV = (key, v) => (["avg", "obp", "slg", "ops", "woba", "iso"].includes(key) ? fmt3(v) : ["ra9", "fip", "whip", "k9"].includes(key) ? fmt2(v) : /^(wadd|raa|rsv)$/.test(key) || /10$/.test(key) ? n1(v) : n0(v));
// 📏 Totals or per 10 games for the counting boards (Slip, Dec 16: players have different numbers of games)
const PER10 = { hr: "hr10", h: "h10", rbi: "rbi10", b2: "b2_10", b3: "b3_10", bb: "bb10" };
let per = (() => { try { return localStorage.getItem("rs-per") || "tot"; } catch (_) { return "tot"; } })();

// ---------- leaders ----------
async function leaders() {
  const L = await J(LF()); const lt = (L && L.tiers && L.tiers[tier]) || {};
  const has10 = !!lt.hr10, p10 = per === "p10" && has10;
  const groups = [["Hitting", ["wadd", "raa", "opsPlus", "woba", "ops", "avg", "obp", "slg", "iso"].concat(["hr", "h", "rbi", "b2", "b3", "bb"].map((k) => (p10 ? PER10[k] : k)))], ["Pitching", ["rsv", "ra9Plus", "fip", "ra9", "whip", "k9", "w", "ka", "ip"]]];
  view.innerHTML = `<section class="hero"><div><h1>Leaders</h1><p class="sub">${esc(S.name)} · ${modeLabel()} · ${tierLabel()} · stats at a tier count only the games played at that tier. Tap a stat name for what it means.</p></div>
  <div><span class="fl">Counting stats</span><div class="seg" id="perseg" role="group" aria-label="Totals or per 10 games"><button type="button" data-p="tot" aria-pressed="${!p10}">Totals</button><button type="button" data-p="p10" aria-pressed="${p10}"${has10 ? "" : " disabled title=\"Ready after the robot's next run\""}>Per 10 games</button></div><p class="sub" style="max-width:24em">${p10 ? "Home runs, hits, RBI, doubles, triples and walks per 10 games, for players with at least 150 PA." : "Totals: more games, bigger numbers. Per 10 games evens that out."}</p></div></section>
  ${groups.map(([gname, keys]) => `<h2 class="sect">${gname === "Hitting" ? "⚾" : "🎯"} ${gname}</h2><section class="grid">${keys.filter((k) => lt[k]).map((k) => leaderCard(k, lt[k], 10)).join("")}</section>`).join("")}`;
  $("#perseg").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { per = b.dataset.p; try { localStorage.setItem("rs-per", per); } catch (_) {} leaders().then(addShareIcons); }));
}

// ---------- parks ----------
function parkTable(limit) {
  const ids = parkIds().slice(0, limit || 99);
  if (!ids.length) return `<section class="card"><h2>Parks</h2><p class="sub">Park numbers show up once the robot has added up enough games for these switches.</p></section>`;
  return `<section class="card"><h2>Parks</h2><p class="sub">${tierLabel()} · PF 100 = neutral. Above 100 = more runs (or homers) than the same tiers score elsewhere.</p><div class="scroll"><table><thead><tr>${th("Park", 1)}<th>Games</th>${th("Runs/G")}${th("PF")}<th title="Park factor for home runs">HR PF</th><th>HR/G</th><th>Home W%</th><th title="Left-handed batters' OPS here">Lefty OPS</th><th title="Right-handed batters' OPS here">Righty OPS</th></tr></thead><tbody>
  ${ids.map((p) => { const t = teamSum({ pk: p }), l = batSum({ pk: p, L: 1 }), r = batSum({ pk: p, L: 0 }), pf = parkFactor(p, "r"), hf = parkFactor(p, "hr");
    return `<tr><td class="l"><a href="#/park/${p}">${esc(park(p))}</a></td><td>${n0(t.g / 2)}</td><td>${n1(t.both)}</td><td class="${pf >= 105 ? "hi" : ""}">${pf ?? "—"}</td><td class="${hf >= 110 ? "hi" : ""}">${hf ?? "—"}</td><td>${n1(t.hrpg)}</td><td>${pct(t.homeW)}</td><td>${fmt3(l.ops)}</td><td>${fmt3(r.ops)}</td></tr>`; }).join("")}
  </tbody></table></div>${limit ? '<p class="sub"><a href="#/parks">Every park →</a></p>' : ""}</section>`;
}
async function parks() { view.innerHTML = `<section class="hero"><div><h1>Parks</h1><p class="sub">How each SmallBall park plays · ${esc(modeLabel())} · ${tierLabel()}. Park factor 100 = a normal park; above 100 = more runs than the same star tiers score elsewhere.</p></div></section>
  <section class="pgrid">${parkIds().map(parkCard).join("")}</section>
  <details class="card"><summary><b>📊 Every park in one table</b></summary>${parkTable()}</details>`; }
async function parkPage(id) {
  const p = +id, T = teamSum({ pk: p });
  const rows = [["Everyone", {}], ["Left-handed batters", { L: 1 }], ["Right-handed batters", { L: 0 }], ["Lefty vs lefty pitcher", { L: 1, oL: 1 }], ["Lefty vs righty pitcher", { L: 1, oL: 0 }], ["Righty vs lefty pitcher", { L: 0, oL: 1 }], ["Righty vs righty pitcher", { L: 0, oL: 0 }]];
  const kk = parkKind(parkFactor(p, "r"), parkFactor(p, "hr"), batSum({ pk: p, L: 1 }).ops, batSum({ pk: p, L: 0 }).ops);
  view.innerHTML = `${parkImg(p) ? `<div class="pbanner" style="background-image:url(${parkImg(p)})"><span class="pkind">${kk.icon} ${esc(kk.label)}${kk.side ? " · " + esc(kk.side) : ""}</span></div>` : ""}<section class="hero"><div><h1>${esc(park(p))}</h1><p class="sub">${tierLabel()} · ${n0(T.g / 2)} games here · ${esc(modeLabel())}</p></div>
  <div class="kpis"><div class="kpi hot"><b>${parkFactor(p, "r") ?? "—"}</b><span>park factor, runs</span></div><div class="kpi"><b>${parkFactor(p, "hr") ?? "—"}</b><span>park factor, homers</span></div><div class="kpi"><b>${n1(T.both)}</b><span>runs a game</span></div><div class="kpi"><b>${pct(T.homeW)}</b><span>home clubs win</span></div></div></section>
  <section class="card"><h2>Who hits here</h2>${batTable(rows.map(([l, f]) => [l, batSum(Object.assign({ pk: p }, f))]))}</section>
  <section class="card"><h2>By star tier</h2><div class="scroll"><table><thead><tr><th class="l">Tier</th><th>Games</th><th>Runs/G</th><th>HR/G</th><th>Home W%</th></tr></thead><tbody>
  ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => { const t = teamSum({ pk: p, s: [s] }); return t.g ? `<tr><td class="l">${s}★</td><td>${n0(t.g / 2)}</td><td>${n1(t.both)}</td><td>${n1(t.hrpg)}</td><td>${pct(t.homeW)}</td></tr>` : ""; }).join("")}
  </tbody></table></div></section>`;
}
function batTable(rows) {
  return `<div class="scroll"><table><thead><tr><th class="l">Who</th><th>PA</th>${th("AVG")}${th("OBP")}${th("SLG")}${th("OPS")}<th title="Home runs per 100 at-bats">HR/100</th>${th("K%")}${th("BB%")}</tr></thead><tbody>
  ${rows.map(([l, z]) => `<tr><td class="l">${esc(l)}</td><td>${n0(z.pa)}</td><td>${fmt3(z.avg)}</td><td>${fmt3(z.obp)}</td><td>${fmt3(z.slg)}</td><td class="hi">${fmt3(z.ops)}</td><td>${n1(z.hr100)}</td><td>${pct(z.kp)}</td><td>${pct(z.bbp)}</td></tr>`).join("")}</tbody></table></div>`;
}

// ---------- clubs ----------
async function clubs() {
  const mk = match + "-" + league;
  let rows = Object.entries(CLUBS).map(([t, c]) => { const r = (c[4] || {})[mk] || [0, 0, 0, 0]; return { t: +t, n: c[0], s: c[2], s10: c[3], w: r[0], l: r[1], rs: r[2], ra: r[3] }; }).filter((c) => inTier(c.s, tier) && c.w + c.l > 0);
  rows.forEach((c) => { c.g = c.w + c.l; c.p = pythag(c.rs, c.ra, c.g); c.luck = c.p == null ? null : c.w - c.p * c.g; });
  rows.sort((a, b) => b.w - a.w || b.w / b.g - a.w / a.g);
  view.innerHTML = `<section class="hero"><div><h1>Clubs</h1><p class="sub">${modeLabel()} · ${tierLabel()} · star = the club's star rating now</p></div></section>
  <section class="card"><div class="scroll"><table><thead><tr><th class="l">Club</th><th>★</th><th>W</th><th>L</th><th>W%</th><th>RS/G</th><th>RA/G</th>${th("Pyth")}${th("Luck")}</tr></thead><tbody>
  ${rows.slice(0, 400).map((c) => `<tr><td class="l">${club(c.t)} <span class="who">${esc(c.n)}</span></td><td>${c.s10 ? (c.s10 / 10).toFixed(1) : c.s || "—"}</td><td>${c.w}</td><td>${c.l}</td><td>${fmt3(c.w / c.g)}</td><td>${n1(c.rs / c.g)}</td><td>${n1(c.ra / c.g)}</td><td>${c.p == null ? "—" : Math.round(c.p * c.g) + "-" + (c.g - Math.round(c.p * c.g))}</td><td class="${c.luck >= 3 ? "hi" : ""}">${c.luck == null ? "—" : (c.luck > 0 ? "+" : "") + c.luck.toFixed(1)}</td></tr>`).join("")}
  </tbody></table></div>${rows.length > 400 ? `<p class="sub">Showing the top 400 of ${rows.length}. Search for any club by its ID.</p>` : ""}</section>`;
}
async function clubPage(id) {
  const t = +id, sh = await J(SD + "clubs/" + (t % 32) + ".json"), c = sh && sh.c[t];
  if (!c) { view.innerHTML = `<div class="card"><h2>Club #${t}</h2><p class="sub">No games for this club in ${esc(S.name)} yet.</p></div>`; return; }
  const days = sh.days || [], cg = c.g.filter((x) => ok(x[6]));
  Object.assign(c, { w: cg.filter((x) => x[4] > x[5]).length, l: cg.filter((x) => x[4] <= x[5]).length, rs: cg.reduce((a, x) => a + x[4], 0), ra: cg.reduce((a, x) => a + x[5], 0) });
  const g = c.w + c.l, p = pythag(c.rs, c.ra, g || 1);
  const one = cg.filter((x) => Math.abs(x[4] - x[5]) === 1), oneW = one.filter((x) => x[4] > x[5]).length;
  const blow = cg.filter((x) => Math.abs(x[4] - x[5]) >= 10), blowW = blow.filter((x) => x[4] > x[5]).length;
  const hm = cg.filter((x) => x[3]), hmW = hm.filter((x) => x[4] > x[5]).length;
  // roster lines from the player files
  const shards = [...new Set(c.roster.map((pid) => pid % 128))];
  const files = await Promise.all(shards.map((k) => J(SD + "players/" + k + ".json")));
  const ros = [];
  for (const f of files) if (f) for (const pid of c.roster) { const P = f.p[pid]; if (P) ros.push({ id: pid, n: P.n, L: P.L, m: line(P.gl.filter((r) => r[C.t] === t && ok(r[C.f]) && inTier(r[C.s], tier)), CTX) }); }
  ros.sort((a, b) => b.m.pa - a.m.pa);
  const owner = (OWN[t] && OWN[t].o) || "", topT = await J("../seasons/ten-star.json");
  view.innerHTML = `<section class="hero"><div><p class="sub">${owner ? esc(owner) + " · " : ""}#${t}${c.s10 ? " · " + (c.s10 / 10).toFixed(1) + "★" : c.s ? " · " + c.s + "★" : ""}</p><h1>${esc(c.n)}</h1>${topT && topT.clubs && topT.clubs[t] ? `<p style="margin:10px 0 0"><a class="sharebtn" href="#/top/${t}">🔝 Star history and trend</a></p>` : ""}</div>
</section>
  <section class="tiles">${[["cap", c.w + "-" + c.l, esc(modeLabel()) + " record"], ["clap", p == null ? "—" : Math.round(p * g) + "-" + (g - Math.round(p * g)), "Pythagorean record"], ["sprint", n1(c.rs / g), "runs scored a game"], ["windup", n1(c.ra / g), "runs allowed a game"]].map(([sp, v, l], i) => `<div class="tile${i === 0 ? " hot" : ""}">${sprite(sp, "")}<div class="kpi"><b>${v}</b><span>${l}</span></div></div>`).join("")}</section>
  <section class="recs">${[["⚖️", "One-run games", oneW, one.length - oneW], ["💥", "Blowouts (10+)", blowW, blow.length - blowW], ["🏠", "Home", hmW, hm.length - hmW], ["🚌", "Away", c.w - hmW, c.l - (hm.length - hmW)]].map(([ic, l, w, lo]) => `<div class="rec ${w > lo ? "good" : w < lo ? "bad" : ""}"><span>${ic} ${l}</span><b>${w}-${lo}</b></div>`).join("")}</section>
  ${clubDeep(c, cg)}
  <section class="card"><h2>Hitters</h2><div class="scroll"><table><thead><tr><th class="l">Player</th><th>G</th><th>PA</th>${th("AVG")}${th("OBP")}${th("SLG")}${th("OPS+")}${th("Runs added")}<th>HR</th><th>RBI</th>${th("RF")}<th class="l">Pos</th></tr></thead><tbody>
  ${ros.filter((r) => r.m.pa).map((r) => `<tr><td class="l">${pname(r.id, r.n, r.L)}</td><td>${r.m.g}</td><td>${r.m.pa}</td><td>${fmt3(r.m.avg)}</td><td>${fmt3(r.m.obp)}</td><td>${fmt3(r.m.slg)}</td><td class="hi">${r.m.opsPlus ?? "—"}</td><td>${sgn(r.m.raa)}</td><td>${r.m.hr}</td><td>${r.m.rbi}</td><td>${n1(r.m.rf)}</td><td class="l">${esc(topPos(r.m))}</td></tr>`).join("")}
  </tbody></table></div></section>
  ${ros.some((r) => r.m.ip) ? `<section class="card"><h2>Pitchers</h2>${pitTable(ros.filter((r) => r.m.ip).map((r) => [pname(r.id, r.n, r.L), r.m]))}</section>` : ""}
  <section class="card"><h2>Games</h2><div class="scroll"><table><thead><tr><th class="l">Game</th><th class="l">Day</th><th class="l">Opponent</th><th></th><th>Score</th></tr></thead><tbody>
  ${cg.slice(-60).reverse().map((x) => `<tr><td class="l"><a href="#/g/${x[0]}">${x[0]}</a></td><td class="l">${esc(days[x[1]] || "")}</td><td class="l">${x[3] ? "vs" : "at"} ${club(x[2])}</td><td class="${x[4] > x[5] ? "hi" : ""}">${x[4] > x[5] ? "W" : "L"}</td><td>${x[4]}-${x[5]}</td></tr>`).join("")}
  </tbody></table></div>${cg.length > 60 ? `<p class="sub">Last 60 of ${cg.length} games.</p>` : ""}</section>`;
}
const topPos = (m) => Object.entries(m.gs || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([p]) => p).join(", ");
function pitTable(rows) {
  return `<div class="scroll"><table><thead><tr><th class="l">Pitcher</th><th>GS</th><th>W-L</th><th>IP</th>${th("RA/9")}${th("RA9+")}${th("FIP")}${th("WHIP")}${th("K/9")}${th("BB/9")}${th("K-BB%")}</tr></thead><tbody>
  ${rows.map(([l, m]) => `<tr><td class="l">${l}</td><td>${m.pg}</td><td>${m.pw}-${m.pl}</td><td>${n0(m.ip)}</td><td>${fmt2(m.ra9)}</td><td class="hi">${m.ra9Plus ?? "—"}</td><td>${fmt2(m.fip)}</td><td>${fmt2(m.whip)}</td><td>${fmt2(m.k9)}</td><td>${fmt2(m.bb9)}</td><td>${pct(m.kbb)}</td></tr>`).join("")}</tbody></table></div>`;
}

// ---------- player ----------
// 🃏 SmallBall.club Collector Card on every player page (Slip, Dec 21: "How do we use player cards we've created on Real
// Stats now?" → he picked the player page card). His card for this season from the page's own numbers (same switches):
// smoothed sprite on his most-played park, club stars, no numbers on the front (Benton, Dec 22: all design, like a real card), a Rookie mark in
// his first season on record. Name by the card rule (cards/card-names.mjs). 📸 makes a picture of it for Discord.
const CC_FRAME = (st) => st >= 8 ? ["#ffd34d", "#7a4a00", "#2b1d00"] : st >= 5 ? ["#9fd8ff", "#1d4e89", "#0a1f3d"] : ["#f0a46b", "#7a3410", "#2a1004"];
const CC_SMOOTH = new Map();
function ccSmooth(src) {   // Scale2x ×2 after shrinking the 4× sprite back to 1 px (the cards thread's pick, option C)
  if (CC_SMOOTH.has(src)) return CC_SMOOTH.get(src);
  const pr = new Promise((ok) => { const img = new Image(); img.onload = () => { try {
    const W = img.naturalWidth, H = img.naturalHeight, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    let a = new Uint32Array(x.getImageData(0, 0, W, H).data.buffer.slice(0)), w = W, h = H;
    for (const f of [4, 2]) { if (W % f || H % f) continue; let same = true;
      for (let j = 0; j < H && same; j++) for (let i = 0; i < W; i++) if (a[j * W + i] !== a[(j - j % f) * W + (i - i % f)]) { same = false; break; }
      if (same) { w = W / f; h = H / f; const d = new Uint32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) d[j * w + i] = a[j * f * W + i * f]; a = d; break; } }
    for (let k = 0; k < a.length; k++) { const al = a[k] >>> 24; if (al > 0 && al < 200 && (a[k] & 0xffffff) === 0) a[k] = 0; }
    for (let pass = 0; pass < 2; pass++) {
      const o = new Uint32Array(w * h * 4), at = (i, j) => a[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const P = at(i, j), A = at(i, j - 1), B = at(i + 1, j), L = at(i - 1, j), D = at(i, j + 1); let p1 = P, p2 = P, p3 = P, p4 = P;
        if (L === A && L !== D && A !== B) p1 = A; if (A === B && A !== L && B !== D) p2 = B; if (D === L && D !== B && L !== A) p3 = L; if (B === D && B !== A && D !== L) p4 = D;
        const k = j * 4 * w + i * 2; o[k] = p1; o[k + 1] = p2; o[k + w * 2] = p3; o[k + w * 2 + 1] = p4;
      }
      a = o; w *= 2; h *= 2;
    }
    const c2 = document.createElement("canvas"); c2.width = w; c2.height = h; c2.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(a.buffer), w, h), 0, 0);
    ok(c2.toDataURL("image/png"));
  } catch (_) { ok(src); } }; img.onerror = () => ok(src); img.src = src; });
  CC_SMOOTH.set(src, pr); return pr;
}
function ccData(P, pid, m, all, pose, rookie) {
  const pit = m.ip > 0 && (pose === "windup" || /^P(,|$)/.test(topPos(m) || "")), g = m.g || 1;
  const pk = {}; all.forEach((r) => { pk[r[C.pk]] = (pk[r[C.pk]] || 0) + 1; }); const park = +(Object.entries(pk).sort((a, b) => b[1] - a[1])[0] || [2])[0];
  const st = (CLUBS[P.t] && CLUBS[P.t][2]) || (all.length ? all[all.length - 1][C.s] || all[all.length - 1][C.os] : 0);
  return { pid, name: cardName(P.n || "#" + pid), raw: P.n || "", club: clubName(P.t) || "Club", t: P.t, pos: (topPos(m) || (pit ? "P" : "")).split(",")[0], pit, rookie, park, st, pose, lh: lhPose(P.L, pose),
    top: pit ? [[n0(m.ka), "K"], [m.pw + "-" + m.pl, "W-L"], [fmt2(m.ra9), "RA / 9"]] : [[n0(m.hr), "HR"], [n0(m.h), "Hits"], [n0(m.rbi), "RBI"]],
    line: pit ? [[g, "G"], [n0(m.ip), "IP"], [fmt2(m.whip), "WHIP"], [m.ra9Plus ?? "—", "RA9+"]] : [[g, "G"], [n0(m.ab), "AB"], [fmt3(m.avg), "AVG"], [fmt3(m.ops), "OPS"]],
    season: S.name, mode: modeLabel() };
}
function ccHtml(d) {
  const F = CC_FRAME(d.st);
  return `<div class="cc" style="--f1:${F[0]};--f2:${F[1]};--f3:${F[2]}"><div class="cc-in">
    <div class="cc-park at-${d.pose}" style="background-image:url(img/p/${d.park}.jpg)"></div><div class="cc-lights"></div><div class="cc-fade"></div><div class="cc-gnd"></div>
    <div class="cc-star">★${d.st || "?"}</div>${d.rookie ? '<div class="cc-rc" title="Rookie card: his first season on record">RC</div>' : ""}
    <img class="cc-spr${d.lh ? " mir" : ""}" src="img/s/${d.pose}.png" alt="" draggable="false">
    <div class="cc-low"><div class="cc-chips"><span class="cc-c1">${esc(d.pos || "—")}</span><span class="cc-c2">${d.pit ? "ARM" : "BAT"}</span>${d.rookie ? '<span class="cc-c3">ROOKIE</span>' : ""}</div>
      <div class="cc-nm">${esc(d.name)}</div><div class="cc-cl">${esc(d.club)} · #${d.t}</div>
      <div class="cc-foot">SmallBall.club Collector Cards · ${esc(d.season)} · No. ${d.pid}</div></div>
    <div class="cc-shine"></div></div></div>`;
}
const ccImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
async function ccCanvas(d) {   // the 📸 picture: same card, drawn at 2× for Discord
  const W = 600, H = 860, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"), F = CC_FRAME(d.st);
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
  const gr = x.createLinearGradient(0, 0, W, H); gr.addColorStop(0, F[0]); gr.addColorStop(0.45, F[1]); gr.addColorStop(0.55, F[1]); gr.addColorStop(1, F[0]);
  rr(0, 0, W, H, 28); x.fillStyle = gr; x.fill();
  x.save(); rr(16, 16, W - 32, H - 32, 20); x.clip(); x.fillStyle = "#120c2a"; x.fillRect(0, 0, W, H);
  const pk = await ccImg("img/p/" + d.park + ".jpg"); if (pk) { const s = Math.max((W - 32) / pk.width, (H - 32) / pk.height); x.drawImage(pk, 16 + (W - 32 - pk.width * s) / 2, 16 + (H - 32 - pk.height * s) * 0.6, pk.width * s, pk.height * s); }
  const fd = x.createLinearGradient(0, 0, 0, H); fd.addColorStop(0, "rgba(18,12,42,.05)"); fd.addColorStop(0.35, "rgba(18,12,42,0)"); fd.addColorStop(0.68, "rgba(18,12,42,.95)"); x.fillStyle = fd; x.fillRect(0, 0, W, H);
  const sp = await ccImg(await ccSmooth("img/s/" + d.pose + ".png")); if (sp) { const s = Math.min(360 / sp.width, 380 / sp.height); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 10; x.shadowOffsetY = 10; x.save(); if (d.lh) { x.translate(W, 0); x.scale(-1, 1); } x.drawImage(sp, (W - sp.width * s) / 2, 90, sp.width * s, sp.height * s); x.restore(); x.shadowColor = "transparent"; }
  x.textBaseline = "alphabetic"; x.font = "900 32px Archivo, sans-serif";
  const chip = (X, Y, t, bg, fg) => { x.font = "800 20px Barlow, sans-serif"; const w = x.measureText(t).width + 18; rr(X, Y, w, 32, 7); x.fillStyle = bg; x.fill(); x.fillStyle = fg; x.fillText(t, X + 9, Y + 23); return X + w + 8; };
  rr(36, 36, 92, 46, 23); x.fillStyle = "#ffe066"; x.fill(); x.fillStyle = "#2b1f5c"; x.font = "900 30px Archivo, sans-serif"; x.textAlign = "center"; x.fillText("★" + (d.st || "?"), 82, 70); x.textAlign = "left";
  if (d.rookie) { rr(W - 110, 36, 74, 46, 10); x.fillStyle = "#e63946"; x.fill(); x.fillStyle = "#fff"; x.font = "900 30px Archivo, sans-serif"; x.fillText("RC", W - 96, 70); }
  let cx = 40; cx = chip(cx, 640, d.pos || "—", "#a24fff", "#fff"); cx = chip(cx, 640, d.pit ? "ARM" : "BAT", "#4fc8ff", "#07051a"); if (d.rookie) chip(cx, 640, "ROOKIE", "#e63946", "#fff");
  let fs = 54; x.font = `900 ${fs}px Archivo, sans-serif`; const nm = d.name.toUpperCase(); while (x.measureText(nm).width > W - 80 && fs > 26) { fs -= 2; x.font = `900 ${fs}px Archivo, sans-serif`; }
  x.fillStyle = F[1]; x.fillText(nm, 40, 726); x.fillStyle = "#fff"; x.fillText(nm, 40, 720);
  x.font = "500 22px Barlow, sans-serif"; x.fillStyle = "#d8ceff"; x.fillText(d.club + " · #" + d.t, 40, 758);
  x.font = "500 15px Barlow, sans-serif"; x.fillStyle = "#b9aee6"; x.fillText("SmallBall.club Collector Cards · " + d.season + " · No. " + d.pid, 40, 800); x.fillText(d.mode, 40, 822);
  x.restore(); return cv;
}
async function playerPage(id) {
  const pid = +id, f = await J(SD + "players/" + (pid % 128) + ".json"), P = f && f.p[pid];
  if (!P) { view.innerHTML = `<div class="card"><h2>Player #${pid}</h2><p class="sub">No games for this player in ${esc(S.name)} yet.</p></div>`; return; }
  const days = f.days || [], all = P.gl.filter((r) => ok(r[C.f]) && inTier(r[C.s], tier)), m = line(all, CTX);
  const split = (label, fn) => { const rows = all.filter(fn); return rows.length ? [label, line(rows, CTX)] : null; };
  const sp = [split("Home", (r) => r[C.home]), split("Away", (r) => !r[C.home]), split("vs left-handed pitchers", (r) => r[C.oL]), split("vs right-handed pitchers", (r) => !r[C.oL])]
    .concat([...new Set(all.map((r) => r[C.pk]))].map((p) => split("At " + park(p), (r) => r[C.pk] === p)))
    .concat([...new Set(all.map((r) => r[C.os]))].sort((a, b) => a - b).map((s) => split("vs " + s + "★ clubs", (r) => r[C.os] === s)))
    .concat([...new Set(all.map((r) => r[C.pos]))].map((p) => split("Playing " + p, (r) => r[C.pos] === p)))
    .concat([1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => split("Batting " + s + (s === 1 ? "st" : s === 2 ? "nd" : s === 3 ? "rd" : "th"), (r) => r[C.spot] === s))).filter(Boolean);
  const big = m.ip > 0 && m.pa < m.pg * 3 + 10
    ? [[m.pw + "-" + m.pl, "W-L"], [fmt2(m.ra9), "RA/9"], [m.ra9Plus ?? "—", "RA9+"], [fmt2(m.fip), "FIP"], [n0(m.ka), "strikeouts"], [n0(m.ip), "innings"]]
    : [[fmt3(m.avg), "AVG"], [m.opsPlus ?? "—", "OPS+"], [fmt3(m.ops), "OPS"], [m.hr, "HR"], [m.rbi, "RBI"], [fmt3(m.woba), "wOBA"]];
  const pose = big.length && m.ip > 0 && m.pa < m.pg * 3 + 10 ? "windup" : POS_SPR[(topPos(m) || "").split(",")[0]] || "stance";
  view.innerHTML = `<section class="hero"><div class="phead"><div class="sprbox">${sprite(pose, "", lhPose(P.L, pose) ? "big mir" : "big")}</div><div><p class="sub">${club(P.t)} · ${esc(topPos(m))}${P.L ? (m.ip > 0 && pose === "windup" ? " · throws left" : " · bats left") : ""} · ${modeLabel()} · ${tierLabel()}</p><h1>${esc(P.n || "#" + pid)}${lefty(P.L)}</h1><p style="margin:10px 0 0">${shareBtn} <a class="sharebtn" href="#/vs/${pid}" style="text-decoration:none">⚖️ Compare him</a></p></div></div>
  <div class="ptiles">${big.map(([v, l], i) => { const n = parseFloat(String(v)); const z = (l === "OPS+" || l === "RA9+") && isFinite(n) ? (n - 100) / 60 : 0; return `<div class="ptile${z > 0.08 ? " good" : z < -0.08 ? " bad" : ""}"${z ? ` style="--a:${Math.round(Math.min(1, Math.abs(z)) * 45)}%"` : ""}><b>${v}</b><span>${l}</span></div>`; }).join("")}</div></section>
  <section class="card ccbox"><h2>🃏 His Collector Card</h2><div class="ccrow"><div id="ccslot"></div><div class="ccside"><p class="sub">His <b>SmallBall.club Collector Card</b> for ${esc(S.name)}. The front is all design, like a real card: his numbers are the ones on this page (${esc(modeLabel())}).{RC}</p><p class="ccbtns"><button type="button" class="sharebtn" id="ccshare">📸 Share his card</button> <a class="sharebtn" href="../cards/">🃏 See the card sets</a></p><p class="sub">Packs open at the Christmas Eve rip party.</p></div></div></section>
  ${(() => { const pit = big[0][1] === "W-L", A = batSum({}); return `<section class="grid duo"><div class="card"><h2>📊 How ${pit ? "he pitches" : "he hits"} vs the average player</h2><p class="sub">Same switches as the page (${esc(modeLabel())} · ${esc(tierLabel())}). Middle line = average; green = better, red = worse.</p>${pit
    ? meters([["RA9+", m.ra9Plus, 100, 1, (x) => String(Math.round(x))], ["RA/9", m.ra9, CTX.lgRA9, -1, fmt2], ["FIP", m.fip, CTX.lgRA9, -1, fmt2]])
    : meters([["OPS+", m.opsPlus, 100, 1, (x) => String(Math.round(x))], ["AVG", m.avg, A.avg, 1, fmt3], ["OBP", m.obp, A.obp, 1, fmt3], ["SLG", m.slg, A.slg, 1, fmt3], ["HR/100", m.ab ? 100 * m.hr / m.ab : null, A.hr100, 1, n1], ["K%", m.kp, A.kp, -1, pct], ["BB%", m.bbp, A.bbp, 1, pct]])}</div><div class="card" id="rankbox"></div></section>`; })()}
  <section class="card" id="formbox"></section>
  <div class="tabs" id="ptabs">${["Batting", "Advanced", "Splits", "Fielding", m.ip ? "Pitching" : "", "Game log"].filter(Boolean).map((t, i) => `<button type="button" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>
  <section class="card" id="pbody"></section>`;
  try {   // 🃏 the Collector Card
    let rookie = false; const si = IDX.seasons.findIndex((x) => x.n === S.n);
    if (S.n !== "all" && si >= 0 && IDX.seasons[si + 1]) { const pf = await J(IDX.seasons[si + 1].n + "/players/" + (pid % 128) + ".json"); rookie = !!pf && !(pf.p && pf.p[pid]); }
    const cd = ccData(P, pid, m, all, pose, rookie), slot = $("#ccslot");
    slot.innerHTML = ccHtml(cd); const im = slot.querySelector(".cc-spr"); ccSmooth(im.getAttribute("src")).then((u) => { if (im.isConnected) im.src = u; });
    view.querySelector(".ccside .sub").innerHTML = view.querySelector(".ccside .sub").innerHTML.replace("{RC}", rookie ? " <b>RC</b> = Rookie card: his first season on record." : "");
    $("#ccshare").addEventListener("click", async () => shareCard({ canvas: await ccCanvas(cd), title: cd.name + "'s Collector Card", file: "smallball-card-" + pid }));
  } catch (e) { const b = view.querySelector(".ccbox"); if (b) b.remove(); }
  rankBox($("#rankbox"), m); formBox($("#formbox"), all, m, days);
  const body = $("#pbody");
  const tabs = {
    Batting: () => `<div class="scroll"><table><thead><tr><th class="l">${esc(S.name)}</th><th>G</th><th>PA</th><th>AB</th><th>H</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>BB</th><th>K</th>${th("AVG")}${th("OBP")}${th("SLG")}${th("OPS")}</tr></thead><tbody><tr><td class="l">${tierLabel()}</td><td>${m.g}</td><td>${m.pa}</td><td>${m.ab}</td><td>${m.h}</td><td>${m.b2}</td><td>${m.b3}</td><td>${m.hr}</td><td>${m.rbi}</td><td>${m.bb}</td><td>${m.k}</td><td>${fmt3(m.avg)}</td><td>${fmt3(m.obp)}</td><td>${fmt3(m.slg)}</td><td class="hi">${fmt3(m.ops)}</td></tr></tbody></table></div><p class="sub">Pick <b>All time</b> at the top for career numbers (Season 485 on), or a season for just that season.</p>`,
    Advanced: () => `<div class="scroll"><table><thead><tr><th class="l">Stat</th><th>Value</th><th class="l">What it means</th></tr></thead><tbody>${[["Wins added", sgn(m.wadd)], ["Runs added", sgn(m.raa)]].concat(m.ip ? [["Runs saved", sgn(m.rsv)]] : []).concat([["OPS+", m.opsPlus ?? "—"], ["wOBA", fmt3(m.woba)], ["ISO", fmt3(m.iso)], ["BABIP", fmt3(m.babip)], ["K%", pct(m.kp)], ["BB%", pct(m.bbp)], ["HR per PA", pct(m.hrp)], ["Extra-base hits per hit", pct(m.xbh)]]).map(([k, v]) => `<tr><td class="l"><b>${k}</b></td><td class="hi">${v}</td><td class="l" style="white-space:normal">${esc(GLOSS[k] || "")}</td></tr>`).join("")}</tbody></table></div>`,
    Splits: () => `<div class="scroll"><table><thead><tr><th class="l">Split</th><th>G</th><th>PA</th>${th("AVG")}${th("OBP")}${th("SLG")}${th("OPS")}${th("OPS+")}<th>HR</th><th>RBI</th>${th("K%")}</tr></thead><tbody>${sp.map(([l, z]) => `<tr><td class="l">${esc(l)}</td><td>${z.g}</td><td>${z.pa}</td><td>${fmt3(z.avg)}</td><td>${fmt3(z.obp)}</td><td>${fmt3(z.slg)}</td><td>${fmt3(z.ops)}</td><td class="hi">${z.opsPlus ?? "—"}</td><td>${z.hr}</td><td>${z.rbi}</td><td>${pct(z.kp)}</td></tr>`).join("")}</tbody></table></div>`,
    Fielding: () => { const ps = [...new Set(all.map((r) => r[C.pos]))]; return `<div class="scroll"><table><thead><tr><th class="l">Position</th><th>G</th><th>PO</th><th>A</th><th>E</th><th>DP</th>${th("FLD%")}${th("RF")}<th title="Plays a game (putouts + assists) by the average man at this position under the same switches">RF avg</th></tr></thead><tbody>${ps.map((p) => { const z = line(all.filter((r) => r[C.pos] === p)), fa = fldSum({ pos: p }); return `<tr><td class="l">${esc(p)}</td><td>${z.g}</td><td>${z.po}</td><td>${z.a}</td><td>${z.e}</td><td>${z.dp}</td><td>${fmt3(z.fpct)}</td><td class="hi">${n1(z.rf)}</td><td>${fa.g ? n1(fa.popg + fa.apg) : "—"}</td></tr>`; }).join("")}</tbody></table></div><p class="sub">RF avg = plays a game by the average man at that position under the same switches.</p>`; },
    Pitching: () => pitTable([[esc(tierLabel()), m]].concat([...new Set(all.filter((r) => r[C.ip]).map((r) => r[C.pk]))].map((p) => ["At " + esc(park(p)), line(all.filter((r) => r[C.pk] === p && r[C.ip]), CTX)]))),
    "Game log": () => `<div class="scroll"><table><thead><tr><th class="l">Game</th><th class="l">Day</th><th class="l">Opponent</th><th></th><th class="l">Pos</th><th>Spot</th><th>AB</th><th>H</th><th>HR</th><th>RBI</th><th>BB</th><th>K</th>${m.ip ? "<th>IP</th><th>R</th><th>K (P)</th>" : ""}</tr></thead><tbody>${all.slice(-80).reverse().map((r) => `<tr><td class="l"><a href="#/g/${r[C.g]}">${r[C.g]}</a></td><td class="l">${esc(days[r[C.d]] || "")}</td><td class="l">${r[C.home] ? "vs" : "at"} ${club(r[C.o])}</td><td class="${r[C.w] ? "hi" : ""}">${r[C.w] ? "W" : "L"}</td><td class="l">${esc(r[C.pos])}</td><td>${r[C.spot]}</td><td>${r[C.ab]}</td><td>${r[C.h]}</td><td>${r[C.hr]}</td><td>${r[C.rbi]}</td><td>${r[C.bb]}</td><td>${r[C.k]}</td>${m.ip ? `<td>${r[C.ip] || ""}</td><td>${r[C.ip] ? r[C.ra] : ""}</td><td>${r[C.ip] ? r[C.ka] : ""}</td>` : ""}</tr>`).join("")}</tbody></table></div>${all.length > 80 ? `<p class="sub">Last 80 of ${all.length} games.</p>` : ""}`,
  };
  const show = (name) => { body.innerHTML = tabs[name](); $("#ptabs").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === name)); };
  $("#ptabs").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => show(b.textContent)));
  show(big[0][1] === "W-L" ? "Pitching" : "Batting");
  $("#sharebtn").addEventListener("click", () => shareCard({ kicker: ctxLine(), title: (P.n || "#" + pid) + (P.L ? " (L)" : ""), sub: clubLabel(P.t) + (topPos(m) ? " · " + topPos(m) : ""), stats: big.slice(0, 5),
    n: m.ip > 0 && m.pa < m.pg * 3 + 10 ? `${m.pg} games pitched, ${n0(m.ip)} innings` : `${m.g} games, ${n0(m.pa)} plate appearances`, lines: [m.ip > 0 && m.pa < m.pg * 3 + 10 ? `${m.pg} games pitched · ${n0(m.ip)} IP · ${n0(m.ka)} K · WHIP ${fmt2(m.whip)}` : `${m.g} games · ${m.h} hits · ${m.b2} 2B · ${m.b3} 3B · ${m.bb} BB · ${fmt3(m.obp)} OBP / ${fmt3(m.slg)} SLG`, "OPS+ and RA9+: 100 = average for his own star tier and park"], file: "real-stats-" + pid }));
}

// ---------- 🔎 the deeper look (Slip, Dec 21: "deeper real stats") ----------
// Rankings, form, win chance, stars of the game, club situations, the 🔥 Hot page and ⚖️ Compare. Rules and formulas: deep.mjs + stats.mjs.
const sgn = (v) => (v == null || !isFinite(v) ? "—" : (v > 0.049 ? "+" : "") + (Math.abs(v) < 0.05 ? "0.0" : v.toFixed(1)));
const isPit = (m) => m.ip > 0 && m.pa < m.pg * 3 + 10;
const nthW = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
const MF = () => match + "-" + league + ".json";
const FMT = { opsPlus: n0, ra9Plus: n0, avg: fmt3, obp: fmt3, slg: fmt3, iso: fmt3, hrp: pct, bbp: pct, kp: pct, ra9: fmt2, fip: fmt2, whip: fmt2, k9: fmt2, bb9: fmt2 };
// 📈 one line over time, with a dashed "average" line, a crosshair and a bubble (hover, tap or arrow keys). pts: [{ y, tip }]
function lineChart(box, o) {
  let last = 0;
  const draw = () => {
    const W = Math.round(box.clientWidth); if (!W || W === last) return; last = W;
    const H = 220, L = 46, R = 14, T = 14, B = 30, n = o.pts.length, x = (i) => L + (W - L - R) * (n > 1 ? i / (n - 1) : 0.5), y = (v) => T + (H - T - B) * (1 - (Math.max(o.min, Math.min(o.max, v)) - o.min) / (o.max - o.min));
    const marks = o.marks || [];
    box.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" tabindex="0" aria-label="${esc(o.label)}">
    ${o.ticks.map((t) => `<line class="gr" x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${esc(o.fmt(t))}</text>`).join("")}
    <line class="ref" x1="${L}" x2="${W - R}" y1="${y(o.ref)}" y2="${y(o.ref)}"/>
    ${(o.xt || []).filter((t, i, a) => W > 520 || a.length < 7 || i % 2 === 0).map(([i, t]) => `<text x="${x(i)}" y="${H - 8}" text-anchor="${i === 0 ? "start" : i === n - 1 ? "end" : "middle"}">${esc(t)}</text>`).join("")}
    <path class="ln" d="${o.pts.map((p, i) => p.y == null ? "" : (i && o.pts[i - 1].y != null ? "L" : "M") + x(i).toFixed(1) + " " + y(p.y).toFixed(1)).join("")}"/>
    ${marks.map((i) => `<circle class="mk" cx="${x(i)}" cy="${y(o.pts[i].y)}" r="6"/>`).join("")}
    <g class="cur" visibility="hidden"><line x1="0" x2="0" y1="${T}" y2="${H - B}"/><circle r="5"/></g></svg><div class="lctip" hidden></div>`;
    const sv = box.querySelector("svg"), cur = box.querySelector(".cur"), tip = box.querySelector(".lctip"); let at = -1;
    const show = (i) => { at = Math.max(0, Math.min(n - 1, i)); const p = o.pts[at]; cur.setAttribute("visibility", "visible"); cur.querySelector("line").setAttribute("transform", `translate(${x(at)} 0)`); cur.querySelector("circle").setAttribute("cx", x(at)); cur.querySelector("circle").setAttribute("cy", y(p.y ?? o.min));
      tip.hidden = false; tip.innerHTML = p.tip; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(at) - tip.offsetWidth / 2)) + "px"; const up = y(p.y ?? o.min) - tip.offsetHeight - 14; tip.style.top = (up > 0 ? up : y(p.y ?? o.min) + 14) + "px"; };
    const hide = () => { cur.setAttribute("visibility", "hidden"); tip.hidden = true; };
    const near = (e) => show(Math.round((e.clientX - sv.getBoundingClientRect().left - L) / Math.max(1, W - L - R) * (n - 1)));
    sv.addEventListener("pointermove", near); sv.addEventListener("pointerdown", near); sv.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hide(); }); sv.addEventListener("blur", hide);
    sv.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at < 0 ? (d > 0 ? 0 : n - 1) : at + d); } });
  };
  box.classList.add("lchart"); draw(); if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!box.isConnected) ro.disconnect(); else draw(); }); ro.observe(box); }
}
// 🏅 Where he ranks: beats N of every 100 men who've played enough, under the same switches
async function ranksFor() { const R = await J(SD + "ranks/" + MF()); return R && R.tiers && R.tiers[tier]; }
function rankRows(T, m, pit) {
  const src = T && (pit ? T.pit : T.bat); if (!src || !src.n) return [];
  return (pit ? RANK_PIT : RANK_BAT).map(([k, l, d]) => ({ k, l, d, v: m[k], r: rankOf(src.q[k], m[k], d) })).filter((r) => r.r != null);
}
async function rankBox(el, m) {
  const pit = isPit(m), T = await ranksFor(), src = T && (pit ? T.pit : T.bat); if (!el.isConnected) return;
  const enough = pit ? m.ip >= RANK_IP : m.pa >= RANK_PA, noun = pit ? "pitchers" : "hitters";
  if (!src || src.n < 20) { el.remove(); return; }
  if (!enough) { el.innerHTML = `<h2>🏅 Where he ranks</h2><p class="sub">Rankings start at ${pit ? RANK_IP + " innings" : RANK_PA + " plate appearances"}. He has ${pit ? n0(m.ip) : n0(m.pa)} under these switches.</p>`; return; }
  el.innerHTML = `<h2>🏅 Where he ranks</h2><p class="sub">Against ${n0(src.n)} ${noun} with ${pit ? RANK_IP + "+ innings" : RANK_PA + "+ plate appearances"} (${esc(modeLabel())} · ${esc(tierLabel())}). 90 = better than 90 of every 100. Longer bar is always better.</p>
  <div class="ranks">${rankRows(T, m, pit).map((r) => `<div class="rrow"><span><b class="gl-k">${esc(r.l)}</b></span><div class="rtk"><i style="width:${r.r}%"></i></div><strong>${r.r}</strong><small>${FMT[r.k](r.v)}</small></div>`).join("")}</div>`;
}
// 🔥 His form: wins and runs added, streaks, best game, and how he's gone 10 games (5 starts) at a time
function formBox(el, all, m, days) {
  if (!all.length) { el.remove(); return; }
  const pit = isPit(m), st = pit ? all.filter((r) => r[C.ip] > 0) : all.filter((r) => r[C.ab] + r[C.bb] > 0), win = pit ? HOT_ST : HOT_G;
  const h = streak(all, hitGame), k = streak(all, hrGame), dz = (r) => esc(days[r[C.d]] || "");
  const best = st.map((r) => [line([r], CTX), r]).sort((a, b) => (pit ? b[0].rsv - a[0].rsv : b[0].raa - a[0].raa))[0];
  const cards = [["🏆", "Wins added", sgn(m.wadd), m.wadd]].concat(pit ? [["🛡", "Runs saved", sgn(m.rsv), m.rsv]] : [["➕", "Runs added", sgn(m.raa), m.raa]]);
  const lastN = st.length >= win ? line(st.slice(-win), CTX) : null;
  if (lastN) cards.push(["🔥", `Last ${win} ${pit ? "starts" : "games"}, ${pit ? "RA9+" : "OPS+"}`, pit ? lastN.ra9Plus ?? "—" : lastN.opsPlus ?? "—", (pit ? lastN.ra9Plus : lastN.opsPlus) - 100]);
  const facts = [];
  if (!pit && h.best >= 2) facts.push(`<b>Hitting streak:</b> ${h.now ? h.now + (h.now === 1 ? " game" : " games") + " now" : "none now"} · longest ${h.best} (${dz(h.from)} to ${dz(h.to)})`);
  if (!pit && k.best >= 2) facts.push(`<b>Homer streak:</b> longest ${k.best} games in a row${k.now >= 2 ? ", " + k.now + " now" : ""}`);
  if (best) { const r = best[1]; facts.push(`<b>Best game:</b> ${pit ? `${n0(r[C.ip])} innings, ${r[C.ra]} runs, ${r[C.ka]} strikeouts` : `${r[C.h]}-for-${r[C.ab]}${r[C.hr] ? ", " + r[C.hr] + " HR" : ""}${r[C.rbi] ? ", " + r[C.rbi] + " RBI" : ""}`} ${r[C.home] ? "vs" : "at"} ${club(r[C.o])} · <a href="#/g/${r[C.g]}">box score</a>`); }
  el.innerHTML = `<h2>🔥 His form</h2><p class="sub">${esc(modeLabel())} · ${n0(all.length)} games. Wins and runs added: 0 = an average player at his star tier and parks.</p>
  <div class="recs" style="margin-top:12px">${cards.map(([ic, l, v, d]) => `<div class="rec ${d > 0.05 ? "good" : d < -0.05 ? "bad" : ""}"><span>${ic} ${GLOSS[l] ? `<b class="gl-k gl-s">${esc(l)}</b>` : esc(l)}</span><b>${v}</b></div>`).join("")}</div>
  ${facts.map((f) => `<p class="sub fact">${f}</p>`).join("")}${st.length >= win + 5 ? `<h3 style="margin-top:16px">${pit ? `RA9+ over his last ${win} starts, as the season went` : `OPS+ over his last ${win} games, as the season went`}</h3><p class="sub">Dashed line = 100, average. Tap or hover for the games.</p><div id="formline"></div>` : ""}`;
  if (st.length >= win + 5) {
    const pts = []; for (let i = win; i <= st.length; i++) { const z = line(st.slice(i - win, i), CTX), v = pit ? z.ra9Plus ?? 300 : z.opsPlus; if (v == null) continue; const r = st[i - 1]; pts.push({ y: v, d: r[C.d], tip: `<b>${pit && v >= 300 ? "300+" : v}</b> ${pit ? "RA9+" : "OPS+"}<br>${pit ? `${z.pw}-${z.pl}, ${n1(z.ra9)} runs per 9` : `${z.h}-for-${z.ab}, ${z.hr} HR`}<br><small>${pit ? "starts" : "games"} ${i - win + 1}–${i} · ${esc(days[r[C.d]] || "")}</small>` }); }
    if (pts.length < 2) return;
    const mx = Math.min(300, Math.max(160, Math.ceil(Math.max(...pts.map((p) => p.y)) / 50) * 50)), n = pts.length, step = Math.max(1, Math.ceil(n / 6)), sd = (d) => { const t = (days[d] || "").split("-"); return t.length === 3 ? +t[1] + "/" + +t[2] : ""; };
    const xt = []; for (let i = 0; i < n; i += step) if (i === 0 || n - 1 - i >= step * 0.7) xt.push([i, sd(pts[i].d)]); xt.push([n - 1, sd(pts[n - 1].d)]);
    lineChart($("#formline"), { pts, min: 0, max: mx, ref: 100, ticks: [0, 100, 200, 300].filter((t) => t <= mx), fmt: String, xt: xt.filter((t, i, a) => !i || t[1] !== a[i - 1][1]), label: `${pit ? "RA9+" : "OPS+"} over time, from ${pts[0].y} to ${pts[n - 1].y}; 100 is average` });
  }
}
// 📈 Win chance through a game, and its turning point
function winBox(el, g, W) {
  const w = el && winChance(g, W); if (!w || w.length < 5) return;
  const hw = g.h.r > g.a.r, nmH = clubName(g.h.t) || g.h.n, nmA = clubName(g.a.t) || g.a.n, tp = turningPoint(w, hw), half = (p) => (p.bot ? "bottom" : "top") + " of the " + nthW(p.inn), pc = (p) => (p >= 0.99 && p < 1 ? "over 99%" : p <= 0.01 && p > 0 ? "under 1%" : Math.round(100 * p) + "%"), won = (p) => pc(hw ? p : 1 - p);
  const low = Math.min(...w.slice(0, -1).map((p) => (hw ? p.p : 1 - p.p)));
  const run = { h: 0, a: 0 }, pts = w.map((p, i) => { if (i) run[p.bot ? "h" : "a"] += p.r; return { y: 100 * p.p, s: run.a + "-" + run.h, tip: `<b>${pc(p.p)}</b> home<br>${i ? `after the ${half(p)}${i === w.length - 1 ? " (final)" : ""}` : "before the game"}<br><small>away ${run.a}, home ${run.h}</small>` }; });
  const xt = w.map((p, i) => [i, p.bot ? String(p.inn) : ""]).filter((t) => t[1]); while (xt.length > 14) xt.splice(0, xt.length, ...xt.filter((_, i) => i % 2 === 1));
  el.hidden = false;
  el.innerHTML = `<h2>📈 <span class="gl-k">Win chance</span></h2><p class="sub"><b>${esc(nmH)}</b> (home) win chance after each half-inning, from ${n0(W.g[Object.keys(W.g).find((k) => k === (g.pk === 13 ? "c" : ((g.a.s || 0) + (g.h.s || 0)) / 2 >= 7.5 ? "8" : ((g.a.s || 0) + (g.h.s || 0)) / 2 >= 4.5 ? "5" : "1"))].n)} real games ${g.pk === 13 ? "at Centennial Field" : "at this star tier"}. Up = home club, down = ${esc(nmA)}.</p>
  ${tp ? `<p class="fact"><b>🔀 Turning point:</b> ${half(w[tp.i])}, ${w[tp.i].r} run${w[tp.i].r === 1 ? "" : "s"}. ${esc(hw ? nmH : nmA)} went from ${won(w[tp.i - 1].p)} to ${won(w[tp.i].p)}.</p>` : ""}${low < 0.25 ? `<p class="fact"><b>😅 Lowest point:</b> the winners were down to ${pc(low)}.</p>` : ""}
  <div id="wpline"></div><details class="sub"><summary>Show the numbers</summary><div class="scroll"><table><thead><tr><th class="l">After</th><th>Away</th><th>Home</th><th>Home win chance</th></tr></thead><tbody>${w.map((p, i) => `<tr><td class="l">${i ? half(p) : "before the game"}</td><td>${pts[i].s.split("-")[0]}</td><td>${pts[i].s.split("-")[1]}</td><td class="hi">${pc(p.p)}</td></tr>`).join("")}</tbody></table></div></details>`;
  lineChart($("#wpline"), { pts, min: 0, max: 100, ref: 50, ticks: [0, 25, 50, 75, 100], fmt: (t) => t + "%", xt, marks: tp ? [tp.i] : [], label: `Home win chance by inning, ending with the ${hw ? "home" : "away"} club winning` });
}
// ⭐ Stars of the game: runs added at the plate plus runs saved on the mound, against the average man at that park and tier
function gameStars(g) {
  const f = gFlags(g), out = [];
  for (const [me, op, home] of [[g.a, g.h, 0], [g.h, g.a, 1]]) { const oP = op.b.find((x) => x[2] === "P" || x[16] > 0), t = (i) => op.b.reduce((s, x) => s + x[i], 0);
    me.b.forEach((x, i) => { const r = [g.id, 0, me.t, op.t, home, x[2], i + 1, oP ? oP[3] : 0, g.pk, op.s, me.s, f, me.r > op.r ? 1 : 0].concat(x.slice(4, 17)); if (x[16] > 0) r.push(t(5), op.r, t(9), t(10), t(8)); const z = line([r], CTX); out.push({ x, me, op, z, v: (z.raa || 0) + (z.rsv || 0) }); }); }
  const top = out.sort((a, b) => b.v - a.v).slice(0, 3); if (!top.length || top[0].v <= 0) return "";
  return `<h2 class="sect">⭐ Stars of the game</h2><section class="stars3">${top.map((s, i) => { const x = s.x, pit = x[16] > 0 && s.z.rsv > (s.z.raa || 0);
    return `<div class="card star3">${sprite(pit ? "windup" : x[8] ? "swing" : POS_SPR[x[2]] || "stance", "")}<div><span class="who">${["🥇", "🥈", "🥉"][i]} ${esc(x[2])} · ${club(s.me.t)}</span><b>${pname(x[0], x[1], x[3])}</b><span>${pit ? `${x[16]} innings, ${s.op.r} runs, ${s.op.b.reduce((t, y) => t + y[10], 0)} K` : `${x[5]}-for-${x[4]}${x[8] ? ", " + x[8] + " HR" : ""}${x[11] ? ", " + x[11] + " RBI" : ""}${x[9] ? ", " + x[9] + " BB" : ""}`}</span></div><strong title="Runs added and saved, against the average man at this park and star tier">${sgn(s.v)}<small>runs</small></strong></div>`; }).join("")}</section>`;
}
// 🧭 a club's situations: streaks, after 6 innings, runs by inning, opponents it keeps meeting, parks and opponent stars
function clubDeep(c, cg) {
  if (!cg.length) return "";
  const W = (x) => x[4] > x[5], s = streak(cg, W), l = streak(cg, (x) => !W(x)), l10 = cg.slice(-10), li = Object.entries(c.li || {}).filter(([f]) => ok(f)).map(([, v]) => v);
  const rec = (a) => a.filter(W).length + "-" + a.filter((x) => !W(x)).length, tone = (a) => { const w = a.filter(W).length; return w * 2 > a.length ? "good" : w * 2 < a.length ? "bad" : ""; };
  const boxes = [["🔥", "Last " + l10.length, rec(l10), tone(l10)], [s.now ? "📈" : "📉", "Streak now", s.now ? s.now + (s.now === 1 ? " win" : " wins") : l.now + (l.now === 1 ? " loss" : " losses"), s.now > 1 ? "good" : l.now > 1 ? "bad" : ""], ["🏆", "Longest win streak", s.best, ""]];
  let inn = "";
  if (li.length) {
    const A = Array(10).fill(0), B = Array(10).fill(0); let n = 0; const q = [0, 0, 0, 0, 0, 0]; li.forEach((v) => { v[0].forEach((x, i) => { A[i] += x; }); v[1].forEach((x, i) => { B[i] += x; }); n += v[2]; q.forEach((_, i) => { q[i] += v[3 + i]; }); });
    [["🟢", "Ahead after 6", 0], ["⚪", "Tied after 6", 2], ["🔴", "Behind after 6", 4]].forEach(([ic, lab, i]) => { if (q[i] + q[i + 1]) boxes.push([ic, lab, q[i] + "-" + q[i + 1], q[i] > q[i + 1] ? "good" : q[i] < q[i + 1] ? "bad" : ""]); });
    if (n >= 3) { const mx = Math.max(...A.slice(0, 9), ...B.slice(0, 9)) / n || 1;
      inn = `<section class="card"><h2>🕘 Runs by inning</h2><p class="sub">Average runs each inning over ${n0(n)} games. Home clubs often skip the bottom of the 9th, so 9th-inning runs run low.${A[9] + B[9] ? ` Extra innings: ${A[9]} scored, ${B[9]} allowed in all.` : ""}</p><div class="ileg"><span><i class="s"></i>Scored</span><span><i class="a"></i>Allowed</span></div>
      <div class="ibars">${A.slice(0, 9).map((v, i) => `<div class="ib" title="Inning ${i + 1}: ${(v / n).toFixed(2)} scored, ${(B[i] / n).toFixed(2)} allowed"><div class="ibt"><i class="s" style="height:${(100 * v / n / mx).toFixed(1)}%"></i><i class="a" style="height:${(100 * B[i] / n / mx).toFixed(1)}%"></i></div><b>${(v / n).toFixed(1)}</b><small>${(B[i] / n).toFixed(1)}</small><span>${i + 1}</span></div>`).join("")}</div><p class="sub">Under each inning: runs scored in bold, runs allowed below it.</p></section>`; }
  }
  const by = (k) => { const m = new Map(); cg.forEach((x) => { if (x[k] == null) return; if (!m.has(x[k])) m.set(x[k], []); m.get(x[k]).push(x); }); return [...m]; };
  const run = (a, i) => n1(a.reduce((t, x) => t + x[i], 0) / a.length), row = (lab, a) => `<tr><td class="l">${lab}</td><td>${a.length}</td><td class="hi">${rec(a)}</td><td>${pct(a.filter(W).length / a.length)}</td><td>${run(a, 4)}</td><td>${run(a, 5)}</td></tr>`;
  const tab = (h, sub, first, rows) => (rows.length ? `<div class="card"><h3>${h}</h3><p class="sub">${sub}</p><div class="scroll"><table><thead><tr><th class="l">${first}</th><th>G</th>${th("W-L")}${th("W%")}${th("RS/G")}${th("RA/G")}</tr></thead><tbody>${rows.join("")}</tbody></table></div></div>` : "");
  const riv = by(2).filter(([, a]) => a.length >= 2).sort((a, b) => b[1].length - a[1].length), pk = by(7).sort((a, b) => b[1].length - a[1].length), os = by(8).filter(([k]) => k > 0).sort((a, b) => b[0] - a[0]);
  return `<section class="recs">${boxes.map(([ic, lab, v, t]) => `<div class="rec ${t}"><span>${ic} ${lab}</span><b>${v}</b></div>`).join("")}</section>${inn}
  <section class="grid">${tab("⚔️ Head to head", `Clubs met more than once${riv.length > 12 ? " (the 12 met most)" : ""}`, "Opponent", riv.slice(0, 12).map(([t, a]) => row(club(t), a)))}${tab("🏟 At each park", "This club's record park by park", "Park", pk.map(([p, a]) => row(`<a href="#/park/${p}">${esc(park(p))}</a>`, a)))}${tab("⭐ By opponent stars", "How it does against stronger and weaker clubs", "Opponent", os.map(([k, a]) => row(k + "★ clubs", a)))}</section>`;
}
// 🔥 Hot: who's hot lately and every streak (the robot's <season>/hot/ files)
async function hot() {
  const H = await J(SD + "hot/" + MF()), T = H && H.tiers && H.tiers[tier];
  if (!T) { view.innerHTML = '<div class="card"><h2>🔥 Hot right now</h2><p class="sub">The robot adds this page on its next run (every 30 minutes).</p></div>'; return; }
  const sd = (d) => { const t = (d || "").split("-"); return t.length === 3 ? new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""; };
  const span = (a, b) => (a === b ? sd(a) : sd(a) + " to " + sd(b)), men = (r) => `${pname(r[0], r[1], r[3])} <span class="who">${club(r[2])}</span>`, team = (r) => `${club(r[0])} <span class="who">${esc(r[1])}</span>`;
  const box = (pose, title, sub, rows, who, val, note) => `<div class="card lcard"><div class="lhead">${sprite(pose, "")}<div><h3>${title}</h3><p class="sub">${sub}</p></div></div>${rows.length ? `<ol class="lrest">${rows.slice(0, 10).map((r, i) => `<li><span class="rk">${["🥇", "🥈", "🥉"][i] || i + 1}</span><span class="nm">${who(r)}${note ? `<br><span class="who">${note(r)}</span>` : ""}</span><span class="v">${val(r)}</span></li>`).join("")}</ol>` : '<p class="sub">Nobody right now under these switches.</p>'}</div>`;
  const g = (n) => n + " G", all = S.n === "all";
  view.innerHTML = `<section class="hero"><div><h1>🔥 Hot right now</h1><p class="sub">${esc(S.name)} · ${esc(modeLabel())} · ${tierLabel()}. Who's hot and every streak going, counting only the games your switches count. "Now" lists need a game in the last 3 days of play (through ${esc(sd(H.day))}).</p></div></section>
  <h2 class="sect">Lately</h2><section class="grid">${box("swing", "Hottest bats", `OPS+ over their last ${HOT_G} games (100 = average)`, T.bats, men, (r) => r[4], (r) => esc(r[5]))}${box("windup", "Hottest arms", `RA9+ over their last ${HOT_ST} starts (100 = average)`, T.arms, men, (r) => r[4], (r) => esc(r[5]))}</section>
  <h2 class="sect">Streaks going now</h2><section class="grid">${box("sprint", "Hitting streaks", "Games in a row with a hit", T.hs, men, (r) => g(r[4]))}${box("high", "Homer streaks", "Games in a row with a home run", T.ks, men, (r) => g(r[4]))}${box("clap", "Club win streaks", "Wins in a row", T.cs, team, (r) => r[2] + " W")}</section>
  <h2 class="sect">Longest ${all ? "since Season 485" : "of the season"}</h2><section class="grid">${box("sprint", "Hitting streaks", "Games in a row with a hit", T.hb, men, (r) => g(r[4]), (r) => span(r[7], r[8]))}${box("high", "Homer streaks", "Games in a row with a home run", T.kb, men, (r) => g(r[4]), (r) => span(r[7], r[8]))}${box("clap", "Club win streaks", "Wins in a row", T.cb, team, (r) => r[2] + " W", (r) => span(r[5], r[6]))}</section>`;
}
// ⚖️ Compare any two players under the same switches
async function comparePage(a, b) {
  const nm = await names(), get = async (id) => { if (!id) return null; const f = await J(SD + "players/" + (+id % 128) + ".json"), P = f && f.p[+id]; return P ? { id: +id, P, m: line(P.gl.filter((r) => ok(r[C.f]) && inTier(r[C.s], tier)), CTX) } : null; };
  const [A, B, T] = await Promise.all([get(a), get(b), ranksFor()]);
  const pick = (id, i, cur) => `<div class="card vsp"><label for="vs${i}">Player ${i}</label><input id="vs${i}" type="search" autocomplete="off" placeholder="Type a name or player number" value="${cur ? esc(cur.P.n || "#" + cur.id) : ""}"><div class="vsug" role="listbox"></div>${cur ? `<p><b>${pname(cur.id, cur.P.n, cur.P.L)}</b><br><span class="who">${club(cur.P.t)} · ${esc(topPos(cur.m))} · ${cur.m.g} games</span></p>` : id ? `<p class="sub">No games for player #${esc(id)} in ${esc(S.name)}.</p>` : ""}</div>`;
  let tab = "";
  if (A && B) {
    const pit = isPit(A.m) && isPit(B.m), rows = (pit
      ? [["Wins added", "wadd", 1, sgn], ["Runs saved", "rsv", 1, sgn]].concat(RANK_PIT.map(([k, l, d]) => [l, k, d, FMT[k]])).concat([["IP", "ip", 0, n0], ["K (P)", "ka", 0, n0]])
      : [["Wins added", "wadd", 1, sgn], ["Runs added", "raa", 1, sgn]].concat(RANK_BAT.map(([k, l, d]) => [l, k, d, FMT[k]])).concat([["PA", "pa", 0, n0], ["HR", "hr", 0, n0], ["RBI", "rbi", 0, n0]]));
    const src = T && (pit ? T.pit : T.bat), en = (z) => (pit ? z.m.ip >= RANK_IP : z.m.pa >= RANK_PA);
    const rk = (z, k) => { const d = (pit ? RANK_PIT : RANK_BAT).find((r) => r[0] === k); const r = d && src && src.n >= 20 && en(z) ? rankOf(src.q[k], z.m[k], d[2]) : null; return r == null ? "" : `<small>rank ${r}</small>`; };
    tab = `<section class="card"><h2>${esc(A.P.n || "#" + A.id)} vs ${esc(B.P.n || "#" + B.id)}</h2><p class="sub">${esc(ctxLine())}. ✓ marks the better number. Rank 90 = better than 90 of every 100 ${pit ? "pitchers" : "hitters"}.${isPit(A.m) !== isPit(B.m) ? " One of them is a pitcher, so this compares their bats." : ""}</p><div class="scroll"><table class="vst" data-heat="1"><thead><tr><th class="l">Stat</th><th>${esc(A.P.n || "#" + A.id)}</th><th>${esc(B.P.n || "#" + B.id)}</th></tr></thead><tbody>${rows.map(([l, k, d, f]) => { const x = A.m[k], y = B.m[k], w = d && x != null && y != null && f(x) !== f(y) ? ((x - y) * d > 0 ? 1 : 2) : 0; const cell = (z, i) => `<td class="${w === i ? "win" : ""}">${w === i ? "✓ " : ""}${f(z.m[k])}${rk(z, k)}</td>`; return `<tr><td class="l"><b class="gl-k">${esc(l)}</b></td>${cell(A, 1)}${cell(B, 2)}</tr>`; }).join("")}</tbody></table></div></section>`;
  }
  view.innerHTML = `<section class="hero"><div><h1>⚖️ Compare two players</h1><p class="sub">Same switches for both: ${esc(ctxLine())}.</p></div></section><section class="grid">${pick(a, 1, A)}${pick(b, 2, B)}</section>${tab}`;
  [1, 2].forEach((i) => { const q = $("#vs" + i), sug = q.nextElementSibling; q.addEventListener("focus", () => q.select());
    q.addEventListener("input", () => { const v = q.value.trim().toLowerCase(), id = v.replace(/^#/, ""); const l = v.length < 2 ? [] : nm.list.filter((r) => String(r[1]).toLowerCase().includes(v) || String(r[0]) === id).slice(0, 8);
      sug.innerHTML = l.map((r) => `<a href="#/vs/${i === 1 ? r[0] : A ? A.id : a || 0}/${i === 2 ? r[0] : B ? B.id : b || 0}"><span>${esc(r[1] || "#" + r[0])}${lefty(r[3])}</span><small>${esc(clubName(r[2]))} · #${r[2]}</small></a>`).join("") || (v.length < 2 ? "" : '<p class="sub">No player by that name here.</p>'); }); });
}

// ---------- game ----------
async function gamePage(id) {
  const gid = +id; let g = null;
  const GS = IDX.seasons.find((x) => x.dayIds && x.dayIds[0] && x.dayIds[0] <= gid) || IDX.seasons[IDX.seasons.length - 1], GD = GS.n + "/";
  const ids = GS.dayIds || [];
  let i = ids.length - 1; while (i > 0 && ids[i] > gid) i--;
  for (const k of [i, i + 1, i - 1, i + 2, i - 2]) { if (k < 0 || k >= GS.days.length) continue; const D = await J(GD + "days/" + GS.days[k] + ".json"); g = D && D.games.find((x) => x.id === gid); if (g) break; }
  if (!g) { view.innerHTML = `<div class="card"><h2>Game ${gid}</h2><p class="sub">Not in Real Stats yet: the robot reads new games every 30 minutes, from ${esc(S.name)} on. <a href="https://play.smallball.com/games/${gid}">Open it on SmallBall</a>.</p></div>`; return; }
  const side = (me, op, where) => { const pit = me.b.find((x) => x[2] === "P" || x[16] > 0), tot = (i) => op.b.reduce((s, x) => s + x[i], 0), mt = (i) => me.b.reduce((s, x) => s + x[i], 0);
    return `<div class="card"><h3>${club(me.t)} <span class="who">${esc(me.n)} · ${where}${me.s10 ? " · " + (me.s10 / 10).toFixed(1) + "★" : me.s ? " · " + me.s + "★" : ""}</span></h3><div class="scroll"><table><thead><tr><th class="l">Batter</th><th class="l">Pos</th><th>AB</th><th>H</th><th>2B</th><th>3B</th><th>HR</th><th>BB</th><th>K</th><th>RBI</th><th>PO</th><th>A</th><th>E</th></tr></thead><tbody>
    ${me.b.map((x) => `<tr><td class="l">${pname(x[0], x[1], x[3])}</td><td class="l">${esc(x[2])}</td>${[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => `<td class="${i === 8 && x[i] ? "hi" : ""}">${x[i]}</td>`).join("")}</tr>`).join("")}
    <tr class="tot"><td class="l">Totals</td><td></td>${[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => `<td>${mt(i)}</td>`).join("")}</tr></tbody></table></div>
    ${pit ? `<p class="sub">Pitcher ${pname(pit[0], pit[1], pit[3])}: ${pit[16]} IP, ${tot(5)} H, ${op.r} R, ${tot(9)} BB, ${tot(10)} K, ${tot(8)} HR${me.pc ? ", " + me.pc + " pitches" : ""}</p>` : ""}</div>`; };
  const inn = Math.max(g.inn || 9, (g.a.ln || []).length, (g.h.ln || []).length);
  const ls = g.a.ln && g.h.ln ? `<div class="card scroll"><table><thead><tr><th class="l"></th>${Array.from({ length: inn }, (_, i) => `<th>${i + 1}</th>`).join("")}<th>R</th></tr></thead><tbody>${[g.a, g.h].map((s) => `<tr><td class="l">#${s.t}</td>${Array.from({ length: inn }, (_, i) => `<td>${s.ln[i] ?? ""}</td>`).join("")}<td class="hi">${s.r}</td></tr>`).join("")}</tbody></table></div>` : "";
  const when = new Date(g.at).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET";
  // 🎞 Drama score (Slip, Dec 21): the robot's number (it knows Hill and PL stages) or, if the game isn't on its list, the line score's own
  const CL = await J(GD + "classics.json"), row = CL && CL.g && CL.g.find((r) => r[0] === g.id), dm = drama(g);
  const dScore = row ? row[2] : dm ? dm.pts : 0, dTags = row ? (row[3] ? row[3].split("|") : []) : dm ? dm.tags : [], dStage = row ? row[4] : "";
  const dramaLine = dScore ? `<p class="sub drama"><a href="#/classics" class="dlab" title="${esc(GLOSS.Drama)}">🎞 Drama ${dScore}</a>${dScore >= CLASSIC ? ' <span class="chip classic">Classic</span>' : ""}${dStage ? " · " + esc(dStage) : ""}${dTags.length ? " · " + dTags.map(esc).join(" · ") : ""}</p>` : "";
  const up = g.k !== "exhibition" && upsetOf(g), upLine = up && up.up ? `<p class="sub drama"><a href="#/upsets" class="dlab" title="${esc(GLOSS.Upset)}">😱 Big upset</a> · the ${((up.dog === "a" ? g.a : g.h).s10 / 10).toFixed(1)}★ club beat a ${((up.dog === "a" ? g.h : g.a).s10 / 10).toFixed(1)}★ club, ${(up.gap / 10).toFixed(1)}★ apart</p>` : "";
  view.innerHTML = `${parkImg(g.pk) ? `<div class="pbanner short" style="background-image:url(${parkImg(g.pk)})"><span class="pkind">🏟 ${esc(park(g.pk))}</span></div>` : ""}<section class="hero"><div><p class="sub">Game ${g.id} · ${when} · ${g.inn} innings · ${esc(park(g.pk))} · <a href="https://play.smallball.com/games/${g.id}">Watch the replay on SmallBall</a></p><h1>${esc(clubName(g.a.t) || g.a.n)} ${g.a.r}, ${esc(clubName(g.h.t) || g.h.n)} ${g.h.r}</h1><div class="chips" style="margin-top:8px">${tags(g).map((t) => `<span class="chip">${t}</span>`).join("")}</div>${dramaLine}${upLine}${g.f ? `<p class="sub">Fastest pitch ${g.f[0]} mph</p>` : ""}<p style="margin:10px 0 0">${shareBtn}</p></div></section>
  ${ls}<section class="card" id="wpbox" hidden></section>${gameStars(g)}<section class="grid">${side(g.a, g.h, "away")}${side(g.h, g.a, "home")}</section>`;
  winBox($("#wpbox"), g, await J("winprob.json"));
  $("#sharebtn").addEventListener("click", () => {
    const stars = (s) => (s.s10 ? (s.s10 / 10).toFixed(1) + "★" : s.s ? s.s + "★" : "");
    const hit = [g.a, g.h].flatMap((s) => s.b.map((b) => [b, s])).filter(([b]) => b[4] > 0).sort((p, q) => (q[0][5] + 3 * q[0][8] + q[0][11]) - (p[0][5] + 3 * p[0][8] + p[0][11])).slice(0, 3)
      .map(([b]) => `${b[1] || "#" + b[0]}: ${b[5]}-for-${b[4]}${b[8] ? ", " + b[8] + " HR" : ""}${b[11] ? ", " + b[11] + " RBI" : ""}`);
    const win = g.a.r > g.h.r ? g.a : g.h, lose = win === g.a ? g.h : g.a;
    shareCard({ n: "one game", kicker: "Game " + g.id + " · " + tags(g).join(" · "), title: `${clubName(win.t) || win.n} ${win.r}`, sub: `${g.a.r === g.h.r ? "tied" : "beat"} ${clubName(lose.t) || lose.n} ${lose.r} · ${park(g.pk)} · ${when}${g.inn > 9 ? " · " + g.inn + " innings" : ""}`,
      stats: [[g.a.r + "-" + g.h.r, "Final"], [stars(g.a) + " v " + stars(g.h), "Stars"], [[g.a, g.h].reduce((t, s) => t + s.b.reduce((u, b) => u + b[5], 0), 0), "Hits"], [[g.a, g.h].reduce((t, s) => t + s.b.reduce((u, b) => u + b[8], 0), 0), "Home runs"]].concat(g.f ? [[g.f[0], "Top mph"]] : []),
      lines: ["Top bats"].concat(hit).map((t, i) => (i ? "• " + t : "Top bats")), file: "real-stats-game-" + g.id });
  });
}

// ---------- 📸 share cards (Slip, Dec 16): a 1200×675 picture of a player's line or a game, drawn in the browser ----------
const ownerOf = (t) => (OWN[t] && OWN[t].o) || (CLUBS[t] && CLUBS[t][1]) || "";
const clubLabel = (t) => { const n = clubName(t), o = ownerOf(t); return (n || "Club") + (o ? " · " + o : "") + " · #" + t; };
async function drawCard(c) {
  try { await Promise.all(["900 64px Archivo", "700 28px Barlow", "400 24px Barlow"].map((f) => document.fonts.load(f))); } catch (_) {}
  const W = 1200, H = 675, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0E2A5C"); g.addColorStop(1, "#0A1F46"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "#C8281F"; x.fillRect(0, 0, W, 10);
  const fit = (t, font, max) => { let sz = Math.round(parseFloat(font.match(/([\d.]+)px/)[1])); for (; sz > 12; sz -= 1) { x.font = font.replace(/[\d.]+px/, sz + "px"); if (x.measureText(t).width <= max) break; } return t; };
  x.textBaseline = "alphabetic";
  x.fillStyle = "#9FB3D6"; x.font = "700 24px Barlow, sans-serif"; x.fillText(c.kicker.toUpperCase(), 60, 72);
  x.fillStyle = "#F6F3EA"; fit(c.title, "900 72px Archivo, sans-serif", W - 120); x.fillText(c.title, 60, 158);
  if (c.sub) { x.fillStyle = "#C5D3EC"; fit(c.sub, "400 28px Barlow, sans-serif", W - 120); x.fillText(c.sub, 60, 204); }
  if (c.bars || c.rows) c.stats = [];
  const st = c.stats || [], bw = (W - 120) / Math.max(1, st.length);
  st.forEach(([v, l], i) => { const X0 = 60 + i * bw;
    x.fillStyle = "rgba(255,255,255,.07)"; x.beginPath(); (x.roundRect ? x.roundRect(X0, 240, bw - 16, 150, 16) : x.rect(X0, 240, bw - 16, 150)); x.fill();
    x.fillStyle = i === 1 ? "#FF7A6E" : "#F6F3EA"; fit(String(v), "900 60px Archivo, sans-serif", bw - 40); x.fillText(String(v), X0 + 20, 330);
    x.fillStyle = "#9FB3D6"; x.font = "700 20px Barlow, sans-serif"; x.fillText(String(l).toUpperCase(), X0 + 20, 368); });
  x.font = "400 26px Barlow, sans-serif"; (c.lines || []).slice(0, 4).forEach((t, i) => { x.fillStyle = i ? "#DCE5F5" : "#F2B84B"; fit(t, "600 26px Barlow, sans-serif", W - 120); x.fillText(t, 60, 448 + i * 40); });
  // a chart (search answers) or a table (leaders, parks, clubs …): fills the space under the title
  const top = c.sub ? 236 : 196, room = H - 150 - top;
  let small = false;
  if (c.bars && c.bars.length) {
    const B = c.bars.slice(0, 12), rh = Math.min(48, room / B.length), fs = Math.round(Math.max(16, Math.min(26, rh * 0.6))), lw = 300, vw = 230, bwid = W - 120 - lw - vw - 20;
    B.forEach(([l, v, f, me], i) => { const y = top + i * rh + rh / 2;
      x.fillStyle = "#DCE5F5"; x.textBaseline = "middle"; fit(l, "600 " + fs + "px Barlow, sans-serif", lw - 16); x.fillText(l, 60, y);
      x.fillStyle = me ? "#E04A3C" : "#4F7FD0"; x.beginPath(); const bw2 = Math.max(6, bwid * Math.max(0, Math.min(1, f))), bh = Math.max(8, rh * 0.38); (x.roundRect ? x.roundRect(60 + lw, y - bh / 2, bw2, bh, bh / 2) : x.rect(60 + lw, y - bh / 2, bw2, bh)); x.fill();
      x.fillStyle = "#F6F3EA"; x.font = "900 " + fs + "px Archivo, sans-serif"; x.fillText(v, W - 60 - vw + 16, y);
      if (B[i][4]) { const vwid = x.measureText(v).width, nn = parseInt(String(B[i][4]).replace(/,/g, "")) || 0, thin = /PA/.test(B[i][4]) ? nn < 500 : nn < 30; if (thin) { B[i][4] = "⚠ " + B[i][4]; small = true; } x.fillStyle = thin ? "#F2B84B" : "#9FB3D6"; x.font = "600 " + Math.round(fs * 0.62) + "px Barlow, sans-serif"; x.fillText(B[i][4], W - 60 - vw + 26 + vwid, y); } });
    x.textBaseline = "alphabetic";
  } else if (c.rows && c.rows.length) {
    const hd = c.head || [], R2 = c.rows.slice(0, 10), nc = Math.min(6, Math.max(hd.length, ...R2.map((r) => r.length))), rh = Math.min(44, room / (R2.length + (hd.length ? 1 : 0))), fs = Math.round(Math.max(15, Math.min(24, rh * 0.58)));
    const lw = nc > 1 ? Math.min(520, (W - 120) * 0.46) : W - 120, cw = nc > 1 ? (W - 120 - lw) / (nc - 1) : 0; let y = top + rh / 2; x.textBaseline = "middle";
    const cell = (t, j, font, col) => { x.fillStyle = col; t = String(t || ""); if (!j) { fit(t, font, lw - 12); x.fillText(t, 60, y); } else { fit(t, font, cw - 8); x.fillText(t, 60 + lw + j * cw - x.measureText(t).width, y); } };
    if (hd.length) { hd.slice(0, nc).forEach((t, j) => cell(t.toUpperCase(), j, "700 " + Math.round(fs * 0.7) + "px Barlow, sans-serif", "#9FB3D6")); y += rh; }
    R2.forEach((r, i) => { if (i % 2 === 0) { x.fillStyle = "rgba(255,255,255,.05)"; x.fillRect(52, y - rh / 2, W - 104, rh); } r.slice(0, nc).forEach((t, j) => cell(t, j, (j === nc - 1 ? "900 " : j ? "600 " : "600 ") + fs + "px " + (j === nc - 1 ? "Archivo" : "Barlow") + ", sans-serif", j === nc - 1 ? "#FF7A6E" : j ? "#DCE5F5" : "#F6F3EA")); y += rh; });
    x.textBaseline = "alphabetic";
  }
  x.textBaseline = "alphabetic";
  if (c.note) { x.fillStyle = "#F2B84B"; fit(c.note, "600 18px Barlow, sans-serif", W - 120); x.fillText(c.note, 60, H - 100); }
  if (small) { x.fillStyle = "#F2B84B"; x.font = "600 18px Barlow, sans-serif"; x.fillText("⚠ = small sample (under 500 PA or 30 games): read with care", 60, H - 126); }
  x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(60, H - 86, W - 120, 2);
  x.fillStyle = "#F6F3EA"; x.font = "900 30px Archivo, sans-serif"; x.fillText("SmallBall Real Stats", 60, H - 40);
  x.fillStyle = "#9FB3D6"; x.font = "400 22px Barlow, sans-serif"; const tag = "Good on good. No stat padding. · smallball.club/realstats"; x.fillText(tag, W - 60 - x.measureText(tag).width, H - 42);
  return cv;
}
// Slip, Dec 16: "Need to give sample size for everything when we share. And any other relevant info."
function cardNote(c) {
  const up = IDX && IDX.updated_at ? new Date(IDX.updated_at).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET" : "";
  return ["Sample: " + (c.n || "—"), up ? "data through " + up : "", S && !S.complete ? (S.n === "all" ? "" : S.name + " ") + "still loading (" + n0((S.games || 0) + (S.skipped || 0)) + (S.listed > (S.games || 0) + (S.skipped || 0) ? " of " + n0(S.listed) : "") + " games of every kind read so far)" : ""].filter(Boolean).join(" · ");
}
async function shareCard(c) {
  if (!c.canvas) c.note = cardNote(c);
  const cv = c.canvas || await drawCard(c), url = location.href, name = (c.file || "smallball-real-stats") + ".png";
  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  const file = new File([blob], name, { type: "image/png" });
  const dlg = document.createElement("dialog"); dlg.className = "sharedlg";
  const canFile = navigator.canShare && navigator.canShare({ files: [file] });
  dlg.innerHTML = `<img alt="Share card" src="${cv.toDataURL("image/png")}"><div class="sbtns">${canFile ? '<button type="button" data-a="share">📤 Share</button>' : ""}<button type="button" data-a="save">⬇ Save image</button>${navigator.clipboard && window.ClipboardItem ? '<button type="button" data-a="copy">📋 Copy image</button>' : ""}<button type="button" data-a="link">🔗 Copy link</button><button type="button" data-a="close">Close</button></div><p class="sub" id="smsg"></p>`;
  document.body.appendChild(dlg); dlg.showModal();
  const msg = (t) => { dlg.querySelector("#smsg").textContent = t; };
  dlg.addEventListener("close", () => dlg.remove());
  dlg.addEventListener("click", async (e) => { const a = e.target.dataset && e.target.dataset.a; if (e.target === dlg) return dlg.close(); if (!a) return;
    try {
      if (a === "close") dlg.close();
      if (a === "save") { const l = document.createElement("a"); l.href = URL.createObjectURL(blob); l.download = name; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 4000); msg("Saved."); }
      if (a === "copy") { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); msg("Copied. Paste it into Discord."); }
      if (a === "link") { await navigator.clipboard.writeText(url); msg("Link copied."); }
      if (a === "share") await navigator.share({ files: [file], title: c.title, text: c.title + " · SmallBall Real Stats", url });
    } catch (err) { if (err && err.name !== "AbortError") msg("Couldn't do that here. Try Save image."); }
  });
}
// 📸 on every answer and box (Slip, Dec 16: "Can share whatever. ESP search results"): reads the box as it is on screen
const txt = (el) => { if (!el) return ""; const c = el.cloneNode(true); c.querySelectorAll(".lh").forEach((x) => { x.textContent = " (L)"; }); c.querySelectorAll(".mini-share").forEach((x) => x.remove()); return c.textContent.replace(/\s+/g, " ").trim(); };
function cardFromBox(box) {
  const h = box.querySelector("h2, h3"), sub = box.querySelector(":scope > .sub, :scope > p.sub"), q = location.hash.startsWith("#/q/") ? decodeURIComponent(location.hash.slice(4)) : "";
  const T = teamSum({});
  const c = { n: n0(T.g / 2) + " games in this view", kicker: (q ? "You asked: " + q + " · " : "") + ctxLine(), title: txt(h).replace(/📸\s*$/, ""), sub: txt(sub), file: "real-stats-" + (txt(h).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "card") };
  const cmp = box.querySelector(".cmp");
  if (cmp) { const kids = [...cmp.children], B = []; for (let i = 0; i + 2 < kids.length + 1; i += 3) { const bar = kids[i + 1]; if (!bar) break; B.push([txt(kids[i]), txt(kids[i + 2]), (parseFloat(bar.style.width) || 0) / 100, bar.classList.contains("me"), bar.dataset.n || ""]); } c.bars = B; return c; }
  const t = box.querySelector("table");
  if (t) { c.head = [...t.querySelectorAll("thead th")].map(txt); c.rows = [...t.querySelectorAll("tbody tr")].map((tr) => [...tr.children].map(txt)).filter((r) => r.some(Boolean));
    const keep = c.head.length ? c.head.map((_, j) => j).filter((j) => j === 0 || c.rows.some((r) => r[j])) : null;   // drop empty columns, keep the first six
    if (keep) { let k = keep; if (k.length > 6) k = k.slice(0, 6); c.head = k.map((j) => c.head[j]); c.rows = c.rows.map((r) => k.map((j) => r[j])); }
    else c.rows = c.rows.map((r) => r.slice(0, 6));
    return c; }
  c.lines = [...box.querySelectorAll("p")].map(txt).filter(Boolean).slice(0, 4); return c;
}
// ❓ Tap any stat name for what it means (Slip, Dec 16: "I'm a baseball nerd noobie and don't know the words and
// initials"). Works by tap on phones, where hover titles don't. Stat names in table headers, the big numbers and
// leader boxes get a dotted underline; the bubble links to the Glossary.
const GL_ALIAS = { "Pythagorean record": "Pyth", "park factor, runs": "PF", "park factor, homers": "HR PF", "league AVG": "AVG", "strikeouts": "K", "innings": "IP", "homers a game": "HR/G", "runs a game": "Runs/G", "home clubs win": "Home W%" };
const glKey = (el) => { const t = (el.textContent || "").trim(); return GLOSS[t] ? t : GL_ALIAS[t] || (el.classList.contains("lh") ? "L" : null); };
function markHelp(root) {
  root.querySelectorAll("th, .gl-k, .kpi span, .card > h3, .lh, .ptile span, .mrow .ml b").forEach((el) => {
    if (el.dataset.g !== undefined) return; const k = glKey(el); el.dataset.g = k || "";
    if (!k) return; el.classList.add("gl"); el.tabIndex = 0; el.setAttribute("role", "button"); el.removeAttribute("title"); el.setAttribute("aria-label", el.textContent.trim() + ": what it means");
  });
}
function showHelp(el) {
  const k = el.dataset.g; let pop = $("#gpop");
  if (!pop) { pop = document.createElement("div"); pop.id = "gpop"; pop.setAttribute("role", "dialog"); document.body.appendChild(pop); }
  if (pop.dataset.for === k && !pop.hidden) { pop.hidden = true; return; }
  pop.dataset.for = k; pop.innerHTML = `<b>${esc(k)}</b><p>${esc(GLOSS[k])}</p><a href="#/glossary">Every stat explained →</a>`; pop.hidden = false;
  const r = el.getBoundingClientRect(), w = Math.min(320, innerWidth - 24); pop.style.width = w + "px";
  pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
  const below = r.bottom + 8 + pop.offsetHeight < innerHeight; pop.style.top = scrollY + (below ? r.bottom + 8 : Math.max(8, r.top - pop.offsetHeight - 8)) + "px"; pop.style.left = scrollX + parseFloat(pop.style.left) + "px";
}
const hideHelp = () => { const p = $("#gpop"); if (p) p.hidden = true; };
document.addEventListener("click", (e) => { const el = e.target.closest && e.target.closest(".gl"); if (el) { e.preventDefault(); e.stopPropagation(); showHelp(el); return; } if (!e.target.closest || !e.target.closest("#gpop")) hideHelp(); }, true);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideHelp(); else if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("gl")) { e.preventDefault(); showHelp(e.target); } });
addEventListener("hashchange", hideHelp);
new MutationObserver(() => markHelp(view)).observe(view, { childList: true, subtree: true });
function addShareIcons() {
  view.querySelectorAll(".ans, .card").forEach((box) => {
    if (box.querySelector(":scope > .mini-share") || !box.querySelector("h2, h3") || box.closest(".sharedlg")) return;
    if (!box.querySelector(".cmp, table")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "mini-share"; b.title = "Share this as a picture"; b.setAttribute("aria-label", "Share this as a picture"); b.textContent = "📸";
    b.addEventListener("click", () => shareCard(cardFromBox(box))); box.style.position = "relative"; box.prepend(b);
  });
}
const shareBtn = '<button type="button" class="sharebtn" id="sharebtn">📸 Share card</button>';
const ctxLine = () => (S.n === "all" ? "All time" : S.name) + " · " + modeLabel() + (tier === "all" ? "" : " · " + tierLabel());

// ---------- records ----------
// 🎞 Classic games (Slip, Dec 21): each season's most dramatic games, ranked by Drama score (stats.mjs drama()).
// The robot (scripts/classic-games.mjs) writes <season>/classics.json: every game with 8+ drama, with its flags, so the
// Season / Games / League / Club stars switches all work here. All time = every season's list together.
let clKind = "all";
async function classics() {
  const seasons = sea === "all" ? IDX.seasons : [S];
  const files = await Promise.all(seasons.map((x) => J(x.n + "/classics.json")));
  let rows = files.flatMap((f) => (f && f.g) || []);
  rows = rows.filter((r) => ok(r[5]) && (tier === "all" || (inTier(r[8], tier) && inTier(r[11], tier))));
  const kinds = [["all", "Every game"], ["hill", "⛰ Hold the Hill"], ["pl", "⭐ PL1–3"], ["mlb", "⚾ SBMLB"], ["classic", "🎞 Classics only"]];
  const pick = rows.filter((r) => clKind === "hill" ? r[13] === 1 || r[13] === 2 : clKind === "mlb" ? r[13] === 3 : clKind === "pl" ? /^PL[123]$/.test(r[4]) : clKind === "classic" ? r[2] >= CLASSIC : true)
    .sort((x, y) => y[2] - x[2] || x[0] - y[0]);
  const nC = rows.filter((r) => r[2] >= CLASSIC).length;
  const day = (at) => new Date(at).toLocaleDateString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric" });
  const win = (r) => r[7] > r[10] ? [r[6], r[7], r[8], r[9], r[10], r[11]] : [r[9], r[10], r[11], r[6], r[7], r[8]];
  view.innerHTML = `<section class="hero"><div><h1>🎞 Classic games</h1><p class="sub">${esc(S.name)} · ${modeLabel()} · ${tierLabel()}. The wildest games, ranked by <a href="#/glossary" title="${esc(GLOSS.Drama)}">Drama score</a> from the line score: extra innings, walk-offs, comebacks, lead changes, close finishes. ${CLASSIC}+ = a Classic. ${n0(nC)} Classic${nC === 1 ? "" : "s"} out of ${n0(rows.length)} games with some drama.</p>
  <div class="seg clk" role="group" aria-label="Which games">${kinds.map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${k === clKind}">${l}</button>`).join("")}</div></div></section>
  <div class="card"><div class="scroll"><table><thead><tr><th>#</th>${th("Drama")}<th class="l">Day</th><th class="l">Winner</th><th>R</th><th class="l">Loser</th><th>R</th>${th("Inn")}<th class="l">Stage</th><th class="l">What happened</th></tr></thead><tbody>
  ${pick.slice(0, 150).map((r, i) => { const [wt, wr, ws, lt, lr, ls] = win(r); return `<tr><td>${i + 1}</td><td class="${r[2] >= CLASSIC ? "hi" : ""}"><a href="#/g/${r[0]}">${r[2]}</a></td><td class="l"><a href="#/g/${r[0]}">${day(r[1])}</a></td><td class="l">${club(wt)} <span class="who">${ws ? ws + "★" : ""}</span></td><td class="hi">${wr}</td><td class="l">${club(lt)} <span class="who">${ls ? ls + "★" : ""}</span></td><td>${lr}</td><td>${r[12]}</td><td class="l">${esc(r[4] || "")}</td><td class="l">${(r[3] ? r[3].split("|") : []).map(esc).join(" · ")}</td></tr>`; }).join("") || '<tr><td colspan="10" class="l">No games match these switches.</td></tr>'}
  </tbody></table></div>${pick.length > 150 ? `<p class="sub">Top 150 of ${n0(pick.length)}.</p>` : ""}<p class="sub">The best Hold the Hill and PL1–3 classics are also <a href="../cards/">SmallBall.club Collector Cards</a>.</p></div>`;
  view.querySelectorAll(".clk button").forEach((b) => b.addEventListener("click", () => { clKind = b.dataset.k; classics().then(addShareIcons); }));
}

// 🔝 At the Top (Slip, Dec 23: "Build a 'At the Top' page on real stats"): the clubs at 10★ and right under it. The 10★ watch
// robot (scripts/ten-star.mjs, about every 5 minutes) writes ../seasons/ten-star.json: every star change of each club that has
// been at 85+ club stars, and each crossing of the line (91). Stars only: the page's season, games and league switches don't apply.
// A rating shows the Club Kit's way (91 = 10.0★, 92 = 10.1★), always with the club stars beside it.
// #/top/<club> = that club's tracker page (Slip, Dec 23: "Clicking on teams … will open a history and trend", "iso wants to get
// nitty gritty"), with its games from top/<club>.json (scripts/ten-star-games.mjs). "This is my team" picks stay in this browser.
const TOP_SHOW = 88, HR = 36e5;
const topKit = (s) => { const t = Math.ceil(s / 10); return t + "." + (s - (t - 1) * 10 - 1) + "★"; };
const topWhen = (t, yr) => new Date(t).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + (yr ? " ET" : "");
const topDay = (t) => new Date(t).toLocaleDateString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric" });
const topLong = (ms) => { const m = Math.round(ms / 6e4), h = Math.round(ms / HR); return m < 60 ? Math.max(1, m) + " min" : h < 48 ? h + (h === 1 ? " hour" : " hours") : (h / 24).toFixed(1).replace(/\.0$/, "") + " days"; };
const topMine = () => { try { const a = JSON.parse(localStorage.getItem("rs-my-top") || "[]"); return Array.isArray(a) ? a.map(String) : []; } catch (_) { return []; } };
function topToggle(id) { const a = topMine(), i = a.indexOf(String(id)); if (i >= 0) a.splice(i, 1); else a.push(String(id)); try { localStorage.setItem("rs-my-top", JSON.stringify(a)); } catch (_) {} }
const topWho = (id) => { const o = (OWN[id] && OWN[id].o) || (CLUBS[id] && CLUBS[id][1]) || ""; return (o ? esc(o) + " · " : "") + "#" + id; };
const topName = (c) => `<a href="#/top/${c.id}">${esc(c.n)}</a>`;
// The history, worked out once per draw: spells = [start, end, club stars or null] back to back; stays = trips to 10★ [in, out, peak]
async function topData() {
  const T = await J("../seasons/ten-star.json"); if (!T || !T.clubs) return null;
  const now = Date.now(), LN = T.line;
  const L = Object.entries(T.clubs).map(([id, c]) => {
    const log = c.log.map(([t, s]) => [Date.parse(t), s]), spells = log.map(([t, s], i) => [t, i + 1 < log.length ? log[i + 1][0] : now, s]), stays = [];
    spells.forEach(([a, b, s], i) => { if (s == null || s < LN) return; const last = stays[stays.length - 1]; if (last && last[1] === a) { last[1] = b; last[2] = Math.max(last[2], s); } else stays.push([a, b, s, i > 0]); });
    return { id, n: c.n, now: c.now, best: c.best, log, spells, stays, time: stays.reduce((x, y) => x + y[1] - y[0], 0), longest: Math.max(0, ...stays.map((x) => x[1] - x[0])) };
  });
  return { T, L, LN, now, by: Object.fromEntries(L.map((c) => [c.id, c])) };
}
const topNone = '<div class="card"><h2>🔝 At the Top</h2><p class="sub">Couldn\'t load the star history just now. Try again in a minute.</p></div>';
function topChart(slot, c, from, D) {
  const { now, LN } = D, n = 480, pts = []; let k = 0;
  for (let i = 0; i <= n; i++) { const t = from + (now - from) * i / n; while (k < c.log.length && c.log[k][0] <= t) k++; const s = k ? c.log[k - 1][1] : null; pts.push({ y: s, tip: (s == null ? "Not on the lists we read then" : `<b>${topKit(s)}</b> ${s} club stars`) + `<br><small>${esc(topWhen(t, 1))}</small>` }); }
  const v = pts.map((p) => p.y).filter((y) => y != null), lo = Math.min(86, ...v) - 1, hi = Math.max(93, ...v) + 1, step = hi - lo > 14 ? 4 : 2;
  const ticks = []; for (let y = Math.ceil(lo / step) * step; y <= hi; y += step) ticks.push(y);
  const short = now - from < 3 * 864e5, xt = []; for (let i = 0; i < 4; i++) { const t = from + (now - from) * i / 3; xt.push([Math.round(n * i / 3), short ? new Date(t).toLocaleString("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric" }) : topDay(t)]); }
  const box = document.createElement("div"); slot.replaceChildren(box);
  lineChart(box, { pts, min: lo, max: hi, ref: LN, ticks, fmt: String, xt, label: `${c.n}: club stars since ${topDay(from)}, best ${c.best[0]}, now ${c.now ?? "not on the lists"}` });
}
const topToGo = (c, LN) => (c.now == null ? "Off the 9★ and 10★ lists" : c.now >= LN ? "At 10★ for " + topLong(Date.now() - c.stays[c.stays.length - 1][0]) : (LN - c.now) + " to go");
const topPick = (L, sel, first) => (first ? `<option value="">${first}</option>` : "") + L.slice().sort((a, b) => a.n.localeCompare(b.n)).map((c) => `<option value="${c.id}"${c.id === sel ? " selected" : ""}>${esc(c.n)} · #${c.id}</option>`).join("");

async function atTheTop(id) {
  const D = await topData(); if (!D) { view.innerHTML = topNone; return; }
  if (id) return topTracker(String(id).replace(/\D/g, ""), D);
  const { T, L, LN, now, by } = D, mine = topMine().filter((x) => by[x]).map((x) => by[x]), isMine = (c) => mine.includes(c);
  const near = L.filter((c) => c.now >= TOP_SHOW).sort((a, b) => b.now - a.now || b.best[0] - a.best[0] || a.n.localeCompare(b.n));
  const made = L.filter((c) => c.stays.length).sort((a, b) => b.time - a.time), in10 = near.filter((c) => c.now >= LN), high = Math.max(...L.map((c) => c.best[0]));
  const cross = T.crossings.slice().reverse(), tag = (c) => (isMine(c) ? ' <span class="chip classic">My team</span>' : "");
  view.innerHTML = `<div class="attop"><section class="hero"><div><h1>🔝 At the Top</h1><p class="sub">The clubs at 10★ and right below it. SmallBall gives every club 1 to 100 club stars, and 10★ starts at ${LN}. The Club Kit shows 91 as 10.0★ and 92 as 10.1★. Click any club for its history and trend. Last change seen ${esc(topWhen(T.updated_at, 1))}.</p></div></section>
  <section class="card topmy"><h2>${mine.length > 1 ? "My teams" : "My team"}</h2>${mine.length ? `<div class="topclubs">${mine.map((c) => `<div class="topc${c.now >= LN ? " in" : ""}"><h3>${topName(c)}</h3><p class="who">${topWho(c.id)}</p><p class="topbig">${c.now == null ? "—" : topKit(c.now)}</p><p>${c.now == null ? "" : c.now + " club stars · "}${topToGo(c, LN)}</p><p><a class="sharebtn one-main" href="#/top/${c.id}">Open the tracker</a></p></div>`).join("")}</div>` : `<p class="sub">Pick your team to keep it here and mark it in the lists. It's saved in this browser only.</p>`}<div class="vsp topick"><label>${mine.length ? "Add another team" : "Which team is yours?"}<select id="topme">${topPick(L.filter((c) => !isMine(c)), "", "Choose a team…")}</select></label></div><p class="sub">We follow every club that has reached ${T.from} club stars since ${esc(topDay(T.since))}.</p></section>
  <section class="tiles">${[["clap", n0(in10.length), in10.length === 1 ? "club at 10★ right now" : "clubs at 10★ right now"], ["cap", n0(made.length), "clubs have made 10★ since " + esc(topDay(T.since))], ["sprint", topKit(high), "highest rating seen (" + high + " club stars)"]].map(([sp, v, l], i) => `<div class="tile${i === 0 ? " hot" : ""}">${sprite(sp, "")}<div class="kpi"><b>${v}</b><span>${l}</span></div></div>`).join("")}</section>
  <section class="card"><h2>Who's up there now</h2><p class="sub">Every club at ${TOP_SHOW} club stars or more. The line on each bar is 10★.</p><ol class="toplist">${near.map((c) => `<li class="${c.now >= LN ? "in" : ""}"><div class="tn">${topName(c)}${tag(c)}<span class="who">${topWho(c.id)}</span></div><div class="tb" aria-hidden="true"><i style="width:${Math.max(4, (c.now - 80) * 5)}%"></i><em style="left:${(LN - 80) * 5}%"></em></div><div class="tv"><b>${topKit(c.now)}</b><span>${c.now} club stars</span></div><div class="tg">${topToGo(c, LN)}</div></li>`).join("") || '<li><div class="tn">Nobody is that high right now.</div></li>'}</ol></section>
  <section class="card"><h2>Clubs that made 10★</h2><p class="sub">Since ${esc(topDay(T.since))}. Times are approximate: until Dec 23 the readings were 1 to 6 hours apart, now about 5 minutes.</p><div class="topclubs">${made.map((c) => `<div class="topc${c.now >= LN ? " in" : ""}"><h3>${topName(c)}${tag(c)}</h3><p class="who">${topWho(c.id)}</p><dl><div><dt>Best</dt><dd>${topKit(c.best[0])}</dd></div><div><dt>Trips to 10★</dt><dd>${c.stays.length}</dd></div><div><dt>Total time</dt><dd>${topLong(c.time)}</dd></div><div><dt>Longest stay</dt><dd>${topLong(c.longest)}</dd></div></dl><p class="now">${c.now >= LN ? "At 10★ now" : "Last there " + esc(topDay(c.stays[c.stays.length - 1][1])) + (c.now != null ? ", now " + topKit(c.now) : "")}</p></div>`).join("") || '<p class="sub">Nobody yet.</p>'}</div></section>
  <section class="card"><h2>In and out of 10★</h2><p class="sub">Every time a club crossed the line, newest first. Times are when we saw it (ET).</p><ol class="topx" tabindex="0" aria-label="Every crossing, newest first">${cross.map(([t, x, d, a, b]) => `<li class="${d}"><span class="dir">${d === "up" ? "▲ In" : "▼ Out"}</span><span class="tn">${by[x] ? topName(by[x]) : "#" + esc(x)}<span class="who">${esc(topWhen(t))}</span></span><span class="tv"><b>${a} → ${b}</b></span></li>`).join("") || "<li>No crossings yet.</li>"}</ol></section></div>`;
  $("#topme").addEventListener("change", (e) => { if (e.target.value) { topToggle(e.target.value); atTheTop(); } });
}

// One club's own page (Slip, Dec 23: "Give me a Phenomenon Tracker for iSo I can share"): a page elsewhere sets window.RS_SOLO to a
// club ID before loading this script, and gets that club's tracker alone, reading the stars again every 5 minutes and when reopened.
const SOLO = String(window.RS_SOLO || "").replace(/\D/g, "");
async function soloTracker() {
  let seen = "", at = 0;
  const draw = async () => {
    at = Date.now(); const files = ["../seasons/ten-star.json", "top/" + SOLO + ".json"], old = files.map((f) => cache[f]); files.forEach((f) => { delete cache[f]; });
    const D = await topData(); if (!D) { files.forEach((f, i) => { if (old[i]) cache[f] = old[i]; }); if (!seen) view.innerHTML = topNone; return; }
    const g = await J(files[1]), key = D.T.updated_at + "|" + ((g && g.g.length) || 0); if (key === seen) return;
    seen = key; const y = scrollY; await topTracker(SOLO, D); addShareIcons(); if (y) scrollTo(0, y);
  };
  await draw();
  setInterval(() => { if (!document.hidden) draw(); }, 3e5);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - at > 6e4) draw(); });
}
// 📸 A picture of the tracker to keep or post: the rating now, the main numbers and the last 7 days
async function topPicture(c, D, stats) {
  try { await Promise.all(['400 80px "Alfa Slab One"', "700 30px Barlow", "500 24px Barlow"].map((f) => document.fonts.load(f))); } catch (_) {}
  const W = 1200, Hh = 675, cv = document.createElement("canvas"); cv.width = W; cv.height = Hh; const x = cv.getContext("2d");
  const t = (s, X, Y, font, col, al = "left", max) => { x.font = font; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, Y, max); };
  x.fillStyle = "#0E2A5C"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#F2B84B"; x.fillRect(0, 0, W, 10);
  t("AT THE TOP · CLUB #" + c.id, 60, 66, "700 24px Barlow", "#F2B84B"); t(c.n, 60, 128, '400 54px "Alfa Slab One"', "#F6F3EA", "left", 1080);
  t(c.now == null ? "—" : topKit(c.now), 60, 262, '400 112px "Alfa Slab One"', "#F2B84B"); t(c.now == null ? "off the 9★ and 10★ lists" : c.now + " club stars · " + topToGo(c, D.LN), 60, 306, "500 26px Barlow", "#DCE5F5");
  stats.forEach(([v, l], i) => { const X = 560 + (i % 3) * 205, Y = 212 + Math.floor(i / 3) * 92; t(String(v), X, Y, "700 38px Barlow", "#fff", "left", 190); t(l, X, Y + 30, "500 21px Barlow", "#B9C8E6", "left", 190); });
  const from = Math.max(c.log[0][0], D.now - 7 * 864e5), L = 110, R = 1140, T = 380, B = 585, sp = c.spells.filter((s) => s[1] > from && s[2] != null), v = sp.map((s) => s[2]), lo = Math.min(88, ...v) - 1, hi = Math.max(92, ...v) + 1;
  const px = (a) => L + (R - L) * (Math.max(a, from) - from) / (D.now - from), py = (a) => B - (B - T) * (a - lo) / (hi - lo);
  x.fillStyle = "#0A1F46"; x.fillRect(40, 345, 1120, 270);
  for (let y = lo + 1; y < hi; y++) { x.strokeStyle = "#26416F"; x.lineWidth = 1; x.beginPath(); x.moveTo(L, py(y)); x.lineTo(R, py(y)); x.stroke(); t(String(y), L - 14, py(y) + 7, "500 20px Barlow", "#B9C8E6", "right"); }
  x.strokeStyle = "#F2B84B"; x.lineWidth = 2; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(L, py(D.LN)); x.lineTo(R, py(D.LN)); x.stroke(); x.setLineDash([]);
  x.strokeStyle = "#8FB8F5"; x.lineWidth = 4; x.lineJoin = "round"; x.beginPath(); let end = null; sp.forEach(([a, b, s]) => { if (end === a) x.lineTo(px(a), py(s)); else x.moveTo(px(a), py(s)); x.lineTo(px(b), py(s)); end = b; }); x.stroke();
  t(topDay(from), L, 607, "500 20px Barlow", "#B9C8E6"); t("Dashed line = 10★", (L + R) / 2, 607, "500 20px Barlow", "#F2B84B", "center"); t("now", R, 607, "500 20px Barlow", "#B9C8E6", "right");
  t("SmallBall Real Stats · smallball.club", 60, 650, "700 22px Barlow", "#F6F3EA"); t(topWhen(D.now, 1), 1140, 650, "500 22px Barlow", "#B9C8E6", "right");
  return cv;
}

// One club's tracker page
let topRange = "7", topVs = "";
async function topTracker(id, D) {
  const { T, L, LN, now, by } = D, c = by[id];
  if (!c) { view.innerHTML = `<div class="attop"><div class="card"><h2>No star history for club #${esc(id)}</h2><p class="sub">We follow every club that has reached ${T.from} club stars since ${esc(topDay(T.since))}. This one hasn't yet, so far as we've seen.</p><p><a class="sharebtn" href="#/top">🔝 At the Top</a> <a class="sharebtn" href="#/c/${esc(id)}">Its Real Stats page</a></p></div></div>`; return; }
  const GF = await J("top/" + id + ".json"), games = ((GF && GF.g) || []).filter((g) => !(g[8] & 8));   // exhibitions left out
  const start = c.log[0][0], mine = topMine().includes(id), rec = (l) => l.filter((g) => g[5] > g[6]).length + "-" + l.filter((g) => g[5] <= g[6]).length, share = (a, b) => (b ? Math.round(100 * a / b) + "%" : "—");
  const at10 = games.filter((g) => g[7] >= LN), known = c.spells.filter((s) => s[2] != null), span = known.reduce((a, s) => a + s[1] - s[0], 0);
  // each rating: time there, finished spells (the first one began before we looked, the last is still going), and the games
  const lv = [...new Set(known.map((s) => s[2]))].sort((a, b) => b - a).map((v) => { const sp = known.filter((s) => s[2] === v), done = sp.filter((s) => c.spells.indexOf(s) > 0 && s !== c.spells[c.spells.length - 1]), g = games.filter((x) => x[7] === v);
    return { v, time: sp.reduce((a, s) => a + s[1] - s[0], 0), hold: done.length ? done.reduce((a, s) => a + s[1] - s[0], 0) / done.length : null, done: done.length, g }; });
  const mx = Math.max(...lv.map((x) => x.time)) || 1;
  const moves = c.spells.map((s, i) => ({ t: s[0], to: s[2], from: i ? c.spells[i - 1][2] : null, held: s[1] - s[0], first: !i, live: i === c.spells.length - 1 })), steps = moves.filter((m) => m.from != null && m.to != null), ups = steps.filter((m) => m.to > m.from), dns = steps.filter((m) => m.to < m.from), avg = (l) => (l.length ? n1(l.reduce((a, m) => a + Math.abs(m.to - m.from), 0) / l.length) : "—");
  const last = steps[steps.length - 1], arrow = (a, b) => (b > a ? "▲ +" + (b - a) : "▼ −" + (a - b));
  const nums = (x) => { const tot = x.spells.reduce((a, s) => a + (s[2] != null ? s[1] - s[0] : 0), 0) || 1; return [["Now", x.now == null ? "—" : `${topKit(x.now)} (${x.now})`], ["Best", `${topKit(x.best[0])} (${x.best[0]})`], ["Average club stars", n1(x.spells.reduce((a, s) => a + (s[2] != null ? s[2] * (s[1] - s[0]) : 0), 0) / tot)], ["Trips to 10★", x.stays.length], ["Total time at 10★", x.stays.length ? topLong(x.time) : "—"], ["Longest stay", x.stays.length ? topLong(x.longest) : "—"], ["Followed since", topDay(x.log[0][0])]]; };
  view.innerHTML = `<div class="attop"><section class="hero"><div><p class="sub"><a href="#/top">🔝 At the Top</a> · ${topWho(id)}</p><h1>${esc(c.n)}</h1><p class="ttbtns">${SOLO ? "" : `<button type="button" class="sharebtn${mine ? "" : " one-main"}" id="ttme" aria-pressed="${mine}">${mine ? "✓ My team (click to undo)" : "This is my team"}</button>`} <button type="button" class="sharebtn${SOLO ? " one-main" : ""}" id="ttpic">📸 Save a picture</button> <a class="sharebtn" href="#/c/${id}">📊 Games and players</a> <a class="sharebtn" href="https://play.smallball.com/#/team/${id}">SmallBall page ↗</a></p></div>${SOLO ? "" : `<div class="vsp topick"><label>Look at another club<select id="ttgo">${topPick(L, id)}</select></label></div>`}</section>
  <section class="tiles tttiles">${[["clap", c.now == null ? "—" : topKit(c.now), c.now == null ? "not on the lists now" : c.now + " club stars · " + topToGo(c, LN)], ["cap", topKit(c.best[0]), `best (${c.best[0]} club stars), first seen ${esc(topDay(c.best[1]))}`], ["sprint", share(c.time, span), "of the time at 10★ (" + (c.stays.length ? topLong(c.time) : "none yet") + ")"], ["swing", at10.length ? rec(at10) : "—", at10.length ? "record while at 10★" : "no games at 10★ yet"]].map(([sp, v, l], i) => `<div class="tile${i === 0 ? " hot" : ""}">${sprite(sp, "")}<div class="kpi"><b>${v}</b><span>${l}</span></div></div>`).join("")}</section>
  <section class="card"><h2>Trend</h2><p class="sub">Dashed line = 10★. Tap or point at the line for the numbers.</p><div class="seg" id="ttr" role="group" aria-label="How far back">${[["1", "24 hours"], ["3", "3 days"], ["7", "7 days"], ["30", "30 days"], ["all", "All"]].map(([k, l]) => `<button type="button" data-r="${k}" aria-pressed="${k === topRange}">${l}</button>`).join("")}</div><div id="topchart"></div><div class="ptiles ttsum" id="ttsum"></div></section>
  <section class="card"><h2>Every rating</h2><p class="sub">Since ${esc(topDay(start))}. "Usually lasts" is the average of each finished stay at that number. The record counts games by the club stars it had when the game ended; exhibitions are left out.</p><div class="scroll"><table class="ttlv" data-sortable="off"><thead><tr><th class="l">Rating</th><th class="l">Time there</th><th>Usually lasts</th><th>Stays</th><th>Record</th><th>Runs a game</th><th>Allowed</th></tr></thead><tbody>${lv.map((x) => `<tr${x.v === c.now ? ' class="tot"' : ""}><td class="l"><b>${topKit(x.v)}</b> <span class="who">${x.v}</span></td><td class="l"><div class="ttb"><i class="${x.v >= LN ? "in" : ""}" style="width:${Math.max(1, 100 * x.time / mx).toFixed(1)}%"></i></div><span class="who">${share(x.time, span)} · ${topLong(x.time)}</span></td><td>${x.hold == null ? "—" : topLong(x.hold)}</td><td>${x.done}</td><td>${x.g.length ? rec(x.g) : "—"}</td><td>${x.g.length ? n1(x.g.reduce((a, g) => a + g[5], 0) / x.g.length) : "—"}</td><td>${x.g.length ? n1(x.g.reduce((a, g) => a + g[6], 0) / x.g.length) : "—"}</td></tr>`).join("")}</tbody></table></div></section>
  <section class="grid"><div class="card"><h2>Ups and downs</h2><p class="sub">Since ${esc(topDay(start))}. Small moves between two readings count as one.</p><dl class="ttdl">${[["Times it went up", ups.length], ["Average climb", avg(ups)], ["Biggest climb", ups.length ? "+" + Math.max(...ups.map((m) => m.to - m.from)) : "—"], ["Times it dropped", dns.length], ["Average drop", avg(dns)], ["Biggest drop", dns.length ? "−" + Math.max(...dns.map((m) => m.from - m.to)) : "—"], ["Last change", last ? arrow(last.from, last.to) + ", " + topWhen(last.t) : "—"]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div>
  <div class="card"><h2>Side by side</h2><div class="vsp topick"><label>Compare with<select id="ttvs"></select></label></div><div id="ttcmp"></div></div></section>
  <section class="card"><h2>Trips to 10★</h2>${c.stays.length ? `<ol class="topx tttrips" tabindex="0" aria-label="Every trip to 10 stars, newest first">${c.stays.slice().reverse().map(([a, b, pk, seen]) => { const g = games.filter((x) => { const t = Date.parse(x[1]); return t >= a && t < b; }); return `<li><span class="tn">${seen ? esc(topWhen(a)) : "Before " + esc(topWhen(a))} → ${b === now ? "now" : esc(topWhen(b))}<span class="who">Peak ${topKit(pk)} (${pk})${g.length ? " · went " + rec(g) : ""}</span></span><span class="tv"><b>${topLong(b - a)}</b></span></li>`; }).join("")}</ol>` : `<p class="sub">None yet. Its best is ${c.best[0]} club stars, ${LN - c.best[0]} short.</p>`}</section>
  <section class="grid"><div class="card"><h2>Every change</h2><p class="sub">Newest first (ET), and how long it stayed there.</p><ol class="topx" tabindex="0" aria-label="Every star change, newest first">${moves.slice().reverse().map((m) => `<li class="${m.from != null && m.to > m.from ? "up" : ""}"><span class="dir">${m.from == null || m.to == null ? "•" : arrow(m.from, m.to)}</span><span class="tn">${m.to == null ? "Off the lists" : topKit(m.to) + ` <span class="ttn">${m.to} club stars</span>`}<span class="who">${esc(topWhen(m.t))}${m.first ? " · first reading" : ""}</span></span><span class="tv">${m.live ? topLong(m.held) + " so far" : topLong(m.held)}</span></li>`).join("")}</ol></div>
  <div class="card"><h2>Its games</h2><p class="sub">${games.length ? `${rec(games)} since ${esc(topDay(games[0][1]))}, newest first, with its stars when each game ended.` : "No games read yet."}</p><ol class="topx" tabindex="0" aria-label="Its games, newest first">${games.slice().reverse().map((g) => `<li class="${g[5] > g[6] ? "up" : ""}"><span class="dir">${g[5] > g[6] ? "W" : "L"} ${g[5]}-${g[6]}</span><span class="tn">${g[4] ? "vs" : "at"} ${topWho(g[2])}<span class="who">${esc(g[3])} · ${esc(topWhen(g[1]))}</span></span><span class="tv">${g[7] == null ? "" : `<b>${topKit(g[7])}</b><br>`}<a href="#/g/${g[0]}">box score</a></span></li>`).join("")}</ol></div></section>
  <p class="sub">Times are when we saw a change. Until Dec 23 the readings were 1 to 6 hours apart, so older times and the short stays are approximate; now it's about every 5 minutes.</p></div>`;
  const trend = () => {
    const back = topRange === "all" ? start : Math.max(start, now - +topRange * 864e5); topChart($("#topchart"), c, back, D);
    const win = known.map((s) => [Math.max(s[0], back), s[1], s[2]]).filter((s) => s[1] > s[0]), tot = win.reduce((a, s) => a + s[1] - s[0], 0), vs = win.map((s) => s[2]), net = win.length ? win[win.length - 1][2] - win[0][2] : null;
    $("#ttsum").innerHTML = (win.length ? [[net > 0 ? "+" + net : net < 0 ? "−" + -net : "0", "change"], [Math.max(...vs), "high"], [Math.min(...vs), "low"], [n1(win.reduce((a, s) => a + s[2] * (s[1] - s[0]), 0) / tot), "average"], [share(win.filter((s) => s[2] >= LN).reduce((a, s) => a + s[1] - s[0], 0), tot), "of the time at 10★"]] : [["—", "no readings"]]).map(([v, l]) => `<div class="ptile"><b>${v}</b><span>${l}</span></div>`).join("");
    view.querySelectorAll("#ttr button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.r === topRange));
  };
  const cmp = () => { const o = by[topVs]; $("#ttcmp").innerHTML = o ? `<div class="scroll"><table class="ttvs" data-sortable="off"><thead><tr><th class="l"></th><th>${esc(c.n)}</th><th><a href="#/top/${o.id}">${esc(o.n)}</a></th></tr></thead><tbody>${nums(c).map(([k, v], i) => `<tr><td class="l">${k}</td><td><b>${v}</b></td><td>${nums(o)[i][1]}</td></tr>`).join("")}</tbody></table></div>` : ""; };
  if (!by[topVs] || topVs === id) topVs = (L.filter((x) => x.id !== id && x.now != null).sort((a, b) => b.now - a.now || b.time - a.time)[0] || {}).id || "";
  $("#ttvs").innerHTML = topPick(L.filter((x) => x.id !== id), topVs);
  trend(); cmp();
  view.querySelectorAll("#ttr button").forEach((b) => b.addEventListener("click", () => { topRange = b.dataset.r; trend(); }));
  $("#ttvs").addEventListener("change", (e) => { topVs = e.target.value; cmp(); });
  $("#ttpic").addEventListener("click", async () => shareCard({ canvas: await topPicture(c, D, [[topKit(c.best[0]), "best (" + c.best[0] + ")"], [c.stays.length, "trips to 10★"], [share(c.time, span), "of the time at 10★"], [c.stays.length ? topLong(c.longest) : "—", "longest stay"], [at10.length ? rec(at10) : "—", "record at 10★"], [games.length ? rec(games) : "—", games.length ? "record since " + topDay(games[0][1]) : "no games yet"]]), title: c.n + " · At the Top", file: "at-the-top-" + id }));
  if (SOLO) return;
  $("#ttgo").addEventListener("change", (e) => { location.hash = "#/top/" + e.target.value; });
  $("#ttme").addEventListener("click", (e) => { topToggle(id); const on = topMine().includes(id), b = e.currentTarget; b.textContent = on ? "✓ My team (click to undo)" : "This is my team"; b.setAttribute("aria-pressed", on); b.classList.toggle("one-main", !on); });
}

// 😱 Big upsets (Slip, Dec 21: "Real Stats needs to start tracking games with over 1.5* difference where underdog wins" … "broken
// down by since comeback, season by season and last 2 weeks … or running time periods last 3 7 14"). The robot
// (scripts/upsets.mjs) writes upsets.json: totals per window and every upset. Its own window buttons; the page's
// Games/League/stars switches don't apply (an upset is never a good match).
let upWin = "all", upSort = "new";
async function upsets() {
  const U = await J("upsets.json");
  if (!U || !U.windows) { view.innerHTML = '<div class="card"><h2>😱 Big upsets</h2><p class="sub">No upset numbers yet: the robot adds them on its next run.</p></div>'; return; }
  const W = U.windows.find((w) => w.k === upWin) || U.windows[0];
  const inWin = (r) => W.k === "all" ? true : W.k[0] === "s" ? r[2] === +W.k.slice(1) : Date.parse(r[1]) > Date.parse(U.updated_at) - +W.k.slice(1) * 864e5;
  const rows = U.g.filter(inWin).sort((x, y) => upSort === "gap" ? y[3] - x[3] || (x[1] < y[1] ? 1 : -1) : (x[1] < y[1] ? 1 : -1));
  const day = (at) => new Date(at).toLocaleDateString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric" });
  const st = (v) => (v / 10).toFixed(1) + "★", p1 = (v) => (v == null ? "—" : v + "%");
  const mx = Math.max(1, ...W.bands.map((b) => b.pct || 0));
  const asOf = new Date(U.updated_at).toLocaleString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET";
  view.innerHTML = `<section class="hero"><div><h1>😱 Big upsets</h1><p class="sub">Games where the two clubs' <a href="#/glossary" title="${esc(GLOSS.Gap)}">star ratings</a> were more than 1.5★ apart (in tenths, e.g. 6.0★ vs 7.6★) and the lower-star club won. Exhibitions don't count. Numbers as of ${esc(asOf)}.</p>
  <div class="seg upw" role="group" aria-label="Which time period">${U.windows.map((w) => `<button type="button" data-w="${w.k}" aria-pressed="${w.k === W.k}">${esc(w.label)}</button>`).join("")}</div></div></section>
  <section class="tiles">${[["clap", n0(W.upsets), "big upsets"], ["cap", n0(W.games), "games more than 1.5★ apart"], ["sprint", p1(W.pct), "won by the lower-star club"]].map(([sp, v, l], i) => `<div class="tile${i === 0 ? " hot" : ""}">${sprite(sp, "")}<div class="kpi"><b>${v}</b><span>${l}</span></div></div>`).join("")}</section>
  <section class="grid"><div class="card"><h3>How big the gap was</h3><p class="sub">${esc(W.label)}${W.note ? " · " + esc(W.note) : ""} · how often the lower-star club won, by star gap</p>
  <div class="cmp">${W.bands.map((b, i) => `<span>${esc(b.label)}</span><div class="bar${i === 0 ? " me" : ""}" data-n="${b.upsets} of ${b.games}" title="${b.upsets} upsets in ${b.games} games" style="width:${(100 * (b.pct || 0) / mx).toFixed(1)}%"></div><b>${p1(b.pct)}</b>`).join("")}</div></div>
  <div class="card"><h3>Every time period</h3><div class="scroll"><table><thead><tr><th class="l">When</th>${th("Upset")}<th>Games</th>${th("Upset %")}<th>Pro League</th><th>Other games</th></tr></thead><tbody>
  ${U.windows.map((w) => `<tr${w.k === W.k ? ' class="tot"' : ""}><td class="l">${esc(w.label)}</td><td class="hi">${n0(w.upsets)}</td><td>${n0(w.games)}</td><td>${p1(w.pct)}</td><td>${w.pro.upsets} of ${w.pro.games} (${p1(w.pro.pct)})</td><td>${w.other.upsets} of ${w.other.games} (${p1(w.other.pct)})</td></tr>`).join("")}
  </tbody></table></div><p class="sub">${n0(U.no_stars)} older games aren't counted: one club's star rating in tenths wasn't known.</p></div></section>
  <div class="card"><h3>The upsets · ${esc(W.label)}</h3><div class="seg ups" role="group" aria-label="Order">${[["new", "Newest first"], ["gap", "Biggest gap first"]].map(([k, l]) => `<button type="button" data-s="${k}" aria-pressed="${k === upSort}">${l}</button>`).join("")}</div>
  <div class="scroll"><table><thead><tr><th>#</th><th class="l">Day</th>${th("Gap")}<th class="l">Underdog (won)</th><th>R</th><th class="l">Favorite</th><th>R</th><th class="l">Game</th></tr></thead><tbody>
  ${rows.slice(0, 200).map((r, i) => `<tr><td>${i + 1}</td><td class="l"><a href="#/g/${r[0]}">${day(r[1])}</a></td><td class="hi">${(r[3] / 10).toFixed(1)}★</td><td class="l">${club(r[5])} <span class="who">${st(r[8])}</span></td><td class="hi">${r[7]}</td><td class="l">${club(r[9])} <span class="who">${st(r[12])}</span></td><td>${r[11]}</td><td class="l">${r[4] ? "⭐ Pro League" : ""} <a href="#/g/${r[0]}">box score</a> · <a href="https://play.smallball.com/games/${r[0]}">▶ watch</a></td></tr>`).join("") || '<tr><td colspan="8" class="l">No upsets in this time period yet.</td></tr>'}
  </tbody></table></div>${rows.length > 200 ? `<p class="sub">200 of ${n0(rows.length)}.</p>` : ""}</div>`;
  view.querySelectorAll(".upw button").forEach((b) => b.addEventListener("click", () => { upWin = b.dataset.w; upsets().then(addShareIcons); }));
  view.querySelectorAll(".ups button").forEach((b) => b.addEventListener("click", () => { upSort = b.dataset.s; upsets().then(addShareIcons); }));
}

async function records() {
  const L = await J(LF()), s = (L && L.single) || {};
  const box = (title, arr, fmt) => `<div class="card"><h3>${title}</h3><div class="scroll"><table><tbody>${(arr || []).map((r, i) => `<tr><td class="l">${i + 1}. ${fmt(r)}</td><td class="hi">${r[0]}</td></tr>`).join("")}</tbody></table></div></div>`;
  const pl = (r) => `<a href="#/p/${r[1]}">Player #${r[1]}</a> · <a href="#/g/${r[2]}">game ${r[2]}</a> <span class="who">${esc(r[3])}</span>`;
  view.innerHTML = `<section class="hero"><div><h1>Single-game records</h1><p class="sub">${esc(S.name)} · ${modeLabel()}. Streaks are on <a href="#/hot">🔥 Hot</a>.</p></div></section>
  <section class="grid">${box("Most hits", s.h, pl)}${box("Most home runs", s.hr, pl)}${box("Most RBI", s.rbi, pl)}${box("Most strikeouts by a pitcher", s.ka, pl)}${box("Most runs in a game (both clubs)", s.runs, (r) => `<a href="#/g/${r[2]}">game ${r[2]}</a> <span class="who">${esc(r[3])}</span>`)}${box("Fastest pitches (mph)", s.fast, (r) => `<a href="#/p/${r[1]}">Player #${r[1]}</a> · <a href="#/g/${r[2]}">game ${r[2]}</a>`)}</section>`;
  // put names on the player links
  const nm = await names(); view.querySelectorAll('a[href^="#/p/"]').forEach((a) => { const id = +a.getAttribute("href").slice(4), n = nm.byId[id]; if (n) a.textContent = n[1]; });
}

async function glossary() {
  const sec = ([g, keys]) => `<section class="card"><h2>${esc(g)}</h2><dl class="gloss">${keys.map((k) => `<div><dt>${esc(k)}</dt><dd>${esc(GLOSS[k])}</dd></div>`).join("")}</dl></section>`;
  view.innerHTML = `<section class="hero"><div><h1>What the stats mean</h1><p class="sub">Every stat on Real Stats in plain words. Anywhere on the site, tap a stat name with a dotted underline to see what it means.</p></div></section>
  <section class="card"><h2>New to baseball stats? Start here</h2><dl class="gloss"><div><dt>Hitters</dt><dd>Look at <b>OPS+</b> first: 100 is average for his star tier and parks, above 100 is better. Then <b>AVG</b> (how often he gets a hit), <b>HR</b> (home runs) and <b>RBI</b> (runs he drove in).</dd></div><div><dt>Pitchers</dt><dd>Look at <b>RA9+</b> first: 100 is average, above 100 is better. <b>RA/9</b> is the runs he allows in a full game (lower is better).</dd></div><div><dt>Parks</dt><dd><b>PF</b> (park factor): 100 is a normal park, above 100 gives up more runs, below 100 fewer.</dd></div><div><dt>Lefties</dt><dd>An <span class="lh">L</span> next to a name means he bats left-handed.</dd></div><div><dt>The "+" stats</dt><dd>OPS+ and RA9+ compare a player with others at the same star tier and parks, so an 8★ hitter isn't flattered by playing 5★ clubs. That's the "no stat padding" part.</dd></div></dl></section>
  <div class="glgrid">${GLOSS_GROUPS.map(sec).join("")}</div>
  <section class="card"><h2>Which games count</h2><p>Pick at the top: Good matches (both clubs at the same star rating, as SmallBall marks them; the default), Good matches+ (good matches plus clubs within 1★, star ratings in tenths, e.g. 8.5★ vs 7.5★), or All games, and Pro League only. Box scores don't record stolen bases, runs scored per batter, earned runs or where a ball was hit, so those aren't here.</p><p class="sub">wOBA's run values this season: single ${X.lw ? X.lw.b1 : "—"}, double ${X.lw ? X.lw.b2 : "—"}, triple ${X.lw ? X.lw.b3 : "—"}, home run ${X.lw ? X.lw.hr : "—"}, walk ${X.lw ? X.lw.bb : "—"} runs.</p></section>`;
}

// ---------- names (search) ----------
async function names() {
  if (NAMES) return NAMES;
  const f = await J(SD + "names.json"); const list = (f && f.p) || [];
  NAMES = { list, byId: Object.fromEntries(list.map((r) => [r[0], r])) }; return NAMES;
}

// ---------- 🧪 Advanced search (Slip, Dec 16: "Small ballers are gonna get in the weeds … give them an advanced option") ----------
// Pick a stat, split it one way, filter, sort. Every number comes from explore.json, so it follows the switches at the top
// (season, which games, league, club stars). Each stat lives in one table of that file: bat (park | batter hand |
// pitcher hand | star), team (park | star | home) or fld (position | star); the splits and filters on offer follow that.
const POS_ORDER = ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"];
const POS_NAME = { P: "Pitcher", C: "Catcher", "1B": "First base", "2B": "Second base", "3B": "Third base", SS: "Shortstop", LF: "Left field", CF: "Center field", RF: "Right field" };
// [key, label, source, value(z), fmt, higher is "more" note, sample(z) -> [n, unit]]
const ADV_STATS = [
  ["Batting", [
    ["avg", "Batting average (AVG)", "bat", (z) => z.avg, fmt3], ["obp", "On-base % (OBP)", "bat", (z) => z.obp, fmt3], ["slg", "Slugging (SLG)", "bat", (z) => z.slg, fmt3], ["ops", "OPS", "bat", (z) => z.ops, fmt3],
    ["iso", "Isolated power (ISO)", "bat", (z) => (z.slg != null ? z.slg - z.avg : null), fmt3], ["hr100", "Home runs per 100 at-bats", "bat", (z) => z.hr100, n1],
    ["b3_100", "Triples per 100 at-bats", "bat", (z) => (z.ab ? 100 * z.b3 / z.ab : null), n1], ["b2_100", "Doubles per 100 at-bats", "bat", (z) => (z.ab ? 100 * z.b2 / z.ab : null), n1],
    ["bbp", "Walk rate (BB%)", "bat", (z) => z.bbp, pct], ["kp", "Strikeout rate (K%)", "bat", (z) => z.kp, pct]]],
  ["Games", [
    ["rpg", "Runs a game (both clubs)", "team", (z) => z.both, n1], ["hrpg", "Home runs a game (both clubs)", "team", (z) => z.hrpg, n1], ["homeW", "Home clubs' win %", "team", (z) => z.homeW, pct]]],
  ["Fielding", [
    ["epg", "Errors a game", "fld", (z) => z.epg, fmt2], ["e100", "Errors per 100 chances", "fld", (z) => z.e100, n1], ["fpct", "Fielding % (FLD%)", "fld", (z) => z.fpct, fmt3],
    ["popg", "Putouts a game", "fld", (z) => z.popg, n1], ["apg", "Assists a game", "fld", (z) => z.apg, n1], ["dppg", "Double plays a game", "fld", (z) => z.dppg, fmt2]]],
];
const ADV = Object.fromEntries(ADV_STATS.flatMap(([, l]) => l.map((s) => [s[0], s])));
const SPLITS = { bat: [["none", "Nothing (one number)"], ["park", "Park"], ["L", "Batter's hand"], ["oL", "Pitcher's hand"], ["s", "Club star rating"]], team: [["none", "Nothing (one number)"], ["park", "Park"], ["s", "Club star rating"]], fld: [["pos", "Position"], ["s", "Club star rating"], ["none", "Nothing (one number)"]] };
function fldSum(f) {
  const z = { g: 0, po: 0, a: 0, e: 0, dp: 0 };
  for (const [key, c] of Object.entries(X.fld || {})) {
    const [pos, s, fl] = key.split("|"); if (!ok(+fl)) continue;
    if ((f.pos && pos !== f.pos) || (f.s != null && !f.s.includes(+s)) || (f.s == null && !inTier(+s, tier))) continue;
    z.g += c[0]; z.po += c[1]; z.a += c[2]; z.e += c[3]; z.dp += c[4];
  }
  const ch = z.po + z.a + z.e;
  return Object.assign(z, { ch, epg: z.g ? z.e / z.g : null, e100: ch ? 100 * z.e / ch : null, fpct: ch ? (z.po + z.a) / ch : null, popg: z.g ? z.po / z.g : null, apg: z.g ? z.a / z.g : null, dppg: z.g ? z.dp / z.g : null });
}
const advSum = (src, f) => (src === "bat" ? batSum(f) : src === "team" ? teamSum(f) : fldSum(f));
const advN = (src, z) => (src === "bat" ? [z.pa, "plate appearances", 500] : src === "team" ? [z.g / 2, "games", 30] : [z.ch, "chances", 200]);
function advanced(qs) {
  const P = new URLSearchParams(qs || ""), st = ADV[P.get("stat")] || ADV.ops, src = st[2];
  const by = SPLITS[src].some((x) => x[0] === P.get("by")) ? P.get("by") : SPLITS[src][1] ? SPLITS[src][src === "fld" ? 0 : 1][0] : "none";
  const fpk = P.get("pk") ? +P.get("pk") : null, fL = P.get("L") !== null && P.get("L") !== "" ? +P.get("L") : null, foL = P.get("oL") !== null && P.get("oL") !== "" ? +P.get("oL") : null;
  const fpos = P.get("pos") || "", fs = P.get("s") ? P.get("s").split(",").map(Number) : null, sort = P.get("sort") || "high";
  const base = Object.assign({}, src !== "fld" && fpk != null ? { pk: fpk } : {}, src === "bat" && fL != null ? { L: fL } : {}, src === "bat" && foL != null ? { oL: foL } : {}, src === "fld" && fpos ? { pos: fpos } : {}, fs ? { s: fs } : {});
  const buckets = by === "park" ? parkIds().map((p) => [park(p), { pk: p }, "#/park/" + p]) : by === "L" ? [["Left-handed batters", { L: 1 }], ["Right-handed batters", { L: 0 }]] : by === "oL" ? [["vs left-handed pitchers", { oL: 1 }], ["vs right-handed pitchers", { oL: 0 }]]
    : by === "s" ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => [s + "★ clubs", { s: [s] }]) : by === "pos" ? POS_ORDER.map((p) => [POS_NAME[p] + " (" + p + ")", { pos: p }]) : [["Everything that matches", {}]];
  let rows = buckets.map(([l, f, href]) => { const z = advSum(src, Object.assign({}, base, f)), v = st[3](z), [n, unit, small] = advN(src, z); return { l, href, v, n, unit, small: n < small }; }).filter((r) => r.n > 0 && r.v != null && isFinite(r.v));
  if (by !== "none" && sort !== "list") rows.sort((a, b) => (sort === "low" ? a.v - b.v : b.v - a.v));
  const all = advSum(src, base), allV = st[3](all), [allN, allU] = advN(src, all), mx = Math.max(...rows.map((r) => Math.abs(r.v))) || 1;
  const sel = (name, opts, val) => `<select name="${name}">${opts.map(([v, l]) => `<option value="${esc(String(v))}"${String(v) === String(val ?? "") ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
  const desc = [src === "bat" && fL != null ? (fL ? "left-handed batters" : "right-handed batters") : "", src === "bat" && foL != null ? (foL ? "vs left-handed pitchers" : "vs right-handed pitchers") : "", src !== "fld" && fpk != null ? "at " + park(fpk) : "", src === "fld" && fpos ? POS_NAME[fpos] : "", fs ? fs.join(", ") + "★ clubs" : ""].filter(Boolean).join(" · ");
  view.innerHTML = `<section class="hero"><div><h1>🧪 Advanced search</h1><p class="sub">Pick a stat, how to split it, and filters. Uses the switches at the top too (${esc(S.n === "all" ? "All time" : S.name)} · ${esc(modeLabel())} · ${esc(tierLabel())}). The link in your address bar saves this search, so you can share it.</p></div></section>
  <form class="card advf" id="advf">
    <label><span>Stat</span><select name="stat">${ADV_STATS.map(([g, l]) => `<optgroup label="${g}">${l.map((s) => `<option value="${s[0]}"${s === st ? " selected" : ""}>${esc(s[1])}</option>`).join("")}</optgroup>`).join("")}</select></label>
    <label><span>Split by</span>${sel("by", SPLITS[src], by)}</label>
    ${src !== "fld" ? `<label><span>Park</span>${sel("pk", [["", "Every park"]].concat(parkIds().map((p) => [p, park(p)])), fpk)}</label>` : `<label><span>Position</span>${sel("pos", [["", "Every position"]].concat(POS_ORDER.map((p) => [p, POS_NAME[p]])), fpos)}</label>`}
    ${src === "bat" ? `<label><span>Batter</span>${sel("L", [["", "Lefties and righties"], [1, "Left-handed"], [0, "Right-handed"]], fL)}</label><label><span>Pitcher</span>${sel("oL", [["", "Either hand"], [1, "Left-handed"], [0, "Right-handed"]], foL)}</label>` : ""}
    <label><span>Club stars</span>${sel("s", [["", "Use the switch at the top"]].concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => [s, s + "★ only"])).concat([["1,2,3,4", "1–4★"], ["5,6,7", "5–7★"], ["8,9,10", "8★ and up"]]), fs ? fs.join(",") : "")}</label>
    <label><span>Order</span>${sel("sort", [["high", "Highest first"], ["low", "Lowest first"], ["list", "Natural order"]], sort)}</label>
  </form>
  <div class="ans"><h2>${esc(st[1])}${by !== "none" ? " by " + esc((SPLITS[src].find((x) => x[0] === by) || [])[1] || "").toLowerCase() : ""}</h2>
  <p class="sub">${desc ? esc(desc) + " · " : ""}All together: <b>${st[4](allV)}</b> · sample ${n0(allN)} ${allU}${src === "fld" ? ` · "a game" = per club per game at that position` : src === "team" ? " · per game = both clubs together" : ""}</p>
  ${rows.length ? `<div class="cmp">${rows.map((r, i) => `<span>${r.href ? `<a href="${r.href}">${esc(r.l)}</a>` : esc(r.l)}</span><div class="bar${i === 0 && by !== "none" ? " me" : ""}" data-n="${n0(r.n)} ${r.unit === "plate appearances" ? "PA" : r.unit === "games" ? "G" : "ch"}" style="width:${(100 * Math.abs(r.v) / mx).toFixed(1)}%"></div><b>${st[4](r.v)}${r.small ? " ⚠" : ""}</b>`).join("")}</div>
  <div class="scroll" style="margin-top:14px"><table><thead><tr><th class="l">${by === "none" ? "" : esc((SPLITS[src].find((x) => x[0] === by) || [])[1] || "")}</th><th>${esc(st[1])}</th><th>Sample</th></tr></thead><tbody>${rows.map((r) => `<tr><td class="l">${r.href ? `<a href="${r.href}">${esc(r.l)}</a>` : esc(r.l)}</td><td>${st[4](r.v)}</td><td class="${r.small ? "muted" : ""}">${n0(r.n)} ${r.unit}${r.small ? " ⚠ small" : ""}</td></tr>`).join("")}</tbody></table></div>` : `<p class="sub">Nothing matches those filters yet.</p>`}
  <p class="sub">⚠ = small sample (under ${src === "bat" ? "500 plate appearances" : src === "team" ? "30 games" : "200 chances"}): treat as loose.</p></div>`;
  $("#advf").addEventListener("change", (e) => {
    const fd = new FormData($("#advf")), out = new URLSearchParams();
    for (const [k, v] of fd) if (v !== "") out.set(k, v);
    if (e.target.name === "stat") { const ns = ADV[out.get("stat")]; if (ns && ns[2] !== src) { ["by", "pk", "L", "oL", "pos"].forEach((k) => out.delete(k)); } }
    location.hash = "#/adv/" + out.toString();
  });
}

// ---------- the question box ----------
// 🔎 stats the search box knows by name (Slip, Dec 16: "I asked walks per park and nothing came up"). Counting stats
// show per game (both clubs) plus a rate; rate stats show the rate. [key, words, name, per-game?, rate name, rate fn, fmt]
const MET = [
  ["bb", /\bwalks?\b|\bbbs?\b|base on balls|\bwalked\b/, "Walks", 1, "of plate appearances (BB%)", (b) => b.bbp, pct],
  ["k", /strike ?outs?|\bks\b|\bk\b|whiffs?|punch ?outs?/, "Strikeouts", 1, "of plate appearances (K%)", (b) => b.kp, pct],
  ["b3", /triples?\b|\b3bs?\b/, "Triples", 1, "per 100 at-bats", (b) => (b.ab ? 100 * b.b3 / b.ab : null), n1],
  ["b2", /doubles?\b|\b2bs?\b/, "Doubles", 1, "per 100 at-bats", (b) => (b.ab ? 100 * b.b2 / b.ab : null), n1],
  ["h", /\bhits\b/, "Hits", 1, "batting average (AVG)", (b) => b.avg, fmt3],
  ["ops", /\bops\b/, "OPS", 0, "", (b) => b.ops, fmt3],
  ["obp", /\bobp\b|on.base/, "On-base % (OBP)", 0, "", (b) => b.obp, fmt3],
  ["slg", /\bslg\b|slugging/, "Slugging (SLG)", 0, "", (b) => b.slg, fmt3],
  ["avg", /batting average|\bavg\b|\bbatting avg\b/, "Batting average (AVG)", 0, "", (b) => b.avg, fmt3],
];
// fielding words → the Advanced search's fielding stats, split by position (fielding has no park in the data)
const FLD_MET = [[/\bfielding\b|\bfld\b/, "fpct"], [/\berrors?\b|\bboot|\bmuffs?\b/, "epg"], [/double plays?|\bdps?\b|twin killings?/, "dppg"], [/putouts?/, "popg"], [/\bassists?\b/, "apg"]];
const metOf = (s) => MET.find((m) => m[1].test(s));
const metVal = (m, b, t) => (m[3] ? (t.g ? b[m[0]] / (t.g / 2) : null) : m[5](b));
const PARK_WORDS = () => Object.entries(PARKS).map(([id, n]) => [+id, n.toLowerCase().replace(/[^a-z ]/g, "")]);
export function parse(q) {
  const s = " " + q.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9★\- ]/g, " ").replace(/\s+/g, " ") + " ";
  const f = {};
  // park: a word that starts a park's name (4+ letters), e.g. "cent", "brick", "jurassic"
  for (const [id, n] of PARK_WORDS()) {
    const words = n.split(" ").filter((w) => !["park", "field", "stadium"].includes(w)); const whole = n.replace(/ /g, "");
    if (s.includes(" " + whole) || words.some((w) => s.split(" ").some((t) => t.length >= 4 && w.startsWith(t)))) { f.pk = id; break; }
  }
  const vsL = /(vs|versus|against|facing|off)( a| the)? (lefty|lefties|left handed|left-handed|lhp|southpaw)/.test(s) || /\blhp\b|lefty pitch|left handed pitch|left-handed pitch|southpaws?\b/.test(s);
  const vsR = /(vs|versus|against|facing|off)( a| the)? (righty|righties|right handed|right-handed|rhp)/.test(s) || /\brhp\b|righty pitch|right handed pitch|right-handed pitch/.test(s);
  if (vsL) f.oL = 1; else if (vsR) f.oL = 0;
  const s2 = s.replace(/(vs|versus|against|facing|off)( a| the)? (lefty|lefties|left handed|left-handed|lhp|southpaws?|righty|righties|right handed|right-handed|rhp)( pitchers?| pitching)?/g, " ");
  if (/\b(lefties|lefty|left handed|left-handed|lhb)\b/.test(s2)) f.L = 1; else if (/\b(righties|righty|right handed|right-handed|rhb)\b/.test(s2)) f.L = 0;
  const st = s.match(/(\d{1,2})\s*(?:-|to)\s*(\d{1,2})\s*(?:★|stars?|\*)/) || s.match(/(\d{1,2})\s*(?:★|stars?|\*)/);
  if (st) { const a = +st[1], b = st[2] ? +st[2] : a; f.s = []; for (let i = Math.min(a, b); i <= Math.max(a, b); i++) f.s.push(i); }
  if (/\b(home win|home field|home team|home clubs?)\b/.test(s)) f.ask = "home";
  else if (/\b(runs?|scor)/.test(s)) f.ask = "runs";
  if (/\b(best|worst|which|rank|most|fewest)\b.*\bparks?\b|\bparks?\b.*\b(best|worst|most)\b/.test(s)) f.rank = /home run|homer|\bhr\b|dinger/.test(s) ? "hr" : /lefty|lefties/.test(s) ? "lefty" : "runs";
  if (/home run|homer|\bhr\b|dinger/.test(s) && !f.ask) f.ask = "hr";
  const fm = FLD_MET.find((x) => x[0].test(s)); if (fm) { f.fld = fm[1]; f.any = true; return f; }
  const mt = !/home run|homer|\bhr\b|dinger/.test(s) && !(f.ask === "runs" && /\baverage\b/.test(s)) && metOf(s);
  if (mt) { f.m = mt; if (f.ask === "runs" && !/\bruns\b/.test(s)) f.ask = null; if (f.pk == null && /\bparks?\b|\bballparks?\b|\bstadiums?\b|\bwhere\b/.test(s)) { f.rank = "m"; } }
  f.ids = (q.match(/\b\d{3,8}\b/g) || []).map(Number);
  f.any = f.pk != null || f.L != null || f.oL != null || f.s || f.ask || f.rank || f.m;
  return f;
}
async function answer(q) {
  q = q || ""; $("#q").value = q; $("#qx").style.display = q ? "block" : "none";
  const f = parse(q), parts = [];
  const filt = (o) => Object.assign({}, f.pk != null ? { pk: f.pk } : {}, f.L != null ? { L: f.L } : {}, f.oL != null ? { oL: f.oL } : {}, f.s ? { s: f.s } : {}, o || {});
  const where = [f.L === 1 ? "Left-handed batters" : f.L === 0 ? "Right-handed batters" : "All batters", f.oL === 1 ? "vs left-handed pitchers" : f.oL === 0 ? "vs right-handed pitchers" : "", f.pk != null ? "at " + park(f.pk) : "", f.s ? "at " + (f.s.length > 1 ? f.s[0] + "–" + f.s[f.s.length - 1] : f.s[0]) + "★" : tier !== "all" ? "at " + tierLabel() : ""].filter(Boolean).join(" ");
  if (f.fld) {
    const qs = "stat=" + f.fld + "&by=" + (/\b(stars?|tiers?)\b/.test(q.toLowerCase()) && !/position/.test(q.toLowerCase()) ? "s" : "pos") + (f.s ? "&s=" + f.s.join(",") : "");
    location.replace("#/adv/" + qs); return;
  }
    if (f.rank === "m") {
    const m = f.m, rows = parkIds().map((p) => { const t = teamSum(Object.assign({ pk: p }, f.s ? { s: f.s } : {})), b = batSum(Object.assign({ pk: p }, f.L != null ? { L: f.L } : {}, f.oL != null ? { oL: f.oL } : {}, f.s ? { s: f.s } : {})); return { p, t, b, v: metVal(m, b, t), r: m[3] ? m[5](b) : null }; }).filter((r) => r.t.g >= 20 && r.v != null);
    const most = !/\b(fewest|least|lowest|worst)\b/.test(q.toLowerCase()); rows.sort((a, b) => (most ? b.v - a.v : a.v - b.v));
    const mx = Math.max(...rows.map((r) => r.v)) || 1, fm = m[3] ? n1 : m[6], who = f.L === 1 ? "lefty batters" : f.L === 0 ? "righty batters" : "";
    const lg = batSum(Object.assign({}, f.L != null ? { L: f.L } : {}, f.oL != null ? { oL: f.oL } : {}, f.s ? { s: f.s } : {})), lt = teamSum(f.s ? { s: f.s } : {});
    parts.push(`<div class="ans"><h2>${esc(m[2])}${m[3] ? " a game" : ""}${who ? " by " + who : ""}, park by park</h2><p class="sub">${n0(rows.reduce((t, r) => t + r.t.g, 0) / 2)} games · ${n0(rows.reduce((t, r) => t + r.b.pa, 0))} plate appearances · ${f.s ? "At " + f.s.join(", ") + "★" : tierLabel()} · ${esc(modeLabel())} · parks with 10+ games${m[3] ? " · per game = both clubs together" : ""}</p>
    <div class="cmp">${rows.map((r, i) => `<a href="#/park/${r.p}">${esc(park(r.p))}</a><div class="bar${i === 0 ? " me" : ""}" data-n="${n0(r.t.g / 2)} G" title="${n0(r.t.g / 2)} games, ${n0(r.b.pa)} plate appearances" style="width:${(100 * r.v / mx).toFixed(1)}%"></div><b>${fm(r.v)}</b>`).join("")}</div>
    <p class="sub">Every park together: <b>${fm(metVal(m, lg, lt))}</b>${m[3] ? " a game" : ""}${m[3] && m[4] ? ` · ${m[6](m[5](lg))} ${esc(m[4])}` : ""}.</p>
    ${m[3] && m[4] ? `<div style="margin-top:10px" class="scroll"><table><thead><tr><th class="l">Park</th><th>Games</th><th>${esc(m[2])} a game</th><th class="l">${esc(m[4])}</th></tr></thead><tbody>${rows.map((r) => `<tr><td class="l"><a href="#/park/${r.p}">${esc(park(r.p))}</a></td><td>${n0(r.t.g / 2)}</td><td>${n1(r.v)}</td><td class="l">${m[6](r.r)}</td></tr>`).join("")}</tbody></table></div>` : ""}</div>`);
  } else if (f.rank) {
    const ids = parkIds(), rows = ids.map((p) => { const t = teamSum(Object.assign({ pk: p }, f.s ? { s: f.s } : {})), b = batSum(Object.assign({ pk: p }, f.L != null ? { L: f.L } : f.rank === "lefty" ? { L: 1 } : {}, f.s ? { s: f.s } : {})); return { p, t, b, pf: parkFactor(p, f.rank === "hr" ? "hr" : "r") }; }).filter((r) => r.t.g >= 20);
    rows.sort((a, b) => (f.rank === "hr" ? b.t.hrpg - a.t.hrpg : f.rank === "lefty" ? b.b.ops - a.b.ops : b.t.both - a.t.both));
    const v = (r) => (f.rank === "hr" ? r.t.hrpg : f.rank === "lefty" ? r.b.ops : r.t.both), mx = Math.max(...rows.map(v)) || 1;
    parts.push(`<div class="ans"><h2>${f.rank === "hr" ? "Home runs a game" : f.rank === "lefty" ? "Lefty batters' OPS" : "Runs a game"}, park by park</h2><p class="sub">${f.rank === "lefty" ? n0(rows.reduce((t, r) => t + r.b.pa, 0)) + " lefty plate appearances" : n0(rows.reduce((t, r) => t + r.t.g, 0) / 2) + " games"} · ${f.s ? "At " + f.s.join(", ") + "★" : tierLabel()} · ${esc(modeLabel())} · parks with 10+ games</p>
    <div class="cmp">${rows.map((r, i) => `<a href="#/park/${r.p}">${esc(park(r.p))}</a><div class="bar${i === 0 ? " me" : ""}" data-n="${f.rank === "lefty" ? n0(r.b.pa) + " PA" : n0(r.t.g / 2) + " G"}" title="${f.rank === "lefty" ? n0(r.b.pa) + " plate appearances" : n0(r.t.g / 2) + " games"}" style="width:${(100 * v(r) / mx).toFixed(1)}%"></div><b>${f.rank === "lefty" ? fmt3(v(r)) : n1(v(r))}</b>`).join("")}</div></div>`);
  } else if (f.ask === "runs" || f.ask === "home") {
    const t = teamSum(filt()), base = teamSum(f.s ? { s: f.s } : {});
    parts.push(`<div class="ans"><h2>${f.ask === "home" ? "Home clubs win " + pct(t.homeW) : n1(t.both) + " runs a game"}${f.pk != null ? " at " + esc(park(f.pk)) : ""}</h2><p class="sub">${n0(t.g / 2)} games · ${esc(modeLabel())}${f.s ? " at " + f.s.join(", ") + "★" : " · " + tierLabel()}</p>
    <div class="kpis" style="margin-top:12px"><div class="kpi hot"><b>${n1(t.both)}</b><span>runs a game (both clubs)</span></div><div class="kpi"><b>${n1(t.rpg)}</b><span>runs per club</span></div><div class="kpi"><b>${n1(t.hrpg)}</b><span>homers a game</span></div><div class="kpi"><b>${pct(t.homeW)}</b><span>home clubs win</span></div>${f.pk != null ? `<div class="kpi"><b>${parkFactor(f.pk, "r") ?? "—"}</b><span>park factor</span></div>` : ""}</div>
    ${f.pk != null ? `<p class="sub">Everywhere at the same tiers: ${n1(base.both)} runs a game, home clubs win ${pct(base.homeW)}. <a href="#/park/${f.pk}">More about ${esc(park(f.pk))} →</a></p>` : ""}</div>`);
  } else if (f.any) {
    const me = batSum(filt()), base = batSum(Object.assign({}, f.pk != null ? { pk: f.pk } : {}, f.s ? { s: f.s } : {})), lg = batSum(f.s ? { s: f.s } : {});
    const other = f.L != null ? batSum(Object.assign(filt(), { L: 1 - f.L })) : null;
    const rows = [[where, me]].concat(other ? [[(f.L ? "Right" : "Left") + "-handed batters, same filters", other]] : []).concat(f.pk != null ? [["Everyone at " + park(f.pk), base]] : []).concat([["Everyone, all parks", lg]]);
    const mx = Math.max(...rows.map(([, z]) => z.ops || 0)) || 1;
    const mt = f.m, mtT = mt ? teamSum(Object.assign({}, f.pk != null ? { pk: f.pk } : {}, f.s ? { s: f.s } : {})) : null;
    const head = mt ? (mt[3] ? `${esc(mt[2])}: ${n1(metVal(mt, me, mtT))} a game${f.pk != null ? " at " + esc(park(f.pk)) : ""}${mt[4] ? `, ${mt[6](mt[5](me))} ${esc(mt[4])}` : ""}` : `${esc(where)}: ${mt[6](mt[5](me))} ${esc(mt[2])}`) : `${esc(where)}: ${fmt3(me.avg)} AVG, ${fmt3(me.ops)} OPS`;
    parts.push(`<div class="ans"><h2>${head}</h2>${mt && mt[3] ? `<p class="sub">${esc(where)} · per game = both clubs together</p>` : ""}<p class="sub">${n0(me.pa)} plate appearances · ${esc(modeLabel())}${f.s ? "" : " · " + tierLabel()}</p>
    <div class="cmp">${rows.map(([l, z], i) => `<span>${esc(l)}</span><div class="bar${i === 0 ? " me" : ""}" data-n="${n0(z.pa)} PA" title="${n0(z.pa)} plate appearances" style="width:${(100 * (z.ops || 0) / mx).toFixed(1)}%"></div><b>${fmt3(z.ops)}</b>`).join("")}</div>
    <div style="margin-top:14px">${batTable(rows)}</div></div>`);
  }
  // players and clubs by name or number
  const nm = await names(), words = q.toLowerCase().trim();
  if (words.length >= 3) {
    const hitsP = nm.list.filter((r) => String(r[1]).toLowerCase().includes(words) || f.ids.includes(r[0])).slice(0, 12);
    const hitsC = Object.entries(CLUBS).filter(([t, c]) => f.ids.includes(+t) || String(c[0]).toLowerCase().includes(words) || String((OWN[t] && OWN[t].o) || "").toLowerCase() === words).slice(0, 12);
    if (hitsP.length || hitsC.length) parts.push(`<div class="grid">${hitsP.length ? `<div class="card"><h3>Players</h3><div class="scroll"><table><tbody>${hitsP.map((r) => `<tr><td class="l">${pname(r[0], r[1], r[3])}</td><td class="l">${club(r[2])}</td></tr>`).join("")}</tbody></table></div></div>` : ""}${hitsC.length ? `<div class="card"><h3>Clubs</h3><div class="scroll"><table><tbody>${hitsC.map(([t, c]) => `<tr><td class="l">${club(t)}</td><td class="l who">${esc(c[0])}</td><td>${c[3]}-${c[4]}</td></tr>`).join("")}</tbody></table></div></div>` : ""}</div>`);
  }
  const miss = !parts.length;
  if (!parts.length) parts.push(`<div class="ans"><h2>No answer for that one yet</h2><p class="sub">Try a park (BrickYard, Centennial), lefties or righties, "vs left-handed pitchers", a star tier (9 stars, 5-7 stars), "runs", "home runs", "walks", "strikeouts", "triples", "home win %", "walks per park", "best park for…", or a player's name or club ID. Or build the question yourself in <a href="#/adv/">🧪 Advanced search</a>.</p>
    <form class="missf" id="missf"><p class="sub"><b>Help the search get smarter.</b> Questions that find nothing are saved (just the words, never who asked) so we can teach the search new ones. Want to add what you were looking for?</p>
    <input id="missn" maxlength="500" placeholder="Optional: what were you hoping to see?" aria-label="What were you hoping to see"><input id="misshp" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true"><button type="submit">📨 Send this question</button><span id="missm" class="sub" role="status"></span></form></div>`);
  view.innerHTML = `<section class="hero"><div><p class="sub">You asked</p><h1>${esc(q)}</h1></div></section>${parts.join("")}`;
  if (miss) missLog(q);
}
// 🔎 searches that found nothing go to the bot so they can be taught (Slip, Dec 16). Only the words and the switches, once
// per question per visit; "Send this question" adds an optional note. Reviewed on realstats/misses/.
const MISS_API = "https://smallball-bot.bamafan425.workers.dev/realstats/miss", missSeen = new Set();
const missSw = () => [S && S.n === "all" ? "all" : "s" + (S && S.n), match, league, tier].join(" ");
const missPost = (o) => fetch(MISS_API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(o) }).then((r) => r.json()).catch(() => ({ error: "Couldn't reach the server. Try again in a bit." }));
function missLog(q) {
  const k = q.toLowerCase().trim();
  if (!missSeen.has(k)) { missSeen.add(k); missPost({ do: "miss", q, sw: missSw() }); }
  const f = $("#missf"); if (!f) return;
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); const b = f.querySelector("button"), m = $("#missm"); b.disabled = true; m.textContent = "Sending…";
    const r = await missPost({ do: "send", q, note: $("#missn").value, sw: missSw(), hp: $("#misshp").value });
    if (r && r.ok) { m.textContent = "✓ Sent. Thank you! We read every one."; $("#missn").disabled = true; } else { m.textContent = (r && r.error) || "Couldn't send. Try again."; b.disabled = false; }
  });
}

// suggestions while typing (players and clubs), Enter = ask
{
  const q = $("#q"), sug = $("#sug"); let t = null;
  $("#askf").addEventListener("submit", (e) => { e.preventDefault(); sug.style.display = "none"; const v = q.value.trim(); if (v) location.hash = "#/q/" + encodeURIComponent(v); });
  $("#ex").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { location.hash = "#/q/" + encodeURIComponent(b.textContent); }));
  const qx = $("#qx");
  const clear = () => { q.value = ""; qx.style.display = "none"; sug.style.display = "none"; if (/^#\/?q\//.test(location.hash)) location.hash = "#/"; q.focus(); };
  qx.addEventListener("click", clear);
  q.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); clear(); } });
  q.addEventListener("input", () => { qx.style.display = q.value ? "block" : "none"; clearTimeout(t); t = setTimeout(async () => {
    const v = q.value.trim().toLowerCase(); if (v.length < 3 || !S) { sug.style.display = "none"; return; }
    const nm = await names(), ps = nm.list.filter((r) => String(r[1]).toLowerCase().includes(v)).slice(0, 6), cs = Object.entries(CLUBS).filter(([id, c]) => id.startsWith(v) || String(c[0]).toLowerCase().includes(v)).slice(0, 4);
    const items = ps.map((r) => `<a href="#/p/${r[0]}"><span>${esc(r[1])}${lefty(r[3])}</span><small>player · #${r[2]}</small></a>`).concat(cs.map(([id, c]) => `<a href="#/c/${id}"><span>${esc(c[0])}</span><small>club · #${id}</small></a>`));
    sug.innerHTML = items.join("") + `<a href="#/q/${encodeURIComponent(q.value.trim())}"><span>Ask: “${esc(q.value.trim())}”</span><small>stats</small></a>`; sug.style.display = "block";
  }, 150); });
  sug.addEventListener("click", () => { sug.style.display = "none"; });
  document.addEventListener("click", (e) => { if (!e.target.closest(".ask")) sug.style.display = "none"; });
}
boot();
