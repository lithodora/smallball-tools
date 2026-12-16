// 🌤 Diamond in the Sky robot (Slip, Dec 14): a step in the Player leaders workflow, every 30 minutes.
// The Club Kit sends a man to the bot when his owner uses a Rookie ticket and says yes (bot GET /sky/queue).
// This robot checks each one against SmallBall before he goes on the page:
//   • his club exists and his player ID is no longer on its roster (so he really left),
//   • his owner's name comes from SmallBall (first name only for a real full name, Slip's rule).
// Checked men go into docs/sky/sky.json (what smallball.club/sky/ reads), each with a short animation strip of
// SmallBall's own in-game move in his club's colours (docs/sky/anim/<player id>.png), drawn from the game's reels
// file with the same recolour maths as the Club Kit (kitPal). Read-only on SmallBall; never moves a player.
//
//   node scripts/sky.mjs [--base https://play.smallball.com] [--out docs/sky/sky.json] [--max 40]
import fs from "fs";
import path from "path";
import zlib from "zlib";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "https://play.smallball.com").replace(/\/$/, "");
const BOT = arg("bot", "https://smallball-bot.bamafan425.workers.dev");
const OUT = arg("out", "docs/sky/sky.json");
const ANIM = path.join(path.dirname(OUT), "anim");
const MAX = Number(arg("max", 40));
const COOKIE = (process.env.SB_COOKIE || "").trim().replace(/^cookie:\s*/i, "");
const UA = "SmallBall-Tools sky robot (github.com/slipnsliders/smallball-tools)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sb(p, text) {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(BASE + p, { headers: { Accept: text ? "text/html" : "application/json", "User-Agent": UA, Cookie: COOKIE } });
    if (r.status === 401 || r.status === 403) throw new Error("SmallBall said " + r.status + " (log-in cookie expired?)");
    if (r.status === 404) return null;
    if (r.ok) return text ? r.text() : r.json();
    await sleep(2000 * (tries + 1));
  }
  throw new Error("SmallBall kept failing on " + p);
}
async function bot(p) { const r = await fetch(BOT + p, { headers: { Accept: "application/json", "User-Agent": UA } }); if (!r.ok) throw new Error("bot " + p + " said " + r.status); return r.json(); }

// Slip's owner-name rule (same as On Air's ownerName()): a real first + last name shows the first name only.
function ownerName(nick) {
  const s = String(nick || "").trim(), w = s.split(/\s+/);
  if (w.length >= 2 && w.length <= 4 && w.every((x) => /^[A-Za-z][A-Za-z'.-]*$/.test(x)) && !/^(the|big|lil|little|dr|mr|mrs|ms|sir|king|coach|captain|cap)\.?$/i.test(w[0])) return w[0];
  return s.slice(0, 24);
}

// ── SmallBall's animation file and recolour (copied from the Club Kit's reelsLoad / kitPal / animFrames) ──
let REELS = null;
async function reels() {
  if (REELS !== null) return REELS;
  try {
    const h = await sb("/training?watch=1", true), m = h && h.match(/\/game\/reels\.[0-9a-f]+\.json/);
    if (!m) throw new Error("no reels file named on the game page");
    const j = await sb(m[0]), un = (b64) => zlib.gunzipSync(Buffer.from(b64, "base64"));
    const meta = JSON.parse(un(j.meta).toString("utf8")), pix = un(j.pix), map = new Map();
    for (const d of meta.reels) { const dirs = new Map(); for (const f of d.dirs) dirs.set(f.d, f.f); map.set(d.name, dirs); }
    REELS = { map, pal: meta.palette, pix };
  } catch (e) { console.log("No animations this run: " + e.message); REELS = false; }
  return REELS;
}
const rgb2hsv = (r, g, b) => { const n = Math.max(r, g, b), m = Math.min(r, g, b), v = n / 255, sa = n ? (n - m) / n : 0; let h = 0; if (sa) { const l = n - m, c = (n - r) / l, u = (n - g) / l, d = (n - b) / l; h = r === n ? d - u : g === n ? 2 + c - d : 4 + u - c; h /= 6; if (h < 0) h += 1; } return [h, sa, v]; };
const hsv2rgb = (h, sa, v) => { if (!sa) { const c = Math.round(v * 255); return [c, c, c]; } const n = (h - Math.floor(h)) * 6, f = n - Math.floor(n), r = v * (1 - sa), a = v * (1 - sa * f), o = v * (1 - sa * (1 - f)), L = (c) => Math.round(c * 255);
  switch (Math.trunc(n)) { case 0: return [L(v), L(o), L(r)]; case 1: return [L(a), L(v), L(r)]; case 2: return [L(r), L(v), L(o)]; case 3: return [L(r), L(a), L(v)]; case 4: return [L(o), L(r), L(v)]; default: return [L(v), L(r), L(a)]; } };
function kitPal(pal, hat, uni, skin) {
  const hh = (hat & 15) / 15, hs = (hat >> 4 & 15) / 15, uh = (uni & 7) / 7, us = (uni >> 3 & 7) / 7, ua = (uni >> 6 & 3) / 3, ss = (skin & 3) / 3, lift = (f, e, t, n) => { f[2] = Math.min(1, f[2] * (e * (n - t) + t)); };
  const out = pal.map((c) => [...c]);
  for (let c = 1; c < 4 && c < out.length; c++) out[c] = [out[c][0], out[c][1], out[c][2], Math.round(out[c][3] * 0.6)];
  for (let c = 4; c < pal.length; c++) {
    const [r, g, b, a] = pal[c], f = rgb2hsv(r, g, b), kind = f[1] < 0.07 || (f[0] > 0.34 && f[1] < 0.2) ? 1 : f[0] > 0.58 && f[0] < 0.7 ? 0 : a < 255 && f[0] > 0.2 && f[0] < 0.4 ? 3 : 2;
    if (kind === 0) out[c] = [...hsv2rgb(hh, hs, f[2]), a];
    else if (kind === 1) { lift(f, us, 0.5, 1.2); out[c] = [...hsv2rgb(uh, ua, f[2]), a]; }
    else if (kind === 2) { lift(f, ss, 0.4, 1.3); out[c] = [...hsv2rgb(f[0], f[1], f[2]), a]; }
  }
  return out;
}
// A man's move: pitchers throw, the bench tips his cap, everyone else swings.
const MOVE = (pos) => (pos === "P" ? ["defense.pitch.throw", 0] : pos === "Bench" ? ["defense.idles.hat", 4] : ["offense.swing", 0]);
function strip(R, pos, hat, uni, skin) {
  const [reel, dir] = MOVE(pos), dirs = R.map.get(reel); if (!dirs) return null;
  let F = dirs.get(dir) || dirs.values().next().value; if (!F || !F.length) return null;
  F = F.slice(0, 64);
  const pal = kitPal(R.pal, hat, uni, skin);
  let b = -1e9; for (const f of F) b = Math.max(b, f[1] - f[3]);
  const hys = F.map((f) => f[3]).sort((x, y) => x - y), up = Math.round(hys[hys.length >> 1] * 1.15), H = up + Math.max(2, b), W = Math.round(H * 1.1), l = -Math.round(W / 2), t = -up;
  const img = Buffer.alloc(W * F.length * H * 4);
  F.forEach((f, n) => {
    const [w, h, hx, hy, off] = f, X0 = n * W - l - hx, Y0 = -t - hy;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const q = pal[R.pix[off + y * w + x]], X = X0 + x, Y = Y0 + y;
      if (!q || !q[3] || Y < 0 || Y >= H || X < n * W || X >= (n + 1) * W) continue;
      img.set(q, (Y * W * F.length + X) * 4);
    }
  });
  return { png: png(W * F.length, H, img), w: W, h: H, n: F.length };
}
// a plain RGBA PNG (no packages needed)
function png(w, h, rgba) {
  const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
  const crc = (buf) => { let c = -1; for (const x of buf) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h); for (let y = 0; y < h; y++) rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

// Men added by hand (scripts/sky-manual.json): the owner asked in chat because the kit missed him.
// His player ID comes from the club's newest game in the last 14 days: a man in that lineup, named as asked, no longer on the roster.
// A club's star level = its men's average stars, leaving out the player ID that just went up (his new rookie).
function clubStars(P, pid) {
  const r = ((P && P.roster) || []).filter((x) => String(x.player_id) !== String(pid)).map((x) => Number(x.overall) || 0).filter((v) => v > 0);
  return r.length ? Math.round(r.reduce((a, v) => a + v, 0) / r.length * 10) / 10 : 0;
}

async function byHand(have, doc) {
  let L = []; try { L = JSON.parse(fs.readFileSync(arg("manual", "scripts/sky-manual.json"), "utf8")).men || []; } catch (_) { return []; }
  const out = [];
  for (const h of L) {
    try {
      const cid = Number(h.cid), P = await sb("/teams/" + cid + "/profile"); await sleep(400);
      if (!P || !Array.isArray(P.roster)) continue;
      const on = new Map(P.roster.map((x) => [String(x.player_id), String(x.name || "").trim().toLowerCase()]));
      const left = (c, id) => !on.has(String(id)) || on.get(String(id)) !== String(c.name || "").trim().toLowerCase();
      const A = await sb("/games/all?club=" + cid); await sleep(400);
      const cut = Date.now() - 14 * 864e5;
      const rows = ((A && A.rows) || []).filter((r) => r.finished_at && Date.parse(r.finished_at) > cut && (String(r.home_team_id) === String(cid) || String(r.away_team_id) === String(cid))).sort((a, b) => b.game_id - a.game_id).slice(0, 30);
      let man = null; const gone = new Set(), want = String(h.n).trim().toLowerCase();
      for (const r of rows) {
        const g = await sb("/games/" + r.game_id); await sleep(400);
        const M = g && g.rosters && [g.rosters.away, g.rosters.home].find((x) => x && String(x.team_id) === String(cid)); if (!M) continue;
        (M.cards || []).forEach((c, k) => { if (c && left(c, (M.player_ids || [])[k])) gone.add(String(c.name || c.first || "?") + " #" + (M.player_ids || [])[k]); });
        const nm = (c) => [c.name, c.first, c.last, [c.first, c.last].filter(Boolean).join(" ")].map((x) => String(x || "").trim().toLowerCase());
        const i = (M.cards || []).findIndex((c, k) => c && left(c, (M.player_ids || [])[k]) && nm(c).some((x) => x && (x === want || x.split(/\s+/).includes(want))));
        if (i < 0) continue;
        const c = M.cards[i], pos = (M.positions || [])[i] || "Bench";
        man = { pid: String(M.player_ids[i]), cid, n: h.n, pos: ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"].includes(pos) ? pos : "Bench", st: Number(c.overall || c.stars) || 0,
          hat: Number((M.kit || {}).hat ?? P.hat) || 0, uni: Number((M.kit || {}).uni ?? P.uni) || 0, skin: Number(c.skin) || 0, lefty: c.lefty ? 1 : 0,
          tix: h.tix || "rookie", at: h.at, why: h.why, note: h.note, c: {}, cn: String(P.name || "").replace(/\s*-XsT-\s*$/, "").trim(), pub: h.pub ? 1 : 0 };
        break;
      }
      if (!man) { console.log("by hand: " + h.n + " not found in club " + cid + "'s last " + rows.length + " games (of " + (((A && A.rows) || []).length) + " listed); men gone from the roster seen there: " + ([...gone].join(", ") || "none")); continue; }
      // The man who took his place: same player ID (a Rookie ticket keeps it), else by name.
      const nu = P.roster.find((x) => String(x.player_id) === man.pid) || (h.by && P.roster.find((x) => String(x.name || "").trim().toLowerCase().split(/\s+/)[0] === String(h.by).toLowerCase()));
      if (nu && Array.isArray(h.loss)) {
        const K = ["pitch_skill", "catch_skill", "pass_power", "run_speed", "swing_skill", "swing_power", "contact_odds"];
        man.sk = K.map((k, j) => Math.min(100, Math.round(((Number(nu[k]) || 0) + Math.abs(Number(h.loss[j]) || 0)) * 10) / 10));
      }
      const old = doc.men.find((x) => String(x.pid) + ":" + String(x.n || "").toLowerCase() === String(man.pid) + ":" + String(man.n).toLowerCase());
      if (old) { if (!old.sk && man.sk && man.pub) { old.sk = man.sk; out.push({ fixed: 1 }); console.log("by hand: " + h.n + " skills added " + man.sk.join("/")); } continue; }
      console.log("by hand: " + h.n + " is player " + man.pid + " (" + man.pos + ")" + (man.sk ? ", skills " + man.sk.join("/") : ""));
      out.push(man);
    } catch (e) { console.log("by hand " + h.n + ": " + e.message); }
  }
  return out;
}

async function main() {
  if (!COOKIE) { console.log("No SB_COOKIE: skipping the Diamond in the Sky."); return; }
  let doc = { v: 1, men: [] }; try { doc = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (_) {}
  if (!Array.isArray(doc.men)) doc.men = [];
  const key = (m) => String(m.pid) + ":" + String(m.n || "").toLowerCase();
  const have = new Set(doc.men.map(key));
  const [q, hid] = await Promise.all([bot("/sky/queue"), bot("/sky/hidden").catch(() => ({ hide: [] }))]);
  const hide = new Set((hid && hid.hide) || []);
  const todo = ((q && q.men) || []).filter((m) => m && m.pid && !have.has(key(m))).slice(0, MAX);
  let fixed = 0;
  for (const h of await byHand(have, doc)) { if (h.fixed) fixed++; else todo.push(h); }
  let added = 0;
  for (const m of todo) {
    const P = await sb("/teams/" + Number(m.cid) + "/profile"); await sleep(400);
    if (!P || !Array.isArray(P.roster) || P.roster.length < 9) { console.log("club " + m.cid + " not found; " + m.pid + " waits"); continue; }
    // A Rookie ticket keeps the player ID and renames the man, so he's up when the ID left OR carries a new name.
    if (P.roster.some((x) => String(x.player_id) === String(m.pid) && String(x.name || "").trim().toLowerCase() === String(m.n || "").trim().toLowerCase())) { console.log(m.pid + " (" + m.n + ") is still on club " + m.cid + "; not up yet"); continue; }
    // Same ID, new name: a Rookie wipes his career, a ✏️ Name Changer ticket doesn't. With a career line to compare, require the wipe.
    const csum = (c) => Object.values(c || {}).reduce((a, v) => a + (+v > 0 ? +v : 0), 0), now1 = P.roster.find((x) => String(x.player_id) === String(m.pid));
    if (now1 && csum(m.c) > 0 && csum(now1.career) >= csum(m.c) / 2) { console.log(m.pid + " (" + m.n + ") was renamed, not rookied; skipped"); continue; }
    const man = { pid: String(m.pid), n: m.n, pos: m.pos, st: m.st, tix: m.tix, at: m.at, own: ownerName(P.owner_nick), cid: Number(m.cid), cn: m.cn || String(P.name || ""),
      hat: m.hat, uni: m.uni, skin: m.skin, lefty: m.lefty, why: m.why || "", note: m.note || "", c: m.c || {} };
    if (m.pub && Array.isArray(m.sk)) man.sk = m.sk;
    man.cst = clubStars(P, man.pid);
    const R = await reels();
    if (R) { try { const s = strip(R, man.pos, +man.hat || 0, +man.uni || 0, +man.skin || 0); if (s) { fs.mkdirSync(ANIM, { recursive: true }); fs.writeFileSync(path.join(ANIM, man.pid.replace(/\D/g, "") + ".png"), s.png); man.anim = { w: s.w, h: s.h, n: s.n }; } } catch (e) { console.log("animation for " + man.pid + ": " + e.message); } }
    doc.men.unshift(man); have.add(key(man)); added++;
    console.log("🌤 " + man.n + " (" + man.pos + ", club " + man.cid + ") is up");
  }
  // Rookie board (Slip, Dec 15): each man's club star level, so rookies are compared within their club's tier.
  for (const m of doc.men.filter((x) => x.cst == null).slice(0, 20)) {
    try { const P = await sb("/teams/" + Number(m.cid) + "/profile"); await sleep(400); const c = clubStars(P, m.pid); if (c) { m.cst = c; fixed++; console.log(m.n + ": club " + m.cid + " is " + c + "★"); } } catch (e) { console.log("club stars for " + m.n + ": " + e.message); }
  }
  const before = doc.men.length;
  doc.men = doc.men.filter((m) => !hide.has(m.pid) && !hide.has("c" + m.cid));
  if (!added && !fixed && before === doc.men.length) { console.log("Diamond in the Sky: nothing new."); return; }
  doc.v = 1; doc.updated_at = new Date().toISOString(); delete doc.sample;
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(doc));
  console.log("Diamond in the Sky: " + added + " new, " + doc.men.length + " in the sky.");
}
main().catch((e) => { console.log("Diamond in the Sky skipped: " + e.message); });
