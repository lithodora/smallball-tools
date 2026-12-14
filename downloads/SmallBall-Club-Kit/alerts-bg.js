// SmallBall Club Kit: 🔔 background alerts (Chrome extension only).
// Every few minutes, even with SmallBall closed, reads the public Hold the Hill data (the same file the Live Hold the
// Hill Leaderboard uses) and pops up a notification when one of your clubs is charged, your charge is about to run
// out, the Bell rings, or a wager comes in. Your clubs come from the kit (it saves them when SmallBall is open).
// It shares a "seen" list with the kit, so you never get the same alert twice. Read-only; nothing is sent anywhere.
const SBX_BG = { alarm: "sbx-alerts", min: 1 };   // every minute (Dec 13: charges were reaching the pop-ups late)
const RAW = "https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/docs/hill/board.json";
// ⛰️ raw.githubusercontent keeps a copy up to 5 minutes, so the board is read from the GitHub API first: the browser asks
// "changed since?" (ETag) and an unchanged answer (304) doesn't count against GitHub's 60-an-hour limit. Refused: raw for 15 min.
const API = "https://api.github.com/repos/slipnsliders/smallball-tools/contents/docs/hill/board.json?ref=main";
let sbxApiOff = 0;
async function sbxBoard() {
  if (Date.now() > sbxApiOff) {
    try {
      const r = await fetch(API, { cache: "no-cache", credentials: "omit", headers: { Accept: "application/vnd.github.raw+json" } });
      if (r.ok) return await r.json();
      if (r.status === 403 || r.status === 429) sbxApiOff = Date.now() + 15 * 60000;
    } catch (_) {}
  }
  const r = await fetch(RAW + "?t=" + Math.floor(Date.now() / 60000), { cache: "no-store" });
  return r.ok ? await r.json() : null;
}
const BOARD = "https://slipnsliders.github.io/smallball-tools/hill/";

chrome.runtime.onInstalled.addListener(() => chrome.alarms.create(SBX_BG.alarm, { periodInMinutes: SBX_BG.min }));
chrome.runtime.onStartup && chrome.runtime.onStartup.addListener(() => chrome.alarms.create(SBX_BG.alarm, { periodInMinutes: SBX_BG.min }));
chrome.alarms.onAlarm.addListener((a) => { if (a.name === SBX_BG.alarm) sbxCheck().catch(() => {}); });
chrome.notifications.onClicked.addListener((id) => {
  chrome.storage.local.get(["sbxAlertUrls"], (r) => {
    const url = ((r && r.sbxAlertUrls) || {})[id] || BOARD;
    chrome.tabs.create({ url });
    chrome.notifications.clear(id);
  });
});

function sbxEvents(H, mine) {
  const ev = [], now = Date.now();
  if (!H || !H.ladder) return ev;
  const all = (H.ace ? [H.ace] : []).concat(H.ladder), me = all.filter((p) => mine.has(String(p.clubId))), names = new Set(me.map((p) => p.name));
  const clubOf = (n) => (all.find((p) => p.name === n) || {}).club || n;
  for (const c of H.charges || []) {
    if (/reported|airing/i.test(c.status || "")) continue;
    const dl = Date.parse(c.deadline || "") || 0;
    if (names.has(c.df)) ev.push({ id: "hc:" + c.created + ":" + c.df, title: "🛡️ You've been charged on the Hill", text: c.ch + " charged " + clubOf(c.df) + (c.type === "Title" ? " for the title" : "") + ". They start the game; be ready." });
    if (names.has(c.ch) && dl && dl - now < 30 * 60000 && dl > now) ev.push({ id: "hd:" + c.created, title: "⏱ Under 30 minutes to play your Hill game", text: "Your charge on " + c.df + " runs out soon. Start a BigLeague game as the visitor." });
  }
  const B = H.bell, climbers = me.filter((p) => Number(p.rank) > 0), ace = me.find((p) => Number(p.rank) === 0);
  if (B && B.open && !B.answered) {
    if (climbers.length) ev.push({ id: "bell:" + B.until, title: "🔔 THE BELL IS RINGING", text: "Anyone on the climb can charge the Ace" + (H.ace ? " (" + H.ace.name + ")" : "") + ". Win by " + (B.margin || 3) + "+ for the title. First one in." });
    else if (ace) ev.push({ id: "bella:" + B.until, title: "🔔 The Bell is ringing: anyone can charge you", text: "They need to win by " + (B.margin || 3) + "+ to take the hill." });
  } else if (B && B.soon && B.next && me.length) ev.push({ id: "bells:" + B.next, title: "🔔 The Bell rings soon", text: "For an hour, anyone on the climb can charge the Ace." });
  for (const w of ((H.wagers || {}).open || [])) {
    if (names.has(w.t)) ev.push({ id: "wg:" + w.id, title: "🤝 " + w.m + " offered you a wager", text: String(w.terms || "").replace(/<[^>]+>/g, "") + ". Answer it on the Master Form." });
  }
  return ev;
}

async function sbxCheck() {
  const st = await chrome.storage.local.get(["sbxAlertCfg", "sbxAlertSeen", "sbxAlertPop", "sbxAlertUrls"]);
  const cfg = st.sbxAlertCfg;
  if (!cfg || !Array.isArray(cfg.own) || !cfg.own.length || st.sbxAlertPop !== true) return;   // only when you turned on desktop pop-ups in the 🔔 inbox
  const H = await sbxBoard(); if (!H) return;
  const ev = sbxEvents(H, new Set(cfg.own.map(String)));
  const seen = st.sbxAlertSeen || {}, urls = st.sbxAlertUrls || {};
  let changed = false;
  for (const e of ev) {
    if (seen[e.id]) continue;
    seen[e.id] = Date.now(); changed = true;
    urls[e.id] = e.id.startsWith("wg:") ? (H.formLink || BOARD) : BOARD;
    chrome.notifications.create(e.id, { type: "basic", iconUrl: "alert-icon.png", title: e.title, message: e.text, priority: 2 });
  }
  if (changed) {
    const cut = Date.now() - 3 * 864e5;
    Object.keys(seen).forEach((k) => { if (seen[k] < cut) { delete seen[k]; delete urls[k]; } });
    await chrome.storage.local.set({ sbxAlertSeen: seen, sbxAlertUrls: urls });
  }
}
// Make sure the check is scheduled whenever the worker wakes up (installs, updates and reloads).
chrome.alarms.get(SBX_BG.alarm, (a) => { if (!a) chrome.alarms.create(SBX_BG.alarm, { periodInMinutes: SBX_BG.min }); });

// 📻 SmallBall Radio · Enhanced voices: the voice host (Chrome, Edge and Brave). An offscreen document that keeps the
// voice model loaded across SmallBall's page loads (see kokoro/host.js). Firefox has no offscreen documents, so it
// answers "no" there and the radio's engine frame runs the model itself, as before.
const SBX_HOST = "kokoro/host.html";
let sbxHostP = null;
async function sbxHostOpen() {
  if (typeof chrome === "undefined" || !chrome.offscreen || !chrome.offscreen.createDocument) return false;
  try {
    const has = chrome.offscreen.hasDocument ? await chrome.offscreen.hasDocument() : (await chrome.runtime.getContexts({ contextTypes: ["OFFSCREEN_DOCUMENT"] })).length > 0;
    if (!has) await chrome.offscreen.createDocument({ url: SBX_HOST, reasons: ["WORKERS"], justification: "Keeps SmallBall Radio's on-device voice model loaded between SmallBall pages." });
    return true;
  } catch (e) { return /single offscreen/i.test(String(e && e.message)); }   // (another request just made it)
}
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (!m || sender.id !== chrome.runtime.id) return;
  if (m.t === "sbx-kokoro-host") { (sbxHostP || (sbxHostP = sbxHostOpen().finally(() => { sbxHostP = null; }))).then((ok) => reply({ ok })); return true; }
  if (m.t === "sbx-kokoro-host-close" && chrome.offscreen && chrome.offscreen.closeDocument) chrome.offscreen.closeDocument().catch(() => {});
});

// ⬆️ Self-updates live in updater.js. Chrome runs one background file, so it's pulled in here; Firefox lists both.
try { if (typeof importScripts === "function") importScripts("updater.js"); } catch (e) { }

// 🏪 Moving to the Chrome Web Store: the old (download) copy removes itself when the player says so. Chrome shows its own
// "Remove SmallBall Club Kit?" box, so nothing goes without a confirm. (No permission needed for uninstallSelf.)
chrome.runtime.onMessage.addListener((m) => {
  if (!m || m.t !== "sbx-uninstall-self") return;
  try { const p = chrome.management.uninstallSelf({ showConfirmDialog: true }); if (p && p.catch) p.catch(() => {}); } catch (_) {}
});
