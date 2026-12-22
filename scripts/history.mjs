// 🧬 Team History robot (Slip, Dec 22: "see where your team has been and owners before it"): builds docs/history/ for
// smallball.club/history/.
//   docs/history/base.json      the last owner we saw for each club on the page (its own memory; don't hand-edit)
//   docs/history/handoffs.json  every change of owner we have seen, oldest first. Never reset: SmallBall keeps no such list.
//   docs/history/find/      name search for the wizard (#mine): fingerprint of an owner name or club name -> account or club numbers
//   docs/history/clubs.json     the page's data, rebuilt from the two above + docs/seasons/ + docs/records/champions.js
// Which clubs: Pro League 1 champions (hogziller's list), every club in the season standings (484 on), and any club
// that changed owners.
// Rules: a changed owner NAME alone is never called a handoff (people rename). Only a changed ACCOUNT is. A club number
// can be reissued to a brand-new club, so old records only count for a club founded before the November 2026 relaunch.
// Owner names follow Slip's rule (real first + last name = first name only). Raw names are only compared as hashes.
//   node scripts/history.mjs [--lookup 40]                      every 30 min (Player leaders robot)
//   node scripts/history.mjs --snap new.tsv --prev old.tsv      weekly, every club in SmallBall (owners-old.yml)
import fs from "fs";
import crypto from "crypto";
import path from "path";
import { ownerName } from "./owners.mjs";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const DOCS = arg("docs", "docs"), DIR = path.join(DOCS, "history"), BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const readJ = (p, d) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch (_) { return d; } };
const RELAUNCH = "2026-11-15";

// ---------- names ----------
// The old champions list was checked by hand for the Record Book: these handles look like real names but aren't.
const HANDLE = /^(c ret|sure|bat|parnassus|the|old|big|patty|salvage|fearless|new|stan|lil|mr|tza|sphere|tim's|pvt|xst|country|tight|sonic|dan|ice|sb)\b/i;
export const champName = (s) => { const t = String(s || "").replace(/\s*\([^)]*\)\s*$/, "").trim(); return HANDLE.test(t) ? t : safeName(t); };
// "-XsT-Slip", "~Pvt~Ross", "Slip -XsT-" are the same owner with a clan tag on.
export const norm = (s) => { const t = String(s || "").normalize("NFKC").toLowerCase().trim(), u = t.replace(/^[-~*]+[^-~*\s]{1,6}[-~*]+(?=\S)/, "").replace(/\s*[-~*][^-~*\s]{1,6}[-~*]$/, ""); return (u || t).replace(/[\s_.\-~*]+/g, "") || t; };
// Names we know are one person: Dr.Trywheel became trywheel (same account), and "New Standard is N*S" (Benton, Dec 22).
const SAME = { drtrywheel: "trywheel", newstandard: "ns" };
export const hash = (s) => { const n = norm(s); return crypto.createHash("sha256").update("owner|" + (SAME[n] || n)).digest("hex").slice(0, 10); };
export const clubHash = (s) => crypto.createHash("sha256").update("club|" + norm(s)).digest("hex").slice(0, 10);
// The wizard's name search, split in 256 small files so a visitor only loads the ones their names point at.
// Each entry is [how many in all, then up to 12 numbers: accounts with an awake club first, then lowest (oldest)]. No names are stored, only fingerprints.
export function finder(snap, alias) {
  const o = {}, c = {}, add = (m, h, id) => (m[h] = m[h] || new Set()).add(+id), up = new Set([...snap.values()].filter((r) => !r.asleep).map((r) => +r.k)), blank = new Set([clubHash("no name"), clubHash("")]);
  for (const [id, r] of snap) { if (r.nick && r.nick !== "Unnamed owner") add(o, r.h || hash(r.nick), r.k); const h = clubHash(r.name); if (r.name && !blank.has(h)) add(c, h, id); }
  for (const [k, hs] of Object.entries(alias)) for (const h of hs) add(o, h, k);   // names an account used before, as far as we've seen
  const F = Array.from({ length: 256 }, () => ({ o: {}, c: {} }));
  for (const [w, m] of [["o", o], ["c", c]]) for (const h of Object.keys(m).sort()) { const L = [...m[h]].sort((a, b) => (w === "o" ? up.has(b) - up.has(a) : 0) || a - b); F[parseInt(h.slice(0, 2), 16)][w][h] = [L.length, ...L.slice(0, 12)]; }
  // SmallBall's owner page reads a number as an account first (even an account with no clubs left), so say who has each club: x = club -> account.
  for (const f of F) f.x = {};
  for (const [id, r] of snap) if (r.k !== id) F[id % 256].x[id] = +r.k;
  return F;
}
// The first-name rule cuts this handle to one letter.
const SHOW = { 83283: "C Ret" };
// Team History reaches back to every old account, so it is stricter than ownerName(): a real name dressed up with a clan tag, a
// nickname, a title or a number ("Ann Lee (XY)", "Ann "Ace" Lee", "Coach Ann Lee") is cut to the first name too. When in doubt it
// cuts. The bot's histName() is the same code: change both.
const ART = /^(the|a|an|el|la|los|las|le|da|de|del|der|team|club)$/i, TTL = /^(mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|mister|uncle|aunt|papa|mama|doc)\.?$/i;
export function safeName(s) {
  let t = String(s || "").replace(/\s+/g, " ").trim(); const cut = ownerName(t); if (cut !== t) return cut;
  if (/\s(and|&|\/|aka)\s|,/i.test(t) && !ART.test(t.split(" ")[0])) {   // "Ann Lee and Bo Ray", "Lee, Ann", "Ann Lee, Jr."
    const p = t.split(/\s*,\s*(?:and\s+)?|\s+(?:and|&|\/|aka)\s+/i).filter((x) => x && !/^(jr|sr|esq|ii|iii)\.?$/i.test(x));
    return p.length === 2 && /^[^,&]+,[^,&]+$/.test(t) && p.every((x) => !x.includes(" ")) ? p[1] : p.map((x) => safeName(x)).join(" & ") || t;
  }
  t = t.replace(/\s*[([{]([^)\]}]*)[)\]}]?/g, (m, x) => (ownerName(x.trim()) !== x.trim() ? "" : m)).trim() || t;   // "Ace (Ann Lee)" -> "Ace"
  if (/[([{][^)\]}]*$/.test(t)) t = t.replace(/\s*[([{][^)\]}]*$/, "") || t;   // a bracket nobody closed
  const core = t.replace(/[([{][^)\]}]*[)\]}]?/g, " ").replace(/"+[^"]*\s?[^"]*"+(?=\s|$)/g, " ").replace(/(^|\s)[-~*|=]+[^\s]{1,8}[-~*|=]+(?=\s|$)/g, " ");
  const w = core.split(/\s+/).filter((x) => /\p{L}/u.test(x)); if (w.length < 2 || ART.test(w[0])) return t;
  return TTL.test(w[0]) ? (w.length > 2 ? w[0] + " " + w[1] : t) : w[0];
}
// Some owners typed an email address as their name: never show it.
export const shown = (n) => (n === "Unnamed owner" || /\S@\S+\.\S/.test(String(n)) ? "Unnamed owner" : safeName(n));
// Every file we publish goes through this: an owner's name as people may see it, plus a fingerprint of the full one when it
// was cut (owner_h), so Team History and the Honor List can still tell two owners with the same first name apart.
export function tidyOwners(o) {
  if (Array.isArray(o)) o.forEach(tidyOwners);
  else if (o && typeof o === "object") {
    for (const v of Object.values(o)) if (v && typeof v === "object") tidyOwners(v);
    if (typeof o.owner_nick === "string") { const raw = o.owner_nick, n = shown(raw); if (n && n !== raw) { o.owner_nick = n; if (!o.owner_h) o.owner_h = hash(raw); } }
  }
  return o;
}

// ---------- what we remember ----------
export function see(M, id, o, at) {   // o = { k: account, nick, name, f: founded, titles, top, asleep }
  const p = M.base[id], h = o.cut || hash(o.nick), key = String(o.k);
  if (p && p.k !== key) {
    const last = M.log.filter((x) => x.c === +id).at(-1);
    if (!last || last.to !== key) M.log.push({ c: +id, at, from: p.k, fn: p.n, fh: p.h, to: key, tn: shown(o.nick), th: h, was: p.name, now: o.name || p.name });
  }
  const b = Object.assign({}, p, { k: key, n: shown(o.nick), h, name: o.name || (p && p.name) || "" });
  for (const x of ["f", "titles", "top", "asleep", "since"]) if (o[x] != null) b[x] = o[x]; else if (x === "since" && p && p.k !== key) delete b.since;
  M.base[id] = b;
  const a = M.alias[key] = M.alias[key] || []; if (!a.includes(h)) a.push(h);
}

// ---------- the page's data ----------
export function build({ base, log, alias, seasons, champs }) {
  const cur = seasons.at(-1), EV = {}, put = (id, e) => (EV[id] = EV[id] || []).push(e);
  const keysOf = {}; for (const [k, hs] of Object.entries(alias)) for (const h of hs) (keysOf[h] = keysOf[h] || new Set()).add(k);
  const only = (h) => (keysOf[h] && keysOf[h].size === 1 ? [...keysOf[h]][0] : null);
  const seasonAt = (d) => { const t = Date.parse(d); let n = seasons[0].n; for (const s of seasons) if (t >= Date.parse(s.opened) - 864e5) n = s.n; return n; };
  for (const c of champs) put(c.id, { s: c.s, ord: 0, h: c.h || hash(c.tr), n: champName(c.tr), name: c.name, title: 1, src: "champs", blank: !c.tr });
  for (const S of seasons) for (const r of S.rows) if (r.owner_nick) put(r.team_id, { s: S.n, ord: 1, h: r.owner_h || hash(r.owner_nick), h2: hash(ownerName(r.owner_nick)), n: shown(r.owner_nick), name: r.name, src: "season", key: only(r.owner_h || hash(r.owner_nick)) });
  for (const x of log) { const s = seasonAt(x.at); put(x.c, { s, ord: 2, key: x.from, h: x.fh, n: x.fn, name: x.was, src: "log" }); put(x.c, { s, ord: 3, key: x.to, h: x.th, n: x.tn, name: x.now, src: "log", at: x.at }); }
  const out = {};
  for (const id of new Set([...Object.keys(EV), ...log.map((x) => String(x.c))])) {
    const b = base[id], fresh = !!(b && b.f && b.f >= RELAUNCH), all = (EV[id] || []).slice();
    const old = fresh ? all.filter((e) => e.src === "champs") : [], ev = fresh ? all.filter((e) => e.src !== "champs") : all;
    // Season standings only say who had the club at the end; when the log has that season, the log knows better.
    const logS = new Set(ev.filter((e) => e.src === "log").map((e) => e.s));
    const E = ev.filter((e) => !(e.src === "season" && logS.has(e.s)));
    if (b) E.push({ s: cur.n, ord: 4, key: b.k, h: b.h, n: b.n, name: b.name, src: "now" });
    E.sort((x, y) => x.s - y.s || x.ord - y.ord);
    const same = (c, e) => (c.key && e.key ? c.key === e.key : c.hs.has(e.h) || (e.h2 && c.hs.has(e.h2)) || (c.key && (alias[c.key] || []).includes(e.h)) || (e.key && [...c.hs].some((h) => (alias[e.key] || []).includes(h))));
    const ch = [];
    for (const e of E) {
      if (e.blank) { const c = ch.at(-1); if (c) { c.t.push(e.s); c.b = e.s; } continue; }
      let c = ch.at(-1);
      if (!c || !same(c, e)) ch.push(c = { key: null, hs: new Set(), a: e.s, b: e.s, names: [], t: [], src: new Set() });
      c.key = c.key || e.key || null; c.hs.add(e.h); if (e.h2) c.hs.add(e.h2); c.w = SHOW[e.key] || e.n; c.b = e.s; c.src.add(e.src);
      if (e.name && c.names.at(-1) !== e.name) c.names.push(e.name);
      if (e.title) c.t.push(e.s); if (e.at) c.got = e.at; if (e.src === "now") c.now = 1;
    }
    if (!ch.length) continue;
    const rows = [], first = ch[0], used = {};
    const own = b && String(b.k) === String(id) && !fresh;
    ch.forEach((c, i) => {
      const p = ch[i - 1];
      if (p && !(c.got || (p.key && c.key && p.key !== c.key && p.b >= seasons[0].n))) rows.push(c.a - p.b > 1 ? { g: "between", a: p.b + 1, b: c.a - 1 } : { g: "name", a: p.b, b: c.a });
      let k = c.key ? "a" + c.key : "h" + [...c.hs][0]; used[k] = (used[k] || 0) + 1;
      const r = { w: c.w, o: k, id: k + (used[k] > 1 ? "-" + used[k] : ""), a: c.a, b: c.b, nm: c.names, src: [...c.src] };
      if (c.t.length) r.t = c.t; if (c.got) r.got = c.got; if (c.now) r.now = 1; if (c.now && own) r.own = 1;
      if (p && p.key && c.key && [...c.hs].some((h) => p.hs.has(h))) r.alt = 1;   // the same owner name on another account
      rows.push(r);
    });
    // Nothing known before the first record, for a club from the old game
    if (b && !fresh && b.f && !(own && ch.length === 1)) {
      const g = { g: "start", b: first.a };
      const d = b.since && +b.k >= 1000 ? (Date.parse(b.since) - Date.parse(b.f)) / 864e5 : 0;
      if (ch.length === 1 && d > 90) { g.likely = 1; g.since = b.since; }
      rows.unshift(g);
    }
    const c = { n: (b && b.name) || first.names.at(-1), ch: rows.reverse() };
    if (b) { if (b.f) c.f = b.f; if (b.top) c.top = b.top; if (b.asleep) c.z = 1; }
    if (old.length) c.old = old.map((e) => [e.s, e.name, e.n]);
    out[id] = c;
  }
  return out;
}

// ---------- files ----------
function seasonsOnDisk() {
  const dir = path.join(DOCS, "seasons");
  return fs.readdirSync(dir).filter((n) => /^\d+$/.test(n)).map(Number).sort((a, b) => a - b).map((n) => {
    const s = readJ(path.join(dir, String(n), "season.json"), null), st = readJ(path.join(dir, String(n), "standings.json"), {}), seen = new Set(), rows = [];
    for (const l of Object.values(st)) for (const r of (l && l.rows) || []) if (!seen.has(r.team_id)) { seen.add(r.team_id); rows.push(r); }
    return s && s.season && { n, opened: s.season.opened_at, rows };
  }).filter(Boolean);
}
function champions() {
  const m = fs.readFileSync(path.join(DOCS, "records/champions.js"), "utf8").match(/RB\.champs\s*=\s*String\.raw`([\s\S]*?)`/);
  return m[1].split("\n").filter(Boolean).map((l) => l.split("\t")).filter((r) => /^\d+$/.test((r[2] || "").trim())).map((r) => ({ s: parseInt(r[0], 10), name: r[1], id: +r[2], tr: r[3] || "", h: r[4] || "" }));   // 5th column = fingerprint of a full name that was cut
}
const readSnap = (f) => { const m = new Map(); for (const l of fs.readFileSync(f, "utf8").split("\n")) { const [id, k, nick, name, fd, z, h, cut] = l.split("\t"); if (id && k) m.set(id, { k, nick, name, f: fd, asleep: +z, h, cut }); } return m; };

async function lookup(id) {   // public page, no log-in: an account number, or a club number when no account has it
  const r = await fetch(BASE + "/owners/" + id, { headers: { Accept: "application/json", "User-Agent": "SmallBall-Tools team history (github.com/slipnsliders/smallball-tools)" }, signal: AbortSignal.timeout(20000) });
  if (r.status === 404) return null; if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json(), c = (d.clubs || []).find((x) => String(x.team_id) === String(id));
  return c ? { k: d.account_id, nick: d.nick, name: c.name, f: String(c.founded_on || "").slice(0, 10), titles: c.pro_titles || 0, top: c.top_league || 0, asleep: c.retired ? 1 : 0, since: String(d.since || "").slice(0, 10) } : null;
}

async function main() {
  fs.mkdirSync(DIR, { recursive: true });
  const F = (n) => path.join(DIR, n), B = readJ(F("base.json"), { clubs: {}, alias: {}, tried: {} }), H = readJ(F("handoffs.json"), { v: 1, log: [] });
  if (!H.log.length && Object.keys(B.clubs).length > 50 && !fs.existsSync(F("handoffs.json"))) throw new Error("handoffs.json is missing but base.json isn't: stopping so the log isn't started over");
  for (const b of Object.values(B.clubs)) b.n = shown(b.n); for (const x of H.log) { x.fn = shown(x.fn); x.tn = shown(x.tn); }   // names saved before a rule got stricter
  const M = { base: B.clubs, alias: B.alias, log: H.log }, today = new Date().toISOString().slice(0, 10), before = M.log.length;
  const seasons = seasonsOnDisk(), champs = champions();
  const want = new Set([...champs.map((c) => String(c.id)), ...seasons.flatMap((s) => s.rows.map((r) => String(r.team_id))), ...M.log.map((x) => String(x.c))]);

  if (arg("snap")) {   // weekly: every club in SmallBall
    const now = readSnap(arg("snap")), prev = arg("prev") && fs.existsSync(arg("prev")) ? readSnap(arg("prev")) : null;
    for (const [id, o] of now) {
      const p = prev && prev.get(id);
      if (!M.base[id] && p && p.k !== o.k) see(M, id, { k: p.k, nick: p.nick, cut: p.cut, name: p.name, f: p.f }, today);   // a club we weren't following: start from last week's owner
      // The list takes ~12 minutes to read: if the half-hourly check just caught this club moving, an older page of the list isn't a move back.
      const last = M.log.filter((x) => x.c === +id).at(-1);
      if (last && last.from === o.k && Date.parse(today) - Date.parse(last.at) <= 2 * 864e5) continue;
      if (M.base[id] || want.has(id)) see(M, id, o, today);
    }
    fs.mkdirSync(F("find"), { recursive: true });
    finder(now, M.alias).forEach((x, i) => fs.writeFileSync(F("find/" + i.toString(16).padStart(2, "0") + ".json"), JSON.stringify(x) + "\n"));
    console.log(`history: ${now.size} clubs in this week's list, ${prev ? prev.size : 0} last week`);
  }
  const O = readJ(path.join(DOCS, "owners/owners.json"), null), day = O && String(O.updated_at || today).slice(0, 10);   // awake clubs, every 30 min
  for (const o of (O && O.owners) || []) for (const t of o.teams || []) if (want.has(String(t.id))) see(M, String(t.id), { k: o.k, nick: o.n, name: t.n, f: t.f, asleep: 0 }, day);

  const N = Number(arg("lookup", 40)), todo = [...want].filter((id) => !(M.base[id] && M.base[id].since) && !B.tried[id]).slice(0, N);
  let i = 0, bad = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < todo.length && bad < 5) { const id = todo[i++]; try { const o = await lookup(id); if (o) see(M, id, o, today); B.tried[id] = 1; } catch (e) { bad++; } } }));
  // A club that changed accounts needs its new owner's start date looked up again.
  for (const x of M.log.slice(before)) delete B.tried[x.c];

  const clubs = build({ base: M.base, log: M.log, alias: M.alias, seasons, champs });
  const save = (n, o) => { const s = JSON.stringify(o) + "\n"; let old = ""; try { old = fs.readFileSync(F(n), "utf8"); } catch (_) {} const cut = (x) => x.replace(/"at":"[^"]*T[^"]*"/, ""); if (cut(old) !== cut(s)) fs.writeFileSync(F(n), s); };
  save("base.json", B); save("handoffs.json", H);
  save("clubs.json", { v: 1, at: new Date().toISOString(), season: seasons.at(-1).n, since: "2026-12-12", log: M.log.slice(-60).reverse().map((x) => [x.c, x.at, SHOW[x.from] || x.fn, "a" + x.from, SHOW[x.to] || x.tn, "a" + x.to, x.now, x.fh === x.th ? 1 : 0]), clubs });
  console.log(`history: ${Object.keys(clubs).length} clubs, ${M.log.length} handoffs (${M.log.length - before} new), ${todo.length} looked up, ${bad} failed, ${todo.length < N ? 0 : "more"} waiting`);
}
if (process.argv[1] && import.meta.url === "file://" + path.resolve(process.argv[1])) main().catch((e) => { console.error(e.message || e); process.exitCode = 1; });
