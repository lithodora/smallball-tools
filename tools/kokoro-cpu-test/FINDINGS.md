# Kokoro on the processor: findings (2026-12-01)

Club Kit 1.71.4 (upstream main `cf3a2d3`), kokoro-js 1.2.1, transformers.js 4.3.2, ONNX Runtime Web
1.31.0-dev.20260914-8d85527a0. Production Radio was not changed.

**Where the numbers come from.** Everything marked *measured here* ran in a cloud container: 4 vCPUs (Intel Xeon,
2.1 GHz), Linux, headless Chromium 158, no real GPU. That's a slow machine, so absolute times on a normal desktop
should be better, but **the thread scaling, the q8 vs fp32 gap and the extension result need your PC to confirm**. Nothing
here ran in Firefox (there's no Firefox in the container). The test page and the extension test in this folder are built so
you can repeat every measurement on your own hardware in both browsers.

**Model files used here.** Hugging Face is blocked from the container, so I used byte-identical copies from other sources:
`model_quantized.onnx` (q8) from the npm package `kokoro-q8-shards` (SHA-256 `fbae9257…a1478`, which its README says is
the joined HF file; same inputs and size as the HF file); the voice files from `kokoro-local-runtime` (checked equal to a
second, independent copy). Two files were *stand-ins*: fp32 is thewh1teagle's `kokoro-v1.0.onnx` (the same Kokoro v1.0
weights, 325.5 MB, inputs renamed to match), and the tokenizer was rebuilt from Kokoro's vocabulary (checked to give the
same token ids). On your PC, `serve.py` downloads the real files from Hugging Face and prints each file's SHA-256.

## Update: results on Lithodora's PC (Windows, 16 logical processors), 2026-12-01

These replace the cloud estimates where they differ. **The cloud machine was wrong about Chromium extensions.**

**Firefox 161, regular page via `serve.py` (fp32, Club Kit ORT build, 3 repeats):** cross-origin isolated, SAB, WASM threads,
SIMD all yes. `results-pc/firefox161-fp32.json`.

| Threads | Thread workers | Median | 95th pct | Median RTF | Live lines: median / 95th | Live lines in time |
|---|---|---|---|---|---|---|
| 1 | 0 | 7.5 s | 17.1 s | 2.11 | 8.2 s / 16.8 s | 15 / 36 |
| 2 | 1 | 4.7 s | 10.4 s | 1.31 | 5.1 s / 10.3 s | 24 / 36 |
| 4 | 3 | 2.7 s | 6.6 s | 0.83 | 3.2 s / 6.5 s | 29 / 36 |
| **8** | 7 | **2.0 s** | **4.6 s** | **0.58** | 2.2 s / 4.5 s | **31 / 36** |
| Automatic (4) | 3 | 2.7 s | 5.7 s | 0.73 | 2.9 s / 5.5 s | 30 / 36 |

The page stayed smooth throughout (worst timer lag 40 ms). The lines still late are the 1.8 s pitch extras and the long player intro.

**Extension test (`ext-thread-test`, extension tab, fp32, one 7.2 s line):**

| Browser | isolated | SAB | 1 thread | Automatic (what the kit does) | 4 threads asked |
|---|---|---|---|---|---|
| Firefox 161 | no | **no** | RTF 2.15 | 1 used, 2.15 | **1 used**, 0 workers, 2.25 |
| Edge 158 | no | yes | 2.26 | 1 used, 2.16 | 4 used, 3 workers, **0.74** |

* **Chrome/Edge: threads work inside the extension with no manifest change.** Chromium extension pages keep SharedArrayBuffer
  without cross-origin isolation, so an explicit `numThreads` gives a real 3× speed-up. The kit only ran on 1 thread because it
  left `numThreads` unset, and ORT's Automatic path checks `crossOriginIsolated`. (The cloud machine's "threads start but don't
  help" result below didn't hold up on real hardware.)
* **Firefox: no threads in extension pages** (no SAB, bug 1673477). There, the processor path stays single-threaded (~2.1 RTF)
  unless inference moves to a regular page served with COOP/COEP.
* Not yet measured on the PC: the extension *iframe* inside play.smallball.com (the kit's Firefox path and Chrome's fallback),
  8 threads inside the extension, q8 on the PC, and the WebGPU comparison.

### Decision (Lithodora, 2026-12-01)

| Browser | GPU inference | CPU inference |
|---|---|---|
| Chrome / Edge / Chromium | Supported where compatible | Candidate for support: fp32, explicit 4 threads |
| Firefox | Supported where compatible | Disabled |
| Standard browser voices | Available | Available |

## Short answer

1. **Yes, the old processor test was starved of threads: it ran on exactly 1.** The kit never sets a thread count, and
   ONNX Runtime falls back to 1 without a warning on any page that isn't cross-origin isolated. Extension frames never are.
2. **Threads weren't the whole problem.** The q8 model the kit picked for the processor is *slower* than fp32 once threads are on,
   and it barely gains from them. On this machine, 4 threads took q8 from RTF 2.44 to 1.65 (still slower than speech) and
   fp32 from 2.31 to **0.85** (faster than speech). With ONNX Runtime's plain CPU build instead of the kit's asyncify one, fp32
   reached **0.79**.
3. **(Cloud machine only, overturned on real hardware: see the update above.)** **Inside an extension page, the threads start but help much less.** I measured this here, and it's the open question for your PC.
   In Chromium the extension frame *has* `SharedArrayBuffer`, so asking for 4 threads gets 4 threads (3 extra workers really start).
   But a line took about as long as on 1 thread (RTF 1.6–2.5 against 0.84–0.93 for the same code on a web page in the same
   browser). That held even with the manifest made cross-origin isolated (COOP/COEP keys).
4. **Is the processor viable for live Radio?** Only on a regular cross-origin-isolated web page with fp32 and about 4 threads, and
   even then not on this 4-core machine for the shortest shelf lives. Pitch extras and player intros have 1.8–4 s to be made, and
   the median live line took 3.1 s. A typical 8+ core desktop should be roughly 2–3× faster (an estimate, not measured), which
   would cover most live lines. Pre-recorded lines (most of a broadcast) aren't affected either way.
5. **The umpire doesn't need live inference.** All seven calls in 9 voices × 3 speeds took about 3 minutes to make on this slow machine.
   Making them once as clips is easy on any computer.

## 1. Audit of the current implementation

| Question | Answer | How I know |
|---|---|---|
| Requested WASM threads | **none**: `worker.js` never sets `env.backends.onnx.wasm.numThreads` (it only set `wasmPaths`, and picked `dtype: "q8"` for the processor path) | `kokoro/worker.js` `lib()` / `load()` |
| Effective threads | **1** in the engine frame and the Chrome voice host. With `numThreads` unset, ORT uses `min(4, ceil(cores/2))` only if `self.crossOriginIsolated`, else 1, with no console warning (the warning only shows when a count >1 was *asked for*) | bundle source; *measured here*: extension frame, Automatic → 1 thread, 0 thread workers |
| `crossOriginIsolated` | **false** in the engine iframe (its parent, play.smallball.com, isn't isolated, and an iframe can't be isolated inside a non-isolated page). **false** in the offscreen voice host (no COOP/COEP in the manifest) | *measured here* with `ext-thread-test` |
| `SharedArrayBuffer` | **Present in Chromium extension pages even without isolation** (Chrome still exempts extensions). Present on the `serve.py` page. Firefox extension pages: expected absent (bug 1673477), *not measured* | *measured here* |
| WASM SIMD | yes (and the build used is the SIMD one). Relaxed SIMD is available in Chromium, but this ORT build doesn't use it | page Status panel |
| Multithreaded runtime loaded? | **Yes, but only as a file**: the kit ships only `ort-wasm-simd-threaded.asyncify.wasm`, which is threads-capable, but ORT starts it with 1 thread | `kokoro/vendor`, ORT source |
| Does the inference host prevent threads? | The **iframe** can never be cross-origin isolated, so Automatic gives 1. An explicit `numThreads: 4` *does* start 4 threads in Chromium extension frames (SAB is there), but they gave little speed-up here (point 3 above). The **offscreen host** can be made isolated in Chrome with `cross_origin_embedder_policy` / `cross_origin_opener_policy` manifest keys, but that didn't help speed here either. Firefox has neither the keys nor offscreen documents | *measured here* |
| Other choices that cost speed | (a) **q8 on the processor**: dynamic-quantized `ConvInteger`/`MatMulInteger` + `DynamicQuantizeLinear` (139 of them) are slow in ORT's WASM kernels and scale badly; fp32 is as fast on 1 thread and much faster on 2+. (b) **asyncify build**: the WebGPU-capable build is ~7% slower on the processor than ORT's plain build (0.85 vs 0.79 RTF) and twice the size (26.9 vs 14.3 MB). (c) Whole-line generation (no early start on the first sentence of long lines). The phonemizer (eSpeak) is **not** a cost: 0.1–0.2% of the time | benchmarks below |

Reproducibility check: `kokoro/vendor/kokoro.bundle.js` rebuilds byte-for-byte from `kokoro/build` (SHA-256 `e42e79b0…7a0f`
matches `SOURCES.txt`), and the vendored `.wasm` matches the npm package.

## 2. Thread scaling on a cross-origin-isolated page (measured here)

All 21 Radio lines (`phrases.js`) × 2 repeats per configuration, uncached, each configuration a fresh engine after a warm-up. The
times are the time to make a line (phonemize + model). RTF = time to make ÷ length of the speech.
**Live lines** are the 12 with names or numbers, which the radio has to make on the spot. In time = made within the line's shelf life.

| Engine | Threads used | Thread workers | Median | 95th pct | Median RTF | Live lines: median / 95th | Live lines in time |
|---|---|---|---|---|---|---|---|
| q8 · 1 thread (≈ the kit's old processor path) | 1 | 0 | 8.7 s | 20.7 s | 2.44 | 9.2 s / 19.7 s | 8 / 24 |
| q8 · 2 | 2 | 1 | 6.6 s | 16.1 s | 1.86 | 7.5 s / 15.1 s | 12 / 24 |
| q8 · 4 | 4 | 3 | 5.5 s | 13.7 s | 1.65 | 6.5 s / 13.4 s | 14 / 24 |
| q8 · 8 | 8 | 7 | 7.7 s | 17.8 s | 2.28 | 8.6 s / 16.3 s | 10 / 24 |
| q8 · Automatic (labelled "2 thr" in the JSON) | 2 | 1 | 6.5 s | 14.8 s | 1.84 | 8.1 s / 14.5 s | 13 / 24 |
| fp32 · 1 | 1 | 0 | 8.3 s | 18.9 s | 2.31 | 9.1 s / 18.0 s | 8 / 24 |
| fp32 · 2 | 2 | 1 | 4.7 s | 10.8 s | 1.33 | 5.4 s / 10.4 s | 15 / 24 |
| **fp32 · 4** | 4 | 3 | **2.9 s** | **7.0 s** | **0.85** | 3.5 s / 6.3 s | 18 / 24 |
| fp32 · 8 | 8 | 7 | 5.3 s | 10.6 s | 1.44 | 5.6 s / 9.7 s | 14 / 24 |
| fp32 · Automatic | 2 | 1 | 4.7 s | 11.4 s | 1.34 | 5.3 s / 10.7 s | 14 / 24 |
| **fp32 · 4 · plain ORT build** | 4 | 3 | **2.75 s** | **6.1 s** | **0.79** | 3.1 s / 5.8 s | 20 / 24 |

* **Real threads, verified, not assumed.** Every row's *thread workers* is the number of workers ONNX Runtime actually created,
  counted as they were constructed, and the times scale with them.
* 8 threads on a 4-CPU machine is oversubscribed and slower, which is expected. On your PC, 8 may beat 4 if it has 8+ real cores.
* Automatic = `min(4, ceil(cores / 2))`, so 2 here and 4 on an 8+ thread desktop.
* For reference, native ONNX Runtime (Python, same machine) on fp32 gave RTF 0.69 / 0.40 / 0.23 at 1 / 2 / 4 threads, and on q8
  1.49 / 1.20 / 1.04. So WASM costs about 3× against native here, and q8 is slow natively too.
* **Page responsiveness while it ran:** worst timer lag on the page was under 60 ms in every run but one (a single 0.7 s
  stall in the q8 Automatic run), and no slow frames (headless, so frame timing is only indicative). Inference is in a worker, so the page's own thread stays free. This *doesn't* show the
  effect of 4 busy cores on the game itself, which also needs the processor. Check that on your PC with the game open.

### Against the radio's shelf lives

| Line type (shelf life) | Pre-recorded? | fp32 · 4 · plain (here): median / 95th | Verdict here |
|---|---|---|---|
| Pitch call (1.8 s) | stock call yes; the extra ("92 on the gun.") is live | 1.75 s / 3.8 s (all pitch lines) | extras mostly late |
| Count (1.8 s) | yes | 1.6 s / 1.9 s | n/a (pre-recorded) |
| Player intro (4 s) | no | 2.4 s / 5.8 s | 2 of 3 in time |
| Play-by-play (6–12 s) | mostly no | 2.8 s / 3.9 s | in time |
| Home run (5–9 s) | call no, Dewey's quip yes | 2.8 s / 3.2 s | in time |
| Color (5–90 s) | mostly yes | 4.4 s / 7.5 s | in time |

The radio also turns Enhanced off by itself if the median RTF over the last lines goes above 1 (`radio.js`, `K.gens`). Only the
fp32 · 4 rows stay under that here.

## 3. Cross-origin isolation, Chrome and Firefox

* **Regular web page with COOP/COEP (the Mozilla bug 1673477 work-around):** works in Chromium (*measured here*), with
  `crossOriginIsolated` true, SAB present, and real threads that scale (table above). Firefox should behave the same on
  `http://127.0.0.1` (a secure context). That's *not measured*: run `serve.py` and open the page in Firefox.
* **Inside the extension** (`ext-thread-test/`, the same worker running in an extension page as the kit does). Chromium 158, fp32,
  one 7.2 s line, *measured here*:

  | Where | isolated | SAB | 1 thread | Automatic | 4 threads asked |
  |---|---|---|---|---|---|
  | extension iframe in an ordinary web page (the kit's situation) | no | yes | RTF 2.60 | 1 thread used, 2.50 | 4 used, 3 workers, **1.94** |
  | extension tab, manifest as today | no | yes | 2.36 | 1 used, 2.47 | 4 used, 3 workers, **2.38** |
  | extension tab, with COOP/COEP manifest keys | **yes** | yes | 2.54 | 2 used, 1.90 | 4 used, 3 workers, **1.51–2.20** |
  | web page from `serve.py`, same browser session | yes | yes | 2.31 | — | **0.84–0.93** |

  So in an extension page the threads exist and use CPU, but most of the gain is lost. I didn't find why within this phase.
  It isn't isolation (the isolated extension tab is just as slow), and it isn't the browser build (same session). It may be how
  Chromium schedules or compiles WebAssembly for extension workers. **This is the key thing to confirm on your PC:** load
  `ext-thread-test` in Chrome and in Firefox and compare its numbers with the test page's.
* **Firefox extension pages:** no COOP/COEP manifest keys (bug 1673477 is still open) and no offscreen documents, so no isolation.
  SAB is expected to be missing, so ORT will use 1 thread whatever is asked. *Not measured here.*
* **Security:** nothing was weakened. `serve.py` listens on 127.0.0.1 only and adds isolation headers (it makes the page *more*
  locked down). The model folder sends `Access-Control-Allow-Origin: *` only for the test extension's sake, on localhost.

## 4. What this means for SmallBall Radio (no changes made)

* If processor voices come back, use **fp32 (not q8)**, an explicit thread count (about 4, at most the number of physical cores),
  and probably ORT's plain build for the processor path.
* **Where to run it is the real blocker.** The one place where threads clearly paid off is a regular cross-origin-isolated web page.
  Extension contexts start threads but didn't gain much here, and Firefox extension pages can't get SAB at all. If your PC confirms
  the extension result, live processor inference in the kit stays slow whatever the thread count. Then the processor's job is
  pre-recording: setup is ~48 minutes of speech, which at RTF 0.8 takes about 40 minutes of background work (≈2 hours at the old
  1-thread q8 rate). Live lines would then stay on Standard voices when there's no GPU.
* GPU comparison: the kit has no confirmed real-GPU timings yet (your GPU audio is still unverified). The test page's *Graphics card*
  option runs the same benchmark on WebGPU fp32 on your PC, so both sit in one table.

## 5. Umpire samples

`umpire-calls.zip`: Ball!, Strike!, Strike three!, Out!, You're out!, Safe!, Foul ball! in am_fenrir, am_michael, am_onyx,
am_adam, am_eric, am_echo, am_puck, bm_george and bm_lewis, at speeds 0.9 / 1.0 / 1.15. That's 189 WAVs, 24 kHz mono 16-bit,
fp32 on 4 threads. They passed the kit's garble check. Kokoro pads a little silence at each end, so trim it before shipping clips.
`radio-samples-q8-vs-fp32.zip` has six Radio lines made with both precisions, so you can hear whether q8 sounds any different.
These samples were made with the stand-in fp32 file and rebuilt tokenizer described above. To make them from the real Hugging
Face files, use the page's *Umpire auditions* on your PC.

## How to repeat this on your PC

1. `python serve.py` (or `start.bat`) in this folder. Chrome opens `http://127.0.0.1:8787/`.
2. Status panel: check *Cross-origin isolated* yes, *SharedArrayBuffer* yes, *Thread workers started* = threads − 1.
3. Radio benchmark: precision **fp32**, all thread counts, 3 repeats. Then **q8**. Download the JSON from each run.
4. If WebGPU works: *Run on* Graphics card, run the benchmark once (that's the GPU comparison).
5. Open the same address in **Firefox** and repeat steps 2–3.
6. Extension check: Chrome `chrome://extensions` → Developer mode → *Load unpacked* → `ext-thread-test`. Firefox:
   `about:debugging` → This Firefox → *Load Temporary Add-on* → `ext-thread-test/manifest.json`. Keep `serve.py` running and
   click the extension's toolbar button, then *Run* (try fp32).
