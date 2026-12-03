// 📻 SmallBall Radio · the dialogue library's registry.
// The booth's words live in radio/dialogue/*.js, one file per kind of talk (play-by-play, analysis, banter, comedy,
// the guests, lore, stories, trivia, Synthia, the network). Each file fills this registry; the engine (radio.js) reads
// it. Writing or fixing commentary never needs a change to the engine. See docs/radio-dialogue.md for the format.
//
//   SBXR.add(category, [lines], defaults)   a pool of single lines. A line is a string, or { t, who, humor, needs,
//                                           topic, w, tier, resp, id } (only t is required).
//   SBXR.conv(category, [convs], defaults)  scripted exchanges. A conversation is [[who, text], …] or
//                                           { lines: [[who, text | [alternatives]], …], humor, needs, topic, w, id }.
//   SBXR.set(key, value)                    a structured block (the lore, the stories, the guests' cards…)
//
// who: "p" Mack · "c" Dewey · "s" Synthia · "g" whichever guest is in the booth · "quiz" Chet · "qb" Brock ·
//      "obvious" Gary. humor: "comedy" (only with Booth humor: Comedy) or "classic" (only with Classic); leave it out
//      for both. needs: a game situation that must be true on screen (see NEEDS in radio.js), e.g. "runnerOnFirst".
// Every line and conversation gets a stable id (its category plus a fingerprint of its words, or the id you give it),
// which is how the booth remembers what it has already said, across games and pages.
(() => {
  const X = (globalThis.SBXR = globalThis.SBXR || {});
  if (X.add) return;
  const hash = (s) => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const LIB = (X.LIB = { pools: {}, convs: {}, data: {}, byText: new Map(), problems: [] });
  const apply = (o, def) => { for (const k in def || {}) if (o[k] === undefined) o[k] = def[k]; return o; };
  X.hash = hash;
  X.add = (cat, items, def) => {
    const a = LIB.pools[cat] || (LIB.pools[cat] = []);
    for (const x of items || []) {
      const e = apply(typeof x === "string" ? { t: x } : Object.assign({}, x), def);
      if (typeof e.t !== "string" || !e.t.trim()) { LIB.problems.push(`${cat}: a line with no words`); continue; }
      e.cat = cat; e.id = cat + "#" + (e.id || hash(e.t));
      a.push(e); if (!LIB.byText.has(e.t)) LIB.byText.set(e.t, e);
    }
    return a;
  };
  X.conv = (cat, items, def) => {
    const a = LIB.convs[cat] || (LIB.convs[cat] = []);
    for (const x of items || []) {
      const c = apply(Array.isArray(x) ? { lines: x } : Object.assign({}, x), def);
      if (!Array.isArray(c.lines) || !c.lines.length) { LIB.problems.push(`${cat}: a conversation with no lines`); continue; }
      c.lines = c.lines.map((l) => (Array.isArray(l) ? { w: l[0], alts: [].concat(l[1]), o: l[2] || {} } : { w: l.w, alts: [].concat(l.t), o: l }));
      if (c.lines.some((l) => !l.w || !l.alts.length || l.alts.some((t) => typeof t !== "string"))) { LIB.problems.push(`${cat}: a conversation line is missing its speaker or words`); continue; }
      c.cat = cat; c.id = cat + "#" + (c.id || hash(c.lines.map((l) => l.w + ":" + l.alts[0]).join("|")));
      a.push(c);
    }
    return a;
  };
  X.set = (key, v) => { LIB.data[key] = v; return v; };
})();
