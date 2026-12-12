// Prints "yes" if Firefox Add-ons (AMO) already has this Club Kit version (listed or unlisted), "no" if not.
//   AMO_JWT_ISSUER=… AMO_JWT_SECRET=… node scripts/amo-has-version.mjs <add-on id> <version>
// Used by .github/workflows/firefox-addons.yml so the scheduled run only sends a version once.
import { createHmac, randomUUID } from "node:crypto";

const [guid, version] = process.argv.slice(2);
const iss = process.env.AMO_JWT_ISSUER, secret = process.env.AMO_JWT_SECRET;
if (!guid || !version || !iss || !secret) { console.error("usage: AMO_JWT_ISSUER=… AMO_JWT_SECRET=… node amo-has-version.mjs <id> <version>"); process.exit(2); }

const b64 = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
function jwt() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: "HS256", typ: "JWT" }), body = b64({ iss, jti: randomUUID(), iat: now, exp: now + 60 });
  return `${head}.${body}.${createHmac("sha256", secret).update(`${head}.${body}`).digest("base64url")}`;
}

const base = process.env.AMO_BASE_URL || "https://addons.mozilla.org/api/v5/";
let url = new URL(`addons/addon/${encodeURIComponent(guid)}/versions/?filter=all_with_unlisted&page_size=50`, base).href;
for (let page = 0; url && page < 20; page++) {
  const r = await fetch(url, { headers: { Authorization: `JWT ${jwt()}`, Accept: "application/json" } });
  if (r.status === 404) { console.log("no"); process.exit(0); }   // the add-on isn't on AMO yet
  if (!r.ok) { console.error(`AMO answered ${r.status}: ${(await r.text()).slice(0, 300)}`); process.exit(1); }
  const d = await r.json();
  if ((d.results || []).some((v) => v.version === version)) { console.log("yes"); process.exit(0); }
  url = d.next;
}
console.log("no");
