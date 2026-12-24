// SmallBall Radio · Enhanced voices (Kokoro): the speech model, in a worker so it never blocks the page.
// Runs inside the kit's own engine frame (engine.html), at the extension's origin. Everything it runs ships
// with the kit (kokoro-js, ONNX Runtime Web); only the model's data files are downloaded, from Hugging Face,
// and only after the person sets up Enhanced voices. Nothing about the game or the person is sent anywhere.
const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
const VENDOR = new URL("./vendor/", import.meta.url).href;
const FILES_DB = "sbx-radio-kokoro-files";

// Downloads are kept with the Cache API, which is what transformers.js and kokoro-js use. Where it isn't there or
// refuses (some private windows, some extension frames), stand in a small IndexedDB-backed one before the library
// loads, so the model still survives a browser restart instead of downloading every time.
async function cachesWork() {
  try { if (typeof caches === "undefined") return false; const c = await caches.open("sbx-probe"); await c.match("https://probe.invalid/"); await caches.delete("sbx-probe"); return true; } catch (_) { return false; }
}
function idbCaches() {
  const db = () => new Promise((res, rej) => { const r = indexedDB.open(FILES_DB, 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const run = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction("f", mode), rq = fn(t.objectStore("f")); t.oncomplete = () => { d.close(); res(rq && rq.result); }; t.onerror = t.onabort = () => { d.close(); rej(t.error); }; }); };
  const key = (name, u) => name + "|" + String((u && u.url) || u);
  return {
    async open(name) {
      return {
        async match(u) { const v = await run("readonly", (st) => st.get(key(name, u))); return v ? new Response(v.blob, { headers: v.headers }) : undefined; },
        async put(u, resp) { const blob = await resp.blob(); await run("readwrite", (st) => st.put({ blob, headers: { "content-type": resp.headers.get("content-type") || "application/octet-stream", "content-length": String(blob.size) } }, key(name, u))); },
      };
    },
    async delete() { await new Promise((res) => { const r = indexedDB.deleteDatabase(FILES_DB); r.onsuccess = r.onerror = r.onblocked = () => res(); }); return true; },
  };
}
// The processor path (Chrome, Edge, Brave): ONNX Runtime's WebAssembly threads are workers it starts itself
// (Emscripten pthreads). Count the ones that start and answer, so the processor path only runs with all four.
const THREADS = 4;
const pool = { made: 0, alive: 0 };
if (typeof self.Worker === "function") {
  const Real = self.Worker;
  self.Worker = class extends Real {
    constructor(u, o) { super(u, o); pool.made++; let seen = false; this.addEventListener("message", () => { if (!seen) { seen = true; pool.alive++; } }); }
  };
}
let KokoroTTS = null, tenv = null;
async function lib() {
  if (KokoroTTS) return;
  if (!(await cachesWork()) && typeof indexedDB !== "undefined") { try { Object.defineProperty(self, "caches", { value: idbCaches(), configurable: true }); } catch (_) {} }
  const m = await import("./vendor/kokoro.bundle.js");
  // ONNX Runtime's .wasm/.mjs come from the kit itself, never from a CDN (extension stores forbid remote code).
  // (transformers.js already skips local /models lookups in a worker.)
  m.env.wasmPaths = VENDOR;
  KokoroTTS = m.KokoroTTS; tenv = m.tenv;
}

let tts = null, device = "", dtype = "", busy = false, warmRtf = 0;
const post = (m, t) => self.postMessage(m, t || []);

// Is there a graphics card this browser can really compute on? Checked before anything is downloaded: an adapter
// that isn't a software stand-in, a device, and a tiny compute job whose answer is read back and checked.
async function gpuProbe() {
  try {
    if (!self.navigator || !navigator.gpu) return { ok: false, why: "this browser doesn't offer WebGPU here" };
    const a = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
    if (!a) return { ok: false, why: "the browser found no graphics card it can use (WebGPU is turned off or blocked for this one)" };
    const info = a.info || {};
    if (a.isFallbackAdapter || info.isFallbackAdapter) return { ok: false, why: "only a software stand-in for a graphics card is available, which is far too slow" };
    const name = [info.vendor, info.architecture, info.description].filter(Boolean).join(" ").trim();
    const dev = await a.requestDevice();
    try {
      const N = 256, mod = dev.createShaderModule({ code: "@group(0) @binding(0) var<storage, read_write> d: array<f32>; @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) i: vec3<u32>) { d[i.x] = d[i.x] * 2.0 + 1.0; }" });
      const pipe = dev.createComputePipeline({ layout: "auto", compute: { module: mod, entryPoint: "main" } });
      const buf = dev.createBuffer({ size: N * 4, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST });
      const rd = dev.createBuffer({ size: N * 4, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
      const src = new Float32Array(N).map((_, i) => i); dev.queue.writeBuffer(buf, 0, src);
      const bg = dev.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: buf } }] });
      const enc = dev.createCommandEncoder(), pass = enc.beginComputePass(); pass.setPipeline(pipe); pass.setBindGroup(0, bg); pass.dispatchWorkgroups(N / 64); pass.end();
      enc.copyBufferToBuffer(buf, 0, rd, 0, N * 4); dev.queue.submit([enc.finish()]);
      await rd.mapAsync(GPUMapMode.READ); const out = new Float32Array(rd.getMappedRange().slice(0)); rd.unmap();
      for (let i = 0; i < N; i++) if (out[i] !== i * 2 + 1) return { ok: false, why: "the graphics card gave wrong answers in a quick test" };
    } finally { try { dev.destroy(); } catch (_) {} }
    return { ok: true, gpu: name };
  } catch (e) { return { ok: false, why: "the graphics card couldn't be started (" + String((e && e.message) || e).slice(0, 120) + ")" }; }
}
// Can the processor run the voices here? Chrome, Edge and Brave only (Firefox extension pages get one thread), shared
// WebAssembly memory (what threads need), and at least four processor threads. Whether the four threads really start
// is checked when the model loads, in the place it actually runs.
function cpuCheck() {
  const ua = (self.navigator && navigator.userAgent) || "";
  if (/Firefox\//.test(ua)) return { ok: false, why: "in Firefox the processor can't run them fast enough (extensions get a single thread there)" };
  let shared = false;
  try { shared = typeof SharedArrayBuffer !== "undefined" && new WebAssembly.Memory({ initial: 1, maximum: 1, shared: true }).buffer instanceof SharedArrayBuffer; } catch (_) {}
  if (!shared) return { ok: false, why: "this browser can't run them on several processor threads here" };
  const n = (self.navigator && navigator.hardwareConcurrency) || 0;
  if (n < THREADS) return { ok: false, why: `the processor has ${n ? n + " thread" + (n === 1 ? "" : "s") : "too few threads"}, and they need ${THREADS}` };
  return { ok: true, cpu: `${n}-thread processor` };
}
// The graphics card when it can (fastest), otherwise the processor where it qualifies. Checked before anything is downloaded.
// A graphics driver can also never answer at all (seen on a Chromebook): after 20 seconds, go on without the card.
const GPU_WAIT_S = 20;
function gpuProbeLimited() {
  let t = 0;
  const late = new Promise((res) => { t = setTimeout(() => res({ ok: false, why: `the graphics card didn't answer within ${GPU_WAIT_S} seconds` }), GPU_WAIT_S * 1000); });
  return Promise.race([gpuProbe(), late]).finally(() => clearTimeout(t));
}
async function probe(want) {
  const g = want === "wasm" ? { ok: false, why: "the graphics card was skipped" } : await gpuProbeLimited();
  if (g.ok) return { ok: true, device: "webgpu", gpu: g.gpu };
  const c = cpuCheck();
  if (c.ok) return { ok: true, device: "wasm", cpu: c.cpu, gpuWhy: g.why };
  return { ok: false, why: `no graphics card they can use (${g.why}), and ${c.why}` };
}

async function load(dev) {
  // Downloads: a running total across the model's files, for the progress bar.
  const files = {};
  const progress = (p) => {
    if (!p || !p.file) return;
    if (p.status === "progress" || p.status === "done") {
      const f = files[p.file] || (files[p.file] = { loaded: 0, total: 0 });
      if (p.total) f.total = p.total; if (p.loaded != null) f.loaded = p.loaded; if (p.status === "done" && f.total) f.loaded = f.total;
      let loaded = 0, total = 0; for (const k in files) { loaded += files[k].loaded; total += files[k].total; }
      post({ t: "progress", phase: "download", loaded, total, file: p.file });
    } else if (p.status === "initiate") { files[p.file] = files[p.file] || { loaded: 0, total: 0 }; }
  };
  dtype = "fp32";   // the full model (~326 MB) on the graphics card and the processor alike: one download, one set of clips
  device = dev;
  // The processor: exactly four WebAssembly threads. ONNX Runtime's automatic choice gives 1 here, because extension
  // pages aren't cross-origin isolated (Chrome still gives them the shared memory threads need).
  if (dev === "wasm") tenv.backends.onnx.wasm.numThreads = THREADS;
  tts = await KokoroTTS.from_pretrained(MODEL, { dtype, device: dev, progress_callback: progress });
}

// Enhanced voices run on the graphics card where it can (WebGPU), or else on the processor with four threads (Chrome,
// Edge, Brave). The radio still watches the speed of every line and goes back to the Standard voices if this computer
// can't keep up. "want" is "wasm" when this browser's graphics card was already found to garble the voices.
async function init(voices, want, checked) {
  // Each phase is timed on its own (the radio shows them under Diagnostics): the hardware check, loading the
  // libraries, reading (or downloading) the model, compiling it with the first line, checking the voices, the threads.
  const t0 = performance.now(), ph = {}; let tp = t0;
  const lap = (k) => { const t = performance.now(); ph[k] = Math.round(t - tp); tp = t; };
  const p = await probe(want); lap("probe");
  if (!p.ok) throw Object.assign(new Error(p.why), { gpu: true });
  await lib(); lap("lib");
  const where = p.device === "webgpu" ? "the graphics card" : "the processor";
  let verified = [];
  try {
    await load(p.device); lap("load");
    post({ t: "progress", phase: "warmup", device: p.device });
    verified = await warm(voices, checked, lap);
    if (p.device === "wasm") { await threadsCheck(); lap("threads"); }
  } catch (e) {
    tts = null;
    // garbled voices or missing threads mean this computer can't do it that way; anything else (a download cut off) is worth another try
    const hw = !!(e && (e.garbled || e.threads));
    throw Object.assign(new Error((hw ? "" : `the voices couldn't start on ${where}: `) + String((e && e.message) || e).slice(0, 140)),
      { gpu: hw, garbled: !!(e && e.garbled), cpuOk: !!(e && e.garbled) && cpuCheck().ok });
  }
  post({ t: "ready", device, dtype, threads: device === "wasm" ? pool.alive + 1 : 0, ms: Math.round(performance.now() - t0), phases: ph, verified, rtf: +warmRtf.toFixed(3), cpu: p.cpu || "", gpu: p.gpu || "" });
}
// All four threads must really be there: ONNX Runtime keeps the count it asked for (it falls back to 1 when it can't
// use threads), and the three extra thread workers must have started and answered.
async function threadsCheck() {
  for (let i = 0; i < 40 && pool.alive < THREADS - 1; i++) await new Promise((r) => setTimeout(r, 50));
  const used = tenv.backends.onnx.wasm.numThreads;
  if (used !== THREADS || pool.alive < THREADS - 1) throw Object.assign(new Error(`only ${pool.alive + 1} of ${THREADS} processor threads started here`), { threads: true });
}

// The first run compiles the graph (and the GPU shaders), so make one short line now. The cast's voice files
// (~0.5 MB each) are fetched into the same cache kokoro-js reads them from, so the game never waits on them.
// Garbled output (seen on some graphics cards) sounds like crackling. Speech crosses zero rarely (a few % of
// samples, even with an "s" in it); noise or crackle crosses on about half. Bad numbers are garbled too.
function garbled(pcm) {
  let act = 0, flips = 0, prev = 0;
  for (let i = 0; i < pcm.length; i++) {
    const v = pcm[i]; if (!Number.isFinite(v) || v > 4 || v < -4) return true;
    if (v > 0.01 || v < -0.01) { const sg = v > 0 ? 1 : -1; if (prev && sg !== prev) flips++; prev = sg; act++; }
  }
  return act > 200 && flips / act > 0.25;
}
async function warm(voices, checked, lap) {
  const vs = voices || [], ok = new Set(checked || []);
  lap = lap || (() => {});
  let cache = null; try { cache = typeof caches !== "undefined" ? await caches.open("kokoro-voices") : null; } catch (_) {}
  await Promise.all(vs.map(async (v) => {   // (all at once: each is a small file, and the cache answers saved ones at once)
    const url = `https://huggingface.co/${MODEL}/resolve/main/voices/${v}.bin`;
    try { if (cache && !(await cache.match(url))) { const r = await fetch(url); if (r.ok) await cache.put(url, r); } } catch (_) {}
  }));
  lap("voices");
  if (!vs.length) return [];
  await tts.generate("Play ball.", { voice: vs[0], speed: 1 });            // compiles; slow the first time
  lap("compile");
  // On a graphics card, check each voice in the cast once: a card that garbles them can't run Enhanced voices. A voice
  // already checked on this graphics card and browser (the radio remembers) isn't checked again.
  let last = null;
  if (device === "webgpu") for (const v of vs) {
    if (ok.has(v)) continue;
    const t = performance.now(), a = await tts.generate("Ball one.", { voice: v, speed: 1 });
    if (garbled(a.audio)) throw Object.assign(new Error("the graphics card garbled the " + v + " voice in testing"), { garbled: true });
    last = { ms: performance.now() - t, a }; ok.add(v);
  }
  if (!last) { const t = performance.now(), a = await tts.generate("Ball one.", { voice: vs[0], speed: 1 }); last = { ms: performance.now() - t, a }; }
  warmRtf = last.ms / Math.max(1, (last.a.audio.length / (last.a.sampling_rate || 24000)) * 1000);   // how long making a line takes, per second of speech
  lap("check");
  return device === "webgpu" ? [...ok] : [];
}

async function speak(m) {
  const t0 = performance.now();
  const a = await tts.generate(m.text, { voice: m.voice, speed: m.speed || 1 });
  const pcm = a.audio instanceof Float32Array ? a.audio : new Float32Array(a.audio);
  const ms = performance.now() - t0;
  if (garbled(pcm)) throw new Error("garbled audio from " + m.voice + " on " + device);
  post({ t: "audio", id: m.id, key: m.key, sr: a.sampling_rate || 24000, pcm: pcm.buffer, gen: Math.round(ms) }, [pcm.buffer]);
}

// One job at a time; the radio decides what's next, so there's no queue to cancel here.
self.onmessage = async (e) => {
  const m = e.data || {};
  try {
    if (m.t === "probe") post(Object.assign({ t: "probe" }, await probe(m.want)));
    else if (m.t === "init") { if (!tts) await init(m.voices, m.want, m.checked); else post({ t: "ready", device, dtype, threads: device === "wasm" ? pool.alive + 1 : 0, ms: 0 }); }
    else if (m.t === "say") {
      if (!tts) throw new Error("not ready");
      if (busy) throw new Error("busy");
      busy = true; try { await speak(m); } finally { busy = false; }
    }
  } catch (err) {
    post({ t: m.t === "say" ? "fail" : "error", id: m.id, key: m.key, gpu: !!(err && err.gpu), garbled: !!(err && err.garbled), cpuOk: !!(err && err.cpuOk), error: String((err && err.message) || err).slice(0, 300) });
  }
};
