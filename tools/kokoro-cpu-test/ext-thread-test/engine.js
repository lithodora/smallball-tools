// Runs bench-worker.js (copied here from the CPU test folder) at 1 thread, Automatic and 4 threads, and reports what
// the runtime really did. Results go to the page, to the parent window when this page is in a frame, and to window.RESULT.
const out = document.getElementById("out");
const show = (s) => { out.textContent += s + "\n"; };
const P = new URLSearchParams(location.search);
async function one(threads, dtype) {
  const w = new Worker(new URL(`bench-worker.js?threads=${threads}&dtype=${dtype}&hf=${encodeURIComponent("http://127.0.0.1:8787/hf/")}`, location.href), { type: "module" });
  const ask = (m) => new Promise((res, rej) => { w.onmessage = (e) => { const d = e.data || {}; if (d.t === "error") rej(new Error(d.error)); else if (d.t === m) res(d); }; w.onerror = (e) => rej(new Error(e.message || "worker error")); });
  const ready = ask("ready"); w.postMessage({ t: "init" }); const info = await ready;
  const text = "Now batting, Luis Ortega, a four and a half star hitter, playing third. He's already got two hits today.";
  const got = ask("audio"); w.postMessage({ t: "say", id: 1, text, voice: "am_michael", speed: 1.1 }); const a = await got;
  w.terminate();
  const dur = a.pcm.byteLength / 4 / a.sr;
  return { requested: info.requested, effective: info.effective, threadWorkers: info.pthreads, ms: a.ms, audioS: +dur.toFixed(2), rtf: +(a.ms / 1000 / dur).toFixed(2) };
}
async function run() {
  out.textContent = "";
  const dtype = document.getElementById("dtype").value;
  const r = { where: self === self.top ? "extension tab" : "extension frame", ua: navigator.userAgent, crossOriginIsolated: !!self.crossOriginIsolated, sharedArrayBuffer: typeof SharedArrayBuffer !== "undefined", dtype, runs: [] };
  show(`${r.where}\ncross-origin isolated: ${r.crossOriginIsolated}\nSharedArrayBuffer: ${r.sharedArrayBuffer}\n`);
  for (const th of (P.get("runs") || "1,0,4").split(",").map(Number)) {
    try { const x = await one(th, dtype); r.runs.push(x); show(`threads asked ${x.requested}: used ${x.effective}, thread workers ${x.threadWorkers}, ${x.ms} ms for ${x.audioS} s of speech (RTF ${x.rtf})`); }
    catch (e) { r.runs.push({ requested: th || "auto", error: e.message }); show(`threads asked ${th || "auto"}: failed: ${e.message.split("\n")[0]}`); }
  }
  window.RESULT = r;
  if (self !== self.top) parent.postMessage({ t: "kokoro-thread-test", r }, "*");
  show("\nDone. (Copy everything above, including this line:)\n" + JSON.stringify(r));
}
document.getElementById("go").onclick = run;
if (P.get("auto") === "1") run();
