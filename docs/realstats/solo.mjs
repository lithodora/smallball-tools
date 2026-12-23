// The night-game look for a club's own tracker page (window.RS_SOLO, see app.mjs) and for every tracker's 📸 picture.
// app.mjs works the numbers out and hands its helpers in as H; this file only draws.
const GOLD = "#F2B84B", BLUE = "#8FB8F5", DAY = 864e5, ET = "America/New_York";
const f1 = (v) => v.toFixed(1);

// A ballpark at night, drawn to size: sky, lights, crowd, wall and mowed grass. `ground` = how tall the grass is.
export function scene(W, H, ground) {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const top = H - ground, wall = top - 26, stand = wall - Math.min(110, H * 0.16), wide = W > 800;
  const stars = Array.from({ length: Math.round(W / 14) }, () => `<circle cx="${f1(rnd() * W)}" cy="${f1(rnd() * stand)}" r="${f1(0.5 + rnd())}" opacity="${f1(0.3 + rnd() * 0.6)}"/>`).join("");
  const cols = ["#F2B84B", "#C8281F", "#F6F3EA", "#7FA8EA", "#5B6B8C", "#8A94AA"], crowd = [];
  for (let y = stand + 12; y < wall - 4; y += 10) for (let x = (y % 20 ? 3 : 8); x < W; x += 11) if (rnd() > 0.22) crowd.push(`<circle cx="${f1(x + rnd() * 3)}" cy="${f1(y + rnd() * 3)}" r="2.6" fill="${cols[Math.floor(rnd() * 6)]}"/>`);
  const cx = W / 2, n = Math.ceil(W / 90) * 2, grass = Array.from({ length: n }, (_, i) => { const a = (i - n / 2) * 90, b = a + 90; return i % 2 ? "" : `<path d="M${cx + a * 0.62} ${top}L${cx + b * 0.62} ${top}L${cx + b * 1.25} ${H}L${cx + a * 1.25} ${H}Z"/>`; }).join("");
  const tower = (x, y) => `<circle cx="${x}" cy="${y + 16}" r="${wide ? 210 : 120}" fill="url(#gl)"/><path d="M${x - 3} ${y + 30}h6L${x + 6} ${stand + 20}h-12Z" fill="#2B3B5E"/><rect x="${x - 40}" y="${y}" width="80" height="34" rx="4" fill="#1B2A4A"/>${[0, 1].map((r) => [0, 1, 2, 3, 4].map((c) => `<circle cx="${x - 30 + c * 15}" cy="${y + 10 + r * 15}" r="5.2" fill="#FFF6DC"/>`).join("")).join("")}`;
  const lights = wide ? [[W * 0.05, 46], [W * 0.95, 46]] : [[46, 14], [W - 46, 14]];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050D22"/><stop offset="1" stop-color="#1B3D7A"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#FFF3CC" stop-opacity=".55"/><stop offset=".35" stop-color="#FFE7A3" stop-opacity=".16"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".5" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sk)"/><g fill="#fff">${stars}</g><rect y="${stand}" width="${W}" height="${wall - stand}" fill="#0B1630"/><g opacity=".62">${crowd.join("")}</g>
  <rect y="${wall}" width="${W}" height="26" fill="#17452A"/><rect y="${wall}" width="${W}" height="4" fill="${GOLD}"/><rect y="${top}" width="${W}" height="${ground}" fill="#2F6B34"/><g fill="#3C8441">${grass}</g><rect y="${top}" width="${W}" height="${ground}" fill="url(#gs)"/>${lights.map(([x, y]) => tower(x, y)).join("")}</svg>`;
}

const lampRange = (c, LN) => { const hi = Math.max(LN + 4, c.best[0] + 1), lo = LN - 6; return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i); };

// The scoreboard at the top: `stats` = [[value, label]]
export function hero(c, D, stats, H) {
  const { LN } = D, L = c.now == null ? 0 : c.now;
  return `<section class="so-hero"><div class="so-sky"></div><div class="so-board"><p class="so-who">${H.topWho(c.id)}</p><h1>${H.esc(c.n)}</h1>
  <div class="so-main"><div class="so-now"><b>${c.now == null ? "—" : H.topKit(c.now)}</b><span class="so-pill${L >= LN ? " in" : ""}">${H.esc(H.topToGo(c, LN))}</span></div>
  <div class="so-gauge" role="img" aria-label="${c.now == null ? "Not on the lists now" : `${c.now} club stars. 10★ starts at ${LN}.`}"><p>${c.now == null ? "Off the 9★ and 10★ lists" : c.now + " club stars"}</p><div class="so-lamps">${lampRange(c, LN).map((v, i) => `<span class="${v <= L ? "on" : ""}${v >= LN ? " gold" : ""}" style="--i:${i}"><i></i>${v}</span>`).join("")}</div><p class="so-key">10★ starts at ${LN}</p></div></div>
  <dl class="so-line">${stats.map(([v, l]) => `<div><dt>${H.esc(l)}</dt><dd>${v}</dd></div>`).join("")}</dl></div>
  <div class="so-field"><img src="img/s/swing.png" alt="" width="132" height="140"><p class="ttbtns"><button type="button" class="sharebtn one-main" id="ttpic">📸 Save a picture</button> <a class="sharebtn" href="#/c/${c.id}">📊 Games and players</a> <a class="sharebtn" href="https://play.smallball.com/#/team/${c.id}">SmallBall page ↗</a></p><img src="img/s/flyball.png" alt="" width="120" height="140"></div></section>`;
}
export function paintSky(root) {
  const box = root.querySelector(".so-hero"), sky = root.querySelector(".so-sky"), field = root.querySelector(".so-field"); let was = "";
  const draw = () => { const w = Math.round(box.clientWidth), h = Math.round(box.clientHeight), k = w + "x" + h; if (!w || k === was) return; was = k; sky.innerHTML = scene(w, h, field.offsetHeight + 24); };
  draw(); if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (box.isConnected) draw(); else ro.disconnect(); }); ro.observe(box); }
}

// Day by day (ET): how much of each day was spent at 10★, and that day's record. The last 4 or 5 weeks, Sunday first.
export function days(c, D, games, H) {
  const key = (t) => new Date(t).toLocaleDateString("en-CA", { timeZone: ET }), by = {};
  const put = (k) => (by[k] = by[k] || { n: 0, top: 0, hi: 0, w: 0, l: 0 }), from = Math.max(c.log[0][0], D.now - 34 * DAY), step = 6e5;
  let k = 0; for (let t = from; t < D.now; t += step) { while (k < c.spells.length - 1 && c.spells[k][1] <= t) k++; const v = c.spells[k][2], d = put(key(t)); if (v == null) continue; d.n++; if (v >= D.LN) d.top++; d.hi = Math.max(d.hi, v); }
  games.forEach((g) => { const d = by[key(g[1])]; if (d) d[g[5] > g[6] ? "w" : "l"]++; });
  const ks = Object.keys(by).sort(), lead = new Date(ks[0] + "T12:00Z").getUTCDay();
  const cell = (q) => { const d = by[q], p = d.n ? Math.round(100 * d.top / d.n) : null, mix = !p ? 0 : p < 50 ? 12 + p * 0.6 : 60 + (p - 50) * 0.8, day = H.topDay(q + "T17:00Z");
    return `<li class="${p >= 50 ? "hot" : ""}" style="--m:${Math.round(mix)}%" title="${day}: ${p == null ? "no readings" : p + "% of the day at 10★, high " + H.topKit(d.hi)}"><span>${day.replace(/^\w+ (?!1$)/, "")}</span><b>${p == null ? "—" : p + "%"}</b><span>${d.w + d.l ? d.w + "-" + d.l : "·"}</span></li>`; };
  return `<section class="card"><h2>Day by day</h2><p class="sub">How much of each day it was at 10★ (more gold = longer), with that day's record underneath. Days are Eastern time.</p><ol class="so-days">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<li class="hd" aria-hidden="true">${d}</li>`).join("")}${"<li class=\"no\" aria-hidden=\"true\"></li>".repeat(lead)}${ks.map(cell).join("")}</ol></section>`;
}

// The last 20 games as bars: up for a win, down for a loss, as tall as the margin
export function form(games, D, H) {
  const g = games.slice(-20); if (!g.length) return "";
  const won = (x) => x[5] > x[6], mx = Math.max(1, ...g.map((x) => Math.min(15, Math.abs(x[5] - x[6])))), w = g.filter(won).length, last = won(g[g.length - 1]); let run = 0; for (let i = games.length - 1; i >= 0 && won(games[i]) === last; i--) run++;
  return `<section class="card"><h2>Last ${g.length} games</h2><p class="so-form-top"><b>${w}-${g.length - w}</b><span>${last ? "Won" : "Lost"} ${run === 1 ? "the last one" : "the last " + run}</span></p><p class="sub">Up is a win, down is a loss, and a taller bar is a bigger margin. A gold dot means it was at 10★. Tap a bar for the box score.</p>
  <div class="so-form">${g.map((x) => { const m = Math.abs(x[5] - x[6]), t = `${won(x) ? "Won" : "Lost"} ${x[5]}-${x[6]} ${x[4] ? "vs" : "at"} ${x[3]}, ${H.topWhen(x[1])}`; return `<a href="#/g/${x[0]}" class="${won(x) ? "w" : "l"}${x[7] >= D.LN ? " at" : ""}" title="${H.esc(t)}" aria-label="${H.esc(t)}"><i style="height:${Math.round(12 + 66 * Math.min(15, m) / mx)}px"></i></a>`; }).join("")}</div><p class="so-ends"><span>Older</span><span>Newest</span></p></section>`;
}

// The trend: a step line filled down to the floor, gold while it's at 10★. Point, tap or use the arrow keys.
export function chart(box, c, from, D, H) {
  const { now, LN } = D, sp = c.spells.map((s) => [Math.max(s[0], from), s[1], s[2], s[0]]).filter((s) => s[1] > from), v = sp.map((s) => s[2]).filter((x) => x != null), lo = Math.min(LN - 3, ...v) - 1, hi = Math.max(LN + 2, ...v) + 1;
  let was = 0; const draw = () => {
    const W = Math.round(box.clientWidth); if (!W || W === was) return; was = W;
    const Hh = W < 600 ? 260 : 340, L = 62, R = 18, T = 16, B = 34, x = (t) => L + (W - L - R) * (t - from) / Math.max(1, now - from), y = (s) => T + (Hh - T - B) * (hi - s) / (hi - lo), base = Hh - B, every = hi - lo > 14 ? 4 : hi - lo > 8 ? 2 : 1;
    let grid = ""; for (let s = lo + 1; s < hi; s++) if ((s - LN) % every === 0) grid += `<line class="g${s === LN ? " ln" : ""}" x1="${L}" x2="${W - R}" y1="${y(s)}" y2="${y(s)}"/><text class="${s === LN ? "ln" : ""}" x="${L - 10}" y="${y(s) + 5}" text-anchor="end">${H.topKit(s)}</text>`;
    let line = "", end = null; sp.forEach(([a, b, s]) => { if (s == null) { end = null; return; } line += `${end === a ? "L" : "M"}${f1(x(a))} ${f1(y(s))}L${f1(x(b))} ${f1(y(s))}`; end = b; });
    const nt = W < 600 ? 3 : 7, short = now - from < 3 * DAY, tick = Array.from({ length: nt + 1 }, (_, i) => { const t = from + (now - from) * i / nt; return `<text x="${f1(x(t))}" y="${Hh - 10}" text-anchor="${i === 0 ? "start" : i === nt ? "end" : "middle"}">${i === nt ? "now" : short ? new Date(t).toLocaleString("en-US", { timeZone: ET, weekday: "short", hour: "numeric" }) : H.topDay(t)}</text>`; }).join("");
    const z = sp[sp.length - 1], live = z && z[2] != null;
    box.innerHTML = `<svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" role="img" tabindex="0" aria-label="${H.esc(c.n)}: rating since ${H.topDay(from)}, best ${H.topKit(c.best[0])}, now ${c.now == null ? "not on the lists" : H.topKit(c.now)}"><defs><linearGradient id="so-g" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${T}" y2="${base}"><stop offset="0" stop-color="${GOLD}" stop-opacity=".85"/><stop offset="1" stop-color="${GOLD}" stop-opacity=".12"/></linearGradient><linearGradient id="so-b" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${T}" y2="${base}"><stop offset="0" stop-color="#3E6FC4" stop-opacity=".7"/><stop offset="1" stop-color="#3E6FC4" stop-opacity=".08"/></linearGradient></defs>
    ${sp.map(([a, b, s]) => (s == null ? "" : `<rect x="${f1(x(a))}" y="${f1(y(s))}" width="${f1(Math.max(1, x(b) - x(a)))}" height="${f1(base - y(s))}" fill="url(#so-${s >= LN ? "g" : "b"})"/>`)).join("")}${grid}<path class="p" d="${line}"/>${tick}${live ? `<circle class="pulse" cx="${f1(x(z[1]))}" cy="${f1(y(z[2]))}" r="7"/><circle class="dot" cx="${f1(x(z[1]))}" cy="${f1(y(z[2]))}" r="6"/>` : ""}<rect class="hit" x="0" y="${T}" width="0" height="${base - T}" visibility="hidden"/></svg><div class="lctip" hidden></div>`;
    const sv = box.querySelector("svg"), hit = box.querySelector(".hit"), tip = box.querySelector(".lctip"); let at = -1;
    const show = (i) => { at = Math.max(0, Math.min(sp.length - 1, i)); const [a, b, s, a0] = sp[at]; hit.setAttribute("x", x(a)); hit.setAttribute("width", Math.max(2, x(b) - x(a))); hit.setAttribute("visibility", "visible"); tip.hidden = false; tip.innerHTML = (s == null ? "Not on the lists we read then" : `<b>${H.topKit(s)}</b> ${s} club stars`) + `<br><small>${H.esc(H.topWhen(a0))} to ${at === sp.length - 1 ? "now" : H.esc(H.topWhen(b))} · ${H.topLong(b - a0)}</small>`;
      tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x((a + b) / 2) - tip.offsetWidth / 2)) + "px"; const yy = y(s == null ? lo : s), up = yy - tip.offsetHeight - 14; tip.style.top = (up > 0 ? up : yy + 14) + "px"; };
    const hide = () => { hit.setAttribute("visibility", "hidden"); tip.hidden = true; at = -1; }, near = (e) => { const t = from + (e.clientX - sv.getBoundingClientRect().left - L) / Math.max(1, W - L - R) * (now - from); let i = sp.findIndex((s) => t < s[1]); if (i < 0) i = sp.length - 1; if (i !== at) show(i); };
    sv.addEventListener("pointermove", near); sv.addEventListener("pointerdown", near); sv.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hide(); }); sv.addEventListener("blur", hide);
    sv.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at < 0 ? sp.length - 1 : at + d); } });
  };
  box.classList.add("so-chart"); draw(); if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (box.isConnected) draw(); else ro.disconnect(); }); ro.observe(box); }
}

// 📸 The picture to keep or post: the same ballpark and scoreboard, with the last 7 days. 1200×675, drawn at double size.
export async function picture(c, D, stats, H) {
  try { await Promise.all(['400 80px "Alfa Slab One"', "700 30px Barlow", "500 24px Barlow"].map((f) => document.fonts.load(f))); } catch (_) {}
  const W = 1200, Hh = 675, K = 2, { LN, now } = D, cv = document.createElement("canvas"); cv.width = W * K; cv.height = Hh * K; const x = cv.getContext("2d"); x.scale(K, K);
  const pic = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const [bg, bat, fld] = await Promise.all([pic("data:image/svg+xml;charset=utf-8," + encodeURIComponent(scene(W, Hh, 120))), pic("img/s/swing.png"), pic("img/s/flyball.png")]);
  const t = (s, X, Y, font, col, al = "left", max) => { x.font = font; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, Y, max); }, rr = (X, Y, w, h, r, f, st, lw) => { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); if (f) { x.fillStyle = f; x.fill(); } if (st) { x.strokeStyle = st; x.lineWidth = lw; x.stroke(); } };
  if (bg) x.drawImage(bg, 0, 0, W, Hh); else { x.fillStyle = "#0E2A5C"; x.fillRect(0, 0, W, Hh); }
  const X0 = 130, X1 = 1070, C = (X0 + X1) / 2; rr(X0, 24, X1 - X0, 566, 18, "#0A1428", GOLD, 4);
  t(c.n, C, 84, '400 44px "Alfa Slab One"', "#F6F3EA", "center", 880);
  const inTop = c.now != null && c.now >= LN; t(c.now == null ? "—" : H.topKit(c.now), 325, 208, '400 104px "Alfa Slab One"', GOLD, "center");
  const pill = H.topToGo(c, LN); x.font = "700 24px Barlow"; const pw = x.measureText(pill).width + 36; rr(325 - pw / 2, 228, pw, 38, 19, inTop ? GOLD : "#26416F"); t(pill, 325, 255, "700 24px Barlow", inTop ? "#1A1300" : "#F6F3EA", "center");
  const lamps = lampRange(c, LN), gx = 535, gw = 495, d = gw / lamps.length;
  t(c.now == null ? "Off the 9★ and 10★ lists" : c.now + " club stars", gx, 138, "700 26px Barlow", "#F6F3EA"); t("10★ starts at " + LN, gx + gw, 138, "500 22px Barlow", GOLD, "right");
  lamps.forEach((v, i) => { const cx = gx + d * (i + 0.5), on = c.now != null && v <= c.now, top = v >= LN; x.save(); if (on) { x.shadowColor = top ? GOLD : BLUE; x.shadowBlur = 22; } x.beginPath(); x.arc(cx, 184, Math.min(16, d * 0.38), 0, 7); x.fillStyle = on ? (top ? GOLD : BLUE) : "#1A2947"; x.fill(); x.restore(); if (!on && top) { x.strokeStyle = GOLD; x.lineWidth = 1.5; x.stroke(); } t(String(v), cx, 230, "700 20px Barlow", top ? GOLD : "#B9C8E6", "center"); });
  const sw = (X1 - X0 - 60) / stats.length; stats.forEach(([v, l], i) => { const sx = X0 + 30 + sw * (i + 0.5); if (i) { x.fillStyle = "#26416F"; x.fillRect(X0 + 30 + sw * i, 288, 2, 62); } t(String(v), sx, 318, "700 32px Barlow", "#fff", "center", sw - 12); t(l, sx, 346, "500 19px Barlow", "#B9C8E6", "center", sw - 12); });
  const from = Math.max(c.log[0][0], now - 7 * DAY), L = X0 + 90, R = X1 - 34, T = 372, B = 552, sp = c.spells.filter((s) => s[1] > from && s[2] != null), v = sp.map((s) => s[2]), lo = Math.min(LN - 3, ...v) - 1, hi = Math.max(LN + 1, ...v) + 1, every = hi - lo > 8 ? 2 : 1, px = (a) => L + (R - L) * (Math.max(a, from) - from) / (now - from), py = (a) => B - (B - T) * (a - lo) / (hi - lo);
  const gr = (a, b) => { const g = x.createLinearGradient(0, T, 0, B); g.addColorStop(0, a); g.addColorStop(1, b); return g; }, gg = gr("rgba(242,184,75,.85)", "rgba(242,184,75,.12)"), gb = gr("rgba(62,111,196,.7)", "rgba(62,111,196,.08)");
  sp.forEach(([a, b, s]) => { x.fillStyle = s >= LN ? gg : gb; x.fillRect(px(a), py(s), Math.max(1, px(b) - px(a)), B - py(s)); });
  for (let s = lo + 1; s < hi; s++) if ((s - LN) % every === 0) { x.strokeStyle = s === LN ? GOLD : "rgba(185,200,230,.18)"; x.lineWidth = s === LN ? 2 : 1; x.setLineDash(s === LN ? [8, 7] : []); x.beginPath(); x.moveTo(L, py(s)); x.lineTo(R, py(s)); x.stroke(); t(H.topKit(s), L - 12, py(s) + 7, "500 19px Barlow", s === LN ? GOLD : "#B9C8E6", "right"); }
  x.setLineDash([]); x.strokeStyle = "#fff"; x.lineWidth = 3; x.lineJoin = "round"; x.beginPath(); let end = null; sp.forEach(([a, b, s]) => { if (end === a) x.lineTo(px(a), py(s)); else x.moveTo(px(a), py(s)); x.lineTo(px(b), py(s)); end = b; }); x.stroke();
  if (c.now != null && sp.length) { x.beginPath(); x.arc(R, py(c.now), 7, 0, 7); x.fillStyle = GOLD; x.fill(); x.strokeStyle = "#fff"; x.stroke(); }
  t(H.topDay(from), L, 578, "500 19px Barlow", "#B9C8E6"); t("Last 7 days", (L + R) / 2, 578, "500 19px Barlow", "#B9C8E6", "center"); t("now", R, 578, "500 19px Barlow", "#B9C8E6", "right");
  x.imageSmoothingEnabled = false; if (bat) x.drawImage(bat, 22, 520, 132, 140); if (fld) x.drawImage(fld, 1054, 520, 120, 140);
  t("SmallBall Real Stats · smallball.club", 180, 640, "700 22px Barlow", "#F6F3EA"); t(H.topWhen(now, 1), 1030, 640, "500 22px Barlow", "#F6F3EA", "right");
  return cv;
}
