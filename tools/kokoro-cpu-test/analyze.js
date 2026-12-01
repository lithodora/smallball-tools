// Kokoro voice lab: simple measurements of a made line, so changes can be seen as well as heard.
// Pitch: YIN every 10 ms (60–500 Hz). Loudness: RMS every 10 ms. Good enough to compare two takes of
// the same line from the same model; it isn't a lab-grade pitch tracker.
// modelF0: the pitch curve the model itself used (prosody model copy only; one value per 300 samples). When given,
// it's used instead of the YIN estimate, which can't follow very breathy or very high voices well.
export function analyze(pcm, sr = 24000, modelF0 = null) {
  const hop = Math.round(sr * 0.01), win = Math.round(sr * 0.04), minLag = Math.floor(sr / 500), maxLag = Math.ceil(sr / 60);
  let peak = 0, sum = 0;
  for (let i = 0; i < pcm.length; i++) { const a = Math.abs(pcm[i]); if (a > peak) peak = a; sum += pcm[i] * pcm[i]; }
  const rmsAll = Math.sqrt(sum / Math.max(1, pcm.length));
  const f0 = [], rms = [], cm = new Float32Array(maxLag + 2);
  for (let s = 0; s + win + maxLag < pcm.length; s += hop) {
    let e = 0;
    for (let i = 0; i < win; i++) e += pcm[s + i] * pcm[s + i];
    const r = Math.sqrt(e / win);
    rms.push(r);
    if (r < 0.005 || modelF0) { f0.push(0); continue; }
    // YIN: cumulative-mean-normalised difference; the first dip under 0.2 (followed to its bottom) is the period
    let run = 0, lag = 0, bestV = 1, bestL = 0;
    for (let tau = 1; tau <= maxLag; tau++) {
      let d = 0;
      for (let i = 0; i < win; i++) { const x = pcm[s + i] - pcm[s + i + tau]; d += x * x; }
      run += d;
      cm[tau] = (d * tau) / (run || 1);
    }
    for (let tau = minLag; tau <= maxLag; tau++) {
      if (cm[tau] < bestV) { bestV = cm[tau]; bestL = tau; }
      if (!lag && cm[tau] < 0.2) { lag = tau; while (lag < maxLag && cm[lag + 1] < cm[lag]) lag++; break; }
    }
    if (!lag && bestV < 0.45) lag = bestL;
    f0.push(lag ? sr / lag : 0);
  }
  let F = f0, fhop = 0.01;
  if (modelF0) { F = modelF0.map((x) => (x > 40 ? x : 0)); fhop = 300 / sr; }
  const v = F.filter((x) => x > 0).sort((a, b) => a - b);
  const q = (p) => (v.length ? v[Math.min(v.length - 1, Math.floor(p * v.length))] : 0);
  const db = (x) => (x > 0 ? 20 * Math.log10(x) : -Infinity);
  const loud = rms.filter((x) => x >= 0.02);
  return {
    seconds: pcm.length / sr, peakDb: db(peak), rmsDb: db(rmsAll),
    speechRmsDb: db(Math.sqrt(loud.reduce((s, x) => s + x * x, 0) / Math.max(1, loud.length))),
    f0Median: q(0.5), f0Low: q(0.05), f0High: q(0.95), f0RangeSt: v.length ? 12 * Math.log2(q(0.95) / q(0.05)) : 0,
    voicedSeconds: v.length * fhop, f0: F, fhop, rms, hop: 0.01, pitchFrom: modelF0 ? "model" : "estimate",
  };
}

// one line of numbers for a take
export function summary(a) {
  const r = (x, d = 0) => (Number.isFinite(x) ? x.toFixed(d) : "—");
  return `${r(a.seconds, 2)} s · pitch ${r(a.f0Median)} Hz (${r(a.f0Low)}–${r(a.f0High)}, ${r(a.f0RangeSt, 1)} semitones) · loudness ${r(a.speechRmsDb, 1)} dB, peak ${r(a.peakDb, 1)} dB`;
}

// pitch (lines) and loudness (shaded) of up to two takes on one canvas
export function plot(canvas, takes) {
  const dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const g = canvas.getContext("2d"); g.scale(dpr, dpr); g.clearRect(0, 0, w, h);
  const css = getComputedStyle(canvas), mute = css.getPropertyValue("--mute") || "#888";
  const maxT = Math.max(0.5, ...takes.map((t) => t.a.seconds));
  const lo = 60, hi = 500, y = (hz) => h - 14 - ((Math.log(hz) - Math.log(lo)) / (Math.log(hi) - Math.log(lo))) * (h - 24);
  g.font = "10px system-ui"; g.fillStyle = mute; g.strokeStyle = mute; g.globalAlpha = 0.35; g.lineWidth = 1;
  for (const hz of [80, 120, 200, 300, 450]) { g.beginPath(); g.moveTo(28, y(hz)); g.lineTo(w, y(hz)); g.stroke(); g.globalAlpha = 0.8; g.fillText(hz + " Hz", 0, y(hz) + 3); g.globalAlpha = 0.35; }
  for (let s = 0; s <= maxT; s += 0.5) { const x = 28 + (s / maxT) * (w - 30); g.globalAlpha = 0.8; g.fillText(s.toFixed(1) + "s", x, h - 2); g.globalAlpha = 0.35; }
  g.globalAlpha = 1;
  for (const t of takes) {
    const X = (i, hop = t.a.hop) => 28 + ((i * hop) / maxT) * (w - 30);
    g.fillStyle = t.color; g.globalAlpha = 0.18;
    t.a.rms.forEach((r, i) => { const bh = Math.min(1, r / 0.3) * (h - 24); g.fillRect(X(i), h - 14 - bh, Math.max(1, X(1) - X(0)), bh); });
    g.globalAlpha = 1; g.strokeStyle = t.color; g.lineWidth = 2; g.beginPath();
    let on = false;
    t.a.f0.forEach((f, i) => { if (f > 0) { const yy = y(Math.min(hi, Math.max(lo, f))); on ? g.lineTo(X(i, t.a.fhop), yy) : g.moveTo(X(i, t.a.fhop), yy); on = true; } else on = false; });
    g.stroke();
  }
}
