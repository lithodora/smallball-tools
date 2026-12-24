// SmallBall Club Kit: a small helper that runs inside the trainer page itself, for the Asst. Trainer's buttons.
// SmallBall publishes window.smallballView (turns field spots into screen points) and window.smallballPractice (the
// trainer you're using). The kit's buttons do exactly what your own drag-and-drop does, through the trainer's own
// calls: pick a man up and set him down on a spot (SmallBall then swaps, rests or puts him on deck by its own rules),
// or select him. It only acts when you press a kit button; it never plays, trains or saves anything by itself.
// The one switch that changes the drill itself is 🚫 Don't Chase Balls (below), and only when you turn it on.
(() => {
  const key = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const REST = { x: 160, y: 60 };   // inside SmallBall's rest area (foul ground past first base)
  function findMan(f, d) {
    const men = (f.men || []).filter((m) => !m.gone);
    if (d.pid != null) { const m = men.find((m) => String(m.pid) === String(d.pid)); if (m) return m; }
    const want = key(d.name);
    const exact = men.find((m) => key(m.name) === want); if (exact) return exact;
    const part = men.filter((m) => want && key(m.name) && (key(m.name).startsWith(want) || want.startsWith(key(m.name))));
    return part.length === 1 ? part[0] : null;
  }
  function trainer() { const D = window.smallballPractice; return D && D.active && D.field && !D.dtPaused ? D : null; }
  // Rep hooks (rep limit, Cleats Off, drills) wrap the Standard Trainer's link.queue. When queue comes from the link's
  // prototype, each call looks it up there again instead of keeping the copy from when the kit hooked in, so every rep
  // still goes through the trainer's current queue, whatever changes it later.
  function queueNext(L) {
    const own = Object.prototype.hasOwnProperty.call(L, "queue"), q = L.queue;
    return (self) => { if (own) return q; try { const p = Object.getPrototypeOf(self); const f = p && p.queue; if (typeof f === "function") return f; } catch (_) {} return q; };
  }
  // 🏋️ Deluxe Trainer (SmallBall v0.8.22, Dec 4): window.__sbDt while open (<html class="dt-open">, root #dt). The bridge
  // notes each man's TP and skills when DT opens and publishes the club, the start and that base on <html data-sbx-dt>,
  // plus a running total on data-sbx-dt-sum, so the Club Kit's ✅ Finish training can wrap up a DT session.
  const DTK = { team: 0, at: 0, base: null, sumAt: 0, log: [] };
  const DT_SK = ["pitch_skill", "catch_skill", "pass_power", "run_speed", "swing_skill", "swing_power", "contact_odds"];
  const DT_SAY = [["Bullpen", "pen"], ["Throwing lane", "lane"], ["Power cage", "power"], ["Skill cage", "skill"], ["Contact cage", "contY"], ["Track", "track"], ["Catching", "gun"], ["Gun", "gun"]];
  function dtStat(m, txt) {
    if (!m || m.pid == null || typeof txt !== "string") return; const i = txt.indexOf(" \u00b7 "); if (i < 0) return;
    const nm = txt.slice(0, i), rest = txt.slice(i + 3), k = (DT_SAY.find(([p]) => nm.startsWith(p)) || [])[1]; if (!k) return;
    const v = parseFloat((rest.match(/-?\d+(\.\d+)?/) || [])[0]), S = DTK.st || (DTK.st = {}), P = S[m.pid] || (S[m.pid] = {}), o = P[k] || (P[k] = { n: 0, sum: 0, best: null, last: "" });
    o.last = rest; o.t = Date.now(); if (!isNaN(v)) { o.n++; o.sum += v; o.v = v; o.best = o.best == null ? v : k === "track" ? Math.min(o.best, v) : Math.max(o.best, v); }
  }
  function dtNow() { const t = window.__sbDt; return t && t.srv && t.teamId && document.documentElement.classList.contains("dt-open") ? t : null; }
  // 👆 Phone tap zones (kit.js dtzField): right after DT's own pointerdown on its field (this listens as it bubbles up, so DT's
  // canvas listener has run), mark whether DT picked up a man, so the kit's tap-to-zoom only acts on open ground. Read-only.
  if (!window.__sbxDtHit) { window.__sbxDtHit = 1; document.addEventListener("pointerdown", (e) => { const c = e.target; if (!c || c.id !== "dt-cv") return;
    try { const t = window.__sbDt, d = t && t.drag; c.dataset.sbxHit = (d && d.m ? "man" : "none") + ":" + Date.now(); } catch (_) {} }); }
  setInterval(() => { try {
    const t = dtNow(), r = document.documentElement;
    if (!t) { if (r.dataset.sbxDt) { delete r.dataset.sbxDt; delete r.dataset.sbxDtSum; } DTK.team = 0; DTK.base = null; return; }
    // 📈 Station stats (Slip, Dec 5): DT says each result over the man's head ("Bullpen · 57 mph", "Power cage · 312 ft",
    // "Throwing lane · 210 ft, on line", "Skill cage · on target 64%", "Track · lap in 12.3 s"). Read-only: the kit keeps each
    // man's last, best and average for this DT session.
    if (!t.__sbxSay && typeof t.sayFor === "function") { const sf = t.sayFor; t.sayFor = function (m, txt, ...a) { try { dtStat(m, txt); } catch (_) {} return sf.call(this, m, txt, ...a); }; t.__sbxSay = true; }
    dtxHook(t);
    if (!t.__sbxRep && typeof t.rep === "function") { const rp = t.rep; t.rep = function (...a) { DTK.log.push(performance.now()); if (DTK.log.length > 2000) DTK.log.splice(0, 1000); return rp.apply(this, a); }; t.__sbxRep = true; }
    const men = (t.men || []).filter((m) => m && m.pid != null);
    if (DTK.team !== t.teamId || !DTK.base) {
      const base = {}; let ok = 0;
      for (const m of men) { const c = t.srv.card(m.pid); if (!c) continue; ok++; base[m.pid] = { tp: Math.round(+t.srv.fitLeft(m.pid) || 0), s: DT_SK.map((k) => Math.round(+c[k] || 0)) }; }
      if (!ok) return;
      DTK.team = t.teamId; DTK.at = Date.now(); DTK.base = base; DTK.st = {};
      // 😴 Start DT with Rest All (Slip, Dec 4; on to start, localStorage sbx-dt-restall "0" = off): everyone starts in the
      // rest area when DT opens a club, so nobody trains until you place him or start AutoTrain. Uses DT's own Rest All.
      let ra = true; try { ra = localStorage.getItem("sbx-dt-restall") !== "0"; } catch (_) {}
      if (ra) setTimeout(() => { try { const tt = dtNow(); if (tt && !tt.auto && typeof tt.restAll === "function") tt.restAll(); } catch (_) {} }, 400);
      r.dataset.sbxDt = JSON.stringify({ team: DTK.team, at: DTK.at, base });
    }
    let spent = 0, gained = 0;
    for (const [pid, b] of Object.entries(DTK.base)) { const c = t.srv.card(Number(pid)) || t.srv.card(pid); if (!c) continue;
      spent += Math.max(0, b.tp - Math.round(+t.srv.fitLeft(Number(pid)) || 0)); DT_SK.forEach((k, i) => { gained += Math.max(0, Math.round(+c[k] || 0) - b.s[i]); }); }
    const v = JSON.stringify({ team: DTK.team, spent, gained, min: Math.round((Date.now() - DTK.at) / 60000), bg: Math.round((DTK.bgMs || 0) / 60000) });
    if (r.dataset.sbxDtSum !== v) r.dataset.sbxDtSum = v;
  } catch (_) {} }, 1000);
  // 🧝 DarkElf Mode and DT smoothing (Slip, Dec 19, asked for by DarkElf, who trains one man at a time with him picked).
  // 🔔 Skill chime: DT's own per-gain "stars" sound only ever played in the old DT; the new one is silent. The kit rings a
  // small bell when a man really gains a point: his skill passes the highest whole number he has had since DT opened
  // (DT's yellow star also fires on part of a point, or on a point won back after a leak). Off / picked man / everyone
  // (localStorage sbx-dt-chime off|pick|all; "everyone" rings at most every 1.5 s). 🧝 DarkElf Mode (sbx-dt-darkelf "1")
  // turns the chime on for the picked man. It uses DT's own stars sound, plus a bell when he reaches a new star (60, 70…).
  // 🛋 Roomier rest areas (on for everyone, sbx-dt-roomy "0" = off): DT drops resting men at random inside two small
  // circles (radius 30), so they clump and are hard to grab. The kit gives each resting man his own spot in DT's own two
  // rest areas (still DT's goRest/walkTo, same areas), and he stands still there instead of drifting back into the clump.
  // 😮‍💨 0 TP → rest (on for everyone, sbx-dt-0rest "0" = off): DT turns a spent man's AutoTrain off but leaves him standing
  // at his station ("he waits here"), so the next AutoTrain man can't get in. After 1.5 s under 1 TP he walks to rest (also when DT left him idle beside the station) (DT's own
  // goRest), which frees the station; DT's own AutoTrain then sends its next man. The catch circle is left alone.
  const DTX = { hi: {}, team: 0, chimeAt: 0, spent: new Map(), actx: null };
  const lsv = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (_) { return d; } };
  const dtChimeMode = () => { const c = lsv("sbx-dt-chime", "off"); return c === "off" && lsv("sbx-dt-darkelf", "0") === "1" ? "pick" : c; };
  const dtRoomy = () => lsv("sbx-dt-roomy", "1") !== "0";
  const dtSpentRest = () => lsv("sbx-dt-0rest", "1") !== "0";
  // 🥧 TP pies under the men (Slip, Dec 20: "TP pies under each SmallBall player in the DT"; on for everyone, sbx-dt-pies
  // "0" = off): a flat pie on the grass under each man's feet, drawn just before DT draws him, so his sprite always sits
  // on top of it (never covers a player). Green, gold at 30% or less, an orange ring when he's out. Read-only.
  const DTP = { on: true, at: 0 };
  // 🧍 Player size (Slip, Dec 20: "XL mode on the DT"; sbx-dt-size m|l|xl, M to start): DT draws every man at one fixed
  // size, so the kit draws him bigger around his own feet (L 1.4×, XL 1.8×, the game player's L and kit XL). Only the
  // drawing grows: where he stands, where you grab him and everything DT does stay the same.
  const DT_SIZES = { m: 1, l: 1.4, xl: 1.8 };
  const dtPiesOn = () => { const n = performance.now(); if (n - DTP.at > 1000) { DTP.at = n; DTP.on = lsv("sbx-dt-pies", "1") !== "0"; DTP.k = DT_SIZES[lsv("sbx-dt-size", "m")] || 1; } return DTP.on; };
  const dtSizeK = () => { dtPiesOn(); return DTP.k || 1; };
  // The pie turns slowly, one turn every 2.4 s like SmallBall's own TP ring, so a small slice doesn't stay hidden behind his legs (Slip, Dec 21).
  function dtPie(t, m) {
    const g = t.g, S = t.srv; if (!g || !S || typeof S.fitLeft !== "function" || m == null || m.pid == null || !isFinite(m.x) || !isFinite(m.y)) return;
    const fm = +(S.config && S.config.fit_max) || 100, p = Math.max(0, Math.min(1, (+S.fitLeft(m.pid) || 0) / fm)), r = 14 * (1 + (dtSizeK() - 1) * 0.6);
    g.save(); g.translate(m.x, m.y + 1); g.scale(1, 0.5); g.globalAlpha = 0.92;
    g.fillStyle = "rgba(0,0,0,.45)"; g.beginPath(); g.arc(0, 0, r + 1.5, 0, 7); g.fill();
    if (p > 0) { g.fillStyle = p > 0.3 ? "#3fbf5a" : "#e7b43a"; g.beginPath(); g.moveTo(0, 0); const a0 = (performance.now() / 2400 % 1) * Math.PI * 2 - Math.PI / 2; g.arc(0, 0, r, a0, a0 + Math.PI * 2 * p); g.closePath(); g.fill(); }
    else { g.strokeStyle = "#ff8a2a"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r - 1, 0, 7); g.stroke(); }
    // 👆 The picked man (Slip, Dec 21: "Selected men needs to be more obvious on the spinning pie"): a thick pulsing gold ring
    // round his pie and a bobbing gold arrow over his head.
    if (t.men && t.men[t.active] === m) { const ph = (Math.sin(performance.now() / 180) + 1) / 2;
      g.globalAlpha = 1; g.shadowColor = "rgba(255,215,60,.95)"; g.shadowBlur = 10 + 8 * ph; g.strokeStyle = "#ffd23a"; g.lineWidth = 3.5 + 1.5 * ph;
      g.beginPath(); g.arc(0, 0, r + 4 + 2 * ph, 0, 7); g.stroke(); g.shadowBlur = 0; g.strokeStyle = "#fff"; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, r + 4 + 2 * ph, 0, 7); g.stroke();
      g.restore(); g.save(); const k = dtSizeK(), y = m.y - 48 * k - 6 * ph; g.translate(m.x, y);
      g.fillStyle = "#ffd23a"; g.strokeStyle = "rgba(60,30,0,.85)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-8, -9); g.lineTo(8, -9); g.lineTo(0, 2); g.closePath(); g.fill(); g.stroke(); }
    g.restore();
  }
  // DT's rest areas are {x:48,y:205} (top-left corner, outside the track) and {x:200,y:305} (by the REST sign, left of the
  // wall), on DT's 1024×768 field. Spots are feet, nearest the old centre first, about a man's width apart.
  const DT_REST = [
    [[55, 194], [23, 194], [86, 189], [58, 236], [23, 236], [23, 277], [23, 319], [23, 360], [23, 401]],
    [[196, 302], [160, 302], [194, 266], [158, 261], [124, 302], [154, 347], [118, 347], [115, 389]]];
  // 🔢 Numbered rest spots (Slip, Dec 21: "number resting zones for roster order … 1-12, #1 always goes to #1 … Predictable.
  // Same guy in same spot"). The same 17 spots, numbered in reading order: roster man #1 always rests on spot 1, #2 on 2…
  // (roster order = the order SmallBall lists the club's men). A man past the 17th takes the first free spot.
  // Slip (Dec 21, 5:28 AM MT: "1-4 left of track 5-12 right side" + "stack 3 men 3 men then 2"): 1–4 in the top-left corner
  // OUTSIDE DT's running path, 5–12 inside the track by the THROW board in rows of 3, 3, 2; nobody stands on the track, so a
  // field skin's track can run through. 13–17 are overflow spots.
  const DT_RO = [[20, 192], [54, 186], [20, 238], [20, 284],
    [104, 258], [146, 258], [188, 258], [104, 302], [146, 302], [188, 302], [104, 346], [146, 346],
    [230, 258], [122, 214], [160, 214], [188, 346], [20, 330]];
  function dtRosterIdx(t, m) { const R = (t.srv && t.srv.team && t.srv.team.roster) || []; let i = R.findIndex((x) => x && x.player_id === m.pid);
    if (i < 0) i = (t.men || []).indexOf(m); return i; }
  function dtRestNums(t) {
    const g = t.g, n = Math.min(DT_RO.length, (t.men || []).length); if (!g || !n) return;
    g.save(); g.font = "800 13px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 3; g.strokeStyle = "rgba(0,0,0,.6)"; g.fillStyle = "rgba(255,255,255,.88)";
    for (let i = 0; i < n; i++) { const [x, y] = DT_RO[i]; g.strokeText(String(i + 1), x, y + 17); g.fillText(String(i + 1), x, y + 17); }
    g.restore();
  }
  // 📏 Throw lane distances (Slip, Dec 21: "Only add the numbers to the throw cage but make them more subtle like they blend
  // with grass"; this replaced the 1.300.0 cage split tags). Feet from the thrower, painted faintly on the turf like chalk
  // marks: a tick every 25 ft, a number every 50 ft. DT: the ball lands at x = 680 − ft × 1.69, the lane ends at 272.
  // Drawn before the men, so nothing covers anyone. Switch: sbx-dt-cagetag ("0" = off; key kept from the old tags).
  const DT_LANE = { y: 222, from: 680, end: 272, ppf: 1.69, top: 207, bot: 237 };
  const dtCageTagOn = () => { try { return localStorage.getItem("sbx-dt-cagetag") !== "0"; } catch (_) { return true; } };
  function dtCageTags(t) {
    const g = t.g; if (!g) return;
    const L = DT_LANE; g.save(); g.textAlign = "center"; g.textBaseline = "middle"; g.globalCompositeOperation = "soft-light";
    for (let pass = 0; pass < 2; pass++) {   // soft-light tints the grass; a faint normal pass keeps it readable
      if (pass) { g.globalCompositeOperation = "source-over"; g.globalAlpha = 0.22; } else g.globalAlpha = 0.9;
      for (let ft = 25; L.from - ft * L.ppf >= L.end; ft += 25) {
        const x = L.from - ft * L.ppf, big = ft % 50 === 0;
        g.strokeStyle = "#f4f7ef"; g.lineWidth = big ? 2 : 1.4;
        g.beginPath(); g.moveTo(x, L.top + 1); g.lineTo(x, L.top + (big ? 7 : 5)); g.moveTo(x, L.bot - (big ? 7 : 5)); g.lineTo(x, L.bot - 1); g.stroke();
        if (big) { g.fillStyle = "#f4f7ef"; g.font = "700 13px system-ui, sans-serif"; g.fillText(String(ft), x, L.y + 1); }
      }
    }
    g.restore();
  }
  // 🔥 Throw heat map (Slip, Dec 21: "Heat map per man … then add avg throw for man on the scoreboard"). Each man's last
  // 10 throws on the lane are kept (where DT landed the ball); the man on the lane (or the last one who threw) gets a soft
  // warm glow where his balls landed, hotter where they stack, newest brightest, burned into the grass under the men.
  // His average of those throws sits on a little tab under DT's THROW board. Switch: sbx-dt-heat ("0" = off).
  const DTH = { men: {}, pend: null, last: null, av: {}, by: {} };
  const dtHeatOn = () => { try { return localStorage.getItem("sbx-dt-heat") !== "0"; } catch (_) { return true; } };
  function dtHeatHook(t) {
    if (typeof t.throwBall === "function") { const tb = t.throwBall; t.throwBall = function (x0, y0, z, dx, dy, ...a) {
      try { if (dy > 198 && dy < 246 && dx >= 268 && dx <= 684) DTH.pend = { x: dx, y: dy }; } catch (_) {} return tb.call(this, x0, y0, z, dx, dy, ...a); }; }
    if (typeof t.reading === "function") { const rd = t.reading; t.reading = function (m, bd, v, ...a) {
      try { if (DTH.team !== this.teamId) { DTH.team = this.teamId; DTH.men = {}; DTH.last = null; DTH.av = {}; DTH.by = {}; }
        if ((bd === "throw" || bd === "power" || bd === "pitch") && m && m.pid != null && isFinite(+v)) {   // per-man last 10, for the board averages
          const A = DTH.av[bd] || (DTH.av[bd] = {}), L = A[m.pid] || (A[m.pid] = []); L.push(+v); if (L.length > 10) L.shift(); DTH.by[bd] = m.pid; }
        if (bd === "throw" && m && m.pid != null && isFinite(+v)) {
        const P = DTH.pend || { x: Math.max(DT_LANE.end, DT_LANE.from - v * DT_LANE.ppf), y: DT_LANE.y }; DTH.pend = null;
        const L = DTH.men[m.pid] || (DTH.men[m.pid] = []); L.push({ x: P.x, y: P.y, ft: +v }); if (L.length > 10) L.shift(); DTH.last = m.pid;
      } } catch (_) {} return rd.call(this, m, bd, v, ...a); }; }
  }
  function dtHeatWho(t) {
    if (DTH.team !== t.teamId) return null;
    const on = (t.men || []).find((m) => m && m.slot && m.slot.st && m.slot.st.id === "lane" && DTH.men[m.pid]);
    return on ? on.pid : DTH.last;
  }
  function dtHeat(t) {
    const g = t.g, pid = dtHeatWho(t), H = pid != null && DTH.men[pid]; if (!g || !H || !H.length) return; const n = H.length;
    g.save();
    for (let pass = 0; pass < 2; pass++) { g.globalCompositeOperation = pass ? "source-over" : "soft-light"; g.globalAlpha = pass ? 0.35 : 0.95;
      H.forEach((p, i) => { const age = (i + 1) / n, r = 18, gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        gr.addColorStop(0, "rgba(255," + ((120 + 60 * (1 - age)) | 0) + ",40," + (0.35 + 0.45 * age).toFixed(2) + ")"); gr.addColorStop(1, "rgba(255,150,40,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); }); }
    g.restore();
  }
  // Board averages (Slip, Dec 21: "Replace off and on with avg inside the scoreboard. Any way for averages on the cages
  // as well?"): just for the frame DT draws, the THROW board's second line ("on line" / "3 ft off") reads "avg 187 ft",
  // and the POWER and PITCH boards trade their "best" line with the man's average every 3 s. The man is whoever made the
  // board's last reading; average of his last 10. DT's own board text is put back right after it draws (display only).
  // Skill and Contact boards already show a running on-target %, so they're left alone.
  function dtAvgOf(bd) { const pid = DTH.by[bd], L = pid != null && DTH.av[bd] && DTH.av[bd][pid]; return L && L.length ? Math.round(L.reduce((a, v) => a + v, 0) / L.length) : null; }
  function dtBoardsAvg(t) {
    const B = t.boards; if (!B || DTH.team !== t.teamId) return null; const keep = {};
    const tw = dtAvgOf("throw"); if (tw != null && typeof B.throw === "string") { keep.throw = B.throw; B.throw = B.throw.split("|")[0] + "|avg " + tw + " ft"; }
    const showAvg = Math.floor(performance.now() / 3000) % 2 === 0;
    for (const [bd, u] of [["power", " ft"], ["pitch", " mph"]]) { const a = dtAvgOf(bd); if (a == null || typeof B[bd] !== "string") continue;
      const [h, d] = B[bd].split("|"); if (d && !showAvg) continue; keep[bd] = B[bd]; B[bd] = h + "|avg " + a + u; }
    return keep;
  }
  // 🎨 Modern field (Slip, Dec 21: "Add modern skin toggle"). Swaps DT's own field picture (t.img.field, the 1024×631 art
  // drawn under the 137 px header) for Slip's Nano Banana field, hosted on smallball.club (CORS open, so the canvas stays
  // clean for clips). Cages, machines, boards and men are DT's own sprites on top, so nothing moves. Off puts DT's picture
  // back. If the picture can't load, DT's own field stays. Switch: sbx-dt-skin ("modern" = on).
  const DT_SKINS = { modern: "https://smallball.club/club-kit/dt-skins/modern-v1.webp" };
  const dtSkinKey = () => { try { return localStorage.getItem("sbx-dt-skin") || ""; } catch (_) { return ""; } };
  function dtSkin(t) {
    const I = t.img; if (!I) return; const want = DT_SKINS[dtSkinKey()] || ""; if (t.__sbxSkinWant === want) return;
    if (!t.__sbxField0 && I.field && !I.field.__sbxSkin) t.__sbxField0 = I.field;
    t.__sbxSkinWant = want;
    if (!want) { if (t.__sbxField0) I.field = t.__sbxField0; dtSkinWall(t, false); return; }
    const im = new Image(); im.crossOrigin = "anonymous"; im.__sbxSkin = true;
    im.onload = () => { if (t.__sbxSkinWant === want) { if (!t.__sbxField0 && I.field && !I.field.__sbxSkin) t.__sbxField0 = I.field; let f = im; try { f = dtSkinShade(im); } catch (_) {} I.field = f; dtSkinWall(t, true); } };
    im.src = want;
  }
  // 🧱 One outfield wall on the Modern field (Slip, Dec 21: "Fence is peeling off in modern DT"): the Modern picture has its own
  // padded wall painted in, a little wider than DT's grey wall pieces, so the two showed side by side at the ends. On Modern the
  // kit blanks DT's wall pieces (same size, see-through) and the painted wall is the only one; back to classic puts them back.
  const DT_WALLS = ["2", "3L", "3R", "4L", "4R", "5L", "5R", "6L", "6R", "7L", "7R"];
  function dtSkinWall(t, off) {
    const I = t.img; if (!I) return; const W = t.__sbxWall0 || (t.__sbxWall0 = {});
    for (const k of DT_WALLS) { const cur = I[k]; if (!cur) continue;
      if (off) { if (cur.__sbxBlank) continue; W[k] = cur; const c = document.createElement("canvas"); c.width = cur.width || 1; c.height = cur.height || 1; c.__sbxBlank = true; I[k] = c; }
      else if (cur.__sbxBlank && W[k]) I[k] = W[k]; }
  }
  // 👋 Welcome in the outfield grass (Slip, Dec 21: "a rotating welcome message when you pull it up … Nothing stays").
  // When DT opens a club: "WELCOME BACK, <first name>" fades into the outfield, then "<CLUB NAME>" with "NOW TRAINING",
  // then the grass is clear again (about 7 s, once per club per page). Burned into the turf like the lane marks
  // (soft-light + a faint normal pass), drawn before the men so nobody is covered. First name only (owner-name rule).
  // Name: SmallBall's own /account/me nick (read once). Switch: sbx-dt-welcome ("0" = off).
  const DTW = { cx: 450, cy: 455, rx: 290, ry: 98, pts: null, me: null, asked: false, team: null, t0: 0 };
  const dtWelcomeOn = () => { try { return localStorage.getItem("sbx-dt-welcome") !== "0"; } catch (_) { return true; } };
  function dtwFirst(nm) {
    nm = String(nm || "").replace(/\s+/g, " ").trim();
    if (/^[A-Z][a-z]+(?: [A-Z][a-z'’-]+){1,2}$/.test(nm) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)$/i.test(nm.split(" ")[0])) nm = nm.split(" ")[0];
    return nm.slice(0, 18);
  }
  function dtwAsk() {
    if (DTW.asked) return; DTW.asked = true;
    try { fetch("/account/me", { credentials: "same-origin" }).then((r) => (r.ok ? r.json() : null)).then((j) => { DTW.me = dtwFirst(j && j.account && j.account.nick); }).catch(() => { DTW.me = ""; }); } catch (_) { DTW.me = ""; }
  }
  function dtwArc(g, s, fs0, a) {
    const W = DTW; if (!W.pts) { const P = []; let L = 0, p = null; for (let t = -Math.PI; t <= 0; t += 0.004) { const q = [W.cx + W.rx * Math.cos(t), W.cy + W.ry * Math.sin(t)]; if (p) L += Math.hypot(q[0] - p[0], q[1] - p[1]); P.push([L, q[0], q[1], t]); p = q; } W.pts = P; W.max = P[P.length - 1][0] * 0.62; }
    let fs = fs0; g.font = "900 " + fs + "px system-ui, sans-serif"; let w = g.measureText(s).width + s.length * 3;
    if (w > W.max) { fs = Math.max(15, Math.floor(fs * W.max / w)); g.font = "900 " + fs + "px system-ui, sans-serif"; w = g.measureText(s).width + s.length * 3; }
    const P = W.pts, mid = P[P.length - 1][0] / 2;
    for (let pass = 0; pass < 2; pass++) {
      g.globalCompositeOperation = pass ? "source-over" : "soft-light"; g.globalAlpha = (pass ? 0.18 : 0.95) * a; g.fillStyle = "#f2f7ea";
      let pos = mid - w / 2, j = 0;
      for (const ch of s) { const cw = g.measureText(ch).width + 3, c = pos + cw / 2; while (j < P.length - 1 && P[j][0] < c) j++; const pt = P[j];
        g.save(); g.translate(pt[1], pt[2]); g.rotate(Math.atan2(W.ry * Math.cos(pt[3]), -W.rx * Math.sin(pt[3]))); g.scale(1, 0.82); g.fillText(ch, 0, 0); g.restore(); pos += cw; }
    }
  }
  function dtwSub(g, s, a) {
    g.font = "800 15px system-ui, sans-serif";
    for (let pass = 0; pass < 2; pass++) { g.globalCompositeOperation = pass ? "source-over" : "soft-light"; g.globalAlpha = (pass ? 0.18 : 0.95) * a; g.fillStyle = "#f2f7ea";
      g.save(); g.translate(DTW.cx, DTW.cy - DTW.ry + 36); g.scale(1, 0.85); g.fillText(s, 0, 0); g.restore(); }
  }
  function dtWelcome(t) {
    const W = DTW, g = t.g, team = t.srv && t.srv.team; if (!g || !team || !team.name) return;
    dtwAsk(); const now = performance.now();
    if (W.team !== t.teamId) { if (W.me == null && now - (W.wait || (W.wait = now)) < 1500) return; W.team = t.teamId; W.t0 = now + 500; W.wait = 0; }
    const e = (now - W.t0) / 1000; if (e < 0 || e > 7) return;
    const fade = (x, len) => Math.max(0, Math.min(1, x / 0.6, (len - x) / 0.6));
    g.save(); g.textAlign = "center"; g.textBaseline = "middle";
    try {
      if (e < 3) { const a = fade(e, 3); if (a > 0) dtwArc(g, ("Welcome back" + (W.me ? ", " + W.me : "")).toUpperCase(), 32, a); }
      else if (e > 3.3) { const a = fade(e - 3.3, 3.7); if (a > 0) { dtwArc(g, String(team.name).toUpperCase(), 34, a); dtwSub(g, "NOW TRAINING", a); } }
    } finally { g.restore(); }
  }
  // DT's station spots (Cn slots): power, skill, contact cages, bullpen, throwing lane, the catching gun's four
  const DT_SLOTS = [[650, 675], [815, 282], [775, 612], [125, 512], [686, 222], [850, 470], [905, 455], [870, 400], [925, 385]];
  function dtChime(big) { try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const a = DTX.actx || (DTX.actx = new AC()); if (a.state === "suspended") a.resume();
    const t0 = a.currentTime + 0.02, notes = big ? [1318.5, 1568, 2093] : [1568, 2093];
    notes.forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(), s = t0 + i * 0.11; o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.2, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.9);
      o.connect(g); g.connect(a.destination); o.start(s); o.stop(s + 0.95); });
  } catch (_) {} }
  function dtGain(t, c) {
    if (!c || c.player_id == null) return; if (DTX.team !== t.teamId) { DTX.team = t.teamId; DTX.hi = {}; }
    const pid = c.player_id, H = DTX.hi[pid] || (DTX.hi[pid] = {}); let up = false, big = false;
    for (const k of DT_SK) { const v = Math.floor(+c[k]); if (!isFinite(v)) continue;
      if (H[k] == null) { const pv = t.seen && t.seen.get ? +t.seen.get(pid + ":" + k) : NaN; H[k] = isFinite(pv) ? Math.floor(pv) : v; }
      if (v > H[k]) { if (Math.floor(v / 10) > Math.floor(H[k] / 10)) big = true; H[k] = v; up = true; } }
    if (!up) return; const mode = dtChimeMode(); if (mode !== "pick" && mode !== "all") return;
    if (mode === "pick") { const a = t.men && t.men[t.active]; if (!a || a.pid !== pid) return; }
    const now = performance.now(); if (now - DTX.chimeAt < (mode === "all" ? 1500 : 250)) return; DTX.chimeAt = now; DTX.rang = (DTX.rang || 0) + 1;
    // DT's own "stars" sound (the old DT chime) when DT's sound is on; the kit's bell when DT is muted, and on a new star
    if (!t.muted && typeof t.sound === "function") { try { t.sound({ kind: "ui", what: "stars" }); } catch (_) {} if (big) dtChime(true); } else dtChime(big);
  }
  function dtRestSpot(t, m) {
    const ri = dtRosterIdx(t, m); if (ri >= 0 && ri < DT_RO.length && ri < (t.men || []).length) return ri;
    const taken = new Set(); for (const o of t.men || []) if (o && o !== m && o.__sbxRs != null && (o.mode === "rest" || o.mode === "walk") && !o.slot && !o.run && !o.toTrack) taken.add(o.__sbxRs);
    const mine = new Set((t.men || []).map((o) => dtRosterIdx(t, o)).filter((i) => i >= 0 && i < DT_RO.length));
    for (let i = 0; i < DT_RO.length; i++) if (!taken.has(i) && !mine.has(i)) return i;
    for (let i = 0; i < DT_RO.length; i++) if (!taken.has(i)) return i;
    return null;
  }
  // 🌑 Shadows on the Modern field (Slip, Dec 21: "Do we need shadows for all the stuff too?"): DT's classic field has a shadow
  // painted under every cage, board and machine; the Modern picture has none, so they looked pasted on. The kit bakes soft
  // shadows into its copy of the Modern picture once, at each of DT's own sprite spots (walls left out), falling down-right.
  const DT_SHADE = [["display_contact", 828, 682, 62], ["display_pitch", 74, 635, 100], ["display_power", 529, 693, 63], ["display_skill", 678, 303, 63], ["display_throw", 175, 228, 62],
    ["gun_green", 762, 222, 108], ["gun_red2", 595, 610, 106], ["gun_yellow", 722, 551, 108], ["single_cannon", 877, 577, 13]];
  function dtSkinShade(im) {
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"), k = im.width / 1024; x.drawImage(im, 0, 0);
    x.save(); x.scale(k, k); x.translate(0, -137); x.globalCompositeOperation = "multiply";
    for (const [, sx, sy, w] of DT_SHADE) { const cx = sx + w * 0.58, cy = sy - 1, rx = w * 0.6 + 5, ry = Math.max(7, w * 0.16);
      x.save(); x.translate(cx, cy); x.scale(1, ry / rx); const gr = x.createRadialGradient(0, 0, rx * 0.25, 0, 0, rx); gr.addColorStop(0, "rgba(0,0,0,.6)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gr; x.beginPath(); x.arc(0, 0, rx, 0, 7); x.fill(); x.restore(); }
    x.restore(); c.__sbxSkin = true; return c;
  }
  // 🧤 Bullpen: cage or catcher (Slip, Dec 21: "Add an option for the bullpen to have cage or catcher"). DT draws its bullpen as
  // one picture (display_pitch: the net plus the PITCH board). Catcher swaps that picture for one with the PITCH board only and
  // a crouched catcher behind it, cut from the Modern field art (where Slip's Nano catcher sits), so the pitcher throws to him.
  // Works on the classic and Modern field. Switch: sbx-dt-pen ("catcher"; anything else = DT's cage).
  const DTPN = { want: "", src: null, c: null };
  function dtPen(t) {
    const I = t.img; if (!I) return; let want = ""; try { want = localStorage.getItem("sbx-dt-pen") === "catcher" ? "catcher" : ""; } catch (_) {}
    if (!t.__sbxPen0 && I.display_pitch && !I.display_pitch.__sbxPen) t.__sbxPen0 = I.display_pitch;
    if (!want) { if (t.__sbxPen0 && I.display_pitch !== t.__sbxPen0) I.display_pitch = t.__sbxPen0; return; }
    if (DTPN.c) { if (I.display_pitch !== DTPN.c) I.display_pitch = DTPN.c; return; }
    if (DTPN.src || !t.__sbxPen0) return; const im = new Image(); im.crossOrigin = "anonymous"; DTPN.src = im;
    im.onload = () => { try { const p0 = t.__sbxPen0, c = document.createElement("canvas"); c.width = 100; c.height = 70; const x = c.getContext("2d"), k = im.width / 1024;
      const cc = document.createElement("canvas"); cc.width = 52; cc.height = 46; const y = cc.getContext("2d");   // the catcher, feathered round the edge
      y.drawImage(im, 100 * k, 440 * k, 52 * k, 46 * k, 0, 0, 52, 46); y.globalCompositeOperation = "destination-in"; y.translate(26, 23); y.scale(1, 46 / 52);
      const gr = y.createRadialGradient(0, 0, 14, 0, 0, 26); gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)"); y.fillStyle = gr; y.beginPath(); y.arc(0, 0, 26, 0, 7); y.fill();
      x.drawImage(cc, 50 - 21, -2, 42, 37);
      x.drawImage(p0, 18, 28, 64, 42, 18, 28, 64, 42);   // DT's PITCH board, in front of him
      c.__sbxPen = true; DTPN.c = c; } catch (_) { DTPN.c = null; } };
    im.src = DT_SKINS.modern;
  }
  // ⚾ Cages on the field (Slip, Dec 21: "use the field to show what's happening in the batting cages … Chalk lines, Homer flags
  // … obvious which data is from which cage"). The big diamond in the middle of DT shows each cage's last man and his last 10,
  // in that cage's fence colour: 🔴 Power = chalk trails out of home plate + a pennant on the wall for every homer (gold = his
  // longest) + a banner on the centre-field wall (HR count, longest); 🟡 Contact = a ring round home plate that grows with his
  // contact %; 🟢 Skill = a heat map in a target ring in shallow centre (tight and hot when he's on target). Real: power
  // distance and every hit/miss (DT's readings). Made up: the direction of each power ball (DT has none), and 330 ft = homer.
  // Under the men (trails, ring, heat); pennants + banner go on the wall after DT's own drawing. Switch: sbx-dt-cages ("0" = off).
  const DTC = { team: null, pw: {}, ct: {}, sk: {}, by: {} };
  const dtCagesOn = () => { try { return localStorage.getItem("sbx-dt-cages") !== "0"; } catch (_) { return true; } };
  const DTC_H = { x: 455, y: 636 }, DTC_HR = 330, DTC_PPF = 376 / 330, DTC_COL = { power: "#ff4a3a", contact: "#ffb52e", skill: "#9be05a" };
  const dtcPt = (ft, deg) => ({ x: DTC_H.x + Math.sin(deg * Math.PI / 180) * ft * DTC_PPF, y: DTC_H.y - Math.cos(deg * Math.PI / 180) * ft * DTC_PPF });
  const DTC_SK = dtcPt(212, 0);
  function dtCagesHook(t) {
    if (typeof t.reading !== "function") return; const rd = t.reading;
    t.reading = function (m, bd, v, ...a) {
      try { if (m && m.pid != null && isFinite(+v) && (bd === "power" || bd === "contact" || bd === "skill")) {
        if (DTC.team !== this.teamId) { DTC.team = this.teamId; DTC.pw = {}; DTC.ct = {}; DTC.sk = {}; DTC.by = {}; }
        const M = DTC[bd === "power" ? "pw" : bd === "contact" ? "ct" : "sk"], L = M[m.pid] || (M[m.pid] = []);
        L.push(bd === "power" ? { ft: +v, deg: Math.random() * 76 - 38 + (m.lefty ? 9 : -9), at: performance.now() } : +v > 0); if (L.length > 10) L.shift(); DTC.by[bd] = m.pid;
      } } catch (_) {}
      return rd.call(this, m, bd, v, ...a);
    };
  }
  const dtcList = (k, bd) => { const pid = DTC.by[bd], L = pid != null && DTC[k][pid]; return L && L.length ? L : null; };
  function dtcChalk(g, fn) { for (let pass = 0; pass < 2; pass++) { g.save(); g.globalCompositeOperation = pass ? "source-over" : "soft-light"; g.globalAlpha = pass ? 0.45 : 1; try { fn(pass); } finally { g.restore(); } } }
  function dtcLabel(g, txt, x, y, col) { g.save(); g.font = "900 12px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 3; g.strokeStyle = "rgba(0,0,0,.55)"; g.fillStyle = col; g.strokeText(txt, x, y); g.fillText(txt, x, y); g.restore(); }
  function dtCagesUnder(t) {
    const g = t.g; if (!g || DTC.team !== t.teamId) return; const H = DTC_H;
    const ct = dtcList("ct", "contact");
    if (ct) { const pc = Math.round(100 * ct.filter(Boolean).length / ct.length), r = 18 + pc * 1.1;   // 🟡 contact ring
      dtcChalk(g, () => { const gr = g.createRadialGradient(H.x, H.y, r * 0.55, H.x, H.y, r); gr.addColorStop(0, "rgba(255,181,46,0)"); gr.addColorStop(1, "rgba(255,181,46,.45)");
        g.fillStyle = gr; g.beginPath(); g.ellipse(H.x, H.y, r, r * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = DTC_COL.contact; g.lineWidth = 2.5; g.beginPath(); g.ellipse(H.x, H.y, r, r * 0.62, 0, 0, 7); g.stroke(); });
      dtcLabel(g, "CONTACT " + pc + "%", H.x, H.y + r * 0.62 + 12, "#ffd27a"); }
    const sk = dtcList("sk", "skill");
    if (sk) { const T = DTC_SK, pc = Math.round(100 * sk.filter(Boolean).length / sk.length);   // 🟢 skill heat map
      dtcChalk(g, () => { g.strokeStyle = DTC_COL.skill; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.ellipse(T.x, T.y, 26, 17, 0, 0, 7); g.stroke(); g.setLineDash([]); });
      sk.forEach((on, i) => { const a = i * 137.5 * Math.PI / 180, rr = on ? 4 + (i % 4) * 4 : 34 + (i % 3) * 14, x = T.x + Math.cos(a) * rr, y = T.y + Math.sin(a) * rr * 0.65, age = 0.45 + 0.55 * (i + 1) / sk.length;
        dtcChalk(g, () => { const gr = g.createRadialGradient(x, y, 0, x, y, 16); gr.addColorStop(0, "rgba(155,224,90," + ((on ? 0.75 : 0.35) * age).toFixed(2) + ")"); gr.addColorStop(1, "rgba(155,224,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); }); });
      dtcLabel(g, "SKILL " + pc + "% on target", T.x, T.y + 40, "#c8f59a"); }
    const pw = dtcList("pw", "power");
    // 🔴 power trails (Slip, Dec 21: "more satisfying when they show up … like a ball traveling and landing. A little bomb hole"):
    // each trail is the ball's own flight arc. The newest one draws itself behind the ball as it flies (dtCagesOver draws the
    // ball), then a homer leaves the park and the rest land in a scorched little crater that stays (older ones fade).
    const now = performance.now();
    if (pw) pw.forEach((h, i) => { const age = (i + 1) / pw.length, last = i === pw.length - 1, f = dtcFly(h, now), s = Math.min(1, f.s), N = Math.max(2, Math.ceil(28 * s));
      if (s <= 0) return; const P = []; for (let k = 0; k <= N; k++) P.push(dtcArc(h, (k / N) * s));
      dtcChalk(g, () => { g.globalAlpha *= 0.35 + 0.65 * age; g.strokeStyle = DTC_COL.power; g.lineWidth = last ? 2.4 : 1.5; g.setLineDash(last ? [] : [7, 4]); g.lineCap = "round";
        g.beginPath(); P.forEach((q, k) => k ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)); g.stroke(); g.setLineDash([]); });
      if (f.s < 1 || h.ft >= DTC_HR) return;
      const L = dtcArc(h, 1), r = 4 + Math.min(4, h.ft / 80);   // 💣 the crater: dark scorched hole, a lighter dirt rim, burned into the grass
      g.save(); g.globalAlpha = 0.45 + 0.55 * age;
      const gr = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, r * 2.2); gr.addColorStop(0, "rgba(40,22,10,.85)"); gr.addColorStop(0.45, "rgba(70,40,18,.6)"); gr.addColorStop(0.7, "rgba(150,105,60,.45)"); gr.addColorStop(1, "rgba(150,105,60,0)");
      g.fillStyle = gr; g.beginPath(); g.ellipse(L.x, L.y, r * 2.2, r * 1.35, 0, 0, 7); g.fill();
      g.fillStyle = "rgba(25,12,5,.9)"; g.beginPath(); g.ellipse(L.x, L.y, r * 0.8, r * 0.48, 0, 0, 7); g.fill();
      g.restore(); });
  }
  // 🥎 Skill cage plate (Slip, Dec 21: "add the plate to the skill cage no matter what even old DT mode"): DT's field art has a
  // dirt circle and plate at the Power and Contact cages but none at the Skill cage. The kit copies the Contact cage's own
  // patch from whatever field is showing (DT's classic one or the 🎨 Modern one), feathers its edge and lays it at the Skill
  // cage's batter spot (815, 282), under the men. Always on, no switch. Cached per field picture.
  const DTPL = { img: null, c: null }, DTPL_SRC = { x: 775, y: 614 }, DTPL_AT = { x: 815, y: 282 }, DTPL_W = 76, DTPL_H = 50;
  function dtPlate(t) {
    const g = t.g, im = t.img && t.img.field; if (!g || !im || !(im.width > 0)) return;
    if (DTPL.img !== im) { DTPL.img = im; DTPL.c = null; try {
      const k = im.width / 1024, c = document.createElement("canvas"); c.width = DTPL_W; c.height = DTPL_H; const x = c.getContext("2d");
      x.drawImage(im, (DTPL_SRC.x - DTPL_W / 2) * k, (DTPL_SRC.y - 137 - DTPL_H / 2) * k, DTPL_W * k, DTPL_H * k, 0, 0, DTPL_W, DTPL_H);
      x.globalCompositeOperation = "destination-in"; x.translate(DTPL_W / 2, DTPL_H / 2); x.scale(1, DTPL_H / DTPL_W);
      const gr = x.createRadialGradient(0, 0, DTPL_W * 0.3, 0, 0, DTPL_W / 2); gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gr; x.beginPath(); x.arc(0, 0, DTPL_W / 2, 0, 7); x.fill(); DTPL.c = c; } catch (_) { DTPL.c = null; } }
    if (DTPL.c) g.drawImage(DTPL.c, DTPL_AT.x - DTPL_W / 2, DTPL_AT.y - DTPL_H / 2);
  }
  // Ball flight: s = 0…1 along his arc, over 0.9–1.7 s by distance. Ground path is a straight line from home plate to where
  // it lands (a homer flies on to its real distance, up to 430 ft); height is a parabola, taller for longer balls.
  const dtcFly = (h, now) => { const dur = 900 + Math.min(800, h.ft * 2); const e = h.at ? (now - h.at) / dur : 9; return { s: e, dur, e }; };
  function dtcArc(h, s) { const end = dtcPt(Math.min(h.ft, 430), h.deg), gx = DTC_H.x + (end.x - DTC_H.x) * s, gy = DTC_H.y - 4 + (end.y - DTC_H.y + 4) * s, z = 4 * Math.min(95, h.ft * 0.24) * s * (1 - s);
    return { x: gx, y: gy - z, gx, gy, z }; }
  function dtcBall(g, h, now) {   // the ball in the air with its shadow, then the impact: flash, a dust ring and flying dirt
    const f = dtcFly(h, now); if (f.e >= 1.6) return;
    if (f.e < 1) { const q = dtcArc(h, f.e); g.save();
      g.fillStyle = "rgba(0,0,0," + (0.35 - Math.min(0.25, q.z / 300)).toFixed(2) + ")"; g.beginPath(); g.ellipse(q.gx, q.gy, 4 - Math.min(2, q.z / 40), 2, 0, 0, 7); g.fill();
      const r = 3.6 + q.z / 45; g.shadowColor = "rgba(255,80,60,.9)"; g.shadowBlur = 8; g.fillStyle = "#fff"; g.beginPath(); g.arc(q.x, q.y, r, 0, 7); g.fill();
      g.shadowBlur = 0; g.strokeStyle = "#d22"; g.lineWidth = 0.8; g.beginPath(); g.arc(q.x - r * 0.35, q.y, r * 0.7, -0.9, 0.9); g.stroke(); g.restore(); return; }
    const k = (f.e - 1) / 0.6, L = dtcArc(h, 1); g.save();   // 0 → 1 over the next ~0.6 of a flight
    if (h.ft >= DTC_HR) { g.globalAlpha = 1 - k; g.fillStyle = "#ffd84a"; g.font = "900 " + (13 + 6 * k) + "px system-ui, sans-serif"; g.textAlign = "center"; g.lineWidth = 3; g.strokeStyle = "rgba(0,0,0,.6)";
      g.strokeText("GONE! " + Math.round(h.ft) + " FT", L.x, L.y - 14 - 18 * k); g.fillText("GONE! " + Math.round(h.ft) + " FT", L.x, L.y - 14 - 18 * k); g.restore(); return; }
    g.globalAlpha = Math.max(0, 1 - k);
    if (k < 0.3) { g.fillStyle = "rgba(255,235,170," + (0.8 * (1 - k / 0.3)).toFixed(2) + ")"; g.beginPath(); g.ellipse(L.x, L.y, 10 + 20 * k, 6 + 12 * k, 0, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(185,140,90,.9)"; g.lineWidth = 3 * (1 - k) + 0.5; g.beginPath(); g.ellipse(L.x, L.y, 6 + 26 * k, 3.5 + 15 * k, 0, 0, 7); g.stroke();
    g.fillStyle = "#7a5530"; for (let j = 0; j < 9; j++) { const a = j * 0.698 + h.deg, d = 4 + 22 * k, up = 26 * k * (1 - k) * (1 + (j % 3) * 0.4);
      g.beginPath(); g.arc(L.x + Math.cos(a) * d, L.y + Math.sin(a) * d * 0.55 - up, 1.8 + (j % 2), 0, 7); g.fill(); }
    g.restore();
  }
  function dtCagesOver(t) {
    const g = t.g, pw = DTC.team === t.teamId && dtcList("pw", "power"); if (!g || !pw) return;
    const now = performance.now(), wallS = (h) => DTC_HR / Math.min(h.ft, 430);   // a homer's pennant pops up as the ball clears the wall
    const hrs = pw.filter((h) => h.ft >= DTC_HR && dtcFly(h, now).e >= wallS(h)), best = Math.max(...pw.map((h) => h.ft));
    g.save(); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    for (const h of pw) try { dtcBall(g, h, now); } catch (_) {}
    for (const h of hrs) { const w = dtcPt(DTC_HR, h.deg), pop = Math.min(1, (dtcFly(h, now).e - wallS(h)) * 4), x = w.x, y = w.y - 30 * pop, gold = h.ft === best;   // pennant on the wall where it left
      g.strokeStyle = "#f2f2f2"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 30); g.lineTo(x, y); g.stroke();
      const gr = g.createLinearGradient(x, y, x + 22, y + 6); gr.addColorStop(0, gold ? "#ffd84a" : DTC_COL.power); gr.addColorStop(1, gold ? "#e0a010" : "#b31b10");
      g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 11, y + 1, x + 22, y + 6); g.quadraticCurveTo(x + 11, y + 9, x, y + 13); g.closePath(); g.fill();
      g.fillStyle = "#fff"; g.font = "800 9px system-ui, sans-serif"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(String(Math.round(h.ft)), x + 2, y + 6.5); }
    const txt = "POWER  ·  HR " + hrs.length + "/" + pw.length + "  ·  LONG " + Math.round(best) + " FT";   // banner on the centre-field wall
    g.font = "900 12px system-ui, sans-serif"; const bw = g.measureText(txt).width + 26, bx = DTC_H.x - bw / 2, by = 280;
    const bg = g.createLinearGradient(0, by, 0, by + 20); bg.addColorStop(0, "#e8372a"); bg.addColorStop(1, "#a3170e");
    g.fillStyle = bg; g.strokeStyle = "#fff"; g.lineWidth = 1.5; g.beginPath(); if (g.roundRect) g.roundRect(bx, by, bw, 20, 4); else g.rect(bx, by, bw, 20); g.fill(); g.stroke();
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, DTC_H.x, by + 10.5);
    g.restore();
  }
  // 📊 Computer scoreboard (Slip, Dec 21: "Build it in private", from the desk-scoreboard mock): a tighter board laid over
  // DT's own header scoreboard on computers, with tabs 📊 Skill board (all 12 men, two columns), 📈 Gains and 📉 Losses since
  // DT opened, and 👤 Man card (the picked man: skills, TP, today's +/−, cage and station averages). Tap a man to pick him
  // (DT's own pick, nothing moves); tap a skill heading to sort by it, again to go back to roster order. Read-only.
  // Switch: sbx-dt-board ("0" = DT's own board). Tab kept in sbx-dt-board-tab.
  // Dec 23 (Slip: "bigger font and chunk scroll", like ST++'s board): one column of big rows, the tabs down the left side (the
  // board is short, so that leaves room for 5 whole men), a thick gold scroll bar that always stops on a whole row, and a gold
  // "▼ 7 more" button under the tabs that turns the page. The scrolling box itself is never rebuilt, so a redraw keeps your place.
  const DSB = { el: null, tab: "", sort: "", sig: "", at: 0, act: null, top: true }, DSB_R = { l: 216, t: 10, r: 810, b: 124 };
  const DSB_SK = ["PIT", "CAT", "THR", "RUN", "SKL", "POW", "CON"], DSB_SKN = ["Pitching", "Catching", "Throwing", "Running", "Bat skill", "Bat power", "Bat contact"];
  const DSB_SKM = ["Pitch", "Catch", "Throw", "Run", "Skill", "Power", "Contact"];
  const DSB_TABS = [["skill", "📊 Skills"], ["gain", "📈 Gains"], ["loss", "📉 Losses"], ["man", "👤 Man"], ["now", "🏋️ Now", "Training now: who is at each station, his gains and his last reading"], ["best", "🏆 Bests", "Station bests: this session and your club's best ever"]];
  const DSB_TC = ["#6b7280", "#a16207", "#cbd5e1", "#a3e635", "#16a34a", "#06b6d4", "#2563eb", "#8b5cf6", "#ec4899", "#dc2626", "#facc15"], dsbTier = (v) => DSB_TC[Math.max(1, Math.min(10, Math.floor(v / 10)))];   // the kit's star colours (tierColor in kit.js)
  const dsbOn = () => { try { return localStorage.getItem("sbx-dt-board") !== "0"; } catch (_) { return true; } };
  const dsbEsc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const dsbCol = (v) => v >= 70 ? "#7ee081" : v >= 50 ? "#ffd27a" : "#d5dbe6";
  const DSB_CSS = `#sbx-dsb,#sbx-dsb *{box-sizing:border-box;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;line-height:inherit;text-transform:none;letter-spacing:0;box-shadow:none;text-shadow:none;min-width:0;min-height:0;width:auto;height:auto;float:none}
#sbx-dsb{position:absolute;z-index:3;width:${DSB_R.r - DSB_R.l}px!important;height:${DSB_R.b - DSB_R.t}px!important;transform-origin:0 0;background:linear-gradient(#0c1018,#05070b)!important;border-radius:6px;box-shadow:inset 0 0 0 1px #2a3242!important;font:600 12px/1.25 system-ui,"Segoe UI",sans-serif!important;color:#e8ecf3!important;padding:3px 3px 3px 5px!important;display:flex;gap:6px;overflow:hidden;user-select:none}
#sbx-dsb .sbx-dsb-tb{flex:none;width:142px!important;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3px}
#sbx-dsb .sbx-dsb-tab{display:flex;align-items:center;padding:0 5px!important;border-radius:6px;background:#1b2230!important;font-weight:700!important;font-size:12px!important;line-height:1!important;color:#cbd5e1!important;cursor:pointer;white-space:nowrap}
#sbx-dsb .sbx-dsb-tab:hover{background:#22304d!important}
#sbx-dsb .sbx-dsb-tab.sbx-on{background:#2b6be0!important;color:#fff!important}
#sbx-dsb .sbx-dsb-mm{grid-column:1/-1;display:flex;align-items:center;justify-content:center;border-radius:6px;background:#ffd27a!important;color:#1b1300!important;font-weight:800!important;font-size:12px!important;line-height:1!important;cursor:pointer;white-space:nowrap}
#sbx-dsb .sbx-dsb-mm[hidden]{display:none!important}
#sbx-dsb .sbx-dsb-bd{flex:1;height:100%!important;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scroll-snap-type:y mandatory;scroll-padding-top:15px}
@supports (-moz-appearance:none){#sbx-dsb .sbx-dsb-bd{scrollbar-width:auto;scrollbar-color:#ffd27a #1b2230}}
#sbx-dsb .sbx-dsb-bd::-webkit-scrollbar{width:14px}#sbx-dsb .sbx-dsb-bd::-webkit-scrollbar-track{background:#1b2230;border-radius:8px}#sbx-dsb .sbx-dsb-bd::-webkit-scrollbar-thumb{background:#ffd27a;border-radius:8px;border:2px solid #1b2230}
#sbx-dsb .sbx-dsb-r{display:grid;grid-template-columns:minmax(0,3.75fr) repeat(7,minmax(0,1fr)) minmax(0,1.25fr);align-items:center;height:18.6px!important;font-size:15px!important;line-height:18.6px!important;font-variant-numeric:tabular-nums;cursor:pointer;border-radius:4px;scroll-snap-align:start}
#sbx-dsb .sbx-dsb-r>*{text-align:right;white-space:nowrap;padding:0 3px 0 0!important}
#sbx-dsb .sbx-dsb-now .sbx-dsb-r{grid-template-columns:22px minmax(0,1.6fr) minmax(0,1.6fr) minmax(0,1.3fr) 46px}#sbx-dsb .sbx-dsb-best .sbx-dsb-r{grid-template-columns:22px minmax(0,1.5fr) minmax(0,.85fr) minmax(0,1.1fr) minmax(0,.85fr) minmax(0,1.1fr);cursor:default}
#sbx-dsb .sbx-dsb-r>.sbx-dsb-l{text-align:left;overflow:hidden;text-overflow:ellipsis;padding-left:4px!important}#sbx-dsb .sbx-dsb-r>small{font-size:13px!important;color:#cbd5e1!important;text-align:left;overflow:hidden;text-overflow:ellipsis}#sbx-dsb .sbx-dsb-gd{color:#ffd27a!important;font-weight:700!important}
#sbx-dsb .sbx-dsb-r:nth-child(odd){background:#ffffff0a!important}
#sbx-dsb .sbx-dsb-r:hover{background:#172036!important}
#sbx-dsb .sbx-dsb-r.sbx-act{background:#2b3f66!important}
#sbx-dsb .sbx-dsb-r>.sbx-dsb-nm{text-align:left;overflow:hidden;text-overflow:ellipsis;padding-left:4px!important}
#sbx-dsb .sbx-dsb-nm s{display:inline-block;width:17px!important;color:#7f8aa0!important;text-decoration:none!important;font-size:11px!important}
#sbx-dsb .sbx-dsb-r.sbx-dsb-h{position:sticky;top:0;z-index:2;height:15px!important;line-height:14px!important;font-size:11px!important;font-weight:800!important;color:#9aa6bb!important;background:#0c1018!important;border-radius:0;box-shadow:0 1px 0 #2a3242,0 -3px 0 #0c1018!important;cursor:default;scroll-snap-align:none}
#sbx-dsb .sbx-dsb-r.sbx-dsb-av{position:sticky;top:15px;z-index:2;font-weight:800!important;background:#22304d!important;border-radius:0;box-shadow:0 1px 0 #ffd27a!important;cursor:default;scroll-snap-align:none}
#sbx-dsb .sbx-dsb-av>.sbx-dsb-nm{color:#ffd27a!important}#sbx-dsb .sbx-dsb-av>.sbx-dsb-wk{text-decoration:underline 2px #ff7a6e!important;text-underline-offset:2px}
#sbx-dsb .sbx-dsb-bd.sbx-dsb-hasav{scroll-padding-top:33.6px}
#sbx-dsb .sbx-dsb-rg{position:sticky;top:0;z-index:3;height:18.6px!important;display:flex;gap:3px;align-items:center;background:#0c1018!important;box-shadow:0 -3px 0 #0c1018!important;white-space:nowrap}
#sbx-dsb .sbx-dsb-rg>span{flex:none;padding:0 8px!important;height:16.6px!important;line-height:16.6px!important;border-radius:6px;background:#1b2230!important;color:#cbd5e1!important;font-size:12px!important;font-weight:700!important;cursor:pointer}
#sbx-dsb .sbx-dsb-rg>span:hover{background:#22304d!important}#sbx-dsb .sbx-dsb-rg>span.sbx-on{background:#ffd27a!important;color:#1b1300!important}
#sbx-dsb .sbx-dsb-rg>small{flex:1;text-align:right;font-size:11px!important;color:#9aa6bb!important;overflow:hidden;text-overflow:ellipsis;padding:0 4px 0 2px!important}
#sbx-dsb .sbx-dsb-rg~.sbx-dsb-r.sbx-dsb-h{top:18.6px;box-shadow:0 1px 0 #2a3242!important}#sbx-dsb .sbx-dsb-rg~.sbx-dsb-none{padding-top:22px!important}
#sbx-dsb .sbx-dsb-h>[data-sbxs]{cursor:pointer}
#sbx-dsb .sbx-dsb-h>.sbx-on{color:#ffd27a!important}
#sbx-dsb .sbx-dsb-sup{font-size:10px!important;font-weight:800!important;margin-left:1px;vertical-align:top;line-height:11px!important}
#sbx-dsb .sbx-dsb-tp{color:#9fd3ff!important}#sbx-dsb .sbx-dsb-up{color:#7ee081!important}#sbx-dsb .sbx-dsb-dn{color:#ff7a6e!important}#sbx-dsb .sbx-dsb-z{color:#3c4556!important}
#sbx-dsb .sbx-dsb-none{color:#aeb8ca!important;font-size:14px!important;padding:36px 10px 0!important;text-align:center}
#sbx-dsb .sbx-dsb-mc{display:flex;gap:6px;align-items:center;height:100%!important;padding-right:4px!important}
#sbx-dsb .sbx-dsb-ml{flex:1;display:flex;flex-direction:column;justify-content:space-between;height:100%!important;padding:1px 0!important}
#sbx-dsb .sbx-dsb-hd{display:flex;align-items:baseline;gap:7px;white-space:nowrap;overflow:hidden}
#sbx-dsb .sbx-dsb-hd b{font-size:20px!important;line-height:23px!important;font-weight:800!important;color:#fff!important;overflow:hidden;text-overflow:ellipsis}
#sbx-dsb .sbx-dsb-hd span{flex:none;font-size:14px!important;color:#cbd5e1!important}
#sbx-dsb .sbx-dsb-sk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}
#sbx-dsb .sbx-dsb-sk>div{--c:#cbd5e1;height:79px!important;background:color-mix(in srgb,var(--c) 16%,#0b1222)!important;border:1px solid color-mix(in srgb,var(--c) 70%,#0b1222)!important;border-top:4px solid var(--c)!important;border-radius:6px;padding:2px 0 0!important;text-align:center;white-space:nowrap;overflow:hidden}
#sbx-dsb .sbx-dsb-sk span{display:block;color:#fff!important;font-size:12px!important;line-height:15px!important;font-weight:700!important;letter-spacing:-.3px!important}
#sbx-dsb .sbx-dsb-sk b{display:block;font-size:36px!important;line-height:38px!important;letter-spacing:-1px!important;font-weight:800!important;color:color-mix(in srgb,var(--c) 55%,#fff)!important;font-variant-numeric:tabular-nums}
#sbx-dsb .sbx-dsb-sk b.sbx-dsb-100{font-size:26px!important}
#sbx-dsb .sbx-dsb-sk i{display:block;font-style:normal;font-size:15px!important;line-height:17px!important;font-weight:800!important}
#sbx-dsb .sbx-dsb-ring{flex:none;width:72px!important;height:72px!important;border-radius:50%;display:grid;place-items:center;text-align:center;background:radial-gradient(closest-side,#0b1222 80%,transparent 81%),conic-gradient(#3fbf5a calc(var(--p)*1%),#22304d 0)!important}
#sbx-dsb .sbx-dsb-ring b{display:block;font-size:26px!important;line-height:26px!important;font-weight:800!important;color:#fff!important}
#sbx-dsb .sbx-dsb-ring span{font-size:12px!important;font-weight:800!important;color:#a7f3d0!important}`;
  function dsbRows(t) {
    const base = DTK.base || {};
    return (t.men || []).filter((m) => m && m.pid != null).map((m, i) => { const c = t.srv.card(m.pid) || {}, b = base[m.pid];
      const s = DT_SK.map((k) => Math.floor(+c[k] || 0)), d = b ? s.map((v, j) => v - b.s[j]) : s.map(() => 0);
      const tp = Math.round(typeof t.fitPct === "function" ? t.fitPct(m) : 0);
      return { m, q: DT_SK.map((k) => Math.round(+c[k] || 0)), i: t.men.indexOf(m), n: i + 1, name: String(m.name || "").replace(/^\d+\s+/, ""), pos: m.pos || "", s, d, tp, tpUsed: b ? Math.max(0, b.tp - Math.round(+t.srv.fitLeft(m.pid) || 0)) : 0, mood: Math.round(+c.mood || 0) }; });
  }
  // 📊 Team average under the headings (Slip, Dec 23: "skill board up top needs team averages for each skill"): stays put while
  // the men scroll. Pitching counts only the pitchers kit.js names (html data-sbx-dt-pit, pids); with none known, every man.
  function dsbAvg(R) {
    const ids = new Set((document.documentElement.dataset.sbxDtPit || "").split(",").filter(Boolean)), P = R.filter((r) => ids.has(String(r.m.pid)));
    const mean = (L, get) => L.length ? L.reduce((x, r) => x + get(r), 0) / L.length : 0, a = DSB_SK.map((_, j) => mean(j === 0 && P.length ? P : R, (r) => r.s[j]));
    let w = 1; for (let j = 2; j < 7; j++) if (a[j] < a[w]) w = j;   // weakest, Pitching left out (only pitchers train it)
    return `<div class="sbx-dsb-r sbx-dsb-av" title="Average of all ${R.length} men"><span class="sbx-dsb-nm">Team average</span>` + a.map((v, j) => { const n = Math.round(v);
      const tt = `${DSB_SKN[j]}: average of ${j === 0 && P.length ? `your ${P.length} pitcher${P.length > 1 ? "s" : ""}` : `all ${R.length} men`}${j === w ? " · the team's weakest skill" : ""}`;
      return `<span title="${tt}" style="color:${dsbCol(n)}!important"${j === w ? ' class="sbx-dsb-wk"' : ""}>${n}</span>`; }).join("") + `<span class="sbx-dsb-tp">${Math.round(mean(R, (r) => r.tp))}%</span></div>`;
  }
  // 📅 Gains and losses over a range (Slip, Dec 23: "gains for session 24h 3 day 7 days 2 weeks as options"). Session = since DT
  // opened. The rest add up every rise (or drop) between the kit's own skill snapshots (sbx-tplog-v1, skh; kit.js writes it, this
  // only reads), the skills when DT opened, and right now: the same sum as the big Gains and Losses boards (fxData in kit.js).
  const DSB_RG = [["ses", "Session", 0], ["1", "24h", 1], ["3", "3 days", 3], ["7", "7 days", 7], ["14", "2 weeks", 14]], DSBH = { team: 0, at: 0, K: [] };
  function dsbRange(kind) { let v = null; try { v = localStorage.getItem("sbx-dt-board-rg-" + kind); } catch (_) {} return DSB_RG.find((x) => x[0] === v) || DSB_RG[kind === "loss" ? 2 : 0]; }
  function dsbHist(t, R, days) {
    const now = Date.now(), start = now - days * 864e5;
    if (DSBH.team !== t.teamId || now - DSBH.at > 15000) { DSBH.team = t.teamId; DSBH.at = now; DSBH.K = [];
      try { DSBH.K = (((JSON.parse(localStorage.getItem("sbx-tplog-v1") || "{}") || {})[t.teamId] || {}).skh || []).filter((k) => k && k.sk); } catch (_) {} }
    const K = DSBH.K.slice(), sk = {}, b0 = {};
    if (DTK.base && DTK.team === t.teamId) { for (const id of Object.keys(DTK.base)) b0[id] = DTK.base[id].s; K.push({ at: DTK.at, sk: b0 }); }
    K.sort((a, b) => a.at - b.at); let bi = 0; for (let i = 0; i < K.length; i++) { if (K[i].at <= start) bi = i; else break; }
    const pts = K.slice(bi); R.forEach((r) => { sk[r.m.pid] = r.q; }); pts.push({ at: now, sk });
    const G = {}, L = {}; R.forEach((r) => { G[r.m.pid] = [0, 0, 0, 0, 0, 0, 0]; L[r.m.pid] = [0, 0, 0, 0, 0, 0, 0]; });
    for (let i = 1; i < pts.length; i++) for (const id of Object.keys(G)) { const x = pts[i - 1].sk[id], y = pts[i].sk[id]; if (!x || !y) continue;
      for (let j = 0; j < 7; j++) { const d = (+y[j] || 0) - (+x[j] || 0); if (d > 0) G[id][j] += d; else L[id][j] += d; } }
    return { G, L, from: pts[0].at, thin: pts[0].at > start + .25 * days * 864e5 };
  }
  function dsbTable(t, R, kind) {
    const act = t.men[t.active], rg = kind === "skill" ? null : dsbRange(kind), X = rg && rg[2] ? dsbHist(t, R, rg[2]) : null;
    const chg = new Map(R.map((r) => { const v = X ? X[kind === "gain" ? "G" : "L"][r.m.pid] : r.d.map((d) => kind === "gain" ? Math.max(0, d) : Math.min(0, d)); return [r, v.concat(v.reduce((a, d) => a + d, 0))]; }));   // [7] = his total
    const sk = DSB.sort === "" || (DSB.sort === "7" && !X) ? -1 : +DSB.sort;
    let L = R.slice(); if (sk >= 0) L.sort((a, b) => kind === "skill" ? b.s[sk] - a.s[sk] : Math.abs(chg.get(b)[sk]) - Math.abs(chg.get(a)[sk]));
    const when = X ? new Date(X.from).toLocaleString([], rg[2] <= 3 ? { weekday: "short", hour: "numeric", minute: "2-digit" } : { month: "short", day: "numeric" }) : "";
    const bar = rg ? `<div class="sbx-dsb-rg">${DSB_RG.map(([k, l]) => `<span class="${k === rg[0] ? "sbx-on" : ""}" data-sbxr="${k}">${l}</span>`).join("")}<small${X && X.thin ? ' class="sbx-dsb-gd"' : ""} title="${X ? "Adds up every change between the kit's skill notes, which it takes every few hours while you train or visit the club" + (X.thin ? ". Its history for this club is still shorter than this range" : "") : "Since you opened the Deluxe Trainer"}">${X ? (X.thin ? "only since " : "since ") + when : ""}</small></div>` : "";
    if (kind === "loss") L = L.filter((r) => chg.get(r)[7] < 0);
    if (rg && !L.some((r) => chg.get(r)[7])) return bar + `<div class="sbx-dsb-none">${kind === "loss" ? "📉 No skill has dropped" : "📈 No gains yet"} ${X ? "since " + when : "since DT opened"}.${kind === "gain" && !X ? " They show here as men train." : ""}</div>`;
    const head = `<div class="sbx-dsb-r sbx-dsb-h"><span class="sbx-dsb-nm" data-sbxs="">#&nbsp;Man</span>${DSB_SK.map((h, j) => `<span class="${sk === j ? "sbx-on" : ""}" data-sbxs="${j}" title="Sort by ${DSB_SKN[j]}">${h}</span>`).join("")}${X ? `<span class="${sk === 7 ? "sbx-on" : ""}" data-sbxs="7" title="Sort by total">Total</span>` : `<span>${kind === "skill" ? "TP" : "TP used"}</span>`}</div>`;
    const row = (r) => `<div data-sbxi="${r.i}" class="sbx-dsb-r${r.m === act ? " sbx-act" : ""}" title="Pick ${dsbEsc(r.name)}"><span class="sbx-dsb-nm"><s>${r.n}</s>${dsbEsc(r.name)}</span>` +
      r.s.map((v, j) => { const d = kind === "skill" ? r.d[j] : chg.get(r)[j];
        if (kind === "skill") return `<span style="color:${dsbCol(v)}!important">${v}${d > 0 ? `<i class="sbx-dsb-up sbx-dsb-sup">+${d}</i>` : ""}</span>`;
        if (kind === "gain") return d > 0 ? `<span class="sbx-dsb-up">+${d}</span>` : `<span class="sbx-dsb-z">·</span>`;
        return d < 0 ? `<span class="sbx-dsb-dn">${d}</span>` : `<span class="sbx-dsb-z">·</span>`; }).join("") +
      (X ? `<span class="sbx-dsb-${chg.get(r)[7] ? (kind === "gain" ? "up" : "dn") : "z"}">${chg.get(r)[7] ? (kind === "gain" ? "+" : "") + chg.get(r)[7] : "·"}</span>` : `<span class="sbx-dsb-tp">${kind === "skill" ? r.tp + "%" : r.tpUsed}</span>`) + "</div>";
    return bar + head + (kind === "skill" && R.length ? dsbAvg(R) : "") + L.map(row).join("");
  }
  // 🏋️ Training now + 🏆 Bests on the board (Slip, Dec 23: "Training Now and Session/team bests could be on the scoreboard too").
  // Same rules as the right column's boxes in kit.js (dtFeedHtml, dtStatsHtml); the club's best ever is the kit's sbx-dt-best, read only.
  const DSB_ST = [["power", "💥", "Power cage", "ft"], ["skill", "🎯", "Skill cage", "%"], ["contY", "🤝", "Contact cage", "%"], ["pen", "⚾", "Bullpen", "mph"], ["lane", "💪", "Throwing lane", "ft"], ["gun", "🧤", "Catching gun", ""], ["circle", "⭕", "Catch circle", ""], ["track", "🏃", "Track", "s"]];
  function dsbNow(t, R) {
    const act = t.men[t.active], w = R.map((r) => dtWhere(r.m)[0]), L = []; DSB_ST.forEach((x) => R.forEach((r, i) => { if (w[i] === x[0]) L.push([x, r]); }));
    if (!L.length) return `<div class="sbx-dsb-none">🏋️ Nobody is at a station yet. Send men out or start 🤖 AutoTrain.</div>`;
    return `<div class="sbx-dsb-now"><div class="sbx-dsb-r sbx-dsb-h"><span></span><span class="sbx-dsb-l">Man</span><span class="sbx-dsb-l">Gains today</span><span>Last rep</span><span>TP</span></div>` + L.map(([x, r]) => {
      const o = ((DTK.st && DTK.st[r.m.pid]) || {})[x[0]], g = r.d.map((v, j) => v > 0 ? `+${v} ${DSB_SK[j]}` : "").filter(Boolean).join(" ");
      return `<div data-sbxi="${r.i}" class="sbx-dsb-r${r.m === act ? " sbx-act" : ""}" title="${x[2]} · pick ${dsbEsc(r.name)}"><span>${x[1]}</span><span class="sbx-dsb-l">${dsbEsc(r.name)}</span>` +
        (g ? `<span class="sbx-dsb-l sbx-dsb-up" style="font-size:13px!important">${g}</span>` : `<span class="sbx-dsb-l sbx-dsb-z">·</span>`) + `<span class="sbx-dsb-gd">${dsbEsc(String((o && o.last) || "–").split(",")[0].split(" · ").pop().replace(/^(on target|lap in|contact) /, ""))}</span><span class="sbx-dsb-tp">${r.tp}%</span></div>`; }).join("") + "</div>";
  }
  function dsbBest(t, R) {
    let mine = {}; try { mine = (JSON.parse(localStorage.getItem("sbx-dt-best") || "{}") || {})[String(t.teamId)] || {}; } catch (_) {}
    const fmt = (k, v, u) => v == null ? "–" : (k === "track" ? (+v).toFixed(1) : Math.round(v)) + (u === "%" ? "%" : u ? " " + u : "");
    return `<div class="sbx-dsb-best"><div class="sbx-dsb-r sbx-dsb-h"><span></span><span class="sbx-dsb-l">Station</span><span>Today</span><span class="sbx-dsb-l">By</span><span>🏆 Ever</span><span class="sbx-dsb-l">By</span></div>` + DSB_ST.filter((x) => x[0] !== "circle").map(([k, ic, nm, u]) => {
      const pc = k === "skill" || k === "contY", better = (a, b) => k === "track" ? a < b : a > b; let bv = null, who = "";
      for (const r of R) { const o = ((DTK.st && DTK.st[r.m.pid]) || {})[k]; if (!o || o.best == null || !o.n || (pc && o.n < 5)) continue; if (bv == null || better(o.best, bv)) { bv = o.best; who = r.name; } }
      let ev = mine[k] || null; if (bv != null && (!ev || better(bv, ev.v))) ev = { v: bv, nm: who };
      return `<div class="sbx-dsb-r" data-sbxb="" title="${nm}"><span>${ic}</span><span class="sbx-dsb-l">${nm}</span><span class="${bv == null ? "sbx-dsb-z" : "sbx-dsb-gd"}">${fmt(k, bv, u)}</span><small>${dsbEsc(who)}</small><span class="${ev && bv === ev.v ? "sbx-dsb-up" : "sbx-dsb-tp"}">${fmt(k, ev && ev.v, u)}</span><small>${dsbEsc((ev && ev.nm) || "")}</small></div>`; }).join("") + "</div>";
  }
  function dsbMan(t, R) {
    const act = t.men[t.active], r = R.find((x) => x.m === act) || R[0]; if (!r) return `<div class="sbx-dsb-none">Pick a man.</div>`;
    const pid = r.m.pid, st = (DTK.st && DTK.st[pid]) || {}, avg = (k) => st[k] && st[k].n ? st[k].sum / st[k].n : null;
    const pw = DTC.pw[pid], ct = DTC.ct[pid], skl = DTC.sk[pid], hr = pw ? pw.filter((p) => p.ft >= DTC_HR).length : 0;
    const pc = (L) => L && L.length ? Math.round(100 * L.filter(Boolean).length / L.length) + "% (" + L.length + ")" : "–";
    const th = DTH.av.throw && DTH.av.throw[pid], pt = DTH.av.pitch && DTH.av.pitch[pid];
    const av = (L) => L && L.length ? Math.round(L.reduce((a, v) => a + v, 0) / L.length) : null;
    // His last 10 at each station sit in the tile's hover text, so the card itself is only big numbers (Slip, Dec 23: "Make sure man
    // card is very clear on upper scorecard").
    const tn = (a, v) => v === "–" ? "" : a + " " + v;
    const tip = [tn("last 10 average", av(pt) != null ? av(pt) + " mph" : avg("pen") != null ? Math.round(avg("pen")) + " mph" : "–"), "", tn("last 10 average", av(th) != null ? av(th) + " ft" : avg("lane") != null ? Math.round(avg("lane")) + " ft" : "–"), tn("best lap", st.track && st.track.best != null ? st.track.best.toFixed(1) + " s" : "–"),
      tn("on target", pc(skl)), tn("last 10", pw && pw.length ? `${av(pw.map((p) => p.ft))} ft · HR ${hr}/${pw.length}` : "–"), tn("contact", pc(ct))];
    const tpL = Math.round(+t.srv.fitLeft(pid) || 0), up = r.d.reduce((a, v) => a + Math.max(0, v), 0), dn = r.d.reduce((a, v) => a + Math.min(0, v), 0);
    return `<div class="sbx-dsb-mc"><div class="sbx-dsb-ml"><div class="sbx-dsb-hd" title="${dsbEsc(r.name)} · mood ${r.mood}"><b>${dsbEsc(r.name)}</b><span>#${r.n} · ${dsbEsc(r.pos)}${r.m.lefty ? " · L" : ""}</span><span style="margin-left:auto" title="${r.tpUsed} TP used since DT opened">Today <i class="sbx-dsb-up" style="font-style:normal;font-weight:800">+${up}</i>${dn ? ` <i class="sbx-dsb-dn" style="font-style:normal;font-weight:800">${dn}</i>` : ""}</span></div>` +
      `<div class="sbx-dsb-sk">${r.s.map((v, j) => `<div style="--c:${dsbTier(v)}" title="${DSB_SKN[j]} ${v}${tip[j] ? " · " + tip[j] : ""}"><span>${DSB_SKM[j]}</span><b${v > 99 ? ' class="sbx-dsb-100"' : ""}>${v}</b>${r.d[j] > 0 ? `<i class="sbx-dsb-up">+${r.d[j]}</i>` : r.d[j] < 0 ? `<i class="sbx-dsb-dn">${r.d[j]}</i>` : ""}</div>`).join("")}</div>` +
      "</div>" +
      `<div class="sbx-dsb-ring" style="--p:${Math.max(0, Math.min(100, r.tp))}" title="${tpL} TP left (${r.tp}%)"><div><b>${tpL}</b><span>TP left</span></div></div></div>`;
  }
  // 👆 Clicks that land (Dec 22): while the mouse is down on one of the helper's boxes (and until its click arrives) that box
  // isn't redrawn; a redraw between press and release made the browser drop the click.
  const KPH = { t: null, down: 0, up: 0 };
  addEventListener("pointerdown", (e) => { KPH.t = e.target; KPH.down = Date.now(); KPH.up = 0; }, true);
  for (const ev of ["pointerup", "pointercancel"]) addEventListener(ev, () => { if (KPH.down) { KPH.down = 0; KPH.up = Date.now(); } }, true);
  addEventListener("click", () => { KPH.down = KPH.up = 0; }, true);
  const kpHeld = (el) => !!(el && KPH.t && el.contains(KPH.t) && ((KPH.down && Date.now() - KPH.down < 2000) || Date.now() - KPH.up < 350));
  // "▼ 7 more" counts the men below the last whole row; at the bottom it turns into "▲ Top".
  function dsbMore() {
    const el = DSB.el, bd = el && el.querySelector(".sbx-dsb-bd"), mm = el && el.querySelector(".sbx-dsb-mm"); if (!bd || !mm) return;
    const lim = bd.scrollTop + bd.clientHeight, n = [...bd.querySelectorAll("[data-sbxi],[data-sbxb]")].filter((r) => r.offsetTop + r.offsetHeight / 2 > lim).length;
    const tx = n ? "▼ " + n + " more" : "▲ Top"; mm.hidden = !(n || bd.scrollTop > 2); if (mm.textContent !== tx) mm.textContent = tx; DSB.top = !n;
  }
  const dsbTop = (bd) => bd.querySelector(".sbx-dsb-av,.sbx-dsb-rg") ? 33.6 : 15;   // headings, plus the Team average row (📊 Skills) or the range buttons (📈 📉)
  function dsbPage() {
    const bd = DSB.el.querySelector(".sbx-dsb-bd");   // h = the row height in DSB_CSS
    const h = 18.6, n = Math.max(1, Math.floor((bd.clientHeight - dsbTop(bd)) / h + .1)); bd.scrollTo({ top: DSB.top ? 0 : bd.scrollTop + n * h, behavior: "smooth" });
  }
  function dsbTick() { try {
    const t = dtNow(), cv = t && (t.cv || (t.root && t.root.querySelector("canvas")) || document.querySelector("#dt-cv"));
    if (!t || !cv || !dsbOn() || document.documentElement.dataset.sbxDtdesk !== "1" || window.matchMedia("(max-width: 700px)").matches || !cv.offsetParent) { if (DSB.el) { DSB.el.remove(); DSB.el = null; DSB.sig = ""; } return; }
    if (!DSB.el || !DSB.el.isConnected) {
      if (!document.getElementById("sbx-dsb-css")) { const s = document.createElement("style"); s.id = "sbx-dsb-css"; s.textContent = DSB_CSS; document.head.appendChild(s); }
      const el = document.createElement("div"); el.id = "sbx-dsb"; DSB.sig = "";
      el.addEventListener("click", (e) => { const tt = dtNow(); if (!tt) return; const a = e.target.closest("[data-sbxt],[data-sbxs],[data-sbxi],[data-sbxm],[data-sbxr]"); if (!a) return; e.stopPropagation();
        if (a.dataset.sbxm != null) return dsbPage();
        const bd = el.querySelector(".sbx-dsb-bd"); if (a.dataset.sbxi == null) bd.scrollTop = 0;
        if (a.dataset.sbxt) { DSB.tab = a.dataset.sbxt; DSB.sort = ""; try { localStorage.setItem("sbx-dt-board-tab", DSB.tab); } catch (_) {} }
        else if (a.dataset.sbxr) { if (DSB.sort === "7" && a.dataset.sbxr === "ses") DSB.sort = ""; try { localStorage.setItem("sbx-dt-board-rg-" + DSB.tab, a.dataset.sbxr); } catch (_) {} }
        else if (a.dataset.sbxs != null) DSB.sort = DSB.sort === a.dataset.sbxs ? "" : a.dataset.sbxs;
        else if (a.dataset.sbxi != null) { const i = +a.dataset.sbxi; if (tt.men[i]) { tt.active = i; DSB.act = tt.men[i]; } }
        DSB.sig = ""; dsbTick(); });
      ["pointerdown", "mousedown", "touchstart", "wheel"].forEach((ev) => el.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
      el.innerHTML = '<div class="sbx-dsb-tb"></div><div class="sbx-dsb-bd"></div>'; el.lastChild.addEventListener("scroll", dsbMore, { passive: true });
      cv.parentElement.appendChild(el); DSB.el = el;
    }
    const el = DSB.el, op = el.offsetParent || cv.parentElement, cr = cv.getBoundingClientRect(), or = op.getBoundingClientRect(), k = cr.width / 1024;
    const pos = `left:${(cr.left - or.left + op.scrollLeft + DSB_R.l * k).toFixed(1)}px;top:${(cr.top - or.top + op.scrollTop + DSB_R.t * k).toFixed(1)}px;transform:scale(${k.toFixed(4)})`;
    if (el.dataset.pos !== pos) { el.dataset.pos = pos; el.style.cssText = pos; }
    if (!DSB.tab) { try { DSB.tab = localStorage.getItem("sbx-dt-board-tab") || "skill"; } catch (_) { DSB.tab = "skill"; } }
    const now = performance.now(); if (DSB.sig && now - DSB.at < 700) return; DSB.at = now;
    const R = dsbRows(t), act = t.men[t.active];
    const body = DSB.tab === "man" ? dsbMan(t, R) : DSB.tab === "now" ? dsbNow(t, R) : DSB.tab === "best" ? dsbBest(t, R) : dsbTable(t, R, DSB.tab), sig = DSB.tab + body;
    if (sig !== DSB.sig && !kpHeld(el)) { DSB.sig = sig; const tb = el.firstChild, bd = el.lastChild;
      const tabs = DSB_TABS.map(([k2, l, tt]) => `<span class="sbx-dsb-tab${DSB.tab === k2 ? " sbx-on" : ""}" data-sbxt="${k2}" title="${tt || ""}">${l}</span>`).join("");
      if (tb.dataset.sig !== tabs) { tb.dataset.sig = tabs; tb.innerHTML = tabs + '<span class="sbx-dsb-mm" data-sbxm="" title="Next page" hidden></span>'; }
      bd.innerHTML = body; const top = dsbTop(bd); bd.classList.toggle("sbx-dsb-hasav", top > 15);
      if (DSB.act !== act) { DSB.act = act; const r = bd.querySelector(".sbx-act");   // picked somewhere else: bring his row into view
        if (r && (r.offsetTop < bd.scrollTop + top - 1 || r.offsetTop + r.offsetHeight > bd.scrollTop + bd.clientHeight + 2)) bd.scrollTop = r.offsetTop - top; }
      dsbMore(); }
  } catch (_) {} }
  setInterval(dsbTick, 250);
  // 🔘 Icons on DT's header buttons (Slip, Dec 21: "add icons to clipboard auto train rest all positions"): a small icon in a
  // dark round badge beside each painted button, on the side toward the scoreboard: 📋 ClipBoard, 🤖 AutoTrain, 😴 Rest All,
  // 🧢 Positions. Drawn after DT's frame, display only (the buttons work as before). Switch: sbx-dt-icons ("0" = off).
  const DT_ICONS = [["📋", 198, 60], ["🤖", 198, 96], ["😴", 832, 60], ["🧢", 834, 98]];
  const dtIconsOn = () => { try { return localStorage.getItem("sbx-dt-icons") !== "0"; } catch (_) { return true; } };
  // The round icons press the button they sit beside (Dec 22). Before, a click on one counted as a click on the grass: it did
  // nothing but let go of the picked man.
  const DT_ICON_ID = ["clip", "auto", "rest", "pos"];
  function dtIconAt(e) {
    const t = dtNow(), cv = t && t.cv || document.getElementById("dt-cv"); if (!t || !cv || e.target !== cv || !dtIconsOn() || typeof t.header !== "function") return null;
    const r = cv.getBoundingClientRect(), k = 1024 / (r.width || 1), x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const i = DT_ICONS.findIndex(([, a, b]) => Math.hypot(a - x, b - y) <= 16); return i < 0 ? null : { t, cv, id: DT_ICON_ID[i] };
  }
  document.addEventListener("pointerdown", (e) => { try { if (e.button) return; const h = dtIconAt(e); if (!h) return; e.stopPropagation(); e.preventDefault(); h.t.header(h.id); } catch (_) {} }, true);
  document.addEventListener("pointermove", (e) => { try { if (e.buttons) return; const h = dtIconAt(e); if (h) h.cv.style.cursor = "pointer"; } catch (_) {} });
  function dtCmdIcons(t) {
    const g = t.g; if (!g) return; g.save();
    try { g.textAlign = "center"; g.textBaseline = "middle"; g.font = '17px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
      for (const [ic, x, y] of DT_ICONS) { g.globalAlpha = 1; g.fillStyle = "rgba(8,14,40,.72)"; g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1.2;
        g.beginPath(); g.arc(x, y, 12.5, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.fillText(ic, x, y + 1); } }
    finally { g.restore(); }
  }
  // The field markings go under the men, so they are drawn just before a frame's first man. draw() raises __sbxNewF at the
  // start of each frame. (It used to go by "over 5 ms since the last man", which skipped frames at 144 Hz and up: they
  // flickered.) The 5 ms guess is only left for a man drawn outside draw().
  function dtxHook(t) {
    if (t.__sbxDtx) return; t.__sbxDtx = true;
    if (typeof t.drawMan === "function") { const dm = t.drawMan; t.drawMan = function (m, ...a) { try { const nw = performance.now(), nf = this.__sbxNewF; if (nf == null ? nw - (this.__sbxNumAt || 0) > 5 : nf) { if (nf) this.__sbxNewF = false; try { dtSkin(this); } catch (_) {} try { dtPlate(this); } catch (_) {} try { dtPen(this); } catch (_) {} if (dtRoomy()) dtRestNums(this); if (dtCageTagOn()) dtCageTags(this); try { if (dtCagesOn()) dtCagesUnder(this); } catch (_) {} if (dtWelcomeOn()) dtWelcome(this); if (dtHeatOn()) dtHeat(this); } this.__sbxNumAt = nw; } catch (_) {} try { if (dtPiesOn()) dtPie(this, m); } catch (_) {}
      const k = dtSizeK(), g = this.g; if (k === 1 || !g || !m || !isFinite(m.x) || !isFinite(m.y)) return dm.call(this, m, ...a);
      g.save(); try { g.translate(m.x, m.y); g.scale(k, k); g.translate(-m.x, -m.y); return dm.call(this, m, ...a); } finally { g.restore(); } }; }
    try { dtHeatHook(t); } catch (_) {} try { dtCagesHook(t); } catch (_) {}
    if (typeof t.draw === "function") { const dw = t.draw; t.draw = function (...a) { let keep = null; try { if (dtHeatOn()) keep = dtBoardsAvg(this); } catch (_) {}
      this.__sbxNewF = true; try { return dw.apply(this, a); } finally { this.__sbxNewF = null; if (keep) for (const k in keep) if (this.boards) this.boards[k] = keep[k]; try { if (dtCagesOn()) dtCagesOver(this); } catch (_) {} try { if (dtIconsOn()) dtCmdIcons(this); } catch (_) {} } }; }
    if (typeof t.gained === "function") { const gf = t.gained; t.gained = function (c, ...a) { try { dtGain(this, c); } catch (_) {} return gf.call(this, c, ...a); }; }
    if (typeof t.leave === "function") { const lv = t.leave; t.leave = function (m, ...a) { if (m) { m.__sbxRs = null; if (m.restNext === Infinity) m.restNext = this.clock || 0; } return lv.call(this, m, ...a); }; }
    if (typeof t.goRest === "function" && typeof t.walkTo === "function") { const gr = t.goRest;
      t.goRest = function (m, e, ...a) {
        let id = null; try { if (m && dtRoomy()) id = dtRestSpot(this, m); } catch (_) {}
        if (id == null) return gr.call(this, m, e, ...a);
        const p = DT_RO[id];
        this.leave(m); m.__sbxRs = id;
        this.walkTo(m, p[0], p[1], () => { m.mode = "rest"; m.restNext = Infinity; m.dir = 4; }, !1);
      }; }
  }
  setInterval(() => { try {
    const t = dtNow(); if (!t || !t.__sbxDtx) return; const roomy = dtRoomy(), spent = dtSpentRest(), now = performance.now();
    for (const m of t.men || []) { if (!m || m.pid == null || m.mode === "held") continue;
      // 🛋 a man who reached rest some other way (dragged there, or before the kit hooked in) gets his own spot too
      if (m.mode === "rest") { if (roomy && m.__sbxRs == null) { t.goRest(m, Math.hypot(m.x - 48, m.y - 205) <= Math.hypot(m.x - 200, m.y - 305) ? 0 : 1); }
        else if (!roomy && m.restNext === Infinity) { m.restNext = t.clock || 0; m.__sbxRs = null; }
        else if (roomy && m.__sbxRs != null && m.mode === "rest") { const w = dtRestSpot(t, m); if (w != null && w !== m.__sbxRs) t.goRest(m); }   // 🔢 roster order changed: walk to his own spot
        continue; }
      if (!spent) continue;
      // also a man DT left idle beside a station (Slip, Dec 19: "sticking at the skill cage top right"): when his last
      // AutoTrain ball there ends, DT sets him idle off the slot, then turns his AutoTrain off at 0 TP, so he just stands there.
      const byStation = m.mode === "idle" && !m.slot && !m.post && !m.bench && DT_SLOTS.some(([x, y]) => Math.hypot(m.x - x, m.y - y) < 60);
      const atSt = (m.slot && m.slot.st && m.slot.st.kind !== "circle") || m.run || m.toTrack || byStation;
      if (!atSt || +t.srv.fitLeft(m.pid) >= 1) { DTX.spent.delete(m.pid); continue; }
      const s0 = DTX.spent.get(m.pid); if (!s0) { DTX.spent.set(m.pid, now); continue; }
      if (now - s0 < 1500) continue; DTX.spent.delete(m.pid); t.goRest(m);
    }
  } catch (_) {} }, 400);
  // 🚩 Maxed men (Slip, Dec 20: "players burn TP when they are maxed out… a maxed out notification… automatically send
  // them to rest"). SmallBall caps a skill at 100 (its training config's skill_cap), and below that a man stops climbing once
  // his reps only win back what he leaks (his ceiling; SmallBall's own player card calls it "maxed"). SmallBall only shares
  // whole numbers, so the kit counts the reps SmallBall applies to each skill (its own receipts) since that skill last made a
  // new high. A skill at the cap, or with about four points' worth of reps and no new high, counts as maxed. Kept per man in
  // localStorage sbx-maxd {pid: {skill: [best whole number, reps since]}}, so he's known the next day too; a skill that
  // leaked 2+ points starts fresh. When most of a man's recent reps go into maxed skills, the kit says so beside the field
  // and (sbx-mx-rest, on to start) sends him to rest with the trainer's own move (Deluxe: goRest; Standard: toRestArea).
  // AutoTrain instead drops his balls at stations that only feed a maxed skill and DT moves him on itself. Once per man and
  // maxed set per session: send him back yourself and he stays. The kit's heads-up switch is sbx-mx.
  // 🧪 Dec 20 (Slip: "push this to the mobile lab to test out the theory"): it only acts while the kit sets
  // <html data-sbx-mx="1"> (the phone kit's 🧪 Lab, ?sbx_lab=1). Reps are still counted for everyone, so the numbers are ready.
  const MX = { d: null, dirty: false, saved: 0, team: null, rec: new Map(), done: new Set(), cur: {}, links: new WeakSet() };
  const mxRestOn = () => lsv("sbx-mx-rest", "1") !== "0";
  const MX_ST = { power: "swing_power", skill: "swing_skill", contY: "contact_odds", pen: "pitch_skill", lane: "pass_power", gun: "catch_skill", track: "run_speed" };
  const MX_NM = { pitch_skill: "Pitching", catch_skill: "Catching", pass_power: "Throwing", run_speed: "Running", swing_skill: "Bat Skill", swing_power: "Bat Power", contact_odds: "Bat Contact" };
  const MX_SN = { power: "Power cage", skill: "Skill cage", contY: "Contact cage", pen: "Bullpen", lane: "Throwing lane", gun: "Catching gun", track: "Track" };
  const mxDb = () => { if (!MX.d) { try { MX.d = JSON.parse(localStorage.getItem("sbx-maxd") || "{}") || {}; } catch (_) { MX.d = {}; } } return MX.d; };
  function mxSave(force) { if (!MX.dirty || (!force && Date.now() - MX.saved < 10000)) return; MX.dirty = false; MX.saved = Date.now(); try { localStorage.setItem("sbx-maxd", JSON.stringify(MX.d)); } catch (_) {} }
  setInterval(() => mxSave(false), 5000); addEventListener("pagehide", () => mxSave(true));
  function mxCard(c) {
    if (!c || c.player_id == null) return; const D = mxDb(), P = D[c.player_id] || (D[c.player_id] = {});
    for (const k of DT_SK) { const w = Math.floor(+c[k]); if (!isFinite(w)) continue; const e = P[k];
      if (!e || w > e[0] || w <= e[0] - 2) { P[k] = [w, 0]; MX.dirty = true; } }
  }
  function mxRep(pid, k, n) {
    if (!DT_SK.includes(k) || !(n > 0)) return; const P = mxDb()[pid], e = P && P[k]; if (e) { e[1] += n; MX.dirty = true; }
    const now = Date.now(), a = (MX.rec.get(String(pid)) || []).filter((x) => now - x[0] < 45000); a.push([now, k, n]); MX.rec.set(String(pid), a);
  }
  // reps without a new high before a skill counts as maxed: ~4 points' worth at his own learned rate (the kit's decimals
  // estimate), 30–80; 60 until the kit has learned his rate
  function mxLim(pid, k) { let lr = 0; try { const e = estDb()[pid]; lr = (e && e[k] && +e[k].lr) || 0; } catch (_) {} return lr > 0 ? Math.max(30, Math.min(80, Math.round(4 / lr))) : 60; }
  function mxMaxed(pid, c, cap) { const P = mxDb()[pid] || {}; return DT_SK.filter((k) => { const w = Math.floor(+c[k]); return (isFinite(w) && w >= cap) || !!(P[k] && P[k][1] >= mxLim(pid, k)); }); }
  function mxLink(L) {
    if (!L || typeof L.on !== "function" || MX.links.has(L)) return; MX.links.add(L);
    L.on("receipt", (r) => { try { if (r && r.status === "applied" && r.skill_key !== "rest") mxRep(r.player_id, r.skill_key, +r.reps_applied || 0); } catch (_) {} });
  }
  function mxTell(o) { try { document.dispatchEvent(new CustomEvent("sbx-maxed", { detail: JSON.stringify(o) })); } catch (_) {} }
  setInterval(() => { try {
    const t = dtNow(), S = t ? null : trainer(); if (!t && !S) { MX.cur = {}; return; }
    const L = t ? ((t.host && t.host.link) || t.link || (t.srv && t.srv.link)) : S.link; mxLink(L);
    const team = t ? t.teamId : S.teamId; if (team !== MX.team) { MX.team = team; MX.rec.clear(); MX.done.clear(); }
    const cfg = (L && L.config) || (t && t.srv && t.srv.config) || {}, cap = +cfg.skill_cap || 100, rest = mxRestOn(), cur = {}, now = Date.now(), live = document.documentElement.dataset.sbxMx === "1";
    for (const m of (t ? t.men : S.field.men) || []) { if (!m || m.pid == null || m.gone) continue;
      const c = t ? t.srv.card(m.pid) : L && L.cards && L.cards.get(m.pid); if (!c) continue;
      mxCard(c); const mk = mxMaxed(m.pid, c, cap); if (!mk.length || !live) continue; cur[m.pid] = mk.map((k) => DT_SK.indexOf(k));
      const P = mxDb()[m.pid] || {}, pid = String(m.pid), base = { pid, name: m.name || "", team, sk: mk.map((k) => MX_NM[k]), cap: mk.every((k) => Math.floor(+c[k]) >= cap),
        why: mk.map((k) => [MX_NM[k], Math.floor(+c[k]), (P[k] || [])[0], (P[k] || [])[1] || 0, mxLim(m.pid, k), cap]) };
      if (t && m.auto && m.left) {   // AutoTrain: drop his balls at stations that only feed a maxed skill; DT moves him on (or rests him) itself
        const skip = Object.keys(MX_ST).filter((id) => mk.includes(MX_ST[id]) && (+m.left[id] || 0) > 0); if (!skip.length) continue;
        const key = pid + ":auto:" + skip.join(","); if (MX.done.has(key)) continue; MX.done.add(key);
        if (rest) skip.forEach((id) => { m.left[id] = 0; });
        mxTell(Object.assign(base, { act: rest ? "skip" : "none", st: skip.map((id) => MX_SN[id]) })); continue;
      }
      const stId = t ? (m.slot && m.slot.st ? m.slot.st.id : m.run || m.toTrack ? "track" : "") : "";
      const atMax = !!(stId && MX_ST[stId] && mk.includes(MX_ST[stId]));
      let all = 0, waste = 0; for (const [at, k, n] of MX.rec.get(pid) || []) if (now - at < 45000) { all += n; if (mk.includes(k)) waste += n; }
      if (!atMax && !(all >= 6 && waste / all >= 0.75)) continue;
      const key = pid + ":" + mk.join(","); if (MX.done.has(key)) continue; MX.done.add(key); MX.rec.delete(pid);
      let act = "none";
      if (rest && t) { if (stId && m.mode !== "held" && m.mode !== "rest" && typeof t.goRest === "function") { t.goRest(m); act = "rest"; } }
      else if (rest) { const f = S.field; if (typeof f.toRestArea === "function" && m.spot !== "REST" && m.spot !== "BENCH" && m !== f.held) { f.toRestArea(m, null, "maxed: his TP buys nothing here"); try { if (typeof f.checkDeck === "function") f.checkDeck(); } catch (_) {} act = "rest"; } }
      mxTell(Object.assign(base, { act, st: stId && MX_SN[stId] ? [MX_SN[stId]] : [] }));
    }
    MX.cur = cur;
  } catch (_) {} }, 1000);
  function stFocusPub() { try { const D = trainer(), f = D && D.field && D.field.focus, v = f && !f.gone ? String(f.pid) : "", r = document.documentElement; if (r.dataset.sbxFocus !== v) r.dataset.sbxFocus = v; } catch (_) {} }
  // ⚡ Live TP for the Standard trainer's kit lists (Slip, Dec 15: "any other lag points?"): the kit read TP from the club's
  // saved profile, which it only re-reads every 30 s or so, so the TP bars lagged. Each man's TP left, straight from the
  // trainer (the same fitLeft the trainer uses), goes on <html data-sbx-st-tp> {pid: TP} whenever it changes. Read only.
  let stTpSig = "";
  function stTpPub() { try {
    const D = trainer(), L = window.smallballPractice && window.smallballPractice.link, r = document.documentElement;
    if (!D || !L || typeof L.fitLeft !== "function") { if (r.dataset.sbxStTp) delete r.dataset.sbxStTp; stTpSig = ""; return; }
    const o = {}; for (const m of D.field.men || []) { if (m.pid == null || m.gone || (L.cards && L.cards.has && !L.cards.has(m.pid))) continue; const v = +L.fitLeft(m.pid); if (isFinite(v)) o[m.pid] = Math.max(0, Math.round(v)); }
    const v = JSON.stringify(o); if (v !== stTpSig) { stTpSig = v; r.dataset.sbxStTp = v; }
    // 🔔 TP alerts: who each man is and how full a full bar is, for the kit's heads-ups (changes rarely)
    const nm = {}; for (const m of D.field.men || []) if (m.pid != null && m.name) nm[m.pid] = m.name;
    const fm = typeof L.fitMax === "function" ? +L.fitMax() || 100 : +((L.config || {}).fit_max) || 100, w = JSON.stringify({ fm, nm });
    if (r.dataset.sbxStMen !== w) r.dataset.sbxStMen = w;
    // 😴 everyone resting? (the kit's phone Rest all button turns into 🏃 Send all to field)
    const up = (D.field.men || []).filter((m) => !m.gone && m.spot !== "BENCH"), ar = up.length && up.every((m) => m.spot === "REST") ? "1" : "0";
    if (r.dataset.sbxStAllRest !== ar) r.dataset.sbxStAllRest = ar;
    // 🎯 ST++ full screen: where each man is right now (P, C, 1B…, BOX, DECK, REST, BENCH) for the kit's lineup column
    const sp = {}; for (const m of D.field.men || []) if (m.pid != null && !m.gone) sp[m.pid] = m.spot; const sv = JSON.stringify(sp); if (r.dataset.sbxStSpots !== sv) r.dataset.sbxStSpots = sv;
  } catch (_) {} }
  setInterval(stFocusPub, 250); setInterval(stTpPub, 500);
  // 🏏 Chalk trails (ST++; Slip, Dec 21: "Add chalk trails for hits on ST+++"): every batted ball leaves a chalk line on the grass
  // from home plate to where it came down, drawn as the ball flies, with a small ✕ and the distance at the end. The last one is
  // bright, older ones fade out over a minute (8 at most); home runs in gold, fouls faint. Drawn on SmallBall's own ground-marks
  // layer (drawPlaces0, under the men), so a trail never covers a player. On while the kit sets <html data-sbx-chalk="1">.
  // 1.69.5.866 (Slip: "Give me better chalk lines for hitting"): real chalk look. A rough hand-drawn line (soft wide stroke +
  // two thin wobbly ones), the ball's flight arc drawn faintly in the air while it flies, a chalk ring + dust where it landed and
  // a small dark distance tag ("292 ft"). Homers land at the wall spot SmallBall picks (gold, ★ HR tag). Older hits thin out
  // to a line and a dot, then fade.
  const CHK = { list: [], n: 0 };
  const chalkOn = () => document.documentElement.dataset.sbxChalk === "1";
  function chalkHit(b, hard, hr) {
    if (!chalkOn()) return;
    const f = b && b.flight, to = (hr && b.overFence) || (f && f.to); if (!to || !isFinite(to.x) || !isFinite(to.y)) return;
    const foul = !hr && to.y < Math.abs(to.x) - 2, ft = Math.round(Math.hypot(to.x, to.y));
    const peak = Math.max(4, Math.min(140, +(f && f.peak) || 20)), dur = Math.max(500, Math.min(4000, +(f && f.dur) || 1500));
    CHK.list.push({ x: to.x, y: to.y, ft, hr: !!hr, hard: !!hard, foul, peak, dur, seed: ++CHK.n * 9301 % 233280, at: Date.now() }); if (CHK.list.length > 10) CHK.list.shift();
  }
  function chalkRng(seed) { let t = seed || 1; return () => (t = (t * 9301 + 49297) % 233280) / 233280; }
  function chalkLine(g, a0, a1, w, rgb, al, seed, k) {
    const L = Math.hypot(a1.x - a0.x, a1.y - a0.y); if (L < 2) return;
    const nx = -(a1.y - a0.y) / L, ny = (a1.x - a0.x) / L, n = Math.max(2, Math.round(L / (7 * k)));
    g.strokeStyle = "rgba(" + rgb + "," + (al * 0.28).toFixed(3) + ")"; g.lineWidth = w * 2.6; g.beginPath(); g.moveTo(a0.x, a0.y); g.lineTo(a1.x, a1.y); g.stroke();
    for (let pass = 0; pass < 2; pass++) {
      const r = chalkRng(seed + pass * 77); g.strokeStyle = "rgba(" + rgb + "," + (al * (pass ? 0.55 : 0.9)).toFixed(3) + ")"; g.lineWidth = w * (pass ? 0.6 : 1);
      g.beginPath();
      for (let i = 0; i <= n; i++) { const t = i / n, j = (r() - 0.5) * w * 0.9 + (pass ? w * 0.45 : 0); const x = a0.x + (a1.x - a0.x) * t + nx * j, y = a0.y + (a1.y - a0.y) * t + ny * j; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
    }
  }
  function chalkTag(g, x, y, right, txt, rgb, al, k) {
    g.font = "800 " + Math.round(11 * k) + "px system-ui, sans-serif"; const w = g.measureText(txt).width + 10 * k, h = 15 * k, bx = right ? x - w : x, by = y - h / 2, r = 4 * k;
    g.fillStyle = "rgba(10,18,12," + (al * 0.72).toFixed(3) + ")"; g.beginPath(); g.moveTo(bx + r, by); g.arcTo(bx + w, by, bx + w, by + h, r); g.arcTo(bx + w, by + h, bx, by + h, r); g.arcTo(bx, by + h, bx, by, r); g.arcTo(bx, by, bx + w, by, r); g.fill();
    g.strokeStyle = "rgba(" + rgb + "," + (al * 0.8).toFixed(3) + ")"; g.lineWidth = 1 * k; g.stroke();
    g.fillStyle = "rgba(" + rgb + "," + al.toFixed(3) + ")"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, bx + w / 2, by + h / 2 + 0.5 * k);
  }
  function chalkHook(P) {
    if (!P || P.__sbxChalk || typeof P.drawPlaces0 !== "function") return; P.__sbxChalk = true;
    const dp = P.drawPlaces0;
    P.drawPlaces0 = function (g, ...a) { const out = dp.call(this, g, ...a); try {
      if (!chalkOn() || !CHK.list.length || !this.active || !this.host || !this.host.view || (this.field && this.field.abat)) return out;
      const v = this.host.view, k = +(this.host.spriteScale && this.host.spriteScale()) || 1, now = Date.now();
      CHK.list = CHK.list.filter((h) => now - h.at < 90000);
      g.save(); g.lineCap = "round"; g.lineJoin = "round";
      CHK.list.forEach((h, i) => {
        const last = i === CHK.list.length - 1, age = (now - h.at) / 90000, grow = Math.min(1, (now - h.at) / h.dur);
        const rgb = h.hr ? "255,206,64" : "246,244,232", al = (h.foul ? 0.35 : last ? 0.95 : 0.55) * (1 - age * 0.9);
        const ex = h.x * grow, ey = h.y * grow, s0 = Math.min(0.5, 22 / Math.max(1, h.ft)), a0 = v.ground(h.x * s0, h.y * s0), a1 = v.ground(ex, ey);
        if (grow <= s0) return;
        chalkLine(g, a0, a1, (last ? 2 : h.hard ? 1.5 : 1.2) * k, rgb, al, h.seed, k);
        // the ball's path in the air, faint, only while it flies and just after
        if (last && v.project && now - h.at < h.dur + 1800) {
          const fa = al * 0.5 * Math.max(0, Math.min(1, 1 - (now - h.at - h.dur) / 1800)); g.setLineDash([2 * k, 5 * k]); g.lineWidth = 1.6 * k;
          g.strokeStyle = "rgba(" + rgb + "," + fa.toFixed(3) + ")"; g.beginPath();
          for (let s = 0; s <= 24; s++) { const t = (s / 24) * grow, z = 3 + 4 * h.peak * t * (1 - t); const q = v.project(h.x * t, h.y * t, z); s ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); }
          g.stroke(); g.setLineDash([]);
        }
        if (grow < 1) return;
        if (last || h.hr) {
          const r = chalkRng(h.seed + 5), rx = 7 * k, ry = rx * 0.45; g.strokeStyle = "rgba(" + rgb + "," + (al * 0.9).toFixed(3) + ")"; g.lineWidth = 1.6 * k;
          g.beginPath(); g.ellipse(a1.x, a1.y, rx, ry, 0, 0, Math.PI * 2); g.stroke();
          g.fillStyle = "rgba(" + rgb + "," + (al * 0.6).toFixed(3) + ")";
          for (let d = 0; d < 9; d++) { const an = r() * Math.PI * 2, rr = (0.6 + r() * 0.9) * rx; g.beginPath(); g.arc(a1.x + Math.cos(an) * rr, a1.y + Math.sin(an) * rr * 0.45, (0.6 + r() * 0.8) * k, 0, Math.PI * 2); g.fill(); }
          const dl = Math.hypot(a1.x - a0.x, a1.y - a0.y) || 1, ux = (a1.x - a0.x) / dl, uy = (a1.y - a0.y) / dl;
          chalkTag(g, a1.x + ux * 26 * k + (h.x < 0 ? 8 : -8) * k, a1.y + uy * 14 * k, h.x < 0 ? 1 : 0, (h.hr ? "★ HR " : h.foul ? "foul " : "") + h.ft + " ft", rgb, al, k);
        } else { g.fillStyle = "rgba(" + rgb + "," + (al * 0.85).toFixed(3) + ")"; g.beginPath(); g.ellipse(a1.x, a1.y, 2.6 * k, 1.4 * k, 0, 0, Math.PI * 2); g.fill(); }
      });
      g.restore();
    } catch (_) {} return out; };
  }
  setInterval(() => { try { chalkHook(window.smallballPractice); } catch (_) {} }, 1000);

  // 🧰 The kit's trainer buttons sit in their own row under SmallBall's (#sbx-trnkit), in fixed labeled groups:
  // Drill (Don't Chase Balls · Replaced Man Rests · Keep Player at Pitcher) · Clock (⏩ Speed · ⏱️ Train in Background)
  // · Fun (🎮 Fun mode) · ⚙️ Options (a small menu: Don't Chase Balls, Replaced Man Rests, Keep Player at Pitcher).
  // Every kit button is placed through kitPlace, so none of them push the others around.
  const KIT_GRP = [["Drill", ["sbx-glovearm", "sbx-bpcoach", "sbx-bpdeck", "sbx-inhole", "sbx-drill", "sbx-drillreps"]], ["Clock", ["sbx-speed"]], ["Fun", ["sbx-fun"]], ["Options", ["sbx-oh-fort", "sbx-keepp", "sbx-keepall", "sbx-bumprest", "sbx-bgtrain", "sbx-oh-ball", "sbx-nochase"]]];
  // ⚙️ Trainer Options (Slip, Dec 2): set-and-forget switches as toggle rows with a one-line note, in two groups.
  const KIT_SUB = { "sbx-keepp": "A no-TP pitcher keeps throwing batting practice", "sbx-keepall": "Nobody walks off when TP runs out", "sbx-bumprest": "The man you swap out goes to rest", "sbx-bgtrain": "Keeps training when you switch tabs", "sbx-nochase": "Batted balls go back to the pitcher" };
  function kitBar() {
    const fb = document.getElementById("pr-fb"), row = fb && fb.parentElement;
    if (!row || !row.parentElement) return null;
    if (!document.getElementById("sbx-trnkit-css") && document.head) {
      const st = document.createElement("style"); st.id = "sbx-trnkit-css";
      st.textContent = "#sbx-trnkit{flex-basis:100%;display:flex;flex-wrap:wrap;align-items:center;gap:6px}" +
        "#sbx-trnkit[hidden],#sbx-trnkit .sbx-kgrp[hidden]{display:none!important}" +
        "#sbx-trnkit .sbx-kgrp{display:inline-flex;flex-wrap:wrap;align-items:center;gap:4px;padding:2px 4px 2px 8px;border-radius:999px;background:rgba(120,135,170,.14)}" +
        "#sbx-trnkit .sbx-kgrp>i{font:800 9.5px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.6;font-style:normal;margin-right:2px}" +
        "#sbx-trnkit button{font-size:11px!important;padding:5px 11px!important;white-space:nowrap}" +
        ".sbx-kopt{position:relative;display:inline-flex}.sbx-kopt[hidden]{display:none!important}" +
        ".sbx-kgrp.sbx-koptpanel{display:none;position:fixed;top:0;left:0;z-index:2147483600;flex-direction:column;align-items:stretch;gap:5px;padding:7px;border-radius:12px;background:#0b1730;box-shadow:0 6px 18px rgba(0,0,0,.45);min-width:210px}" +
        ".sbx-kopt.open .sbx-kgrp.sbx-koptpanel{display:flex}.sbx-koptpanel>i{font:800 9.5px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;font-style:normal;color:#cbd5e1;opacity:.8;padding:0 2px 2px}" +
        "#sbx-trnkit .sbx-kgrp:not(.sbx-koptpanel)>i{display:none}#sbx-trnkit .sbx-kgrp:not(.sbx-koptpanel){padding:2px 3px;background:transparent}" +
        ".sbx-koptpanel{min-width:270px!important;max-width:320px;gap:2px!important;padding:8px!important}" +
        ".sbx-koptpanel>b{font:900 10px/1 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#fde68a;padding:8px 6px 4px}" +
        ".sbx-koptpanel>button{position:relative;display:flex!important;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;white-space:normal!important;padding:7px 52px 7px 10px!important;margin:0!important;border:0!important;border-radius:9px!important;background:transparent!important;color:#f1f5f9!important;text-transform:none!important;font:800 12.5px/1.2 system-ui,sans-serif!important;box-shadow:none!important;cursor:pointer}" +
        ".sbx-koptpanel>button:hover{background:rgba(148,163,184,.14)!important}" +
        ".sbx-koptpanel>button::after{content:attr(data-sub);font:600 10.5px/1.25 system-ui,sans-serif;color:#94a3b8}" +
        ".sbx-koptpanel>button::before{content:\"\";position:absolute;right:10px;top:50%;width:32px;height:18px;margin-top:-9px;border-radius:9px;background:radial-gradient(circle at 9px 50%,#fff 6px,transparent 6.5px),#475569}" +
        ".sbx-koptpanel>button[aria-pressed=true]::before{background:radial-gradient(circle at 23px 50%,#fff 6px,transparent 6.5px),#22c55e}" +
        "@keyframes sbxFunGlow{0%,100%{box-shadow:0 0 0 rgba(250,204,21,0)}40%{box-shadow:0 0 14px 4px rgba(250,204,21,.85),0 0 28px 8px rgba(168,85,247,.45)}}#sbx-fun.sbx-glow{animation:sbxFunGlow 2.4s ease-in-out}";
      document.head.appendChild(st);
    }
    let bar = document.getElementById("sbx-trnkit");
    if (!bar) {
      bar = document.createElement("div"); bar.id = "sbx-trnkit"; bar.className = "modes"; bar.hidden = true;
      for (const [name] of KIT_GRP) {
        const g = document.createElement(name === "Options" ? "div" : "span"); g.className = "sbx-kgrp"; g.dataset.grp = name; g.hidden = name !== "Options";
        const i = document.createElement("i"); i.textContent = name === "Options" ? "Trainer options" : name; g.appendChild(i);
        if (name !== "Options") { bar.appendChild(g); continue; }
        // ⚙️ Options: a button that opens a small menu holding the option buttons (each still red when on)
        const w = document.createElement("span"); w.className = "sbx-kopt"; w.hidden = true;
        const t = document.createElement("button"); t.type = "button"; t.className = "sbx-koptbtn"; t.setAttribute("aria-pressed", "false"); t.textContent = "⚙️ Trainer Options ▾";
        // fixed + placed under the button on open, so the trainer (stage, Trainer Board) can't cover it (Slip, Dec 2)
        const at = () => { const r = t.getBoundingClientRect(), pw = Math.max(210, g.offsetWidth || 210); g.style.top = Math.round(r.bottom + 4) + "px"; g.style.left = Math.round(Math.max(4, Math.min(innerWidth - pw - 4, r.right - pw))) + "px"; };
        t.addEventListener("click", (e) => { e.stopPropagation(); w.classList.toggle("open"); if (w.classList.contains("open")) at(); });
        addEventListener("scroll", () => { if (w.classList.contains("open")) at(); }, true); addEventListener("resize", () => { if (w.classList.contains("open")) at(); });
        for (const [id, txt] of [["sbx-oh-fort", "🏰 Hold the Fort"], ["sbx-oh-ball", "⚾ The Ball"]]) { const h = document.createElement("b"); h.id = id; h.textContent = txt; g.appendChild(h); }
        g.classList.add("sbx-koptpanel"); w.appendChild(t); w.appendChild(g); bar.appendChild(w);
        document.addEventListener("click", (e) => { if (w.classList.contains("open") && !w.contains(e.target)) w.classList.remove("open"); }, true);
      }
    }
    if (row.nextElementSibling !== bar) row.insertAdjacentElement("afterend", bar);
    const snd = document.getElementById("sound"), ow = document.querySelector(".sbx-kopt");
    if (snd && ow && ow.parentElement !== snd) snd.appendChild(ow);
    return bar;
  }
  (function funGlow() { setTimeout(() => { try { const f = document.getElementById("sbx-fun"); if (f && f.getAttribute("aria-pressed") !== "true" && !document.hidden) { f.classList.remove("sbx-glow"); void f.offsetWidth; f.classList.add("sbx-glow"); setTimeout(() => f.classList.remove("sbx-glow"), 2500); } } catch (_) {} funGlow(); }, 7000 + Math.random() * 18000); })();
  function kitTidy() {
    const bar = document.getElementById("sbx-trnkit"); if (!bar) return;
    let any = false;
    for (const g of document.querySelectorAll("#sbx-trnkit .sbx-kgrp, .sbx-koptpanel")) {
      const empty = !g.querySelector("button"); if (!empty) any = true;
      if (g.classList.contains("sbx-koptpanel")) {
        const w = g.parentElement, t = w && w.querySelector(".sbx-koptbtn"), n = g.querySelectorAll('button[aria-pressed="true"]').length;
        if (w && w.hidden !== empty) w.hidden = empty;
        const lbl = "⚙️ Trainer Options" + (n ? " · " + n + " on" : "") + " ▾"; if (t && t.textContent !== lbl) t.textContent = lbl;
        continue;
      }
      if (g.hidden !== empty) g.hidden = empty;
    }
    if (bar.hidden === any) bar.hidden = !any;
  }
  function kitPlace(b) {
    const bar = kitBar(); if (!bar || !b) return;
    if (KIT_SUB[b.id] && b.dataset.sub !== KIT_SUB[b.id]) b.dataset.sub = KIT_SUB[b.id];
    const gi = KIT_GRP.findIndex((x) => x[1].includes(b.id)); if (gi < 0) return;
    const ids = KIT_GRP[gi][1], g = document.querySelector('.sbx-kgrp[data-grp="' + KIT_GRP[gi][0] + '"]'); if (!g) return;
    let ref = null;
    for (const id of ids.slice(ids.indexOf(b.id) + 1)) { const e = document.getElementById(id); if (e && e.parentElement === g) { ref = e; break; } }
    if (b.parentElement !== g || b.nextElementSibling !== ref) g.insertBefore(b, ref);
    kitTidy();
  }
  setInterval(() => { try { kitTidy(); } catch (_) {} }, 500);
  // each man's last field spot, so 🏃 All to field can send him back where he was
  const FA = { last: new Map() };
  setInterval(() => { try { const D = trainer(); if (!D || !D.field) return; for (const m of D.field.men || []) if (["P", "C", "1B", "2B", "SS", "3B", "LF", "CF", "RF"].includes(m.spot) && !m.sat) FA.last.set(String(m.pid), m.spot); } catch (_) {} }, 500);
  function place(D, man, spot) {
    const f = D.field, before = new Map(f.men.map((a) => [a.pid, a.spot]));
    let xy;
    if (spot === "REST") xy = REST;
    else if (spot === "BOX" || spot === "DECK") xy = f.spotXY({ spot: "DECK", benchAt: -1 });
    else xy = f.spotXY({ spot, benchAt: -1 });
    if (!xy || !isFinite(xy.x)) return { ok: false, msg: "SmallBall has no " + spot + " spot here." };
    pinKit(); f.hold(man); f.drop(man, xy.x, xy.y);
    try { D.benchSwap(before); } catch (_) {}
    // 🏏 To bat: SmallBall only lets a man reach the box from on deck, so put him on deck and bring him up now,
    // the same step SmallBall takes after 10 pitches (the man who was batting goes back where he came from).
    if (spot === "BOX" && man.spot === "DECK") { const at = new Map(f.men.map((a) => [a, a.spot])); try { if (typeof f.rotateBatter === "function") f.rotateBatter(); else if (typeof f.checkDeck === "function") f.checkDeck(); } catch (_) {} try { brRest(f, at, man); } catch (_) {} }
    D.dirty = true;
    const swap = f.men.find((o) => o !== man && before.get(o.pid) === spot && o.spot !== spot);
    return { ok: true, spot: man.spot, sat: !!man.sat || man.spot === "REST", swap: swap ? swap.name : "" };
  }
  // 🏷️ Name tags: every man's name floats over his head the whole session, instead of only when the mouse is on him.
  // Read-only: it reads where the trainer has each man and draws plain labels on top; it never moves anyone.
  // On unless the kit's ⚙ switch (localStorage "sbx-tnames" = "0") turns it off.
  const TAGS = { box: null, els: new Map(), last: 0 };
  const tagsOn = () => { try { return localStorage.getItem("sbx-tnames") !== "0"; } catch (_) { return true; } };
  const short = (n) => { const p = String(n || "").replace(/\s*\(P\)|\*\*/g, "").trim().split(/\s+/), pre = p.length > 2 && /^#?\d+$/.test(p[0]) ? p.shift() + " " : ""; return pre + (p.length > 1 ? p[0][0] + ". " + p.slice(1).join(" ") : p[0] || ""); };   // "11 Van Tiffin" -> "11 V. Tiffin"
  function tagFrame(ts) {
    requestAnimationFrame(tagFrame);
    if (ts - TAGS.last < 33) return; TAGS.last = ts;   // ~30 fps is plenty for name tags
    const D = trainer(), V = window.smallballView, st = document.getElementById("stage"), ov = document.getElementById("overlay");
    const show = D && V && V.project && st && tagsOn();
    if (!show) { if (TAGS.box) TAGS.box.style.display = "none"; return; }
    if (!TAGS.box || !TAGS.box.isConnected) {
      TAGS.box = document.createElement("div"); TAGS.box.id = "sbx-ntags";
      TAGS.box.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:50";
      document.body.appendChild(TAGS.box);
      const css = document.createElement("style");
      css.textContent = "#sbx-ntags i{position:fixed;transform:translate(-50%,-100%);font:700 11px/1 system-ui,-apple-system,Segoe UI,sans-serif;font-style:normal;color:#fff;background:rgba(15,26,58,.72);padding:3px 6px;border-radius:4px;white-space:nowrap;text-shadow:0 1px 1px rgba(0,0,0,.6)}#sbx-ntags i.sat{opacity:.55}#sbx-ntags i.bn{font-size:10px;padding:2px 5px;background:rgba(15,26,58,.6)}#sbx-ntags i.ro{font-size:9px;padding:2px 4px;opacity:.85}#sbx-ntags i.fo{background:#facc15;color:#1b1300;text-shadow:none}";
      document.head.appendChild(css);
    }
    TAGS.box.style.display = "";
    const r = st.getBoundingClientRect(), OW = (ov && ov.width) || 1160, OH = (ov && ov.height) || 730, seen = new Set();
    for (const m of D.field.men || []) {
      if (m.gone || !isFinite(m.x)) continue;
      // Slip, Dec 23 ("Seeing double names … the ones in yellow are blocking the players"): the tag sits where SmallBall puts
      // its own name (38 px × the S/M/L/XL player size over his feet, so it clears his head at every size), and while
      // SmallBall shows its own name for a man (picked, dragged, under the mouse) the kit's tag steps aside: one name each.
      let q; try { const hv = D.host && D.host.view, ss = D.host && typeof D.host.spriteScale === "function" ? +D.host.spriteScale() || 1 : 1;
        if (hv && typeof hv.ground === "function") { const g = hv.ground(m.x, m.y); q = g && { x: g.x, y: g.y - 38 * ss + 4 }; } else q = V.project(m.x, m.y, 6.5); } catch (_) { continue; }
      if (!q || !isFinite(q.x)) continue;
      const x = r.left + q.x / OW * r.width, y = r.top + q.y / OH * r.height - 6;
      if (x < r.left - 20 || x > r.right + 20 || y < r.top - 20 || y > r.bottom + 20) continue;
      let el = TAGS.els.get(m.pid);
      if (!el) { el = document.createElement("i"); TAGS.els.set(m.pid, el); }
      if (!el.isConnected) TAGS.box.appendChild(el);
      // 🔢 numbered rest spots: a resting man's tag is small and reads his spot number + last name ("3 Marsh"), so the rest area stays readable
      const ro = m.spot === "REST" && stRoOn() ? stRoIdx(D, m) : -1, ln = ro >= 0 && ro < stRo().length ? String(m.name || "").trim().split(/\s+/).pop() : "";
      const rw = !ln && m.spot === "REST" && stRoW();   // 🛋 spread out: resting tags hide too (shown when picked), no numbers
      const txt = (pinSet().has(String(m.pid)) ? "📌 " : "") + (ln ? ro + 1 + " " + ln : short(m.name)); if (el.textContent !== txt) el.textContent = txt;
      el.className = (m.sat ? "sat" : "") + (m.spot === "BENCH" ? " bn" : "") + (ln || rw ? " ro" : "") + (D.field.focus === m ? " fo" : "");
      el.style.left = x + "px"; el.style.top = y + "px"; seen.add(m.pid);
      // Slip's phone (Dec 21): resting men's tags piled on top of each other; the spot numbers on the grass already say who's
      // who (roster order), so a resting man's tag only shows while he's the picked man.
      const sbName = D.nameAlpha && typeof D.nameAlpha.get === "function" && (D.nameAlpha.get(m.pid) || 0) > 0.05;
      const hideRo = sbName || ((!!ln || rw) && D.field.focus !== m); if (el.style.display !== (hideRo ? "none" : "")) el.style.display = hideRo ? "none" : "";
    }
    for (const [pid, el] of TAGS.els) if (!seen.has(pid)) el.remove();
  }
  requestAnimationFrame(tagFrame);
  // 📌 Pins: a pinned man stays put when you drop a magnet (SmallBall's double-tap pulls everyone to one point).
  // A magnet moves most of the field at once with nobody being dragged; when the kit sees that, it sets each pinned man
  // back where he was, with the same pick-up-and-set-down as your own hands. Anything else that moves a pinned man
  // (you dragging him or someone onto him, the kit's buttons, SmallBall rotating batters) is left alone.
  // The pins are the kit's list in sessionStorage "sbx-at-pins" (player ids); they last for this tab.
  const PIN = { raw: null, set: new Set(), rec: new Map(), hist: [], win: { held: false, kit: false }, act: 0, pend: 0, tries: [] };
  const pinSet = () => { let r = ""; try { r = sessionStorage.getItem("sbx-at-pins") || ""; } catch (_) {} if (r !== PIN.raw) { PIN.raw = r; try { PIN.set = new Set((JSON.parse(r || "[]") || []).map(String)); } catch (_) { PIN.set = new Set(); } } return PIN.set; };
  const pinKit = () => { PIN.win.kit = true; PIN.act = Date.now(); };
  function pinBack(D, man, r) {
    BR.skip = Date.now() + 100;
    const f = D.field, before = new Map(f.men.map((a) => [a.pid, a.spot]));
    let xy = null;
    if (r.spot && !/^(REST|BENCH)$/.test(r.spot)) { try { xy = f.spotXY({ spot: r.spot, benchAt: -1 }); } catch (_) { xy = null; } }
    if (!xy || !isFinite(xy.x)) xy = { x: r.x, y: r.y };
    try { f.hold(man); f.drop(man, xy.x, xy.y); try { D.benchSwap(before); } catch (_) {} D.dirty = true; } catch (_) {}
  }
  // 🧲 Pins vs the magnet (Slip, Dec 19: "the pin doesn't keep folks on rest area pinned from magnet anymore"):
  // SmallBall's magnet now pulls the rest area too (magnetTakesRest), and a quick magnet puts resting men it pulled on a
  // free field spot, before the put-back below could see a bunch. SmallBall's setMagnet() skips the man you're carrying
  // and men who are "gone", so while a magnet starts, pinned men count as gone for that instant and are never pulled.
  const MAG = { f: null, on: false };
  function magHook(f) {
    if (!f || MAG.f === f || typeof f.setMagnet !== "function") return;
    const orig = f.setMagnet; MAG.f = f; MAG.on = true;
    f.setMagnet = function () {
      if (!this.magnet) { try { blkMagnetNote(); } catch (_) {} }
      const pins = pinSet(), skip = pins.size ? (this.men || []).filter((m) => !m.gone && pins.has(String(m.pid))) : [];
      skip.forEach((m) => { m.gone = true; });
      try { return orig.apply(this, arguments); } finally { skip.forEach((m) => { m.gone = false; }); }
    };
  }
  setInterval(() => { const D = trainer(); if (D && D.field) magHook(D.field); else { MAG.f = null; MAG.on = false; } }, 250);
  setInterval(() => {
    const D = trainer(); if (!D || !D.field) { PIN.rec.clear(); PIN.hist = []; return; }
    const f = D.field, now = Date.now(), pins = pinSet(), men = (f.men || []).filter((m) => !m.gone && isFinite(m.x));
    if (f.held || D.drag) { PIN.act = now; if (f.held) PIN.win.held = true; }
    for (const k of [...PIN.rec.keys()]) if (!pins.has(k)) PIN.rec.delete(k);
    const snap = new Map(men.map((m) => [String(m.pid), { spot: m.spot, x: m.x, y: m.y }]));
    PIN.hist.push({ t: now, snap }); while (PIN.hist.length > 6) PIN.hist.shift();
    if (!pins.size || MAG.on) return;   // the magnet hook keeps pinned men out of it; nothing to put back
    // Mass move with nobody held: most men changed spot or moved since ~0.4 s ago = a magnet
    const old = PIN.hist[0];
    if (!PIN.pend && old && now - old.t >= 300 && !PIN.win.held && !PIN.win.kit && men.length >= 4) {
      let moved = 0; for (const [k, a] of snap) { const b = old.snap.get(k); if (b && (a.spot !== b.spot || Math.hypot(a.x - b.x, a.y - b.y) > 20)) moved++; }
      if (moved >= Math.max(3, Math.ceil(men.length * 0.5))) { PIN.pend = now; PIN.moved = [...snap.keys()].filter((k) => { const a = snap.get(k), b = old.snap.get(k); return b && (a.spot !== b.spot || Math.hypot(a.x - b.x, a.y - b.y) > 20); }); }
    }
    if (PIN.pend) {
      if (now - PIN.pend < 650) return;   // let the pull finish
      PIN.pend = 0; PIN.tries = PIN.tries.filter((t) => now - t < 10000);
      // A magnet leaves everyone it pulled bunched up where you tapped (fielders chasing a ball don't bunch up)
      const pts = (PIN.moved || []).filter((k) => !pins.has(k)).map((k) => snap.get(k)).filter(Boolean);
      const cx = pts.reduce((a, q) => a + q.x, 0) / (pts.length || 1), cy = pts.reduce((a, q) => a + q.y, 0) / (pts.length || 1);
      const bunched = pts.length >= 2 && pts.filter((q) => Math.hypot(q.x - cx, q.y - cy) <= 45).length >= pts.length * 0.6;
      if (bunched && PIN.tries.length < 3) { PIN.tries.push(now); pinKit();
        for (const m of men) { const r = PIN.rec.get(String(m.pid)); if (r && (m.spot !== r.spot || Math.hypot(m.x - r.x, m.y - r.y) > 20)) pinBack(D, m, r); } }
      return;
    }
    // Calm: where each pinned man stands now is where he belongs (after your drags, the kit's moves, batter rotation)
    if (now - PIN.act > 500) {
      if (PIN.win.held || PIN.win.kit) PIN.hist = [{ t: now, snap }];   // start fresh after your moves and the kit's
      PIN.win = { held: false, kit: false };
      for (const m of men) { const k = String(m.pid); if (!pins.has(k)) continue; const r = PIN.rec.get(k);
        if (!r || r.spot !== m.spot) PIN.rec.set(k, { spot: m.spot, x: m.x, y: m.y }); }
    }
  }, 100);
  // 🚫 Don't Chase Balls: a switch beside SmallBall's A-Bat and Field Balls buttons. With it on, nobody runs after a
  // batted ball: whoever SmallBall sends after it is called back to his spot, and the ball goes straight back to the
  // pitcher, the same way SmallBall hands back a dead ball. The men skip the Running and Glove reps (and the fitness)
  // that chasing costs. Only batting-practice balls: your Field Balls, fungoes, throws and catch play are left alone.
  // You turn it on yourself; it's saved in localStorage "sbx-nochase" ("1" = on). The ⚙ switch "nochase" can hide it.
  const NC = { key: "sbx-nochase" };
  const ncShown = () => { try { return localStorage.getItem("sbx-nochase-btn") !== "0"; } catch (_) { return true; } };
  const ncOn = () => { try { return ncShown() && localStorage.getItem(NC.key) === "1"; } catch (_) { return false; } };
  function ncCallOff(f, b) {
    const c = b.chaser; if (!c) return;
    b.chaser = null;
    if (c.doing && c.doing.kind === "move" && c.doing.then === "field") { try { f.goHome(c, false, "Don't Chase Balls is on"); } catch (_) {} }
  }
  function ncToMound(f, b) {
    ncCallOff(f, b);
    let p = null; try { p = f.at("P"); } catch (_) {}
    const ok = p && p !== f.held && !p.sat && !p.gone && f.work(p) && p.doing && p.doing.kind !== "magnet" && f.balls.filter((x) => x.holder === p).length < 2;
    if (ok) { b.loose = null; b.looseAt = undefined; b.holder = p; b.at = { x: p.x, y: p.y, z: 4 }; return true; }
    try { return !!f.teleport(b); } catch (_) { return false; }   // no pitcher free: SmallBall's own dead-ball hand-off
  }
  function ncHook(f) {
    const P = f && Object.getPrototypeOf(f);
    if (!P || P.__sbxNoChase || typeof P.stepBall !== "function" || typeof P.hitBall !== "function") return;
    P.__sbxNoChase = true;
    const step = P.stepBall, hit = P.hitBall;
    P.hitBall = function (b, ...more) {
      const was = new Map((this.men || []).map((m) => [m, m.doing]));
      const r = hit.call(this, b, ...more);
      if (b && b.kind === "bp" && ncOn()) {
        try {
          ncCallOff(this, b);
          // a homer sends an outfielder to the track without tying him to the ball, so call back anyone the hit sent running
          for (const m of this.men || []) if (m.doing !== was.get(m) && m.doing && m.doing.kind === "move" && m.doing.then === "field") this.goHome(m, false, "Don't Chase Balls is on");
        } catch (_) {}
      }
      return r;
    };
    P.stepBall = function (b, ...more) {
      if (b && b.kind === "bp" && !b.lent && !b.coach && !b.extra && !b.holder && ncOn()) {
        try {
          if (b.flight && !b.flight.catcher && b.chaser) ncCallOff(this, b);
          if (b.loose && !b.flight) { ncToMound(this, b); return; }   // nobody goes after it, either way
        } catch (_) {}
      }
      return step.call(this, b, ...more);
    };
  }
  function ncButton() {
    const fb = document.getElementById("pr-fb"), have = document.getElementById("sbx-nochase");
    if (!ncShown()) { if (have) have.remove(); return; }
    if (!fb || !fb.parentElement) return;
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-nochase"; b.type = "button"; b.textContent = "🚫 Don't Chase Balls";
      b.addEventListener("click", () => { try { localStorage.setItem(NC.key, ncOn() ? "0" : "1"); } catch (_) {} ncButton(); });
    }
    kitPlace(b);
    const v = String(ncOn());
    if (b.getAttribute("aria-pressed") !== v) {
      b.setAttribute("aria-pressed", v);
      b.title = v === "true" ? "Don't Chase Balls is ON: nobody runs after a batted ball; it goes straight back to the pitcher (no Running or Glove reps from chasing). Click to let them chase again."
        : "Don't Chase Balls is off: the nearest man runs after each batted ball (Running and Glove reps). Click to keep everyone at his spot and send the ball back to the pitcher.";
    }
  }
  setInterval(() => { try { const D = trainer(); if (D) ncHook(D.field); ncButton(); } catch (_) {} }, 500);
  // 😴 Three fixes for men walking back out on their own (all SmallBall's own rules, traced Dec 1):
  // 1) 📌 A pinned man who is resting stays resting: the kit marks him "sat out", the same as you dragging him to the
  //    rest area, so nothing SmallBall does brings him back out. You send him out yourself.
  // 2) Keep tired men resting (⚙ "keeprest", on to start): SmallBall ends its "OUT OF TP" team rest as soon as ANY man
  //    is back to 5 TP, and then sends everybody it rested back to his post, even men still at 0 TP. Now the men still
  //    under 5 TP stay in the rest area (sat out) and only the men with TP go back out.
  // 3) 🪑 Replaced Man Rests (a switch beside Don't Chase Balls, off to start): when you put a man on a spot (your drag
  //    or the kit's Send to), the man he replaces goes to the rest area instead of running to the spot your man left
  //    (that SmallBall swap is why sending your catcher to the mound turned the pitcher into the catcher).
  const BR = { key: "sbx-bumprest", skip: 0 };
  const brShown = () => { try { return localStorage.getItem("sbx-bumprest-btn") !== "0"; } catch (_) { return true; } };
  const brOn = () => { try { return brShown() && localStorage.getItem(BR.key) === "1"; } catch (_) { return false; } };
  const krOn = () => { try { return localStorage.getItem("sbx-keeprest") !== "0"; } catch (_) { return true; } };
  const isResting = (m) => !!(m && m.doing && (m.doing.kind === "rest" || (m.doing.kind === "move" && m.doing.then === "rest")));
  function hasTP(m) {
    const L = window.smallballPractice && window.smallballPractice.link;
    try { if (L && typeof L.fitLeft === "function" && L.cards && L.cards.has(m.pid)) return L.fitLeft(m.pid) >= 5; } catch (_) {}
    return true;   // can't tell: let SmallBall decide
  }
  function satOut(f, m) { m.sat = true; try { f.workUntil.delete(m); } catch (_) {} }
  function brRest(f, spots, mover) {
    if (!brOn() || Date.now() < BR.skip || !mover || mover.sat || mover.spot === "BENCH") return 0;
    let n = 0;
    for (const m of f.men || []) {
      if (m === mover || m.gone || m.sat || m === f.held || m.spot === "BENCH" || m.spot === "DECK") continue;
      const was = spots.get(m); if (was === undefined || was === m.spot) continue;
      if (m.why !== "swapped out by a drop" && m.why !== "swapped by a drop" && m.why !== "done hitting") continue;
      if (m.spot === "REST") continue;
      try { if (typeof f.toRestArea === "function") f.toRestArea(m, null, "replaced, so the kit sent him to rest"); else f.sitOut(m); n++; } catch (_) {}
    }
    return n;
  }
  function restHook(f) {
    const P = f && Object.getPrototypeOf(f);
    if (!P || P.__sbxRest || typeof P.drop !== "function") return;   // v0.8.14 has no setResting
    P.__sbxRest = true;
    const drop = P.drop, setRest = P.setResting;
    P.drop = function (man, ...more) {
      const spots = new Map((this.men || []).map((m) => [m, m.spot]));
      const r = drop.call(this, man, ...more);
      try { brRest(this, spots, man); } catch (_) {}
      return r;
    };
    if (typeof setRest === "function") P.setResting = function (on, ...more) {
      if (!on && this.resting && krOn()) {
        try { for (const m of this.men || []) if (!m.sat && !m.gone && m.spot !== "BENCH" && !(m.spot === "P" && typeof kpOn === "function" && kpOn()) && !(typeof kaKeeps === "function" && kaKeeps(m)) && isResting(m) && !hasTP(m)) satOut(this, m); } catch (_) {}
      }
      return setRest.call(this, on, ...more);
    };
  }
  function brButton() {
    const have = document.getElementById("sbx-bumprest");
    if (!brShown()) { if (have) have.remove(); return; }
    const after = document.getElementById("sbx-nochase") || document.getElementById("pr-fb");
    if (!after || !after.parentElement) return;
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-bumprest"; b.type = "button"; b.textContent = "🪑 Replaced Man Rests";
      b.addEventListener("click", () => { try { localStorage.setItem(BR.key, brOn() ? "0" : "1"); } catch (_) {} brButton(); });
    }
    kitPlace(b);
    const v = String(brOn());
    if (b.getAttribute("aria-pressed") !== v) {
      b.setAttribute("aria-pressed", v);
      b.title = v === "true" ? "Replaced Man Rests is ON: when you put a man on a spot, the man he replaces goes to the rest area. Click to go back to SmallBall's swap."
        : "Replaced Man Rests is off: SmallBall swaps, so the man you replace runs to the spot your man left (send your catcher to the mound and the pitcher becomes the catcher). Click to send the replaced man to the rest area instead.";
    }
  }
  setInterval(() => {
    try {
      const D = trainer(); if (D) restHook(D.field); brButton();
      if (D && D.field && typeof D.field.sitOut === "function") { const pins = pinSet(); if (pins.size) for (const m of D.field.men || []) if (!m.sat && !m.gone && m !== D.field.held && m.spot !== "BENCH" && pins.has(String(m.pid)) && isResting(m)) satOut(D.field, m); }
    } catch (_) {}
  }, 300);
  // ⏱️ Train in Background (a switch beside the other trainer buttons, off to start): browsers freeze the trainer when
  // its tab is hidden or the window is minimized, because SmallBall's clock runs on the screen's frame timer, and on
  // return SmallBall counts only a split second of the time you were gone. With this on, while the tab is hidden the
  // kit moves SmallBall's own trainer forward by the real time that passed, in its own 16 ms steps, so the drill you
  // set up keeps going at the normal pace until TP runs out (SmallBall's own OUT OF TP rest still kicks in). It never
  // starts a drill, moves a man, switches drills or finishes training: it only keeps the clock running, silently.
  // A small worker timer drives it (browsers slow page timers in hidden tabs much more), with a 1 s page timer as backup.
  // Chrome's Memory Saver can still unload a hidden tab: Settings → Performance → "Always keep these sites active".
  const BG = { key: "sbx-bgtrain", w: null, last: 0, acc: 0, ran: 0, since: 0, hidAt: 0, hidRan: 0, owed: 0 };
  // 📱 Phones and iPads (and a computer tab the browser froze) stop the page completely while you're away: no timers,
  // no workers. So the time away is worked out when you come back (wall clock from the moment the tab was hidden, minus
  // what already ran while hidden) and played back then, under the same rep limit, alongside SmallBall's own clock.
  const BG_OWE_MAX = 60 * 60000;   // at most an hour is made up
  document.addEventListener("visibilitychange", () => {
    try {
      if (document.visibilityState === "hidden") { BG.hidAt = Date.now(); BG.hidRan = 0; return; }
      if (!BG.hidAt) return;
      const away = Date.now() - BG.hidAt; BG.hidAt = 0;
      if (bgOn() && away > 3000) BG.owed = Math.min(BG_OWE_MAX, BG.owed + Math.max(0, away - BG.hidRan));
    } catch (_) {}
  }, true);
  const BG_STEP = 16, BG_MAX = 60000;   // SmallBall's own step; at most a minute of catch-up per tick
  const bgShown = () => { try { return localStorage.getItem("sbx-bgtrain-btn") !== "0"; } catch (_) { return true; } };
  const bgOn = () => { try { return bgShown() && localStorage.getItem(BG.key) === "1"; } catch (_) { return false; } };
  // 🚦 Rep limit: SmallBall's server meters training (config drill_reps_per_sec 6, drill_burst_seconds 30). The catch-up
  // below counts the reps the trainer queues (link.queue, rest excluded) and stops for this tick once the last second or
  // the last 30 s is near that limit; the rest of the time waits for the next tick. SmallBall's own pace is never held back.
  // One rep counter for the whole trainer (cleanup round 2): this uses the 🚦 Rep governor further down (GOV, govHook,
  // govReps) instead of wrapping link.queue a second time. Until that part has loaded, catch-up waits (Infinity).
  function bgGovHook(D) { try { govHook(D); } catch (_) {} }
  function bgReps(ms) { try { return govReps(ms); } catch (_) { return Infinity; } }
  const bgGovOk = () => bgReps(1000) < 8 && bgReps(30000) < 170;
  setInterval(() => { try { const D = window.smallballPractice; if (D && D.link) bgGovHook(D); } catch (_) {} }, 1000);
  // 🥧 TP pies under every man in the Standard trainer too (Slip, Dec 20: "maybe ST too"; same switch as DT, sbx-dt-pies).
  // ST already draws SmallBall's own TP ring under the man you picked and the man you drag (practice rings(), drawn on the
  // grass before any man, so it never covers a player). The kit asks for that same ring under every man on the field.
  function stRingsHook(P) {
    if (P.__sbxRings || typeof P.rings !== "function") return; P.__sbxRings = true; const rg = P.rings;
    P.rings = function (...a) { const out = rg.apply(this, a); try {
      if (!this.active || !this.link || !this.field || !dtPiesOn() || !Array.isArray(out) || !out.length && !(this.field.men || []).length) return out;
      const L = this.link, fm = (L.config && L.config.fit_max) || 100, spin = out[0] ? out[0].spin : (this.field.clock || 0) / 2400 * Math.PI * 2;
      for (const m of this.field.men || []) { if (!m || m.pid == null || m.indoors || !isFinite(m.x) || !isFinite(m.y) || out.some((r) => r.x === m.x && r.y === m.y)) continue;
        out.push({ x: m.x, y: m.y, frac: Math.max(0, Math.min(1, (+L.fitLeft(m.pid) || 0) / fm)), spin }); }
    } catch (_) {} return out; };
  }
  setInterval(() => { try { const D = window.smallballPractice; if (D) stRingsHook(D); } catch (_) {} }, 1000);
  // 👆 The picked man in the Standard trainer (Slip, Dec 21: "Selector arrow in st too"): the same thick pulsing gold ring as
  // the DT round his feet and a bobbing gold arrow over his head. Drawn on SmallBall's ground layer (drawPlaces0, before any
  // man), so neither ever covers a player. Same switch as the pies (sbx-dt-pies).
  function stPickHook(P) {
    if (!P || P.__sbxPick || typeof P.drawPlaces0 !== "function") return; P.__sbxPick = true; const dp = P.drawPlaces0;
    P.drawPlaces0 = function (g, ...a) { const out = dp.call(this, g, ...a); try {
      const m = this.field && this.field.focus;
      if (!m || m.gone || m.indoors || !this.active || !this.host || !this.host.view || !dtPiesOn() || !isFinite(m.x) || !isFinite(m.y)) return out;
      const v = this.host.view, k = +(this.host.spriteScale && this.host.spriteScale()) || 1, ph = (Math.sin(performance.now() / 180) + 1) / 2, c = v.ground(m.x, m.y);
      const rx = (15 + 2 * ph) * k, ry = rx * 0.5;
      g.save(); g.shadowColor = "rgba(255,215,60,.95)"; g.shadowBlur = (10 + 8 * ph) * k; g.strokeStyle = "#ffd23a"; g.lineWidth = (3.2 + 1.4 * ph) * k;
      g.beginPath(); g.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2); g.stroke(); g.shadowBlur = 0; g.strokeStyle = "#fff"; g.lineWidth = 1.1 * k; g.beginPath(); g.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2); g.stroke();
      const top = v.project ? v.project(m.x, m.y, 9) : { x: c.x, y: c.y - 40 * k }, y = top.y - (46 + 6 * ph) * k;   // above his name tags
      g.translate(top.x, y); g.scale(1.3 * k, 1.3 * k); g.fillStyle = "#ffd23a"; g.strokeStyle = "rgba(60,30,0,.85)"; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(-8, -9); g.lineTo(8, -9); g.lineTo(0, 2); g.closePath(); g.fill(); g.stroke(); g.restore();
    } catch (_) {} return out; };
  }
  setInterval(() => { try { const D = window.smallballPractice; if (D) stPickHook(D); } catch (_) {} }, 1000);
  // 🔢 Numbered rest spots in the Standard trainer (Slip, Dec 21: "with the men spread out resting can we have number resting
  // zones for roster order … 1-12, #1 always goes to #1"; 🧪 Lab on phones for now, the kit sets <html data-sbx-strest="1">).
  // SmallBall packs resting men 19 ft apart past first base (restSlot), so they pile up. The kit gives roster man #1 spot 1,
  // #2 spot 2… (12 spots in 3 rows of 4, 18–35 ft apart, inside SmallBall's own rest area), and writes the numbers on the grass (on
  // SmallBall's own labels layer, which already cuts out every man, so a number never covers a player).
  const ST_RO_R = [[100, 55], [130, 55], [160, 55], [190, 55], [100, 90], [130, 90], [160, 90], [190, 90], [137, 125], [155, 125], [173, 125], [190, 125]];   // x ≤ 190 and y ≥ 55: the phone field crops the far right, SmallBall's size buttons sit bottom right
  // ⬅ Left side (Slip, Dec 21: "Any way to rest players in st on left side of screen"): the same 12 spots in foul ground past
  // 3B, 4 rows of 3 from just past SmallBall's bench seats out along the line (the back rows reach a little into the left-field corner). SmallBall rests a man by his REST spot, not by
  // where he stands, so resting there counts the same. Picked with html data-sbx-strest="L" (the kit's switch).
  const ST_RO_L = [[-100, 100], [-130, 100], [-160, 100], [-100, 132], [-130, 132], [-160, 132], [-100, 164], [-130, 164], [-160, 164], [-100, 196], [-130, 196], [-160, 196]];
  const ST_RO_S = ST_RO_L.slice(0, 6).concat(ST_RO_R.slice(0, 6));   // ↔ split: roster #1–6 on the left (3B side), #7–12 on the right
  const stRo = () => { const v = document.documentElement.dataset.sbxStrest; return v === "S" ? ST_RO_S : v === "L" ? ST_RO_L : ST_RO_R; };
  // 🛋 Spread out (Slip, Dec 21 5 AM MT: "Return to regular resting area setup but spread out. Use the three bench circles on left
  // side if needed. No numbers"): SmallBall's own rest area by 1B, but spots ~30 ft apart instead of SmallBall's 19, first free spot
  // first (not roster order), no numbers. Overflow goes to the three bench circles past 3B while no bench man sits there.
  // html data-sbx-strest="W" (the kit's switch).
  const ST_RW = [[115, 60], [145, 60], [175, 60], [130, 90], [160, 90], [190, 90], [135, 120], [162, 120], [190, 120], [168, 148]];
  const ST_RW_BENCH = [[-110, 70], [-136, 80], [-162, 70]];   // SmallBall's bench seats 0–2 (ta(0..2)); measured on the stand-in trainer
  const stRoW = () => document.documentElement.dataset.sbxStrest === "W";
  function stRwSpot(P, m) {
    const F = P.field, men = (F && F.men) || [], near = (a, x, y) => a && Math.hypot(a.x - x, a.y - y) < 6;
    const taken = (x, y) => men.some((o) => o !== m && !o.gone && ((o.spot === "REST" && near(o.restAt, x, y)) || (o.spot === "BENCH" && near(o, x, y)) || (o.spot === "BENCH" && Math.hypot(o.x - x, o.y - y) < 14)));
    const all = ST_RW.concat(ST_RW_BENCH);
    if (m.spot === "REST" && m.restAt) for (const [x, y] of all) if (near(m.restAt, x, y) && !taken(x, y)) return { x, y };   // keeps his spot
    for (const [x, y] of all) if (!taken(x, y)) return { x, y };
    return null;
  }
  const stRoOn = () => { const v = document.documentElement.dataset.sbxStrest; return v === "1" || v === "L" || v === "S"; };
  function stRoIdx(P, m) { const R = (P.link && P.link.team && P.link.team.roster) || []; return m ? R.findIndex((x) => x && x.player_id === m.pid) : -1; }
  function stRoSpot(P, m) { const i = stRoIdx(P, m); return i >= 0 && i < stRo().length ? { x: stRo()[i][0], y: stRo()[i][1] } : null; }
  function stRestHook(P) {
    const F = P.field;
    if (F && !F.__sbxRo && typeof F.restSlot === "function" && typeof F.toRestArea === "function") { F.__sbxRo = true;
      const rs = F.restSlot, tr = F.toRestArea;
      F.restSlot = function (m, ...a) { try { if (stRoOn()) { const s = stRoSpot(P, m); if (s) return s; } else if (stRoW()) { const s = stRwSpot(P, m); if (s) return s; } } catch (_) {} return rs.call(this, m, ...a); };
      F.toRestArea = function (m, e, ...a) { try { if (stRoOn()) { const s = stRoSpot(P, m); if (s) e = s; } else if (stRoW() && !e) { const s = stRwSpot(P, m); if (s) e = s; } } catch (_) {} return tr.call(this, m, e, ...a); }; }
    if (!P.__sbxRoNums && typeof P.drawPlaces0 === "function") { P.__sbxRoNums = true; const dp = P.drawPlaces0;
      P.drawPlaces0 = function (g, ...a) { const out = dp.call(this, g, ...a); try {
        if (stRoOn() && this.active && this.link && this.host && this.host.view) { const v = this.host.view, n = Math.min(stRo().length, ((this.link.team && this.link.team.roster) || []).length), k = +(this.host.spriteScale && this.host.spriteScale()) || 1;
          g.save(); g.font = "800 " + Math.round(12 * k) + "px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 3; g.strokeStyle = "rgba(0,0,0,.6)"; g.fillStyle = "rgba(255,255,255,.9)";
          for (let i = 0; i < n; i++) { const q = v.ground(stRo()[i][0], stRo()[i][1] - 9); g.strokeText(String(i + 1), q.x, q.y); g.fillText(String(i + 1), q.x, q.y); }
          g.restore(); } } catch (_) {} return out; }; }
  }
  setInterval(() => { try { const D = window.smallballPractice; if (!D || !D.field) return; stRestHook(D); const W = stRoW() && D.active, on = (stRoOn() || W) && D.active;
    for (const m of D.field.men || []) { if (!m || m.gone || m === D.field.held) continue;
      if (!on || m.spot !== "REST") { if (m.restNext === Infinity) m.restNext = D.field.clock || 0; continue; }   // switched off: SmallBall's own mingling again
      const s = W ? stRwSpot(D, m) : stRoSpot(D, m); if (!s) continue;
      // a man already resting somewhere else in the rest area walks to his own numbered spot
      if (!m.restAt || Math.hypot(m.restAt.x - s.x, m.restAt.y - s.y) > 3) { D.field.toRestArea(m, s, m.why || "resting"); continue; }
      // and stands still on it (SmallBall's resting men drift toward each other: restAlive waits for restNext)
      if (m.doing && m.doing.kind === "rest") { if (m.restNext !== Infinity) m.restNext = Infinity; if (Math.hypot(m.x - s.x, m.y - s.y) > 6) D.field.toRestArea(m, s, m.why || "resting"); }
    }
  } catch (_) {} }, 1000);
  // DT rails (Slip, Dec 4): the bridge publishes every man in the Deluxe Trainer (live card, TP, where he is, his gains
  // since DT opened) on <html data-sbx-dt-men>, and takes 'sbx-dt-cmd' events from the Club Kit: pick a man (DT's own
  // active player) or send him to a station, the track or rest, the same way dragging him there does.
  const DT_ST = { power: [650, 675], skill: [815, 282], contY: [775, 612], pen: [125, 512], lane: [686, 222], gun: [878, 440] }, DT_CAP = { gun: 4, circle: 4 };
  function dtWhere(m) {
    if (m.slot && m.slot.st) return [m.slot.st.id, m.slot.st.name];
    if (m.mode === "run" || m.toTrack) return ["track", "Track"];
    if (m.mode === "rest") return ["rest", "Rest"];
    if (m.post) return ["dia", "Diamond"];
    // 🧝 DarkElf (Dec 19): a man strolling inside the rest area (or walking to his rest spot) reads Rest, not Walking, so
    // the Skill board's Where column doesn't flicker
    if (m.mode === "walk" && (m.__sbxRs != null || [[48, 205], [200, 305]].some(([x, y]) => Math.hypot(m.x - x, m.y - y) < 110))) return ["rest", "Rest"];
    if (m.mode === "walk") return ["walk", "Walking"];
    return ["idle", "Waiting"];
  }
  // 🧝 DarkElf Mode: a live re-read of each man's real skills (read-only GET /players/{id}, the same read DT makes after
  // every rep; the kit never hands it to DT). DT only refreshes a man when his rep lands, so a resting man's numbers go
  // stale while his skills keep leaking. Picked man every 10 s, the rest every 60 s. Also keeps each man's session best.
  const DTL = { team: 0, live: {}, dc: {}, hi: {}, at: {}, busy: false, last: 0 };
  const dtElf = () => lsv("sbx-dt-darkelf", "") === "1";
  const dtLiveOn = () => lsv("sbx-dt-live", "1") !== "0";   // 🔢 decimals + live re-reads: on for everyone (Slip, Dec 19)
  function dtlReset(team) { DTL.team = team; DTL.live = {}; DTL.dc = {}; DTL.hi = {}; DTL.at = {}; }
  function dtLiveTick() { try {
    const t = dtNow();
    // count reps per man and skill from DT's own receipts (its link to SmallBall emits one per applied rep batch)
    const LK = t && ((t.host && t.host.link) || t.link || (t.srv && t.srv.link));
    if (LK && typeof LK.on === "function" && !LK.__sbxEst) { LK.__sbxEst = 1; LK.on("receipt", (r) => { try { if (r && r.status === "applied" && dtLiveOn()) estReps(r.player_id, r.skill_key, +r.reps_applied || 0); } catch (_) {} }); } if (!t || !dtLiveOn() || document.hidden || DTL.busy) return;
    if (DTL.team !== t.teamId) dtlReset(t.teamId);
    const now = Date.now(); if (now - DTL.last < 2500) return;
    const act = t.men && t.men[t.active]; let pick = null;
    for (const m of t.men || []) { if (!m || m.pid == null) continue; const a = DTL.at[m.pid] || 0;
      if (now - a >= (m === act ? 10000 : 60000) && (!pick || a < (DTL.at[pick.pid] || 0))) pick = m; }
    if (!pick) return;
    const pid = pick.pid, team = t.teamId; DTL.busy = true; DTL.last = now; DTL.at[pid] = now;
    fetch(location.origin + "/players/" + encodeURIComponent(pid), { credentials: "same-origin", headers: { "x-account-id": "1" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((c) => { if (c && DTL.team === team && (c.player_id == null || String(c.player_id) === String(pid)) && DT_SK.every((k) => isFinite(+c[k]))) DTL.live[pid] = { s: DT_SK.map((k) => Math.floor(+c[k] * 10 + 1e-6) / 10), at: Date.now() }; })
      .catch(() => {}).finally(() => { DTL.busy = false; });
  } catch (_) { DTL.busy = false; } }
  setInterval(dtLiveTick, 1000);
  // 🔢 Estimated decimals (Slip, Dec 19: "fractions are displayed as best they can… not perfect but a representation").
  // SmallBall only sends whole numbers. The kit pins the fraction at each whole-number flip (a gain flip = just past N.0,
  // a leak flip = just under N+1) and moves it between flips by reps applied × his learn rate − hours × his leak rate.
  // Both rates are learned per man and skill from flip to flip and kept in localStorage (sbx-sk-est), so they sharpen
  // over days. A skill with no flip seen yet shows its whole number. Read-only: nothing is sent anywhere.
  const EST_KEY = "sbx-sk-est", EST = { d: null, dirty: false, saved: 0 };
  const estDb = () => { if (!EST.d) { try { EST.d = JSON.parse(localStorage.getItem(EST_KEY) || "{}") || {}; } catch (_) { EST.d = {}; } } return EST.d; };
  function estSave(force) { if (!EST.dirty || (!force && Date.now() - EST.saved < 10000)) return; EST.dirty = false; EST.saved = Date.now(); try { localStorage.setItem(EST_KEY, JSON.stringify(EST.d)); } catch (_) {} }
  setInterval(() => estSave(false), 5000); addEventListener("pagehide", () => estSave(true));
  // per man: { k: { w, f, at, r, a (anchored: 1 up / -1 down), ar (reps at anchor), lr (per rep), lh (per hour), fa (flip time), fr (reps since flip) } }
  function estRow(pid, k) { const D = estDb(), M = D[pid] || (D[pid] = {}); return M[k] || (M[k] = { w: null, f: 0, at: 0, r: 0, a: 0, lr: 0, lh: 0, fa: 0, fr: 0 }); }
  function estAvg(k, f) { const D = estDb(); let s = 0, n = 0; for (const pid in D) { const e = D[pid][k]; if (e && e[f] > 0) { s += e[f]; n++; } } return n ? s / n : 0; }
  function estReps(pid, k, n) { if (!DT_SK.includes(k) || !(n > 0)) return; const e = estRow(pid, k); e.r += n; e.fr += n; EST.dirty = true; }
  function estOne(pid, k, w, now) {
    const e = estRow(pid, k);
    if (e.w == null) { e.w = w; e.at = now; e.fr = 0; EST.dirty = true; return w; }
    if (w !== e.w) {
      const dw = w - e.w, hrs = Math.max(1 / 3600, (now - (e.fa || now)) / 36e5), lr = e.lr || estAvg(k, "lr"), lh = e.lh || estAvg(k, "lh");
      if (dw === 1 && e.a === 1 && e.fr > 0) { const v = (1 + hrs * lh) / e.fr; if (v > 0 && v < 1) e.lr = e.lr ? e.lr * 0.6 + v * 0.4 : v; }
      if (dw === -1 && e.a === -1 && e.fa) { const v = (1 + e.fr * lr) / hrs; if (v > 0 && v < 5) e.lh = e.lh ? e.lh * 0.6 + v * 0.4 : v; }
      e.a = dw > 0 ? 1 : -1; e.f = dw > 0 ? 0.02 : 0.98; e.w = w; e.at = now; e.fa = now; e.fr = 0; e.ar = e.r; EST.dirty = true;
    }
    if (!e.a) return w;
    const lr = e.lr || estAvg(k, "lr") || 0.1, lh = e.lh || estAvg(k, "lh") || 0.02;
    const f = e.f + (e.r - (e.ar || 0)) * lr - Math.max(0, now - e.at) / 36e5 * lh;
    return w + Math.max(0, Math.min(0.9, Math.floor(f * 10 + 1e-6) / 10));
  }
  function estAll(pid, s) {   // whole numbers in, best-estimate decimals out (a value SmallBall sends with decimals passes through)
    const now = Date.now(); return s.map((v, j) => (Number.isInteger(v) ? estOne(pid, DT_SK[j], v, now) : v));
  }
  try { window.__sbxEst = { db: estDb }; } catch (_) {}
  function dtLiveS(t, pid, c) {   // DT's card to one decimal (floored, like DT), or the live read when it is newer
    const dt = DT_SK.map((k) => Math.floor((+c[k] || 0) * 10 + 1e-6) / 10);
    if (!dtLiveOn() || c.player_id == null) return dt;
    if (DTL.team !== t.teamId) dtlReset(t.teamId);
    const sig = dt.join(","), d = DTL.dc[pid]; if (!d || d.sig !== sig) DTL.dc[pid] = { sig, at: Date.now() };
    const L = DTL.live[pid], s = L && L.at > DTL.dc[pid].at ? L.s : dt;
    const H = DTL.hi[pid] || (DTL.hi[pid] = s.slice()); s.forEach((v, j) => { if (v > H[j]) H[j] = v; });
    return s;
  }
  function dtLeak(pid, s) {   // skills now below this session's best (a whole point shown, e.g. 100 → 99.8)
    if (!dtElf()) return {}; const H = DTL.hi[pid]; if (!H) return {};
    const lk = []; s.forEach((v, j) => { if (Math.floor(v + 1e-6) < Math.floor(H[j] + 1e-6)) lk.push([j, v, H[j]]); });
    return { hi: H, lk };
  }
  let dtMenSig = "";
  // DT's men for the kit's lists, every half second, and right after each kit command (so a pick or a send shows at once).
  function dtMenPub() { try {
    const t = dtNow(), r = document.documentElement;
    if (!t) { if (r.dataset.sbxDtMen) delete r.dataset.sbxDtMen; dtMenSig = ""; return; }
    const fm = (t.srv.fitMax && t.srv.fitMax()) || 100, act = t.men[t.active];
    const men = (t.men || []).filter((m) => m && m.pid != null).map((m) => { const c = t.srv.card(m.pid) || {}, b = DTK.base && DTK.base[m.pid], s = dtLiveS(t, m.pid, c), w = dtWhere(m);
      return { pid: m.pid, name: m.name, s, g: b ? s.map((v, j) => Math.max(0, Math.round(v) - b.s[j])) : null, tp: Math.max(0, Math.round(+t.srv.fitLeft(m.pid) || 0)), mood: Math.round(+c.mood || 0), w: w[0], wl: w[1], act: m === act, sched: m.sched || null, au: !!m.auto, st: (DTK.st && DTK.st[m.pid]) || null, mx: MX.cur[m.pid] || null, ...dtLeak(m.pid, s) }; });
    const v = JSON.stringify({ team: t.teamId, fm, auto: !!t.auto, sp: DSP.lv, held: Date.now() - DSP.held < 4000, boards: t.boards || null, men });
    if (v !== dtMenSig) { dtMenSig = v; r.dataset.sbxDtMen = v; }
  } catch (_) {} }
  setInterval(dtMenPub, 500);
  document.addEventListener("sbx-dt-cmd", (e) => {
    let d; try { d = JSON.parse(e.detail); } catch (_) { return; }
    let out = { ok: false, msg: "The Deluxe Trainer isn't open." };
    if (d.op === "speed") { DSP.lv = Math.max(0, Math.min(SP_LV.length - 1, Math.floor(+d.lv || 0))); DSP.acc = 0; document.dispatchEvent(new CustomEvent("sbx-dt-reply", { detail: JSON.stringify({ id: d.id, ok: true, lv: DSP.lv }) })); return; }
    if (d.op === "clip") {   // 📋 open DT's own ClipBoard (the kit's ClipBoard "Switch to SmallBall's ClipBoard")
      try { const t = dtNow(), b = t && t.root && t.root.querySelector("#dt-clip"); if (t && typeof t.openClip === "function") t.openClip(); else if (b) b.click(); out = { ok: !!(t && (t.openClip || b)) }; } catch (err) { out = { ok: false, msg: String(err) }; }
      document.dispatchEvent(new CustomEvent("sbx-dt-reply", { detail: JSON.stringify(Object.assign({ id: d.id }, out)) })); return;
    }
    if (d.op === "auto") {   // ▶ press DT's own AutoTrain button (it starts DT's AutoTrain the usual way)
      try { const t = dtNow(), b = t && t.root && t.root.querySelector("#dt-auto"); if (t && typeof t.startAuto === "function") { if (d.on) t.startAuto(); else t.stopAuto(); } else if (b && !!t.auto !== !!d.on) b.click(); out = { ok: !!(t && (b || t.startAuto)), on: !!(t && t.auto) }; } catch (err) { out = { ok: false, msg: String(err) }; }
      document.dispatchEvent(new CustomEvent("sbx-dt-reply", { detail: JSON.stringify(Object.assign({ id: d.id }, out)) })); return;
    }
    try {
      const t = dtNow(), m = t && (t.men || []).find((x) => String(x.pid) === String(d.pid));
      if (!t) {} else if (!m) out.msg = "He isn't in the Deluxe Trainer.";
      else if (t.drag) out.msg = "Let go of whoever you're holding first.";
      else if (d.op === "active") { t.active = t.men.indexOf(m); t.rosNext = 0; out = { ok: true }; }
      else if (d.op === "auto1") {
        // 🤖 AutoTrain just him (Slip, Dec 5: "start individuals 1 by 1 auto training while we set lineup of others"). Same as
        // DT's own startAuto(), for one man: his TP in reps, split over his baseballs (DT's own rounding), then e.auto on.
        if (d.on) { const cf = t.srv.config || {}, per = Math.max(1e-6, (+cf.fit_per_rep || 1) * Math.max(0, cf.drill_rep_mult == null ? 1 : +cf.drill_rep_mult)), reps = Math.floor(Math.max(0, +t.srv.fitLeft(m.pid) || 0) / per), S = m.sched || {};
          const ids = ["power", "skill", "contY", "pen", "lane", "gun", "track"], e = ids.reduce((a, id) => a + (+S[id] || 0), 0);
          if (e <= 0) out.msg = "Add baseballs first"; else if (reps <= 0) out.msg = "He's out of TP.";
          else { const L = {}, it = ids.filter((id) => (+S[id] || 0) > 0).map((id) => ({ id, x: reps * S[id] / e })); let r = 0; for (const o of it) { L[o.id] = Math.floor(o.x); r += L[o.id]; }
            const a = [...it].sort((o, l) => (L[o.id] === 0 ? -1 : 0) - (L[l.id] === 0 ? -1 : 0) || l.x % 1 - o.x % 1); for (let o = 0; r < reps && a.length; o = (o + 1) % a.length) { L[a[o].id]++; r++; }
            m.left = L; m.auto = true; if (!t.auto) { t.auto = true; t.autoNext = 0; } try { t.syncAuto(); } catch (_) {} out = { ok: true }; } }
        else { m.auto = false; if (t.auto && !t.men.some((o) => o.auto)) { t.auto = false; try { t.syncAuto(); } catch (_) {} } out = { ok: true }; }
      }
      else if (d.op === "sched") {
        // ⚾ TP plan → DT's ClipBoard: his 10 baseballs across DT's stations (the same numbers DT's own dialog sets, saved
        // where DT keeps them: localStorage sb.dt.balls.<pid>). AutoTrain then splits his TP that way.
        const S = {}; let n = 0; for (const id of ["power", "skill", "contY", "pen", "lane", "gun", "track"]) { const v = Math.max(0, Math.min(10 - n, Math.floor(+((d.sched || {})[id]) || 0))); S[id] = v; n += v; }
        m.sched = S; try { localStorage.setItem("sb.dt.balls." + m.pid, JSON.stringify(S)); } catch (_) {} t.rosNext = 0; out = { ok: true, n };
      }
      else if (d.op === "send") {
        const w = d.where, held = t.men.filter((o) => o !== m && o.slot && o.slot.st && o.slot.st.id === w);
        if ((DT_ST[w] || w === "circle") && held.length >= (DT_CAP[w] || 1)) out.msg = held.map((o) => o.name).join(", ") + (held.length > 1 ? " are" : " is") + " there already.";
        else {
          if (w === "rest") t.goRest(m, null);
          else if (w === "track") t.toTrack(m);
          // ⭕ Catch circle: DT's own "Send to" move (the same as its roster menu); older DTs: walk him into the circle and set him down
          else if (w === "circle") { if (typeof t.sendTo === "function") t.sendTo(m, "circle"); else { t.leave(m); t.walkTo(m, 280, 642, () => { try { t.dropMan(m); } catch (_) {} }); } }
          else if (DT_ST[w]) { const [x, y] = DT_ST[w]; t.leave(m); t.walkTo(m, x, y, () => { try { t.dropMan(m); } catch (_) {} }); }
          t.active = t.men.indexOf(m); t.rosNext = 0; out = { ok: true };
        }
      }
    } catch (err) { out = { ok: false, msg: String((err && err.message) || err) }; }
    dtMenPub();
    document.dispatchEvent(new CustomEvent("sbx-dt-reply", { detail: JSON.stringify(Object.assign({ id: d.id }, out)) }));
  });
  function dtBgTick(now) {
    const t = dtNow(); if (!t) { DTK.bgLast = 0; return false; }
    if (document.visibilityState !== "hidden" || !bgOn() || typeof t.step !== "function") { DTK.bgLast = now; DTK.bgAcc = 0; return true; }
    DTK.bgAcc = Math.min((DTK.bgAcc || 0) + Math.max(0, now - (DTK.bgLast || now)), BG_MAX); DTK.bgLast = now;
    const reps = (ms) => { const c = performance.now() - ms; let n = 0; for (let i = DTK.log.length - 1; i >= 0 && DTK.log[i] >= c; i--) n++; return n; };
    const had = Object.prototype.hasOwnProperty.call(t, "sound"); t.sound = () => {};
    try { let n = 0; while (DTK.bgAcc >= 1000 / 60 && n < 4000) { if (reps(1000) >= 8 || reps(30000) >= 170) break; t.step(1 / 60); DTK.bgAcc -= 1000 / 60; DTK.bgMs = (DTK.bgMs || 0) + 1000 / 60; n++; } }
    catch (_) {} finally { if (!had) delete t.sound; }
    return true;
  }
  function bgTick() {
    const now = performance.now(), D = window.smallballPractice;
    if (dtBgTick(now)) return;
    const ready = bgOn() && !(typeof OT !== "undefined" && OT.paused) && D && D.active && !D.dtPaused && D.link && D.field && typeof D.step === "function";
    if (document.visibilityState !== "hidden" && ready && BG.owed >= BG_STEP) {   // making up the time the page was frozen
      bgGovHook(D);
      const f = D.field, hooks = f.hooks || {}, snd = hooks.sound;
      hooks.sound = () => {};
      try { let n = 0; while (BG.owed >= BG_STEP && n < 4000) { if (!bgGovOk()) break; D.step(BG_STEP); BG.owed -= BG_STEP; BG.ran += BG_STEP; n++; } } catch (_) {} finally { hooks.sound = snd; }
      BG.last = now; BG.acc = 0; return;
    }
    if (!ready) BG.owed = 0;
    if (document.visibilityState !== "hidden" || !ready) {
      if (BG.ran && document.visibilityState !== "hidden") { try { sessionStorage.setItem("sbx-bgtrain-last", JSON.stringify({ ms: Math.round(BG.ran), at: Date.now() })); } catch (_) {} BG.ran = 0; }
      BG.last = now; BG.acc = 0; return;
    }
    BG.acc = Math.min(BG.acc + Math.max(0, now - (BG.last || now)), BG_MAX); BG.last = now;
    if (BG.acc < BG_STEP) return;
    bgGovHook(D);
    const f = D.field, hooks = f.hooks || {}, snd = hooks.sound;
    hooks.sound = () => {};   // no burst of bat cracks and crowd noise while you're away
    try {
      let n = 0;
      while (BG.acc >= BG_STEP && n < 4000) { if (!bgGovOk()) break; D.step(BG_STEP); BG.acc -= BG_STEP; BG.ran += BG_STEP; BG.hidRan += BG_STEP; n++; }
    } catch (_) {} finally { hooks.sound = snd; }
  }
  function bgTimer(on) {
    if (on && !BG.w) {
      try { const u = URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},250)"], { type: "text/javascript" })); BG.w = new Worker(u); BG.w.onmessage = bgTick; } catch (_) { BG.w = null; }
    } else if (!on && BG.w) { try { BG.w.terminate(); } catch (_) {} BG.w = null; }
  }
  function bgButton() {
    const have = document.getElementById("sbx-bgtrain");
    if (!bgShown()) { if (have) have.remove(); return; }
    const after = document.getElementById("sbx-bumprest") || document.getElementById("sbx-nochase") || document.getElementById("pr-fb");
    if (!after || !after.parentElement) return;
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-bgtrain"; b.type = "button"; b.textContent = "⏱️ Train in Background";
      b.addEventListener("click", () => { try { localStorage.setItem(BG.key, bgOn() ? "0" : "1"); } catch (_) {} bgButton(); });
    }
    kitPlace(b);
    const v = String(bgOn());
    let last = ""; try { const r = JSON.parse(sessionStorage.getItem("sbx-bgtrain-last") || "null"); if (r && r.ms >= 60000) last = " Last time away: " + Math.round(r.ms / 60000) + " min of training kept going."; } catch (_) {}
    const t = v === "true" ? "Train in Background is ON: when this tab is hidden or the window is minimized, the drill you set up keeps going at the normal pace until TP runs out (quietly). It never starts drills, moves men or finishes training. Tip: in Chrome, Settings → Performance → add play.smallball.com to \"Always keep these sites active\" so Memory Saver doesn't unload the tab. On a phone or iPad the page sleeps while you're away, so the time you were gone is played back when you come back (up to an hour, under SmallBall's training limit)." + last + " Click to turn it off."
      : "Train in Background is off: SmallBall's trainer stops when this tab is hidden or the window is minimized. Click to keep your drill going while you do other things (until TP runs out).";
    const lbl = v === "true" && BG.owed >= BG_STEP ? "⏱️ Catching up " + (BG.owed >= 60000 ? Math.ceil(BG.owed / 60000) + " min" : Math.ceil(BG.owed / 1000) + " s") : "⏱️ Train in Background";
    if (b.textContent !== lbl) b.textContent = lbl;
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    if (b.title !== t) b.title = t;
    bgTimer(v === "true");
  }
  setInterval(() => { try { bgButton(); bgTick(); } catch (_) {} }, 1000);
  // ⚾ Keep Player at Pitcher (a switch beside the other trainer buttons, off to start): SmallBall sends a man with no
  // TP to the rest area whenever its team rest is on (OUT OF TP, which starts when the batter and catcher run dry too),
  // so a no-TP pitcher kept for batting practice walked off. With this on, whoever is on the mound skips SmallBall's
  // rest calls (and the kit's keep-tired-men-resting) and keeps throwing. Dragging or sending him off still works.
  const KP = { key: "sbx-keepp" };
  const kpShown = () => { try { return localStorage.getItem("sbx-keepp-btn") !== "0"; } catch (_) { return true; } };
  const kpOn = () => { try { return kpShown() && localStorage.getItem(KP.key) === "1"; } catch (_) { return false; } };
  function kpHook(f) {
    const P = f && Object.getPrototypeOf(f);
    if (!P || P.__sbxKeepP || (typeof P.shouldRest !== "function" && typeof P.checkSpent !== "function")) return;
    P.__sbxKeepP = true;
    // v0.8.14: checkSpent(m) sends a spent man to the rest area; skipping it keeps him playing (SmallBall's own playOn)
    if (typeof P.checkSpent === "function") { const spent = P.checkSpent; P.checkSpent = function (m, ...more) { if (m && !m.gone && ((m.spot === "P" && kpOn()) || kaKeeps(m) || bpcKeeps(m))) { if (this.fresh && !this.fresh(m)) m.playOn = true; return; } return spent.call(this, m, ...more); }; }
    const should = P.shouldRest; if (typeof should !== "function") return;
    P.shouldRest = function (m, ...more) {
      if (m && m.spot === "P" && !m.sat && kpOn()) return false;
      if (kaKeeps(m)) return false;
      if (bpcKeeps(m)) return false;
      return should.call(this, m, ...more);
    };
  }
  function kpButton() {
    const have = document.getElementById("sbx-keepp");
    if (!kpShown()) { if (have) have.remove(); return; }
    const after = (document.getElementById("sbx-bgtrain") && document.getElementById("sbx-speed")) || document.getElementById("sbx-bgtrain") || document.getElementById("sbx-bumprest") || document.getElementById("sbx-nochase") || document.getElementById("pr-fb");   // after ⏩ Speed / Train in Background, so they don't swap places every second
    if (!after || !after.parentElement) return;
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-keepp"; b.type = "button"; b.textContent = "⚾ Keep Player at Pitcher";
      b.addEventListener("click", () => { try { localStorage.setItem(KP.key, kpOn() ? "0" : "1"); } catch (_) {} kpButton(); });
    }
    kitPlace(b);
    const v = String(kpOn());
    if (b.getAttribute("aria-pressed") !== v) {
      b.setAttribute("aria-pressed", v);
      b.title = v === "true" ? "Keep Player at Pitcher is ON: whoever is on the mound stays there and keeps throwing, even with no TP, when the team goes to rest. Drag or send him off yourself. Click to turn it off."
        : "Keep Player at Pitcher is off: a pitcher with no TP walks to the rest area when SmallBall rests the team (OUT OF TP). Click to keep him on the mound throwing batting practice.";
    }
  }
  // 📍 Keep Everyone at Position (Slip, Dec 2: "keep players at their position when TP runs out ... like Pitcher stays on
  // mound"): the same rule as Keep Player at Pitcher, for every man on a field spot (P C 1B 2B SS 3B LF CF RF). When
  // SmallBall rests the team (OUT OF TP), they stay where they are instead of walking to the rest area. A man with no TP
  // gains nothing out there; drag or send anyone off yourself. Off to start; localStorage sbx-keepall.
  const KA = { key: "sbx-keepall", spots: new Set(["P", "C", "1B", "2B", "SS", "3B", "LF", "CF", "RF"]) };
  const kaOn = () => { try { return localStorage.getItem(KA.key) === "1"; } catch (_) { return false; } };
  const kaKeeps = (m) => !!(m && !m.sat && !m.gone && KA.spots.has(m.spot) && kaOn());
  function kaButton() {
    let b = document.getElementById("sbx-keepall");
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-keepall"; b.type = "button"; b.textContent = "📍 Keep Everyone at Position";
      b.addEventListener("click", () => { try { localStorage.setItem(KA.key, kaOn() ? "0" : "1"); } catch (_) {} kaButton(); });
    }
    if (!document.getElementById("pr-fb") && !document.getElementById("sbx-trnkit")) return;
    kitPlace(b);
    const v = String(kaOn());
    if (b.getAttribute("aria-pressed") !== v) {
      b.setAttribute("aria-pressed", v);
      b.title = v === "true" ? "Keep Everyone at Position is ON: when the team runs out of TP, every man on a field spot stays there instead of walking to the rest area. Click to turn it off."
        : "Keep Everyone at Position is off: men with no TP walk to the rest area when SmallBall rests the team (OUT OF TP). Click to keep them at their positions.";
    }
  }
  setInterval(() => { try { const D = trainer(); if (D) kpHook(D.field); kpButton(); kaButton(); } catch (_) {} }, 500);
  // 👟 Cleats Off (Dec 1; was a private beta): while on, running reps (run_speed) are not sent to SmallBall,
  // so the TP goes into catching (Glove) and throwing (Arm) instead of the running that leaks in from every move.
  // Nothing is added: an unsent rep costs no TP and gives no gain. Off to start; localStorage sbx-glovearm = "1" on.
  const GA = { key: "sbx-glovearm", link: null, dropped: 0 };
  const gaOn = () => { try { return localStorage.getItem(GA.key) === "1"; } catch (_) { return false; } };
  function gaHook(D) {
    const L = D && D.link; if (!L || GA.link === L || typeof L.queue !== "function") return;
    const qn = queueNext(L); GA.link = L;
    L.queue = function (pid, skill, n, ...more) { try { if (bpcDrop(pid, skill)) { BPC.held += Number(n) || 0; return; } } catch (_) {} if (skill === "run_speed" && gaOn()) { GA.dropped += Number(n) || 0; return; } try { if (drlDrop(pid, skill)) { DRL.held += Number(n) || 0; return; } } catch (_) {} return qn(this).call(this, pid, skill, n, ...more); };
  }
  function gaButton() {
    const have = document.getElementById("sbx-glovearm");
    if (!document.getElementById("pr-fb")) { if (have) have.remove(); return; }
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-glovearm"; b.type = "button"; b.textContent = "👟 Cleats Off";
      b.addEventListener("click", () => { try { localStorage.setItem(GA.key, gaOn() ? "0" : "1"); } catch (_) {} gaButton(); });
    }
    kitPlace(b);
    const v = String(gaOn()), t = v === "true"
      ? "👟 Cleats off: nobody's running today. Running reps aren't sent to SmallBall, so your TP goes into catching and throwing (" + GA.dropped + " running reps held back so far). Click to put the cleats back on."
      : "👟 Cleats Off: every move pays running reps now (about 1 per 30 ft). Click to take the cleats off: running reps aren't sent, so your TP goes into catching and throwing.";
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    if (b.title !== t) b.title = t;
  }
  setInterval(() => { try { const D = trainer(); if (D) gaHook(D); gaButton(); } catch (_) {} }, 500);
  // ⛔ Not training now (Slip, Dec 19: "make cleats off and this obvious when they are blocking certain skills"): while a
  // kit switch is holding reps back, an orange strip at the end of the kit's trainer row says which skills aren't
  // training and why. Off the field, like every kit piece. Each switch adds a line to BLK.list.
  const BLK = { list: [], noteAt: 0, noteT: 0 };
  BLK.list.push(() => gaOn() ? "🏃 Running (👟 Cleats Off" + (GA.dropped ? ", " + GA.dropped + (GA.dropped === 1 ? " rep" : " reps") + " held back" : "") + ")" : "");
  function blkCss() {
    if (document.getElementById("sbx-blk-css") || !document.head) return;
    const st = document.createElement("style"); st.id = "sbx-blk-css";
    st.textContent = "#sbx-blk{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;background:#7c2d12;color:#ffedd5;border:1px solid #fb923c;font:800 11.5px/1.25 system-ui,sans-serif;white-space:normal}" +
      "#sbx-blk.sbx-blk-flash{animation:sbxBlkFlash .5s ease-in-out 6 alternate}@keyframes sbxBlkFlash{from{box-shadow:0 0 0 rgba(251,146,60,0)}to{box-shadow:0 0 14px 4px rgba(251,146,60,.95)}}" +
      "#sbx-glovearm[aria-pressed=true],#sbx-bpcoach[aria-pressed=true],#sbx-bpdeck[aria-pressed=true],#sbx-inhole[aria-pressed=true],#sbx-batreps[aria-pressed=true],#sbx-drillreps[aria-pressed=true]{box-shadow:0 0 0 2px #fb923c!important}" +
      "#sbx-blk-note{position:fixed;z-index:2147483600;max-width:440px;padding:9px 13px;border-radius:12px;background:#7c2d12;color:#ffedd5;border:1px solid #fb923c;box-shadow:0 6px 18px rgba(0,0,0,.45);font:700 13px/1.35 system-ui,sans-serif;pointer-events:none;transition:opacity .4s}" +
      "#sbx-blk-note[hidden]{display:none!important}";
    document.head.appendChild(st);
  }
  function blkPaint() {
    const bar = document.getElementById("sbx-trnkit"); let el = document.getElementById("sbx-blk");
    const parts = trainer() ? BLK.list.map((f) => { try { return f() || ""; } catch (_) { return ""; } }).filter(Boolean) : [];
    if (!bar || !parts.length) { if (el) el.remove(); return; }
    blkCss();
    if (!el) { el = document.createElement("span"); el.id = "sbx-blk"; el.title = "These kit switches hold reps back: those skills get no reps and cost no TP until you turn the switch off."; }
    if (el.parentElement !== bar) bar.appendChild(el);
    const t = "⛔ Not training: " + parts.join(" · ");
    if (el.textContent !== t) el.textContent = t;
  }
  setInterval(() => { try { blkPaint(); blkOpenNudge(); } catch (_) {} }, 500);
  // 👋 Heads-up (Slip, Dec 19: "a cleats off and BP coach alert/nudge when being used"): when a club's trainer opens
  // (or you switch clubs) with any of these switches on, the same note pops up once, so nobody forgets one is on.
  function blkOpenNudge() {
    const D = trainer(), club = D ? String(D.teamId || "") : "";
    if (!D) { BLK.club = ""; return; }
    if (!club || BLK.club === club) return;
    if (!D.field || !(D.field.men || []).length) return;   // wait until the men are out
    BLK.club = club;
    const parts = BLK.list.map((f) => { try { return f() || ""; } catch (_) { return ""; } }).filter(Boolean);
    if (parts.length) blkNote("👋 Heads up, not training right now: " + parts.join(" · ") + ". Turn those switches off in the kit's Drill row to train them.");
  }
  // 🧲 + 👟 (Slip, Dec 19: "alert someone using the magnet that cleats off is enabled"): the magnet is how you train
  // Running, so a magnet with Cleats Off on pops a note above (or below) the field, never on it, and flashes the strip.
  function blkMagnetNote() {
    if (!gaOn() || Date.now() - BLK.noteAt < 12000) return; BLK.noteAt = Date.now();
    blkNote("👟 Cleats Off is on: this magnet run won't train Running (no reps, no TP). Turn Cleats Off off in the kit's Drill row to train Running.");
  }
  function blkNote(text) {
    blkCss();
    let el = document.getElementById("sbx-blk-note");
    if (!el) { el = document.createElement("div"); el.id = "sbx-blk-note"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = text;
    el.hidden = false; el.style.opacity = "1";
    const cv = document.getElementById("stage"), r = cv && cv.getBoundingClientRect();
    const w = Math.min(440, innerWidth - 16); el.style.width = w + "px";
    const h = el.offsetHeight || 60;
    let x = r ? r.left + r.width / 2 - w / 2 : (innerWidth - w) / 2, y = 8;
    if (r) { if (r.top - h - 6 >= 4) y = r.top - h - 6; else if (r.bottom + 6 + h <= innerHeight - 4) y = r.bottom + 6; else if (r.left >= w + 12) { x = r.left - w - 6; y = r.top + 8; } else if (innerWidth - r.right >= w + 12) { x = r.right + 6; y = r.top + 8; } else y = Math.max(4, r.top - h - 6); }
    el.style.left = Math.round(Math.max(8, Math.min(innerWidth - w - 8, x))) + "px"; el.style.top = Math.round(y) + "px";
    const b = document.getElementById("sbx-blk"); if (b) { b.classList.remove("sbx-blk-flash"); void b.offsetWidth; b.classList.add("sbx-blk-flash"); }
    clearTimeout(BLK.noteT); BLK.noteT = setTimeout(() => { el.style.opacity = "0"; setTimeout(() => { el.hidden = true; }, 450); }, 6000);
  }
  // 🧢 Catch drill (Dec 1; was a private beta): one drill at a time. SmallBall gives every practice two catch
  // balls (one starts with SS, one with CF) and plays catch with them (its decide()); the drill only picks the target,
  // through SmallBall's own throwTo. ⚾ Around the horn keeps the balls going around the infield spots you include and
  // back. A catch ball anyone else holds goes to the nearest man in the drill,
  // so the drill gets both balls and nobody throws infield ↔ outfield. One Arm rep per throw and one Glove rep per
  // catch (no running), whatever the distance. The 🧢 button opens a small setup box: pick the drill, then a man for
  // each spot (that sends him there, like Send) or skip the spot. localStorage sbx-drill = {mode, skip: {horn}, pick, reps}.
  const DRL = { key: "sbx-drill", open: false, box: null, held: 0, c: null, cAt: 0 };
  const DRL_SPOTS = { horn: ["1B", "2B", "SS", "3B"] };
  const DRL_NAME = { horn: "⚾ Around the horn" };
  function drlGet() { try { const o = JSON.parse(localStorage.getItem(DRL.key) || "{}"); return { mode: o.mode === "horn" ? o.mode : "", skip: o.skip && typeof o.skip === "object" ? o.skip : {}, pick: o.pick && typeof o.pick === "object" ? o.pick : {}, reps: o.reps === "arm" || o.reps === "glove" ? o.reps : "" }; } catch (_) { return { mode: "", skip: {}, pick: {}, reps: "" }; } }
  function drlSet(o) { try { localStorage.setItem(DRL.key, JSON.stringify(o)); } catch (_) {} DRL.cAt = 0; }
  // 💪 Arm only / 🧤 Glove only (Slip, Dec 1): while Around the horn is on, the drill men's catch reps (Arm only) or
  // throw reps (Glove only) aren't sent to SmallBall, like 👟 Cleats Off does for running. Unsent reps cost no TP
  // and give no gain, so the TP goes into the other skill. Everyone else (batting practice, the pitcher) is untouched.
  function drlDrop(pid, skill) {
    if (skill !== "catch_skill" && skill !== "pass_power") return false;
    if (!DRL.cAt || Date.now() - DRL.cAt > 1000) { DRL.c = drlGet(); DRL.cAt = Date.now(); }
    const st = DRL.c; if (!st || !st.mode || !st.reps) return false;
    if ((st.reps === "arm" ? "catch_skill" : "pass_power") !== skill) return false;
    const D = trainer(); if (!D || !D.field) return false;
    return drlSlots(st).some((x) => { const m = manAt(D.field, x); return m && String(m.pid) === String(pid); });
  }
  function drlSlots(st) { return st.mode ? DRL_SPOTS[st.mode].filter((x) => !(st.skip[st.mode] || []).includes(x)) : []; }
  // 🔄 Rotating (Slip, Dec 19: "easier to rotate folks in and out of the infield positions"): one tap swaps in the
  // freshest man not in the drill (not P, C, the batter or on deck). SmallBall's own swap sends the man coming out
  // to where the new man was (rest area, bench or a field spot), so a tired man goes to rest. You press it; nothing
  // rotates by itself.
  const drlTp = (D, m) => { try { const L = D.link; if (L && typeof L.fitLeft === "function" && (!L.cards || !L.cards.has || L.cards.has(m.pid))) return Math.max(0, Math.round(+L.fitLeft(m.pid) || 0)); } catch (_) {} return -1; };
  function drlFresh(D, taken) {
    const f = D.field, S = DRL_SPOTS.horn, out = ["P", "C", "BOX", "DECK"];
    return f.men.filter((m) => !m.gone && m !== f.held && !S.includes(m.spot) && !out.includes(m.spot) && !taken.has(m) && drlTp(D, m) >= 1)
      .sort((a, b) => drlTp(D, b) - drlTp(D, a))[0] || null;
  }
  function drlSwapIn(D, x, taken) {
    const cur = manAt(D.field, x), nx = drlFresh(D, taken || new Set()); if (!nx) return null;
    if (cur && drlTp(D, cur) >= drlTp(D, nx) && !cur.sat && cur.spot !== "REST") return null;   // he's still the freshest
    try { place(D, nx, x); } catch (_) { return null; }
    const st = drlGet(); st.pick[x] = String(nx.pid); drlSet(st);
    return nx;
  }
  function drlRotate() {
    const D = trainer(); if (!D) return 0;
    const S = drlSlots(drlGet()), taken = new Set(); let n = 0;
    // most tired spot first, so the freshest man goes where he's needed most
    S.slice().sort((a, b) => { const ma = manAt(D.field, a), mb = manAt(D.field, b); return (ma ? drlTp(D, ma) : -1) - (mb ? drlTp(D, mb) : -1); })
      .forEach((x) => { const m = drlSwapIn(D, x, taken); if (m) { taken.add(m); n++; } });
    DRL.kickAt = 0; DRL.rotN = n; DRL.rotAt = Date.now(); return n;
  }
  const DRL_REPS = [["", "🤝 Both reps"], ["arm", "💪 Arm only"], ["glove", "🧤 Glove only"]];
  // 💪/🧤 flip on the kit bar (Slip, Dec 19: "easier flip from arm to glove"): one button beside ⚾ Around the horn,
  // only while the drill is on. Click: Both → Arm only → Glove only → Both.
  function drlRepsButton() {
    let b = document.getElementById("sbx-drillreps");
    const st = drlGet();
    if (!document.getElementById("pr-fb") || !st.mode) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-drillreps"; b.type = "button";
      b.addEventListener("click", () => { const s2 = drlGet(), i = DRL_REPS.findIndex((r) => r[0] === s2.reps); s2.reps = DRL_REPS[(i + 1) % DRL_REPS.length][0]; drlSet(s2); if (DRL.box) DRL.box.dataset.sig = ""; drlRepsButton(); });
    }
    kitPlace(b);
    const r = DRL_REPS.find((q) => q[0] === st.reps) || DRL_REPS[0], v = String(!!st.reps);
    if (b.textContent !== r[1]) b.textContent = r[1];
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    const t = "Around the horn reps: " + r[1].replace(/^\S+\s/, "") + ". Click for " + (DRL_REPS[(DRL_REPS.indexOf(r) + 1) % DRL_REPS.length][1].replace(/^\S+\s/, "")) + ".";
    if (b.title !== t) b.title = t;
  }
  BLK.list.push(() => { const st = drlGet(); return st.mode && st.reps ? (st.reps === "arm" ? "🧤 the drill men's catching (⚾ Around the horn: 💪 Arm only)" : "💪 the drill men's throwing (⚾ Around the horn: 🧤 Glove only)") : ""; });
  function drlSeq(S) { return S.length > 2 ? S.concat(S.slice(1, -1).reverse()) : S.slice(); }
  // ↺ Reset (Slip, Dec 1: "make it easier to reset around the horn players"): every spot back in the drill, and the
  // man picked for each spot (remembered in sbx-drill.pick) is sent back there, the same as picking him again, which
  // also brings a resting man back out.
  function drlReset() {
    const D = trainer(); if (!D) return;
    const st = drlGet(); st.skip.horn = []; drlSet(st);
    for (const x of DRL_SPOTS.horn) {
      const man = D.field.men.find((m) => !m.gone && String(m.pid) === String(st.pick[x] || "")) || manAt(D.field, x);
      if (man && (man.spot !== x || man.sat) && man.spot !== "BOX" && D.field.held !== man) { try { place(D, man, x); } catch (_) {} }
    }
    DRL.kickAt = 0;
  }
  const DRL_FT = 170;   // only pass to a man within reach, or SmallBall throws to a cut-off man and the ball leaves the drill
  function drHook(f) {
    if (!f || typeof f.decide !== "function" || f.decide.__sbxDr) return;
    const od = f.decide;
    const w = function (e, t) {
      try {
        const S = drlSlots(drlGet());
        if (t && t.kind === "catch" && e && S.length >= 2 && this.work(e) && !["BENCH", "BOX", "DECK"].includes(e.spot)) {
          const home = this.spotXY(e);
          if (home && Math.hypot(e.x - home.x, e.y - home.y) < 3) {
            if (S.includes(e.spot)) {
              const seq = drlSeq(S), i = t.__sbxI == null || seq[t.__sbxI] !== e.spot ? seq.indexOf(e.spot) : t.__sbxI;
              for (let k = 1; k <= seq.length; k++) { const j = (i + k) % seq.length, m = this.at(seq[j]); if (m && m !== e && this.receptive(m) && Math.hypot(m.x - e.x, m.y - e.y) <= DRL_FT) { t.__sbxI = j; return this.throwTo(e, t, m); } }
              e.doing = { kind: "hold", ball: t, until: this.clock + 200 }; return;
            }
            let best = null, bd = 1e9;   // anyone else: to the nearest man in the drill
            for (const x of S) { const m = this.at(x); if (m && m !== e && this.receptive(m)) { const d = Math.hypot(m.x - e.x, m.y - e.y); if (d < bd) { bd = d; best = m; } } }
            if (best) { t.__sbxI = null; return this.throwTo(e, t, best); }
          }
        }
      } catch (_) {}
      return od.apply(this, arguments);
    };
    w.__sbxDr = true; f.decide = w;
  }
  // Kick-off: the drill only steers throws, so when no catch ball is in it, it starts one. Men in the drill who are
  // sat out (SmallBall's "the coach sat him out", from the kit's rest fixes or pins; SmallBall also puts both catch
  // balls down when no fielder is working) are sent to their own spot, which is how SmallBall wakes a man (its drop
  // clears sat). Then a free catch ball (on the ground, or held by an idle man outside the drill) goes to the first
  // drill man who can take it. Sandbox (real engine): sat-out infield + both balls on the ground → throwing in seconds.
  const manAt = (f, x) => f.men.find((m) => m.spot === x && !m.gone) || null;   // f.at() skips sat-out men
  // ⚾ BP mode, from the private kit (Slip, Dec 21 5 AM MT: "give me BP mode to test in phone lab"): 🧑‍🏫 BP Coach + ⏭ Auto on
  // deck, word for word, but only while the kit's 🧪 Lab switch sets <html data-sbx-bp-lab="1"> (phones, Lab on). Off everywhere else.
  // 🧑‍🏫 BP Coach (Slip, Dec 19: "the pitcher and catcher don't send reps but throw and catch for batting practice.
  // They won't lose TP to unwanted skills"; "plain on off switch", works like 👟 Cleats Off): while on, every rep the
  // man at P or C earns (pitching, catching, throwing, running, anything) is held back. An unsent rep costs no TP and
  // gives no gain, so the coaches keep their TP and the batter still trains as normal. Coaches also stay on their post
  // when spent (like ⚾ Keep Player at Pitcher). Standard Trainer only (not in DT). Rest time ("rest") is never touched.
  // localStorage sbx-bpcoach: "1" on (the old pc/p/c choices count as on).
  const BPC = { key: "sbx-bpcoach", held: 0, skills: { pitch_skill: 1, catch_skill: 1, pass_power: 1, run_speed: 1, contact_odds: 1, swing_power: 1, swing_skill: 1 } };
  const bpLab = () => document.documentElement.dataset.sbxBpLab === "1";   // public kit: 🧪 phone Lab only (the kit sets it)
  const bpcOn = () => { try {   // public for everyone since Dec 22 (Slip: "include the BP Coach mode"); ⏭ Auto on deck stays Lab only
     const v = localStorage.getItem(BPC.key) || ""; return v !== "" && v !== "0"; } catch (_) { return false; } };
  function bpcKeeps(m) { return !!(m && !m.gone && !m.sat && (m.spot === "P" || m.spot === "C") && bpcOn() && trainer()); }
  function bpcDrop(pid, skill) {
    if (!BPC.skills[skill] || !bpcOn()) return false;
    const D = trainer(); if (!D || !D.field) return false;
    const hit = ["P", "C"].some((x) => { const m = manAt(D.field, x); return m && String(m.pid) === String(pid); });
    if (hit) (BPC.got = BPC.got || {})[skill] = 1;
    return hit;
  }
  function bpcButton() {
    let b = document.getElementById("sbx-bpcoach");
    if (!document.getElementById("pr-fb")) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-bpcoach"; b.type = "button"; b.textContent = "🧑‍🏫 BP Coach";
      b.addEventListener("click", () => { try { localStorage.setItem(BPC.key, bpcOn() ? "0" : "1"); } catch (_) {} bpcButton(); });
    }
    if (b.textContent !== "🧑‍🏫 BP Coach") b.textContent = "🧑‍🏫 BP Coach";
    kitPlace(b);
    const v = String(bpcOn()), t = v === "true"
      ? "🧑‍🏫 BP Coach is on: the pitcher and catcher just throw and catch batting practice. None of their reps are sent, so they spend no TP and gain nothing, and they stay put when spent (" + BPC.held + " reps held back so far). The batter trains as normal. Click to turn it off."
      : "🧑‍🏫 BP Coach is off: the pitcher and catcher earn (and pay TP for) their own reps. Click to turn it on: they keep throwing and catching, but send no reps and spend no TP.";
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    if (b.title !== t) b.title = t;
  }
  setInterval(() => { try { bpcButton(); } catch (_) {} }, 500);
  // ⏭ Auto on deck (Slip, Dec 20: "a ST++ batting practice mode that whenever the on deck circle opened up, a player
  // with TP would be sent there"; "Automatic (private only)"; "we're sending them to stand on deck, not to train"):
  // SmallBall moves the on-deck man into the box by itself (checkDeck) but never refills the circle. While on, when the
  // circle is empty the kit sets the next man down there, the same as dragging him: roster order, taking turns (the one
  // after the last man it sent), only from the bench or the rest area (fielders, P and C stay put), and only with 1+ TP.
  // He trains only once SmallBall brings him up to bat. Pairs with 🧑‍🏫 BP Coach. Standard Trainer only.
  // localStorage sbx-bpdeck "1" on.
  const BPD = { key: "sbx-bpdeck", at: 0, last: "", n: 0 };
  const bpdOn = () => { if (!bpLab()) return false; try { return localStorage.getItem(BPD.key) === "1"; } catch (_) { return false; } };
  function bpdOrder(D) {
    const f = D.field; let ro = [];
    try { ro = ((D.link && D.link.team && D.link.team.roster) || []).map((r) => String(r && (r.player_id != null ? r.player_id : r.id != null ? r.id : r))); } catch (_) {}
    const idx = (m) => { const i = ro.indexOf(String(m.pid)); return i < 0 ? 999 + f.men.indexOf(m) : i; };
    return f.men.slice().sort((a, b) => idx(a) - idx(b));
  }
  function bpdNext(D) {
    const f = D.field, all = bpdOrder(D), li = all.findIndex((m) => String(m.pid) === BPD.last);
    const turn = li < 0 ? all : all.slice(li + 1).concat(all.slice(0, li + 1));
    return turn.find((m) => !m.gone && m !== f.held && (m.spot === "BENCH" || m.spot === "REST") && !(m.doing && (m.doing.kind === "held" || m.doing.kind === "magnet")) && drlTp(D, m) >= 1) || null;
  }
  function bpdTick() {
    if (!bpdOn() || !document.getElementById("pr-fb")) return;
    const D = trainer(); if (!D || D.field.held || manAt(D.field, "DECK") || Date.now() - BPD.at < 1500) return;
    const m = bpdNext(D); if (!m) return;
    BPD.at = Date.now();
    try { place(D, m, "DECK"); BPD.last = String(m.pid); BPD.n++; } catch (_) {}
  }
  setInterval(() => { try { bpdTick(); } catch (_) {} }, 700);
  function bpdButton() {
    let b = document.getElementById("sbx-bpdeck");
    if (!document.getElementById("pr-fb") || !bpLab()) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-bpdeck"; b.type = "button"; b.textContent = "⏭ Auto on deck";
      b.addEventListener("click", () => { try { localStorage.setItem(BPD.key, bpdOn() ? "0" : "1"); } catch (_) {} BPD.at = 0; bpdButton(); });
    }
    kitPlace(b);
    const v = String(bpdOn()), t = v === "true"
      ? "⏭ Auto on deck is on: whenever the on-deck circle opens, the next man in roster order with TP walks over from the bench or the rest area (" + BPD.n + " sent so far). He trains once SmallBall brings him up to bat. Click to turn it off."
      : "⏭ Auto on deck is off. Click to turn it on: whenever the on-deck circle opens, the kit sends the next man in roster order with TP (bench or rest area only) to stand there. Pairs with 🧑‍🏫 BP Coach.";
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    if (b.title !== t) b.title = t;
  }
  setInterval(() => { try { bpdButton(); } catch (_) {} }, 500);
  // 🕳 In the hole (Slip, Dec 22: the public take on ⏭ Auto on deck, "just gets 1 extra guy ready to go to the On Deck
  // circle when it opens, so you basically get a +1 in the batting part of ST++ without getting automated batting"):
  // pick a man, press 🕳 In the hole, and the next time the on-deck circle is empty he walks there, the same as dragging
  // him. Once: then the hole is empty until the owner picks someone again. Nothing picks a man or refills it by itself.
  // Standard Trainer only; kept for this page only. html data-sbx-inhole = his id (the kit's lineup shows 🕳).
  const IH = { pid: "", at: 0, hint: 0 };
  const ihMan = (D) => (IH.pid && D ? D.field.men.find((m) => String(m.pid) === IH.pid && !m.gone) || null : null);
  function ihTick() {
    const r = document.documentElement;
    if (IH.pid && document.getElementById("pr-fb")) {
      const D = trainer(), m = ihMan(D);
      if (D && (!m || m.spot === "DECK" || m.spot === "BOX")) IH.pid = "";
      else if (D && m && !D.field.held && !manAt(D.field, "DECK") && Date.now() - IH.at > 1200 && !(m.doing && (m.doing.kind === "held" || m.doing.kind === "magnet"))) {
        IH.at = Date.now(); try { place(D, m, "DECK"); } catch (_) {} IH.pid = "";
      }
    }
    if ((r.dataset.sbxInhole || "") !== IH.pid) { if (IH.pid) r.dataset.sbxInhole = IH.pid; else delete r.dataset.sbxInhole; }
  }
  setInterval(() => { try { ihTick(); } catch (_) {} }, 600);
  function ihButton() {
    let b = document.getElementById("sbx-inhole");
    if (!document.getElementById("pr-fb")) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-inhole"; b.type = "button"; b.textContent = "🕳 In the hole";
      b.addEventListener("click", () => {
        const D = trainer(), f = D && D.field.focus;
        if (IH.pid) IH.pid = "";
        else if (f && !f.gone && f.spot !== "DECK" && f.spot !== "BOX") { IH.pid = String(f.pid); IH.at = 0; }
        else IH.hint = Date.now();
        try { ihTick(); } catch (_) {} ihButton();
      });
    }
    kitPlace(b);
    const D = trainer(), m = ihMan(D), last = m ? String(m.name || "").trim().split(/\s+/).pop() : "";
    const tx = m ? "🕳 " + last : Date.now() - IH.hint < 2500 ? "🕳 Pick a man" : "🕳 In the hole";
    const t = m ? "🕳 " + (m.name || last) + " is in the hole: he walks to the on-deck circle the next time it opens (once). Click to take him out."
      : "🕳 In the hole: pick a man, then click this. The next time the on-deck circle opens he walks over to it, once, ready to bat.";
    if (b.textContent !== tx) b.textContent = tx;
    const v = String(!!m); if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    if (b.title !== t) b.title = t;
  }
  setInterval(() => { try { ihButton(); } catch (_) {} }, 500);
  // Slip: "Spell out which skills aren't being trained. Ie pitch and catch. Not p and c": one line per skill BP Coach has held
  // back so far (Pitching and Catching until the first rep comes in); the kit shows each as its own chip.
  const BPC_NM = [["pitch_skill", "⚾ Pitching"], ["catch_skill", "🧤 Catching"], ["pass_power", "💪 Throwing"], ["run_speed", "🏃 Running"], ["contact_odds", "🎯 Contact"], ["swing_power", "💥 Power"], ["swing_skill", "🤝 Swing skill"]];
  BLK.list.push(() => { if (!bpcOn()) return ""; const got = BPC.got || {}, l = BPC_NM.filter(([k]) => got[k]); return (l.length ? l : BPC_NM.slice(0, 2)).map(([, n]) => n + " (🧑‍🏫 BP Coach)").join(" · "); });
  function drlKick(D) {
    const f = D.field, S = drlSlots(drlGet()); DRL.why = "";
    if (S.length < 2) return;
    if (f.resting) { DRL.why = "The team is resting (out of TP). The drill starts again when they're back out."; return; }
    // No more waking sat-out men here (Slip, Dec 1: Send all to rest and they ran back to the infield). Resting men
    // stay resting; ↺ Reset the horn is the one-click way to send them all back.
    const men = S.map((x) => manAt(f, x)).filter((m) => m && f.work(m));
    if (men.length < 2) { DRL.why = S.some((x) => { const m = manAt(f, x); return m && m.sat; }) ? "Drill men are resting. ↺ Reset the horn sends them back." : "Put at least 2 men in the drill spots."; return; }
    const inDrill = (bl) => bl.kind === "catch" && [bl.holder, bl.chaser, bl.flight && bl.flight.catcher].some((m) => m && S.includes(m.spot));
    if (f.balls.some(inDrill)) return;
    const busy = (m) => m && (m === f.held || !["idle", "hold", "rest"].includes(m.doing.kind));
    const ball = f.balls.find((bl) => bl.kind === "catch" && !bl.flight && !bl.chaser && (bl.loose ? true : bl.holder && !S.includes(bl.holder.spot) && !busy(bl.holder)));
    const to = men.find((m) => f.receptive(m));
    if (!ball) { DRL.why = "Waiting for a catch ball: both are busy elsewhere."; return; }
    if (!to) { DRL.why = "Waiting for a drill man to get to his spot."; return; }
    const from = ball.holder; if (from && from.doing && from.doing.ball === ball) from.doing = { kind: "idle" };
    ball.holder = to; ball.loose = null; ball.chaser = null; ball.flight = null; ball.at = { x: to.x, y: to.y, z: 4 }; ball.__sbxI = null;
  }
  function drlButton() {
    const have = document.getElementById("sbx-drill");
    if (!document.getElementById("pr-fb")) { if (have) have.remove(); if (DRL.box) { DRL.box.remove(); DRL.box = null; } return; }
    let b = have;
    if (!b) { b = document.createElement("button"); b.id = "sbx-drill"; b.type = "button"; b.addEventListener("click", () => { DRL.open = !DRL.open; drlButton(); }); }
    kitPlace(b);
    const st = drlGet(), lbl = "⚾ Around the horn", v = String(!!st.mode);
    if (b.textContent !== lbl) b.textContent = lbl;
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    const t = "Around the horn" + (st.mode ? " is ON" : " is off") + ". Click to " + (DRL.open ? "close" : "open") + " the setup.";
    if (b.title !== t) b.title = t;
    drlBox();
  }
  function drlBox() {
    const D = trainer(); let el = DRL.box;
    if (!DRL.open || !D) { if (el) { el.remove(); DRL.box = null; } return; }
    if (!el || !el.isConnected) {
      el = DRL.box = document.createElement("div"); el.id = "sbx-drillset";
      DRL.mob = !!(window.matchMedia && matchMedia("(max-width: 760px), (pointer: coarse)").matches);
      if (DRL.mob && !document.getElementById("sbx-drillset-css")) { const cs = document.createElement("style"); cs.id = "sbx-drillset-css"; cs.textContent = "#sbx-drillset.m{left:8px!important;right:8px!important;top:auto!important;bottom:calc(8px + env(safe-area-inset-bottom,0px))!important;width:auto!important;max-height:72vh;overflow:auto;font-size:14px!important;padding:12px!important;border-radius:16px!important}#sbx-drillset.m button,#sbx-drillset.m select{min-height:44px;font-size:15px!important}#sbx-drillset.m select{padding:6px 8px!important}#sbx-drillset.m label{margin-top:8px!important}#sbx-drillset.m label b{width:34px!important;font-size:15px}#sbx-drillset.m [data-dx]{font-size:22px;padding:4px 10px!important}#sbx-drillset.m .hd{font-size:13px!important}"; document.head.appendChild(cs); }
      if (DRL.mob) el.className = "m";
      el.style.cssText = "position:fixed;right:8px;top:8px;z-index:9992;width:250px;box-sizing:border-box;font:700 11.5px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;color:#ecfdf5;background:rgba(4,32,24,.95);border:2px solid #34d399;border-radius:12px;padding:8px;box-shadow:0 4px 16px rgba(0,0,0,.45);text-shadow:none";
      for (const ev of ["pointerdown", "mousedown", "touchstart"]) el.addEventListener(ev, (e) => e.stopPropagation());
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-dx]")) { DRL.open = false; drlButton(); return; }
        if (e.target.closest("[data-dr]")) { drlReset(); el.dataset.sig = ""; return; }
        if (e.target.closest("[data-drot]")) { drlRotate(); el.dataset.sig = ""; return; }
        const nx = e.target.closest("[data-dn]"); if (nx) { const D2 = trainer(); if (D2) { const st = drlGet(), sk = new Set(st.skip[st.mode] || []); sk.delete(nx.dataset.dn); st.skip[st.mode] = [...sk]; drlSet(st); DRL.rotN = drlSwapIn(D2, nx.dataset.dn) ? 1 : 0; DRL.rotAt = Date.now(); DRL.kickAt = 0; } el.dataset.sig = ""; return; }
        const k = e.target.closest("[data-dk]"); if (k) { const st = drlGet(); st.reps = k.dataset.dk; drlSet(st); el.dataset.sig = ""; drlButton(); return; }
        const a = e.target.closest("[data-dm]"); if (!a) return;
        const st = drlGet(); st.mode = a.dataset.dm; drlSet(st); el.dataset.sig = ""; drlButton();
      });
      el.addEventListener("change", (e) => {
        const sel = e.target.closest("select[data-ds]"); if (!sel) return;
        const spot = sel.dataset.ds, st = drlGet(), sk = new Set(st.skip[st.mode] || []);
        if (sel.value === "skip") sk.add(spot);
        else { sk.delete(spot); st.pick[spot] = sel.value; const D2 = trainer(), man = D2 && D2.field.men.find((m) => String(m.pid) === sel.value); if (man && man.spot !== spot) { try { place(D2, man, spot); } catch (_) {} } }
        st.skip[st.mode] = [...sk]; drlSet(st); el.dataset.sig = ""; sel.blur();
      });
      document.body.appendChild(el);
    }
    const fr = typeof derbyFree === "function" ? derbyFree() : null;   // top right of the open part of the field
    if (fr && !DRL.mob) { const R = Math.max(4, innerWidth - fr.right + 8) + "px", T = fr.top + 8 + "px"; if (el.style.right !== R) el.style.right = R; if (el.style.top !== T) el.style.top = T; }
    const st = drlGet(), men = D.field.men.filter((m) => !m.gone);
    const sig = JSON.stringify(st) + "|" + men.map((m) => m.pid + ":" + m.spot + ":" + Math.floor(drlTp(D, m) / 5)).join(",") + "|" + (DRL.why || "") + "|" + (DRL.rotAt || 0);
    if (el.dataset.sig === sig || kpHeld(el) || (document.activeElement && document.activeElement.tagName === "SELECT" && el.contains(document.activeElement))) return;   // never redraw under a press or an open man picker
    el.dataset.sig = sig;
    const tab = (k, t) => '<button type="button" data-dm="' + k + '" style="flex:1;font:800 10.5px system-ui,sans-serif;padding:4px 6px;border-radius:999px;cursor:pointer;border:1.5px solid #34d399;' + (st.mode === k ? "background:#34d399;color:#04201a" : "background:transparent;color:#a7f3d0") + '">' + t + "</button>";
    let h = '<div style="display:flex;align-items:center;margin-bottom:6px"><b class="hd" style="color:#6ee7b7;letter-spacing:.1em;font-size:10px">⚾ AROUND THE HORN</b><span data-dx title="Close" style="margin-left:auto;cursor:pointer;opacity:.75;padding:0 2px">✕</span></div><div style="display:flex;gap:4px">' + tab("", "Off") + tab("horn", "On") + "</div>";
    if (!st.mode) h += '<div style="margin-top:7px;opacity:.85;font-weight:600">Normal catch play. Turn it On to keep both catch balls going around the infielders you pick.</div>';
    else {
      const skip = st.skip[st.mode] || [];
      h += '<button type="button" data-dr title="Send each man you picked out to his spot (resting men too) to throw and catch" style="margin-top:8px;width:100%;font:900 12.5px system-ui,sans-serif;padding:7px;border-radius:10px;cursor:pointer;border:2px solid #fde68a;background:#16a34a;color:#fff">▶ Send them out to throw and catch</button>';
      h += '<button type="button" data-drot title="Swap the most tired drill men for the freshest men not in the drill (not P, C or the batter). The men coming out go where the new men were: rest area, bench or the field." style="margin-top:6px;width:100%;font:900 12px system-ui,sans-serif;padding:6px;border-radius:10px;cursor:pointer;border:2px solid #34d399;background:#065f46;color:#ecfdf5">🔄 Rotate in fresh men</button>';
      if (DRL.rotAt && Date.now() - DRL.rotAt < 8000) h += '<div style="margin-top:4px;color:#a7f3d0;font-weight:700">' + (DRL.rotN ? "🔄 Swapped in " + DRL.rotN + " fresh " + (DRL.rotN === 1 ? "man" : "men") + "." : "🔄 Everyone in the drill is already the freshest available.") + "</div>";
      h += '<div style="margin-top:7px;opacity:.85;font-weight:600">' + "The ball goes around these spots and back." + " Pick who's at each spot (he runs there), tap 🔄 for the freshest man, or skip it.</div>";
      for (const x of DRL_SPOTS[st.mode]) {
        const cur = manAt(D.field, x), sk = skip.includes(x);
        const tpOf = (m) => { const v = drlTp(D, m); return v < 0 ? "" : " · " + v + " TP"; };
        const opts = '<option value="skip"' + (sk ? " selected" : "") + ">— skip —</option>" + men.filter((m) => m.spot !== "BOX").sort((a, b) => (b === cur) - (a === cur) || drlTp(D, b) - drlTp(D, a)).map((m) => '<option value="' + m.pid + '"' + (!sk && cur === m ? " selected" : "") + ">" + cageEsc(short(m.name)) + " · " + m.spot + tpOf(m) + "</option>").join("");
        h += '<label style="display:flex;align-items:center;gap:6px;margin-top:5px"><b style="width:26px">' + x + '</b><select data-ds="' + x + '" style="flex:1;min-width:0;font:600 11px system-ui,sans-serif;background:#062e22;color:#ecfdf5;border:1px solid #34d399;border-radius:6px;padding:2px 4px">' + opts + '</select><button type="button" data-dn="' + x + '" title="Swap in the freshest man not in the drill" style="flex:none;font:800 11px system-ui,sans-serif;padding:2px 6px;border-radius:6px;cursor:pointer;border:1px solid #34d399;background:#065f46;color:#ecfdf5">🔄</button></label>';
      }
      const rk = (k, t, tip) => '<button type="button" data-dk="' + k + '" title="' + tip + '" style="flex:1;font:800 10.5px system-ui,sans-serif;padding:4px 4px;border-radius:999px;cursor:pointer;border:1.5px solid #fbbf24;' + (st.reps === k ? "background:#fbbf24;color:#1c1300" : "background:transparent;color:#fde68a") + '">' + t + "</button>";
      h += '<div class="hd" style="margin-top:8px;color:#fde68a;letter-spacing:.08em;font-size:10px">REPS</div><div style="display:flex;gap:4px;margin-top:3px">' + rk("", "Both", "Throwing and catching reps, like normal") + rk("arm", "💪 Arm only", "Only throwing reps: catches by the drill men aren't sent, so TP goes into Arm") + rk("glove", "🧤 Glove only", "Only catching reps: throws by the drill men aren't sent, so TP goes into Glove") + "</div>";
      if (st.reps) h += '<div style="margin-top:4px;opacity:.85;font-weight:600">' + (st.reps === "arm" ? "💪 Only throws count for the drill men: their catch reps aren't sent." : "🧤 Only catches count for the drill men: their throw reps aren't sent.") + "</div>";
      if (drlSlots(st).length < 2) h += '<div style="margin-top:6px;color:#fca5a5">Pick at least 2 spots.</div>';
      else if (DRL.why) h += '<div style="margin-top:6px;color:#fde68a">⏳ ' + cageEsc(DRL.why) + "</div>";
    }
    el.innerHTML = h;
  }
  setInterval(() => { try { const D = trainer(); if (D) { drHook(D.field); if (drlGet().mode) { if (!DRL.kickAt || Date.now() - DRL.kickAt > 1000) { DRL.kickAt = Date.now(); drlKick(D); } } else DRL.why = ""; } drlButton(); drlRepsButton(); } catch (_) {} }, 500);
  document.addEventListener("visibilitychange", () => { try { bgTick(); bgButton(); } catch (_) {} });
  // ⏸ One trainer per club (⚙ "onetab", on to start): if the same club's trainer is open in two tabs, only one of them
  // trains, so a club can't train twice at once. The tab that was there first keeps going; the newer one pauses (the
  // field freezes, nothing is sent) and offers "Train here instead", which hands training over and pauses the other.
  // When the training tab closes, a paused tab takes over by itself. Different clubs in different tabs are untouched.
  // Tabs check in every second over a BroadcastChannel, driven by a worker timer so hidden tabs keep checking in.
  const OT = { id: Math.random().toString(36).slice(2) + Date.now().toString(36), since: Date.now(), paused: false, live: true, peers: new Map(), ch: null, w: null, club: 0, wrapped: null };
  const otOn = () => { try { return localStorage.getItem("sbx-onetab") !== "0"; } catch (_) { return true; } };
  const otClub = (D) => { const n = Number(D && (D.teamId || 0)); if (n) return n; try { return Number(new URLSearchParams(location.search).get("team") || 0) || 0; } catch (_) { return 0; } };
  function otWrap(D) {
    if (!D || OT.wrapped === D || typeof D.step !== "function") return;
    const step = D.step; OT.wrapped = D;
    D.step = function (ms) { if (OT.paused) return; return step.call(this, ms); };   // SmallBall's frame loop and Train in Background both come through here
  }
  function otSend(t) { try { OT.ch && OT.ch.postMessage(Object.assign({ id: OT.id, club: OT.club, since: OT.since, owner: !OT.paused && OT.live, at: Date.now() }, t || {})); } catch (_) {} }
  function otOwnerElsewhere() {
    const now = Date.now();
    for (const [id, p] of OT.peers) {
      if (now - p.at > 5000) { OT.peers.delete(id); continue; }
      if (p.club === OT.club && p.owner && (p.since < OT.since || (p.since === OT.since && id < OT.id))) return p;
    }
    return null;
  }
  function otPaint() {
    let b = document.getElementById("sbx-onetab");
    if (!OT.paused) { if (b) b.remove(); return; }
    const host = document.querySelector(".stage-wrap") || document.getElementById("stage") && document.getElementById("stage").parentElement;
    if (!host) return;
    if (!b) {
      b = document.createElement("div"); b.id = "sbx-onetab";
      b.style.cssText = "position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:40;max-width:min(92%,560px);background:rgba(15,26,58,.92);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:10px 14px;font:600 14px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.35)";
      b.innerHTML = '<div>⏸ Paused: this club is training in another tab, so it doesn\'t train twice.</div><button type="button" style="margin:8px 0 4px;font:700 13px system-ui,-apple-system,Segoe UI,sans-serif;padding:6px 14px;border-radius:999px;border:0;background:#facc15;color:#1b1300;cursor:pointer">Train here instead</button><div style="font:400 11px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;opacity:.7">Turn this off in ⚙ Club Kit settings → 🏋️ Training.</div>';
      b.querySelector("button").addEventListener("click", () => {
        // become the oldest claim on this club, so every other tab steps aside and stays aside
        let first = OT.since; for (const p of OT.peers.values()) if (p.club === OT.club && p.since < first) first = p.since;
        OT.paused = false; OT.since = first - 1; otSend({ t: "take" }); otPaint();
      });
      if (getComputedStyle(host).position === "static") host.style.position = "relative";
      host.appendChild(b);
    }
  }
  function otTick() {
    const D = trainer();
    if (!D) { if (OT.paused) { OT.paused = false; otPaint(); } return; }
    otWrap(D);
    const club = otClub(D);
    if (club !== OT.club) { OT.club = club; OT.since = Date.now(); }   // a club switch in this tab counts as opening it now
    if (!otOn() || !club) { if (OT.paused) { OT.paused = false; otPaint(); } otSend({ t: "hb" }); return; }
    // A hidden tab that isn't really training (the browser freezes it; ⏱️ Train in Background off) gives up its claim,
    // so a new trainer for the club isn't left paused behind it for hours (Slip, Dec 6: "none of my men are moving").
    // Back in view it counts as opened now: if another tab took the club meanwhile, this one pauses with Train here instead.
    OT.live = document.visibilityState === "visible" || bgOn();
    if (!OT.live) OT.since = Date.now();
    const other = otOwnerElsewhere();
    if (!OT.paused && other) OT.paused = true;          // someone had this club first: step aside
    else if (OT.paused && !other) OT.paused = false;    // nobody is training it any more: take over
    otSend({ t: "hb" }); otPaint();
  }
  try {
    OT.ch = new BroadcastChannel("sbx-trainer");
    OT.ch.onmessage = (e) => {
      const m = e.data; if (!m || !m.id || m.id === OT.id) return;
      if (m.t === "bye") { OT.peers.delete(m.id); return; }
      OT.peers.set(m.id, { club: m.club, owner: !!m.owner, since: m.since, at: Date.now() });
      if (m.t === "take" && m.club === OT.club && otOn()) { OT.paused = true; otPaint(); otSend({ t: "hb" }); }
    };
    addEventListener("pagehide", () => otSend({ t: "bye" }));
    try { const u = URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},1000)"], { type: "text/javascript" })); OT.w = new Worker(u); OT.w.onmessage = () => { try { otTick(); } catch (_) {} }; } catch (_) { OT.w = null; }
    setInterval(() => { try { otTick(); } catch (_) {} }, 1000);
  } catch (_) {}
  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || !d.sbxAt || e.source !== window) return;
    let out = null;
    try {
      if (d.sbxAt === "project") {
        const v = window.smallballView; if (v && v.project) out = d.pts.map((p) => { const r = v.project(p[0], p[1], p[2] || 0); return [r.x, r.y]; });
      } else if (d.sbxAt === "ready") {
        // Is Practice open in the trainer, with nobody being dragged? (only looks; moves no one)
        const D = trainer();
        out = { ok: !!(D && D.field && (D.field.men || []).length && !D.field.held && !D.drag) };
      } else if (d.sbxAt === "pinall") {
        // 📌 Pin all (Slip, Dec 1): every man on the field list goes on the kit's pin list (a magnet won't move him).
        const D = trainer();
        if (!D || !D.field) out = { ok: false, msg: "Open Practice in the trainer first." };
        else { const s = pinSet(), men = (D.field.men || []).filter((m) => m.pid != null && !m.gone); let n = 0; for (const m of men) if (!s.has(String(m.pid))) { s.add(String(m.pid)); n++; } try { sessionStorage.setItem("sbx-at-pins", JSON.stringify([...s])); } catch (_) {} out = { ok: true, n, all: men.length }; }
      } else if (d.sbxAt === "fieldall") {
        // 🏃 All to field (Slip, Dec 2: the magnet only works on the field now): every resting man goes back out to an
        // empty field spot, his own last spot first, men with TP before men without. Pinned men stay where they are.
        const D = trainer();
        if (!D) out = { ok: false, msg: "Open Practice in the trainer first." };
        else if (D.field.held || D.drag) out = { ok: false, msg: "Let go of whoever you're holding first." };
        else {
          const f = D.field, pins = pinSet(), FS = ["P", "C", "1B", "2B", "SS", "3B", "LF", "CF", "RF"];
          const resting = (f.men || []).filter((m) => !m.gone && m !== f.held && (m.spot === "REST" || m.sat) && !pins.has(String(m.pid)));
          const tp = (m) => { try { return f.fresh ? !!f.fresh(m) : true; } catch (_) { return true; } };
          resting.sort((a, b) => (tp(b) ? 1 : 0) - (tp(a) ? 1 : 0));
          const open = FS.filter((x) => !(f.men || []).some((m) => !m.gone && m.spot === x && !m.sat));
          let n = 0; const used = new Set();
          const go = (m, x) => { try { const r = place(D, m, x); if (r && r.ok) { n++; used.add(m); open.splice(open.indexOf(x), 1); } } catch (_) {} };
          for (const m of resting) { const was = FA.last.get(String(m.pid)); if (was && open.includes(was)) go(m, was); }
          for (const m of resting) { if (used.has(m) || !open.length) continue; go(m, open[0]); }
          D.dirty = true;
          const left = resting.length - n, pinned = (f.men || []).filter((m) => !m.gone && (m.spot === "REST" || m.sat) && pins.has(String(m.pid))).length;
          out = { ok: true, n, left, pinned, msg: resting.length ? (open.length || left ? "" : "") : "Nobody is resting" + (pinned ? " (📌 pinned men stay put)" : "") + "." };
        }
      } else if (d.sbxAt === "restall") {
        // 😴 Everyone to the rest area: the same pick-up-and-set-down as one man, done for each man not already resting.
        const D = trainer();
        if (!D) out = { ok: false, msg: "Open Practice in the trainer first." };
        else if (D.field.held || D.drag) out = { ok: false, msg: "Let go of whoever you're holding first." };
        else {
          // Bench men stay on the bench (Slip, Dec 16: bench players vanished): the bench is already their rest spot (2× rest),
          // and SmallBall's own Rest All skips them too.
          const pins = pinSet(), men = (D.field.men || []).filter((m) => !m.gone && !m.sat && m.spot !== "REST" && m.spot !== "BENCH" && !pins.has(String(m.pid))); pinKit();
          let n = 0, i = 0;
          for (const man of men) {
            const before = new Map(D.field.men.map((a) => [a.pid, a.spot]));
            const xy = { x: REST.x + ((i % 4) - 1.5) * 8, y: REST.y + (Math.floor(i / 4) - 1) * 8 }; i++;
            try { D.field.hold(man); D.field.drop(man, xy.x, xy.y); try { D.benchSwap(before); } catch (_) {} } catch (_) {}
            if (man.sat || man.spot === "REST") n++;
          }
          D.dirty = true;
          const left = (D.field.men || []).filter((m) => !m.gone && !m.sat && m.spot !== "REST" && m.spot !== "BENCH").length, pinned = (D.field.men || []).filter((m) => !m.gone && !m.sat && m.spot !== "REST" && m.spot !== "BENCH" && pins.has(String(m.pid))).length;
          out = { ok: n > 0 || !men.length, n, left, pinned, msg: men.length ? "" : pinned ? "Everyone's resting except your 📌 pinned men." : "Everyone's already resting." };
        }
      } else if (d.sbxAt === "send" || d.sbxAt === "focus") {
        const D = trainer();
        if (!D) out = { ok: false, msg: "Open Practice in the trainer first." };
        else {
          const man = findMan(D.field, d);
          if (!man) out = { ok: false, msg: "Couldn't find " + (d.name || "him") + " in the trainer." };
          else if (D.field.held || D.drag) out = { ok: false, msg: "Let go of whoever you're holding first." };
          else if (d.sbxAt === "focus") { D.field.setFocus(man); D.dirty = true; out = { ok: true }; }
          else {
            // 💎 Infield / 🌳 Outfield (Slip, Dec 21: "SEND BAR SHOULD HAVE ON DECK, pitcher catcher outfield infield"): an open
            // spot there first, else the one whose man has the least TP left (he swaps out, the same as dropping a man on him).
            let sp = d.spot;
            if (sp === "IF" || sp === "OF") {
              const L = (sp === "IF" ? ["1B", "2B", "SS", "3B"] : ["LF", "CF", "RF"]).filter((x) => x !== man.spot);
              const tp = (m) => { try { return +D.link.fitLeft(m.pid) || 0; } catch (_) { return 0; } };
              sp = L.find((x) => !manAt(D.field, x)) || L.slice().sort((x, y) => tp(manAt(D.field, x)) - tp(manAt(D.field, y)))[0];
            }
            out = sp ? place(D, man, sp) : { ok: false, msg: "He's already there." };
          }
        }
      }
    } catch (err) { out = { ok: false, msg: "SmallBall said no: " + (err && err.message || err) }; }
    stFocusPub(); stTpPub();
    window.postMessage({ sbxAtR: d.id, out }, "*");
  });
  // 📌 Pin everyone to start (⚙ "pinall", off to start): the first time a club's trainer opens in this tab, every man on
  // it is pinned (a magnet won't move him; a resting pinned man stays resting). Unpin anyone with 📌 as usual: the kit
  // only does this once per club per tab, so your unpins stick. It only adds to the kit's own pin list.
  setInterval(() => {
    try {
      if (localStorage.getItem("sbx-pinall") !== "1") return;
      const D = trainer(); if (!D || !D.field) return;
      const men = (D.field.men || []).filter((m) => m.pid != null && !m.gone); if (men.length < 9) return;
      const club = Number(D.teamId || 0) || 0, flag = "sbx-pinall-done-" + club;
      if (sessionStorage.getItem(flag)) return;
      const s = new Set((JSON.parse(sessionStorage.getItem("sbx-at-pins") || "[]") || []).map(String));
      for (const m of men) s.add(String(m.pid));
      sessionStorage.setItem("sbx-at-pins", JSON.stringify([...s])); sessionStorage.setItem(flag, "1");
    } catch (_) {}
  }, 1000);
  // 🎮 Fun mode: Batting Cage (a switch beside the other trainer buttons, off to start). While your men take batting
  // practice with the wood bat (A-Bat off), every swing scores: +1 for contact, +2 more for a hard hit, +25 for a home
  // run, and target points when the ball lands on a ring. The rings sit on the fielders' spots, because that's where
  // SmallBall aims batting-practice hits: 1B/3B 10, 2B/SS 20, LF/RF 30, CF 40, and the inner third of a ring doubles.
  // Scores are per 10 swings: each man's swings make rounds of 10, his best round is his high score, and his average
  // is shown per 10 swings, so batting longer doesn't win by itself. Records stay in this browser (localStorage
  // "sbx-cage"); the 🏆 strip over the field opens the leaders and a 📋 brag card to paste in Discord.
  // Read-only: it only watches the swings SmallBall already makes. It never changes the drill, moves anyone or presses
  // anything. Saved as localStorage "sbx-fun" ("1" = on); the ⚙ switch "fun" writes "sbx-fun-btn" to hide the button.
  const FUN = { key: "sbx-fun", sess: new Map(), marks: [], hud: null, cv: null, panel: null, last: null, club: "", recs: null, saveAt: 0, open: false };
  const funShown = () => { try { return localStorage.getItem("sbx-fun-btn") !== "0"; } catch (_) { return true; } };
  const funOn = () => { try { return funShown() && localStorage.getItem(FUN.key) === "1"; } catch (_) { return false; } };
  const CAGE_PTS = { "1B": 10, "3B": 10, "2B": 20, "SS": 20, "LF": 30, "RF": 30, "CF": 40 };
  const CAGE_COL = { 10: "#facc15", 20: "#fb923c", 30: "#38bdf8", 40: "#f43f5e", 60: "#a855f7", 80: "#10b981" };
  const CAGE_R = { 10: 15, 20: 15, 30: 18, 40: 18, 60: 14, 80: 14 };
  const CAGE_DEEP = { LF: 60, CF: 80, RF: 60 }, CAGE_DEEP_FT = 40;   // deep rings 40 ft behind each outfielder: hard to reach (SmallBall aims hits within ~45 ft of a fielder), big points
  const CAGE = { contact: 1, hard: 10, hr: 25, round: 10, ftFrom: 100, ftPer: 10 };   // distance: +1 for every 10 ft past 100 ft (fair balls)
  function cageTargets(f) {
    const out = [];
    for (const s of Object.keys(CAGE_PTS)) {
      let p = null; try { p = f.spotXY({ spot: s, benchAt: -1 }); } catch (_) { p = null; }
      if (p && isFinite(p.x) && isFinite(p.y)) out.push({ spot: s, pts: CAGE_PTS[s], x: p.x, y: p.y, r: CAGE_R[CAGE_PTS[s]] });
      if (p && CAGE_DEEP[s] && isFinite(p.x)) { const d = Math.hypot(p.x, p.y) || 1, k = (d + CAGE_DEEP_FT) / d; out.push({ spot: "Deep " + s, pts: CAGE_DEEP[s], x: p.x * k, y: p.y * k, r: CAGE_R[CAGE_DEEP[s]] }); }
    }
    return out;
  }
  // One batted ball: what it's worth. b.flight.to is where SmallBall has already decided it comes down (feet).
  function cageScore(f, b, hard, hr) {
    const res = { pts: CAGE.contact + (hard ? CAGE.hard : 0), label: hard ? "💪 HARD HIT" : "Contact", hard: !!hard, hr: false, ring: 0, at: null };
    const far = (p) => { const ft = Math.round(Math.hypot(p.x, p.y)); res.ft = ft; const bonus = Math.max(0, Math.floor((ft - CAGE.ftFrom) / CAGE.ftPer)); res.pts += bonus; res.label += " · " + ft + " ft"; };   // the further it goes, the more it counts
    if (hr) { res.hr = true; res.pts += CAGE.hr; res.label = "HOME RUN"; res.at = b.flight && b.flight.to ? { x: b.flight.to.x, y: b.flight.to.y } : null; if (res.at && isFinite(res.at.x)) far(res.at); return res; }
    const to = b && b.flight && b.flight.to; if (!to || !isFinite(to.x)) return res;
    res.at = { x: to.x, y: to.y };
    if (to.y < Math.abs(to.x) - 2) { res.label = "Foul"; res.foul = true; return res; }
    for (const t of cageTargets(f)) {
      const d = Math.hypot(to.x - t.x, to.y - t.y);
      if (d <= t.r / 3) { res.pts += t.pts * 2; res.ring = t.pts; res.label = (res.hard ? "💪 HARD · " : "") + "Bullseye " + t.spot + " ×2"; break; }
      if (d <= t.r) { res.pts += t.pts; res.ring = t.pts; res.label = (res.hard ? "💪 HARD · " : "") + t.spot + " ring"; break; }
    }
    far(to);
    return res;
  }
  // Records: { clubs: { <club>: { <pid>: { n, sw, pts, hr, hard, con, best, bestAt, bestHr } } } }. best = best round of 10.
  function cageRecs() {
    if (!FUN.recs) { try { FUN.recs = JSON.parse(localStorage.getItem("sbx-cage") || "null") || {}; } catch (_) { FUN.recs = {}; } if (!FUN.recs.clubs) FUN.recs.clubs = {}; }
    return FUN.recs;
  }
  function cageSave(now) {
    if (!now && Date.now() - FUN.saveAt < 3000) return;
    FUN.saveAt = Date.now(); try { localStorage.setItem("sbx-cage", JSON.stringify(cageRecs())); } catch (_) {}
  }
  function cageMan(D, m) {
    const club = String(D.teamId || ""), pid = String(m.pid);
    if (FUN.club !== club) { FUN.club = club; FUN.sess = new Map(); FUN.marks = []; FUN.last = null; }
    let s = FUN.sess.get(pid);
    if (!s) { s = { pid, n: m.name, sw: 0, pts: 0, hr: 0, hard: 0, con: 0, rsw: 0, rpts: 0, best: null, rounds: 0 }; FUN.sess.set(pid, s); }
    s.n = m.name;
    const C = cageRecs().clubs[club] || (cageRecs().clubs[club] = {});
    const r = C[pid] || (C[pid] = { n: m.name, sw: 0, pts: 0, hr: 0, hard: 0, con: 0, best: null, bestAt: 0, bestHr: 0 });
    r.n = m.name;
    return { s, r };
  }
  // 🏏 Batting this practice (always on, read-only; ⚙ "batstats" turns it off): every swing and batted ball of the man
  // at bat with the wood bat. Kept in this tab's sessionStorage "sbx-bat" for the Asst. Trainer (cards, Send bar, the
  // 🏏 Batting list): swings, fair balls (the live average = fair balls per swing), hard hits, home runs, distances.
  const BAT = { club: "", men: {}, v: 0, saveAt: 0, dirty: false, flash: null, el: null };
  const batOn = () => { try { return localStorage.getItem("sbx-batstats") !== "0"; } catch (_) { return true; } };
  try { const o = JSON.parse(sessionStorage.getItem("sbx-bat") || "null"); if (o && o.men) { BAT.club = String(o.club || ""); BAT.men = o.men; BAT.v = +o.v || 0; } } catch (_) {}
  function batMan(D, m) {
    const club = String(D.teamId || ""); if (BAT.club !== club) { BAT.club = club; BAT.men = {}; }
    const k = String(m.pid), x = BAT.men[k] || (BAT.men[k] = { n: m.name, sw: 0, fair: 0, con: 0, hard: 0, hr: 0, ftSum: 0, ftN: 0, long: 0, last: 0, at: 0 });
    x.n = m.name; return x;
  }
  function batSave(force) {
    if (!force && Date.now() - BAT.saveAt < 700) { BAT.dirty = true; return; }
    BAT.v++; BAT.saveAt = Date.now(); BAT.dirty = false;
    try { sessionStorage.setItem("sbx-bat", JSON.stringify({ club: BAT.club, v: BAT.v, last: BAT.lastPid || "", box: BAT.boxPid || "", men: BAT.men })); } catch (_) {}
  }
  setInterval(() => { try { if (BAT.dirty) batSave(true); } catch (_) {} }, 800);
  // who is in the batter's box right now (the Asst. Trainer's 🏏 Batting board follows him)
  setInterval(() => { try { const D = trainer(); const m = D && D.field && (D.field.men || []).find((x) => x.spot === "BOX" && !x.gone); const pid = m && batOn() ? String(m.pid) : ""; if (pid !== (BAT.boxPid || "")) { BAT.boxPid = pid; if (m && D) batMan(D, m); batSave(true); } } catch (_) {} }, 500);
  function batSwing(D, m) { if (!batOn()) return; batMan(D, m).sw++; BAT.lastPid = String(m.pid); batSave(); }
  function batHit(D, b, hard, m, hr) {
    if (!batOn()) return;
    const x = batMan(D, m), to = b && b.flight && b.flight.to;
    x.con++; if (hard) x.hard++; if (hr) x.hr++; BAT.lastPid = String(m.pid);
    let ft = 0, foul = false;
    if (to && isFinite(to.x) && isFinite(to.y)) { foul = !hr && to.y < Math.abs(to.x) - 2; ft = Math.round(Math.hypot(to.x, to.y)); }
    if (!foul) { x.fair++; if (ft) { x.ftSum += ft; x.ftN++; x.last = ft; x.at = Date.now(); if (ft > x.long) x.long = ft; } }
    BAT.flash = { n: m.name, ft, hr, foul, hard: !!hard, at: Date.now() };
    batSave();
  }
  // a small flash at the bottom left of the open field after each hit (the 🎮 Hitting Derby has its own)
  function batFlash() {
    const F = BAT.flash, show = F && batOn() && !funOn() && trainer() && Date.now() - F.at < 3500;
    let el = BAT.el;
    if (!show) { if (el) { el.remove(); BAT.el = null; } return; }
    if (!el || !el.isConnected) { el = BAT.el = document.createElement("div"); el.id = "sbx-batflash"; el.style.cssText = "position:fixed;z-index:9990;pointer-events:none;font:800 13px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;color:#fff;background:rgba(6,24,46,.88);border:2px solid #38bdf8;border-radius:10px;padding:5px 10px;box-shadow:0 4px 14px rgba(0,0,0,.4);text-shadow:0 1px 2px #000;white-space:nowrap"; document.body.appendChild(el); }
    const t = "🏏 " + short(F.n) + " · " + (F.foul ? "foul" : F.ft ? F.ft + " ft" : "in play") + (F.hr ? " · 💥 HOME RUN" : F.hard ? " · hard hit" : "");
    if (el.textContent !== t) el.textContent = t;
    const fr = typeof derbyFree === "function" ? derbyFree() : null;
    if (fr) { const L = fr.left + 8 + "px", B = Math.max(4, innerHeight - fr.bottom + 8) + "px"; if (el.style.left !== L) el.style.left = L; if (el.style.bottom !== B) el.style.bottom = B; }
    el.style.opacity = String(Math.min(1, (3500 - (Date.now() - F.at)) / 600));
  }
  (function batLoop() { requestAnimationFrame(batLoop); try { batFlash(); } catch (_) {} })();
  function cageSwing(D, m) {
    const { s, r } = cageMan(D, m);
    if (s.rsw >= CAGE.round) { if (!s.rdone) cageRound(s, r); s.rsw = 0; s.rpts = 0; s.rdone = false; }   // the 11th swing starts a new round
    s.sw++; s.rsw++; r.sw++;
    FUN.last = { pid: s.pid, at: Date.now(), res: null };
    if (s.rsw === CAGE.round) setTimeout(() => { if (s.rsw === CAGE.round && !s.rdone) cageRound(s, r); }, 1500);   // the 10th swing's ball lands first
    cageSave();
  }
  function cageRound(s, r) {
    if (s.rsw !== CAGE.round || s.rdone) return;
    s.rdone = true; s.rounds++;
    if (s.best == null || s.rpts > s.best) s.best = s.rpts;
    if (r.best == null || s.rpts > r.best) { r.best = s.rpts; r.bestAt = Date.now(); FUN.flashRec = { n: s.n, pts: s.rpts, at: Date.now() }; }
    cageSave(true);
  }
  function cageHit(D, f, b, hard, m, hr) {
    const { s, r } = cageMan(D, m);
    const res = cageScore(f, b, hard, hr);
    s.pts += res.pts; s.rpts += res.pts; s.con++; r.pts += res.pts; r.con++;
    if (res.hard) { s.hard++; r.hard++; }
    if (res.hr) { s.hr++; r.hr++; }
    if (res.ft && !res.foul && !(s.long >= res.ft)) s.long = res.ft;
    res.pid = s.pid; res.t = Date.now();
    FUN.last = { pid: s.pid, at: Date.now(), res };
    if (res.at) { FUN.marks.push(res); if (FUN.marks.length > 12) FUN.marks.shift(); }
    cageSave();
  }
  function funHook(f) {
    const P = f && Object.getPrototypeOf(f);
    if (!P || P.__sbxFun || typeof P.hitBall !== "function") return;
    P.__sbxFun = true;
    const hit = P.hitBall;
    P.hitBall = function (b, hard, man, ...more) {
      const of = b && b.overFence;   // balls are reused, so a home run is a NEW overFence set by this hit
      const r = hit.call(this, b, hard, man, ...more);
      try { const D = trainer(); if (D && D.field === this && !this.abat && b && b.kind === "bp" && man && man.pid != null) { const hr = !!(b.overFence && b.overFence !== of); batHit(D, b, hard, man, hr); try { chalkHit(b, hard, hr); } catch (_) {} if (funOn()) cageHit(D, this, b, hard, man, hr); } } catch (_) {}
      return r;
    };
    if (typeof P.batRep === "function") {
      const rep = P.batRep;
      P.batRep = function (man, ...more) {
        const r = rep.call(this, man, ...more);
        try { const D = trainer(); if (D && D.field === this && !this.abat && man && man.pid != null && man.spot === "BOX") { batSwing(D, man); if (funOn()) cageSwing(D, man); } } catch (_) {}
        return r;
      };
    }
  }
  const cageAvg = (o) => (o && o.sw ? Math.round(o.pts * CAGE.round / o.sw) : 0);
  const cageEsc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function funButton() {
    const have = document.getElementById("sbx-fun");
    if (!funShown()) { if (have) have.remove(); return; }
    // after whichever kit button is last in the row (⏩ Speed moves between Train in Background and Keep Player at Pitcher)
    const row = ["sbx-nochase", "sbx-bumprest", "sbx-bgtrain", "sbx-speed", "sbx-keepp"].map((i) => document.getElementById(i)).filter(Boolean);
    const after = row.sort((x, y) => (x.compareDocumentPosition(y) & 4 ? -1 : 1)).pop() || document.getElementById("pr-fb");
    if (!after || !after.parentElement) return;
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-fun"; b.type = "button"; b.textContent = "🎮 Fun mode";
      b.addEventListener("click", () => { try { localStorage.setItem(FUN.key, funOn() ? "0" : "1"); } catch (_) {} funButton(); });
    }
    kitPlace(b);
    const v = String(funOn());
    if (b.getAttribute("aria-pressed") !== v) {
      b.setAttribute("aria-pressed", v);
      b.title = v === "true" ? "🎮 Fun mode (Batting Cage) is ON: every swing in batting practice scores (contact +1, hard hit +10, home run +25, +1 for every 10 ft a fair ball goes past 100 ft, plus the ring a ball lands on: 1B/3B 10, 2B/SS 20, LF/RF 30, CF 40, deep LF/RF 60, deep CF 80, bullseye ×2). Scores are per 10 swings. Tap the strip over the field for the leaders and a brag card. It only watches: it never changes the drill. Click to turn it off."
        : "🎮 Fun mode is off. Click to turn on the Batting Cage: your men's batting practice swings score points (per 10 swings), with rings on the field, high scores for every man and a brag card for Discord. It only watches: it never changes the drill.";
    }
  }
  // The strip over the field: the batter, his round and average, the last ball, and the club's best round.
  function funHud(D) {
    const host = document.querySelector(".stage-wrap") || (document.getElementById("stage") && document.getElementById("stage").parentElement);
    if (!host) return;
    let h = FUN.hud;
    if (!h || !h.isConnected) {
      h = FUN.hud = document.createElement("div"); h.id = "sbx-cage";
      h.style.cssText = "position:fixed;left:8px;top:8px;z-index:9990;max-width:calc(100% - 16px);font:800 13px/1.25 system-ui,-apple-system,Segoe UI,sans-serif;color:#fff;background:linear-gradient(180deg,#0b2545,#06182e);border:3px solid #f97316;border-radius:14px;padding:5px 12px 6px;box-shadow:0 6px 20px rgba(0,0,0,.5),inset 0 0 0 1px rgba(250,204,21,.35);text-shadow:0 1px 2px #000;cursor:pointer;user-select:none;white-space:nowrap;overflow:hidden";
      h.title = "⚾ Hitting Derby: tap for the leaders and a brag card";
      h.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (document.getElementById("inv")) { FUN.open = !FUN.open; funPanel(D); return; } FUN.lbShow = !FUN.lbShow; FUN.lbAt = 0; if (!FUN.lbShow && FUN.open) { FUN.open = false; funPanel(D); } });   // with an Inventory column the leaders live there, so a tap opens the records
      if (getComputedStyle(host).position === "static") host.style.position = "relative";
      document.body.appendChild(h);   // fixed, so it can steer clear of the Trainer Board and the side boards
    }
    const f = D.field;
    const head = `<div style="font:900 11px/1 system-ui,sans-serif;letter-spacing:.2em;color:#fdba74;text-align:center;margin-bottom:4px">⚾ HITTING DERBY ⚾ <span style="opacity:.45;letter-spacing:0">${document.getElementById("inv") ? "" : FUN.lbShow ? "▴" : "▾"}</span></div>`;
    const put = (html) => { if (h.innerHTML !== html) h.innerHTML = html; };
    if (f.abat) { put(head + `<div style="color:#fde68a;text-align:center">A-Bat is on: the Derby scores the wood bat. Turn A-Bat off to play.</div>`); return; }
    const bat = (f.men || []).find((m) => m.spot === "BOX" && !m.gone);
    const s = bat && FUN.sess.get(String(bat.pid));
    const C = cageRecs().clubs[String(D.teamId || "")] || {};
    let top = null; for (const k in C) if (C[k].best != null && (!top || C[k].best > top.best)) top = C[k];
    const L = FUN.last && FUN.last.res && Date.now() - FUN.last.res.t < 6000 ? FUN.last.res : null;
    const rec = FUN.flashRec && Date.now() - FUN.flashRec.at < 8000 ? FUN.flashRec : null;
    const cell = (lab, val, size, col) => `<div style="text-align:center;padding:0 9px"><div style="font:800 9.5px/1 system-ui,sans-serif;letter-spacing:.12em;opacity:.7">${lab}</div><div style="font:900 ${size}px/1.15 ui-monospace,Menlo,Consolas,monospace;color:${col}">${val}</div></div>`;
    const sep = `<div style="width:1px;align-self:stretch;background:rgba(255,255,255,.18)"></div>`;
    const sw = s ? s.rsw : 0;
    const pips = Array.from({ length: CAGE.round }, (_, i) => `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;margin:0 1px;background:${i < sw ? "#facc15" : "rgba(255,255,255,.22)"}"></span>`).join("");
    let row;
    if (!bat) row = `<div style="text-align:center;opacity:.85;padding:2px 6px">Put a man at bat to start his round of ${CAGE.round} swings</div>`;
    else row = `<div style="display:flex;align-items:center;justify-content:center">` +
      cell("AT BAT", cageEsc(short(bat.name)), 15, "#fff") + sep +
      cell("ROUND", s ? s.rpts : 0, 28, "#facc15") + sep +
      `<div style="text-align:center;padding:0 9px"><div style="font:800 9.5px/1 system-ui,sans-serif;letter-spacing:.12em;opacity:.7">SWING ${sw}/${CAGE.round}</div><div style="margin-top:5px">${pips}</div></div>` + sep +
      cell("AVG /10", s && s.sw ? cageAvg(s) : "–", 17, "#fff") +
      (top ? sep + cell("🏆 CLUB BEST", `${top.best} <small style="font:700 11px system-ui,sans-serif;opacity:.8">${cageEsc(short(top.n))}</small>`, 17, "#86efac") : "") + `</div>`;
    let flash = "";
    if (rec) flash = `<div style="text-align:center;margin-top:4px;font:900 15px/1.2 system-ui,sans-serif;color:#86efac">🏆 NEW CLUB BEST: ${cageEsc(short(rec.n))} ${rec.pts}!</div>`;
    else if (L) flash = `<div style="text-align:center;margin-top:4px;font:900 15px/1.2 system-ui,sans-serif;color:${L.foul ? "#cbd5e1" : "#facc15"}">+${L.pts} ${cageEsc(L.label)}</div>`;
    put(head + row + flash);
    if (!FUN.lbAt || Date.now() - FUN.lbAt > 400) { FUN.lbAt = Date.now(); derbyBoard(D, host); }
    const fr = derbyFree();
    if (fr) {
      const L = fr.left + 8 + "px", T = fr.top + 8 + "px", MW = Math.max(160, fr.right - fr.left - 16) + "px";   // top left of the open field, so the HITTING DERBY banner stays in view
      if (h.style.left !== L) h.style.left = L; if (h.style.top !== T) h.style.top = T; if (h.style.maxWidth !== MW) h.style.maxWidth = MW;
      const HB = h.getBoundingClientRect().bottom;
      if (FUN.lb && FUN.lb.parentElement === document.body) { const LT = HB + 6 + "px"; if (FUN.lb.style.left !== L) FUN.lb.style.left = L; if (FUN.lb.style.top !== LT) FUN.lb.style.top = LT; }
      if (FUN.panel) { const PT = (FUN.lb && FUN.lb.parentElement === document.body ? FUN.lb.getBoundingClientRect().bottom : HB) + 6 + "px"; if (FUN.panel.style.left !== L) FUN.panel.style.left = L; if (FUN.panel.style.top !== PT) FUN.panel.style.top = PT; }
    }
  }
  // The open part of the field: the stage minus the kit's Trainer Board (#sbx-tb, across the top) and side boards
  // (#sbx-tbl / #sbx-tbr, .sbx-rail) that sit over it, so the Derby scoreboard and leaders are never hidden under them.
  function derbyFree() {
    const st = document.getElementById("stage"); if (!st) return null;
    const S = st.getBoundingClientRect(); if (S.width < 50 || S.height < 50) return null;
    const f = { left: S.left, top: S.top, right: S.right, bottom: S.bottom };
    for (const o of document.querySelectorAll("#sbx-tb, .sbx-tbs, .sbx-rail, #sbx-dock, #sbx-selbug")) {
      const cs = getComputedStyle(o); if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) continue;
      const r = o.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
      const w = Math.min(r.right, S.right) - Math.max(r.left, S.left), hh = Math.min(r.bottom, S.bottom) - Math.max(r.top, S.top);
      if (w <= 0 || hh <= 0) continue;
      if (w >= S.width * 0.45 && r.top <= S.top + 30) f.top = Math.max(f.top, r.bottom);
      else if (w >= S.width * 0.45 && r.bottom >= S.bottom - 30) f.bottom = Math.min(f.bottom, r.top);
      else if (hh >= S.height * 0.35) { if (r.left + r.width / 2 > S.left + S.width / 2) f.right = Math.min(f.right, r.left); else f.left = Math.max(f.left, r.right); }
    }
    if (f.right - f.left < 120 || f.bottom - f.top < 80) return { left: S.left, top: S.top, right: S.right, bottom: S.bottom };
    return f;
  }
  // 🏆 Derby Leaders: in SmallBall's Inventory column while Fun mode is on (or under the scoreboard on a tap),
  // with 📋 Share (copies it for Discord) and ↺ New derby. Only this practice: nothing is kept long term here.
  function derbyRows() {
    return [...FUN.sess.values()].filter((x) => x.sw).sort((a, b) => (b.best ?? -1) - (a.best ?? -1) || b.rpts - a.rpts || b.pts - a.pts);
  }
  function derbyCard(D) {
    const club = (document.querySelector(".sn-club") && document.querySelector(".sn-club").textContent.trim()) || ("Club #" + (D.teamId || ""));
    const medal = ["🥇", "🥈", "🥉"];
    const lines = derbyRows().slice(0, 9).map((x, i) => `${medal[i] || (i + 1) + "."} ${short(x.n)} · ` + (x.best != null ? `best round ${x.best}` : `${x.rpts} so far (${x.rsw}/${CAGE.round})`) + (x.hard ? ` · ${x.hard} hard` : "") + (x.hr ? ` · ${x.hr} HR` : "") + (x.long ? ` · longest ${x.long} ft` : ""));
    const day = new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return [`⚾ **Hitting Derby** · ${club} · ${day}`, ...(lines.length ? lines : ["(nobody has swung yet)"]), "Club Kit Fun modes · <https://slipnsliders.github.io/smallball-tools/fun/>"].join("\n");
  }
  function derbyBoard(D, host) {
    // While Fun mode is on, the leaders sit at the top of SmallBall's 🎟️ Inventory column (#inv), with the tickets still
    // showing under them; 🎟️ hides the leaders and a pill brings them back. Without that column they drop open under the scoreboard (tap it).
    const inv = document.getElementById("inv"), inInv = !!inv && !FUN.invPeek;
    if (inv) {
      if (!document.getElementById("sbx-derby-inv-css")) { const st = document.createElement("style"); st.id = "sbx-derby-inv-css"; st.textContent = "#inv.sbx-derby-on>#inv-code,#inv.sbx-derby-on>#inv-code-msg,#inv.sbx-derby-on>#inv-gift{display:none!important}#inv.sbx-derby-on>#sbx-derby-lb{flex:0 1 auto;max-height:55%;overflow:auto;margin-bottom:8px}"; (document.head || document.body).appendChild(st); }
      inv.classList.toggle("sbx-derby-on", inInv);
      let pk = document.getElementById("sbx-inv-peek");
      if (!inInv) {
        if (!pk) { pk = document.createElement("button"); pk.type = "button"; pk.id = "sbx-inv-peek"; pk.textContent = "🏆 Derby leaders"; pk.title = "Back to the Hitting Derby leaders"; pk.style.cssText = "display:block;width:100%;margin:0 0 8px;font:800 11px system-ui,sans-serif;padding:6px 8px;border-radius:999px;border:2px solid #f97316;background:#0b2545;color:#fed7aa;cursor:pointer"; pk.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); FUN.invPeek = false; FUN.lbAt = 0; }); }
        if (inv.firstChild !== pk) inv.insertBefore(pk, inv.firstChild);
      } else if (pk) pk.remove();
    }
    if (inv ? !inInv : !FUN.lbShow) { if (FUN.lb) { FUN.lb.remove(); FUN.lb = null; } return; }
    let el = FUN.lb;
    if (!el || !el.isConnected) {
      el = FUN.lb = document.createElement("div"); el.id = "sbx-derby-lb";
      for (const ev of ["pointerdown", "mousedown", "touchstart"]) el.addEventListener(ev, (e) => e.stopPropagation());
      el.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        const a = e.target.closest("[data-d]"); if (!a) return;
        const c = a.getAttribute("data-d");
        if (c === "new") { FUN.sess = new Map(); FUN.marks = []; FUN.last = null; FUN.lbAt = 0; return; }
        if (c === "min") { FUN.lbShow = false; FUN.lbAt = 0; if (FUN.open) { FUN.open = false; funPanel(D); } derbyBoard(D, host); return; }
        if (c === "peek") { FUN.invPeek = true; FUN.lbAt = 0; derbyBoard(D, host); return; }
        if (c === "rec") { FUN.open = !FUN.open; funPanel(D); return; }
        if (c === "share") {
          const t = derbyCard(D), done = () => { a.textContent = "✅ Copied"; FUN.lbHold = Date.now() + 1800; };
          const fallback = () => { const ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;left:-9999px"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (_) {} ta.remove(); };
          try { navigator.clipboard.writeText(t).then(done, fallback); } catch (_) { fallback(); }
        }
      });
    }
    if (inInv) { if (el.parentElement !== inv || inv.firstChild !== el) inv.insertBefore(el, inv.firstChild); }
    else if (el.parentElement !== document.body) document.body.appendChild(el);
    if (FUN.lbHold && Date.now() < FUN.lbHold) return;   // let "✅ Copied" show
    const look = ";font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-weight:700;line-height:1.3;color:#fff;background:rgba(6,24,46,.94);border:2px solid #f97316;border-radius:12px;padding:6px 8px;box-shadow:0 4px 16px rgba(0,0,0,.35);text-shadow:0 1px 2px #000;user-select:none;box-sizing:border-box";
    if (inInv) el.style.cssText = "position:relative;width:100%;font-size:11px" + look;
    else { const fr = derbyFree(), narrow = fr ? fr.right - fr.left < 760 : host.clientWidth < 760; el.style.cssText = "position:fixed;z-index:9990;left:" + (el.style.left || "8px") + ";top:" + (el.style.top || "8px") + ";" + (narrow ? "width:min(270px,62vw);font-size:10.5px" : "width:270px;font-size:11.5px") + look; }
    const rows = derbyRows(), medal = ["🥇", "🥈", "🥉"];
    const btn = "font:800 10.5px system-ui,sans-serif;padding:3px 8px;border-radius:999px;border:1.5px solid #f97316;background:transparent;color:#fed7aa;cursor:pointer";
    let html = `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b style="color:#fdba74;letter-spacing:.1em;font-size:10.5px">🏆 DERBY LEADERS</b>` + (inInv ? "" : `<span style="opacity:.6;font-size:9.5px">this practice</span>`) +
      (inInv ? `<span data-d="peek" title="Show your tickets (a 🏆 button brings the leaders back)" style="margin-left:auto;cursor:pointer;opacity:.85;padding:0 2px">🎟️</span>` : `<span data-d="min" title="Close the leaders (tap the scoreboard to open them again)" style="margin-left:auto;cursor:pointer;opacity:.75;padding:0 2px">✕</span>`) + `</div>`;
    if (!rows.length) html += `<div style="opacity:.75;margin:4px 0 2px">Nobody has swung yet. Best round of ${CAGE.round} swings wins.</div>`;
    else if (inInv) html += rows.slice(0, 10).map((x, i) => `<div style="display:flex;gap:5px;align-items:baseline;margin-top:4px"><span style="width:16px;flex:none">${medal[i] || i + 1}</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${cageEsc(short(x.n))}</span><b style="color:#facc15;font-weight:900">${x.best ?? "–"}</b></div>` +
      `<div style="margin-left:21px;font-size:9.5px;opacity:.75;font-weight:600">now ${x.rpts} (${x.rsw}/${CAGE.round})` + (x.hard ? ` · ${x.hard} hard` : "") + (x.hr ? ` · ${x.hr} HR` : "") + (x.long ? ` · ${x.long}′` : "") + `</div>`).join("");
    else html += `<table style="width:100%;border-collapse:collapse;margin-top:3px"><tr style="color:#fdba74;font-size:9.5px;letter-spacing:.06em"><td></td><td>MAN</td><td style="text-align:right">BEST</td><td style="text-align:right">NOW</td><td style="text-align:right">HARD</td><td style="text-align:right">HR</td><td style="text-align:right">LONG</td></tr>` +
      rows.slice(0, 8).map((x, i) => `<tr><td style="width:18px">${medal[i] || i + 1}</td><td style="max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${cageEsc(short(x.n))}</td><td style="text-align:right;color:#facc15;font-weight:900">${x.best ?? "–"}</td><td style="text-align:right;opacity:.85">${x.rpts}<small style="opacity:.6"> ${x.rsw}/${CAGE.round}</small></td><td style="text-align:right">${x.hard || ""}</td><td style="text-align:right">${x.hr || ""}</td><td style="text-align:right;opacity:.85">${x.long ? x.long + "′" : ""}</td></tr>`).join("") + `</table>`;
    html += `<div style="display:flex;gap:5px;margin-top:6px;flex-wrap:wrap"><button type="button" data-d="share" style="${btn}" title="Copy these leaders for Discord">📋 Share</button><button type="button" data-d="new" style="${btn}" title="Start a new derby (clears this practice's leaders)">↺ New</button><button type="button" data-d="rec" style="${btn}" title="Club records kept on this device, and the club brag card">📜 Records</button></div>`;
    if (el.innerHTML !== html && !kpHeld(el)) el.innerHTML = html;
  }
  function cageCard(D) {
    const C = cageRecs().clubs[String(D.teamId || "")] || {};
    const club = (document.querySelector(".sn-club") && document.querySelector(".sn-club").textContent.trim()) || ("Club #" + (D.teamId || ""));
    const rows = Object.values(C).filter((r) => r.best != null).sort((a, b) => b.best - a.best).slice(0, 5);
    const medal = ["🥇", "🥈", "🥉", "4.", "5."];
    const lines = rows.map((r, i) => `${medal[i]} ${short(r.n)} · best round ${r.best} · avg ${cageAvg(r)}/10 · ${r.hr} HR`);
    return [`⚾ **Hitting Derby** · ${club}`, ...(lines.length ? lines : ["(no full rounds of 10 swings yet)"]), "Club Kit Fun modes · <https://slipnsliders.github.io/smallball-tools/fun/>"].join("\n");
  }
  function funPanel(D) {
    let p = FUN.panel;
    if (!FUN.open) { if (p) p.remove(); FUN.panel = null; return; }
    if (!p || !p.isConnected) {
      p = FUN.panel = document.createElement("div"); p.id = "sbx-cage-p";
      p.style.cssText = "position:fixed;left:8px;top:44px;z-index:9991;width:min(560px,calc(100vw - 16px));max-height:70%;overflow:auto;font:600 12.5px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;color:#e2e8f0;background:rgba(8,20,38,.96);border:2px solid #f97316;border-radius:12px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.5)";
      p.addEventListener("click", (e) => {
        e.stopPropagation();
        const a = e.target.closest("[data-c]"); if (!a) return;
        const c = a.getAttribute("data-c");
        if (c === "x") { FUN.open = false; funPanel(D); return; }
        if (c === "copy") {
          const t = cageCard(D), done = () => { a.textContent = "✅ Copied"; setTimeout(() => { a.textContent = "📋 Copy brag card"; }, 1800); };
          try { navigator.clipboard.writeText(t).then(done, () => { fallback(); }); } catch (_) { fallback(); }
          function fallback() { const ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;left:-9999px"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (_) {} ta.remove(); }
        }
        if (c === "new") { FUN.sess = new Map(); FUN.marks = []; FUN.last = null; funPanel(D); }
      });
      const host = FUN.hud && FUN.hud.parentElement; if (!host) return;
      host.appendChild(p);
    }
    const C = cageRecs().clubs[String(D.teamId || "")] || {};
    const sess = [...FUN.sess.values()].filter((s) => s.sw).sort((a, b) => (b.best ?? -1) - (a.best ?? -1) || cageAvg(b) - cageAvg(a));
    const recs = Object.values(C).filter((r) => r.sw).sort((a, b) => (b.best ?? -1) - (a.best ?? -1) || cageAvg(b) - cageAvg(a)).slice(0, 12);
    const th = "text-align:left;padding:3px 6px;color:#fdba74;font-weight:800;border-bottom:1px solid #334155", td = "padding:3px 6px;border-bottom:1px solid #1e293b";
    const tbl = (rows, sessCol) => rows.length ? `<table style="width:100%;border-collapse:collapse"><tr><th style="${th}">Man</th><th style="${th}">Best round</th><th style="${th}">Avg /10</th><th style="${th}">Swings</th><th style="${th}">Hard %</th><th style="${th}">HR</th></tr>` +
      rows.map((r) => `<tr><td style="${td}">${cageEsc(short(r.n))}</td><td style="${td};color:#facc15;font-weight:800">${r.best ?? "–"}</td><td style="${td}">${cageAvg(r)}</td><td style="${td}">${r.sw}${sessCol && r.rsw && r.rsw < CAGE.round ? ` <small style="opacity:.6">(${r.rsw}/10)</small>` : ""}</td><td style="${td}">${r.con ? Math.round(r.hard * 100 / r.con) : 0}%</td><td style="${td}">${r.hr}</td></tr>`).join("") + "</table>"
      : `<p style="margin:4px 0;opacity:.75">Nobody yet.</p>`;
    const btn = "font:800 12px system-ui,sans-serif;padding:5px 10px;border-radius:999px;border:2px solid #f97316;background:transparent;color:#fed7aa;cursor:pointer;margin-right:6px";
    p.innerHTML = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><b style="font-size:14px;color:#fff">⚾ Hitting Derby</b><span style="opacity:.7">rounds of 10 swings · contact +1 · hard hit +10 · HR +25 · +1 per 10 ft past 100 ft · rings 10–40, deep rings 60–80, bullseye ×2</span><span data-c="x" style="margin-left:auto;cursor:pointer;opacity:.7;font-size:16px">✕</span></div>` +
      `<div style="margin:6px 0 2px;font-weight:800;color:#fff">This practice</div>${tbl(sess, true)}` +
      `<div style="margin:10px 0 2px;font-weight:800;color:#fff">🏆 Club records <small style="opacity:.6;font-weight:600">(this browser)</small></div>${tbl(recs, false)}` +
      `<div style="margin-top:10px"><button type="button" data-c="copy" style="${btn}">📋 Copy brag card</button><button type="button" data-c="new" style="${btn}" title="Start this practice's table over (club records stay)">↺ New practice</button></div>`;
  }
  // Rings and landing marks drawn over the field, from SmallBall's own map of the park (smallballView.project).
  function funDraw(D) {
    const V = window.smallballView, st = document.getElementById("stage"), ov = document.getElementById("overlay");
    if (!V || !V.project || !st) return;
    let c = FUN.cv;
    if (!c || !c.isConnected) { c = FUN.cv = document.createElement("canvas"); c.id = "sbx-cage-cv"; c.style.cssText = "position:fixed;pointer-events:none;z-index:30;left:0;top:0"; document.body.appendChild(c); }
    const r = st.getBoundingClientRect(), OW = (ov && ov.width) || 1160, OH = (ov && ov.height) || 730, dpr = Math.min(2, window.devicePixelRatio || 1);
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", display: "" });
    const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const g = c.getContext("2d"); g.clearRect(0, 0, W, H);
    const k = W / OW, ky = H / OH, P = (x, y) => { const q = V.project(x, y, 0); return { x: q.x * k, y: q.y * ky }; };
    derbyBanner(g, P, dpr);
    if (D.field.abat) return;
    const flat = (() => { const a = P(0, 0), b = P(0, 100); return Math.max(.2, Math.min(1, Math.abs(a.y - b.y) / Math.abs(P(100, 0).x - a.x || 1))); })();
    g.save();
    for (const t of cageTargets(D.field)) {
      const p = P(t.x, t.y), rx = Math.abs(P(t.x + t.r, t.y).x - p.x), ry = rx * flat, col = CAGE_COL[t.pts];
      g.globalAlpha = .5; g.fillStyle = col; g.beginPath(); g.ellipse(p.x, p.y, rx, ry, 0, 0, 7); g.fill();
      g.globalAlpha = .9; g.fillStyle = "#fff"; g.beginPath(); g.ellipse(p.x, p.y, rx * .66, ry * .66, 0, 0, 7); g.fill();
      g.fillStyle = col; g.beginPath(); g.ellipse(p.x, p.y, rx / 3, ry / 3, 0, 0, 7); g.fill();
      g.globalAlpha = 1; g.font = `900 ${Math.round(13 * dpr)}px system-ui,sans-serif`; g.textAlign = "center"; g.lineWidth = 3 * dpr; g.strokeStyle = "rgba(0,0,0,.8)"; g.fillStyle = "#fff";
      g.strokeText(String(t.pts), p.x, p.y - ry - 4 * dpr); g.fillText(String(t.pts), p.x, p.y - ry - 4 * dpr);
    }
    const now = Date.now();
    FUN.marks = FUN.marks.filter((m) => now - m.t < 7000);
    for (const m of FUN.marks) {
      const age = (now - m.t) / 1000, p = P(m.hr ? Math.max(-400, Math.min(400, m.at.x)) : m.at.x, m.hr ? Math.min(m.at.y, 380) : m.at.y);
      const col = m.hr ? "#22c55e" : m.foul ? "#e5e7eb" : m.ring ? CAGE_COL[m.ring] : "#facc15";
      g.globalAlpha = Math.max(.3, 1 - age / 7); g.fillStyle = col; g.strokeStyle = "#000"; g.lineWidth = 2 * dpr;
      g.beginPath(); g.arc(p.x, p.y, 6 * dpr, 0, 7); g.fill(); g.stroke();
      if (age < 2.5) {
        g.globalAlpha = age < 1.8 ? 1 : (2.5 - age) / .7; g.font = `900 ${Math.round(20 * dpr)}px system-ui,sans-serif`; g.textAlign = "center";
        g.lineWidth = 4 * dpr; g.strokeStyle = "rgba(0,0,0,.85)"; g.fillStyle = col; const y = p.y - (14 + age * 12) * dpr, t = (m.hr ? "HR! +" : m.hard ? "HARD +" : "+") + m.pts;
        g.strokeText(t, p.x, y); g.fillText(t, p.x, y);
      }
    }
    g.restore();
  }
  // ⚾ HITTING DERBY banner hung over the center-field wall (just past the 396 ft fence on SmallBall's own map)
  function derbyBanner(g, P, dpr) {
    const l = P(-64, 402), r = P(64, 402), w = r.x - l.x;
    if (!(w > 40)) return;
    const h = Math.max(16 * dpr, w * 0.16), cx = (l.x + r.x) / 2, cy = (l.y + r.y) / 2 - h * 0.5, n = h * 0.42;
    g.save();
    g.beginPath();   // a pennant: notched tails on both ends
    g.moveTo(cx - w / 2, cy - h / 2); g.lineTo(cx + w / 2, cy - h / 2); g.lineTo(cx + w / 2 - n, cy); g.lineTo(cx + w / 2, cy + h / 2);
    g.lineTo(cx - w / 2, cy + h / 2); g.lineTo(cx - w / 2 + n, cy); g.closePath();
    g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 6 * dpr; g.shadowOffsetY = 2 * dpr;
    const gr = g.createLinearGradient(0, cy - h / 2, 0, cy + h / 2); gr.addColorStop(0, "#123a6b"); gr.addColorStop(1, "#071a33");
    g.fillStyle = gr; g.fill(); g.shadowColor = "transparent";
    g.lineWidth = Math.max(2, 2.5 * dpr); g.strokeStyle = "#f97316"; g.stroke();
    g.lineWidth = 1 * dpr; g.strokeStyle = "rgba(250,204,21,.55)";
    g.beginPath(); g.moveTo(cx - w / 2 + n * 1.3, cy - h / 2 + 3.5 * dpr); g.lineTo(cx + w / 2 - n * 1.3, cy - h / 2 + 3.5 * dpr);
    g.moveTo(cx - w / 2 + n * 1.3, cy + h / 2 - 3.5 * dpr); g.lineTo(cx + w / 2 - n * 1.3, cy + h / 2 - 3.5 * dpr); g.stroke();
    let fs = h * 0.56; g.font = `900 ${fs}px system-ui,-apple-system,Segoe UI,sans-serif`;
    const t = "HITTING DERBY", maxW = w - n * 2.6 - h * 1.2;
    while (g.measureText(t).width > maxW && fs > 8) { fs -= 1; g.font = `900 ${fs}px system-ui,-apple-system,Segoe UI,sans-serif`; }
    g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = Math.max(2, fs * 0.16); g.strokeStyle = "#000"; g.strokeText(t, cx, cy + fs * 0.04);
    g.fillStyle = "#facc15"; g.fillText(t, cx, cy + fs * 0.04);
    const half = g.measureText(t).width / 2 + h * 0.45; g.font = `900 ${fs * 0.7}px system-ui,sans-serif`; g.fillStyle = "#fdba74";
    g.fillText("★", cx - half, cy); g.fillText("★", cx + half, cy);
    g.restore();
  }
  function funFrame() {
    requestAnimationFrame(funFrame);
    try {
      const D = trainer(), on = D && funOn();
      if (!on) { if (FUN.hud) { FUN.hud.remove(); FUN.hud = null; } if (FUN.lb) { FUN.lb.remove(); FUN.lb = null; } { const iv = document.getElementById("inv"); if (iv) iv.classList.remove("sbx-derby-on"); const pk = document.getElementById("sbx-inv-peek"); if (pk) pk.remove(); } if (FUN.panel) { FUN.panel.remove(); FUN.panel = null; FUN.open = false; } if (FUN.cv) FUN.cv.style.display = "none"; return; }
      funHud(D); funDraw(D);
      if (FUN.open && (!FUN.pAt || Date.now() - FUN.pAt > 1000)) { FUN.pAt = Date.now(); funPanel(D); }
    } catch (_) {}
  }
  requestAnimationFrame(funFrame);
  setInterval(() => { try { const D = trainer(); if (D) funHook(D.field); funButton(); } catch (_) {} }, 500);
  window.addEventListener("pagehide", () => { try { if (FUN.recs) cageSave(true); } catch (_) {} });
  // 🚦 Rep governor: SmallBall's server meters training (config drill_reps_per_sec 6, drill_burst_seconds 30), so the
  // kit never pushes reps faster than that. It counts the reps the trainer queues (link.queue, rest excluded) and the
  // kit's extra steps (⏩ Speed, ⏱️ Train in Background catch-up) only run while the last second and the last 30 s are
  // under the limit. SmallBall's own 1× pace is never held back.
  const GOV = { log: [], link: null };
  function govHook(D) {
    const L = D && D.link; if (!L || GOV.link === L || typeof L.queue !== "function") return;
    const qn = queueNext(L); GOV.link = L;
    L.queue = function (pid, skill, n, ...more) { if (skill !== "rest") { GOV.log.push([performance.now(), Number(n) || 0]); if (GOV.log.length > 2000) GOV.log.splice(0, 1000); } return qn(this).call(this, pid, skill, n, ...more); };
  }
  function govReps(ms) { const t = performance.now() - ms; let n = 0; for (let i = GOV.log.length - 1; i >= 0 && GOV.log[i][0] >= t; i--) n += GOV.log[i][1]; return n; }
  function spGovOk(perSec, per30) { return govReps(1000) < perSec && govReps(30000) < per30; }
  // 🤝 One shared limit for all trainer tabs: SmallBall's limit may count the whole account, not each club, so tabs tell
  // each other their reps (BroadcastChannel "sbx-reps", a worker timer so hidden tabs keep reporting) and ⏩ Speed only
  // adds steps while all the tabs together are under it. Normal 1× training in any tab is never held back. When Speed is
  // held back because several clubs are training at once, a gentle nudge pops up (at most once every 10 minutes a tab).
  const SHR = { id: Math.random().toString(36).slice(2), peers: new Map(), ch: null, w: null, nudged: 0 };
  function shrPost() { try { const D = trainer(); SHR.ch && SHR.ch.postMessage({ id: SHR.id, club: D ? D.teamId : null, r1: govReps(1000), r30: govReps(30000) }); } catch (_) {} }
  try {
    SHR.ch = new BroadcastChannel("sbx-reps");
    SHR.ch.onmessage = (e) => { const d = e.data || {}; if (!d.id || d.id === SHR.id) return; if (d.bye) SHR.peers.delete(d.id); else SHR.peers.set(d.id, { r1: Number(d.r1) || 0, r30: Number(d.r30) || 0, club: d.club, at: Date.now() }); };
    try { SHR.w = new Worker(URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},250)"], { type: "text/javascript" }))); SHR.w.onmessage = shrPost; } catch (_) { setInterval(shrPost, 250); }
    addEventListener("pagehide", () => { try { SHR.ch.postMessage({ id: SHR.id, bye: true }); } catch (_) {} });
  } catch (_) {}
  function shrLive() { const t = Date.now() - 2500; for (const [k, p] of SHR.peers) if (p.at < t) SHR.peers.delete(k); return [...SHR.peers.values()]; }
  function spShareOk(perSec, per30) {
    if (!spGovOk(perSec, per30)) return false;
    const ps = shrLive(); if (!ps.length) return true;
    const r1 = govReps(1000) + ps.reduce((a, p) => a + p.r1, 0), r30 = govReps(30000) + ps.reduce((a, p) => a + p.r30, 0);
    if (r1 < perSec && r30 < per30) return true;
    SP.shared = Date.now(); spNudge(ps); return false;
  }
  function spNudge(ps) {
    const D = trainer(), clubs = new Set(ps.filter((p) => p.r30 > 0 && p.club != null).map((p) => String(p.club)));
    if (D) clubs.add(String(D.teamId));
    if (clubs.size < 2 || Date.now() - SHR.nudged < 600000 || document.getElementById("sbx-toofast") || !document.body) return;
    SHR.nudged = Date.now();
    const box = document.createElement("div"); box.id = "sbx-toofast"; box.setAttribute("role", "status");
    box.style.cssText = "position:fixed;left:50%;bottom:72px;transform:translateX(-50%);z-index:2147483000;width:min(440px,calc(100vw - 24px));box-sizing:border-box;background:#1e293b;color:#f1f5f9;border:1px solid #f59e0b;border-radius:10px;padding:10px 34px 10px 12px;font:13px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";
    box.innerHTML = "<b>🐢 Easy does it.</b> " + clubs.size + " clubs are training at once. Maybe you had too much too fast. SmallBall only takes so many training reps a second, so ⏩ Speed is sharing that between all your trainer tabs and each one runs slower. Close a tab or drop a speed and one club gets to run at full speed." +
      '<button type="button" aria-label="Close" style="position:absolute;top:4px;right:6px;background:none;border:0;color:inherit;font-size:16px;line-height:1;cursor:pointer;padding:4px">✕</button>';
    box.querySelector("button").addEventListener("click", () => box.remove());
    document.body.appendChild(box); setTimeout(() => box.remove(), 15000);
  }
  // ⏩ Trainer Speed (⚙ "speed" hides the button): like the old Deluxe Trainer's speed menu.
  // Tap to cycle Rational 1× · Silent film comedy 1.5× · Businessman 2× · Star Trek 3× · Insane 5×. Faster only means
  // the pie gets used sooner: the extra steps are SmallBall's own 16 ms steps, so the same TP buys the same reps and
  // gains. The governor holds the real pace under ~5 reps a second (under SmallBall's 6): a pitcher-catcher-batter drill
  // can really run fast, a full field tops out around 1.5–1.7×. Visible tab only (hidden tabs are 🌙 at 1×), silent
  // extra steps, and it drops back to Rational when the team goes to rest (OUT OF TP), when anyone is picked up or sent
  // (the drill changes), or when the page reloads. It never starts drills, moves men or finishes training.
  const SP_LV = [[1, "Rational"], [1.5, "Silent film comedy"], [2, "Businessman"], [3, "Star Trek"], [5, "Insane"]];
  const SP = { lv: 0, acc: 0, last: 0, extra: 0, base: 0, eff: 1, held: 0, why: "", hooked: null };
  const spShown = () => { try { return localStorage.getItem("sbx-speed-btn") !== "0"; } catch (_) { return true; } };
  const spKey = "sbx-speed-lv";   // this tab only, so Chrome reloading a background tab (Memory Saver) keeps the speed
  function spSave() { try { const D = trainer(); sessionStorage.setItem(spKey, JSON.stringify({ club: D && D.teamId, lv: SP.lv })); } catch (_) {} }
  function spSet(lv, why) { if (SP.lv === lv) return; SP.lv = lv; spSave(); SP.acc = 0; SP.extra = 0; SP.base = 0; SP.eff = 1; SP.held = 0; SP.why = why || ""; spButton(); }
  function spHook(f) {
    // a pick-up (your hands or Send to) = a new drill. Wrap the field's own hold (other kit code may wrap it too, in any order).
    if (!f || typeof f.hold !== "function" || f.hold.__sbxSp) return;
    const hold = f.hold, w = function (...a) { if (SP.lv && !(Date.now() < BR.skip)) spSet(0, "the drill changed"); return hold.apply(this, a); };   // the kit putting a 📌 pinned man back is not a new drill
    w.__sbxSp = true; f.hold = w;
  }
  function spFrame(ts) {
    requestAnimationFrame(spFrame);
    const w = Math.min(64, ts - (SP.last || ts)); SP.last = ts;
    const D = trainer();
    if (D && !SP.restored) { SP.restored = true; try { const r = JSON.parse(sessionStorage.getItem(spKey) || "null"); if (r && r.lv > 0 && r.lv < SP_LV.length && String(r.club) === String(D.teamId)) { SP.lv = r.lv; spButton(); } } catch (_) {} }
    if (!D || !SP.lv || !spShown() || document.visibilityState !== "visible" || (typeof OT !== "undefined" && OT.paused)) { SP.acc = 0; return; }
    if (D.field && D.field.resting) { spSet(0, "the team went to rest (OUT OF TP)"); return; }
    SP.acc = Math.min(SP.acc + w * (SP_LV[SP.lv][0] - 1), 400); SP.base += w;
    const f = D.field, hooks = (f && f.hooks) || {}, snd = hooks.sound;
    hooks.sound = () => {};
    // Rest stays real time: SmallBall adds each resting man's seconds to D.sat on every step and pays them out as TP
    // (link.rest). The extra steps must not count, so rest earned during them is put back and no rest is paid inside them.
    const L = D.link, rest = L && typeof L.rest === "function" ? L.rest : null, sat = D.sat instanceof Map ? new Map(D.sat) : null;
    if (rest) L.rest = () => {};
    try {
      while (SP.acc >= 16) {
        if (!spShareOk(5, 150)) { SP.acc = 0; SP.held = Date.now(); break; }
        D.step(16); SP.acc -= 16; SP.extra += 16;
      }
    } catch (_) {} finally {
      hooks.sound = snd; if (rest) L.rest = rest;
      if (sat) for (const k of [...D.sat.keys()]) D.sat.set(k, sat.has(k) ? sat.get(k) : 0);
    }
    if (SP.base >= 3000) { SP.eff = 1 + SP.extra / SP.base; SP.extra = 0; SP.base = 0; spButton(); }
  }
  requestAnimationFrame(spFrame);
  function spButton() {
    const have = document.getElementById("sbx-speed");
    if (!spShown()) { if (have) have.remove(); if (SP.lv) SP.lv = 0; return; }
    const after = document.getElementById("sbx-bgtrain") || document.getElementById("sbx-keepp") || document.getElementById("sbx-bumprest") || document.getElementById("sbx-nochase") || document.getElementById("pr-fb");
    if (!after || !after.parentElement) return;
    let b = have;
    if (!b) {
      b = document.createElement("button"); b.id = "sbx-speed"; b.type = "button";
      b.addEventListener("click", () => spSet((SP.lv + 1) % SP_LV.length, ""));
    }
    kitPlace(b);
    const [x, name] = SP_LV[SP.lv], heldNow = SP.lv && Date.now() - SP.held < 4000;
    const txt = "⏩ " + name + (SP.lv ? " · " + (heldNow ? SP.eff.toFixed(1) + "×" : x + "×") : "");
    if (b.textContent !== txt) b.textContent = txt;
    const v = String(!!SP.lv); if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
    const t = "⏩ Trainer Speed: " + name + " (" + x + "×). Tap for the next speed: Rational · Silent film comedy · Businessman · Star Trek · Insane." +
      " Faster only uses your TP sooner; it doesn't buy more." + (heldNow ? " Holding at about " + SP.eff.toFixed(1) + "× to stay under SmallBall's training limit (about 5 reps a second, shared by all your trainer tabs)." + (Date.now() - (SP.shared || 0) < 4000 ? " Other clubs are training in other tabs right now, so this one gets less." : "") + "" : "") +
      (!SP.lv && SP.why ? " Back to Rational: " + SP.why + "." : "") + " Drops back to Rational when the team rests or when you pick someone up or send him.";
    if (b.title !== t) b.title = t;
  }
  // ⏩ DT speed (Slip, Dec 5: "folks want the speed buttons for DT as well"). The same levels as Trainer Speed, as extra
  // 1/60 s steps of DT's own clock while its tab is visible. DT pays no rest inside its steps (its only server calls are
  // card, fitLeft and rep), so faster only spends the TP sooner. Held under DT's 🌙 limit: 8 reps a second, 170 per 30 s.
  // Back to 1× when DT closes.
  var DSP = { lv: 0, acc: 0, last: 0, held: 0 };
  function dtSpFrame(ts) {
    requestAnimationFrame(dtSpFrame);
    const w = Math.min(64, ts - (DSP.last || ts)); DSP.last = ts; const t = dtNow();
    if (!t) { DSP.lv = 0; DSP.acc = 0; return; }
    if (!DSP.lv || document.visibilityState !== "visible" || typeof t.step !== "function") { DSP.acc = 0; return; }
    DSP.acc = Math.min(DSP.acc + w * (SP_LV[DSP.lv][0] - 1), 400);
    const reps = (ms) => { const c = performance.now() - ms; let n = 0; for (let i = DTK.log.length - 1; i >= 0 && DTK.log[i] >= c; i--) n++; return n; };
    const had = Object.prototype.hasOwnProperty.call(t, "sound"); t.sound = () => {};
    try { while (DSP.acc >= 1000 / 60) { if (reps(1000) >= 8 || reps(30000) >= 170) { DSP.acc = 0; DSP.held = Date.now(); break; } t.step(1 / 60); DSP.acc -= 1000 / 60; } }
    catch (_) {} finally { if (!had) delete t.sound; }
  }
  requestAnimationFrame(dtSpFrame);
  setInterval(() => { try { const D = trainer(); if (D) { govHook(D); spHook(D.field); } spButton(); } catch (_) {} }, 500);
  // 🖥️ Stay out of full screen (Slip, Dec 13): SmallBall's new Deluxe Trainer (root #dt) asks the browser for full screen
  // by itself when it opens and on taps on the field and the desk, so a click could throw the whole window into full
  // screen. With this on (kit ⚙ switch "nofs", mirrored to localStorage "sbx-nofs", "0" = off, on to start), those
  // asks from inside #dt are quietly skipped. DT's own ⛶ Full screen buttons (#dt-fs and the round #dt-bigfs, which the
  // kit's bar button presses for you) and SmallBall's F key still work when you press them, and nothing else on the page is touched (videos, Twitch, other sites). If full screen starts anyway, it's undone.
  (() => {
    const E = window.Element && Element.prototype; if (!E || E.__sbxNoFs) return; E.__sbxNoFs = true;
    const nofsOn = () => { try { return localStorage.getItem("sbx-nofs") !== "0"; } catch (_) { return true; } };
    const inDt = (el) => { try { return !!(el && el.closest && el.closest("#dt")); } catch (_) { return false; } };
    let okUntil = 0, wanted = false;
    // A press on a DT ⛶ button, or SmallBall's F key (same conditions as SmallBall's own handler), is the one ask let through.
    document.addEventListener("click", (e) => { try { if (e.target && e.target.closest && e.target.closest("#dt-fs, #dt-bigfs")) okUntil = Date.now() + 1000; } catch (_) {} }, true);
    document.addEventListener("keydown", (e) => { try { if (/^f$/i.test(e.key || "") && !e.ctrlKey && !e.metaKey && !e.altKey && document.getElementById("dt") && !(e.target && e.target.closest && e.target.closest("input, textarea, select, [contenteditable]"))) okUntil = Date.now() + 1000; } catch (_) {} }, true);
    const wrap = (name) => {
      const orig = E[name]; if (typeof orig !== "function") return;
      E[name] = function (...a) {
        if (inDt(this) && nofsOn() && Date.now() > okUntil) return name === "requestFullscreen" ? Promise.resolve() : undefined;
        if (inDt(this)) { wanted = true; okUntil = 0; }
        return orig.apply(this, a);
      };
    };
    wrap("requestFullscreen"); wrap("webkitRequestFullscreen");
    const undo = () => {
      const fe = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fe) { wanted = false; return; }
      if (wanted || !nofsOn() || !inDt(fe)) return;
      try { (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {}); } catch (_) {}
    };
    document.addEventListener("fullscreenchange", undo); document.addEventListener("webkitfullscreenchange", undo);
  })();
  // 🔢 One tie rule for every skill sort (Slip, Dec 20, 2026: "a universal skill sort list rule … roster order everywhere").
  // Men tied on the sorted number go in roster order (the order SmallBall lists the club's men) instead of batting order
  // (Deluxe Trainer lists) or player ID (Standard Trainer list). Display order only; nothing is sent. Off: sbx-tie-ro = "0".
  (() => {
    const tieOn = () => { try { return localStorage.getItem("sbx-tie-ro") !== "0"; } catch (_) { return true; } };
    const tieRuns = (list, val, ri) => { const out = []; let i = 0;
      while (i < list.length) { let j = i + 1; const v = val(list[i]); while (j < list.length && val(list[j]) === v) j++;
        const run = list.slice(i, j); if (run.length > 1) run.sort((a, b) => ri(a) - ri(b)); out.push(...run); i = j; }
      return out; };
    const order = (team) => ((team && team.roster) || []).map((x) => x.player_id);
    setInterval(() => { try {
      const t = window.__sbDt;   // Deluxe: roster sheet + scoreboard list both come from squad()
      if (t && !t.__sbxTie && typeof t.squad === "function") { const sq = t.squad; t.__sbxTie = true;
        t.squad = function (...a) { const L = sq.apply(this, a); try { const k = this.sortBy;
          if (!tieOn() || !Array.isArray(L) || k === "order" || k === "pos") return L;
          const R = order(this.srv && this.srv.team); if (!R.length) return L;
          const ri = (m) => { const i = R.indexOf(m.pid); return i < 0 ? 1e4 : i; };
          const val = (m) => k === "fit" ? this.fitPct(m) : ((this.card(m) || {})[k] ?? 0);
          return tieRuns(L, val, ri); } catch (_) { return L; } }; }
      const D = window.smallballPractice;   // Standard: boardList() (field list + phone squad list via squadAll)
      if (D && !D.__sbxTie && typeof D.boardList === "function") { const bl = D.boardList; D.__sbxTie = true;
        D.boardList = function (...a) { const res = bl.apply(this, a); try { const k = this.sortKey, all = this.squadAll, L = this.link;
          if (!tieOn() || !res || !all || !Array.isArray(all.rows) || k === "order" || k === "pos" || !L) return res;
          const R = order(L.team); if (!R.length) return res;
          const ri = (r) => { const i = R.indexOf(r.pid); return i < 0 ? 1e4 : i; };
          const val = (r) => { if (k === "fit") return L.fitLeft(r.pid); const c = L.cards && L.cards.get(r.pid); return c ? (k === "mood" ? c.mood : c[k]) : 0; };
          all.rows = tieRuns(all.rows, val, ri);
          if (Array.isArray(res.rows)) res.rows = all.rows.slice(this.listTop, this.listTop + res.rows.length);
        } catch (_) {} return res; }; }
    } catch (_) {} }, 500);
  })();
})();
