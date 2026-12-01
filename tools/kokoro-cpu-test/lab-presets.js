// Kokoro voice lab: delivery recipes (rules that turn into per-phoneme duration / pitch / energy) and the built-in
// starting points. These are experiments to listen to, not approved voices.

// Phonemes come from eSpeak (IPA). ˈ marks the syllable with main stress, ˌ secondary stress, ː a long sound.
const VOWEL = new Set([..."aeiouyæɑɐɒɔəɛɜɪʊʌʏøœɤɯɵɘɞɚɝᵻᵊɨʉː", ..."AIOQWY"]);
const PUNCT = new Set([..."!?.,;:…—–-"]);
export const isVowel = (c) => VOWEL.has(c);
export const isPause = (c) => PUNCT.has(c);
const isLetter = (c) => c !== " " && c !== "ˈ" && c !== "ˌ" && !PUNCT.has(c) && c !== '"';

// where each stressed syllable is: { mark, onset: [i...], nucleus: [i...] } (indexes into the phoneme string)
function stresses(ph) {
  const out = [];
  for (let i = 0; i < ph.length; i++) {
    if (ph[i] !== "ˈ") continue;
    const onset = [];
    for (let j = i - 1; j >= 0 && isLetter(ph[j]) && !isVowel(ph[j]); j--) onset.unshift(j);   // consonants just before ˈ
    let j = i + 1;
    while (j < ph.length && isLetter(ph[j]) && !isVowel(ph[j])) onset.push(j++);                  // or just after it
    const nucleus = [];
    while (j < ph.length && isVowel(ph[j])) nucleus.push(j++);
    if (nucleus.length) out.push({ mark: i, onset, nucleus });
  }
  return out;
}
// the last vowel run before each pause (or the end): phrase-final syllables
function finals(ph) {
  const out = [];
  let last = null, run = null;
  for (let i = 0; i <= ph.length; i++) {
    const c = ph[i];
    if (i < ph.length && isVowel(c)) { if (!run) run = []; run.push(i); continue; }
    if (run) { last = run; run = null; }
    if (i === ph.length || isPause(c)) { if (last) out.push(last); last = null; }
  }
  return out;
}

export const TARGETS = {
  all: "every sound",
  stressed: "every stressed vowel",
  firstStressed: "first stressed vowel",
  lastStressed: "last stressed vowel",
  onsets: "consonants starting stressed syllables (attack)",
  finals: "last vowel of each phrase",
  pauses: "punctuation (pauses)",
};

// groups of phoneme indexes a rule acts on; pitch/pitchEnd sweep across each group (a contour within a vowel)
function groups(ph, target) {
  const st = stresses(ph);
  switch (target) {
    case "all": return [[...ph].map((_, i) => i)];
    case "stressed": return st.map((s) => s.nucleus);
    case "firstStressed": return st.length ? [st[0].nucleus] : [];
    case "lastStressed": return st.length ? [st[st.length - 1].nucleus] : [];
    case "onsets": return st.map((s) => s.onset).filter((g) => g.length);
    case "finals": return finals(ph);
    case "pauses": return [...ph].map((c, i) => (isPause(c) ? [i] : null)).filter(Boolean);
    default: return [];
  }
}

// recipe: [{ target, dur (×), pitch (semitones), pitchEnd (semitones, optional), energy (+) }]
// → { dur[], pitch[], energy[] } one per phoneme character
export function applyRecipe(ph, recipe) {
  const n = ph.length, dur = new Array(n).fill(1), pitch = new Array(n).fill(0), energy = new Array(n).fill(0);
  for (const r of recipe || []) {
    for (const g of groups(ph, r.target)) {
      g.forEach((i, k) => {
        const f = g.length > 1 ? k / (g.length - 1) : 0, p0 = +r.pitch || 0, p1 = r.pitchEnd == null || r.pitchEnd === "" ? p0 : +r.pitchEnd;
        dur[i] *= r.dur == null || r.dur === "" ? 1 : +r.dur;
        pitch[i] += p0 + (p1 - p0) * f;
        energy[i] += +r.energy || 0;
      });
    }
  }
  return { dur, pitch, energy };
}

export const UMPIRE_LINES = ["Ball!", "Strike!", "Strike three!", "Out!", "You're out!", "He's out!", "Safe!", "Foul ball!", "Fair ball!", "Time!", "Play ball!"];
// spellings that change the phonemes themselves (eSpeak reads them differently)
export const UMPIRE_SPELLINGS = ["Stee-rike!", "Steee-rike three!", "Yer out!", "Ouuut!", "Hee's outta there!", "Saaafe!", "Fowl ball!", "Steerike!"];

const base = { base: "am_santa", second: "", mode: "prosody", strength: 0, speed: 1, row: "auto", pitchAll: 0, range: 1, energyAll: 0, durAll: 1, recipe: [], compare: { voice: "am_santa", speed: 1 } };
const mack = { ...base, base: "am_michael", speed: 1.1, compare: { voice: "am_michael", speed: 1.1 } };
const MACK_LINE = "Way back... and outta here! Kowalski! That's three runs!";

// Built-in starting points. "row": which length row of the voice pack to use; short calls pick a short-utterance
// row, and for Santa those are high and sing-song (the "ho ho ho" side of the voice). Longer rows sound flatter and lower.
export const BUILTIN = [
  { group: "Umpire (am_santa)", name: "Santa, as is", text: "You're out!", ...base, note: "The stock voice: kokoro-js picks the style row by phoneme count." },
  { group: "Umpire (am_santa)", name: "Santa, steady row", text: "You're out!", ...base, row: 120, note: "Same voice, a style row meant for longer lines: lower and less sing-song." },
  { group: "Umpire (am_santa)", name: "Projected call", text: "You're out!", ...base, row: 120, range: 1.3, energyAll: 0.2,
    recipe: [{ target: "onsets", dur: 0.75, pitch: 0, energy: 0.5 }, { target: "lastStressed", dur: 1.7, pitch: 3, pitchEnd: -1, energy: 0.6 }],
    note: "Clipped, loud consonant onsets; the last stressed vowel held, raised and falling." },
  { group: "Umpire (am_santa)", name: "Drawn-out OUT", text: "You're out!", ...base, row: 120, speed: 0.95, range: 1.4,
    recipe: [{ target: "lastStressed", dur: 2.6, pitch: 4, pitchEnd: -3, energy: 0.6 }, { target: "onsets", dur: 0.8, energy: 0.3 }],
    note: "The classic long call: 'ouuut' rising then dropping." },
  { group: "Umpire (am_santa)", name: "Bark", text: "Strike three!", ...base, row: 120, speed: 1.15, range: 1.2,
    recipe: [{ target: "onsets", dur: 0.6, energy: 0.8 }, { target: "stressed", dur: 1.1, pitch: 2, pitchEnd: -3, energy: 0.8 }],
    note: "Short and punchy: hard attack, falling stressed vowels." },
  { group: "Umpire (am_santa)", name: "Low and gruff", text: "Strike three!", ...base, row: 120, pitchAll: -3, range: 1.2, second: "am_onyx", mode: "prosody", strength: 0.4,
    recipe: [{ target: "onsets", dur: 0.7, energy: 0.5 }, { target: "lastStressed", dur: 1.6, pitch: 2, pitchEnd: -2, energy: 0.5 }],
    note: "Santa's timbre, partly Onyx's timing and pitch habits, three semitones lower." },
  { group: "Radio: Mack (am_michael 1.1)", name: "Mack · Calm", text: MACK_LINE, ...mack, speed: 1.0, pitchAll: -1, range: 0.7, energyAll: -0.3,
    note: "Slower, flatter, softer." },
  { group: "Radio: Mack (am_michael 1.1)", name: "Mack · Normal", text: MACK_LINE, ...mack, note: "The radio's Mack today." },
  { group: "Radio: Mack (am_michael 1.1)", name: "Mack · Excited", text: MACK_LINE, ...mack, speed: 1.18, pitchAll: 2, range: 1.4, energyAll: 0.3,
    recipe: [{ target: "stressed", pitch: 1, energy: 0.3 }, { target: "pauses", dur: 0.7 }],
    note: "Faster, higher, wider pitch, shorter pauses." },
  { group: "Radio: Mack (am_michael 1.1)", name: "Mack · Dramatic", text: MACK_LINE, ...mack, speed: 1.0, range: 1.5,
    recipe: [{ target: "lastStressed", dur: 1.6, pitch: 2, pitchEnd: -2, energy: 0.4 }, { target: "finals", dur: 1.3 }, { target: "pauses", dur: 1.6 }],
    note: "Longer pauses, held phrase ends, a big fall at the end." },
];

// the parameters that make a take (what's saved and exported)
export const PARAM_KEYS = ["profile", "text", "phonemes", "base", "second", "mode", "strength", "speed", "row", "pitchAll", "range", "energyAll", "durAll", "recipe", "manual", "compare"];
