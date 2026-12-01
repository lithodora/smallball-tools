#!/usr/bin/env python3
"""Fills ext-thread-test/ with the files it shares with the CPU test page (the worker, the bundle and the Club Kit's
ONNX Runtime files), so it can be loaded as an unpacked extension (Chrome: chrome://extensions → Load unpacked;
Firefox: about:debugging → This Firefox → Load Temporary Add-on → its manifest.json)."""
import os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
EXT = os.path.join(HERE, "ext-thread-test")
VENDOR = next(p for p in [os.path.join(HERE, "vendor"), os.path.join(HERE, "..", "..", "club-kit", "extension", "kokoro", "vendor")] if os.path.isfile(os.path.join(p, "kokoro.bundle.js")))
for f in ["bench-worker.js", "kokoro-test.bundle.js"]:
    shutil.copy2(os.path.join(HERE, f), os.path.join(EXT, f))
os.makedirs(os.path.join(EXT, "vendor"), exist_ok=True)
for f in ["ort-wasm-simd-threaded.asyncify.mjs", "ort-wasm-simd-threaded.asyncify.wasm"]:
    shutil.copy2(os.path.join(VENDOR, f), os.path.join(EXT, "vendor", f))
print("ext-thread-test is ready to load as an unpacked / temporary extension.")
