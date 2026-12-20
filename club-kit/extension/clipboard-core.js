// SmallBall Club Kit: 📋 Assistant Trainer ClipBoard, the planning rules (no page, no storage, no game calls).
// kit.js draws the ClipBoard and talks to the trainer; everything here is plain data in, plain data out, so
// tools/clipboard-test.mjs can check every rule in Node. Loaded before kit.js (manifest and the phone/iPad builds).
//
// A spread = one man's baseballs: { pen, gun, lane, track, skill, power, contY }, whole numbers, 0–10 in all.
// Those are the Deluxe Trainer's own station names (P C T R BS BP BC). The native ClipBoard reads baseballs as
// relative weights: 6 Pitch + 2 Throw is about 75 / 25, and one Run baseball alone is all of his TP on Running.
//
// A plan = { id, name, def, men, ... }: def is the team default (null = none), men holds each man's own spread.
// What a man gets ("effective") = his own spread, or else the team default, or else nothing = Not set.
(function (root) {
  "use strict";
  // Canonical order, left to right on every sheet: P C T R BS BP BC (the same order as the kit's SKL list).
  const SK = [["pen", "P", "Pitching"], ["gun", "C", "Catching"], ["lane", "T", "Throwing"], ["track", "R", "Running"], ["skill", "BS", "Bat Skill"], ["power", "BP", "Bat Power"], ["contY", "BC", "Bat Contact"]];
  const IDS = SK.map((x) => x[0]);
  const BAG = 10;
  const zero = () => ({ pen: 0, gun: 0, lane: 0, track: 0, skill: 0, power: 0, contY: 0 });
  const tot = (S) => IDS.reduce((a, id) => a + (+(S || {})[id] || 0), 0);
  // Whole numbers, never below 0, never more than 10 in all (anything past 10 is dropped from the right).
  function norm(S0) { const S = zero(); let n = 0; for (const id of IDS) { const v = Math.max(0, Math.min(BAG - n, Math.floor(+((S0 || {})[id]) || 0))); S[id] = v; n += v; } return S; }
  const same = (a, b) => !!a && !!b && IDS.every((id) => (+a[id] || 0) === (+b[id] || 0));
  const key = (S) => IDS.map((id) => +(S || {})[id] || 0).join(",");
  const isSpread = (S) => !!S && typeof S === "object" && IDS.some((id) => id in S);

  // + one baseball: from the bag if one is left; otherwise off the OTHER skill holding the most (on a tie, the one
  // furthest right in P C T R BS BP BC). Never off the skill being raised; never more than 10.
  function inc(S0, id) {
    const S = norm(S0); if (!IDS.includes(id) || S[id] >= BAG) return S;
    if (tot(S) < BAG) { S[id]++; return S; }
    let o = null; for (const x of IDS) if (x !== id && S[x] > 0 && (o === null || S[x] >= S[o])) o = x;
    if (o) { S[o]--; S[id]++; }
    return S;
  }
  // − one baseball: it goes back in the bag. Nothing else moves.
  function dec(S0, id) { const S = norm(S0); if (IDS.includes(id) && S[id] > 0) S[id]--; return S; }

  // 🎯 Fix weak spots: 4 / 3 / 3 on his three lowest skills (Pitch only for men whose best skill is Pitch).
  // s = his seven skills in canonical order. Ties go to the leftmost skill.
  function weak(s) {
    const v = IDS.map((_, i) => Math.round(+(s || [])[i] || 0)), pitcher = v[0] >= Math.max(...v.slice(1));
    const ids = IDS.filter((id) => pitcher || id !== "pen").sort((a, b) => v[IDS.indexOf(a)] - v[IDS.indexOf(b)] || IDS.indexOf(a) - IDS.indexOf(b)).slice(0, 3);
    const S = zero(); [4, 3, 3].forEach((n, i) => { if (ids[i]) S[ids[i]] += n; }); return S;
  }
  // The one preset library. Numbers are the old day-plan kinds (PW_TYPES), so old schedules mean the same thing.
  // A preset only fills in baseballs for the men you picked; it is never a plan or a schedule of its own.
  const PRESETS = [
    { k: "hit", name: "Hitting day", S: { power: 3, skill: 3, contY: 3, track: 1 } },
    { k: "pitch", name: "Pitching day", S: { pen: 6, lane: 2, gun: 1, track: 1 } },
    { k: "def", name: "Defense day", S: { gun: 4, lane: 4, track: 2 } },
    { k: "speed", name: "Speed day", S: { track: 6, gun: 2, lane: 2 } },
    { k: "bal", name: "Balanced day", S: { power: 2, skill: 2, contY: 2, pen: 1, lane: 1, gun: 1, track: 1 } },
    { k: "weak", name: "Fix weak spots", S: null, each: true },
    { k: "all_power", name: "All Power", S: { power: 10 } }, { k: "all_skill", name: "All Bat Skill", S: { skill: 10 } },
    { k: "all_contY", name: "All Contact", S: { contY: 10 } }, { k: "all_pen", name: "All Pitch", S: { pen: 10 } },
    { k: "all_lane", name: "All Throw", S: { lane: 10 } }, { k: "all_gun", name: "All Catch", S: { gun: 10 } }, { k: "all_track", name: "All Run", S: { track: 10 } },
  ];
  // ⚙ Configurable presets (device-wide, every club): sbx-cb-presets = { v: 1, edit: { k: spread }, custom: [{ k, name, S }] }.
  // A built-in keeps its id and name; "edit" changes its baseballs (Restore = drop the edit). Custom presets get ids that
  // start with "u" (never a built-in's). Fix weak spots can't be edited: it's worked out from each man's skills.
  // usePresets() sets the library the rest of this file reads; with no config it's the built-ins exactly as above.
  let LIB = PRESETS;
  const BUILT = new Set(PRESETS.map((p) => p.k));
  function presetLib(cfg) {
    const c = cfg && typeof cfg === "object" ? cfg : {}, ed = c.edit && typeof c.edit === "object" ? c.edit : {};
    const out = PRESETS.map((p) => (p.each || !isSpread(ed[p.k]) || !tot(norm(ed[p.k])) ? p : Object.assign({}, p, { S: norm(ed[p.k]), edited: true })));
    for (const u of Array.isArray(c.custom) ? c.custom : []) {
      if (!u || typeof u.k !== "string" || !/^u[\w-]{1,30}$/.test(u.k) || BUILT.has(u.k) || out.some((x) => x.k === u.k) || !isSpread(u.S) || !tot(norm(u.S))) continue;
      out.push({ k: u.k, name: String(u.name || "My preset").slice(0, 40), S: norm(u.S), custom: true });
    }
    return out;
  }
  function usePresets(cfg) { LIB = presetLib(cfg); return LIB; }
  const presets = () => LIB.slice();
  const presetOf = (k) => LIB.find((p) => p.k === k) || null;
  const builtinOf = (k) => PRESETS.find((p) => p.k === k) || null;
  // Old day-plan kind names that aren't presets any more ("My own mix" = the editor itself).
  const KIND_ALIAS = { custom: null };

  const effective = (plan, pid) => { if (!plan) return null; const own = (plan.men || {})[pid]; return own ? norm(own) : plan.def ? norm(plan.def) : null; };
  const hasOwn = (plan, pid) => !!(plan && plan.men && plan.men[pid]);
  const clone = (plan) => JSON.parse(JSON.stringify(plan));
  // Every edit goes through here. pids = the men picked, all = the whole current roster (both as strings).
  // A pick of the whole roster with a team default changes the default too (so a man who joins later follows it).
  //   op = { kind: "inc" | "dec", id } | { kind: "preset", k, skills: {pid: [7]} } | { kind: "zero" } | { kind: "default" }
  //      | { kind: "giveall", S, each, skills }   "Give everyone these balls" (see giveAll)
  // A man's own spread that ends up the same as the team default is dropped, so he simply follows the team again.
  function edit(plan0, pids, all, op) {
    const plan = tidy(edit0(plan0, pids, all, op));
    return plan;
  }
  function tidy(plan) { if (plan.def) for (const p of Object.keys(plan.men || {})) if (same(norm(plan.men[p]), norm(plan.def))) delete plan.men[p]; return plan; }
  // "Give everyone these balls", the native ClipBoard's button: the balls on the man you're looking at become the
  // team's (a new default, every man's own spread dropped). Fix weak spots can't be copied (it's about each man's own
  // skills), so with each = true every man gets his own weak spots worked out, and there's no default.
  function giveAll(plan0, all, S, each, skills) {
    const plan = clone(plan0);
    if (each) { plan.def = null; plan.men = {}; for (const p of all) plan.men[p] = weak((skills || {})[p]); return plan; }
    if (!S) return plan;
    plan.def = norm(S); plan.men = {}; return plan;
  }
  function edit0(plan0, pids, all, op) {
    if (op.kind === "giveall") return giveAll(plan0, all, op.S, op.each, op.skills);
    const plan = clone(plan0), men = plan.men || (plan.men = {}), everyone = all.length > 0 && all.every((p) => pids.includes(p));
    if (op.kind === "default") { for (const p of pids) delete men[p]; return plan; }   // back to the team default (or Not set)
    if (op.kind === "preset" || op.kind === "zero") {
      const P = op.kind === "preset" ? presetOf(op.k) : null; if (op.kind === "preset" && !P) return plan;
      if (P && P.each) { for (const p of pids) men[p] = weak((op.skills || {})[p]); return plan; }   // resolved now, man by man; never a default
      const S = P ? norm(P.S) : zero();
      if (everyone) { plan.def = S; for (const p of Object.keys(men)) if (pids.includes(p)) delete men[p]; return plan; }
      for (const p of pids) men[p] = norm(S); return plan;
    }
    const f = op.kind === "inc" ? (S) => inc(S, op.id) : op.kind === "dec" ? (S) => dec(S, op.id) : null; if (!f) return plan;
    if (everyone && plan.def) { plan.def = f(plan.def); for (const p of pids) if (men[p]) men[p] = f(men[p]); return plan; }
    for (const p of pids) men[p] = f(effective(plan, p) || zero());
    return plan;
  }
  // 👥 Apply to a group (a role, or any list of men): each man in pids gets the balls as his own spread. The team default
  // is never touched, even when the group happens to be the whole roster (that's what Give everyone is for), and there's
  // no role layer left behind: the men simply hold those balls, and the last thing you did to a man wins.
  //   op = { kind: "spread", S } | { kind: "preset", k, skills } | { kind: "zero" }
  function applyTo(plan0, pids, op) {
    const plan = clone(plan0), men = plan.men || (plan.men = {});
    const P = op.kind === "preset" ? presetOf(op.k) : null; if (op.kind === "preset" && !P) return plan;
    for (const p of pids || []) men[String(p)] = P && P.each ? weak((op.skills || {})[p]) : op.kind === "zero" ? zero() : norm(P ? P.S : op.S);
    return tidy(plan);
  }
  // What an apply would do, before you do it: how many men change, how many already hold exactly that, how many were
  // Not set, how many had balls that get replaced (over), and of those how many were their own, not the team's.
  // op is an applyTo op, { kind: "giveall", ... }, or { kind: "after", plan } (the plan as it would be).
  function impact(plan, pids, op) {
    const after = op.kind === "after" ? op.plan : op.kind === "giveall" ? giveAll(plan, pids, op.S, op.each, op.skills) : applyTo(plan, pids, op), o = { n: (pids || []).length, change: 0, same: 0, unset: 0, over: 0, own: 0 };
    for (const p of pids || []) { const a = effective(plan, p), b = effective(after, p), keep = !!a && !!b && same(a, b); if (!a) o.unset++; if (keep) o.same++; else o.change++; if (a && !keep) { o.over++; if (hasOwn(plan, p)) o.own++; } }
    return o;
  }
  // The plan's name as people see it: a blank sheet with nothing on it, an unnamed sheet you've dealt balls on
  // ("Unsaved plan"), or the preset / saved plan's own name, with a mark when there are unsaved changes.
  function label(o) {
    const any = !!(o && o.plan && (o.plan.def || Object.keys(o.plan.men || {}).length));
    if (!o || o.id === "_" || !o.id) return any ? "Unsaved plan" : "Blank sheet";
    return String(o.name || "Plan") + (o.dirty ? " (unsaved changes)" : "");
  }
  // How a man's balls read in the trainer. mode: "compact" (Power 7, Skill 3) · "pct" (Bat Power 70%) · "tp" (Bat Power
  // ≈ 35 TP, from tp). Shares are of the balls he has (relative weights), never of 10. Not set and 0 baseballs say so.
  const ST_ORDER = ["power", "skill", "contY", "pen", "lane", "gun", "track"];
  const SHORT = { power: "Power", skill: "Skill", contY: "Contact", pen: "Pitching", lane: "Throwing", gun: "Catching", track: "Running" };
  const LONG = { power: "Bat Power", skill: "Bat Skill", contY: "Bat Contact", pen: "Pitching", lane: "Throwing", gun: "Catching", track: "Running" };
  function fmt(S, mode, tp) {
    if (!S) return "Not set"; if (!tot(S)) return "0 baseballs";
    const n = tot(S), on = ST_ORDER.filter((id) => S[id] > 0);
    if (mode === "pct") return on.map((id) => LONG[id] + " " + Math.round((100 * S[id]) / n) + "%").join(", ");
    if (mode === "tp") return on.map((id) => LONG[id] + " ≈ " + Math.round((Math.max(0, +tp || 0) * S[id]) / n) + " TP").join(", ");
    return on.map((id) => SHORT[id] + " " + S[id]).join(", ");
  }
  // ⚾ The built-in Pitcher role, from the kit's pitcher tags (sbx-ptag: 1 = tagged, 0 = untagged by hand) and the old
  // naming habit ("(P)" or "**" in his name): a hand tag always wins over the name.
  const nameSaysP = (n) => /\(P\)|\*\*/.test(String(n || ""));
  const isPitcher = (tag, name) => tag === 1 || (tag !== 0 && nameSaysP(name));
  // Custom roles, as stored: [{ id, name, men: [pid] }], ids kept, names trimmed, men unique strings.
  function normRoles(list) {
    const out = [], seen = new Set();
    for (const r of Array.isArray(list) ? list : []) {
      if (!r || typeof r.id !== "string" || !r.id || r.id === "pitcher" || seen.has(r.id)) continue; seen.add(r.id);
      out.push(Object.assign({}, r, { id: r.id, name: String(r.name || "Role").trim().slice(0, 30) || "Role", men: [...new Set((Array.isArray(r.men) ? r.men : []).map(String))] }));
    }
    return out;
  }
  // What the picked men hold right now: one spread, or "mixed" with the low and high for each skill.
  function mix(plan, pids) {
    const L = pids.map((p) => effective(plan, p)), set = L.filter(Boolean), kinds = new Set(L.map((S) => (S ? key(S) : "-")));
    const lo = zero(), hi = zero(); IDS.forEach((id) => { const v = set.map((S) => S[id]); lo[id] = v.length ? Math.min(...v) : 0; hi[id] = v.length ? Math.max(...v) : 0; });
    return { n: pids.length, mixed: kinds.size > 1, one: kinds.size === 1 && set.length ? set[0] : null, unset: L.length - set.length, lo, hi, kinds: kinds.size };
  }
  // Is the plan complete for this roster? Not set = no spread at all (needs you). 0 baseballs and 1–9 baseballs are
  // real native settings, so they're listed, not blocked.
  function status(plan, pids) {
    const o = { complete: true, unset: [], zero: [], partial: [] };
    for (const p of pids) { const S = effective(plan, p); if (!S) o.unset.push(p); else if (!tot(S)) o.zero.push(p); else if (tot(S) < BAG) o.partial.push(p); }
    o.complete = !o.unset.length; return o;
  }
  // The configuration that goes to the trainer: every current man who has a spread (Not set men are left out).
  function resolve(plan, pids) { const out = {}; for (const p of pids) { const S = effective(plan, p); if (S) out[p] = S; } return out; }
  // A Training Preset can stand where a saved plan does (the weekly schedule, today's pick) as "preset:<k>". It's
  // never stored as baseballs: presetPlan() works it out when it's used, so Fix weak spots always comes from the
  // men's skills on that day, never from the day it went on the schedule.
  const PRE = "preset:";
  const isPreset = (id) => typeof id === "string" && id.indexOf(PRE) === 0 && !!presetOf(id.slice(PRE.length));
  function presetPlan(k, all, skills) {
    const P = presetOf(k); if (!P) return null;
    const plan = { id: PRE + k, name: P.name, def: null, men: {}, preset: k };
    if (P.each) for (const p of all || []) plan.men[p] = weak((skills || {})[p]); else plan.def = norm(P.S);
    return plan;
  }
  // Today's plan: the one you chose for today beats the weekly schedule; neither = none. A preset comes back as
  // { id: "preset:k", name, preset: k } (no baseballs: presetPlan() makes them).
  function today(C, day, dow) {
    const has = (id) => (isPreset(id) ? { id, name: presetOf(id.slice(PRE.length)).name, preset: id.slice(PRE.length) } : (C.plans || []).find((p) => p.id === id));
    if (C.pick && C.pick.day === day && has(C.pick.id)) return { plan: has(C.pick.id), src: "pick" };
    const w = (C.week || {})[dow]; if (w != null && has(w)) return { plan: has(w), src: "week" };
    return null;
  }
  // TP guidance from his TP: shares by relative weight, the way the native ClipBoard reads baseballs.
  // (3 Pitch + 1 Throw on 80 TP → 60 / 20.) 0 baseballs → no guidance (zeros).
  function targets(S, tp) { const n = tot(S), T = Math.max(0, +tp || 0); return IDS.map((id) => (n ? Math.round((T * (+(S || {})[id] || 0)) / n) : 0)); }
  const shares = (S) => { const n = tot(S); return IDS.map((id) => (n ? Math.round((100 * (+(S || {})[id] || 0)) / n) : 0)); };
  // Read-back: what was asked for vs what the trainer holds now. men = [{ pid, sched }] from the bridge.
  function verify(req, men) {
    const out = { ok: [], bad: [], missing: [], extra: [] }, by = new Map((men || []).map((m) => [String(m.pid), m]));
    for (const [pid, S] of Object.entries(req || {})) {
      const m = by.get(String(pid)); if (!m) { out.missing.push(String(pid)); continue; }
      const got = norm(m.sched || {}), want = norm(S);
      if (same(got, want)) out.ok.push(String(pid)); else out.bad.push({ pid: String(pid), want, got });
    }
    for (const m of men || []) if (!(String(m.pid) in (req || {}))) out.extra.push(String(m.pid));
    out.match = !out.bad.length && !out.missing.length;
    return out;
  }
  // From the old planners (kept as they are: nothing is deleted). days = sbx-dt-days[team], saves = sbx-dt-plans[team],
  // roster = [{ pid, s: [7 skills] }]. A day plan for "everyone" keeps its spread as the team default; a day plan for
  // some men keeps those men and leaves the rest Not set; Fix weak spots is worked out per man now, from today's skills.
  function migrate(days, saves, roster) {
    const R = (roster || []).map((p) => ({ pid: String(p.pid), s: p.s || [] })), plans = [], week = {}, notes = [];
    const D = days || {};
    for (const p of D.plans || []) {
      const id = String(p.id || "d" + plans.length), name = String(p.name || "Day plan").slice(0, 40), some = p.men !== "all";
      const plan = { id, name, def: null, men: {}, from: "day plan" };
      if (p.type === "weak") { for (const m of R) if (!some || (p.men || []).map(String).includes(m.pid)) plan.men[m.pid] = weak(m.s); plan.from = "day plan (Fix weak spots, worked out from the skills on the day it was brought over)"; }
      else if (!some) plan.def = norm(p.balls);
      else for (const pid of (p.men || []).map(String)) plan.men[pid] = norm(p.balls);
      if (some) { const n = R.filter((m) => !plan.men[m.pid]).length; if (n) notes.push(name + ": " + n + " Not set"); }
      plans.push(plan);
    }
    for (const [d, id] of Object.entries(D.week || {})) if (plans.some((p) => p.id === String(id))) week[d] = String(id);
    for (const s of saves || []) {
      let name = String(s.name || "Saved plan").slice(0, 34); if (plans.some((p) => p.name === name)) name += " (DT)";
      const plan = { id: "t" + (+s.at || 0).toString(36) + plans.length, name, def: null, men: {}, from: "Deluxe Trainer TP plan" };
      for (const [pid, S] of Object.entries(s.balls || {})) if (isSpread(S)) plan.men[String(pid)] = norm(S);
      const n = R.filter((m) => !plan.men[m.pid]).length; if (n) notes.push(name + ": " + n + " Not set");
      plans.push(plan);
    }
    return { plans, week, notes };
  }
  const api = { SK, IDS, BAG, zero, tot, norm, same, key, inc, dec, weak, PRESETS, presets, presetLib, usePresets, presetOf, builtinOf, KIND_ALIAS, effective, hasOwn, edit, giveAll, applyTo, impact, label, fmt, nameSaysP, isPitcher, normRoles, isPreset, presetPlan, mix, status, resolve, today, targets, shares, verify, migrate };
  root.SBXCB = Object.freeze(api);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
