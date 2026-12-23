// ⚾ Hit! (smallball.club/hit/): SmallBall mini games (Hit, Catch, Pitch, Throw, Run, Steal and Mitt, plus whole games) with SmallBall's own men, for kids and grown-ups.
// It never talks to SmallBall and saves nothing on a server: team, guy, look, level, TP, the PIN and best scores stay in this browser (hit-*).
// Teams come from the site's own files: docs/realstats/ (club names, men, hands.json) and docs/cards/club-colors.json.
// The men are SmallBall's sprites as color numbers (men.bin, made by scripts/hit-art.mjs), painted here in the club's colors.
import * as R from "./rules.mjs?v=3";
const $ = (id) => document.getElementById(id), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const mem = { get(k, d) { try { const v = JSON.parse(localStorage.getItem("hit-" + k)); return v == null ? d : v; } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem("hit-" + k, JSON.stringify(v)); } catch (_) {} } };

// The games. what = the word on the scoreboard, go/again = the green button
const GAMES = { hit: { name: "Hit", title: "Hit!", one: "homer", many: "homers", again: "Hit again!" }, catch: { name: "Catch", title: "Catch!", one: "catch", many: "catches", again: "More fly balls!" }, pitch: { name: "Pitch", title: "Pitch!", one: "strike", many: "strikes", again: "Pitch again!" }, throw: { name: "Throw", title: "Throw!", one: "out", many: "outs", again: "More grounders!" }, run: { name: "Run", title: "Run!", one: "base", many: "bases", again: "Run again!" }, steal: { name: "Steal", title: "Steal!", one: "steal", many: "steals", again: "Steal again!" }, mitt: { name: "Mitt", title: "Behind the plate!", one: "grab", many: "grabs", again: "More pitches!" }, inning: { name: "Game", title: "Play a game!", one: "run", many: "runs", again: "Play ball!" } };
// T = seconds from the pitcher's hand to the plate (0 = a ball on a tee), win = how far off a swing can be and still hit, perf = a sure homer
const LEVELS = [
  { name: "T-Ball", age: "3 to 6", T: 0, win: 9, perf: 9, text: "The ball sits on a tee. Every swing is a hit." },
  { name: "Rookie", age: "7 to 9", T: 1.7, win: .32, perf: .13, text: "Slow pitches. Swing when the ring turns gold." },
  { name: "All-Star", age: "10 to 12", T: 1.2, win: .22, perf: .075, text: "Faster pitches, and no ring to help." },
  { name: "Big League", age: "13 and up", T: .85, win: .15, perf: .045, text: "Real heat, with change-ups. Good luck, grown-ups." }
];
// Catch: D = seconds the ball is in the air, run = how far he may have to go (park pixels), r = how close is close enough, ring = show where it lands
const FLIES = [
  { D: 4.4, run: 80, r: 30, ring: 1, text: "Big slow fly balls. Touch the ring to run there, or drag to steer." },
  { D: 3.5, run: 120, r: 21, ring: 1, text: "Drag to steer under the ball before the ring closes." },
  { D: 2.9, run: 150, r: 16, ring: 1, text: "Quicker balls, and some try to leave the park." },
  { D: 2.35, run: 165, r: 12, ring: 0, text: "No ring. Read the ball and its shadow." }
], RUN = 100;   // park pixels a second
// Pitch: r = how close to the mitt is a strike (park pixels), out = how far from the middle the mitt sets up, bat = he hits mistakes, call = the catcher asks for a pitch, clock = seconds to throw it
const PITCHES = [
  { r: 99, out: 0, text: "Flick the ball to the mitt. Every one's a strike!" },
  { r: 9, out: 5, text: "Draw a line down to the mitt." },
  { r: 6.5, out: 10, bat: 1, text: "Hit the mitt. Draw a bend to fool the batter." },
  { r: 5, out: 9, bat: 1, call: 1, clock: 6, text: "Throw what the catcher calls, before time runs out." }
], CURVE = 7;   // a bend this wide is a curve
// Throw: T = seconds a runner needs to reach the next base (the batter needs a third more), roll = seconds until he has the ball, two = turn two, lit = the right base glows
const GROUNDERS = [
  { T: 0, roll: 1.1, lit: 1, text: "Tap the glowing base to throw there. Every throw gets him!" },
  { T: 4.4, roll: 1, lit: 1, text: "Tap the glowing base before the runner gets there." },
  { T: 3.3, roll: .9, lit: 1, two: 1, text: "Turn two! Tap the first glowing base, then the next." },
  { T: 2.8, roll: .8, two: 1, text: "No glow. Get the lead runner, then turn two." }
], ARM = 270;   // how fast a throw goes, park pixels a second
// Run: T = seconds from base to base, lit = the farthest base he can make glows
const DASHES = [
  { T: 1.7, lit: 1, text: "Hold to run to the glowing base. You're always safe!" },
  { T: 1.75, lit: 1, text: "Hold to run. Let go as he gets to the glowing base, and he slides in." },
  { T: 1.45, text: "Watch the throw. Slide in, or keep holding and go for one more base." },
  { T: 1.2, text: "Quick men, strong arms. How many bases can you get?" }
], ZONE = .36, GUN = 300;   // ZONE = how far before a base a slide can start, GUN = how fast their throws go
// Steal: jump = the slowest start that still beats the throw, fake = how often the pitcher only pretends
const STEALS = [
  { jump: 0, text: "Tap when the coach yells GO! You're always safe." },
  { jump: 1.1, text: "Wait for GO, then tap as fast as you can." },
  { jump: .72, fake: .45, text: "Go on GO. Leave early and he picks you off." },
  { jump: .5, fake: .6, text: "He fakes a lot. Go early and you're picked off." }
], LEAD = .16;
// Mitt: T = seconds from his hand to the mitt, r = how close is a catch, out = how wide pitches go, brk = how far they can bend late, dirt = how often one bounces
const MITTS = [
  { T: 2.3, r: 99, out: 16, lit: 1, text: "Slide the mitt to the ball. He catches them all!" },
  { T: 1.9, r: 10, out: 22, lit: 1, text: "Slide the mitt to the gold ring." },
  { T: 1.4, r: 8, out: 26, brk: 12, dirt: .2, text: "Watch for bends, and for balls that bounce." },
  { T: 1.02, r: 6.5, out: 28, brk: 18, dirt: .3, text: "Late breaks, and balls in the dirt that kick away." }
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
let game = mem.get("game", "hit") in GAMES ? mem.get("game", "hit") : "hit";
let g = { ph: "idle", t: 0, sw: -1, fx: [] }, cam = null, clock = 0, last = 0;
const quiet = matchMedia("(prefers-reduced-motion: reduce)"), still = { get matches() { return quiet.matches || set.calm; } };
// the player's own settings (the Settings screen)
const SET0 = { v: 2, swing: "swipe", ball: 1, ring: "level", calm: false, buzz: true, side: "right" }, set = Object.assign({ ...SET0 }, mem.get("set", {}));
if (!(mem.get("set", { v: 2 }).v >= 2)) { set.v = 2; set.swing = "swipe"; mem.set("set", set); }   // swipe became the normal swing on Dec 23
// the check-in after a round of something new: each answer nudges the speed of that game and level (-3 to 3), on this device only
let tunes = mem.get("tune", {}), asks = mem.get("asks", {});
const modeKey = () => game + lvl, tune = () => tunes[modeKey()] || 0, quick = () => Math.pow(1.12, tune());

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
  x.putImageData(im, 0, 0); if (sprites.size > 7) sprites.delete(sprites.keys().next().value); sprites.set(k, c); return c;
}
const looks = mem.get("looks", {}), skinOf = (m) => (m.id in looks ? looks[m.id] : m.skin == null ? 1 : m.skin) & 3;
// "That's me!": a player the kid makes up, with a name, colors and a side to bat from. Kept in this browser only.
const HATS = [[249, "Blue"], [240, "Red"], [241, "Orange"], [242, "Yellow"], [245, "Green"], [247, "Teal"], [251, "Purple"], [253, "Pink"], [9, "Silver"]];
const SHIRTS = [[56, "White"], [24, "Gray"], [232, "Red"], [233, "Yellow"], [234, "Green"], [235, "Teal"], [236, "Blue"], [237, "Purple"], [238, "Pink"]];
let me = mem.get("me", null);
const crew = () => (me ? [me, ...club.men] : club.men), colors = (m) => (m.me ? m : club), kit = (m) => paint(colors(m).hat, colors(m).uni, skinOf(m));
const cell = (k, n) => { const a = ART.at[k]; n = cl(Math.floor(n), 0, a.n - 1); return [a, (n % a.c) * a.w, a.y + Math.floor(n / a.c) * a.h]; };

// ── teams ──
const J = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return r.json(); };
const tidy = (s) => String(s || "").replace(/~[^~]*~/g, " ").replace(/[*_~|]+/g, " ").replace(/\s+/g, " ").trim().replace(/^[^\p{L}\p{N}]+$/u, "");
const S = "../realstats/";
let lists = null;
function files() {   // every club seen in Real Stats: names, men, colors, lefties. Asked for only when somebody looks for a team
  return lists || (lists = Promise.all([J(S + "all/clubs.json"), J(S + "all/names.json"), J("../cards/club-colors.json").catch(() => ({ c: {} })), J(S + "hands.json").catch(() => ({ l: [] })), J(S + "all/ratings.json").catch(() => ({ m: {} }))])
    .then(([a, b, k, h, q]) => ({ rate: q.m, clubs: Object.entries(a.c).map(([t, r]) => [+t, tidy(r[0]), r[2]]), men: b.p, col: k.c, left: new Set(h.l) }))
    .catch((e) => { lists = null; throw e; }));
}
async function loadClub(t) {
  const F = await files(), row = F.clubs.find((r) => r[0] === +t), k = F.col[t] || [HOUSE.hat, HOUSE.uni], men = F.men.filter((r) => r[2] === +t).map((r) => ({ id: r[0], n: tidy(r[1]) || "Player", L: F.left.has(r[0]) ? 1 : 0, r: F.rate[r[0]] || "5555" }));
  if (!men.length) throw new Error("no men");
  return { t: +t, n: (row && row[1]) || "Club " + t, hat: k[0], uni: k[1], men, at: Date.now() };
}
function useClub(c, id) { club = c; man = id === "me" && me ? me : c.men.find((m) => String(m.id) === String(id)) || c.men[0]; if (c.t) mem.set("club", c); mem.set("man", man.id); }

// ── TP, the guardrail (Slip, Dec 23): every swing uses some, a man at 0 naps, and grown-ups set the speed and refills ──
// Pretend TP: it has nothing to do with the club's real TP. It's kept by spot in the lineup, so switching teams doesn't refill it (60 = the kid's own player).
const SPEED = [["Slow", 4], ["Regular", 2], ["Fast", 1], ["No limit", 0]];   // rounds of 10 swings on a full tank
const FILL = [["hour", "After an hour"], ["day", "Every morning"], ["me", "Only when I do it"]];
const PAR0 = { pin: "", speed: 1, fill: "day", games: { hit: true, catch: true, pitch: true, throw: true, inning: true }, lvls: [true, true, true, true], team: true, ask: true };
let par = Object.assign({ ...PAR0 }, mem.get("par", {})), tank = mem.get("tp", { at: 0, v: [] });
for (const k in GAMES) if (!(k in par.games)) par.games = { ...par.games, [k]: Object.values(par.games).every(Boolean) };   // a game added later starts on, unless a grown-up has turned some off
const rounds = () => SPEED[par.speed][1], spot = (m) => (m.me ? 60 : club.men.indexOf(m)), day = (t) => new Date(t - 5 * 36e5).toDateString();   // a new day starts at 5 AM
const saveTank = () => mem.set("tp", tank);
function fillUp() { tank = { at: 0, v: [] }; saveTank(); }
function tp(m) {
  if (!rounds()) return 100;
  if (tank.at && ((par.fill === "day" && day(tank.at) !== day(Date.now())) || (par.fill === "hour" && Date.now() - tank.at > 36e5))) fillUp();
  const v = tank.v[spot(m)]; return v == null ? 100 : v;
}
function tire(m) { if (!rounds()) return; const left = tp(m) - 100 / (rounds() * SWINGS); tank.v[spot(m)] = left < .5 ? 0 : left; tank.at = Date.now(); saveTank(); }   // at = the last swing
// what was played today, for the grown-ups' screen
let log = mem.get("log", { d: "", n: {}, s: 0 });
function jot(sec) { const d = day(Date.now()); if (log.d !== d) log = { d, n: {}, s: 0 }; log.n[game] = (log.n[game] || 0) + 1; log.s += sec; mem.set("log", log); }
const awake = () => crew().filter((m) => tp(m) > 0);
const WAKE = { hour: "They'll be ready in an hour.", day: "They'll be ready in the morning.", me: "Ask a grown-up to fill them up." };
function bar(m) { const o = document.createElement("span"), i = document.createElement("i"), v = Math.ceil(tp(m)); o.className = "tp" + (v > 50 ? "" : v > 20 ? " mid" : " low"); o.setAttribute("role", "img"); o.setAttribute("aria-label", v + " TP left"); i.style.width = v + "%"; o.append(i); return o; }

// ── sounds ──
let AC = null;
function ping(t, f, d, a, type = "triangle", to) { const o = AC.createOscillator(), v = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + .025); v.gain.setValueAtTime(a, t); v.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + d + .02); }
function hiss(t, d, hz, a) { const b = AC.createBuffer(1, Math.ceil(AC.sampleRate * d), AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); const s = AC.createBufferSource(), f = AC.createBiquadFilter(), v = AC.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = hz; f.Q.value = 1.1; v.gain.value = a; s.connect(f).connect(v).connect(AC.destination); s.start(t); }
// The crowd: short clips from Lithodora's SFX pack (credits in sfx/CREDITS.md). They load on the first tap; until then, or if they can't, the page's own hiss cheers.
const CLIPS = { crowd: .16, homer: .8, roar: .7, cheer: .75, claps: .38, aww: .4 }, clips = {}; let bed = null;
function loadCrowd() { if (clips.on) return; clips.on = 1; for (const k in CLIPS) fetch("sfx/" + k + ".mp3").then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => new Promise((y, n) => AC.decodeAudioData(b, y, n))).then((b) => { clips[k] = b; murmur(); }).catch(() => {}); }
let loud = null;   // the last cheer: a new one takes over from it
function crowd(k) {
  if (!sound || !AC || !clips[k]) return false; const n = AC.currentTime, s = AC.createBufferSource(), v = AC.createGain(); s.buffer = clips[k]; v.gain.value = CLIPS[k]; s.connect(v).connect(AC.destination); s.start();
  if (loud) hush(.3); loud = { s, v, k }; $("game").dataset.crowd = k; return true;
}
function hush(d) { if (!loud) return; try { const n = AC.currentTime; loud.v.gain.setTargetAtTime(0, n, d); loud.s.stop(n + d * 5); } catch (_) {} loud = null; }
function murmur() {   // the crowd talking, only while a round is on
  const on = sound && scr === "hit" && !document.hidden && AC && clips.crowd; if (!!on === !!bed) return;
  if (on) { const s = AC.createBufferSource(), v = AC.createGain(), n = AC.currentTime; s.buffer = clips.crowd; s.loop = true; s.loopStart = .06; s.loopEnd = clips.crowd.duration - .06; v.gain.setValueAtTime(0, n); v.gain.linearRampToValueAtTime(CLIPS.crowd, n + 1.2); s.connect(v).connect(AC.destination); s.start(); bed = { s, v }; }
  else { const n = AC.currentTime, { s, v } = bed; bed = null; v.gain.cancelScheduledValues(n); v.gain.setTargetAtTime(0, n, .2); s.stop(n + 1.2); }
}
document.addEventListener("visibilitychange", () => { if (document.hidden) hush(.05); murmur(); });
const aww = () => { if (lvl > 1) crowd("aww"); };   // never at the little kids' levels
function noise(k, hi = 1) {   // hi = how high a tick sounds
  if (!sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); loadCrowd();
    const n = AC.currentTime;
    if (k === "win") { [523, 659, 784, 1047].forEach((f, i) => { const o = AC.createOscillator(), v = AC.createGain(), t = n + i * .09; o.type = "square"; o.frequency.value = f; v.gain.setValueAtTime(.05, t); v.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + .18); }); return; }
    if (k === "tick") { const o = AC.createOscillator(), v = AC.createGain(); o.type = "triangle"; o.frequency.value = 520 * hi; v.gain.setValueAtTime(.16, n); v.gain.exponentialRampToValueAtTime(.001, n + .05); o.connect(v).connect(AC.destination); o.start(n); o.stop(n + .06); return; }
    if (k === "crack") {   // Lithodora's wooden bat (club-kit/extension/game-sfx.js): a click, three ringing wood notes and a thump
      hiss(n, .012, 3200, 1); [[1150, .1, .5], [1820, .075, .36], [2450, .06, .26]].forEach(([f, d, a]) => ping(n, f * (.97 + Math.random() * .06), d, a * .8)); return ping(n, 280, .09, .6, "sine", 90);
    }
    if (k === "bark") {   // one low woof
      ping(n, 330, .11, .22, "sawtooth", 170); hiss(n, .07, 700, .5); return;
    }
    if (k === "pop") {   // and the leather mitt, deeper and duller
      hiss(n, .012, 800, 1.2); [[575, .05, .3], [910, .035, .2], [1225, .03, .12]].forEach(([f, d, a]) => ping(n, f * (.95 + Math.random() * .1), d, a)); return ping(n, 140, .09, .7, "sine", 55);
    }
    if (k === "cheer" && crowd("cheer")) return;
    const len = { splash: .7, swish: .18, cheer: 1.3, thud: .14, scuff: .09, fizz: .5 }[k], b = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2) * (k === "cheer" ? Math.min(1, i / d.length * 6) : 1);
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), v = AC.createGain(); s.buffer = b; f.type = "lowpass"; f.frequency.value = k === "cheer" ? 1300 : k === "thud" ? 260 : 900; if (k === "swish") { f.type = "bandpass"; f.frequency.setValueAtTime(400, n); f.frequency.exponentialRampToValueAtTime(2600, n + .12); }
    v.gain.value = k === "scuff" ? .22 : k === "fizz" ? .16 : k === "swish" ? .45 : k === "cheer" ? .3 : .5; s.connect(f).connect(v).connect(AC.destination); s.start();
  } catch (_) {}
}

// ── the game ──
const BIG = /BOOM|ROBBED|DIVING|DOUBLE|SPLASH|What a|He's out/;
const say = (a, b) => { const [x, y] = $("say").children, was = x.textContent; x.textContent = a || ""; y.textContent = b || ""; if (a && a !== was) { $("say").classList.toggle("wow", BIG.test(a) || a === K.hr); x.classList.remove("punch"); void x.offsetWidth; if (!still.matches) x.classList.add("punch"); } };
const homers = () => dots.filter((d) => d === "hr").length, plural = (n, k = game) => n + " " + (n === 1 ? GAMES[k].one : GAMES[k].many), points = () => (game === "run" ? took : game === "hit" ? homers() : dots.filter((d) => d !== "miss").length + (game === "throw" && lvl > 1 ? homers() : 0));
const bestKey = (m = man, l = lvl, k = game) => m.id + "/" + (k === "hit" ? "" : k) + l, bests = mem.get("best", {});
function show(s) { scr = s; $("game").dataset.scr = s; $("start").hidden = s !== "start"; $("game").dataset.game = game; $("swing").hidden = s !== "hit" || game !== "hit"; $("stop").hidden = s !== "hit"; $("score").hidden = s !== "hit" || !!M; board(); $("swing").textContent = set.swing === "swipe" && lvl ? "SWIPE!" : "SWING!"; full(); murmur(); }
function score() { if (M) return board(); $("dots").replaceChildren(...Array.from({ length: SWINGS }, (_, i) => { const d = document.createElement("i"); d.className = dots[i] || ""; return d; })); $("hrs").textContent = plural(points()); $("tpp").replaceChildren(...(rounds() ? [bar(man)] : [])); }
let began = 0, took = 0, press = false, count = 0;   // count = strikes on this batter
function play() {
  if (game === "inning") { if (awake().length) return playM(); }
  if (tp(man) <= 0) { const m = awake()[0]; if (m) { man = m; mem.set("man", m.id); start(); } return; }
  dots = []; pits = []; pops = []; if (game === "hit" || game === "catch") dogUp(); else dog = null; press = false; far = count = took = 0; began = Date.now(); show("hit"); score(); next(); (game === "hit" ? $("swing") : $("cv")).focus({ preventScroll: true });
}
const turn = () => (M ? nextM() : dots.length >= SWINGS || tp(man) <= 0 ? over() : next());
function next() {
  if (game === "catch") return nextFly();
  if (game === "pitch") return nextPitch();
  if (game === "throw") return nextGrounder();
  if (game === "run") return nextDash();
  if (game === "steal") return nextLead();
  if (game === "mitt") return nextMitt();
  nextSwing();
}
function nextSwing() {
  const L = LEVELS[lvl]; g = { ph: L.T ? "wind" : "tee", t: 0, sw: -1, fx: [], T: L.T / quick() * (lvl === 3 && Math.random() < .3 ? 1.35 : 1) * (M ? tilt(rated(M.foe.men[0], 2), 1.08, .94) : 1) }; say();
}
const buzz = (p) => { try { set.buzz && navigator.vibrate && navigator.vibrate(p); } catch (_) {} };   // Android only: iPhones have no buzz on web pages
function swing(flick) {   // flick = a swipe: { a: where it points, -1 to 1, fast: a real rip }
  if (scr !== "hit" || game !== "hit" || g.sw >= 0 || (g.ph !== "tee" && g.ph !== "pitch")) return;
  const b = $("swing"); b.classList.remove("kick"); void b.offsetWidth; b.classList.add("kick"); buzz(10);
  g.flick = flick || null; g.sw = 0; g.off = g.ph === "tee" ? 0 : g.t + LAG - g.T; noise("swish");
}
// how far along (dx, dy) from home the wall is
function wall(W, dx, dy) {
  let f = 999;
  for (let i = 0; i < W.length - 1; i++) { const [x1, y1] = W[i], ex = W[i + 1][0] - x1, ey = W[i + 1][1] - y1, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-6) continue; const px = x1 - HX, py = y1 - HY, t = (px * ey - py * ex) / den, u = (px * dy - py * dx) / den; if (t > 0 && u >= 0 && u <= 1) f = Math.min(f, t); }
  return f > 900 ? 420 : f;
}
function contact() {
  const L = LEVELS[lvl], e = g.off; if (Math.abs(e) > win()) { g.missed = true; return; }
  const kind = M && R.batted(Math.abs(e) / win(), rated(man, 1), lvl, g.flick && g.flick.fast);   // a real game has pop-ups, grounders, liners and fouls
  const hr = M ? kind === "hr" : !L.T ? Math.random() < .6 : Math.abs(e) <= L.perf * (g.flick && g.flick.fast ? 1.5 : 1) || Math.random() < .25;
  let a = cl(!L.T ? (Math.random() - .5) * 60 : e / L.win * 34 * (man.L ? -1 : 1) + (Math.random() - .5) * 14, -42, 42) * Math.PI / 180;   // early = pulled, late = the other way
  if (g.flick) a = cl(g.flick.a * 38 + (Math.random() - .5) * 10, -42, 42) * Math.PI / 180;   // a swipe aims the ball
  if (kind === "foul") a = (Math.random() < .5 ? -1 : 1) * (56 + Math.random() * 14) * Math.PI / 180;
  const dx = Math.sin(a), dy = -Math.cos(a) * .86, f = wall(hr ? K.top : K.foot, dx, dy), d = f * (hr ? 1.05 + Math.random() * .12 : .42 + Math.random() * .46);
  g.fly = { x: cl(HX + dx * d, 24, K.w - 24), y: Math.max(26, HY + dy * d), h: hr ? 135 : 30 + Math.random() * 60, D: hr ? 2.1 : 1.35, hr, ft: Math.round(d * K.ft) };
  if (M && !hr) {
    const [lo, hi, h, D] = { pop: [.15, .36, 165, 2.1], fly: [.5, .93, 110, 1.9], line: [.36, .86, 20, 1.05], ground: [.44, .54, 5, .95], foul: [.3, .5, 90, 1.3] }[kind], n = f * (lo + Math.random() * (hi - lo));
    Object.assign(g.fly, { k: kind, gr: kind === "ground", foul: kind === "foul", x: cl(HX + dx * n, 24, K.w - 24), y: HY + dy * n, h: h * (.85 + Math.random() * .3), D, ft: Math.round(n * K.ft) });
  }
  if (M && !hr && kind !== "foul") fieldIt(g.fly);
  g.ph = "fly"; g.t = 0; noise("crack"); if (hr) crowd("homer"); buzz(hr ? [45, 30, 70] : 35);
  g.sw = LAG; g.stop = hr ? .11 : .06; g.jolt = hr ? 1 : .5;   // the bat and ball stick for a blink, then the park shakes
  g.hot = streak() > 1 ? 2 : hr ? 1 : 0; pop(HX + 2, HY - 12, hr ? 34 : 20, hr ? "255,198,41" : "255,255,255"); burst(HX + 2, HY - 12, hr ? 22 : 9, hr ? ["#ffc629", "#fff", "#ff8a1f"] : ["#fff", "#ffc629"], 1.3, .7);
  say(hr ? "BOOM!" : { pop: "Popped it up!", fly: "High fly ball!", ground: "On the ground!", foul: "Foul ball!" }[kind] || "CRACK!", " ");
}
// clean plays in a row, said out loud from the third one on
const streak = () => { let n = 0; while (n < dots.length && dots[dots.length - 1 - n] !== "miss") n++; return n; };
const withStreak = (t) => { const n = streak(); return n < 3 ? t : (t ? t + " · " : "") + n + " in a row!"; };

// ── the fun part: craters, sparks, fireworks and the dog ──
// Balls that come down leave a crater in the grass for the rest of the round, like power balls do in the Club Kit's trainer.
let pits = [], pops = [];   // pops = rings and flashes
const GOLD = ["#ffc629", "#fff", "#c8102e"], DIRT = ["#6b4527", "#8a5c34", "#4b9a45", "#2f7a35"];
function burst(x, y, n, cols, push = 1, up = 1) { if (!still.matches) for (let i = 0; i < n; i++) g.fx.push({ x, y, vx: (Math.random() - .5) * 120 * push, vy: (-40 - Math.random() * 130) * up, c: cols[i % cols.length], t: 0 }); }
function boom(x, y, cols) { if (!still.matches) for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, v = 55 + (i % 2) * 28; g.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 25, c: cols[i % cols.length], t: 0, soft: 1 }); } }   // one firework
const pop = (x, y, r, col) => { if (!still.matches) pops.push({ x, y, r, col, t: clock }); };
function crater(x, y, power) {   // power 0 to 1: how hard it came down
  pits.push({ x, y, r: 7 + 5 * power, t: clock, a: Math.random() * 6 }); if (pits.length > 14) pits.shift(); if (dog) $("game").dataset.eug = dog.do === "hid" ? 99 : Math.round(apart(dog, x, y));   // how far off Eugene was
  burst(x, y, 12 + 16 * power | 0, DIRT, .5, .55 + .3 * power); pop(x, y, 14 + 16 * power, "255,240,205"); g.jolt = Math.max(g.jolt || 0, .25 + .45 * power); noise("thud"); buzz(15 + 25 * power);
}
function drawPits() {
  for (const q of pits) {
    const [X, Y] = P(q.x, q.y), z = cam.z, r = q.r * z * cl((clock - q.t) / .09, .3, 1), e = (k, col, dy = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(X, Y + dy * z, r * k, r * k * .6, 0, 0, 7); c.fill(); };
    for (let i = 0; i < 9; i++) { const a = q.a + i * .7, d = r * (1.25 + (i * 7 % 5) * .13), w = Math.max(1, z * (.7 + i % 3 * .35)); c.fillStyle = i % 2 ? "#7a5230" : "#5a3a20"; c.fillRect(X + Math.cos(a) * d, Y + Math.sin(a) * d * .6, w, w); }   // clods around it
    e(1.18, "rgba(70,45,20,.35)"); e(1, "#8f6238"); e(.8, "#5a3a20", .3); e(.56, "#2e1c0e", .5); e(.3, "#1a0f07", .7);
  }
}
function drawPops() {
  pops = pops.filter((q) => clock - q.t < .4);
  for (const q of pops) { const u = (clock - q.t) / .4, [X, Y] = P(q.x, q.y), k = q.r * (.3 + u) * cam.z; c.strokeStyle = `rgba(${q.col},${1 - u})`; c.lineWidth = (4 * (1 - u) + .5) * cam.z; c.beginPath(); c.ellipse(X, Y, k, k * .62, 0, 0, 7); c.stroke(); }
  for (const p of g.fx) if (p.t < 1.3) { const [X, Y] = P(p.x, p.y), q = Math.max(4 * U, 2.4 * cam.z) * (p.soft ? 1.2 - p.t * .7 : 1); if (q > 0) { c.fillStyle = p.c; c.fillRect(X - q / 2, Y - q / 2, q, q); } }
}
// The ball's tail: white, gold for a homer, and on fire from the third good one in a row
function tail(at, u, hot) {
  if (still.matches) return; const n = hot ? 14 : 9, q = clock * 40 | 0;
  for (let i = n; i > 0; i--) { const v = u - i * .013; if (v < 0) continue; const [x, y, h] = at(v), [X, Y] = P(x, y), k = 1 - i / n, w = (hot ? 3.4 : 2.2) * k * cam.z + U; c.globalAlpha = k * .8; c.fillStyle = hot > 1 ? ["#ff5a1f", "#ffc629", "#fff3b0"][(i + q) % 3] : hot ? (i % 2 ? "#ffc629" : "#fff") : "#fff"; const o = hot > 1 ? ((i * 7 + q) % 5 - 2) * .5 * cam.z : 0; c.fillRect(X - w / 2 + o, Y - h * cam.z - w / 2 - Math.abs(o), w, w); }
  c.globalAlpha = 1;
}

// ── Eugene, the dog from the ski game ──
// He waits by home plate. Once a ball is safely down he runs over, sits next to the hole, hops in, and pops up in another old one.
// He always knows where a ball will land and gets well clear of it first: a crater never hits him.
// The art is his own: don't recolor or redraw him, and nothing bad ever happens to him. Sheet: 4 across, 106x94 each; toward you, left, right, away, then sit, lie, leap, dig.
let dog = null;
const EUG = new Image(); EUG.src = "eugene.png?v=1";
const GO = 215, TROT = 120, CLEAR = 44, den = () => [HX - 58, HY + 7], apart = (a, x, y) => Math.hypot(a.x - x, a.y - y);
// do = home, run, by (sitting next to a hole), in (hopping in), hid, up (peeking out), look (watching a homer or a hero)
const dogUp = () => { const [x, y] = den(); dog = { x, y, do: "home", t: 0, dx: 0, dy: 1, has: false }; };
const dogDo = (k, o) => Object.assign(dog, { do: k, t: 0 }, o), dogTo = (x, y, then, hole, v = GO) => dogDo("run", { to: [x, y], then, hole, v });
function fetchIt(x, y, look) {   // look = nothing to dig up, he only comes to see
  if (!dog) dogUp(); dog.has = false; noise("bark"); if (look) return dogTo(x, y, "look");
  const q = pits[pits.length - 1], s = dog.x < x ? -1 : 1; dogTo(x + s * (q.r + 13), y + 3, "by", q);
}
const landing = () => (g.ph !== "fly" ? null : game === "catch" ? g.to : game === "hit" && g.fly && !g.fly.hr ? [g.fly.x, g.fly.y] : null);
const otherHole = (d, L) => { const o = pits.filter((q) => q !== d.hole && (!L || apart(q, ...L) > CLEAR)); return o[Math.random() * o.length | 0]; };
function dodge(d) {   // a ball is on its way down near him, or near where he's going
  const L = landing(); if (!L || d.do === "hid" || d.dodged === g || (apart(d, ...L) > CLEAR && (d.do !== "run" || Math.hypot(d.to[0] - L[0], d.to[1] - L[1]) > CLEAR))) return;
  d.dodged = g; if (d.do === "up" || d.do === "in") return dogDo("hid", { hole: d.hole });   // down he goes, and up somewhere safer
  let x = d.x - L[0], y = d.y - L[1], n = Math.hypot(x, y); if (n < 1) { x = L[0] > HX ? -1 : 1; y = 0; n = 1; } dogTo(L[0] + x / n * (CLEAR + 14), L[1] + y / n * (CLEAR + 14), "wait");
}
function stepDog(dt) {
  if (!dog || scr !== "hit") return; const d = dog; d.t += dt; dodge(d);
  if (d.do === "run") {
    const dx = d.to[0] - d.x, dy = d.to[1] - d.y, n = Math.hypot(dx, dy), v = d.v * dt; if (n > .01) { d.dx = dx / n; d.dy = dy / n; }
    if (n > v) { d.x += d.dx * v; d.y += d.dy * v; } else { [d.x, d.y] = d.to; dogDo(d.then); }
  }
  else if (d.do === "by" && d.t > .4) dogDo("in", { from: [d.x, d.y] });
  else if (d.do === "in") { const u = Math.min(1, d.t / .26), q = d.hole; d.dx = q.x - d.from[0]; d.x = d.from[0] + d.dx * u; d.y = d.from[1] + (q.y - d.from[1]) * u; if (u === 1) { d.has = true; dogDo("hid"); burst(q.x, q.y, 7, DIRT, .4, .45); noise("scuff"); } }
  else if (d.do === "hid" && d.t > .45) { const q = otherHole(d, landing()) || (landing() && apart(d.hole, ...landing()) <= CLEAR ? null : d.hole); if (q) { d.x = q.x; d.y = q.y; dogDo("up", { hole: q }); burst(q.x, q.y, 8, DIRT, .4, .6); noise("scuff"); } else if (d.t > .5) { d.x = d.hole.x; d.y = d.hole.y; const L = landing(), s = d.x < L[0] ? -1 : 1; d.dodged = g; dogTo(L[0] + s * (CLEAR + 14), d.y, "wait"); } }
  else if (d.do === "up" && d.t > 1.7) { if (pits.length > 1) dogDo("hid"); else if (d.t > 3) { dogTo(...den(), "home", null, TROT); } }
  else if ((d.do === "look" && d.t > 1.3) || (d.do === "wait" && d.t > 1.2 && !landing())) { d.has = false; const q = otherHole(d); if (q) dogTo(q.x + (d.x < q.x ? -1 : 1) * (q.r + 13), q.y + 3, "by", q, TROT); else dogTo(...den(), "home", null, TROT); }
  else if (d.do === "home") d.has = false;
}
function drawDog() {
  if (!dog || !EUG.naturalWidth || dog.do === "hid") return; const d = dog, z = cam.z * .235, [X, Y] = P(d.x, d.y), run = d.do === "run", side = Math.abs(d.dx) > Math.abs(d.dy) * .8, step = still.matches ? 0 : Math.floor(clock * (d.v < GO ? 9 : 13)) % 4;
  let col = 0, row = 4, flip = false, lift = 0, sink = 0;
  if (run) [col, row] = [step, side ? (d.dx < 0 ? 1 : 2) : d.dy < 0 ? 3 : 0]; else if (d.do === "in") { [col, flip] = [2, d.dx > 0]; const u = Math.min(1, d.t / .26); lift = 4 * u * (1 - u) * 34 * z; }
  else if (d.do === "up") { [col, row] = [0, 0]; const u = d.t < .16 ? d.t / .16 : pits.length > 1 && d.t > 1.5 ? (1.7 - d.t) / .2 : 1; sink = (94 - 50 * cl(u, 0, 1)) * z; }
  c.save(); const w = 106 * z, h = 94 * z;
  if (d.do === "up") { const r = d.hole.r * cam.z; c.beginPath(); c.ellipse(X, Y, r * .9, r * .54, 0, 0, Math.PI); c.lineTo(X - w, Y); c.lineTo(X - w, Y - h * 2); c.lineTo(X + w, Y - h * 2); c.lineTo(X + w, Y); c.closePath(); c.clip(); }   // only what's above the rim shows
  else { c.fillStyle = "rgba(0,0,0,.3)"; c.beginPath(); c.ellipse(X, Y, 34 * z, 9 * z, 0, 0, 7); c.fill(); }
  c.imageSmoothingEnabled = z < 1; c.translate(X, Y - lift + sink); if (flip) c.scale(-1, 1); c.drawImage(EUG, col * 106, row * 94, 106, 94, -w / 2, -h + 2 * z, w, h);
  if (d.has && row !== 3 && row !== 4) { const bx = row === 1 ? -36 : row === 2 ? 36 : 0, by = row ? -48 : -52; c.fillStyle = "#fff"; c.strokeStyle = "#c8102e"; c.lineWidth = 1.6 * z; c.beginPath(); c.arc(bx * z, by * z, 7.5 * z, 0, 7); c.fill(); c.stroke(); }
  c.restore(); c.imageSmoothingEnabled = false;
}

// ── Catch ──
// Just out of reach at the last moment? Everything slows down and he can dive: a new tap, a quick flick or the space bar. T-Ball dives by itself.
const DIVE = 30, SLOW = .4;
const canDive = () => { const m = g.me, L = FLIES[lvl], d = m ? Math.hypot(m.x - g.to[0], m.y - g.to[1]) : 0; return g.ph === "fly" && !g.dive && g.D - g.t < .34 && d > L.r && d <= L.r + DIVE; };
function dive() { if (!canDive()) return; g.dive = { x: g.me.x, y: g.me.y, t: g.t, left: g.to[0] < g.me.x }; g.go = null; noise("swish"); buzz(15); }
function nextFly() {
  const L = FLIES[lvl], [bx, by] = [HX, HY], depth = .62, mid = wall(K.foot, 0, -.86), x0 = g.me ? g.me.x : bx, y0 = g.me ? g.me.y : by - mid * .86 * depth;
  const D = L.D / quick(); let tx, ty, rob = false, i = 0;
  do {   // somewhere he can get to: inside the lines, past the infield, in front of the wall
    const a = (Math.random() - .5) * 74 * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a) * .86, f = wall(K.foot, dx, dy); rob = lvl > 1 && Math.random() < (M ? .08 : .25);
    const d = rob ? f * .975 : f * (.55 + Math.random() * .36); tx = bx + dx * d; ty = by + dy * d;
  } while (i++ < 200 && (Math.hypot(tx - x0, ty - y0) > Math.min(L.run, RUN * (D - .5) * .85) || Math.hypot(tx - x0, ty - y0) < 25));
  if (i > 200) { tx = x0 + (x0 > bx ? -40 : 40); ty = y0; rob = false; }
  g = { ph: "coming", t: 0, sw: -1, fx: [], me: { x: x0, y: y0, dir: 4, on: false }, from: [x0, y0], go: null, keys: g.keys || {}, to: [tx, ty], D, rob, far: Math.hypot(tx - x0, ty - y0) }; say();
}
function stepFly(dt) {
  const m = g.me, L = FLIES[lvl]; if (!m) return;
  if (g.ph === "coming" && g.t > .7) { g.ph = "fly"; g.t = 0; noise("crack"); }
  if (g.ph === "coming" || g.ph === "fly") {
    const k = g.keys, kx = (k.ArrowRight ? 1 : 0) - (k.ArrowLeft ? 1 : 0), ky = (k.ArrowDown ? 1 : 0) - (k.ArrowUp ? 1 : 0); if (kx || ky) g.go = [m.x + kx * 20, m.y + ky * 20]; else if (g.byKey) { g.go = null; g.byKey = false; } if (kx || ky) g.byKey = true;
    m.on = false; if (!lvl) dive();
    if (g.dive) { const u = cl((g.t - g.dive.t) / Math.max(.05, g.D - g.dive.t), 0, 1); m.x = g.dive.x + (g.to[0] - g.dive.x) * u * .8; m.y = g.dive.y + (g.to[1] - g.dive.y) * u * .8; }
    else if (canDive()) { if (!g.cue) { g.cue = true; say("DIVE!", ""); } }
    else if (g.cue) { g.cue = false; say(); }
    const stick = drag && drag.run && drag.stick;
    if (stick && !g.dive) { const n = Math.hypot(...stick), v = speed() * cl(n / 44, 0, 1); if (n > 6) { carve(m, stick[0] / n * v, stick[1] / n * v, dt); m.on = true; } }
    else if (g.go && !g.dive) {
      const dx = g.go[0] - m.x, dy = g.go[1] - m.y, d = Math.hypot(dx, dy), s = Math.min(d, speed() * dt);
      if (d > 1.5) { const v = s / Math.max(dt, .001); carve(m, dx / d * v, dy / d * v, dt); m.on = true; }
    }
    if (!m.on) { m.vx = m.vy = 0; }
    const under = g.ph === "fly" && Math.hypot(m.x - g.to[0], m.y - g.to[1]) <= L.r, showing = set.ring === "on" || (set.ring === "level" && L.ring);
    if (under && !g.under && showing) { g.snap = clock; noise("tick"); buzz(14); }   // it clicks into place when he's under the ball
    g.under = under;
    if (g.ph === "fly" && g.D - g.t < 1.1 && showing && clock > (g.beat || 0)) { g.beat = clock + .08 + (g.D - g.t) * .16; noise("tick", under ? 1.5 + (1.1 - g.D + g.t) * .6 : .6); }
  }
  if (g.ph === "fly" && g.t > g.D) {
    const off = Math.hypot(m.x - g.to[0], m.y - g.to[1]), got = off <= L.r || !!g.dive; g.got = got; m.on = false;
    if (got) { m.x += (g.to[0] - m.x) * .7; m.y += (g.to[1] - m.y) * .7; }
    const star = got && (g.rob || g.dive || g.far > L.run * .8); noise(got ? "pop" : "thud"); if (got) { g.stop = star ? .1 : .05; pop(m.x, m.y - 18, star ? 40 : 24, star ? "255,198,41" : "255,255,255"); burst(m.x, m.y - 18, star ? 60 : 16, star ? GOLD : ["#fff", "#ffc629"], star ? 1.2 : .8, star ? 1 : .6); if (g.dive) burst(m.x, m.y, 18, DIRT, 1.3, .4); if (star) fetchIt(m.x + (m.x > HX ? -22 : 22), m.y + 3, true); if (g.rob || g.dive) g.show = 3; } else { crater(g.to[0], g.to[1], .7); fetchIt(g.to[0], g.to[1]); }
    if (star) (g.rob || g.dive) && crowd("roar") || noise("cheer"); else got ? crowd("claps") : aww(); buzz(got ? 35 : 10); if (got) g.jolt = star ? .7 : .2;
    dots.push(got ? (star ? "hr" : "hit") : "miss"); M || tire(man); g.ph = "done"; g.t = 0; M || score();
    say(got ? (g.rob ? "ROBBED!" : g.dive ? "DIVING CATCH!" : star ? "What a catch!" : "Got it!") : off < L.r * 1.8 ? "So close!" : "Dropped in!", got ? withStreak(g.rob ? "You took a home run away" : "") : "Get under it sooner");
    if (M) { g.sideWas = 1; caughtM(got); }
  }
  if (g.ph === "done" && g.show && g.t > .15 + (3 - g.show) * .3) { boom(m.x + (Math.random() - .5) * 110, m.y - 50 - Math.random() * 30, [["#ffc629", "#fff"], ["#ff5a5a", "#fff"], ["#6fd0ff", "#fff"]][g.show - 1]); g.show--; noise("fizz"); }
  if (g.ph === "done" && g.t > (g.hold || (g.rob || g.dive ? 1.7 : 1.35))) turn();
}
// He has some weight: he leans into a turn, cuts a line in the grass and kicks it up when the turn is sharp
function carve(m, tx, ty, dt) {
  const k = 1 - Math.exp(-dt * 13), ox = m.vx || 0, oy = m.vy || 0; m.vx = ox + (tx - ox) * k; m.vy = oy + (ty - oy) * k;
  const nx = m.x + m.vx * dt, ny = m.y + m.vy * dt, sp = Math.hypot(m.vx, m.vy); if (inPark(nx, ny)) { m.x = nx; m.y = ny; }
  const pull = Math.hypot(tx - ox, ty - oy); m.cut = (m.cut || 0) + (cl(pull / 90, 0, 1) - (m.cut || 0)) * Math.min(1, dt * 14);   // 0 = straight, 1 = a hard cut
  if (sp > 12) m.dir = (Math.round(Math.atan2(m.vx, -m.vy) / (Math.PI / 4)) + 8) % 8;
  const T = g.trail = g.trail || [], z = T[T.length - 1]; if (!z || Math.hypot(z.x - m.x, z.y - m.y) > 2.5) T.push({ x: m.x, y: m.y, t: clock, k: m.cut });
  if (m.cut > .5 && clock > (g.scuff || 0)) {
    g.scuff = clock + .11; noise("scuff"); buzz(6 + 8 * m.cut); if (still.matches) return; g.bits = g.bits || [];
    for (let i = 0; i < 7; i++) g.bits.push({ x: m.x, y: m.y, vx: ox * .5 - tx * .25 + (Math.random() - .5) * 50, vy: (oy * .5 - ty * .25) * .6 + (Math.random() - .5) * 26, h: 1, vh: 40 + Math.random() * 50, t: clock, c: ["#2f7a35", "#4b9a45", "#7a5230"][i % 3] });
  }
}
function drawCarve(dt) {
  const z = cam.z, m = g.me, T = g.trail = (g.trail || []).filter((p) => clock - p.t < 1.5); c.lineCap = "round";
  for (const [col, w, off] of [["70,45,20", 2.6, 0], ["255,255,255", .8, -1.5]]) for (let i = 1; i < T.length; i++) { const a = T[i - 1], b = T[i]; if (b.t - a.t > .25) continue; const k = 1 - (clock - b.t) / 1.5, [X, Y] = P(a.x, a.y), [x, y] = P(b.x, b.y); c.strokeStyle = `rgba(${col},${(off ? .5 : .6) * k})`; c.lineWidth = w * (1 + b.k * 1.8) * z; c.beginPath(); c.moveTo(X, Y + off * z); c.lineTo(x, y + off * z); c.stroke(); }
  if (g.snap && clock - g.snap < .35) { const u = (clock - g.snap) / .35, [X, Y] = P(...g.to), q = (FLIES[lvl].r + 22 * u) * z; c.strokeStyle = `rgba(111,208,140,${1 - u})`; c.lineWidth = 3 * z * (1 - u) + 1; c.beginPath(); c.ellipse(X, Y, q, q * .62, 0, 0, 7); c.stroke(); }
  g.bits = (g.bits || []).filter((b) => clock - b.t < .55 && b.h > 0);
  for (const b of g.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.h += b.vh * dt; b.vh -= 230 * dt; const [X, Y] = P(b.x, b.y); c.fillStyle = b.c; c.fillRect(X, Y - b.h * z, 1.7 * z, 1.7 * z); }
}
// in front of the wall, and not off the bottom of the park
const inPark = (x, y) => { const dx = x - HX, dy = y - HY, n = Math.hypot(dx, dy / .86) || 1; return y < HY - 40 && Math.abs(dx) < -dy * 1.2 && n < wall(K.foot, dx / n, dy / n) * .985; };
// A tap sends him there. A drag steers him from wherever the thumb landed, like a carve, so the thumb never has to cover him.
const runTo = (e) => { if (scr !== "hit" || game !== "catch" || !g.me || !cam) return; if (drag && drag.run) { const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0; if (drag.stick || Math.hypot(dx, dy) > 14) { drag.stick = [dx, dy]; g.go = null; return; } } const r = cv.getBoundingClientRect(); g.go = [((e.clientX - r.left) * U - cam.ox) / cam.z + cam.x, ((e.clientY - r.top) * U - cam.oy) / cam.z + cam.y]; };
// The steering line: dots from where the thumb landed to where it is. It turns green when he's headed for the ball, and fades when the thumb lifts.
function thumbLine() {
  if (drag && drag.run && drag.stick) g.line = { x0: drag.x0, y0: drag.y0, x: drag.x0 + drag.stick[0], y: drag.y0 + drag.stick[1], t: clock };
  const l = g.line, a = l ? 1 - (clock - l.t) / .25 : 0; if (a <= 0) return;
  const v = cv.getBoundingClientRect(), X0 = (l.x0 - v.left) * U, Y0 = (l.y0 - v.top) * U, X = (l.x - v.left) * U, Y = (l.y - v.top) * U, m = g.me, L = FLIES[lvl], help = set.ring === "on" || (set.ring === "level" && L.ring);
  const bx = g.to[0] - m.x, by = g.to[1] - m.y, sp = Math.hypot(m.vx || 0, m.vy || 0), good = help && g.ph === "fly" && (g.under || (sp > 20 && ((m.vx * bx + m.vy * by) / (sp * (Math.hypot(bx, by) || 1))) > .93)), col = good ? "#6fd08c" : "#fff";
  c.save(); c.globalAlpha = a; c.lineCap = "round"; c.strokeStyle = "rgba(14,27,51,.55)"; c.lineWidth = 9 * U; c.setLineDash([.1, 13 * U]); c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X, Y); c.stroke(); c.strokeStyle = col; c.lineWidth = 5.5 * U; c.stroke(); c.setLineDash([]);
  c.lineWidth = 2.5 * U; c.fillStyle = "rgba(255,255,255,.28)"; c.strokeStyle = "rgba(14,27,51,.6)"; c.beginPath(); c.arc(X0, Y0, 22 * U, 0, 7); c.fill(); c.stroke();
  c.fillStyle = col; c.strokeStyle = "#12294d"; c.beginPath(); c.arc(X, Y, (10 + 5 * (m.cut || 0)) * U, 0, 7); c.fill(); c.stroke();
  if (good) { const t = g.under ? "Under it!" : "On track"; c.font = `700 ${16 * U}px Barlow,system-ui,sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; const w = c.measureText(t).width + 22 * U, tx = cl(X, w / 2 + 4 * U, W - w / 2 - 4 * U), ty = Math.max(20 * U, Y - 58 * U); c.fillStyle = "rgba(14,27,51,.88)"; c.beginPath(); c.roundRect(tx - w / 2, ty - 15 * U, w, 30 * U, 15 * U); c.fill(); c.fillStyle = "#6fd08c"; c.fillText(t, tx, ty); }
  c.restore();
}
function drawFly(tick) {
  const m = g.me, L = FLIES[lvl], im = kit(man); if (!m) return;
  const u = g.ph === "fly" ? Math.min(1, g.t / g.D) : g.ph === "done" ? 1 : 0, [tx, ty] = g.to, bx = HX + (tx - HX) * u, by = HY + (ty - HY) * u, h = 11 * (1 - u) + (g.ph === "fly" ? 210 * 4 * u * (1 - u) : 0) + 22 * u;
  const ring = set.ring === "on" || (set.ring === "level" && L.ring);
  if (g.ph === "fly" && ring) { const [X, Y] = P(tx, ty), z = cam.z, near = Math.hypot(m.x - tx, m.y - ty) <= L.r; c.lineWidth = 2.2 * z; c.strokeStyle = near ? "#6fd08c" : "#ffc629"; c.beginPath(); c.ellipse(X, Y, L.r * z, L.r * .62 * z, 0, 0, 7); c.stroke(); c.globalAlpha = .75; c.lineWidth = 1.4 * z; c.strokeStyle = "#fff"; c.beginPath(); c.ellipse(X, Y, (L.r + 55 * (1 - u)) * z, (L.r + 55 * (1 - u)) * .62 * z, 0, 0, 7); c.stroke(); c.globalAlpha = 1; }
  drawCarve(Math.min(.05, clock - (g.drawn == null ? clock : g.drawn))); g.drawn = clock;
  if (M) drawMen(drawRunners());
  if (g.ph === "fly") shade(bx, by, 1 - .5 * 4 * u * (1 - u));
  if (g.ph === "done" && !g.got && !(dog && dog.has && dog.do !== "run")) ball(tx, ty + 1, 0, 1.2);
  const left = g.D - g.t, reach = g.ph === "fly" && left < .28 && Math.hypot(m.x - tx, m.y - ty) <= L.r * 1.4;
  if (g.dive) sprite(im, g.dive.left ? "diveL" : "diveR", g.ph === "done" ? Math.min(29, 14 + g.t * 14) : 6 + 8 * cl((g.t - g.dive.t) / Math.max(.05, g.D - g.dive.t), 0, 1), m.x, m.y);
  else if (g.ph === "done" ? g.got : reach) sprite(im, "high", g.ph === "done" ? 14 + g.t * 26 : 14 - left * 45, m.x, m.y);
  else if (m.on) sprite(im, "run" + m.dir, (clock * 26) % 15, m.x, m.y); else sprite(im, "stand", (tick * 8) % 17, m.x, m.y);
  if (g.ph === "fly") ball(bx, by, h, 1.3, true);
  thumbLine();
}
function shade(x, y, k) { const [X, Y] = P(x, y), r = 4.5 * cam.z * set.ball; c.fillStyle = `rgba(0,0,0,${.25 + .35 * k})`; c.beginPath(); c.ellipse(X, Y, r, r * .55, 0, 0, 7); c.fill(); }

// ── Pitch ──
// Press and he winds up, draw the pitch, let go and he throws it. The ball follows the line that was drawn.
const hand = () => [K.mound[0], K.mound[1] - 10], spotOf = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) * U - cam.ox) / cam.z + cam.x, ((e.clientY - r.top) * U - cam.oy) / cam.z + cam.y]; };
function nextPitch() {
  const L = PITCHES[lvl], side = Math.random() < .5 ? -1 : 1;
  g = { ph: "aim", t: 0, sw: -1, fx: [], to: L.out ? side * L.out * (lvl > 1 ? .75 + Math.random() * .25 : 1) : 0, call: L.call ? (Math.random() < .5 ? "curve" : "fast") : "", pts: [], aim: 0, side };
  say(g.call === "curve" ? "Curve!" : g.call ? "Fastball!" : "");
}
function throwPitch(pts, ms) {
  const L = PITCHES[lvl], [mx, my] = hand(), a = pts[0], z = pts[pts.length - 1];
  if (z[1] - a[1] < 12) { g.ph = "aim"; g.pts = []; return say("", "Draw it down to the mitt"); }
  const far = Math.hypot(a[0] - mx, a[1] - my) > 25, sx = far ? mx - a[0] : 0, ex = z[0] + sx, short = HY - z[1] > 8 && !far ? (ex - mx) / Math.max(12, z[1] - my) * (HY - z[1]) : 0;   // a flick keeps going the way it was headed
  const slope = far ? (z[0] - a[0]) / (z[1] - a[1]) * Math.max(0, HY - my - (z[1] - a[1])) : 0; let end = cl(ex + short + slope, HX - 45, HX + 45);
  // how far the line bows away from straight, in 12 steps down
  const dev = Array.from({ length: 13 }, (_, i) => { const y = a[1] + (z[1] - a[1]) * i / 12, k = Math.max(1, pts.findIndex((p) => p[1] >= y)), p = pts[k - 1], q = pts[k] || p, u = q[1] > p[1] ? cl((y - p[1]) / (q[1] - p[1]), 0, 1) : 0; return p[0] + (q[0] - p[0]) * u - (a[0] + (z[0] - a[0]) * i / 12); });
  dev[0] = dev[12] = 0; const bend = Math.max(...dev.map(Math.abs)), curve = bend >= CURVE;
  if (!lvl) end = HX + g.to + cl(end - HX, -8, 8) * .5;
  const miss = Math.abs(end - HX - g.to), right = !g.call || (g.call === "curve") === curve, good = miss <= mitt() / (lvl ? quick() : 1) && right, over = Math.abs(end - HX) < 11;
  const res = good ? "strike" : L.bat && over && (!curve || !right) ? "hit" : "ball", star = good && (curve || (lvl > 0 && miss < mitt() * .35));
  const luck = Math.random(), weak = M && good && luck < [1, .42, .3, .32][lvl] * (star ? .5 : 1) * (lvl ? tilt(rated(M.foe.men[foeUp()], 0), .75, 1.25) : 1), chase = M && res === "ball" && luck < .2;   // in a game he hits some good pitches too, and chases a few bad ones
  Object.assign(g, { ph: "windup", t: 0, n0: g.held || 0, end, dev, curve, right, res: weak ? "hit" : chase ? "strike" : res, weak, chase, star, D: cl(ms / 1000, .38, .8), whiff: chase || (good && (L.bat || M) && (curve || Math.random() < .5)) }); say();
}
const pitchAt = (u) => { const [mx, my] = hand(), i = Math.min(11, Math.floor(u * 12)), d = g.dev[i] + (g.dev[i + 1] - g.dev[i]) * (u * 12 - i); return [mx + (HX + (g.end - HX) - mx) * u + d, my + (HY + 6 - my) * u]; };
function stepPitch(dt) {
  const L = PITCHES[lvl];
  if (g.ph === "aim" || g.ph === "hold") {
    if (g.ph === "hold") g.held = Math.min(32, (g.held || 0) + dt * 75);
    if (g.call && g.t0 == null) g.t0 = clock;
    if (L.clock && clock - g.t0 > L.clock / quick()) { drag = null; g.res = "late"; arrive(); }
  }
  if (g.ph === "windup") { g.n0 = Math.min(50, g.n0 + dt * 110); if (g.n0 >= 50) { g.ph = "fly"; g.t = 0; noise("swish"); } }
  if (g.ph === "fly") { if ((g.res === "hit" || g.whiff) && g.sw < 0 && g.D - g.t < LAG) { g.sw = 0; } if (g.t >= g.D) arrive(); }
  if (g.ph === "done" && g.t > (g.hold || (count === 0 && g.res === "strike" ? 1.5 : 1.15))) turn();
}
function arrive() {
  if (M) { g.sideWas = 1; return arriveM(); }
  const k = g.res === "strike"; g.ph = "done"; g.t = 0; tire(man); dots.push(k ? (g.star ? "hr" : "hit") : "miss"); score();
  if (k) {
    count++; noise("pop"); buzz(25); const out = count > 2; if (out) { noise("cheer"); g.jolt = .5; }
    say(out ? "He's out!" : count === 2 ? "Strike two!" : "Strike one!", withStreak(g.curve ? "What a curve!" : g.star ? "Right on the mitt" : "")); if (out) count = 0;
  } else if (g.res === "hit") {
    noise("crack"); aww(); buzz(15); count = 0; const a = (Math.random() - .5) * 1.1; g.bat = [Math.sin(a) * 150, -Math.cos(a) * 130];
    say("He hit it!", !g.right ? (g.call === "curve" ? "The catcher wanted a curve" : "The catcher wanted it straight") : "Stay on the mitt, or bend it");
  } else { noise(g.res === "late" ? "thud" : "pop"); say(g.res === "late" ? "Too slow!" : "Ball!", g.res === "late" ? "Throw before the clock runs out" : !g.right ? (g.call === "curve" ? "The catcher wanted a curve" : "The catcher wanted it straight") : "Aim for the mitt"); }
}
function drawPitch(tick) {
  const z = cam.z, [mx, my] = hand(), L = PITCHES[lvl], im = kit(man), gray = foeKit(M ? foeUp() : 0), wait = g.ph === "aim" || g.ph === "hold", tx = HX + g.to;
  sprite(im, "pitch", wait ? g.held || 0 : g.ph === "windup" ? g.n0 : g.res === "late" ? g.held || 0 : Math.min(91, 50 + (g.ph === "fly" ? g.t : g.D + g.t) * 60), ...K.mound);
  const got = g.ph === "done" && (g.res === "strike" || g.res === "ball");
  sprite(im, "catcher", got ? 14 + g.t * 25 : (tick * 5) % 8, g.ph === "done" && g.res === "ball" ? (tx + g.end) / 2 : tx, HY + 20);
  if (M) drawMen(drawRunners());
  if (!(g.ph === "done" && g.moves && g.moves.some((m) => m.from < 1 && m.to))) sprite(gray, g.sw >= 0 ? "swing" : "idle", g.sw >= 0 ? swingAt(g.sw) : (tick * 14) % ART.at.idle.n, HX - 13, HY + 5);
  // the mitt to aim at, and how much room there is around it
  if (g.ph !== "done") { const [X, Y] = P(tx, HY + 6), r = (lvl ? mitt() / quick() : 13) * z; c.fillStyle = "rgba(255,198,41,.25)"; c.strokeStyle = "#ffc629"; c.lineWidth = 1.1 * z; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#8a4b22"; c.strokeStyle = "#3d1f0c"; c.lineWidth = .7 * z; c.beginPath(); c.arc(X, Y, 3.6 * z, 0, 7); c.fill(); c.stroke(); }
  const line = (pts, col, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = 1.5 * z; c.lineCap = "round"; c.setLineDash(dash ? [3 * z, 3.5 * z] : []); c.beginPath(); pts.forEach((p, i) => { const [X, Y] = P(...p); c[i ? "lineTo" : "moveTo"](X, Y); }); c.stroke(); c.restore(); };
  if (g.ph === "aim" && !g.pts.length && (set.ring === "on" || (set.ring === "level" && (lvl < 2 || g.call)))) {   // show the move first
    const b = g.call === "curve" ? 13 * g.side : 0, path = Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [mx + (tx - mx) * u + b * Math.sin(u * Math.PI), my + (HY + 6 - my) * u]; }); line(path, "rgba(255,255,255,.75)", true);
    const p = path[Math.floor((still.matches ? 0 : (clock * .8) % 1) * 16)]; ball(...p, 0, 1);
  }
  if (g.ph === "aim" && g.aimed) line([[mx, my], [HX + g.aim, HY + 6]], "#ffc629", true);
  if (g.ph === "hold" && g.pts.length > 1) line(g.pts, "#ffc629");
  if (L.clock && wait && g.t0 != null) { const u = cl(1 - (clock - g.t0) / (L.clock / quick()), 0, 1), [X, Y] = P(K.mound[0] + 24, K.mound[1] - 12); c.lineWidth = 2.4 * z; c.strokeStyle = "rgba(14,27,51,.7)"; c.beginPath(); c.arc(X, Y, 6 * z, 0, 7); c.stroke(); c.strokeStyle = u < .3 ? "#ff6b57" : "#fff"; c.beginPath(); c.arc(X, Y, 6 * z, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); c.stroke(); }
  if (g.ph === "fly") { const u = Math.min(1, g.t / g.D); if (!still.matches) line(Array.from({ length: 9 }, (_, i) => pitchAt(Math.max(0, u - .3 + i * .3 / 8))), "rgba(255,255,255,.55)"); ball(...pitchAt(u), 16 * (1 - u) + 2, 1); }
  if (g.bat && g.t < 1) { const u = g.t; ball(HX + g.bat[0] * u, HY + g.bat[1] * u, 10 + 160 * u * (1 - u), 1.2); }
}

// ── Throw ──
// Bases are 1, 2, 3 and 4 (home). Your man scoops the grounder, a tap picks the base, and a runner is out if the ball gets there first.
const base = (b) => (b > 3 ? [HX, HY] : K.bases[b - 1]), mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], way = (a, b) => (Math.round(Math.atan2(b[0] - a[0], a[1] - b[1]) / (Math.PI / 4)) + 8) % 8;
function nextGrounder() {
  const L = GROUNDERS[lvl], lead = M ? R.forced(M) : lvl < 2 ? 1 + Math.floor(Math.random() * 4) : 2 + Math.floor(Math.random() * 3), left = Math.random() < .5, me0 = left ? mix(base(3), base(2), .45) : mix(base(1), base(2), .5);
  // every runner has to go: the batter to first, and one from each base up to the lead runner's
  const T = L.T / quick(), runs = Array.from({ length: lead }, (_, i) => ({ to: i + 1, T: i ? T : T * (lead > 1 && L.two ? 1.36 : 1.1), u: 0 })).filter((r) => lvl || r.to === lead);   // T-Ball shows just the one
  g = { ph: "roll", t: 0, sw: -1, fx: [], at: [me0[0], me0[1] - 6], spot: 0, from: [HX, HY - 6], D: L.roll / Math.sqrt(quick()), runs, lead, outs: 0, clock: 0, pick: 0, throws: 0 };
  noise("crack"); say(lvl > 1 && lead === 4 ? "Bases loaded!" : "");
}
// where the next throw should go: the lead runner first, then the batter
const want = () => { const left = g.runs.filter((r) => !r.out && !r.safe); if (!left.length) return 0; if (!g.throws) return g.lead; const f = left.find((r) => r.to === 1); return (f || left[left.length - 1]).to; };
function pickBase(b) { if (!g.runs || g.ph === "done" || !b || (b === g.spot && g.ph === "have")) return; g.pick = b; buzz(8); }
const tapBase = (e) => { const [x, y] = spotOf(e), d = [1, 2, 3, 4].map((b) => { const q = base(b); return Math.hypot(q[0] - x, q[1] - 10 - y); }), n = Math.min(...d); if (n < 62) pickBase(d.indexOf(n) + 1); };
function stepThrow(dt) {
  const L = GROUNDERS[lvl]; if (!g.runs) return; g.clock += dt;
  if (g.ph !== "done") for (const r of g.runs) if (!r.out && !r.safe) { r.u = lvl ? Math.min(1, g.clock / r.T) : Math.min(.86, g.clock / 5); if (r.u >= 1) r.safe = true; }
  if (g.ph === "roll" && g.t > g.D) { g.ph = "have"; g.t = 0; noise("pop"); }
  if (g.ph === "have" && g.pick && g.t > (g.throws ? .06 : .16)) { if (!lvl) g.pick = g.lead; g.ph = "wind"; g.t = 0; g.to = g.pick; g.pick = 0; }
  if (g.ph === "wind" && g.t > .17) { g.ph = "fly"; g.t = 0; g.src = g.at; g.D = Math.max(.16, Math.hypot(base(g.to)[0] - g.at[0], base(g.to)[1] - g.at[1]) / ARM); noise("swish"); }
  if (g.ph === "fly" && g.t > g.D) {
    const r = g.runs.find((q) => q.to === g.to && !q.out && !q.safe); g.throws++; g.spot = g.to; g.at = base(g.to); g.ph = "have"; g.t = 0; noise("pop");
    if (r) { r.out = clock; g.outs++; g.close = r.u > .85; buzz(30); g.jolt = g.outs > 1 ? .5 : .2; if (g.outs === 1 && L.two && g.runs.some((q) => !q.out && !q.safe)) say("One!", ""); }
    if (g.outs >= (M ? Math.min(L.two ? 2 : 1, 3 - M.outs) : L.two ? 2 : 1)) return fielded();
  }
  if ((g.ph === "have" || g.ph === "roll") && g.runs.every((r) => r.out || r.safe)) fielded();
  if (g.ph === "done" && g.t > (g.hold || 1.25)) turn();
}
function fielded() {
  const two = g.outs > 1, star = two || (g.outs && lvl === 1 && g.runs.find((r) => r.out).u < .62); g.ph = "done"; g.t = 0; M || tire(man);
  dots.push(g.outs ? (star ? "hr" : "hit") : "miss"); M || score(); if (two) crowd("roar") || noise("cheer"); else if (g.outs) crowd("claps"); else { noise("thud"); aww(); }
  say(two ? "DOUBLE PLAY!" : g.outs ? (star ? "Quick throw!" : "He's out!") : "Safe!", g.outs ? withStreak(!two && g.close ? "Just in time" : "") : GROUNDERS[lvl].lit ? "Throw it to the glowing base" : "Throw to the lead runner's base");
  if (M) threwM();
}
function drawThrow(tick) {
  const z = cam.z, L = GROUNDERS[lvl], im = kit(man), gray = foeKit(M ? foeUp() : 0), wait = g.ph === "roll" || g.ph === "have", w = want();
  const glow = wait && w && w !== g.spot && (set.ring === "on" || (set.ring === "level" && L.lit)), me0 = g.me0 || (g.me0 = g.at);
  for (let b = 1; b < 5; b++) {
    const [X, Y] = P(...base(b)), hot = glow && b === w, r = (hot ? 15 + (still.matches ? 0 : 2 * Math.sin(clock * 8)) : 10) * z;
    if (g.ph !== "done") { c.fillStyle = hot ? "rgba(255,198,41,.5)" : "rgba(255,255,255,.16)"; c.strokeStyle = hot ? "#ffc629" : "rgba(255,255,255,.6)"; c.lineWidth = (hot ? 2.2 : 1) * z; c.beginPath(); c.ellipse(X, Y, r, r * .62, 0, 0, 7); c.fill(); c.stroke(); }
  }
  const men = M ? drawRunners(g.lead) : [];
  for (let b = 1; b < 5; b++) { const q = base(b), on = g.spot === b && g.ph !== "fly", p = b > 3 ? [q[0], q[1] + 14] : [q[0] + [-9, 0, 9][b - 1], q[1] - 3]; men.push([p, () => (on && g.ph === "wind" ? sprite(im, "throw" + way(q, base(g.to)), 5 + g.t * 35, ...p) : b > 3 ? sprite(im, "catcher", on ? 20 : (tick * 5) % 8, ...p) : sprite(im, on && g.t < .5 && g.throws ? "high" : "stand", on && g.t < .5 && g.throws ? 14 + g.t * 26 : (tick * 8 + b * 5) % 17, ...p))]); }
  men.push([me0, () => (!g.throws && (g.ph === "wind" || g.ph === "fly") ? sprite(im, "throw" + way(me0, base(g.to)), g.ph === "wind" ? 5 + g.t * 35 : Math.min(23, 11 + g.t * 24), ...me0) : g.ph === "roll" ? sprite(im, "scoop", cl(8 - (g.D - g.t) * 26, 0, 8), ...me0) : sprite(im, "stand", (tick * 8) % 17, ...me0))]);
  for (const r of g.runs) { const a = r.to === 1 ? [HX, HY] : base(r.to - 1), q = mix(a, base(r.to), Math.min(r.u, .97)); if (r.out && clock - r.out > .9) continue; men.push([q, () => { if (r.out) c.globalAlpha = 1 - (clock - r.out) / .9; const stop = r.out || r.safe; sprite(gray, "go" + [1, 7, 5, 3][r.to - 1], stop ? 0 : (clock * 26) % 15, ...q); c.globalAlpha = 1; }]); }
  if (g.ph !== "done") { const [X, Y] = P(...(g.spot ? base(g.spot) : me0)); c.strokeStyle = "#6fd08c"; c.lineWidth = 1.6 * z; c.beginPath(); c.ellipse(X, Y, 9 * z, 5 * z, 0, 0, 7); c.stroke(); }   // who has the ball, or will
  men.sort((a, b) => a[0][1] - b[0][1]).forEach((m) => m[1]());
  if (glow) { const [X, Y] = P(...base(w)), h = still.matches ? 0 : 3 * Math.abs(Math.sin(clock * 5)), t = Y - (38 + h) * z; c.fillStyle = "#ffc629"; c.strokeStyle = "#12294d"; c.lineWidth = 1.2 * z; c.beginPath(); c.moveTo(X, t + 9 * z); c.lineTo(X - 7 * z, t); c.lineTo(X + 7 * z, t); c.closePath(); c.fill(); c.stroke(); }   // throw here
  if (g.pick && wait) { const [X, Y] = P(...base(g.pick)); c.strokeStyle = "#fff"; c.lineWidth = 1.6 * z; c.beginPath(); c.arc(X, Y - 10 * z, 17 * z, 0, 7); c.stroke(); }
  if (g.ph === "roll") { const u = Math.min(1, g.t / g.D); ball(...mix(g.from, me0, u), Math.abs(Math.sin(u * 9)) * 6 * (1 - u) + 1, 1.2); }
  if (g.ph === "fly") { const u = Math.min(1, g.t / g.D), q = mix(g.src, base(g.to), u); ball(...q, 16 + 20 * u * (1 - u), 1.2); }
}

// ── Run ──
// Hold and he runs, let go near a base and he slides in. Bases are counted from home: s = 0 at the plate, 1.5 halfway to second, 4 back home.
const path = (s) => { const b = Math.min(3, Math.floor(s)); return mix(b ? base(b) : [HX, HY], base(b + 1), s - b); }, LEGS = { 1: "go1", 2: "go7", 3: "go5", 4: "go3" }, SLIDE = { 2: "slide7", 3: "slide5", 4: "slide3" }, toss = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) / GUN;
// the farthest base he can make if he never lets up: their throw goes to the base he's headed for, then on to the next one
function reach(T, F, B) {
  const t0 = F + .25, n = (t) => Math.max(0, (t - .15) / T), k = Math.min(4, Math.ceil(n(t0) + .1)); let best = 0, at = t0 + toss(B, base(k));
  for (let b = 1; b < 5; b++) { const me1 = T * b + .15; if (b > k) at += .15 + toss(base(b - 1), base(b)); if (b < k || me1 < at - .04) best = b; }
  return best;
}
function nextDash() {
  const L = DASHES[lvl], T = L.T / quick(), want = lvl ? [1, 1, 2, 2, 2, 3, 3, 4][Math.random() * 8 | 0] : 1 + (Math.random() * 4 | 0); let B, F, i = 0;
  do { const a = (Math.random() - .5) * 78 * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a) * .86, d = wall(K.foot, dx, dy) * (.62 + Math.random() * .32); B = [HX + dx * d, HY + dy * d]; F = T * (want - 1 + Math.random() * 1.4) + .3; } while (i++ < 300 && reach(T, F, B) !== want);
  const best = lvl ? Math.max(1, reach(T, F, B)) : want; if (lvl && reach(T, F, B) < 1) F = T * 1.2;
  g = { ph: "set", t: 0, sw: -1, fx: [], run: { s: 0, v: 0 }, T, F, B, best, from: [B[0] + (Math.random() < .5 ? -1 : 1) * 60, B[1] - 6], at: 0 }; say(lvl ? "" : "Hold to run!");
}
const headed = () => (g.slide ? g.slide.b : Math.min(4, Math.floor(g.run.s + .0001) + 1));
function stepDash(dt) {
  const m = g.run; if (!m) return;
  if (g.ph === "set") { if (g.t > .55 && g.sw < 0) g.sw = 0; if (g.t > .55 + LAG) { g.ph = "run"; g.t = 0; noise("crack"); say(lvl ? "Run!" : "Hold to run!"); } return; }
  if (g.ph === "run") {
    const was = m.s, near = Math.floor(m.s + ZONE), b = near > m.s ? near : 0;
    if (!g.slide) {
      const v = press ? 1 / g.T : m.s > 0 ? (lvl ? .45 : 0) / g.T : 0; m.v += (v - m.v) * Math.min(1, dt * 9); m.s += m.v * dt; if (press) g.went = true;
      const on = Math.floor(m.s + .001);
      if (on > Math.floor(was + .001) && on < 4 && press && lvl) { noise("tick", 1 + on * .2); burst(...path(on), 6, DIRT, .5, .3); }
      if (lvl && b && b === g.best && DASHES[lvl].lit && press && !g.cue) { g.cue = true; say("LET GO!"); }
      if (b && g.went && (!press || (!lvl && b === g.best))) { g.slide = { b, s: m.s, t: 0 }; noise("swish"); buzz(12); }
      else if (m.s >= 4) return safe(4);
      else if (!press && on && m.s - on < .14) return safe(on);
    } else {
      m.s = Math.min(g.slide.b, m.s + dt * 1.25 / g.T); g.slide.t += dt; if (Math.random() < dt * 40) burst(...path(m.s), 1, DIRT, .5, .3);
      if (m.s >= g.slide.b) return safe(g.slide.b);
    }
    // their side: the outfielder gets to the ball, throws ahead of him, and whoever has it throws on if he keeps running
    if (lvl) {
      if (!g.toss && !g.at && g.t > g.F + .25) throwTo(headed(), g.B);
      else if (g.toss && g.t > g.toss.t + g.toss.D) { g.at = g.toss.to; g.got = g.t; g.toss = null; noise("pop"); }
      if (g.at && !g.toss) { if (headed() > g.at) { if (g.t > g.got + .15) throwTo(headed(), base(g.at)); } else if (m.s > g.at - .16 || g.slide || !g.went) return tagged(); }
    }
  }
  if (g.ph === "done" && g.t > (g.show2 ? 1.7 : 1.3)) turn();
}
function throwTo(to, src) { g.toss = { to, src, t: g.t, D: Math.max(.12, toss(src, base(to))) }; g.last = g.at; g.at = 0; noise("swish"); }
function safe(b) {
  const star = b >= g.best && lvl > 0, close = g.toss && g.toss.to === b; g.run.s = b; g.ph = "done"; g.t = 0; g.safe = b; g.show2 = b > 3; took += b; dots.push(star ? "hr" : "hit"); tire(man); score(); buzz(25); burst(...path(b), 16, DIRT, 1, .5); pop(...path(b), star ? 34 : 24, star ? "255,198,41" : "255,255,255");
  noise(star ? "cheer" : "pop"); b > 3 ? crowd("roar") : crowd("claps"); if (b > 3) burst(HX, HY - 14, 40, GOLD);
  say(b > 3 ? (lvl ? "INSIDE THE PARK!" : "HOME RUN!") : close ? "Safe! Just in time!" : "Safe!", withStreak(["", "On first", "A double", "A triple", "All the way home"][b] + (lvl > 1 && !star ? ", but he could have gone farther" : "")));
}
function tagged() { g.ph = "done"; g.t = 0; g.out = true; dots.push("miss"); tire(man); score(); noise("thud"); aww(); buzz(12); say("Out!", !g.went ? "Hold to run" : g.best < headed() && g.run.s > g.best - .4 ? "Stop one base sooner" : g.cue || !DASHES[lvl].lit ? "Slide in as he gets to the base" : "Keep holding until he's close"); }
function drawBag(b, hot) { const z = cam.z, [X, Y] = P(...base(b)), r = (hot ? 14 + (still.matches ? 0 : 2 * Math.sin(clock * 8)) : 9) * z; c.fillStyle = hot ? "rgba(255,198,41,.5)" : "rgba(255,255,255,.16)"; c.strokeStyle = hot ? "#ffc629" : "rgba(255,255,255,.6)"; c.lineWidth = (hot ? 2.2 : 1) * z; c.beginPath(); c.ellipse(X, Y, r, r * .62, 0, 0, 7); c.fill(); c.stroke(); }
function arrow(b) { const z = cam.z, [X, Y] = P(...base(b)), h = still.matches ? 0 : 3 * Math.abs(Math.sin(clock * 5)), t = Y - (38 + h) * z; c.fillStyle = "#ffc629"; c.strokeStyle = "#12294d"; c.lineWidth = 1.2 * z; c.beginPath(); c.moveTo(X, t + 9 * z); c.lineTo(X - 7 * z, t); c.lineTo(X + 7 * z, t); c.closePath(); c.fill(); c.stroke(); }
const glows = (L) => set.ring === "on" || (set.ring === "level" && !!L.lit);
function theirs(L, tick, on, skip) { const gray = foeKit(0); for (let b = 1; b < 5; b++) if (b !== skip) { const q = base(b), has = on === b, p = b > 3 ? [q[0], q[1] + 14] : [q[0] + [-13, 13, 13][b - 1], q[1] - 6]; L.push([p, () => sprite(gray, b > 3 ? "catcher" : has ? "high" : "stand", b > 3 ? (has ? 20 : (tick * 5) % 8) : has ? 20 : (tick * 8 + b * 5) % 17, ...p)]); } return L; }   // their men on the bases
function drawDash(tick) {
  const z = cam.z, m = g.run, L = DASHES[lvl], lit = glows(L) && g.ph !== "done", im = kit(man), gray = foeKit(0), men = theirs([], tick, g.at);
  for (let b = 1; b < 5; b++) drawBag(b, lit && b === g.best);
  if (lvl && g.ph !== "done") {   // where a slide can start
    const b = lit ? g.best : headed(); c.save(); c.lineCap = "round"; c.lineWidth = 5 * z; c.strokeStyle = m.s > b - ZONE && m.s < b ? "#6fd08c" : lit ? "rgba(255,198,41,.75)" : "rgba(255,255,255,.35)"; c.beginPath(); c.moveTo(...P(...path(b - ZONE))); c.lineTo(...P(...path(b - .08))); c.stroke(); c.restore();
  }
  const q = path(m.s), dir = Math.min(4, Math.floor(m.s) + 1), hd = g.slide ? g.slide.b : g.safe || dir;
  men.push([q, () => {
    if (g.ph === "set" || (g.ph === "run" && m.s < .01 && g.sw >= 0 && g.sw < .45)) return sprite(im, g.sw >= 0 ? "swing" + (man.L ? "L" : "") : "idle" + (man.L ? "L" : ""), g.sw >= 0 ? swingAt(g.sw) : (tick * 14) % 29, HX + (man.L ? 11 : -12), HY + 5);
    if (g.slide && SLIDE[hd]) return sprite(im, SLIDE[hd], g.ph === "done" ? Math.min(29, 9 + g.t * 22) : Math.min(9, g.slide.t * 34), ...q);
    if (g.out) c.globalAlpha = Math.max(0, 1 - g.t / 1.1); sprite(im, LEGS[hd], g.ph === "done" || m.v < .06 ? 0 : (clock * (press ? 28 : 16)) % 15, ...q); c.globalAlpha = 1;
  }]);
  const pick = cl(g.ph === "set" ? 0 : (g.ph === "done" ? 99 : g.t) / g.F, 0, 1), f = mix(g.from, g.B, pick), thrown = g.toss || g.at || g.last, hit = g.ph === "set" ? 0 : g.ph === "done" ? 1 : Math.min(1, g.t / Math.min(1.1, g.F * .8));
  if (g.ph !== "set") g.seen = Math.min(1, Math.max(g.seen || 0, g.ph === "done" ? 0 : pick)); const u = g.seen || 0, fp = mix(g.from, g.B, u);
  men.push([fp, () => (thrown ? sprite(gray, "throw" + way(g.B, base(g.toss ? g.toss.to : g.at || g.last)), Math.min(23, 6 + (g.t - g.F - .1) * 30), ...fp) : u < 1 && g.ph === "run" ? sprite(gray, "run" + way(g.from, g.B), (clock * 26) % 15, ...fp) : u >= 1 ? sprite(gray, "scoop", 8, ...fp) : sprite(gray, "stand", (tick * 8) % 17, ...fp))]);
  drawMen(men); if (lit && g.ph !== "done") arrow(g.best);
  if (g.ph === "set") return;
  if (g.toss) { const w = cl((g.t - g.toss.t) / g.toss.D, 0, 1); g.air = [...mix(g.toss.src, base(g.toss.to), g.ph === "done" ? g.airU || 0 : g.airU = w), 14 + 60 * w * (1 - w)]; ball(g.air[0], g.air[1], g.air[2], 1.3); }
  else if (!thrown && !(u >= 1)) ball(...mix([HX, HY], g.B, hit), 60 * 4 * hit * (1 - hit) * (hit < 1 ? 1 : 0) + 1, 1.3);
}
const leadView = (wide) => { const l = g.to > 2; return look(l ? K.bases[2][0] - 28 : HX - 46, K.bases[1][1] - 46, l ? HX + 46 : K.bases[0][0] + 28, HY + 26, wide ? 116 : 150, 4); };   // the half of the infield he runs on
function dashView(wide, still1) {   // a wide screen can't show the whole park: home plate while he's near it, else the ball and the bases he can still reach
  const [f, t] = K.bases, top = Math.min(t[1] - 46, g.B[1] - 40, g.from[1] - 40), low = wide && !still1 && (g.run.s < .6 || g.run.s > 2.7), up = wide && !still1 && !low;
  return look(K.bases[2][0] - 30, low ? t[1] - 50 : top, f[0] + 30, up ? f[1] + 24 : HY + 24, wide ? 60 : 100, 4);
}

// ── Steal ──
// He takes a lead. The coach yells GO! as the pitcher throws home, and a tap sends him. A late jump loses to the catcher's throw.
const DASH = 1.45;   // seconds from his lead to the next base
function nextLead() {
  const L = STEALS[lvl], to = lvl > 1 && Math.random() < .35 ? 3 : 2, fake = Math.random() < (L.fake || 0);
  g = { ph: "lead", t: 0, sw: -1, fx: [], to, fakes: fake ? 1 + (lvl > 2 && Math.random() < .35 ? 1 : 0) : 0, wait: .9 + Math.random() * 1.5, jump: L.jump / quick() }; say("", lvl < 2 ? "Wait for it…" : "");
}
function jump() {
  if (scr !== "hit" || game !== "steal") return;
  if (g.ph === "lead" || g.ph === "fake") { if (lvl < 2) { say("Not yet!", "Wait for GO"); buzz(8); return; } g.ph = "done"; g.t = 0; g.out = g.pick = true; dots.push("miss"); tire(man); score(); noise("thud"); aww(); return say("Picked off!", "Wait for GO"); }
  if (g.ph === "go") { g.ph = "dash"; g.late = g.t; g.t = 0; noise("swish"); buzz(20); burst(...path(g.to - 1 + LEAD), 12, DIRT, .9, .4); say(g.late < .32 ? "What a jump!" : ""); }
}
const beats = () => !lvl || g.late <= g.jump, homeAt = () => .55, throwAt = () => (lvl ? Math.max(.2, DASH + g.jump - g.late - toss([HX, HY + 14], base(g.to))) : DASH - .1);   // in seconds after he takes off
function stepSteal(dt) {
  if (g.ph === "lead" && g.t > g.wait) { if (g.fakes) { g.fakes--; g.ph = "fake"; g.t = 0; } else { g.ph = "go"; g.t = 0; noise("tick", 2); noise("crack"); say("GO!"); buzz(15); } }
  else if (g.ph === "fake" && g.t > .8) { g.ph = "lead"; g.t = 0; g.wait = .5 + Math.random() * 1.1; }
  else if (g.ph === "go" && lvl && g.t > g.jump + .9) { g.ph = "done"; g.t = 0; dots.push("miss"); tire(man); score(); aww(); say("Too late!", "Tap when you see GO"); }
  else if (g.ph === "dash" && g.t > DASH - (beats() ? 0 : .06)) {
    const won = beats(), star = won && lvl > 0 && g.late < g.jump * .55, q = base(g.to); g.ph = "done"; g.t = 0; g.won = won; g.out = !won; dots.push(won ? (star ? "hr" : "hit") : "miss"); tire(man); score(); burst(...q, 18, DIRT, 1, .5); buzz(won ? 30 : 10);
    if (won) { pop(...q, star ? 36 : 24, star ? "255,198,41" : "255,255,255"); noise(star ? "cheer" : "pop"); crowd("claps"); } else { noise("thud"); aww(); }
    say(won ? (star ? "STOLEN! Easy!" : g.jump - g.late < .12 && lvl ? "Safe! Just in time!" : "Stolen base!") : "Out!", won ? withStreak("") : "Take off sooner");
  }
  if (g.ph === "done" && g.t > 1.35) turn();
}
function drawSteal(tick) {
  const im = kit(man), gray = foeKit(0), from = g.to - 1, dash = g.ph === "dash", tk = g.ph === "done" ? DASH + g.t : g.t, ran = dash || g.won || (g.out && !g.pick), s = from + (ran ? LEAD + (1 - LEAD) * (g.ph === "done" ? (g.won ? 1 : .95) : Math.min(1, ease(g.t / .35) * .08 + (g.t / DASH) * .92)) : LEAD), q = path(s), tT = ran ? throwAt() : 0, D = toss([HX, HY + 14], base(g.to));
  drawBag(g.to, lvl < 2 && g.ph !== "done"); drawBag(from, false);
  const got = ran && tk > tT + D, men = theirs([], tick, g.pick ? (g.t > .35 ? from : 0) : got ? g.to : 0, 4), cp = [HX, HY + 14], up = ran && tk > tT - .2;
  men.push([cp, () => (up ? sprite(gray, "throw" + way(cp, base(g.to)), Math.min(23, 6 + (tk - tT + .2) * 30), ...cp) : sprite(gray, "catcher", (tick * 5) % 8, ...cp))]);
  const sinceGo = g.ph === "go" ? g.t : ran ? g.late + tk : -1, pf = g.pick ? 0 : g.ph === "fake" ? 16 * Math.sin(Math.min(1, g.t / .8) * Math.PI) : sinceGo >= 0 ? Math.min(91, 14 + sinceGo * 95) : 0; men.push([K.mound, () => (g.pick ? sprite(gray, "throw" + way(K.mound, base(from)), Math.min(23, 4 + g.t * 40), ...K.mound) : sprite(gray, "pitch", pf, ...K.mound))]);
  if (g.ph === "go") { const [X, Y] = P(...q); c.strokeStyle = "#6fd08c"; c.lineWidth = 2.4 * cam.z; c.beginPath(); c.ellipse(X, Y, (12 + g.t * 14) * cam.z, (7 + g.t * 8) * cam.z, 0, 0, 7); c.stroke(); }
  men.push([q, () => {
    const st = DASH - .34; if (g.pick) c.globalAlpha = Math.max(.15, 1 - g.t / 1.2);
    if (ran && tk > st) sprite(im, SLIDE[g.to], g.ph === "done" ? Math.min(29, 9 + g.t * 22) : Math.min(9, (tk - st) * 28), ...q); else if (ran && tk < .16) sprite(im, "jump" + { 2: 7, 3: 5 }[g.to], tk * 95, ...q); else if (ran) sprite(im, LEGS[g.to], (clock * 28) % 15, ...q); else sprite(im, "lead" + { 2: 5, 3: 3 }[g.to], (tick * 9) % 18, ...q); c.globalAlpha = 1;
  }]); drawMen(men);
  const mit = [HX, HY + 2], arrive = g.late == null ? 0 : Math.max(.2, tT - .15);
  if (g.pick) { if (g.t < .4) ball(...mix([K.mound[0], K.mound[1] - 6], base(from), Math.max(0, g.t / .4)), 12, 1.2); }
  else if (sinceGo > .38 || ran) { if (ran && tk > tT) { if (tk < tT + D) { const u = (tk - tT) / D; ball(...mix(cp, base(g.to), u), 14 + 40 * u * (1 - u), 1.3); } } else { const t0 = .38, land1 = ran ? Math.max(t0 + .25, g.late + arrive) : t0 + .6, u = (sinceGo - t0) / (land1 - t0); if (u > 0 && u < 1) ball(...mix([K.mound[0], K.mound[1] - 10], mit, u), 14, 1.1); } }
}

// ── Mitt ──
// Your man catches. The mitt goes where the finger (or the arrow keys) is. Some pitches bend late, some bounce and kick away.
function nextMitt() {
  const L = MITTS[lvl], side = Math.random() < .5 ? -1 : 1, dirt = Math.random() < (L.dirt || 0), brk = L.brk && !dirt ? (Math.random() * 2 - 1) * L.brk : 0;
  g = { ph: "wind", t: 0, sw: -1, fx: [], keys: g.keys || {}, m: g.m || 0, go: null, end: side * L.out * (.25 + Math.random() * .75), dirt, brk, kick: dirt ? (Math.random() < .5 ? -1 : 1) * (9 + Math.random() * 7) : 0, T: L.T / quick(), whiff: Math.random() < .35 };
  if (Math.abs(g.end - g.m) < 8) g.end = -g.end; say();
}
const BOUNCE = .72, mittAt = (u) => { const a = g.end - g.brk - g.kick, [mx, my] = hand(); return [mx + (HX + a - mx) * u + g.brk * ease((u - .5) / .5) + (u > BOUNCE ? g.kick * (u - BOUNCE) / (1 - BOUNCE) : 0), my + (HY + 14 - my) * u, g.dirt ? (u < BOUNCE ? 16 * (1 - u / BOUNCE) : 12 * Math.sin(Math.min(1, (u - BOUNCE) / (1 - BOUNCE)) * 2.4)) : 14 - 8 * u]; };
const slideMitt = (e) => { if (scr === "hit" && game === "mitt" && cam && g.keys) g.go = cl(spotOf(e)[0] - HX, -34, 34); };
function stepMitt(dt) {
  const L = MITTS[lvl], k = g.keys; if (!k) return;
  if (g.ph === "wind" && g.t > .95) { g.ph = "fly"; g.t = 0; noise("swish"); }
  if (g.ph !== "done") {
    const kx = (k.ArrowRight ? 1 : 0) - (k.ArrowLeft ? 1 : 0); if (kx) g.go = cl(g.m + kx * 10, -34, 34); else if (g.byKey) g.go = null; g.byKey = !!kx;
    if (!lvl && g.ph === "fly" && g.t > g.T - .35) g.go = g.end;   // the little ones always get there
    if (g.go != null) { const d = g.go - g.m; g.m += Math.sign(d) * Math.min(Math.abs(d), (kx ? 75 : 190) * dt); }
  }
  if (g.ph === "fly") {
    const u = g.t / g.T; if (g.dirt && !g.hop && u > BOUNCE) { g.hop = true; const q = mittAt(BOUNCE); burst(q[0], q[1], 10, DIRT, .7, .5); noise("thud"); if (lvl < 3) say("In the dirt!"); }
    if (g.whiff && !g.dirt && Math.abs(g.end) < 14 && g.sw < 0 && g.T - g.t < LAG + .08) g.sw = 0;
    if (u >= 1) {
      const off = Math.abs(g.m - g.end), got = off <= L.r, star = got && lvl > 0 && (g.dirt || Math.abs(g.brk) > L.brk * .55 || off < L.r * .3); g.ph = "done"; g.t = 0; g.got = got; dots.push(got ? (star ? "hr" : "hit") : "miss"); tire(man); score(); buzz(got ? 28 : 10);
      if (got) { noise("pop"); pop(HX + g.end, HY + 4, star ? 26 : 18, star ? "255,198,41" : "255,255,255"); burst(HX + g.end, HY + 4, star ? 24 : 8, star ? GOLD : ["#fff"], .7, .5); if (star && streak() > 1) crowd("claps"); } else { noise("thud"); aww(); }
      say(got ? (g.dirt ? "BLOCKED!" : g.sw >= 0 ? "Swing and a miss!" : star ? "Right in the mitt!" : "Got it!") : "It got away!", got ? withStreak(Math.abs(g.brk) > 9 ? "That one bent" : "") : g.dirt ? "Follow it after the bounce" : Math.abs(g.brk) > 6 ? "It bent late" : "Get the mitt there sooner");
    }
  }
  if (g.ph === "done" && g.t > 1.05) turn();
}
function drawMitt(tick) {
  const z = cam.z, L = MITTS[lvl], im = kit(man), gray = foeKit(0), y = HY + 24, fly = g.ph === "fly", u = fly ? Math.min(1, g.t / g.T) : 0, r = (lvl ? L.r : 14) * z;
  sprite(gray, "pitch", g.ph === "wind" ? g.t / .95 * 50 : Math.min(91, 50 + (fly ? g.t : g.T + g.t) * 60), ...K.mound);
  sprite(gray, g.sw >= 0 ? "swing" : "idle", g.sw >= 0 ? swingAt(g.sw) : (tick * 14) % ART.at.idle.n, HX - 13, HY + 5);
  if (g.ph !== "done" && glows(L) && fly) { const [X, Y] = P(HX + g.end, HY + 10); c.strokeStyle = "#ffc629"; c.lineWidth = 1.5 * z; c.beginPath(); c.arc(X, Y, r * (1 + 1.6 * (1 - u)), 0, 7); c.stroke(); }
  sprite(im, "catcher", g.ph === "done" && g.got ? 14 + g.t * 25 : fly && u > .8 ? 12 : (tick * 5) % 8, HX + g.m, y);
  if (g.ph !== "done") { const [X, Y] = P(HX + g.m, HY + 10); c.fillStyle = "rgba(255,255,255,.16)"; c.strokeStyle = fly && Math.abs(g.m - g.end) <= L.r && glows(L) ? "#6fd08c" : "#fff"; c.lineWidth = 1.1 * z; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#8a4b22"; c.strokeStyle = "#3d1f0c"; c.lineWidth = .7 * z; c.beginPath(); c.arc(X, Y, 3.8 * z, 0, 7); c.fill(); c.stroke(); }
  if (fly) { const [X, Y, h] = mittAt(u); ball(X, Y, h, 1 + u * .25); }
  if (g.ph === "done" && !g.got && g.t < .8) ball(HX + g.end + Math.sign(g.end - g.m) * g.t * 30, HY + 14 + g.t * 60, 2, 1.25);
}

function homer(F) {
  const wet = K.snd === "splash"; if (wet || !loud || loud.k !== "homer") noise(K.snd);
  burst(F.x, F.y, 46, wet ? ["#fff", "#bfe9ff", "#7cc8f0"] : GOLD); g.jolt = .8; buzz([30, 40, 30, 40, 80]); fetchIt(HX + (F.x - HX) * .8, HY + (F.y - HY) * .8, true); g.show = 4;   // four fireworks to come
  say(K.hr, " ");
}
function land(kind) {
  if (M) { g.sideWas = 0; return landM(kind); }
  const F = g.fly; dots.push(kind); tire(man); g.ph = "done"; g.t = 0; score();
  if (F) far = Math.max(far, F.ft);
  if (kind === "hr") {
    homer(F);
    say(K.hr, withStreak("Home run! " + F.ft + " feet"));
  } else if (kind === "hit") { crater(F.x, F.y, cl(F.ft / 330, .2, 1)); fetchIt(F.x, F.y); crowd("claps"); say(F.ft > 280 ? "What a shot!" : "Nice hit!", withStreak(F.ft + " feet")); }
  else { aww(); say(g.sw >= 0 ? "Whoosh!" : "Get the next one!", g.missed ? (g.off < 0 ? "Swing a little later" : "Swing a little sooner") : ""); }
}
function over() {
  const n = points(), k = bestKey(), was = bests[k] || 0;
  if (n > was) { bests[k] = n; mem.set("best", bests); }
  jot(Math.min(300, (Date.now() - began) / 1000)); noise("win"); if (n) crowd("cheer"); g = { ph: "idle", t: 0, sw: -1, fx: [] }; say(); start(plural(n) + "!", n > was ? (man.me ? "Your new best!" : "New best for " + man.n + "!") : (far ? "Longest hit: " + far + " feet." : n ? ({ pitch: "Nice arm!", throw: "Nice arm!", run: "Fast feet!", steal: "Fast feet!" }[game] || "Nice glove!") : "Next time!"));
  ask(); $("play").focus({ preventScroll: true });
}
function step(dt) {
  clock += dt; if (g.stop > 0) { g.stop -= dt; return; }
  if (scr === "hit" && game === "catch" && g.me && (g.dive ? g.ph === "fly" : canDive())) dt *= SLOW;
  g.t += dt; if (g.jolt > 0) g.jolt = Math.max(0, g.jolt - dt * 4);
  if (g.sw >= 0) { const was = g.sw; g.sw += dt; if (was < LAG && g.sw >= LAG && (g.ph === "pitch" || g.ph === "tee")) contact(); }
  if (g.ph === "break") { if (g.t > 1.9) nextM(); }
  else if (scr === "hit" && game === "throw") stepThrow(dt);
  else if (scr === "hit" && game === "run") stepDash(dt);
  else if (scr === "hit" && game === "steal") stepSteal(dt);
  else if (scr === "hit" && game === "mitt") stepMitt(dt);
  else if (scr === "hit" && game === "pitch") stepPitch(dt);
  else if (scr === "hit" && game === "catch") stepFly(dt);
  else if (scr === "hit") {
    if (g.ph === "wind" && g.t > 1.05) { g.ph = "pitch"; g.t = 0; }
    else if (g.ph === "pitch" && g.t > g.T + .34) land("miss");
    else if (g.ph === "fly" && g.t > g.fly.D) land(g.fly.hr ? "hr" : "hit");
    if (g.ph === "fly") { const F = g.fly, u = Math.min(1, g.t / F.D); $("say").children[1].textContent = Math.round(F.ft * u) + " feet"; }   // the feet count up as it flies
    if (g.ph === "done" && g.show && g.t > .25 + (4 - g.show) * .38) { boom(g.fly.x + (Math.random() - .5) * 130, g.fly.y - 20 - Math.random() * 50, [["#ffc629", "#fff"], ["#ff5a5a", "#fff"], ["#6fd0ff", "#fff"], ["#8df08a", "#ffc629"]][g.show - 1]); g.show--; noise("fizz"); }
    if (g.ph === "done" && g.t > (g.hold || (g.fly && g.fly.hr ? 2.3 : 1.35))) turn();
  }
  for (const p of g.fx) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.soft ? 60 : 260) * dt; }
  stepDog(dt);
}

// ── A real game ──
// You bat, then your guy pitches and makes the plays: the four mini games, one after another, with real runners, outs and innings (rules.mjs).
// M = the match being played. It is plain data, kept in this browser after every pitch, so it can be finished another day.
let M = null, foe = null, foeAt = 0;   // foe = the club picked on the start screen
const NOBODY = { t: 0, n: "The Night Owls", hat: 251, uni: 24, men: ["Oz", "Hoot", "Pip", "Moe", "Rusty", "Skip", "Lefty", "Duke", "Ace"].map((n, i) => ({ id: "o" + i, n, L: i % 4 === 3 ? 1 : 0 })) };
const saveM = () => mem.set("match", M), kept = () => { const m = mem.get("match", null); return m && m.v === 1 && m.club && m.foe ? m : null; };
const manOf = (id) => (id === "me" && me) || club.men.find((m) => m.id === id) || club.men[0];
const foeKit = (i) => { const k = M && M.foe; if (!k) return paint(0xf5, 8, 2); const same = k.hat === colors(man).hat && k.uni === colors(man).uni; return paint(same ? 0xf5 : k.hat, same ? 8 : k.uni, (i | 0) % 2 ? 1 : 3); };
const foeUp = () => M.at[1] % M.foe.men.length, short = (n) => { const w = String(n).replace(/^the /i, "").split(" "); let s = w.shift(); while (w.length && (s.length < 4 || (s + " " + w[0]).length < 11)) s += " " + w.shift(); return s.length > 11 ? s.slice(0, 10).trim() + "…" : s; };
const batter = () => { const o = M.order; for (let i = 0; i < o.length; i++) { const m = manOf(o[(M.at[0] + i) % o.length]); if (tp(m) > 0) { M.at[0] += i; return m; } } return null; };   // a napping man is skipped
const arm = () => { const a = manOf(M.order[0]); return tp(a) > 0 ? a : M.order.map(manOf).find((m) => tp(m) > 0); };
const spend = (m, n) => { for (let i = 0; i < n; i++) tire(m); };
// How good a man is, 0 to 9: contact, power, arm, glove (ratings.json, made from his real box scores by scripts/hit-ratings.mjs). It bends the game a little; how you play still decides it.
const rated = (m, i) => (m && m.r ? +m.r[i] : m && m.me ? 7 : 5), tilt = (v, lo, hi) => lo + (hi - lo) * v / 9;
const tag = (m) => (rated(m, 1) > 8 ? "Big power" : rated(m, 0) > 8 ? "Great contact hitter" : rated(m, 1) > 7 ? "Good power" : rated(m, 0) > 7 ? "Good contact hitter" : "");
const win = () => LEVELS[lvl].win * (M && lvl ? tilt(rated(man, 0), .88, 1.16) : 1), mitt = () => PITCHES[lvl].r * (M && lvl ? tilt(rated(man, 2), .88, 1.2) : 1);
const speed = () => RUN * (M && lvl ? tilt(rated(man, 3), .94, 1.12) : 1);   // a good glove gets a better jump
const nth = (n) => n + (["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || "th"), tally = (m = M) => `You ${m.runs[0]}, ${short(m.foe.n)} ${m.runs[1]}`;
const brought = (n) => (n ? (n === 1 ? "A run scores!" : n + " runs score!") : "");
// Teams with a name a parent wouldn't want read out loud are left alone
const RUDE = /^no name$|fat|beer|lager|\bales?\b|brew|miller li|budweiser|bud light|coors|guinness|amstel|heineken|samuel adams|sam adams|pabst|modelo|bourbon|\brum\b|\bgin\b|cocktail|marlboro|cigar|drunk|booze|whisk|vodka|tequila|wine|weed|bong|stoner|420|69|sex|porn|nude|naked|boob|tit|butt|ass|arse|dick|cock|penis|balls|nut(s|z)|crap|shit|sh1t|piss|poo|fart|turd|damn|hell|bitch|bastard|whore|slut|pimp|fuck|f[*]|suck|wtf|kill|murder|dead|death|blood|gun|bomb|nazi|hitler|devil|satan|drug|crack|cocaine|meth|addict|idiot|stupid|moron|loser|hate/i;
async function rivals(n) {   // real clubs, about as good as yours. Only their names, colors, men and men's ratings are used
  const F = await files(), out = []; for (const m of club.men) if (F.rate[m.id]) m.r = F.rate[m.id];
  const mine = F.clubs.find((r) => r[0] === club.t), like = mine ? mine[2] : 0, L = F.clubs.filter((r) => r[0] !== club.t && F.col[r[0]] && r[1].length > 2 && r[1].length < 25 && !RUDE.test(r[1]) && (!like || Math.abs(r[2] - like) < 2));
  for (let i = 0; i < n * 12 && out.length < n && L.length; i++) { const c = await loadClub(L.splice(Math.random() * L.length | 0, 1)[0][0]).catch(() => null), nine = c && c.men.slice(0, 9); if (nine && nine.length > 8 && !nine.some((m) => RUDE.test(m.n))) out.push({ t: c.t, n: c.n, hat: c.hat, uni: c.uni, men: nine.map((m) => ({ id: m.id, n: m.n, L: m.L, r: m.r })) }); }
  return out;
}
async function newFoe() {
  const n = ++foeAt; let k = null; if (par.team) try { [k] = await rivals(1); } catch (_) {}
  if (n !== foeAt) return; foe = k || NOBODY; if (scr === "start" && game === "inning") setup();
}
// A season: ten games against seven clubs, kept on this device
const strength = (men) => men.reduce((s, m) => s + rated(m, 0) + rated(m, 1) + rated(m, 3), 0) / men.length / 3, getS = () => { const S = mem.get("season", null); return S && S.v === 1 && S.teams ? S : null; }, place = (n) => nth(n) + " place", wl = (t) => t.w + "-" + t.l + (t.d ? "-" + t.d : "");
let making = false;
async function newSeason() {
  if (making) return; making = true; $("play").disabled = true; $("mfoe").textContent = "Finding seven teams…"; let L = []; try { L = par.team ? await rivals(7) : []; } catch (_) {} making = false; $("play").disabled = false;
  if (L.length < 7) { $("mfoe").textContent = par.team ? "The teams didn't load. Try again in a bit." : "A grown-up can turn on other teams for a season."; return; }
  mem.set("season", R.season([{ n: club.n || "You", t: club.t, good: strength(club.men.slice(0, 9)) }, ...L.map((k) => ({ ...k, good: strength(k.men) }))], { len: mem.get("len", 1), lvl, club: { t: club.t, n: club.n, hat: club.hat, uni: club.uni, men: club.men, at: club.at } })); playM();
}
function setup() {   // the start screen's part: who you play, how long, or the game that's waiting
  const K = kept(), on = game === "inning", kind = mem.get("kind", "one"), S = kind === "season" ? getS() : null, over = S && S.day >= R.DAYS; $("mset").hidden = !on; $("game").classList.toggle("waiting", on && (!!K || (!!S && !over))); if (!on) return;
  $("mold").hidden = !K; $("mpick").hidden = !!K; $("mtable").hidden = !(S || (K && K.season));
  if (K) { $("moldt").textContent = `${K.season && getS() ? `Season game ${getS().day + 1}. ` : ""}${K.half ? "Bottom" : "Top"} of the ${nth(K.inn)}. ${tally(K)}.`; $("play").textContent = "Keep playing"; return; }
  choose("mkind", [["one", "One game"], ["season", "Season"]], kind, (v) => { mem.set("kind", v); start(); });
  $("mother").hidden = kind === "season"; $("mlen").hidden = !!S && !over;
  if (kind === "season") { $("mfoe").textContent = !S ? "10 games against 7 real clubs" : over ? `Season over: ${wl(S.teams[0])}, ${place(R.place1(S))}` : `Game ${S.day + 1} of ${R.DAYS}: vs. ${S.teams[R.pairs(S.day)[0][1]].n}` + (S.day ? ` · ${wl(S.teams[0])}, ${place(R.place1(S))}` : ""); $("play").textContent = !S || over ? "Start the season" : "Play ball!"; }
  else { $("mfoe").textContent = foe ? "vs. " + foe.n : "Finding a team to play…"; if (!foe && !foeAt) newFoe(); }
  if (!S || over) choose("mlen", [[1, "1 inning"], [3, "3 innings"], [9, "9 innings"]], mem.get("len", 1), (v) => { mem.set("len", v); setup(); });
}
function standings() {
  const S = getS(); if (!S) return; const row = (L, tag) => { const r = document.createElement("tr"); r.append(...L.map((v) => { const d = document.createElement(tag || "td"); d.textContent = v; return d; })); return r; };
  $("tsay").textContent = S.day >= R.DAYS ? (R.place1(S) === 1 ? "You won the season!" : `You finished in ${place(R.place1(S))}.`) : `After ${S.day} of ${R.DAYS} games`;
  $("ttab").replaceChildren(row(["Club", "W-L", "Runs", "Against"], "th"), ...R.table(S).map((t) => { const r = row([t.i || t.n === "You" ? t.n : t.n + " (you)", wl(t), t.rs, t.ra]); if (!t.i) r.className = "me"; return r; }));
  const L = Object.entries(S.men).map(([id, v]) => [(id === "me" ? me && me.n : (S.club.men.find((m) => String(m.id) === id) || {}).n) || "Me", ...v]).sort((a, b) => b[3] - a[3] || b[2] - a[2]);
  $("tmen").replaceChildren(row(["Your men", "At bats", "Hits", "Homers", "Batted in"], "th"), ...L.map((m) => row(m.slice(0, 5)))); $("tmenw").hidden = !L.length; $("tdlg").showModal();
}
function playM() {
  const S = kept();
  if (S) { M = S; if (club.t !== M.club.t || club.men.length !== M.club.men.length) useClub(M.club, M.order[0]); lvl = M.lvl; mem.set("lvl", lvl); }
  else {
    const year = mem.get("kind", "one") === "season", Z = year ? getS() : null; if (year && (!Z || Z.day >= R.DAYS)) return newSeason();
    if (Z) { if (club.t !== Z.club.t) useClub(Z.club, man.me ? "me" : ""); lvl = Z.lvl; mem.set("lvl", lvl); foe = Z.teams[R.pairs(Z.day)[0][1]]; }
    const mates = club.men.filter((m) => m !== man).slice(0, 8), k = foe || NOBODY;
    M = R.fresh({ len: Z ? Z.len : mem.get("len", 1), season: !!Z, box: {}, lvl, club: { t: club.t, n: club.n, hat: club.hat, uni: club.uni, men: club.men, at: club.at }, order: [man, ...mates].map((m) => m.id), foe: k, d: Date.now() }); foe = null; foeAt = 0; saveM();
  }
  dots = []; pits = []; pops = []; far = count = 0; began = Date.now(); dogUp(); cam = null; g = { ph: "idle", t: 0, sw: -1, fx: [] }; nextM(true);
}
const mode = (k) => { game = k; show("hit"); score(); };
const men = () => { const o = M.on.map((w) => w != null), n = o.filter(Boolean).length; return !n ? "" : n === 3 ? "Bases loaded!" : "Man on " + o.map((x, i) => (x ? ["first", "second", "third"][i] : "")).filter(Boolean).join(" and "); };
function nextM(first) {
  if (M.wait === "over") return overM();
  if (M.wait === "side" || first) {
    M.wait = ""; saveM(); mode(M.half ? "pitch" : "hit"); g = { ph: "break", t: 0, sw: -1, fx: [] };
    return say(M.half ? "Take the field!" : "Your turn to bat!", `${M.half ? "Bottom" : "Top"} of the ${nth(M.inn)} · ${tally()}`);
  }
  const m = M.half ? arm() : batter(); if (!m) return napM(); man = m;
  if (!M.half) { mode("hit"); nextSwing(); if (!M.strikes) say(man.n ? man.n + " is up!" : "You're up!", men() || tag(man)); (document.activeElement === $("swing")) || $("swing").focus({ preventScroll: true }); return; }
  const p = M.play; mode(p === "fly" ? "catch" : p === "ground" ? "throw" : "pitch");
  if (p === "fly") { nextFly(); g.t = .45; } else if (p === "ground") nextGrounder(); else { nextPitch(); if (!M.balls && !M.strikes && !g.call) say(M.foe.men[foeUp()].n + " is up", men() || tag(M.foe.men[foeUp()])); }
  $("cv").focus({ preventScroll: true });
}
const book = (v) => { const b = M.box[man.id] || (M.box[man.id] = [0, 0, 0, 0, 0]); v.forEach((x, i) => { b[i] += x; }); };   // at bats, hits, homers, batted in, strikeouts
const settle = (r, hold) => { g.moves = r.moves; g.hold = Math.max(hold, .5 + .5 * Math.max(0, ...r.moves.map((m) => m.to - m.from))); score(); M.wait = R.end(M); saveM(); };   // the board keeps the old count up until the next batter
const line2 = (t) => { $("say").children[1].textContent = t; };
function landM(kind) {   // the end of one of your swings
  const F = g.fly, w = man.id; g.ph = "done"; g.t = 0; dots.push(kind);
  if (kind === "miss") {
    const k = R.strike(M); aww();
    if (k) { say("Strike three!", (man.n || "He") + " is out"); spend(man, 1); book([1, 0, 0, 0, 1]); settle(R.out(M, w), 1.5); } else { say(M.strikes > 1 ? "Strike two!" : "Strike one!", g.missed ? (g.off < 0 ? "Swing a little later" : "Swing a little sooner") : "Swing when it gets there"); saveM(); score(); }
    return;
  }
  if (F.foul) { if (M.strikes < 2) M.strikes++; say("Foul ball!", (M.strikes > 1 ? "Two strikes" : "One strike") + (g.off < 0 ? ". A little later" : ". A little sooner")); g.hold = 1.1; saveM(); return score(); }
  spend(man, 2);
  if (kind === "hr") { homer(F); const r = R.hit(M, 4, w); book([1, 1, 1, r.runs, 0]); settle(r, 2.6); return line2(r.runs > 3 ? "GRAND SLAM! " + F.ft + " feet" : brought(r.runs) + " " + F.ft + " feet"); }
  if (F.out) { noise("pop"); aww(); say({ pop: "Popped out!", fly: "Fly out!", line: "Lined out!" }[F.k] || "Out at first!", ""); const two = M.outs > 1; book([1, 0, 0, 0, 0]); settle(R.out(M, w, F.gr), F.gr ? 1.5 : 1.35); return line2(two ? "Three outs" : M.wait ? "" : M.outs + (M.outs === 1 ? " out" : " outs")); }
  if (!F.gr) { crater(F.x, F.y, cl(F.ft / 330, .2, 1)); fetchIt(F.x, F.y); }
  crowd(F.bases > 1 ? "cheer" : "claps"); const r = R.hit(M, F.bases, w); book([1, 1, 0, r.runs, 0]); settle(r, 1.5); say(["", "Base hit!", "DOUBLE!", "TRIPLE!"][F.bases], brought(r.runs) || F.ft + " feet");
}
// Their fielders. OUTS = how often each kind of ball is an out, by level (0 to 1), a little more for good gloves. In T-Ball everything drops in.
const OUTS = { pop: [0, .95, .97, .98], ground: [0, .36, .47, .52], fly: [0, .45, .55, .6], line: [0, .15, .22, .27] }, posts = () => { const o = (deg, k) => { const a = deg * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a) * .86, d = wall(K.foot, dx, dy) * k; return [HX + dx * d, HY + dy * d]; }; return K.post || (K.post = [mix(base(1), base(2), .3), mix(base(1), base(2), .75), mix(base(3), base(2), .7), mix(base(3), base(2), .15), o(-27, .68), o(0, .7), o(27, .68)].map((q, i) => (i < 4 ? [q[0], q[1] - 9] : q))); };
function fieldIt(F) {
  const L = posts().map((p, i) => [Math.hypot(p[0] - F.x, p[1] - F.y), i]).filter((p) => (F.gr ? p[1] < 4 : F.k !== "pop" || p[1] < 5)).sort((a, b) => a[0] - b[0]), [d, i] = L[0], one = .807 / K.ft, q = posts()[i];   // one = a pixel in the first park
  F.by = i; F.out = Math.random() < OUTS[F.k][lvl] * tilt(rated(M.foe.men[(i + 2) % M.foe.men.length], 3), .85, 1.15);
  const go = one * (F.out ? { pop: 60, ground: 26, fly: 60, line: 24 }[F.k] : F.k === "ground" ? 26 : 30), n = F.out ? Math.min(d, go) : Math.max(d, go), k = d ? n / d : 0; F.x = q[0] + (F.x - q[0]) * k; F.y = q[1] + (F.y - q[1]) * k; F.ft = Math.round(Math.hypot(F.x - HX, (F.y - HY) / .86) * K.ft);   // he gets to the ones that are outs, and the hits find grass
  F.go = F.out ? 1 : Math.min(.85, go / n); if (F.out) return;
  F.bases = !lvl ? (F.ft > 300 ? 2 : 1) : F.gr ? 1 : F.ft > 315 && n > 70 * one ? 3 : F.ft > 255 && n > 34 * one ? 2 : 1;
}
function drawFielders(tick) {
  const F = g.fly, im = foeKit(0);
  return posts().map((p, i) => {
    let q = p, r = null; if (F && F.by === i && (g.ph === "fly" || g.ph === "done")) { const u = g.ph === "fly" ? cl((g.t - .15) / (F.D - .15), 0, 1) * F.go : Math.min(1, F.go + g.t * .9); q = mix(p, [F.x, F.y + 2], u); r = u < 1 ? "run" + way(p, [F.x, F.y]) : F.out && !F.gr && g.ph === "done" ? "high" : null; if (F.gr && F.out && g.ph === "done" && g.t < .4) r = "throw" + way(q, base(1)); }
    return [q, () => sprite(im, r || "stand", !r ? (tick * 8 + i * 5) % 17 : r === "high" ? 14 + g.t * 26 : r[0] === "t" ? 5 + g.t * 40 : (clock * 26) % 15, ...q)];
  });
}
function drawRunners(skip) {   // everybody on base, or on the way there
  const mv = g.ph === "done" && g.moves, L = mv || M.on.map((w, i) => (w == null || (skip && i + 1 < skip) ? null : { who: w, from: i + 1, to: i + 1 })).filter(Boolean), hw = mv ? g.sideWas : M.half;
  return L.map((m) => {
    const u = mv ? Math.min(m.to, m.from + Math.max(0, g.t - .1) / .5) : m.from, on = u < m.to, b = Math.min(3, Math.floor(u)), at = (k) => (k < 1 || k > 3 ? [HX, HY] : base(k)), q = on || u % 1 ? mix(at(b), at(b + 1), u - b) : at(u); if (m.to > 3 && !on) return null; if (m.out && !on && g.t > 1.1) return null;
    const p = on ? q : [q[0] + [0, 5, 0, -5][u] || q[0], q[1] - 1], d = [1, 7, 5, 3][on ? b : Math.min(3, u)]; return [p, () => sprite(hw ? foeKit(m.who) : kit(manOf(m.who)), "go" + d, on ? (clock * 26) % 15 : 0, ...p)];
  }).filter(Boolean);
}
const drawMen = (L) => L.sort((a, b) => a[0][1] - b[0][1]).forEach((m) => m[1]());
function arriveM() {   // the end of one of your guy's pitches
  g.ph = "done"; g.t = 0; const w = foeUp(), nm = M.foe.men[w].n;
  if (g.res === "strike") {
    const k = R.strike(M); noise("pop"); buzz(25); dots.push(g.star ? "hr" : "hit");
    if (k) { noise("cheer"); g.jolt = .5; pop(HX, HY - 14, 30, "255,198,41"); burst(HX, HY - 14, 24, GOLD); say("He's out!", nm + " struck out"); spend(man, 1); settle(R.out(M, w), 1.5); }
    else { say(M.strikes > 1 ? "Strike two!" : "Strike one!", g.chase ? "He chased it!" : g.curve ? "What a curve!" : g.star ? "Right on the mitt" : ""); saveM(); score(); }
  } else if (g.res === "hit") {
    noise("crack"); buzz(15); const gone = !g.weak && lvl > 1 && Math.random() < tilt(rated(M.foe.men[w], 1), .03, .2), a = (Math.random() - .5) * 1.1, k = gone ? 3 : 1; g.bat = [Math.sin(a) * 150 * k, -Math.cos(a) * 130 * k]; dots.push("miss");
    if (gone) { aww(); spend(man, 1); const r = R.hit(M, 4, w); settle(r, 2.2); say("Gone!", nm + " hit a homer"); }
    else { M.play = Math.random() < .5 ? "fly" : "ground"; g.hold = .75; saveM(); say("He hit it!", M.play === "fly" ? "Get under it!" : "Pick a base!"); }
  } else {
    const k = R.ball(M); noise(g.res === "late" ? "thud" : "pop"); dots.push("miss");
    if (k) { spend(man, 1); const r = R.walk(M, w); settle(r, 1.5); say("Ball four", brought(r.runs) || nm + " walks"); } else { say(g.res === "late" ? "Too slow!" : "Ball " + ["", "one", "two", "three"][M.balls], !g.right ? "The catcher wanted " + (g.call === "curve" ? "a curve" : "it straight") : ""); saveM(); score(); }
  }
}
function caughtM(got) {
  const w = foeUp(), deep = Math.hypot(g.to[0] - HX, (g.to[1] - HY) / .86) * K.ft > 290; spend(man, 1);
  if (got) { settle(R.out(M, w), g.rob || g.dive ? 1.7 : 1.35); return line2(M.wait ? "Three outs!" : M.outs + (M.outs === 1 ? " out" : " outs")); }
  const n = g.rob ? 4 : deep ? 2 : 1, r = R.hit(M, n, w); settle(r, 1.6); if (n > 3) say("Home run", "It just got over"); else line2(brought(r.runs) || (n > 1 ? "He's on second" : "He's on first"));
}
function threwM() {
  const w = foeUp(), gone = g.runs.filter((r) => r.out).map((r) => r.to), three = M.outs + gone.length > 2; spend(man, 1); const r = R.grounder(M, w, gone); settle(r, 1.4); g.moves = r.moves.filter((m) => m.from === m.to);
  line2(three ? "Three outs!" : brought(r.runs) || (gone.length ? M.outs + (M.outs === 1 ? " out" : " outs") : "Everybody's safe"));
}
function board() {
  $("board").hidden = !M || scr !== "hit"; if (!M) return; const A = $("board").children;
  A[0].textContent = (M.half ? "▼" : "▲") + M.inn; A[0].setAttribute("aria-label", (M.half ? "Bottom" : "Top") + " of inning " + M.inn);
  A[1].textContent = "You " + M.runs[0]; A[2].textContent = short(M.foe.n) + " " + M.runs[1]; A[1].className = M.half ? "" : "up"; A[2].className = M.half ? "up" : "";
  [...A[3].children].forEach((b, i) => b.classList.toggle("on", M.on[2 - i] != null)); A[3].setAttribute("aria-label", men() || "Bases empty");
  A[4].textContent = M.balls + "-" + M.strikes; A[4].setAttribute("aria-label", M.balls + " balls, " + M.strikes + " strikes");
  [...A[5].children].forEach((b, i) => b.classList.toggle("on", i < M.outs)); A[5].setAttribute("aria-label", M.outs + " outs");
}
function leaveM(title, note) { M = null; game = "inning"; g = { ph: "idle", t: 0, sw: -1, fx: [] }; say(); start(title, note); $("play").focus({ preventScroll: true }); }
function napM() { saveM(); jotM(); leaveM("Nap time!", "Everybody's out of TP. Your game is saved."); }
const jotM = () => { const was = game; game = "inning"; jot(Math.min(1800, (Date.now() - began) / 1000)); game = was; };
function overM() {
  const [a, b] = M.runs, rec = mem.get("rec", [0, 0, 0]); rec[a > b ? 0 : a < b ? 1 : 2]++; mem.set("rec", rec); mem.set("match", null); jotM(); noise("win"); if (a >= b) crowd("roar");
  const S = M.season && getS(); if (S) {
    const last = R.dayDone(S, a, b, M.box), p = R.place1(S); mem.set("season", S); if (last && p === 1) crowd("roar");
    leaveM(last ? (p === 1 ? "Champions!" : "Great season!") : a > b ? "You win!" : a < b ? "Good game!" : "Tie game!", `${tally({ runs: [a, b], foe: S.teams[R.pairs(S.day - 1)[0][1]] })}. ${last ? "Season over: " : ""}${wl(S.teams[0])}, ${place(p)}.`); if (last) standings(); return;
  }
  leaveM(a > b ? "You win!" : a < b ? "Good game!" : "Tie game!", `${tally()}. ${rec[0]} ${rec[0] === 1 ? "win" : "wins"} so far.`);
}

// ── drawing (positions are the park picture's own pixels; the camera turns them into screen pixels) ──
const cv = $("cv"), c = cv.getContext("2d"); let W = 0, H = 0, U = 1;
function size() { const r = $("view").getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d); if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; U = d; cam = null; } }
const P = (x, y) => [(x - cam.x) * cam.z + cam.ox, (y - cam.y) * cam.z + cam.oy];
function sprite(im, k, n, x, y) { const [a, sx, sy] = cell(k, n), [X, Y] = P(x, y), z = cam.z; c.drawImage(im, sx, sy, a.w, a.h, Math.round(X - a.ax * z), Math.round(Y - a.ay * z), a.w * z, a.h * z); }
function ball(x, y, h, big, air) {   // air = its shadow is drawn already
  const [X, Y] = P(x, y), r = Math.max(4 * U, 2.6 * cam.z * big) * (1 + h / 260) * set.ball, B = Y - h * cam.z;
  if (!air) { c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(X, Y, r, r * .55, 0, 0, 7); c.fill(); }
  c.fillStyle = "#fff"; c.strokeStyle = "#12294d"; c.lineWidth = Math.max(U, r * .16); c.beginPath(); c.arc(X, B, r, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = "#c8102e"; c.lineWidth = Math.max(U * .8, r * .13); for (const s of [-1, 1]) { c.beginPath(); c.arc(X + s * r * 1.05, B, r * .8, s < 0 ? -.8 : 2.35, s < 0 ? .8 : 3.95); c.stroke(); }
}
// ── the camera ──
// Each game has its own: it starts wide enough to see the play, then moves in on the part that matters.
// look = the closest look that still shows everything from (x1, y1) to (x2, y2), below the score and above the controls.
function look(x1, y1, x2, y2, top, k, side = .5) { const t = top * U, z = Math.min(W / (x2 - x1), (H - t) / (y2 - y1)); return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, z, ox: W * side, oy: t + (H - t) / 2, k }; }
const about = (x, y, w, h, top, k, side) => look(x - w / 2, y - h / 2, x + w / 2, y + h / 2, top, k, side), ease = (u) => { u = cl(u, 0, 1); return u * u * (3 - 2 * u); }, mix1 = (a, b, u) => a + (b - a) * u;
const front = (wide) => about(HX, HY - 14, 80, 56, wide ? 20 : 56, 6, wide ? .38 : .5);
function shot(wide) {
  const top = wide ? 62 : 108, my = K.mound[1];
  if (g.ph === "break" || (M && g.ph === "done" && g.moves && game !== "throw" && g.t > (g.fly && g.fly.hr ? 1.1 : .35) && g.moves.some((m) => m.to > m.from))) return infield(wide);   // watch them run
  if (game === "hit") {
    const F = g.fly;
    if (F && (g.ph === "fly" || g.ph === "done")) {   // off the bat: jump back to see the whole flight, then ride in with the ball
      const u = g.ph === "done" ? 1 : Math.min(1, g.t / F.D), x = HX + (F.x - HX) * u, y = HY + (F.y - HY) * u, up = F.h * 4 * u * (1 - u), k = ease((u - .35) / .65);
      return about(x, y - up * .8, mix1(430, F.hr ? 210 : 250, k), mix1(330, F.hr ? 190 : 220, k), 0, g.t < .5 && g.ph === "fly" ? 5 : 7);
    }
    const u = g.ph === "pitch" ? ease(g.t / g.T) : 0;   // the whole infield while he winds up, then in with the pitch
    return look(HX - mix1(100, 74, u), my - mix1(84, 40, u), HX + mix1(100, 74, u), HY + 20, top, g.ph === "pitch" ? 9 : 4);
  }
  if (game === "pitch") {
    const y1 = my - 40, y2 = HY + 30;   // it holds still while the line is being drawn
    if (g.ph === "fly") { const u = ease(g.t / g.D); return look(HX - mix1(72, 54, u), mix1(y1, my - 22, u), HX + mix1(72, 54, u), y2, top, 9); }
    if (g.ph === "done") return g.bat ? about(HX + g.bat[0] * .4, HY + g.bat[1] * .5, 260, 220, top, 6) : look(HX - 54, my - 22, HX + 54, y2, top, 5);
    return look(HX - 72, y1, HX + 72, y2, top, 5);
  }
  if (game === "throw") {
    const y1 = K.bases[1][1] - 52, x1 = K.bases[2][0] - 26, x2 = K.bases[0][0] + 26, all = look(x1, y1, x2, HY + 24, wide ? 56 : 170, 5);
    const q = g.runs && (g.ph === "fly" || g.ph === "wind" ? base(g.to) : g.ph === "done" && g.spot ? base(g.spot) : null); if (!q) return all;
    const u = g.ph === "done" ? .55 : .2;   // lean toward the base he throws to, and in on the play when it's over
    return { ...all, x: mix1(all.x, q[0], u), y: mix1(all.y, q[1], u), z: all.z * (g.ph === "done" ? 1.45 : 1.12) };
  }
  if (game === "run") return !g.run ? infield(wide) : g.ph === "done" ? about(...path(g.run.s), 190, 160, top, 4) : dashView(wide);
  if (game === "steal") { if (!g.to || g.ph !== "done") return g.to ? leadView(wide) : infield(wide); const q = base(g.pick ? g.to - 1 : g.to); return about(q[0], q[1] - 8, 170, 140, top, 5); }
  if (game === "mitt") return look(HX - 56, g.ph === "fly" ? my - mix1(34, 0, ease(g.t / g.T)) : my - 34, HX + 56, HY + 34, top, g.ph === "fly" ? 7 : 4);
  if (!g.me) return about(HX, HY - 100, 340, 300, top, 6);
  const m = g.me, [tx, ty] = g.to; if (g.ph === "coming") return about(m.x, m.y + 14, 330, 300, 0, 5);
  if (g.ph === "done") return about(m.x, m.y - 14, 150, 130, 0, 5);
  const left = g.D - g.t, u = ease(1 - left / Math.min(1.6, g.D * .7)), w = mix1(320, g.dive || g.cue ? 135 : 185, u);   // wide to read the ball, close for the catch
  return about((m.x + tx) / 2, (m.y + ty) / 2 - 16, Math.max(w, Math.abs(m.x - tx) + 90), Math.max(w * .86, Math.abs(m.y - ty) + 110), 0, g.dive ? 8 : 5);
}
const infield = (wide) => look(K.bases[2][0] - 30, K.bases[1][1] - 46, K.bases[0][0] + 30, HY + 24, wide ? 62 : 150, 4);
function steady(wide) {   // "Calm" and reduced motion: one look per game, no moves in or out
  const top = wide ? 62 : 108, my = K.mound[1], F = g.fly; if (g.ph === "break") return infield(wide);
  if (game === "hit") return F && (g.ph === "fly" || g.ph === "done") ? about(F.x, F.y - 20, 330, 280, 0) : look(HX - 90, my - 60, HX + 90, HY + 20, top);
  if (game === "pitch") return look(HX - 72, my - 40, HX + 72, HY + 30, top);
  if (game === "throw") return look(K.bases[2][0] - 26, K.bases[1][1] - 52, K.bases[0][0] + 26, HY + 24, wide ? 56 : 170);
  if (game === "run") return g.run ? dashView(wide, true) : infield(wide);
  if (game === "steal") return g.to ? leadView(wide) : infield(wide);
  if (game === "mitt") return look(HX - 56, my - 34, HX + 56, HY + 34, top);
  if (!g.me) return about(HX, HY - 100, 340, 300, top);
  const m = g.me, [tx, ty] = g.ph === "coming" ? [m.x, m.y] : g.to; return about((g.from[0] + tx) / 2, (g.from[1] + ty) / 2 - 10, 340, 300, 0);
}
function draw(dt) {
  if (!W || !H || !K) return;
  const wide = W >= H, calm = still.matches, tick = calm ? 0 : clock, L = LEVELS[lvl], hit = scr === "hit", to = hit && !calm ? shot(wide) : hit ? steady(wide) : front(wide);
  to.z = Math.max(to.z, W / K.w, H / K.h); to.x = cl(to.x, to.ox / to.z, K.w - (W - to.ox) / to.z); to.y = cl(to.y, to.oy / to.z, K.h - (H - to.oy) / to.z);
  if (!cam || calm) cam = to; else { const k = 1 - Math.exp(-dt * (to.k || 6)); delete to.k; for (const q in to) cam[q] += (to[q] - cam[q]) * k; }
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
  c.imageSmoothingEnabled = false; if (hit) drawPits();
  paintGame(hit, L, tick, calm); if (hit) { drawDog(); drawPops(); }
}
function paintGame(hit, L, tick, calm) {
  if (hit && game === "catch") return drawFly(tick);
  if (hit && game === "throw") return g.runs ? drawThrow(tick) : undefined;
  if (hit && game === "run") return g.run ? drawDash(tick) : undefined;
  if (hit && game === "steal") return g.to ? drawSteal(tick) : undefined;
  if (hit && game === "mitt") return g.end != null ? drawMitt(tick) : undefined;
  if (hit && game === "pitch") return g.to == null ? undefined : drawPitch(tick);
  if (g.ph === "break") return;
  if (M && hit) drawMen([...drawFielders(tick), ...drawRunners()]);
  if (hit && (L.T || M)) sprite(foeKit(0), "pitch", g.ph === "wind" ? g.t / 1.05 * 50 : Math.min(91, 50 + (g.ph === "pitch" ? g.t * 60 : 41)), ...K.mound);
  if (hit && !L.T) { const [X, Y] = P(HX + 2, HY), z = cam.z; c.fillStyle = "#12294d"; c.fillRect(X - z * .9, Y - z * 13, z * 1.8, z * 13); c.fillRect(X - z * 4, Y - z, z * 8, z * 1.6); }
  // the ring that says when (T-Ball and Rookie)
  if (hit && (set.ring === "on" || (set.ring === "level" && lvl < 2)) && g.sw < 0 && (g.ph === "pitch" || g.ph === "tee")) {
    const [X, Y] = P(HX + 2, HY - 12), tee = g.ph === "tee", r = 4.7 * cam.z, u = tee ? (calm ? 0 : .15 + .15 * Math.sin(clock * 5)) : cl(1 - (g.t + LAG) / g.T, 0, 1), now = tee || Math.abs(g.t + LAG - g.T) < L.win;
    c.lineWidth = 1.2 * cam.z; c.strokeStyle = now ? "#ffc629" : "#fff"; c.beginPath(); c.arc(X, Y, r * (1 + u * 4.4), 0, 7); c.stroke();
    if (!tee) { c.globalAlpha = .7; c.beginPath(); c.arc(X, Y, r, 0, 7); c.stroke(); c.globalAlpha = 1; }
  }
  const sw = g.sw >= 0, S = man.L ? "L" : "", idle = ART.at["idle" + S].n;
  if (sw && !calm) batTrail(swingAt(g.sw));
  if (game !== "hit" && !hit) return sprite(kit(man), "stand", (tick * 8) % 17, HX, HY + 2);
  if (!(M && g.moves && g.t > .1 && g.moves.some((m) => m.from < 1 && m.to))) sprite(kit(man), sw ? "swing" + S : "idle" + S, sw ? swingAt(g.sw) : (tick * 14) % idle, HX + (man.L ? 11 : -12), HY + 5);
  if (!hit) return;
  slash = slash.filter((p) => clock - p[2] < .3);
  if (slash.length > 1) { const v = cv.getBoundingClientRect(); c.lineCap = "round"; for (let i = 1; i < slash.length; i++) { const a = slash[i - 1], b = slash[i], k = 1 - (clock - b[2]) / .3; c.globalAlpha = k; c.strokeStyle = "#ffc629"; c.lineWidth = (4 + 12 * k) * U; c.beginPath(); c.moveTo((a[0] - v.left) * U, (a[1] - v.top) * U); c.lineTo((b[0] - v.left) * U, (b[1] - v.top) * U); c.stroke(); } c.globalAlpha = 1; }
  if (g.jolt > 0 && g.ph === "fly") {   // the flash where bat meets ball
    const [X, Y] = P(HX + 2, HY - 12), q = (g.stop > 0 ? 1 : g.jolt * g.jolt * .8) * cam.z; c.fillStyle = "#fff"; c.strokeStyle = "#ffc629"; c.lineWidth = q * .9; c.beginPath();
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, d = (i % 2 ? 4 : g.fly.hr ? 11 : 8) * q; c[i ? "lineTo" : "moveTo"](X + Math.cos(a) * d, Y + Math.sin(a) * d); } c.closePath(); c.fill(); c.stroke();
  }
  if (g.ph === "tee") ball(HX + 2, HY, 14.5, 1);
  if (g.ph === "pitch") { const u = Math.min(1.12, g.t / g.T); const [mx, my] = K.mound; ball(mx + (HX + 1 - mx) * u, my - 10 + (HY + 8 - my) * u, 20 - 9 * u, 1); }
  if (g.ph === "fly") { const F = g.fly, at = (u) => [HX + (F.x - HX) * u, HY + (F.y - HY) * u, 11 * (1 - u) + F.h * 4 * u * (1 - u)], u = Math.min(1, g.t / F.D); tail(at, u, g.hot); ball(...at(u), 1.5); }
  if (g.ph === "done" && g.fly) {
    const F = g.fly; if (F.out) { if (F.gr && g.t > .2 && g.t < .75) { const q = mix([F.x, F.y], base(1), (g.t - .2) / .55); ball(...q, 14, 1.3); } } else if (!F.hr) { if (!dog || !dog.has || dog.do === "run") ball(F.x, F.y + 1, 0, 1.3); }
    else if (K.snd === "splash") { const [X, Y] = P(F.x, F.y); c.strokeStyle = "#fff"; c.lineWidth = 3 * U; for (const o of [0, .25]) { const t = g.t - o; if (t > 0 && t < 1.2) { c.globalAlpha = 1 - t / 1.2; c.beginPath(); c.ellipse(X, Y, (10 + t * 45) * U, (5 + t * 22) * U, 0, 0, 7); c.stroke(); } } c.globalAlpha = 1; }
  }
}
let test = null;   // tools/hit-test.mjs, on localhost only: runs the clock faster and plays along
function loop(ms) { const dt = Math.min(.05, (ms - (last || ms)) / 1000); last = ms; if (test) for (let i = 0; i < test.fast; i++) { step(dt); if (test.each) test.each(); } else step(dt); draw(dt); requestAnimationFrame(loop); }

// ── the screens ──
// "How was that?" after the first rounds of a new game or level, until they say Just right (3 rounds at most)
const pace = (k) => (k === "pitch" ? ["harder", "easier"] : ["faster", "slower"]);
function ask() {
  const k = modeKey(), a = asks[k] || []; if (!par.ask || a.length >= 3 || a[a.length - 1] === 0) return;
  $("ask").hidden = false; $("game").dataset.ask = "1";
  $("askb").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return; const v = +b.dataset.v, was = tune(); asks[k] = [...a, v]; mem.set("asks", asks);
    tunes[k] = cl(was + v, -3, 3); mem.set("tune", tunes); $("ask").hidden = true; delete $("game").dataset.ask;
    const tee = !lvl && game !== "catch", [more, less] = pace(game), up = lvl < 3 && par.lvls[lvl + 1] ? LEVELS[lvl + 1].name : "", down = lvl && par.lvls[lvl - 1] ? LEVELS[lvl - 1].name : "";
    $("lvt").textContent = !v ? "Great! We'll keep it like this." : v > 0 ? ((tee || was > 1) && up ? `Too easy? Try ${up}!` : `OK! A little ${more} next time.`) : was < -1 && down ? `Try ${down} for a while.` : tee ? "OK! Take your time." : `OK! A little ${less} next time.`;
    $("play").focus({ preventScroll: true });
  };
}
function start(title, note) {
  $("ask").hidden = true; delete $("game").dataset.ask;
  if (!par.games[game]) { game = Object.keys(GAMES).find((k) => par.games[k]); }   // a grown-up turned this one off
  if (!par.lvls[lvl]) lvl = par.lvls.indexOf(true);
  $("modes").replaceChildren(...Object.keys(GAMES).filter((k) => par.games[k]).map((k) => { const b = document.createElement("button"); b.type = "button"; b.textContent = GAMES[k].name; b.setAttribute("aria-pressed", k === game); b.onclick = () => { game = k; mem.set("game", k); cam = null; start(); [...$("modes").children].find((x) => x.textContent === GAMES[k].name).focus(); }; return b; }));
  $("modes").hidden = $("modes").children.length < 2;
  show("start"); $("title").textContent = title || GAMES[game].title; $("title").classList.toggle("same", !title && !$("modes").hidden); $("play").textContent = title ? GAMES[game].again : "Play ball!";
  const b = bests[bestKey()], nap = tp(man) <= 0, any = awake().length;
  if (nap) { if (!title) $("title").classList.remove("same"); if (!title) $("title").textContent = any ? "Nap time!" : "All tired out!"; $("play").textContent = any ? "Next guy up!" : "Good night!"; note = (title && note ? note + " " : "") + (any ? (man.me ? "You're out of TP." : "He's out of TP.") : "Great job today! " + WAKE[par.fill]); }
  $("play").disabled = nap && !any; $("tps").replaceChildren(...(rounds() ? [bar(man)] : [])); $("game").classList.toggle("nap", nap);
  $("who").textContent = man.n || "Me"; $("whobest").textContent = note || (b ? "Best: " + plural(b) : club.t && !man.me ? club.n : "");
  $("lv").replaceChildren(...LEVELS.map((L, i) => { const x = document.createElement("button"), s = document.createElement("small"); x.type = "button"; x.append(L.name, s); s.textContent = L.age; x.setAttribute("aria-pressed", i === lvl); x.onclick = () => { lvl = i; mem.set("lvl", i); start(); $("lv").children[i].focus(); }; x.hidden = !par.lvls[i]; return x; }));
  $("lv").style.gridTemplateColumns = `repeat(${par.lvls.filter(Boolean).length},1fr)`;
  $("lvt").textContent = { hit: LEVELS, catch: FLIES, pitch: PITCHES, throw: GROUNDERS, run: DASHES, steal: STEALS, mitt: MITTS, inning: LEVELS.map((_, i) => ({ text: ["Five kids bat, then you switch. Every swing is a hit.", "Slow pitches, and you make the plays. Five runs and you switch.", "Strikeouts, walks and double plays.", "The real thing."][i] })) }[game][lvl].text;
  setup();
}
function face(p, m) { p.width = p.height = 48; if (!ART) return; const [a, x, y] = cell("idle" + (m.L ? "L" : ""), 0), k = p.getContext("2d"); k.imageSmoothingEnabled = false; k.drawImage(kit(m), x, y, a.w, a.h, Math.round(24 - a.w / 2), 46 - a.ay, a.w, a.h); }
const topOf = (m) => { const top = Math.max(0, ...LEVELS.map((_, i) => bests[bestKey(m, i)] || 0)); return tp(m) <= 0 ? "Napping" : top ? "Best: " + plural(top) : "New!"; };
const saveMe = () => { mem.set("me", me); guys(); };
function guys() {
  $("gh").textContent = club.n || "Who's up?";
  const ghost = me || { id: "me", me: 1, n: "", hat: 249, uni: 56, L: 0, skin: 1 };
  { const p = document.createElement("canvas"), t = document.createElement("span"), b = document.createElement("b"), s = document.createElement("small"); face(p, ghost); b.textContent = me && me.n ? me.n : "That's me!"; s.textContent = me ? topOf(me) : "Make your own player"; t.append(b, ...(me && rounds() ? [bar(me)] : []), s); $("mebtn").replaceChildren(p, t); $("mebtn").setAttribute("aria-pressed", !!me && man === me); }
  $("mebtn").onclick = () => { const first = !me; if (first) me = ghost; man = me; mem.set("man", "me"); saveMe(); if (first) $("mename").focus(); };
  $("mebox").hidden = !(me && man === me); $(man.me ? "meskin" : "manskin").append($("look").parentNode);
  if (me) {
    if (document.activeElement !== $("mename")) $("mename").value = me.n;
    const dots = (id, L, k, shade) => $(id).replaceChildren(...L.map(([v, t], i) => { const b = document.createElement("button"); b.type = "button"; b.style.background = `rgb(${shade(v)})`; b.setAttribute("aria-label", t); b.setAttribute("aria-pressed", me[k] === v); b.onclick = () => { me[k] = v; saveMe(); $(id).children[i].focus(); }; return b; }));
    dots("mehat", HATS, "hat", (v) => rgb((v & 15) / 15, (v >> 4) / 15, .8)); dots("meuni", SHIRTS, "uni", (v) => rgb((v & 7) / 7, (v >> 6) / 3, .3 + (v >> 3 & 7) / 7 * .65));
    choose("mebat", [[1, "Left"], [0, "Right"]], me.L, (v) => { me.L = v; saveMe(); });
  }
  $("grid").replaceChildren(...club.men.map((m) => {
    const b = document.createElement("button"), p = document.createElement("canvas"), s = document.createElement("small");
    b.type = "button"; b.setAttribute("aria-pressed", m === man); s.textContent = topOf(m); face(p, m);
    b.append(p, m.n, ...(rounds() ? [bar(m)] : []), s); b.onclick = () => { man = m; mem.set("man", m.id); guys(); $("grid").children[club.men.indexOf(m)].focus(); }; return b;
  }));
  $("find").hidden = !par.team;
  $("lookn").textContent = man.me ? "My look" : man.n + "'s look";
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
// a row of choices, one of them on
function choose(id, L, on, go) { $(id).replaceChildren(...L.map(([v, t]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", v === on); b.onclick = () => { go(v); const n = [...$(id).children].find((x) => x.textContent === t); if (n) n.focus(); }; return b; })); }
function settings() {
  const row = (id, L, k) => choose(id, L, set[k], (v) => { set[k] = v; mem.set("set", set); $("game").dataset.side = set.side; settings(); });
  choose("sound", [[true, "On"], [false, "Off"]], sound, (v) => { sound = v; mem.set("sound", v); snd(); hush(.05); murmur(); settings(); if (v) noise("crack"); });
  row("sswing", [["tap", "Tap"], ["swipe", "Swipe"]], "swing"); $("sswingt").textContent = set.swing === "swipe" ? "Swipe through the ball as it gets there. The way you swipe is the way it goes, and a fast rip makes homers easier. A quick tap still swings." : "Tap when the ball gets there.";
  row("sball", [[1, "Regular"], [1.5, "Big"], [2.1, "Huge"]], "ball"); row("sring", [["level", "Easy levels"], ["on", "Always"], ["off", "Never"]], "ring");
  row("scalm", [[false, "Full show"], [true, "Calm"]], "calm"); row("sbuzz", [[true, "On"], [false, "Off"]], "buzz"); row("sside", [["left", "Left"], ["right", "Right"]], "side");
  const t = tune(); choose("sspeed", [[-1, pace(game)[1]], [0, "regular"], [1, pace(game)[0]]].map(([v, t]) => [v, t[0].toUpperCase() + t.slice(1)]), Math.sign(t), (v) => { tunes[modeKey()] = v ? cl(t + v, -3, 3) : 0; mem.set("tune", tunes); settings(); });
  $("sspeedt").textContent = `${GAMES[game].name}, ${LEVELS[lvl].name}: ${t ? Math.abs(Math.round((Math.pow(1.12, t) - 1) * 100)) + "% " + pace(game)[t > 0 ? 0 : 1] + " than usual" : "regular"}.`;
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
  const save = () => { mem.set("par", par); grown(true); }, opts = (id, L, on, go) => choose(id, L, on, (v) => { go(v); save(); });
  opts("gspeed", SPEED.map((x, i) => [i, x[0]]), par.speed, (v) => { par.speed = v; });
  opts("gfill", FILL, par.fill, (v) => { par.fill = v; });
  const n = crew().length, R = rounds();
  $("gsay").textContent = R ? `Each guy gets ${R * SWINGS} turns. With ${n} guys, that's about ${Math.round(n * R * .75)} minutes of play.` : "Turns don't use any TP. They can play as long as they like.";
  // switches: at least one game and one level stay on
  const flip = (id, L, get, put) => $(id).replaceChildren(...L.map(([k, t]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", !!get(k)); b.disabled = !!get(k) && L.filter(([q]) => get(q)).length < 2; b.onclick = () => { put(k, !get(k)); save(); }; return b; }));
  flip("ggames", Object.entries(GAMES).map(([k, x]) => [k, x.name]), (k) => par.games[k], (k, v) => { par.games = { ...par.games, [k]: v }; });
  flip("glvls", LEVELS.map((x, i) => [i, x.name + " " + x.age]), (i) => par.lvls[i], (i, v) => { par.lvls = par.lvls.map((x, q) => (q === i ? v : x)); });
  opts("gteam", [[true, "Can switch teams"], [false, "Stay on this team"]], par.team, (v) => { par.team = v; });
  opts("gasks", [[true, "Ask"], [false, "Don't ask"]], par.ask, (v) => { par.ask = v; });
  const T = log.d === day(Date.now()) ? log : { n: {}, s: 0 }, tot = Object.values(T.n).reduce((a, b) => a + b, 0);
  $("gtoday").textContent = tot ? `Today: ${tot} round${tot === 1 ? "" : "s"}, about ${Math.max(1, Math.round(T.s / 60))} minute${T.s < 90 ? "" : "s"}.` : "Nobody has played yet today.";
  const W = { 1: "too easy", 0: "just right", "-1": "too hard" }, said = Object.entries(asks).filter(([, a]) => a.length);
  $("gsaid").replaceChildren(...said.map(([k, a]) => { const p = document.createElement("p"), t = tunes[k] || 0; p.textContent = `${GAMES[k.slice(0, -1)].name}, ${LEVELS[k.slice(-1)].name}: ${a.map((v) => W[v]).join(", ")}.${t ? ` Now ${Math.abs(Math.round((Math.pow(1.12, t) - 1) * 100))}% ${pace(k.slice(0, -1))[t > 0 ? 0 : 1]}.` : ""}`; return p; }));
  $("gredo").hidden = !said.length;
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
// Tap (and the T-Ball button): the swing goes on touch. Swipe: it goes once the finger has really moved; the way it moved aims the ball, and a quick flick is a rip.
let drag = null, slash = [];   // slash = the gold streak a swipe leaves
const down = (e) => {
  e.preventDefault(); if (scr === "hit" && game === "pitch") { if (g.ph === "aim" && cam) { g.ph = "hold"; g.pts = [spotOf(e)]; g.held = 0; drag = { pitch: g, id: e.pointerId, t: performance.now() }; } return; }
  if (scr === "hit" && game === "throw") { if (cam) tapBase(e); return; }
  if (scr === "hit" && game === "run") { press = true; return; }
  if (scr === "hit" && game === "steal") return jump();
  if (scr === "hit" && game === "mitt") { drag = { mitt: 1, id: e.pointerId }; return slideMitt(e); }
  if (game === "catch") { if (canDive()) return dive(); drag = { run: 1, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now() }; runTo(e); return; } if (set.swing === "swipe" && (lvl || e.currentTarget === cv)) { drag = { bat: 1, x: e.clientX, y: e.clientY, t: performance.now() }; slash = [[e.clientX, e.clientY, clock]]; } else swing();
};
$("swing").addEventListener("pointerdown", down); cv.addEventListener("pointerdown", down);
addEventListener("pointermove", (e) => {
  if (scr === "hit" && game === "mitt" && (e.pointerType === "mouse" || (drag && drag.mitt && e.pointerId === drag.id))) return slideMitt(e);
  if (!drag || drag.mitt) return;
  if (drag.after) { slash.push([e.clientX, e.clientY, clock]); return; }
  if (drag.pitch) { if (drag.pitch === g && e.pointerId === drag.id) { if (g.pts.length === 1 && Math.hypot(...spotOf(e).map((v, i) => v - g.pts[0][i])) < 2) drag.t = performance.now(); else g.pts.push(spotOf(e)); } return; }
  if (drag.bat) slash.push([e.clientX, e.clientY, clock]);
  if (drag.run) { const n = performance.now(), v = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); if (v > 26 && n - drag.t < 90) dive(); if (n - drag.t > 60) Object.assign(drag, { x: e.clientX, y: e.clientY, t: n }); return runTo(e); }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y, d = Math.hypot(dx, dy), ms = performance.now() - drag.t; if (d < 26) { if (ms > 250) drag = { bat: 1, held: 1, x: e.clientX, y: e.clientY, t: performance.now() }; return; }
  drag = { after: 1 }; swing({ a: cl(dx / d, -1, 1), fast: d / Math.max(1, ms) > 1 });
});
for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (e) => {
  press = false; const d = drag; if (d && d.pitch && e.pointerId !== d.id) return; drag = null;
  if (d && d.bat && !d.held && n === "pointerup" && performance.now() - d.t < 250) swing();   // a quick tap swings too
  if (d && d.pitch === g && g.ph === "hold") { if (n === "pointerup") throwPitch(g.pts, performance.now() - d.t); else { g.ph = "aim"; g.pts = []; } }
});
addEventListener("keydown", (e) => { const b = { ArrowRight: 1, ArrowUp: 2, ArrowLeft: 3, ArrowDown: 4 }[e.key]; if (scr === "hit" && game === "throw" && b) { e.preventDefault(); if (!e.repeat) pickBase(b); } });   // Throw by keyboard: the arrows are the bases
addEventListener("keydown", (e) => {   // Pitch by keyboard: left and right aim, space throws it straight, C throws a curve
  if (scr !== "hit" || game !== "pitch" || g.ph !== "aim" || (e.target.closest && e.target.closest("button,a,input,dialog"))) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") { g.aimed = true; g.aim = cl(g.aim + (e.key === "ArrowLeft" ? -2 : 2), -20, 20); e.preventDefault(); }
  else if (!e.repeat && (e.key === " " || e.key === "Enter" || /^c$/i.test(e.key))) { e.preventDefault(); const [x, y] = hand(), b = /^c$/i.test(e.key) ? 13 : 0; throwPitch(Array.from({ length: 13 }, (_, i) => [x + (HX + g.aim - x) * i / 12 + b * Math.sin(i / 12 * Math.PI), y + (HY - y) * i / 12]), 420); }
});
addEventListener("keydown", (e) => { if (scr === "hit" && (game === "catch" || game === "mitt") && /^Arrow/.test(e.key) && g.keys) { g.keys[e.key] = 1; e.preventDefault(); } });
addEventListener("keyup", (e) => { if (g.keys) delete g.keys[e.key]; if (e.key === " " || e.key === "Enter") press = false; });
addEventListener("blur", () => { press = false; });
addEventListener("keydown", (e) => { if (scr !== "hit" || e.repeat || (e.key !== " " && e.key !== "Enter")) return; const t = e.target; if (t.closest && t.closest("button,a,input,dialog") && t !== $("swing")) return; e.preventDefault(); if (game === "run") press = true; else if (game === "steal") jump(); else swing(); });
$("stop").onclick = () => { if (M) { saveM(); jotM(); return leaveM(); } say(); g = { ph: "idle", t: 0, sw: -1, fx: [] }; start(); $("play").focus({ preventScroll: true }); };
$("mtable").onclick = standings;
$("tdone").onclick = () => $("tdlg").close();
$("tnew").onclick = () => { const b = $("tnew"); if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Sure? This clears the season. Tap again"; return; } const K = kept(); if (K && K.season) mem.set("match", null); mem.set("season", null); $("tdlg").close(); start(); };
$("tdlg").addEventListener("close", () => { delete $("tnew").dataset.sure; $("tnew").textContent = "Start a new season"; });
$("mnew").onclick = () => { mem.set("match", null); start(); $("play").focus({ preventScroll: true }); };
$("mother").onclick = () => { foe = null; foeAt++; $("mfoe").textContent = "Finding a team to play…"; newFoe(); };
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
$("mename").addEventListener("input", () => { if (!me) return; me.n = $("mename").value.replace(/\s+/g, " ").trim(); mem.set("me", me); $("mebtn").querySelector("b").textContent = me.n || "That's me!"; });
$("mename").addEventListener("keydown", (e) => { if (e.key === "Enter") $("guys").close(); });
$("done").onclick = () => $("guys").close();
$("guys").addEventListener("close", () => { cam = null; start(); });
$("find").onsubmit = find;
$("gear").onclick = () => { settings(); $("sdlg").showModal(); };
$("sdone").onclick = () => $("sdlg").close();
$("sdlg").addEventListener("close", () => { if (scr === "start") start(); });
$("gredo").onclick = () => { asks = {}; tunes = {}; mem.set("asks", asks); mem.set("tune", tunes); grown(true); };
$("gnew").onclick = () => { par.pin = ""; pin = ""; pinMsg = ""; grown(false); };
$("snd").onclick = () => { sound = !sound; mem.set("sound", sound); snd(); hush(.05); murmur(); };
$("big").onclick = () => { const on = !wantFull; big(on); try { if (on) { const r = document.documentElement.requestFullscreen; r && r.call(document.documentElement).catch(() => {}); } else if (document.fullscreenElement) document.exitFullscreen(); } catch (_) {} };
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) big(false); });
$("forget").onclick = () => { try { Object.keys(localStorage).filter((k) => k.startsWith("hit-")).forEach((k) => localStorage.removeItem(k)); } catch (_) {} for (const o of [looks, bests]) for (const k in o) delete o[k]; par = { ...PAR0 }; Object.assign(set, SET0); tunes = {}; asks = {}; log = { d: "", n: {}, s: 0 }; game = "hit"; foe = null; foeAt = 0; $("game").dataset.side = set.side; tank = { at: 0, v: [] }; me = null; club = HOUSE; man = HOUSE.men[0]; lvl = 1; sound = true; usePark(); snd(); $("gdlg").close(); };
const fit = () => { if (!$("game").classList.contains("big")) document.documentElement.style.setProperty("--bar", Math.round($("game").getBoundingClientRect().top + scrollY) + "px"); size(); };
addEventListener("resize", fit); new ResizeObserver(fit).observe(document.body); if ("ResizeObserver" in window) new ResizeObserver(size).observe($("view"));

async function boot() {
  $("game").dataset.side = set.side; snd(); fit(); requestAnimationFrame(loop);
  const q = new URLSearchParams(location.search), t = Number(q.get("club")) || 0, kept = mem.get("club", null), id = mem.get("man", "");
  const art = (async () => {
    const [a, p, b] = await Promise.all([J("men.json?v=5"), J("parks.json?v=3"), fetch("men.bin?v=5").then((r) => { if (!r.ok) throw new Error("men.bin " + r.status); return r.blob(); })]);
    PARKS = p.parks; if (q.get("game") in GAMES) game = q.get("game"); usePark(q.get("park") || mem.get("park", ""));
    SHEET = new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); ART = a;
  })();
  // the kept team is up right away; its men are looked up again after three days
  const mine = kept && kept.men && kept.men.length && (!t || t === kept.t) ? kept : null;
  if (mine) useClub(mine, id); else man = (id === "me" && me) || HOUSE.men.find((m) => m.id === id) || man;
  const get = t || (mine && mine.t), team = get && !(mine && Date.now() - mine.at < 2592e5) ? loadClub(get).then((x) => { if (scr === "load") useClub(x, id); else mem.set("club", x); }).catch(() => {}) : null;
  try { await art; } catch (e) { console.error(e); say("Rain delay", "The game didn't load. Reload the page, or try a newer browser."); return; }
  await Promise.race([team, new Promise((r) => setTimeout(r, 4000))]);
  if (scr === "load") start();
}
if (location.hostname === "localhost") test = globalThis.hitTest = { fast: 1, each: null, LAG, get now() { return { M, g, game, scr, K }; }, tank: (v) => { tank = { at: Date.now(), v: Array(61).fill(v) }; saveTank(); }, swing: () => swing(), jump, meet: (off, pow) => { man.r = "5" + pow + "55"; g = { ph: "pitch", t: 0, sw: 0, fx: [], off, T: LEVELS[lvl].T }; contact(); const F = g.fly; pops = []; return g.missed ? "miss" : F.foul ? "foul" : F.hr ? "hr" : F.out ? (F.k || (F.gr ? "ground" : "fly")) + " out" : String(F.bases); }, hold: (v) => { press = v; }, pitch: (off) => throwPitch([hand(), [HX + g.to + off, HY + 6]], 450) };
boot();
