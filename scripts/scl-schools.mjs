// 🎓 SmallBall College League schools: which club plays for which school, copied once a day from the league's own
// public school directory (scl.smallball.fans) into docs/featured/scl.json, so the Club Kit can tag those clubs.
// Browsers on other sites can't read the directory directly. Keeps only the school, conference and public club ID:
// no owner names. If the site is down or its list looks wrong, the last copy stays.
import fs from "fs";
const OUT = "docs/featured/scl.json", URL_ = "https://scl.smallball.fans/api/schools";
const stop = (m) => { console.log(m + " Keeping the last copy."); process.exit(0); };
let d;
try {
  const r = await fetch(URL_, { headers: { accept: "application/json", "user-agent": "smallball-tools-robot" }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) stop("The College League site answered " + r.status + ".");
  d = await r.json();
} catch (e) { stop("Couldn't read the College League site (" + e.message + ")."); }
if (!Array.isArray(d.schools) || !d.schools.length) stop("No school list in the answer.");
const clubs = d.schools.filter((s) => s && s.status === "claimed" && /^\d+$/.test(String(s.club || "")))
  .map((s) => ({ id: String(s.club), school: String(s.name || "").slice(0, 60), conf: String(s.conference || "").slice(0, 60) }))
  .sort((a, b) => a.school.localeCompare(b.school));
const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { clubs: [] };
if (JSON.stringify(old.clubs) === JSON.stringify(clubs)) { console.log("No change: " + clubs.length + " schools."); process.exit(0); }
fs.writeFileSync(OUT, JSON.stringify({ updated: Date.now(), source: "https://scl.smallball.fans/", clubs }, null, 1) + "\n");
console.log("Saved " + clubs.length + " schools (was " + old.clubs.length + ").");
