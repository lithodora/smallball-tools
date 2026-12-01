# Kokoro CPU test

A standalone test page for SmallBall Radio's Enhanced voice model (Kokoro-82M) running on the **processor** with
multithreaded WebAssembly. It isn't part of the Club Kit and changes nothing in it. Findings: [`FINDINGS.md`](FINDINGS.md).

## Run it (Windows, macOS, Linux)

1. You need Python 3.8 or newer (`python --version`). Nothing to install.
2. In this folder, run `python serve.py` (on Windows you can double-click `start.bat`).
3. It opens <http://127.0.0.1:8787/>. Open the same address in Firefox too to compare browsers.

The first time a model file is used, `serve.py` downloads it once from huggingface.co (the same files the Club Kit
uses) into `hf-cache/` here, and prints its SHA-256. After that it works offline (`python serve.py --offline`).
Nothing is ever sent to SmallBall, and the server only listens on this computer (127.0.0.1).

Why a server: WebAssembly threads need `SharedArrayBuffer`, which browsers only allow on a *cross-origin isolated*
page, one served with `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`.
`serve.py` sends both. That's also the Firefox work-around from
[Mozilla bug 1673477](https://bugzilla.mozilla.org/show_bug.cgi?id=1673477): a regular page with COOP/COEP that runs
the model in a worker. Opening `index.html` as a file won't work (no headers, so 1 thread at most).

## What's on the page

* **Engine:** processor or graphics card (WebGPU, for comparison), precision (q8 = what the kit used on the processor,
  fp32 = what it uses on the graphics card, plus fp16 / q4 / q4f16), thread count (Automatic, 1, 2, 4, 8), and the
  ONNX Runtime build (the Club Kit's asyncify build, or the plain CPU build if `ort-plain/` is present).
* **Status:** cross-origin isolation, SharedArrayBuffer, WASM threads, SIMD, relaxed SIMD, logical processors,
  threads requested, threads ONNX Runtime actually used, and **thread workers started** (counted as they're created:
  proof the threads exist, not just that a setting was made), model load time, first-line time, and memory
  (*Measure memory*: page + workers in Chrome/Edge).
* **Say something:** any text, any of the 28 English voices, any speed; preset umpire calls and Radio lines; the
  cast buttons set each announcer's voice and speed. Every line shows time to make it, model time, audio length and
  real-time factor (RTF = time to make ÷ length of speech; under 1 keeps up), and can be played or saved as WAV.
* **Umpire auditions:** all seven umpire calls in every ticked voice at every listed speed; *Download all* gives a
  ZIP of WAVs sorted by voice and speed.
* **Radio benchmark:** representative Radio lines (pitch calls, counts, player intros, play-by-play, home runs,
  color), uncached, at each thread count (a fresh engine each), compared with each line's shelf life in the radio.
  It also watches the page's own frame rate and timer lag while the model runs, as a stand-in for the game. Results
  download as JSON or CSV.

## Voice lab (`lab.html`)

Experiments with the voice itself, for the umpire and for Radio moods. Findings: [`VOICE-LAB.md`](VOICE-LAB.md).
Open <http://127.0.0.1:8787/lab.html>. It runs fp32 on the processor (4 threads by default).

* **Line:** umpire calls and respellings, any text, and the eSpeak phonemes, which you can edit.
* **Voice:** base and second voice, blend the whole voice, only the delivery half (style numbers 128–255: timing,
  pitch, energy) or only the sound half (0–127: timbre), strength (past 1 exaggerates), speed, and the style row
  (by line length as the kit does, or a fixed row).
* **Delivery** (needs `model_prosody.onnx`, see below): pitch shift, pitch range, energy, length; a recipe of rules
  (e.g. "last stressed vowel: length ×2, pitch +4 → −3 st") that works on any line; and hand edits per sound.
* **Listen:** A (the stock voice) against B (modified), with the model's own pitch curve and loudness plotted; WAV,
  ZIP of A + B + settings, and a list of kept takes (ZIP of WAVs + `takes.json`).
* **Profiles:** built-in umpire and Mack starting points, save your own (kept in this browser), export/import JSON.

The delivery controls need an experimental copy of the fp32 model with extra inputs. Once: `pip install onnx`, then
`python make-prosody-model.py` (after the fp32 model has been downloaded, e.g. by the fp32 benchmark). With every
control at neutral the copy makes the same audio as the stock model.

## Files

| File | What it is |
|---|---|
| `serve.py`, `start.bat` | the local server (COOP/COEP headers, one-time model cache) |
| `index.html`, `app.js` | the page |
| `bench-worker.js` | the model worker; one per configuration, since ONNX Runtime fixes its thread count when it starts |
| `phrases.js` | umpire calls, Radio lines (with their shelf lives from `radio.js`), the cast's voices |
| `wav.js` | WAV and ZIP writing |
| `kokoro-test.bundle.js` | the kit's `kokoro/vendor/kokoro.bundle.js` rebuilt from the same pinned `kokoro/build` with one extra export (transformers.js's `env`, to set threads and the model address). Rebuild: copy `entry-test.js` into `club-kit/extension/kokoro/build`, `npm ci`, then run the `build` script's esbuild command on `entry-test.js` with `--outfile` pointing here |
| `ext-thread-test/`, `make-ext-test.py` | a test extension that runs the same worker inside an extension page (as the Club Kit does) at 1 thread, Automatic and 4; `make-ext-test.py` copies the shared files into it |
| `lab.html`, `lab.js`, `lab-worker.js` | the voice lab page and its model worker |
| `lab-presets.js` | delivery rules (which sounds a rule acts on) and the built-in profiles |
| `analyze.js` | pitch / loudness measurements and the plot |
| `make-prosody-model.py` | writes `model_prosody.onnx`: the fp32 model with duration, pitch, energy and pitch-range inputs |
| `results/` | the benchmark JSON measured for FINDINGS.md |
| `entry-test.js` | the esbuild entry for `kokoro-test.bundle.js` |
| `vendor/` (not in git) | the kit's ONNX Runtime files; `serve.py` falls back to `../../club-kit/extension/kokoro/vendor` |
| `ort-plain/` (not in git) | optional: `ort-wasm-simd-threaded.mjs/.wasm` from `onnxruntime-web@1.31.0-dev.20260914-8d85527a0` |

## Scripted runs

The page exposes `window.KT` (`loadEngine`, `make`, `umpire`, `runBenchmark`) for automation, e.g. with Playwright:
`await page.evaluate(() => KT.runBenchmark({ dtype: "fp32", threads: [1, 2, 4, 8, 0], reps: 3 }))`.
