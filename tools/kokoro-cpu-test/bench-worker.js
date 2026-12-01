// Kokoro CPU test: the model worker. One worker = one ONNX Runtime set-up (its thread count is fixed when the
// WebAssembly runtime starts), so the page starts a new worker for every thread count / precision / backend.
// Settings come in the worker's URL: ?threads=0|1|2|4|8&dtype=q8|fp32|...&device=wasm|webgpu&ort=kit|plain
// It reuses the Club Kit's own runtime files (vendor/, served by serve.py) unchanged. The test extension
// (ext-thread-test/) runs this same file inside an extension page, like the kit's engine.
const P = new URL(self.location.href).searchParams;
const REQ_THREADS = Math.max(0, parseInt(P.get("threads") || "0", 10) || 0);   // 0 = automatic (ONNX Runtime decides)
const DTYPE = P.get("dtype") || "q8";
const DEVICE = P.get("device") === "webgpu" ? "webgpu" : "wasm";
const ORT = P.get("ort") === "plain" ? "plain" : "kit";
const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
const HERE = new URL("./", import.meta.url).href;   // the page's folder, or the test extension's root
// Model files: the local server's one-time cache (serve.py), unless the URL says otherwise (the test extension
// passes http://127.0.0.1:8787/hf/ since it runs at its own origin)
const HF_BASE = P.get("hf") || new URL("/hf/", self.location.href).href;

// ---- Proof of threads: ONNX Runtime's WebAssembly threads are Web Workers it starts itself (Emscripten pthreads).
// Count every worker started from here, so the page can show how many really exist, not just what was asked for.
const spawned = [];
if (typeof self.Worker === "function") {
  const Real = self.Worker;
  self.Worker = class extends Real { constructor(u, o) { super(u, o); spawned.push((o && o.name) || String(u).split("/").pop()); } };
}

// ---- Everything stays on this computer: Hugging Face addresses go to the local server's one-time cache instead.
// (kokoro-js fetches the voice files from a fixed huggingface.co address, so its fetches are rewritten too.)
const HF = "https://huggingface.co/", realFetch = self.fetch.bind(self);
self.fetch = (input, init) => {
  const u = typeof input === "string" ? input : input instanceof URL ? input.href : input && input.url;
  if (u && u.startsWith(HF)) return realFetch(HF_BASE + u.slice(HF.length), init);
  return realFetch(input, init);
};

const post = (m, t) => self.postMessage(m, t || []);
const now = () => performance.now();

// What this browser offers, checked here in the worker (that's where the runtime runs).
function caps() {
  const simd = WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
  const relaxed = WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15, 253, 128, 2, 11]));
  let threadsWasm = false;   // can a shared WebAssembly memory be made (needs SharedArrayBuffer)?
  try { threadsWasm = typeof SharedArrayBuffer !== "undefined" && new WebAssembly.Memory({ initial: 1, maximum: 1, shared: true }).buffer instanceof SharedArrayBuffer; } catch (_) {}
  return { isolated: !!self.crossOriginIsolated, sab: typeof SharedArrayBuffer !== "undefined", threadsWasm, simd, relaxed, cores: navigator.hardwareConcurrency || 0, webgpu: !!(self.navigator && navigator.gpu) };
}

let tts = null, lastModelMs = 0, loadInfo = null;

async function init() {
  const t0 = now();
  const c = caps();
  post({ t: "caps", caps: c });
  // kokoro-test.bundle.js = the Club Kit's kokoro.bundle.js rebuilt from the same pinned build (kokoro/build) with one
  // extra export, transformers.js's env, so the test can set the thread count and the model address. Same code otherwise.
  const m = await import(HERE + "kokoro-test.bundle.js");
  const tenv = m.tenv, ortEnv = tenv.backends.onnx;
  // ONNX Runtime files: the Club Kit's own (asyncify build, the one that also runs WebGPU), or the plain CPU-only build
  if (ORT === "plain") ortEnv.wasm.wasmPaths = { mjs: HERE + "ort-plain/ort-wasm-simd-threaded.mjs", wasm: HERE + "ort-plain/ort-wasm-simd-threaded.wasm" };
  else ortEnv.wasm.wasmPaths = HERE + "vendor/";
  if (REQ_THREADS > 0) ortEnv.wasm.numThreads = REQ_THREADS;   // automatic: leave it unset, as the Club Kit does
  // Model files from the local server (which downloads each once from Hugging Face), no second copy in browser storage
  tenv.remoteHost = HF_BASE; tenv.allowLocalModels = false; tenv.useBrowserCache = false;
  const files = {};
  const progress = (p) => {
    if (!p || !p.file) return;
    if (p.status === "progress" || p.status === "done") {
      const f = files[p.file] || (files[p.file] = { loaded: 0, total: 0 });
      if (p.total) f.total = p.total; if (p.loaded != null) f.loaded = p.loaded;
      let loaded = 0, total = 0; for (const k in files) { loaded += files[k].loaded; total += files[k].total; }
      post({ t: "progress", loaded, total, file: p.file });
    }
  };
  const tl = now();
  tts = await m.KokoroTTS.from_pretrained(MODEL, { dtype: DTYPE, device: DEVICE, progress_callback: progress });
  const loadMs = now() - tl;
  // time the model alone (the rest of generate() is the eSpeak phonemizer + tokenizer, single-threaded JS/WASM)
  const orig = tts.generate_from_ids.bind(tts);
  tts.generate_from_ids = async (...a) => { const s = now(); try { return await orig(...a); } finally { lastModelMs = now() - s; } };
  // first run: graph optimisation and (on WebGPU) shader compiles happen here, not in the benchmark
  const tw = now();
  await tts.generate("Play ball.", { voice: "am_michael", speed: 1 });
  const warmMs = now() - tw;
  const eff = ortEnv.wasm.numThreads;   // ONNX Runtime writes back what it actually used (1 if it had to fall back)
  loadInfo = {
    requested: REQ_THREADS || "auto", effective: DEVICE === "wasm" ? eff : "n/a (GPU)", pthreads: spawned.length, workerNames: spawned.slice(0, 12),
    dtype: DTYPE, device: DEVICE, ort: ORT, ortVersion: (ortEnv.versions && (ortEnv.versions.web || ortEnv.versions.common)) || "",
    loadMs: Math.round(loadMs), warmMs: Math.round(warmMs), initMs: Math.round(now() - t0), caps: c,
  };
  post(Object.assign({ t: "ready" }, loadInfo));
}

async function say(m) {
  if (!tts) throw new Error("not ready");
  const t0 = now();
  const a = await tts.generate(m.text, { voice: m.voice, speed: +m.speed || 1 });
  const ms = now() - t0;
  const pcm = a.audio instanceof Float32Array ? a.audio : new Float32Array(a.audio);
  const sr = a.sampling_rate || 24000;
  post({ t: "audio", id: m.id, pcm: pcm.buffer, sr, ms: Math.round(ms), modelMs: Math.round(lastModelMs), pthreads: spawned.length }, [pcm.buffer]);
}

self.onmessage = async (e) => {
  const m = e.data || {};
  try {
    if (m.t === "init") await init();
    else if (m.t === "say") await say(m);
  } catch (err) {
    post({ t: "error", id: m.id, error: String((err && (err.stack || err.message)) || err).slice(0, 600) });
  }
};
