// ⚾ Hit! (smallball.club/hit/): a one-button hitting game with SmallBall's own men, for kids and grown-ups.
// It never talks to SmallBall and saves nothing on a server: team, guy, look, level, TP, the PIN and best scores stay in this browser (hit-*).
// Teams come from the site's own files: docs/realstats/ (club names, men, hands.json) and docs/cards/club-colors.json.
// The men are SmallBall's sprites as color numbers (men.bin, made by scripts/hit-art.mjs), painted here in the club's colors.
const $ = (id) => document.getElementById(id), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const mem = { get(k, d) { try { const v = JSON.parse(localStorage.getItem("hit-" + k)); return v == null ? d : v; } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem("hit-" + k, JSON.stringify(v)); } catch (_) {} } };

// T = seconds from the pitcher's hand to the plate (0 = a ball on a tee), win = how far off a swing can be and still hit, perf = a sure homer
const LEVELS = [
  { name: "T-Ball", age: "3 to 6", T: 0, win: 9, perf: 9, text: "The ball sits on a tee. Every swing is a hit." },
  { name: "Rookie", age: "7 to 9", T: 1.7, win: .32, perf: .13, text: "Slow pitches. Swing when the ring turns gold." },
  { name: "All-Star", age: "10 to 12", T: 1.2, win: .22, perf: .075, text: "Faster pitches, and no ring to help." },
  { name: "Big League", age: "13 and up", T: .85, win: .15, perf: .045, text: "Real heat, with change-ups. Good luck, grown-ups." }
];
const SWINGS = 10, LAG = .07;   // LAG = from the tap to the bat meeting the ball
const HOUSE = { t: 0, n: "", hat: 249, uni: 56, men: ["Abe", "Bo", "Cy", "Dutch", "Eli", "Gus"].map((n, i) => ({ id: "h" + i, n, L: i === 2 || i === 4 ? 1 : 0, skin: [1, 3, 0, 2, 3, 0][i] })) };
// The parks: Modern and kid-friendly skins from the Skin Gallery (parks.json + parks/, picked and measured by scripts/hit-parks.mjs).
// foot = the bottom of the wall (balls in play stay inside), top = the top of it (homers clear it), all in the picture's own pixels.
let PARKS = [], K = null, HX = 400, HY = 568, park = new Image();
function usePark(f, keep) {
  K = PARKS.find((p) => p.f === f) || PARKS[0]; [HX, HY] = K.home; cam = null;
  K.ft = 400 / wall(K.foot, 0, -.86);   // straightaway center = 400 feet
  park = new Image(); park.src = "parks/" + K.f + ".jpg?v=1"; if (keep) mem.set("park", K.f);
}

let club = HOUSE, man = HOUSE.men[0], lvl = cl(mem.get("lvl", 1) | 0, 0, 3), scr = "load", dots = [], sound = mem.get("sound", true), far = 0;
let g = { ph: "idle", t: 0, sw: -1, fx: [] }, cam = null, clock = 0, last = 0;
const still = matchMedia("(prefers-reduced-motion: reduce)");

// ── the men ──
let ART = null, SHEET = null, sprites = new Map();
const hsv = (r, g, b) => { const n = Math.max(r, g, b), m = Math.min(r, g, b), s = n ? (n - m) / n : 0; let h = 0; if (s) { const l = n - m, c = (n - r) / l, u = (n - g) / l, d = (n - b) / l; h = r === n ? d - u : g === n ? 2 + c - d : 4 + u - c; h /= 6; if (h < 0) h += 1; } return [h, s, n / 255]; };
const rgb = (h, s, v) => { const f = (n) => { const k = (n + h * 6) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255); }; return [f(5), f(3), f(1)]; };
// SmallBall's own recolor (same rules as kitPal in scripts/sky.mjs)
function kitPal(pal, hat, uni, skin) {
  const hh = (hat & 15) / 15, hs = (hat >> 4 & 15) / 15, uh = (uni & 7) / 7, us = (uni >> 3 & 7) / 7, ua = (uni >> 6 & 3) / 3, ss = (skin & 3) / 3;
  return pal.map(([r, g, b, a], i) => {
    if (i < 4) return [r, g, b, Math.round(a * .6)];
    const [h, s, v] = hsv(r, g, b), lift = (e, t, n) => Math.min(1, v * (e * (n - t) + t));
    if (s < .07 || (h > .34 && s < .2)) return [...rgb(uh, ua, lift(us, .5, 1.2)), a];
    if (h > .58 && h < .7) return [...rgb(hh, hs, v), a];
    if (a < 255 && h > .2 && h < .4) return [r, g, b, a];
    return [...rgb(h, s, lift(ss, .4, 1.3)), a];
  });
}
function paint(hat, uni, skin) {
  const k = hat + "," + uni + "," + skin; if (sprites.has(k)) return sprites.get(k);
  const c = document.createElement("canvas"); c.width = ART.w; c.height = ART.h; const x = c.getContext("2d"), im = x.createImageData(ART.w, ART.h), d = im.data, pal = kitPal(ART.pal, hat, uni, skin);
  for (let i = 0; i < SHEET.length; i++) { const q = SHEET[i]; if (q) { const p = pal[q]; d[i * 4] = p[0]; d[i * 4 + 1] = p[1]; d[i * 4 + 2] = p[2]; d[i * 4 + 3] = p[3]; } }
  x.putImageData(im, 0, 0); if (sprites.size > 5) sprites.delete(sprites.keys().next().value); sprites.set(k, c); return c;
}
const looks = mem.get("looks", {}), skinOf = (m) => (m.id in looks ? looks[m.id] : m.skin == null ? 1 : m.skin) & 3;
const cell = (k, n) => { const a = ART.at[k]; n = cl(Math.floor(n), 0, a.n - 1); return [a, (n % a.c) * a.w, a.y + Math.floor(n / a.c) * a.h]; };

// ── teams ──
const J = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return r.json(); };
const tidy = (s) => String(s || "").replace(/~[^~]*~/g, " ").replace(/[*_~|]+/g, " ").replace(/\s+/g, " ").trim().replace(/^[^\p{L}\p{N}]+$/u, "");
const S = "../realstats/";
let lists = null;
function files() {   // every club seen in Real Stats: names, men, colors, lefties. Asked for only when somebody looks for a team
  return lists || (lists = Promise.all([J(S + "all/clubs.json"), J(S + "all/names.json"), J("../cards/club-colors.json").catch(() => ({ c: {} })), J(S + "hands.json").catch(() => ({ l: [] }))])
    .then(([a, b, k, h]) => ({ clubs: Object.entries(a.c).map(([t, r]) => [+t, tidy(r[0])]), men: b.p, col: k.c, left: new Set(h.l) }))
    .catch((e) => { lists = null; throw e; }));
}
async function loadClub(t) {
  const F = await files(), row = F.clubs.find((r) => r[0] === +t), k = F.col[t] || [HOUSE.hat, HOUSE.uni], men = F.men.filter((r) => r[2] === +t).map((r) => ({ id: r[0], n: tidy(r[1]) || "Player", L: F.left.has(r[0]) ? 1 : 0 }));
  if (!men.length) throw new Error("no men");
  return { t: +t, n: (row && row[1]) || "Club " + t, hat: k[0], uni: k[1], men, at: Date.now() };
}
function useClub(c, id) { club = c; man = c.men.find((m) => String(m.id) === String(id)) || c.men[0]; if (c.t) mem.set("club", c); mem.set("man", man.id); }

// ── TP, the guardrail (Slip, Dec 23): every swing uses some, a man at 0 naps, and grown-ups set the speed and refills ──
// Pretend TP: it has nothing to do with the club's real TP. It's kept by spot in the lineup, so switching teams doesn't refill it.
const SPEED = [["Slow", 4], ["Regular", 2], ["Fast", 1], ["No limit", 0]];   // rounds of 10 swings on a full tank
const FILL = [["hour", "After an hour"], ["day", "Every morning"], ["me", "Only when I do it"]];
let par = Object.assign({ pin: "", speed: 1, fill: "day" }, mem.get("par", {})), tank = mem.get("tp", { at: 0, v: [] });
const rounds = () => SPEED[par.speed][1], spot = (m) => club.men.indexOf(m), day = (t) => new Date(t - 5 * 36e5).toDateString();   // a new day starts at 5 AM
const saveTank = () => mem.set("tp", tank);
function fillUp() { tank = { at: 0, v: [] }; saveTank(); }
function tp(m) {
  if (!rounds()) return 100;
  if (tank.at && ((par.fill === "day" && day(tank.at) !== day(Date.now())) || (par.fill === "hour" && Date.now() - tank.at > 36e5))) fillUp();
  const v = tank.v[spot(m)]; return v == null ? 100 : v;
}
function tire(m) { if (!rounds()) return; const left = tp(m) - 100 / (rounds() * SWINGS); tank.v[spot(m)] = left < .5 ? 0 : left; tank.at = Date.now(); saveTank(); }   // at = the last swing
const awake = () => club.men.filter((m) => tp(m) > 0);
const WAKE = { hour: "They'll be ready in an hour.", day: "They'll be ready in the morning.", me: "Ask a grown-up to fill them up." };
function bar(m) { const o = document.createElement("span"), i = document.createElement("i"), v = Math.ceil(tp(m)); o.className = "tp" + (v > 50 ? "" : v > 20 ? " mid" : " low"); o.setAttribute("role", "img"); o.setAttribute("aria-label", v + " TP left"); i.style.width = v + "%"; o.append(i); return o; }

// ── sounds ──
let AC = null;
function noise(k) {
  if (!sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
    const n = AC.currentTime;
    if (k === "win") { [523, 659, 784, 1047].forEach((f, i) => { const o = AC.createOscillator(), v = AC.createGain(), t = n + i * .09; o.type = "square"; o.frequency.value = f; v.gain.setValueAtTime(.05, t); v.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + .18); }); return; }
    if (k === "crack") { const o = AC.createOscillator(), v = AC.createGain(); o.frequency.setValueAtTime(210, n); o.frequency.exponentialRampToValueAtTime(60, n + .1); v.gain.setValueAtTime(.55, n); v.gain.exponentialRampToValueAtTime(.001, n + .12); o.connect(v).connect(AC.destination); o.start(n); o.stop(n + .13); }   // the thump under the crack
    const len = { crack: .09, splash: .7, swish: .18, cheer: 1.3 }[k], b = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, k === "crack" ? 6 : 2) * (k === "cheer" ? Math.min(1, i / d.length * 6) : 1);
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), v = AC.createGain(); s.buffer = b; f.type = k === "crack" ? "bandpass" : "lowpass"; f.frequency.value = k === "crack" ? 1900 : k === "cheer" ? 1300 : 900; if (k === "swish") { f.type = "bandpass"; f.frequency.setValueAtTime(400, n); f.frequency.exponentialRampToValueAtTime(2600, n + .12); }
    v.gain.value = k === "swish" ? .45 : k === "cheer" ? .3 : .5; s.connect(f).connect(v).connect(AC.destination); s.start();
  } catch (_) {}
}

// ── the game ──
const say = (a, b) => { const [x, y] = $("say").children; x.textContent = a || ""; y.textContent = b || ""; };
const homers = () => dots.filter((d) => d === "hr").length, plural = (n) => n + (n === 1 ? " homer" : " homers");
const bestKey = () => man.id + "/" + lvl, bests = mem.get("best", {});
function show(s) { scr = s; $("game").dataset.scr = s; $("start").hidden = s !== "start"; $("swing").hidden = $("score").hidden = $("stop").hidden = s !== "hit"; full(); }
function score() { $("dots").replaceChildren(...Array.from({ length: SWINGS }, (_, i) => { const d = document.createElement("i"); d.className = dots[i] || ""; return d; })); $("hrs").textContent = plural(homers()); $("tpp").replaceChildren(...(rounds() ? [bar(man)] : [])); }
function play() {
  if (tp(man) <= 0) { const m = awake()[0]; if (m) { man = m; mem.set("man", m.id); start(); } return; }
  dots = []; far = 0; show("hit"); score(); next(); $("swing").focus({ preventScroll: true });
}
function next() { const L = LEVELS[lvl]; g = { ph: L.T ? "wind" : "tee", t: 0, sw: -1, fx: [], T: L.T * (lvl === 3 && Math.random() < .3 ? 1.35 : 1) }; say(); }
const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (_) {} };   // Android only: iPhones have no buzz on web pages
function swing() {
  if (scr !== "hit" || g.sw >= 0 || (g.ph !== "tee" && g.ph !== "pitch")) return;
  const b = $("swing"); b.classList.remove("kick"); void b.offsetWidth; b.classList.add("kick"); buzz(10);
  g.sw = 0; g.off = g.ph === "tee" ? 0 : g.t + LAG - g.T; noise("swish");
}
// how far along (dx, dy) from home the wall is
function wall(W, dx, dy) {
  let f = 999;
  for (let i = 0; i < W.length - 1; i++) { const [x1, y1] = W[i], ex = W[i + 1][0] - x1, ey = W[i + 1][1] - y1, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-6) continue; const px = x1 - HX, py = y1 - HY, t = (px * ey - py * ex) / den, u = (px * dy - py * dx) / den; if (t > 0 && u >= 0 && u <= 1) f = Math.min(f, t); }
  return f > 900 ? 420 : f;
}
function contact() {
  const L = LEVELS[lvl], e = g.off; if (Math.abs(e) > L.win) { g.missed = true; return; }
  const hr = !L.T ? Math.random() < .6 : Math.abs(e) <= L.perf || Math.random() < .25;
  const a = cl(!L.T ? (Math.random() - .5) * 60 : e / L.win * 34 * (man.L ? -1 : 1) + (Math.random() - .5) * 14, -42, 42) * Math.PI / 180;   // early = pulled, late = the other way
  const dx = Math.sin(a), dy = -Math.cos(a) * .86, f = wall(hr ? K.top : K.foot, dx, dy), d = f * (hr ? 1.05 + Math.random() * .12 : .42 + Math.random() * .46);
  g.fly = { x: cl(HX + dx * d, 24, K.w - 24), y: Math.max(26, HY + dy * d), h: hr ? 135 : 30 + Math.random() * 60, D: hr ? 2.1 : 1.35, hr, ft: Math.round(d * K.ft) };
  g.ph = "fly"; g.t = 0; noise("crack"); buzz(hr ? [45, 30, 70] : 35);
  g.sw = LAG; g.stop = hr ? .11 : .06; g.jolt = hr ? 1 : .5;   // the bat and ball stick for a blink, then the park shakes
  say(hr ? "BOOM!" : "Nice hit!");
}
function land(kind) {
  const F = g.fly; dots.push(kind); tire(man); g.ph = "done"; g.t = 0; score();
  if (F) far = Math.max(far, F.ft);
  if (kind === "hr") {
    const wet = K.snd === "splash"; noise(K.snd);
    if (!still.matches) for (let i = 0; i < 46; i++) g.fx.push({ x: F.x, y: F.y, vx: (Math.random() - .5) * 120, vy: -40 - Math.random() * 130, c: (wet ? ["#fff", "#bfe9ff", "#7cc8f0"] : ["#ffc629", "#fff", "#c8102e"])[i % 3], t: 0 });
    say(K.hr, "Home run! " + F.ft + " feet");
  } else if (kind === "hit") say("Nice hit!", F.ft + " feet");
  else say(g.sw >= 0 ? "Whoosh!" : "Get the next one!", g.missed ? (g.off < 0 ? "Swing a little later" : "Swing a little sooner") : "");
}
function over() {
  const n = homers(), k = bestKey(), was = bests[k] || 0;
  if (n > was) { bests[k] = n; mem.set("best", bests); }
  noise("win"); g = { ph: "idle", t: 0, sw: -1, fx: [] }; say(); start(plural(n) + "!", n > was ? "New best for " + man.n + "!" : (far ? "Longest hit: " + far + " feet." : "Next time!")); $("play").focus({ preventScroll: true });
}
function step(dt) {
  clock += dt; if (g.stop > 0) { g.stop -= dt; return; }
  g.t += dt; if (g.jolt > 0) g.jolt = Math.max(0, g.jolt - dt * 4);
  if (g.sw >= 0) { const was = g.sw; g.sw += dt; if (was < LAG && g.sw >= LAG && (g.ph === "pitch" || g.ph === "tee")) contact(); }
  if (scr === "hit") {
    if (g.ph === "wind" && g.t > 1.05) { g.ph = "pitch"; g.t = 0; }
    else if (g.ph === "pitch" && g.t > g.T + .34) land("miss");
    else if (g.ph === "fly" && g.t > g.fly.D) land(g.fly.hr ? "hr" : "hit");
    else if (g.ph === "done" && g.t > (g.fly && g.fly.hr ? 1.9 : 1.15)) dots.length >= SWINGS || tp(man) <= 0 ? over() : next();
  }
  for (const p of g.fx) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; }
}

// ── drawing (positions are the park picture's own pixels; the camera turns them into screen pixels) ──
const cv = $("cv"), c = cv.getContext("2d"); let W = 0, H = 0, U = 1;
function size() { const r = $("view").getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d); if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; U = d; cam = null; } }
const P = (x, y) => [(x - cam.x) * cam.z + cam.ox, (y - cam.y) * cam.z + cam.oy];
function sprite(im, k, n, x, y) { const [a, sx, sy] = cell(k, n), [X, Y] = P(x, y), z = cam.z; c.drawImage(im, sx, sy, a.w, a.h, Math.round(X - a.ax * z), Math.round(Y - a.ay * z), a.w * z, a.h * z); }
function ball(x, y, h, big) {
  const [X, Y] = P(x, y), r = Math.max(4 * U, 2.6 * cam.z * big) * (1 + h / 260), B = Y - h * cam.z;
  c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(X, Y, r, r * .55, 0, 0, 7); c.fill();
  c.fillStyle = "#fff"; c.strokeStyle = "#12294d"; c.lineWidth = Math.max(U, r * .16); c.beginPath(); c.arc(X, B, r, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = "#c8102e"; c.lineWidth = Math.max(U * .8, r * .13); for (const s of [-1, 1]) { c.beginPath(); c.arc(X + s * r * 1.05, B, r * .8, s < 0 ? -.8 : 2.35, s < 0 ? .8 : 3.95); c.stroke(); }
}
function draw(dt) {
  if (!W || !H || !K) return;
  const wide = W >= H, calm = still.matches, tick = calm ? 0 : clock, L = LEVELS[lvl], up = (g.ph === "fly" && (calm || g.t > .22)) || (g.ph === "done" && g.fly), hit = scr === "hit";
  let to = { ox: W * (wide && !up ? .38 : .5), oy: H * .5 };
  if (up) { const F = g.fly, u = calm || g.ph === "done" ? 1 : Math.min(1, g.t / F.D); Object.assign(to, { x: HX + (F.x - HX) * u, y: HY + (F.y - HY) * u - F.h * 3 * u * (1 - u), z: Math.min(W / 300, H / 270) }); }
  else Object.assign(to, hit ? frame(wide ? 62 : 108, K.mound[1] - 37, HY + 14, 108) : frame(wide ? 20 : 56, HY - 42, HY + 14, 80));
  function frame(top, y1, y2, w) { const t = top * U, z = Math.min(W / w, (H - t) / (y2 - y1)); return { x: HX, y: (y1 + y2) / 2, z, oy: t + (H - t) / 2 }; }   // keep y1 to y2 below the score and above the controls
  to.z = Math.max(to.z, W / K.w, H / K.h); to.x = cl(to.x, to.ox / to.z, K.w - (W - to.ox) / to.z); to.y = cl(to.y, to.oy / to.z, K.h - (H - to.oy) / to.z);
  if (!cam || calm) cam = to; else { const k = 1 - Math.exp(-dt * 6); for (const q in to) cam[q] += (to[q] - cam[q]) * k; }
  const own = cam; if (g.jolt > 0 && !calm) cam = { ...cam, ox: cam.ox + Math.sin(g.jolt * 40) * g.jolt * 7 * U, oy: cam.oy + Math.cos(g.jolt * 33) * g.jolt * 7 * U };
  paintAll(hit, L, tick); cam = own;
}
// SmallBall's swing: the bat starts at frame 19, meets the ball at 24, then follows through
const swingAt = (t) => (t < LAG ? 20 + 4 * t / LAG : 24 + (t - LAG) * 80);
function batTrail(n) {   // the white streak the bat leaves
  const at = (k) => (k < 24 ? 70 * (24 - k) / 4 : -18 * (k - 24)), side = man.L ? -1 : 1, [X, Y] = P(HX + (man.L ? 9 : -10), HY - 12), z = cam.z;
  if (n > 38) return; const a = at(Math.min(n, 34)), len = n > 34 ? 60 * (38 - n) / 4 : 100;
  c.save(); c.translate(X, Y); c.scale(side, 1); c.strokeStyle = "#fff"; c.lineWidth = 4.5 * z;
  for (let i = 0; i < 10; i++) { const p = Math.min(70, a + len * i / 10), q = Math.min(70, a + len * (i + 1) / 10); if (q <= p) break; c.globalAlpha = .55 * (1 - i / 10); c.beginPath(); c.ellipse(0, 0, 29 * z, 17 * z, 0, p * Math.PI / 180, q * Math.PI / 180); c.stroke(); }
  c.restore();
}
function paintAll(hit, L, tick) {
  const calm = still.matches;
  c.fillStyle = "#2a6f9e"; c.fillRect(0, 0, W, H);
  if (park.naturalWidth) { c.imageSmoothingEnabled = true; const [x, y] = P(0, 0); c.drawImage(park, x, y, K.w * cam.z, K.h * cam.z); }
  if (!ART) return;
  c.imageSmoothingEnabled = false;
  if (hit && L.T) sprite(paint(0xf5, 8, 2), "pitch", g.ph === "wind" ? g.t / 1.05 * 50 : Math.min(91, 50 + (g.ph === "pitch" ? g.t * 60 : 41)), ...K.mound);
  if (hit && !L.T) { const [X, Y] = P(HX + 2, HY), z = cam.z; c.fillStyle = "#12294d"; c.fillRect(X - z * .9, Y - z * 13, z * 1.8, z * 13); c.fillRect(X - z * 4, Y - z, z * 8, z * 1.6); }
  // the ring that says when (T-Ball and Rookie)
  if (hit && lvl < 2 && g.sw < 0 && (g.ph === "pitch" || g.ph === "tee")) {
    const [X, Y] = P(HX + 2, HY - 12), tee = g.ph === "tee", r = 4.7 * cam.z, u = tee ? (calm ? 0 : .15 + .15 * Math.sin(clock * 5)) : cl(1 - (g.t + LAG) / g.T, 0, 1), now = tee || Math.abs(g.t + LAG - g.T) < L.win;
    c.lineWidth = 1.2 * cam.z; c.strokeStyle = now ? "#ffc629" : "#fff"; c.beginPath(); c.arc(X, Y, r * (1 + u * 4.4), 0, 7); c.stroke();
    if (!tee) { c.globalAlpha = .7; c.beginPath(); c.arc(X, Y, r, 0, 7); c.stroke(); c.globalAlpha = 1; }
  }
  const sw = g.sw >= 0, S = man.L ? "L" : "", idle = ART.at["idle" + S].n;
  if (sw && !calm) batTrail(swingAt(g.sw));
  sprite(paint(club.hat, club.uni, skinOf(man)), sw ? "swing" + S : "idle" + S, sw ? swingAt(g.sw) : (tick * 14) % idle, HX + (man.L ? 11 : -12), HY + 5);
  if (!hit) return;
  if (g.jolt > 0 && g.ph === "fly") {   // the flash where bat meets ball
    const [X, Y] = P(HX + 2, HY - 12), q = (g.stop > 0 ? 1 : g.jolt * g.jolt * .8) * cam.z; c.fillStyle = "#fff"; c.strokeStyle = "#ffc629"; c.lineWidth = q * .9; c.beginPath();
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, d = (i % 2 ? 4 : g.fly.hr ? 11 : 8) * q; c[i ? "lineTo" : "moveTo"](X + Math.cos(a) * d, Y + Math.sin(a) * d); } c.closePath(); c.fill(); c.stroke();
  }
  if (g.ph === "tee") ball(HX + 2, HY, 14.5, 1);
  if (g.ph === "pitch") { const u = Math.min(1.12, g.t / g.T); const [mx, my] = K.mound; ball(mx + (HX + 1 - mx) * u, my - 10 + (HY + 8 - my) * u, 20 - 9 * u, 1); }
  if (g.ph === "fly") { const F = g.fly, u = Math.min(1, g.t / F.D); ball(HX + (F.x - HX) * u, HY + (F.y - HY) * u, 11 * (1 - u) + F.h * 4 * u * (1 - u), 1.5); }
  if (g.ph === "done" && g.fly) {
    const F = g.fly; if (!F.hr) ball(F.x, F.y, 0, 1.5);
    else if (K.snd === "splash") { const [X, Y] = P(F.x, F.y); c.strokeStyle = "#fff"; c.lineWidth = 3 * U; for (const o of [0, .25]) { const t = g.t - o; if (t > 0 && t < 1.2) { c.globalAlpha = 1 - t / 1.2; c.beginPath(); c.ellipse(X, Y, (10 + t * 45) * U, (5 + t * 22) * U, 0, 0, 7); c.stroke(); } } c.globalAlpha = 1; }
  }
  for (const p of g.fx) if (p.t < 1.3) { const [X, Y] = P(p.x, p.y); c.fillStyle = p.c; c.fillRect(X - 3 * U, Y - 3 * U, 6 * U, 6 * U); }
}
function loop(ms) { const dt = Math.min(.05, (ms - (last || ms)) / 1000); last = ms; step(dt); draw(dt); requestAnimationFrame(loop); }

// ── the screens ──
function start(title, note) {
  show("start"); $("title").textContent = title || "Hit!"; $("play").textContent = title ? "Hit again!" : "Play ball!";
  const b = bests[bestKey()], nap = tp(man) <= 0, any = awake().length;
  if (nap) { if (!title) $("title").textContent = any ? "Nap time!" : "All tired out!"; $("play").textContent = any ? "Next guy up!" : "Good night!"; note = (title && note ? note + " " : "") + (any ? "He's out of TP." : "Great swinging! " + WAKE[par.fill]); }
  $("play").disabled = nap && !any; $("tps").replaceChildren(...(rounds() ? [bar(man)] : [])); $("game").classList.toggle("nap", nap);
  $("who").textContent = man.n; $("whobest").textContent = note || (b ? "Best: " + plural(b) : club.t ? club.n : "");
  $("lv").replaceChildren(...LEVELS.map((L, i) => { const x = document.createElement("button"), s = document.createElement("small"); x.type = "button"; x.append(L.name, s); s.textContent = L.age; x.setAttribute("aria-pressed", i === lvl); x.onclick = () => { lvl = i; mem.set("lvl", i); start(); $("lv").children[i].focus(); }; return x; }));
  $("lvt").textContent = LEVELS[lvl].text;
}
function guys() {
  $("gh").textContent = club.n || "Who's up?";
  $("grid").replaceChildren(...club.men.map((m) => {
    const b = document.createElement("button"), p = document.createElement("canvas"), s = document.createElement("small"), top = Math.max(0, ...LEVELS.map((_, i) => bests[m.id + "/" + i] || 0));
    b.type = "button"; b.setAttribute("aria-pressed", m === man); p.width = p.height = 48; s.textContent = tp(m) <= 0 ? "Napping" : top ? "Best: " + plural(top) : "New!";
    if (ART) { const [a, x, y] = cell("idle" + (m.L ? "L" : ""), 0), k = p.getContext("2d"); k.drawImage(paint(club.hat, club.uni, skinOf(m)), x, y, a.w, a.h, Math.round(24 - a.w / 2), 46 - a.ay, a.w, a.h); }
    b.append(p, m.n, ...(rounds() ? [bar(m)] : []), s); b.onclick = () => { man = m; mem.set("man", m.id); guys(); $("grid").children[club.men.indexOf(m)].focus(); }; return b;
  }));
  $("lookn").textContent = man.n + "'s look";
  $("look").replaceChildren(...[0, 1, 2, 3].map((i) => { const b = document.createElement("button"); b.type = "button"; b.style.background = ["#6b4a34", "#a06f4e", "#cf9468", "#f3bd92"][i]; b.setAttribute("aria-label", "Skin " + (i + 1)); b.setAttribute("aria-pressed", skinOf(man) === i); b.onclick = () => { looks[man.id] = i; mem.set("looks", looks); guys(); $("look").children[i].focus(); }; return b; }));
}
function parks() {
  const row = (x, on, go) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", on); b.append(...x); b.onclick = go; return b; }, tx = (t, k) => { const e = document.createElement(k); e.textContent = t; return e; };
  const go = (f) => () => { usePark(f, true); $("parks").close(); };
  $("pgrid").replaceChildren(...PARKS.map((p) => { const i = document.createElement("img"); i.src = "parks/" + p.f + ".th.jpg?v=1"; i.alt = ""; i.width = 280; i.height = Math.round(280 * p.h / p.w); return row([i, tx(p.name, "b"), tx("Art by " + p.by, "small")], p === K, go(p.f)); }),
    row([tx("?", "i"), tx("Surprise me!", "b"), tx("Any park", "small")], false, () => { const o = PARKS.filter((p) => p !== K); go(o[Math.floor(Math.random() * o.length)].f)(); }));
}
const note = (t) => { const p = document.createElement("p"); p.textContent = t; $("hits").replaceChildren(p); };
async function pickClub(t) {
  note("Getting the team...");
  try { useClub(await loadClub(t)); $("hits").replaceChildren(); $("q").value = ""; guys(); $("gh").scrollIntoView({ block: "start" }); } catch (_) { note("That team didn't load. Try again in a bit."); }
}
async function find(e) {
  e.preventDefault(); const q = $("q").value.trim().toLowerCase().replace(/^#/, ""); if (!q) return; note("Looking...");
  let L; try { L = (await files()).clubs; } catch (_) { note("The team list didn't load. Try again in a bit."); return; }
  const id = L.find((r) => String(r[0]) === q); if (id) return pickClub(id[0]);
  const hits = q.length < 3 ? [] : L.filter((r) => r[1].toLowerCase().includes(q)).slice(0, 8);
  if (!hits.length) return note(q.length < 3 && !/^\d+$/.test(q) ? "Type at least 3 letters." : "No team found. Only clubs that have played lately are here.");
  $("hits").replaceChildren(...hits.map((r) => { const b = document.createElement("button"); b.type = "button"; b.textContent = r[1] || "Club " + r[0]; b.onclick = () => pickClub(r[0]); return b; }));
}
// the grown-ups' screen: a 4-digit PIN they make up the first time, then the TP settings. It keeps kids out of the settings; it isn't a real lock.
let pin = "", pinMsg = "";
function grown(open) {
  $("gpin").hidden = open; $("gset").hidden = !open;
  if (!open) {
    $("gask").textContent = pinMsg || (par.pin ? "Type your PIN." : "Make up a 4-digit PIN. You'll need it to get back in here.");
    $("gdots").textContent = "●".repeat(pin.length) + "○".repeat(4 - pin.length);
    $("gforgot").hidden = !par.pin; return;
  }
  const opts = (id, L, on, set) => $(id).replaceChildren(...L.map(([v, t]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", v === on); b.onclick = () => { set(v); mem.set("par", par); grown(true); [...$(id).children].find((x) => x.textContent === t).focus(); }; return b; }));
  opts("gspeed", SPEED.map((x, i) => [i, x[0]]), par.speed, (v) => { par.speed = v; });
  opts("gfill", FILL, par.fill, (v) => { par.fill = v; });
  const n = club.men.length, R = rounds();
  $("gsay").textContent = R ? `Each guy gets ${R * SWINGS} swings. With ${n} guys, that's about ${Math.round(n * R * .75)} minutes of hitting.` : "Swings don't use any TP. They can play as long as they like.";
  $("gleft").textContent = R ? `${awake().length} of ${n} guys still have TP.` : "";
}
function key(k) {
  pinMsg = ""; if (k === "back") pin = pin.slice(0, -1); else if (pin.length < 4) pin += k;
  if (pin.length === 4) {
    if (!par.pin) { par.pin = pin; mem.set("par", par); pin = ""; return grown(true); }
    const ok = pin === par.pin; pin = ""; if (ok) return grown(true); pinMsg = "That's not it. Try again.";
  }
  grown(false);
}
function snd() { $("snd").textContent = sound ? "Sound on" : "Sound off"; $("snd").setAttribute("aria-pressed", sound); }
// the game covers the whole page while you bat on a phone, or when Full screen is on
let wantFull = false; const small = matchMedia("(max-width:820px),(max-height:520px)");
function full() { const on = wantFull || (scr === "hit" && small.matches); $("game").classList.toggle("big", on); document.body.style.overflow = on ? "hidden" : ""; $("big").hidden = scr === "hit" && small.matches; $("big").setAttribute("aria-pressed", wantFull); $("big").textContent = wantFull ? "Small screen" : "Full screen"; size(); }
function big(on) { wantFull = on; full(); }

$("play").onclick = play;
$("swing").addEventListener("pointerdown", (e) => { e.preventDefault(); swing(); });
cv.addEventListener("pointerdown", swing);
addEventListener("keydown", (e) => { if (scr !== "hit" || e.repeat || (e.key !== " " && e.key !== "Enter")) return; const t = e.target; if (t.closest && t.closest("button,a,input,dialog") && t !== $("swing")) return; e.preventDefault(); swing(); });
$("stop").onclick = () => { say(); g = { ph: "idle", t: 0, sw: -1, fx: [] }; start(); $("play").focus({ preventScroll: true }); };
$("pick").onclick = () => { guys(); $("guys").showModal(); };
$("grown").onclick = () => { pin = pinMsg = ""; grown(false); $("gdlg").showModal(); };
$("gkeys").onclick = (e) => { const b = e.target.closest("button"); if (b) key(b.dataset.k); };
$("gdlg").addEventListener("keydown", (e) => { if ($("gpin").hidden) return; if (/^\d$/.test(e.key)) key(e.key); else if (e.key === "Backspace") key("back"); });
$("gfull").onclick = () => { fillUp(); grown(true); $("gleft").textContent = "Done! Everybody has full TP."; };
$("gdone").onclick = () => $("gdlg").close();
$("gdlg").addEventListener("close", () => start());
$("ppick").onclick = () => { parks(); $("parks").showModal(); };
$("pdone").onclick = () => $("parks").close();
$("parks").addEventListener("close", () => start());
$("done").onclick = () => $("guys").close();
$("guys").addEventListener("close", () => { cam = null; start(); });
$("find").onsubmit = find;
$("snd").onclick = () => { sound = !sound; mem.set("sound", sound); snd(); };
$("big").onclick = () => { const on = !wantFull; big(on); try { if (on) { const r = document.documentElement.requestFullscreen; r && r.call(document.documentElement).catch(() => {}); } else if (document.fullscreenElement) document.exitFullscreen(); } catch (_) {} };
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) big(false); });
$("forget").onclick = () => { try { Object.keys(localStorage).filter((k) => k.startsWith("hit-")).forEach((k) => localStorage.removeItem(k)); } catch (_) {} for (const o of [looks, bests]) for (const k in o) delete o[k]; par = { pin: "", speed: 1, fill: "day" }; tank = { at: 0, v: [] }; club = HOUSE; man = HOUSE.men[0]; lvl = 1; sound = true; usePark(); snd(); $("gdlg").close(); };
const fit = () => { if (!$("game").classList.contains("big")) document.documentElement.style.setProperty("--bar", Math.round($("game").getBoundingClientRect().top + scrollY) + "px"); size(); };
addEventListener("resize", fit); new ResizeObserver(fit).observe(document.body); if ("ResizeObserver" in window) new ResizeObserver(size).observe($("view"));

async function boot() {
  snd(); fit(); requestAnimationFrame(loop);
  const ask = new URLSearchParams(location.search), t = Number(ask.get("club")) || 0, kept = mem.get("club", null), id = mem.get("man", "");
  const art = (async () => {
    const [a, p, b] = await Promise.all([J("men.json?v=1"), J("parks.json?v=1"), fetch("men.bin?v=1").then((r) => { if (!r.ok) throw new Error("men.bin " + r.status); return r.blob(); })]);
    PARKS = p.parks; usePark(ask.get("park") || mem.get("park", ""));
    SHEET = new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); ART = a;
  })();
  // the kept team is up right away; its men are looked up again after three days
  const mine = kept && kept.men && kept.men.length && (!t || t === kept.t) ? kept : null;
  if (mine) useClub(mine, id); else man = HOUSE.men.find((m) => m.id === id) || man;
  const get = t || (mine && mine.t), team = get && !(mine && Date.now() - mine.at < 2592e5) ? loadClub(get).then((x) => { if (scr === "load") useClub(x, id); else mem.set("club", x); }).catch(() => {}) : null;
  try { await art; } catch (e) { console.error(e); say("Rain delay", "The game didn't load. Reload the page, or try a newer browser."); return; }
  await Promise.race([team, new Promise((r) => setTimeout(r, 4000))]);
  if (scr === "load") start();
}
boot();
