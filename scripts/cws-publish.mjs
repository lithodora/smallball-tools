// Sends the Club Kit to the Chrome Web Store (API v2) when the store doesn't have this version yet.
//   CWS_CLIENT_ID=… CWS_CLIENT_SECRET=… CWS_REFRESH_TOKEN=… CWS_PUBLISHER_ID=… \
//     node scripts/cws-publish.mjs <item id> <zip> <version> [--check]
// Used by .github/workflows/chrome-store.yml. --check only says what it would do.
// Skips (exit 0) when the store already has this version or newer, or when a version is still in review
// (a new upload would have to cancel that review and start the wait over). Never cancels a review.
// Writes a line for the run summary to $GITHUB_STEP_SUMMARY when it's set.
import { readFileSync, appendFileSync } from "node:fs";

const [item, zip, version, flag] = process.argv.slice(2);
const E = process.env, check = flag === "--check";
const API = E.CWS_API_BASE || "https://chromewebstore.googleapis.com";
const TOKEN_URL = E.CWS_TOKEN_URL || "https://oauth2.googleapis.com/token";
if (!item || !zip || !version || !E.CWS_CLIENT_ID || !E.CWS_CLIENT_SECRET || !E.CWS_REFRESH_TOKEN || !E.CWS_PUBLISHER_ID) {
  console.error("usage: CWS_CLIENT_ID=… CWS_CLIENT_SECRET=… CWS_REFRESH_TOKEN=… CWS_PUBLISHER_ID=… node cws-publish.mjs <item id> <zip> <version> [--check]");
  process.exit(2);
}
const say = (s) => { console.log(s); if (E.GITHUB_STEP_SUMMARY) appendFileSync(E.GITHUB_STEP_SUMMARY, s + "\n"); };
const newer = (a, b) => {   // is dotted version a newer than b?
  const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; }
  return false;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function token() {
  const r = await fetch(TOKEN_URL, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: E.CWS_CLIENT_ID, client_secret: E.CWS_CLIENT_SECRET, refresh_token: E.CWS_REFRESH_TOKEN, grant_type: "refresh_token" }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) {   // never print the secrets, only Google's error name
    console.error(`Google sign-in failed (${r.status} ${d.error || ""}). If it says invalid_grant, the refresh token expired: make a new one (docs/STORE.md).`);
    process.exit(1);
  }
  return d.access_token;
}
const AUTH = { Authorization: `Bearer ${await token()}` };
const ITEM = `publishers/${encodeURIComponent(E.CWS_PUBLISHER_ID)}/items/${encodeURIComponent(item)}`;
async function call(method, path, body, headers = {}) {
  const r = await fetch(API + path, { method, headers: { ...AUTH, ...headers }, body });
  const t = await r.text(); let d = {}; try { d = JSON.parse(t); } catch {}
  if (!r.ok) { console.error(`Chrome Web Store answered ${r.status} on ${path.split(":").pop()}: ${t.slice(0, 600)}`); process.exit(1); }
  return d;
}
const status = () => call("GET", `/v2/${ITEM}:fetchStatus`);
const vers = (rev) => ((rev && rev.distributionChannels) || []).map((c) => c.crxVersion).filter(Boolean);

const st = await status();
if (st.takenDown) { say("⚠ The Chrome Web Store has taken the Club Kit down. Nothing sent; check the Developer Dashboard."); process.exit(1); }
const pub = vers(st.publishedItemRevisionStatus), sub = st.submittedItemRevisionStatus || null;
const subState = sub && sub.state, subV = vers(sub);
console.log(`Store: published ${pub.join(", ") || "none"}; submitted ${subV.join(", ") || "none"} (${subState || "nothing in review"}). Release: ${version}.`);
if ([...pub, ...(subState && !["REJECTED", "CANCELLED"].includes(subState) ? subV : [])].some((v) => !newer(version, v))) {
  say(`Club Kit ${version} (or newer) is already on the Chrome Web Store or waiting there; nothing to send.`); process.exit(0);
}
if (subState === "PENDING_REVIEW") {
  say(`Club Kit ${subV.join(", ")} is still in Chrome's review, so ${version} waits for the next run (a new upload would restart the review).`); process.exit(0);
}
if (subState === "STAGED") {
  say(`Club Kit ${subV.join(", ")} is approved but staged (not published). Publish or cancel it in the Developer Dashboard; ${version} waits.`); process.exit(0);
}
if (check) { say(`Would send Club Kit ${version} to the Chrome Web Store.`); process.exit(0); }

let up = await call("POST", `/upload/v2/${ITEM}:upload`, readFileSync(zip), { "Content-Type": "application/zip" });
for (let i = 0; up.uploadState === "IN_PROGRESS" && i < 30; i++) {
  await sleep(10000);
  const s = await status(); up = { uploadState: s.lastAsyncUploadState };
}
if (up.uploadState !== "SUCCEEDED") { console.error(`Upload didn't finish (${up.uploadState}). ${JSON.stringify(up).slice(0, 600)}`); process.exit(1); }
console.log(`Uploaded ${up.crxVersion || version}.`);

const p = await call("POST", `/v2/${ITEM}:publish`, JSON.stringify({ publishType: "DEFAULT_PUBLISH" }), { "Content-Type": "application/json" });
say(`### Club Kit ${version} sent to the Chrome Web Store (${p.state || "submitted"})`);
say("Google reviews it next (usually hours, sometimes a few days); Chrome updates players by itself after approval. Status: https://chrome.google.com/webstore/devconsole");
if (p.warningInfo) console.log("Warnings:", JSON.stringify(p.warningInfo).slice(0, 800));
