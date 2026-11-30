// SmallBall Club Kit: a small helper that runs inside the trainer page itself, for the Asst. Trainer's buttons.
// SmallBall publishes window.smallballView (turns field spots into screen points) and window.smallballPractice (the
// trainer you're using). The kit's buttons do exactly what your own drag-and-drop does, through the trainer's own
// calls: pick a man up and set him down on a spot (SmallBall then swaps, rests or puts him on deck by its own rules),
// or select him. It only acts when you press a kit button; it never plays, trains or saves anything by itself.
(() => {
  const key = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const REST = { x: 160, y: 60 };   // inside SmallBall's rest area (foul ground past first base)
  function findMan(f, d) {
    const men = (f.men || []).filter((m) => !m.gone);
    if (d.pid != null) { const m = men.find((m) => String(m.pid) === String(d.pid)); if (m) return m; }
    const want = key(d.name);
    return men.find((m) => key(m.name) === want) || men.find((m) => want && key(m.name) && (key(m.name).startsWith(want) || want.startsWith(key(m.name)))) || null;
  }
  function trainer() { const D = window.smallballPractice; return D && D.active && D.field ? D : null; }
  function place(D, man, spot) {
    const f = D.field, before = new Map(f.men.map((a) => [a.pid, a.spot]));
    let xy;
    if (spot === "REST") xy = REST;
    else if (spot === "BOX" || spot === "DECK") xy = f.spotXY({ spot: "DECK", benchAt: -1 });
    else xy = f.spotXY({ spot, benchAt: -1 });
    if (!xy || !isFinite(xy.x)) return { ok: false, msg: "SmallBall has no " + spot + " spot here." };
    f.hold(man); f.drop(man, xy.x, xy.y);
    try { D.benchSwap(before); } catch (_) {}
    // 🏏 To bat: SmallBall only lets a man reach the box from on deck, so put him on deck and bring him up now,
    // the same step SmallBall takes after 10 pitches (the man who was batting goes back where he came from).
    if (spot === "BOX" && man.spot === "DECK") { try { f.rotateBatter(); } catch (_) {} }
    D.dirty = true;
    const swap = f.men.find((o) => o !== man && before.get(o.pid) === spot && o.spot !== spot);
    return { ok: true, spot: man.spot, sat: !!man.sat, swap: swap ? swap.name : "" };
  }
  // 🏷️ Name tags: every man's name floats over his head the whole session, instead of only when the mouse is on him.
  // Read-only: it reads where the trainer has each man and draws plain labels on top; it never moves anyone.
  // On unless the kit's ⚙ switch (localStorage "sbx-tnames" = "0") turns it off.
  const TAGS = { box: null, els: new Map(), last: 0 };
  const tagsOn = () => { try { return localStorage.getItem("sbx-tnames") !== "0"; } catch (_) { return true; } };
  const short = (n) => { const p = String(n || "").replace(/\s*\(P\)|\*\*/g, "").trim().split(/\s+/); return p.length > 1 ? p[0][0] + ". " + p.slice(1).join(" ") : p[0] || ""; };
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
      css.textContent = "#sbx-ntags i{position:fixed;transform:translate(-50%,-100%);font:700 11px/1 system-ui,-apple-system,Segoe UI,sans-serif;font-style:normal;color:#fff;background:rgba(15,26,58,.72);padding:3px 6px;border-radius:4px;white-space:nowrap;text-shadow:0 1px 1px rgba(0,0,0,.6)}#sbx-ntags i.sat{opacity:.55}#sbx-ntags i.bn{font-size:10px;padding:2px 5px;background:rgba(15,26,58,.6)}#sbx-ntags i.fo{background:#facc15;color:#1b1300;text-shadow:none}";
      document.head.appendChild(css);
    }
    TAGS.box.style.display = "";
    const r = st.getBoundingClientRect(), OW = (ov && ov.width) || 1160, OH = (ov && ov.height) || 730, seen = new Set();
    for (const m of D.field.men || []) {
      if (m.gone || !isFinite(m.x)) continue;
      let q; try { q = V.project(m.x, m.y, 6.5); } catch (_) { continue; }
      if (!q || !isFinite(q.x)) continue;
      const x = r.left + q.x / OW * r.width, y = r.top + q.y / OH * r.height - 6;
      if (x < r.left - 20 || x > r.right + 20 || y < r.top - 20 || y > r.bottom + 20) continue;
      let el = TAGS.els.get(m.pid);
      if (!el) { el = document.createElement("i"); TAGS.els.set(m.pid, el); }
      if (!el.isConnected) TAGS.box.appendChild(el);
      const txt = short(m.name); if (el.textContent !== txt) el.textContent = txt;
      el.className = (m.sat ? "sat" : "") + (m.spot === "BENCH" ? " bn" : "") + (D.field.focus === m ? " fo" : "");
      el.style.left = x + "px"; el.style.top = y + "px"; seen.add(m.pid);
    }
    for (const [pid, el] of TAGS.els) if (!seen.has(pid)) el.remove();
  }
  requestAnimationFrame(tagFrame);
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
      } else if (d.sbxAt === "restall") {
        // 😴 Everyone to the rest area: the same pick-up-and-set-down as one man, done for each man not already resting.
        const D = trainer();
        if (!D) out = { ok: false, msg: "Open Practice in the trainer first." };
        else if (D.field.held || D.drag) out = { ok: false, msg: "Let go of whoever you're holding first." };
        else {
          const men = (D.field.men || []).filter((m) => !m.gone && !m.sat);
          let n = 0, i = 0;
          for (const man of men) {
            const before = new Map(D.field.men.map((a) => [a.pid, a.spot]));
            const xy = { x: REST.x + ((i % 4) - 1.5) * 8, y: REST.y + (Math.floor(i / 4) - 1) * 8 }; i++;
            try { D.field.hold(man); D.field.drop(man, xy.x, xy.y); try { D.benchSwap(before); } catch (_) {} } catch (_) {}
            if (man.sat) n++;
          }
          D.dirty = true;
          const left = (D.field.men || []).filter((m) => !m.gone && !m.sat).length;
          out = { ok: n > 0 || !men.length, n, left, msg: men.length ? "" : "Everyone's already resting." };
        }
      } else if (d.sbxAt === "send" || d.sbxAt === "focus") {
        const D = trainer();
        if (!D) out = { ok: false, msg: "Open Practice in the trainer first." };
        else {
          const man = findMan(D.field, d);
          if (!man) out = { ok: false, msg: "Couldn't find " + (d.name || "him") + " in the trainer." };
          else if (D.field.held || D.drag) out = { ok: false, msg: "Let go of whoever you're holding first." };
          else if (d.sbxAt === "focus") { D.field.setFocus(man); D.dirty = true; out = { ok: true }; }
          else out = place(D, man, d.spot);
        }
      }
    } catch (err) { out = { ok: false, msg: "SmallBall said no: " + (err && err.message || err) }; }
    window.postMessage({ sbxAtR: d.id, out }, "*");
  });
})();
