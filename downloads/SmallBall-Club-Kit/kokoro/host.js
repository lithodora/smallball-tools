// SmallBall Radio · Enhanced voices: the voice host (Chrome, Edge and Brave only).
// A hidden offscreen document (chrome.offscreen) that holds the model worker (worker.js), so a loaded engine survives
// SmallBall's full page loads (the trainer, the game player) instead of being read back and compiled again on each
// page, which takes about a minute. The engine frame (engine.js) on each page connects here over a runtime port
// named "sbx-kokoro-w" and uses the worker as if it were its own. Firefox has no offscreen documents: there the engine
// frame keeps running its own worker, as before.
//
// It holds the worker only while it's wanted: when the radio unloads the engine on purpose (radio off, Standard
// voices, a failure) the frame says so and the worker stops at once, freeing the graphics card. If the page just goes
// away (a page load), the worker waits for the next page for a grace period (3 minutes; 15 with Keep station ready),
// then stops, and the background closes this document.
let worker = null, port = null, grace = 3 * 60000, idleT = 0;
const b64 = (buf) => { const u = new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };

function startWorker() {
  if (worker) return worker;
  worker = new Worker(new URL("worker.js", location.href), { type: "module" });
  worker.onmessage = (e) => {
    const m = Object.assign({}, e.data || {});
    if (m.pcm instanceof ArrayBuffer) { m.pcm64 = b64(m.pcm); delete m.pcm; }   // runtime ports carry JSON: audio goes as base64
    if (port) { try { port.postMessage(m); } catch (_) {} }
  };
  worker.onerror = (e) => { if (port) { try { port.postMessage({ t: "error", error: "The voice worker couldn't start: " + ((e && e.message) || "unknown error") }); } catch (_) {} } stopWorker(); };
  return worker;
}
function stopWorker() {
  clearTimeout(idleT);
  if (worker) { try { worker.terminate(); } catch (_) {} worker = null; }
  if (!port) { try { chrome.runtime.sendMessage({ t: "sbx-kokoro-host-close" }); } catch (_) {} }
}
function idle(ms) { clearTimeout(idleT); idleT = setTimeout(stopWorker, Math.max(0, ms)); }

chrome.runtime.onConnect.addListener((p) => {
  if (p.name !== "sbx-kokoro-w" || !p.sender || p.sender.id !== chrome.runtime.id) return;
  if (port) { try { port.disconnect(); } catch (_) {} }   // one page at a time (the radio plays in one tab)
  port = p; clearTimeout(idleT);
  p.onMessage.addListener((m) => {
    if (!m || typeof m !== "object") return;
    if (m.t === "__grace") { grace = Math.min(30 * 60000, Math.max(0, +m.ms || 0)); return; }
    if (m.t === "__release") { port = null; try { p.disconnect(); } catch (_) {} stopWorker(); return; }
    startWorker().postMessage(m);
  });
  p.onDisconnect.addListener(() => { void chrome.runtime.lastError; if (port !== p) return; port = null; if (worker) idle(grace); else stopWorker(); });
});
// Nobody came (or the page that asked for it went away before connecting): don't linger.
idle(60000);
