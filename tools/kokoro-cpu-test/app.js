// Kokoro CPU test: the page. Standalone; nothing here is used by the Club Kit.
import { CAST, UMPIRE, UMPIRE_VOICES, VOICES, RADIO } from "./phrases.js";
import { wav, zip, download } from "./wav.js";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtMs = (ms) => (ms >= 10000 ? (ms / 1000).toFixed(1) + " s" : Math.round(ms) + " ms");
const log = (s) => { const el = $("log"); el.textContent += `[${new Date().toLocaleTimeString()}] ${s}\n`; el.scrollTop = el.scrollHeight; console.log("[kokoro-test]", s); };
const pct = (a, p) => { if (!a.length) return NaN; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.max(0, Math.ceil((p / 100) * s.length) - 1))]; };
const med = (a) => pct(a, 50);

// ---------------- the engine (one worker per configuration) ----------------
class Engine {
  constructor(cfg) { this.cfg = cfg; this.w = null; this.info = null; this.seq = 0; this.wait = new Map(); this.chain = Promise.resolve(); }
  start(onProgress) {
    const q = new URLSearchParams({ threads: this.cfg.threads, dtype: this.cfg.dtype, device: this.cfg.device, ort: this.cfg.ort });
    this.w = new Worker("bench-worker.js?" + q, { type: "module" });
    return new Promise((res, rej) => {
      this.w.onerror = (e) => rej(new Error(e.message || "worker failed to start"));
      this.w.onmessage = (e) => {
        const m = e.data || {};
        if (m.t === "caps") this.caps = m.caps;
        else if (m.t === "progress") onProgress && onProgress(m);
        else if (m.t === "ready") { this.info = m; res(m); }
        else if (m.t === "audio") { const p = this.wait.get(m.id); this.wait.delete(m.id); p && p.res(m); }
        else if (m.t === "error") { const p = m.id && this.wait.get(m.id); if (p) { this.wait.delete(m.id); p.rej(new Error(m.error)); } else rej(new Error(m.error)); }
      };
      this.w.postMessage({ t: "init" });
    });
  }
  say(text, voice, speed) {   // one at a time, like the radio
    const run = () => new Promise((res, rej) => { const id = ++this.seq; this.wait.set(id, { res, rej }); this.w.postMessage({ t: "say", id, text, voice, speed }); });
    const p = this.chain.then(run, run); this.chain = p.catch(() => {}); return p;
  }
  stop() { if (this.w) this.w.terminate(); this.w = null; for (const p of this.wait.values()) p.rej(new Error("stopped")); this.wait.clear(); }
}

let eng = null;
const cfgNow = () => ({ device: $("device").value, dtype: $("dtype").value, threads: +$("threads").value, ort: $("ort").value });
const cfgLabel = (c, info) => c.device === "webgpu" ? `GPU · ${c.dtype}` : `CPU · ${c.dtype} · ${c.threads ? c.threads : "auto"}${info && (!c.threads || info.effective !== c.threads) ? ` (${info.effective} used)` : ""} thr${c.ort === "plain" ? " · plain" : ""}`;

async function loadEngine(cfg = cfgNow()) {
  if (eng) eng.stop();
  eng = new Engine(cfg); paintStatus();
  $("engState").textContent = "loading…"; $("prog").style.width = "0";
  log(`loading: ${JSON.stringify(cfg)}`);
  try {
    const info = await eng.start((p) => { if (p.total) $("prog").style.width = Math.round((100 * p.loaded) / p.total) + "%"; });
    $("prog").style.width = "100%";
    $("engState").innerHTML = `<span class="ok">ready</span> · ${esc(cfgLabel(cfg, info))}`;
    log(`ready: load ${info.loadMs} ms, first line ${info.warmMs} ms, threads requested ${info.requested}, effective ${info.effective}, thread workers started ${info.pthreads}`);
  } catch (e) {
    $("engState").innerHTML = `<span class="bad">failed</span>`; log("failed: " + e.message); eng = null;
  }
  paintStatus();
  return eng;
}

// ---------------- status ----------------
const caps0 = {
  isolated: !!self.crossOriginIsolated, sab: typeof SharedArrayBuffer !== "undefined", cores: navigator.hardwareConcurrency || 0,
  webgpu: !!navigator.gpu, ua: navigator.userAgent,
};
function yes(v, good = true) { return v ? `<span class="${good ? "ok" : "warn"}">yes</span>` : `<span class="${good ? "bad" : "mute"}">no</span>`; }
function paintStatus() {
  const c = (eng && eng.caps) || {}, i = (eng && eng.info) || {};
  const rows = [
    ["Browser", esc(/Firefox\/[\d.]+|Edg\/[\d.]+|Chrome\/[\d.]+/.exec(caps0.ua)?.[0] || caps0.ua.slice(0, 60))],
    ["Cross-origin isolated", yes(caps0.isolated)],
    ["SharedArrayBuffer", yes(caps0.sab)],
    ["WASM threads (shared memory)", c.threadsWasm == null ? "—" : yes(c.threadsWasm)],
    ["WASM SIMD", c.simd == null ? "—" : yes(c.simd)],
    ["Relaxed SIMD", c.relaxed == null ? "—" : yes(c.relaxed, false)],
    ["Logical processors", caps0.cores || "unknown"],
    ["WebGPU", yes(caps0.webgpu, false)],
    ["Threads requested", i.requested ?? "—"],
    ["Threads in use (ONNX Runtime)", i.effective ?? "—"],
    ["Thread workers started", i.pthreads == null ? "—" : `${i.pthreads}${i.device === "wasm" && i.effective > 1 ? (i.pthreads >= i.effective - 1 ? ' <span class="ok">(real threads)</span>' : ' <span class="bad">(fewer than asked)</span>') : ""}`],
    ["Runtime", i.ortVersion ? `ONNX Runtime Web ${esc(i.ortVersion)} · ${esc(i.ort === "plain" ? "plain build" : "Club Kit build")}` : "—"],
    ["Model load", i.loadMs != null ? fmtMs(i.loadMs) : "—"],
    ["First line (warm-up)", i.warmMs != null ? fmtMs(i.warmMs) : "—"],
  ];
  $("status").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
}
$("coresNote").textContent = `this computer reports ${caps0.cores || "?"} logical processors; Automatic uses min(4, half of them)`;

$("mem").onclick = async () => {
  const out = [];
  if (performance.memory) out.push(`page JS heap ${(performance.memory.usedJSHeapSize / 1e6).toFixed(0)} MB`);
  if (performance.measureUserAgentSpecificMemory && self.crossOriginIsolated) {
    $("memOut").textContent = "measuring (can take up to 20 s)…";
    try { const r = await performance.measureUserAgentSpecificMemory(); out.push(`page + workers ${(r.bytes / 1e6).toFixed(0)} MB`); } catch (e) { out.push("full measurement failed: " + e.message); }
  } else out.push("full measurement isn't offered by this browser (Chrome/Edge only)");
  $("memOut").textContent = out.join(" · ");
  log("memory: " + out.join(" · "));
};

// ---------------- making lines ----------------
const clips = [];
function addClip(c) {
  clips.push(c); c.n = clips.length;
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${c.n}</td><td>${esc(c.text)}</td><td>${esc(c.voice)} · ${c.speed}</td><td class="small">${esc(c.engine)}</td><td>${fmtMs(c.ms)}</td><td>${fmtMs(c.modelMs)}</td><td>${c.dur.toFixed(2)} s</td><td>${c.rtf.toFixed(2)}</td><td><button data-play>▶</button> <button data-dl>WAV</button></td>`;
  tr.querySelector("[data-play]").onclick = () => play(c);
  tr.querySelector("[data-dl]").onclick = () => download(new Blob([wav(c.pcm, c.sr)], { type: "audio/wav" }), c.file);
  $("clips").tBodies[0].prepend(tr); $("allZip").disabled = false;
}
let ac = null, src = null;
function play(c) {
  ac = ac || new AudioContext();
  if (src) try { src.stop(); } catch (_) {}
  const b = ac.createBuffer(1, c.pcm.length, c.sr); b.getChannelData(0).set(c.pcm);
  src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start();
}
const slug = (s) => s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
async function make(text, voice, speed, { show = true, autoplay = false } = {}) {
  if (!eng || !eng.info) await loadEngine();
  if (!eng) throw new Error("engine not ready");
  const m = await eng.say(text, voice, speed);
  const pcm = new Float32Array(m.pcm), dur = pcm.length / m.sr;
  const c = { text, voice, speed, pcm, sr: m.sr, ms: m.ms, modelMs: m.modelMs, dur, rtf: m.ms / 1000 / dur, engine: cfgLabel(eng.cfg, eng.info), file: `${slug(text)}_${voice}_${String(speed).replace(".", "p")}.wav` };
  if (show) addClip(c);
  if (autoplay) play(c);
  return c;
}

// voice pickers, presets
$("voice").innerHTML = VOICES.map(([v, n]) => `<option value="${v}">${esc(n)} · ${v}</option>`).join("");
$("cast").innerHTML = Object.entries(CAST).map(([k, c]) => `<button data-k="${k}" title="${esc(c.voice)} at ${c.speed}">${esc(c.name.split(" (")[0])}</button>`).join("");
$("cast").onclick = (e) => { const k = e.target.dataset.k; if (!k) return; $("voice").value = CAST[k].voice; $("speed").value = CAST[k].speed; };
$("presets").innerHTML = `<span class="mute small">Umpire:</span>` + UMPIRE.map((t) => `<button data-t="${esc(t)}">${esc(t)}</button>`).join("") +
  `<br><span class="mute small">Radio:</span>` + RADIO.map((r, i) => `<button data-i="${i}" title="${esc(r.cat)} · shelf life ${r.maxAge / 1000}s">${esc(r.cat)}: ${esc(r.text.slice(0, 26))}${r.text.length > 26 ? "…" : ""}</button>`).join("");
$("presets").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.t) $("text").value = b.dataset.t;
  else { const r = RADIO[+b.dataset.i]; $("text").value = r.text; $("voice").value = CAST[r.who].voice; $("speed").value = CAST[r.who].speed; }
};
$("say").onclick = async () => {
  $("say").disabled = true;
  try { await make($("text").value.trim() || "Play ball.", $("voice").value, +$("speed").value || 1, { autoplay: $("autoplay").checked }); }
  catch (e) { log("error: " + e.message); }
  $("say").disabled = false;
};
$("load").onclick = () => loadEngine();
$("unload").onclick = () => { if (eng) eng.stop(); eng = null; $("engState").textContent = "unloaded"; paintStatus(); };
for (const id of ["device", "dtype", "threads", "ort"]) $(id).onchange = () => { if (eng) { eng.stop(); eng = null; $("engState").textContent = "settings changed: load again"; paintStatus(); } };
$("clear").onclick = () => { clips.length = 0; $("clips").tBodies[0].innerHTML = ""; $("allZip").disabled = true; };
$("allZip").onclick = () => download(zip(clips.map((c) => ({ name: `${String(c.n).padStart(3, "0")}_${c.file}`, data: wav(c.pcm, c.sr) }))), "kokoro-lines.zip");

// ---------------- umpire auditions ----------------
$("umpVoices").innerHTML = `<span class="mute small">Voices:</span>` + UMPIRE_VOICES.map((v, i) => `<label><input type="checkbox" value="${v}"${i < 4 ? " checked" : ""}>${v}</label>`).join("");
let ump = [];
async function umpire(voices, speeds) {
  ump = [];
  const total = voices.length * speeds.length * UMPIRE.length; let n = 0;
  for (const v of voices) for (const sp of speeds) for (const t of UMPIRE) {
    $("umpState").textContent = `${++n} of ${total}…`;
    const c = await make(t, v, sp); ump.push(c);
  }
  $("umpState").textContent = `${ump.length} calls made`; $("umpZip").disabled = !ump.length;
  return ump;
}
$("umpGo").onclick = async () => {
  const voices = [...$("umpVoices").querySelectorAll("input:checked")].map((x) => x.value);
  const speeds = $("umpSpeeds").value.split(/[,\s]+/).map(Number).filter((x) => x >= 0.5 && x <= 2);
  if (!voices.length || !speeds.length) return;
  $("umpGo").disabled = true;
  try { await umpire(voices, speeds); } catch (e) { log("umpire: " + e.message); }
  $("umpGo").disabled = false;
};
const umpZipBlob = () => zip(ump.map((c) => ({ name: `umpire/${c.voice}/speed-${String(c.speed).replace(".", "p")}/${slug(c.text)}.wav`, data: wav(c.pcm, c.sr) })));
$("umpZip").onclick = () => download(umpZipBlob(), "umpire-calls.zip");

// ---------------- responsiveness watch (a stand-in for the game's main thread) ----------------
function watch() {
  const frames = [], lags = []; let last = performance.now(), on = true, raf = 0, iv = 0, tick = performance.now();
  const f = (t) => { frames.push(t - last); last = t; if (on) raf = requestAnimationFrame(f); };
  raf = requestAnimationFrame(f);
  iv = setInterval(() => { const n = performance.now(); lags.push(Math.max(0, n - tick - 50)); tick = n; }, 50);
  return () => { on = false; cancelAnimationFrame(raf); clearInterval(iv); const fr = frames.slice(2); return { frameP95: pct(fr, 95), slowFrames: fr.length ? fr.filter((x) => x > 34).length / fr.length : 0, lagMax: Math.max(0, ...lags), lagP95: pct(lags, 95) }; };
}

// ---------------- the benchmark ----------------
$("benchThreads").innerHTML = ["1", "2", "4", "8", "0"].map((t) => `<label><input type="checkbox" value="${t}" checked>${t === "0" ? "Automatic" : t}</label>`).join("");
let bench = null, stopB = false;
async function runBenchmark({ threads = [1, 2, 4, 8, 0], reps = 3, device = $("device").value, dtype = $("dtype").value, ort = $("ort").value, lines = RADIO } = {}) {
  stopB = false;
  const out = { at: new Date().toISOString(), ua: navigator.userAgent, cores: caps0.cores, isolated: caps0.isolated, device, dtype, ort, reps, configs: [] };
  const list = device === "webgpu" ? [0] : threads;
  for (const th of list) {
    if (stopB) break;
    const cfg = { device, dtype, threads: th, ort };
    $("benchState").textContent = `loading ${cfgLabel(cfg)}…`;
    const e = await loadEngine(cfg); if (!e) { out.configs.push({ cfg, error: "failed to load" }); continue; }
    const conf = { cfg, label: cfgLabel(cfg, e.info), info: e.info, runs: [] };
    out.configs.push(conf);
    // one warm-up line per voice used (the first use of a voice loads its file)
    for (const who of new Set(lines.map((l) => l.who))) await e.say("Warming up.", CAST[who].voice, CAST[who].speed);
    const stopW = watch();
    let k = 0;
    for (let r = 0; r < reps && !stopB; r++) for (const l of lines) {
      if (stopB) break;
      $("benchState").textContent = `${conf.label}: ${++k} of ${reps * lines.length}`;
      const c = CAST[l.who];
      const m = await e.say(l.text, c.voice, c.speed);
      const dur = m.pcm.byteLength / 4 / m.sr;
      conf.runs.push({ cat: l.cat, text: l.text, live: l.live, maxAge: l.maxAge, ms: m.ms, modelMs: m.modelMs, dur: +dur.toFixed(3), rtf: +(m.ms / 1000 / dur).toFixed(3), inTime: m.ms <= l.maxAge });
    }
    conf.watch = stopW();
    conf.sum = summarize(conf.runs);
    paintBench(out);
  }
  if (eng) { eng.stop(); eng = null; paintStatus(); $("engState").textContent = "benchmark done"; }
  $("benchState").textContent = stopB ? "stopped" : "done";
  bench = out; $("benchJson").disabled = $("benchCsv").disabled = false;
  log("benchmark done: " + out.configs.map((c) => `${c.label}: median ${c.sum ? Math.round(c.sum.med) : "?"} ms, RTF ${c.sum ? c.sum.rtfMed.toFixed(2) : "?"}`).join(" | "));
  return out;
}
function summarize(runs) {
  const ms = runs.map((r) => r.ms), rtf = runs.map((r) => r.rtf), live = runs.filter((r) => r.live);
  const cats = {};
  for (const r of runs) (cats[r.cat] = cats[r.cat] || []).push(r);
  return {
    n: runs.length, med: med(ms), p95: pct(ms, 95), rtfMed: med(rtf), rtfP95: pct(rtf, 95),
    inTime: runs.filter((r) => r.inTime).length / Math.max(1, runs.length), liveInTime: live.filter((r) => r.inTime).length / Math.max(1, live.length),
    cats: Object.fromEntries(Object.entries(cats).map(([k, rs]) => [k, { n: rs.length, med: med(rs.map((r) => r.ms)), p95: pct(rs.map((r) => r.ms), 95), maxAge: Math.min(...rs.map((r) => r.maxAge)), inTime: rs.filter((r) => r.inTime).length / rs.length, rtfMed: med(rs.map((r) => r.rtf)) }])),
  };
}
function paintBench(out) {
  const p = (x) => (isNaN(x) ? "—" : Math.round(x * 100) + "%");
  $("benchSum").innerHTML = `<thead><tr><th>Engine</th><th>Threads used</th><th>Thread workers</th><th>Load</th><th>Median</th><th>95th pct</th><th>Median RTF</th><th>95th RTF</th><th>Lines in time</th><th>Live lines in time</th><th>Page: slow frames / worst lag</th></tr></thead><tbody>` +
    out.configs.map((c) => c.sum ? `<tr><td>${esc(c.label)}</td><td>${c.info.effective}</td><td>${c.info.pthreads}</td><td>${fmtMs(c.info.loadMs)}</td><td>${fmtMs(c.sum.med)}</td><td>${fmtMs(c.sum.p95)}</td><td class="${c.sum.rtfMed < 1 ? "ok" : "bad"}">${c.sum.rtfMed.toFixed(2)}</td><td>${c.sum.rtfP95.toFixed(2)}</td><td>${p(c.sum.inTime)}</td><td>${p(c.sum.liveInTime)}</td><td>${p(c.watch.slowFrames)} / ${fmtMs(c.watch.lagMax)}</td></tr>` : `<tr><td>${esc(c.label || cfgLabel(c.cfg))}</td><td colspan="10" class="bad">${esc(c.error || "…")}</td></tr>`).join("") + "</tbody>";
  const cats = [...new Set(RADIO.map((r) => r.cat))];
  $("benchCat").innerHTML = `<thead><tr><th>Category</th><th>Shelf life</th>${out.configs.filter((c) => c.sum).map((c) => `<th>${esc(c.label)}<br>median / 95th · in time</th>`).join("")}</tr></thead><tbody>` +
    cats.map((k) => `<tr><td>${esc(k)}</td><td>${Math.min(...RADIO.filter((r) => r.cat === k).map((r) => r.maxAge)) / 1000} s</td>${out.configs.filter((c) => c.sum).map((c) => { const s = c.sum.cats[k]; return s ? `<td>${fmtMs(s.med)} / ${fmtMs(s.p95)} · <span class="${s.inTime >= 0.95 ? "ok" : s.inTime >= 0.5 ? "warn" : "bad"}">${p(s.inTime)}</span></td>` : "<td>—</td>"; }).join("")}</tr>`).join("") + "</tbody>";
}
$("bench").onclick = async () => {
  const threads = [...$("benchThreads").querySelectorAll("input:checked")].map((x) => +x.value);
  $("bench").disabled = true; $("benchStop").disabled = false;
  try { await runBenchmark({ threads, reps: Math.max(1, +$("reps").value || 3) }); } catch (e) { log("benchmark: " + e.message); }
  $("bench").disabled = false; $("benchStop").disabled = true;
};
$("benchStop").onclick = () => { stopB = true; };
$("benchJson").onclick = () => download(new Blob([JSON.stringify(bench, null, 1)], { type: "application/json" }), "kokoro-cpu-benchmark.json");
$("benchCsv").onclick = () => {
  const rows = [["engine", "threads_requested", "threads_used", "thread_workers", "category", "text", "live", "shelf_life_ms", "made_ms", "model_ms", "audio_s", "rtf", "in_time"]];
  for (const c of bench.configs) for (const r of c.runs || []) rows.push([c.label, c.info.requested, c.info.effective, c.info.pthreads, r.cat, r.text, r.live, r.maxAge, r.ms, r.modelMs, r.dur, r.rtf, r.inTime]);
  download(new Blob([rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" }), "kokoro-cpu-benchmark.csv");
};

// the ORT plain build is optional (only if ort-plain/ was put next to the page)
fetch("ort-plain/ort-wasm-simd-threaded.mjs", { method: "HEAD" }).then((r) => { if (!r.ok) throw 0; }).catch(() => { const o = $("ort").querySelector('[value="plain"]'); o.disabled = true; o.textContent += " (not included)"; });
if (!caps0.webgpu) { const o = $("device").querySelector('[value="webgpu"]'); o.disabled = true; o.textContent += " (no WebGPU here)"; }
paintStatus();
if (!caps0.isolated) log("This page is NOT cross-origin isolated, so only 1 thread is possible. Open it through serve.py (http://127.0.0.1:8787/), not as a file.");

// for scripted runs (see the README)
window.KT = { loadEngine, make, umpire, runBenchmark, umpZipBlob, wav, get eng() { return eng; }, get bench() { return bench; }, RADIO, UMPIRE };
