// Kokoro voice lab: the page. Standalone; nothing here is used by the Club Kit.
import { VOICES } from "./phrases.js";
import { wav, zip, download } from "./wav.js";
import { analyze, summary, plot } from "./analyze.js";
import { applyRecipe, TARGETS, UMPIRE_LINES, UMPIRE_SPELLINGS, BUILTIN, PARAM_KEYS } from "./lab-presets.js";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const log = (s) => { const el = $("log"); el.textContent += `[${new Date().toLocaleTimeString()}] ${s}\n`; el.scrollTop = el.scrollHeight; console.log("[voice-lab]", s); };
const clone = (o) => JSON.parse(JSON.stringify(o));
const STORE = "kokoroLab.profiles.v1";

// ---------------- engine ----------------
class Engine {
  constructor(threads) { this.threads = threads; this.seq = 0; this.wait = new Map(); this.chain = Promise.resolve(); this.info = null; }
  start(onProgress) {
    this.w = new Worker("lab-worker.js?" + new URLSearchParams({ threads: this.threads }), { type: "module" });
    return new Promise((res, rej) => {
      this.w.onerror = (e) => rej(new Error(e.message || "worker failed to start"));
      this.w.onmessage = (e) => {
        const m = e.data || {};
        if (m.t === "progress") onProgress && onProgress(m);
        else if (m.t === "ready") { this.info = m; res(m); }
        else if (m.t === "error") { const p = m.id && this.wait.get(m.id); if (p) { this.wait.delete(m.id); p.rej(new Error(m.error)); } else rej(new Error(m.error)); }
        else if (m.id) { const p = this.wait.get(m.id); this.wait.delete(m.id); p && p.res(m); }
      };
      this.w.postMessage({ t: "init" });
    });
  }
  call(msg) {   // one job at a time
    const run = () => new Promise((res, rej) => { const id = ++this.seq; this.wait.set(id, { res, rej }); this.w.postMessage(Object.assign({}, msg, { id })); });
    const p = this.chain.then(run, run); this.chain = p.catch(() => {}); return p;
  }
  stop() { if (this.w) this.w.terminate(); this.w = null; for (const p of this.wait.values()) p.rej(new Error("stopped")); this.wait.clear(); }
}
let eng = null, vocab = null, prosody = false;

async function load() {
  if (eng) eng.stop();
  eng = new Engine(+$("threads").value);
  $("engState").textContent = "loading…"; $("prog").style.width = "0"; setBusy(true);
  try {
    const info = await eng.start((p) => { if (p.total) $("prog").style.width = Math.round((100 * p.loaded) / p.total) + "%"; });
    $("prog").style.width = "100%";
    vocab = new Set([...info.vocab]); prosody = info.prosody;
    $("engState").innerHTML = `<span class="ok">ready</span> · fp32 · ${info.threads} thread${info.threads === 1 ? "" : "s"} · ${(info.ms / 1000).toFixed(1)} s`;
    $("prosodyNote").innerHTML = prosody
      ? `<span class="ok">Prosody controls on</span> (model_prosody.onnx). With every control at neutral it makes exactly what the stock model makes.`
      : `<span class="warn">Prosody controls off:</span> model_prosody.onnx isn't in the model cache. Voice blending, phoneme editing and the style row still work. To turn them on: <code>pip install onnx</code>, then <code>python make-prosody-model.py</code> in this folder, then Load again.`;
    log(`ready in ${info.ms} ms, ${info.threads} threads, prosody model: ${prosody ? "yes" : "no"}`);
  } catch (e) {
    $("engState").innerHTML = `<span class="bad">failed</span>`; log("failed: " + e.message); eng = null;
  }
  setBusy(false); paintDeliv(); paintToks();
}

// ---------------- state ----------------
const DEFAULT = { text: "You're out!", phonemes: "", base: "am_santa", second: "", mode: "prosody", strength: 0, speed: 1, row: "auto", pitchAll: 0, range: 1, energyAll: 0, durAll: 1, recipe: [], manual: {}, compare: { voice: "am_santa", speed: 1 } };
let S = clone(DEFAULT);
let phStale = true;          // the phonemes are from an older text (remake them before the next take)
let sel = [], selAnchor = null;

const kept = () => [...(S.phonemes || "")].filter((c) => !vocab || vocab.has(c)).join("");
function arrays() {
  const k = kept(), r = applyRecipe(k, S.recipe);
  for (const [i, m] of Object.entries(S.manual || {})) {
    if (i >= k.length) continue;
    r.dur[i] *= m.d ?? 1; r.pitch[i] += m.p ?? 0; r.energy[i] += m.e ?? 0;
  }
  return r;
}

// ---------------- controls ----------------
const sliders = {
  strength: (v) => (+v).toFixed(2), speed: (v) => (+v).toFixed(2) + "×", pitchAll: (v) => (v > 0 ? "+" : "") + (+v) + " st",
  range: (v) => "×" + (+v).toFixed(2), energyAll: (v) => (v > 0 ? "+" : "") + (+v).toFixed(2), durAll: (v) => "×" + (+v).toFixed(2),
  tDur: (v) => "×" + (+v).toFixed(2), tPitch: (v) => (v > 0 ? "+" : "") + (+v) + " st", tEnergy: (v) => (v > 0 ? "+" : "") + (+v).toFixed(2),
};
const showVal = (id) => { $(id + "V").textContent = sliders[id]($(id).value); };

function fillVoices() {
  const opts = VOICES.map(([v, n]) => `<option value="${v}">${esc(n)} · ${v}</option>`).join("");
  $("base").innerHTML = opts; $("cmpVoice").innerHTML = opts;
  $("second").innerHTML = `<option value="">(none)</option>` + opts;
}

function paint() {   // state → controls
  $("text").value = S.text; $("phon").value = S.phonemes;
  $("base").value = S.base; $("second").value = S.second || "";
  for (const r of document.querySelectorAll("input[name=mode]")) r.checked = r.value === S.mode;
  for (const k of ["strength", "speed", "pitchAll", "range", "energyAll", "durAll"]) { $(k).value = S[k]; showVal(k); }
  $("rowAuto").checked = S.row === "auto"; if (S.row !== "auto") $("row").value = S.row; $("row").disabled = S.row === "auto";
  $("cmpVoice").value = S.compare.voice; $("cmpSpeed").value = S.compare.speed;
  paintRules(); paintToks(); paintDeliv();
}

function readControls() {   // controls → state (everything except text/phonemes/recipe/manual, which update as typed)
  S.base = $("base").value; S.second = $("second").value;
  S.mode = document.querySelector("input[name=mode]:checked").value;
  for (const k of ["strength", "speed", "pitchAll", "range", "energyAll", "durAll"]) S[k] = +$(k).value;
  S.row = $("rowAuto").checked ? "auto" : Math.max(0, Math.min(509, +$("row").value | 0));
  S.compare = { voice: $("cmpVoice").value, speed: +$("cmpSpeed").value || 1 };
}

function paintDeliv() {
  const on = !!prosody;
  for (const el of $("deliv").querySelectorAll("input,select,button")) el.disabled = !on;
  $("delivState").textContent = eng && !on ? "(needs the prosody model copy, see Engine)" : "";
}

function paintRules() {
  const tb = $("rules").tBodies[0];
  tb.innerHTML = S.recipe.map((r, i) => `<tr data-i="${i}">
    <td><select data-k="target">${Object.entries(TARGETS).map(([k, v]) => `<option value="${k}"${k === r.target ? " selected" : ""}>${esc(v)}</option>`).join("")}</select></td>
    <td><input type="number" data-k="dur" step="0.05" min="0.2" max="5" value="${r.dur ?? 1}"></td>
    <td><input type="number" data-k="pitch" step="0.5" min="-12" max="12" value="${r.pitch ?? 0}"></td>
    <td><input type="number" data-k="pitchEnd" step="0.5" min="-12" max="12" value="${r.pitchEnd ?? ""}" placeholder="same"></td>
    <td><input type="number" data-k="energy" step="0.05" min="-2" max="5" value="${r.energy ?? 0}"></td>
    <td><button data-del>✕</button></td></tr>`).join("") || `<tr><td colspan="6" class="mute small">No rules.</td></tr>`;
  paintDeliv();
}

function paintToks() {
  const k = kept(), a = arrays(), box = $("toks");
  const dropped = [...(S.phonemes || "")].filter((c) => vocab && !vocab.has(c));
  $("phonNote").textContent = (dropped.length ? `Not in the model's alphabet, skipped: ${[...new Set(dropped)].join(" ")} · ` : "") + (k ? `${k.length} sounds` : "");
  box.innerHTML = [...k].map((c, i) => {
    const d = Math.min(1, Math.abs(a.dur[i] - 1) / 1.5), p = Math.min(1, Math.abs(a.pitch[i]) / 8), e = Math.min(1, Math.abs(a.energy[i]) / 1.5);
    return `<span class="t${c === " " ? " sp" : ""}${sel.includes(i) ? " sel" : ""}" data-i="${i}" title="#${i}  length ×${a.dur[i].toFixed(2)}  pitch ${a.pitch[i].toFixed(1)} st  energy ${a.energy[i] >= 0 ? "+" : ""}${a.energy[i].toFixed(2)}">${c === " " ? "␣" : esc(c)}<i class="d" style="transform:scaleX(${d})"></i><i class="p" style="transform:scaleX(${p})"></i><i class="e" style="transform:scaleX(${e})"></i></span>`;
  }).join("");
  const m = sel.length ? S.manual[sel[0]] || {} : {};
  $("tDur").value = m.d ?? 1; $("tPitch").value = m.p ?? 0; $("tEnergy").value = m.e ?? 0;
  ["tDur", "tPitch", "tEnergy"].forEach(showVal);
  $("selNote").textContent = sel.length ? `${sel.length} selected: ${sel.map((i) => k[i]).join("")}` : "Nothing selected: pick sounds above to edit them by hand.";
  const n = k.length; $("rowNote").textContent = `this line's own row: ${Math.min(Math.max(n, 0), 509)}`;
}

// ---------------- phonemes ----------------
async function phonemize(text, voice) { return (await eng.call({ t: "phonemize", text, voice })).phonemes; }
async function refreshPhonemes() {
  if (!eng) return;
  const before = kept();
  S.phonemes = await phonemize(S.text, S.base); phStale = false;
  if (kept().length !== before.length) { S.manual = {}; sel = []; }
  $("phon").value = S.phonemes; paintToks();
}

// ---------------- making takes ----------------
let A = null, B = null, takes = [], takeNo = 0;
function setBusy(b) { for (const id of ["makeAB", "makeB", "getPh", "load"]) $(id).disabled = b || (id !== "load" && !eng); }

function params() { readControls(); return Object.fromEntries(PARAM_KEYS.map((k) => [k, clone(S[k] ?? null)])); }
function settingsLabel(p) {
  const parts = [p.base];
  if (p.second && p.strength) parts.push(`${p.mode === "full" ? "whole" : p.mode === "prosody" ? "delivery" : "sound"} of ${p.second} ${p.strength}`);
  parts.push(`speed ${p.speed}`); if (p.row !== "auto" && p.row != null) parts.push(`row ${p.row}`);
  if (p.pitchAll) parts.push(`pitch ${p.pitchAll > 0 ? "+" : ""}${p.pitchAll} st`); if (p.range != null && p.range !== 1) parts.push(`range ×${p.range}`);
  if (p.energyAll) parts.push(`energy ${p.energyAll > 0 ? "+" : ""}${p.energyAll}`); if (p.durAll != null && p.durAll !== 1) parts.push(`length ×${p.durAll}`);
  if (p.recipe && p.recipe.length) parts.push(`${p.recipe.length} rule${p.recipe.length > 1 ? "s" : ""}`);
  if (p.manual && Object.keys(p.manual).length) parts.push(`${Object.keys(p.manual).length} hand edits`);
  return parts.join(" · ");
}

async function synth(job) {
  const r = await eng.call(Object.assign({ t: "synth" }, job));
  const pcm = new Float32Array(r.pcm), a = analyze(pcm, r.sr, r.f0 && r.f0.length ? r.f0 : null);
  return { pcm, sr: r.sr, ms: r.ms, row: r.row, a, frames: r.frames };
}

async function make(both) {
  if (!eng) return;
  readControls(); setBusy(true); $("makeState").textContent = "making…";
  try {
    if (phStale || !S.phonemes) await refreshPhonemes();
    const p = params(), arr = arrays();
    if (both) {
      const oph = await phonemize(S.text, S.compare.voice);
      const r = await synth({ phonemes: oph, base: S.compare.voice, speed: S.compare.speed, row: "auto" });
      A = Object.assign(r, { label: "A", text: S.text, params: { text: S.text, phonemes: oph, base: S.compare.voice, speed: S.compare.speed, row: "auto", original: true } });
      $("audA").src = URL.createObjectURL(new Blob([wav(r.pcm, r.sr)], { type: "audio/wav" }));
      $("statA").textContent = `${summary(r.a)} · row ${r.row} · made in ${r.ms} ms`;
    }
    const r = await synth({ phonemes: S.phonemes, base: S.base, second: S.second, mode: S.mode, strength: S.strength, speed: S.speed, row: S.row,
      pitchAll: S.pitchAll, range: S.range, energyAll: S.energyAll, durAll: S.durAll, dur: arr.dur, pitch: arr.pitch, energy: arr.energy });
    B = Object.assign(r, { label: "B", text: S.text, params: p });
    $("audB").src = URL.createObjectURL(new Blob([wav(r.pcm, r.sr)], { type: "audio/wav" }));
    $("statB").textContent = `${summary(r.a)} · row ${r.row} · made in ${r.ms} ms`;
    paintPlot();
    for (const id of ["wavA", "keepA"]) $(id).disabled = !A;
    for (const id of ["wavB", "keepB", "zipAB"]) $(id).disabled = !B;
    $("makeState").textContent = "";
    if ($("autoplay").checked) {
      if (both && A) { const aa = $("audA"); aa.onended = () => { aa.onended = null; setTimeout(() => $("audB").play(), 350); }; aa.play().catch(() => {}); }
      else $("audB").play().catch(() => {});
    }
    log(`made: ${settingsLabel(p)} · ${S.phonemes}`);
  } catch (e) { $("makeState").innerHTML = `<span class="bad">${esc(e.message.split("\n")[0])}</span>`; log("error: " + e.message); }
  setBusy(false);
}

function paintPlot() {
  const css = getComputedStyle(document.documentElement);
  const t = [];
  if (A) t.push({ a: A.a, color: css.getPropertyValue("--a").trim() });
  if (B) t.push({ a: B.a, color: css.getPropertyValue("--b").trim() });
  if (t.length) plot($("plot"), t);
}

const slug = (s, n) => String(s || "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, n);
const fname = (t, n) => `${String(n).padStart(2, "0")}-${t.label === "A" ? "original" : slug(t.params.profile, 24) || "modified"}-${t.params.base}-${slug(t.text, 32) || "line"}.wav`;
function keep(t) {
  if (!t) return;
  const n = ++takeNo, row = { n, ...t, name: fname(t, n) };
  takes.push(row);
  const tr = document.createElement("tr");
  const url = URL.createObjectURL(new Blob([wav(t.pcm, t.sr)], { type: "audio/wav" }));
  tr.innerHTML = `<td>${n}${t.label === "A" ? " (A)" : ""}</td><td>${esc(t.text)}<div class="mute small" style="font-family:ui-monospace,monospace">${esc(t.params.phonemes || "")}</div></td>
    <td class="small">${esc(t.params.original ? `original: ${t.params.base} speed ${t.params.speed}` : settingsLabel(t.params))}</td><td class="small">${esc(summary(t.a))}</td>
    <td><audio controls src="${url}" style="width:220px"></audio></td><td><button data-wav>WAV</button>${t.params.original ? "" : " <button data-use>Use</button>"}</td>`;
  tr.querySelector("[data-wav]").onclick = () => download(new Blob([wav(t.pcm, t.sr)], { type: "audio/wav" }), row.name);
  const u = tr.querySelector("[data-use]"); if (u) u.onclick = () => { setState(t.params); log(`settings of take ${n} loaded`); };
  $("takes").tBodies[0].appendChild(tr);
  $("takesZip").disabled = false;
}

function stats(a) { const r = (x, d = 1) => (Number.isFinite(x) ? +x.toFixed(d) : null); return { seconds: r(a.seconds, 2), pitchMedianHz: r(a.f0Median, 0), pitchLowHz: r(a.f0Low, 0), pitchHighHz: r(a.f0High, 0), pitchRangeSemitones: r(a.f0RangeSt), speechLoudnessDb: r(a.speechRmsDb), peakDb: r(a.peakDb), pitchFrom: a.pitchFrom }; }
const exportInfo = () => ({ tool: "Kokoro voice lab", model: "onnx-community/Kokoro-82M-v1.0-ONNX fp32" + (prosody ? " + prosody inputs (make-prosody-model.py)" : ""), made: new Date().toISOString() });

// ---------------- profiles ----------------
const saved = () => { try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (_) { return []; } };
const store = (list) => { try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (e) { log("couldn't save profiles in this browser: " + e.message); } };
function fillProfiles(selectName) {
  const groups = {};
  BUILTIN.forEach((p, i) => (groups[p.group] = groups[p.group] || []).push(`<option value="b${i}">${esc(p.name)}</option>`));
  const mine = saved();
  let h = Object.entries(groups).map(([g, o]) => `<optgroup label="${esc(g)}">${o.join("")}</optgroup>`).join("");
  if (mine.length) h += `<optgroup label="Saved here">${mine.map((p, i) => `<option value="s${i}">${esc(p.name)}</option>`).join("")}</optgroup>`;
  $("prof").innerHTML = h;
  if (selectName) { const i = mine.findIndex((p) => p.name === selectName); if (i >= 0) $("prof").value = "s" + i; }
  profNote();
}
const picked = () => { const v = $("prof").value; return v[0] === "b" ? BUILTIN[+v.slice(1)] : saved()[+v.slice(1)]; };
function profNote() { const p = picked(); $("profNote").textContent = p ? (p.note || "") + (p.saved ? ` Saved ${new Date(p.saved).toLocaleString()}.` : "") : ""; $("profDel").disabled = !p || $("prof").value[0] === "b"; }

function setState(p, keepLine = false) {
  const line = { text: S.text, phonemes: S.phonemes, manual: S.manual };
  S = Object.assign(clone(DEFAULT), clone(p));
  S.compare = Object.assign({ voice: S.base, speed: S.speed }, p.compare || {});
  S.profile = p.name || p.profile || "";
  if (keepLine) Object.assign(S, line, { manual: {} });
  if (!S.manual) S.manual = {};
  phStale = !S.phonemes; sel = [];
  paint();
  if (phStale && eng) refreshPhonemes();
}

// ---------------- wiring ----------------
function wire() {
  $("load").onclick = load;
  for (const t of UMPIRE_LINES) { const b = document.createElement("button"); b.textContent = t; b.onclick = () => setText(t); $("lines").appendChild(b); }
  for (const t of UMPIRE_SPELLINGS) { const b = document.createElement("button"); b.textContent = t; b.onclick = () => setText(t); $("spellings").appendChild(b); }
  $("text").oninput = () => { S.text = $("text").value; phStale = true; };
  $("text").onchange = () => { if (eng) refreshPhonemes(); };
  $("getPh").onclick = () => { readControls(); S.text = $("text").value; refreshPhonemes(); };
  $("phon").oninput = () => { const before = kept().length; S.phonemes = $("phon").value; phStale = false; if (kept().length !== before) { S.manual = {}; sel = []; } paintToks(); };
  for (const k of ["strength", "speed", "pitchAll", "range", "energyAll", "durAll"]) $(k).oninput = () => { showVal(k); readControls(); };
  for (const id of ["base", "second", "cmpVoice", "cmpSpeed", "row"]) $(id).onchange = () => readControls();
  $("base").addEventListener("change", () => { if ($("cmpVoice").dataset.touched !== "1") { $("cmpVoice").value = $("base").value; readControls(); } });
  $("cmpVoice").addEventListener("change", () => { $("cmpVoice").dataset.touched = "1"; });
  for (const r of document.querySelectorAll("input[name=mode]")) r.onchange = readControls;
  $("rowAuto").onchange = () => { $("row").disabled = $("rowAuto").checked; readControls(); };

  // recipe table
  $("addRule").onclick = () => { S.recipe.push({ target: "lastStressed", dur: 1.5, pitch: 2, pitchEnd: "", energy: 0.3 }); paintRules(); paintToks(); };
  $("rules").addEventListener("input", (e) => {
    const tr = e.target.closest("tr[data-i]"); if (!tr) return;
    const r = S.recipe[+tr.dataset.i], k = e.target.dataset.k; if (!r || !k) return;
    r[k] = k === "target" ? e.target.value : e.target.value === "" ? "" : +e.target.value;
    paintToks();
  });
  $("rules").addEventListener("click", (e) => { if (e.target.dataset.del == null) return; const tr = e.target.closest("tr[data-i]"); S.recipe.splice(+tr.dataset.i, 1); paintRules(); paintToks(); });

  // per-sound editing
  $("toks").addEventListener("click", (e) => {
    const t = e.target.closest(".t"); if (!t || !prosody) return;
    const i = +t.dataset.i;
    if (e.shiftKey && selAnchor != null) { const [a, b] = [Math.min(selAnchor, i), Math.max(selAnchor, i)]; sel = Array.from({ length: b - a + 1 }, (_, k) => a + k); }
    else if (e.ctrlKey || e.metaKey) { sel = sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]; selAnchor = i; }
    else { sel = sel.length === 1 && sel[0] === i ? [] : [i]; selAnchor = i; }
    paintToks();
  });
  const edit = (id, key) => { $(id).oninput = () => { showVal(id); for (const i of sel) { const m = (S.manual[i] = S.manual[i] || {}); m[key] = +$(id).value; if ((m.d ?? 1) === 1 && !m.p && !m.e) delete S.manual[i]; } paintToks(); }; };
  edit("tDur", "d"); edit("tPitch", "p"); edit("tEnergy", "e");
  $("tClear").onclick = () => { S.manual = {}; sel = []; paintToks(); };

  $("makeAB").onclick = () => make(true);
  $("makeB").onclick = () => make(false);
  document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !$("makeAB").disabled) { e.preventDefault(); make(true); } });
  $("wavA").onclick = () => A && download(new Blob([wav(A.pcm, A.sr)], { type: "audio/wav" }), fname(A, "A"));
  $("wavB").onclick = () => B && download(new Blob([wav(B.pcm, B.sr)], { type: "audio/wav" }), fname(B, "B"));
  $("keepA").onclick = () => keep(A); $("keepB").onclick = () => keep(B);
  $("zipAB").onclick = () => {
    const files = [];
    if (A) files.push({ name: "A-original.wav", data: wav(A.pcm, A.sr) });
    files.push({ name: "B-modified.wav", data: wav(B.pcm, B.sr) });
    const s = { ...exportInfo(), original: A && { settings: A.params, measured: stats(A.a) }, modified: { settings: B.params, measured: stats(B.a) } };
    files.push({ name: "settings.json", data: new TextEncoder().encode(JSON.stringify(s, null, 2)) });
    download(zip(files), "voice-lab-AB.zip");
  };
  $("takesZip").onclick = () => {
    const files = takes.map((t) => ({ name: t.name, data: wav(t.pcm, t.sr) }));
    const s = { ...exportInfo(), takes: takes.map((t) => ({ file: t.name, text: t.text, settings: t.params, measured: stats(t.a) })) };
    files.push({ name: "takes.json", data: new TextEncoder().encode(JSON.stringify(s, null, 2)) });
    download(zip(files), "voice-lab-takes.zip");
  };
  $("takesClear").onclick = () => { takes = []; $("takes").tBodies[0].innerHTML = ""; $("takesZip").disabled = true; };

  // profiles
  $("prof").onchange = profNote;
  $("profLoad").onclick = () => { const p = picked(); if (p) { setState(p); log(`profile loaded: ${p.name}`); } };
  $("profApply").onclick = () => { const p = picked(); if (p) { setState(p, true); log(`profile applied to this line: ${p.name}`); } };
  $("profSave").onclick = () => {
    const name = prompt("Name for this profile:", picked()?.name || ""); if (!name) return;
    const list = saved().filter((p) => p.name !== name);
    list.push(Object.assign({ name, saved: Date.now(), note: "" }, params())); store(list); fillProfiles(name); log(`profile saved: ${name}`);
  };
  $("profDel").onclick = () => { const v = $("prof").value; if (v[0] !== "s") return; const list = saved(); const [p] = list.splice(+v.slice(1), 1); store(list); fillProfiles(); log(`profile deleted: ${p && p.name}`); };
  $("profExport").onclick = () => download(new Blob([JSON.stringify({ ...exportInfo(), profiles: saved().length ? saved() : [Object.assign({ name: "current" }, params())] }, null, 2)], { type: "application/json" }), "voice-lab-profiles.json");
  $("profImport").onchange = async () => {
    const f = $("profImport").files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()), inc = j.profiles || (Array.isArray(j) ? j : j.settings ? [j.settings] : j.modified ? [Object.assign({ name: "imported take" }, j.modified.settings)] : [j]);
      const list = saved(); for (const p of inc) { const name = p.name || "imported"; const i = list.findIndex((x) => x.name === name); if (i >= 0) list.splice(i, 1); list.push(Object.assign({ name, saved: Date.now() }, p)); }
      store(list); fillProfiles(inc[0] && inc[0].name); log(`imported ${inc.length} profile${inc.length === 1 ? "" : "s"}`);
    } catch (e) { log("import failed: " + e.message); }
    $("profImport").value = "";
  };
  window.addEventListener("resize", paintPlot);
}

function setText(t) { S.text = t; $("text").value = t; phStale = true; if (eng) refreshPhonemes(); }

fillVoices(); wire(); fillProfiles(); paint(); setBusy(false);
for (const id of ["wavA", "keepA", "wavB", "keepB", "zipAB"]) $(id).disabled = true;
load().then(() => refreshPhonemes());

// for scripted runs (Playwright): KL.set({...}), KL.make(true), KL.state()
window.KL = { set: (p) => setState(p), make, state: () => clone(S), takes: () => takes, keep: (w) => keep(w === "A" ? A : B), ready: () => !!(eng && eng.info), A: () => A, B: () => B };
