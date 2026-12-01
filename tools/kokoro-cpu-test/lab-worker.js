// Kokoro voice lab: the model worker. fp32 on the processor (4 threads by default, the Enhanced CPU requirement).
// It runs the model itself instead of kokoro-js's generate(), so the page can choose:
//   * the phonemes (the page can edit them),
//   * the style vector (blended from two voices, whole or by half, and which length row is used),
//   * per-phoneme duration / pitch / energy and the pitch range, when the prosody model copy exists
//     (make-prosody-model.py writes onnx/model_prosody.onnx; without it these controls are off).
// Settings in the URL: ?threads=4&prosody=1&hf=<model base>
const P = new URL(self.location.href).searchParams;
const THREADS = Math.max(0, parseInt(P.get("threads") || "4", 10) || 0);
const WANT_PROSODY = P.get("prosody") !== "0";
const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
const HERE = new URL("./", import.meta.url).href;
const HF_BASE = P.get("hf") || new URL("/hf/", self.location.href).href;
const REPO = HF_BASE + MODEL + "/resolve/main/";
let PROSODY = false;

// Everything stays on this computer: Hugging Face addresses go to the local server's cache (serve.py). With the
// prosody copy present, the fp32 model file is swapped for it (identical output when all its controls are neutral).
const HF = "https://huggingface.co/", realFetch = self.fetch.bind(self);
self.fetch = (input, init) => {
  let u = typeof input === "string" ? input : input instanceof URL ? input.href : input && input.url;
  if (u && u.startsWith(HF)) u = HF_BASE + u.slice(HF.length);
  else if (!u || !u.startsWith(HF_BASE)) return realFetch(input, init);
  if (PROSODY) u = u.replace(/\/onnx\/model\.onnx(\?|$)/, "/onnx/model_prosody.onnx$1");
  return realFetch(u, init);
};

const post = (m, t) => self.postMessage(m, t || []);
const now = () => performance.now();
let tts = null, tok = null, Tensor = null, vocab = null;
const packs = new Map();   // voice id → Float32Array(510 × 256)

async function pack(id) {
  if (packs.has(id)) return packs.get(id);
  const r = await realFetch(REPO + "voices/" + id + ".bin");
  if (!r.ok) throw new Error(`voice ${id}: ${r.status}`);
  const f = new Float32Array(await r.arrayBuffer());
  if (f.length !== 510 * 256) throw new Error(`voice ${id}: unexpected size ${f.length}`);
  packs.set(id, f);
  return f;
}

async function init() {
  const t0 = now();
  if (WANT_PROSODY) {
    try { const r = await realFetch(REPO + "onnx/model_prosody.onnx", { method: "HEAD" }); PROSODY = r.ok; } catch (_) { PROSODY = false; }
  }
  const m = await import(HERE + "kokoro-test.bundle.js");
  const ortEnv = m.tenv.backends.onnx;
  ortEnv.wasm.wasmPaths = HERE + "vendor/";
  if (THREADS > 0) ortEnv.wasm.numThreads = THREADS;
  m.tenv.remoteHost = HF_BASE; m.tenv.allowLocalModels = false; m.tenv.useBrowserCache = false;
  const progress = (p) => { if (p && p.status === "progress" && p.total) post({ t: "progress", loaded: p.loaded, total: p.total, file: p.file }); };
  tts = await m.KokoroTTS.from_pretrained(MODEL, { dtype: "fp32", device: "wasm", progress_callback: progress });
  tok = tts.tokenizer;
  const v = (tok.get_vocab && tok.get_vocab()) || (tok.model && (tok.model.tokens_to_ids || tok.model.vocab));
  vocab = new Set(v instanceof Map ? v.keys() : Object.keys(v || {}));
  const ids = tok("a", { truncation: true }).input_ids;
  Tensor = ids.constructor;
  await synth({ phonemes: "plˈeɪ bˈɔːl.", base: "am_michael", speed: 1 });   // first run (graph optimisation)
  post({ t: "ready", prosody: PROSODY, threads: ortEnv.wasm.numThreads, ms: Math.round(now() - t0), vocab: [...vocab].join("") });
}

// text → phonemes the way kokoro-js does it (eSpeak, US or UK English by the voice's first letter)
async function phonemize(text, voice) {
  let ph = null;
  const realTok = tts.tokenizer, realGen = tts.generate_from_ids;
  tts.tokenizer = (s, o) => { ph = s; return realTok(s, o); };
  tts.generate_from_ids = async () => null;
  try { await tts.generate(text, { voice, speed: 1 }); } finally { tts.tokenizer = realTok; tts.generate_from_ids = realGen; }
  return ph || "";
}

// The style vector: a voice pack holds 510 rows of 256 numbers, one row per input length (kokoro-js uses row
// = number of phonemes). Numbers 0-127 go to the decoder (the voice's timbre); 128-255 go to the prosody predictor
// (timing, pitch, energy). mode: "full" blends all 256, "prosody" only 128-255, "timbre" only 0-127.
function style(A, B, mode, k, row) {
  const a = A.subarray(row * 256, row * 256 + 256), out = new Float32Array(a);
  if (!B || !k) return out;
  const b = B.subarray(row * 256, row * 256 + 256);
  const lo = mode === "prosody" ? 128 : 0, hi = mode === "timbre" ? 128 : 256;
  for (let i = lo; i < hi; i++) out[i] = a[i] + k * (b[i] - a[i]);
  return out;
}

// m: { phonemes, base, second, mode, strength, row ("auto" or a number), speed,
//      dur[], pitch[], energy[] (one per kept phoneme), range, pitchAll, energyAll, durAll }
async function synth(m) {
  const t0 = now();
  const kept = [...m.phonemes].filter((c) => vocab.has(c));
  const enc = tok(kept.join(""), { truncation: true }), ids = enc.input_ids, T = ids.dims.at(-1), n = T - 2;
  const auto = Math.min(Math.max(n, 0), 509);
  const row = m.row === "auto" || m.row == null || m.row === "" ? auto : Math.min(509, Math.max(0, m.row | 0));
  const A = await pack(m.base), B = m.second && m.strength ? await pack(m.second) : null;
  const inputs = { input_ids: ids, style: new Tensor("float32", style(A, B, m.mode || "full", +m.strength || 0, row), [1, 256]), speed: new Tensor("float32", new Float32Array([+m.speed || 1]), [1]) };
  if (PROSODY) {
    const d = new Float32Array(T).fill(1), p = new Float32Array(T).fill(1), e = new Float32Array(T).fill(0);
    const pAll = Math.pow(2, (+m.pitchAll || 0) / 12), eAll = +m.energyAll || 0, dAll = +m.durAll || 1;
    for (let i = 0; i < T; i++) {
      const j = i - 1, inside = j >= 0 && j < n;
      d[i] = dAll * (inside && m.dur ? +m.dur[j] || 1 : 1);
      p[i] = pAll * (inside && m.pitch ? Math.pow(2, (+m.pitch[j] || 0) / 12) : 1);   // page sends semitones
      e[i] = eAll + (inside && m.energy ? +m.energy[j] || 0 : 0);
    }
    Object.assign(inputs, {
      dur_scale: new Tensor("float32", d, [1, T]), pitch_scale: new Tensor("float32", p, [1, T]),
      energy_add: new Tensor("float32", e, [1, T]), f0_range: new Tensor("float32", new Float32Array([m.range == null ? 1 : +m.range]), [1]),
    });
  }
  const out = await tts.model(inputs);
  const pcm = new Float32Array(out.waveform.data);
  const arr = (t) => (t && t.data ? Array.from(t.data, Number) : null);
  // with the prosody copy: the pitch (Hz) and energy curves the decoder got (one value per 300 samples = 12.5 ms),
  // and how many 600-sample frames each token got (pads included)
  return { pcm, sr: 24000, ms: Math.round(now() - t0), row, autoRow: auto, kept: kept.join(""), tokens: n,
    f0: arr(out.f0_curve), energy: arr(out.energy_curve), frames: arr(out.token_frames) };
}

self.onmessage = async (e) => {
  const m = e.data || {};
  try {
    if (m.t === "init") await init();
    else if (m.t === "phonemize") post({ t: "phonemes", id: m.id, phonemes: await phonemize(m.text, m.voice) });
    else if (m.t === "synth") { const r = await synth(m); post(Object.assign({ t: "audio", id: m.id }, r, { pcm: r.pcm.buffer }), [r.pcm.buffer]); }
  } catch (err) {
    post({ t: "error", id: m.id, error: String((err && (err.stack || err.message)) || err).slice(0, 600) });
  }
};
