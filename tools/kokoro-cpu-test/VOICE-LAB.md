# Kokoro voice lab: findings (2026-12-01)

Phase 2 of the Kokoro investigation: can the Enhanced voice (Kokoro-82M v1.0, fp32, the same model and voices the
Club Kit uses) sound like an umpire calling "OUT!", and can a Radio announcer get Calm / Normal / Excited / Dramatic
deliveries while still sounding like himself? Nothing in the Club Kit or the production Radio was changed.

**What was measured and what wasn't.** I can't listen. Every number below was measured (pitch from the model's own
pitch curve, loudness from the audio), in the cloud container, on the stand-in fp32 file described in `FINDINGS.md`.
**Whether a take sounds like an umpire is your call**: the candidate WAVs are for that. The page is built so you can
repeat and change everything on your PC.

## How to run it

1. `python serve.py` as before, then open <http://127.0.0.1:8787/lab.html> (or the link at the top of the test page).
2. For the timing / pitch / energy controls, once: `pip install onnx`, then `python make-prosody-model.py`. It needs the
   fp32 model in `hf-cache` (it's there if you ran the fp32 benchmark). It writes `model_prosody.onnx` next to it. Without
   it, the lab still does voice blending, phoneme editing and the style row; the delivery panel stays greyed out.

## How the voice is fed to the model (checked)

* The ONNX model takes three inputs: `input_ids` (int64 `[1, T]`, one id per phoneme character, with a `0` pad at both
  ends), `style` (float32 `[1, 256]`) and `speed` (float32 `[1]`). ONNX Runtime gets exactly that from transformers.js;
  nothing else is passed.
* A voice file (`voices/<id>.bin`) is **510 rows × 256** float32. kokoro-js picks **one row**: row = number of phonemes
  (pads excluded), capped at 509. So "Out!" (5 phonemes) and a 60-phoneme sentence use different rows of the same voice.
* **Numbers 0–127 go only to the decoder** (the sound of the voice: timbre, formants). **Numbers 128–255 go only to the
  prosody predictor** (how long each phoneme lasts, the pitch curve, the energy curve). Checked by swapping halves between
  Michael and Santa on the same line: the pitch mean, pitch spread, frame count and energy curve followed the 128–255
  half exactly (Michael timbre + Santa half: 200.1 Hz, 81 frames, identical to Santa; Santa timbre + Michael half:
  identical to Michael).
* **Blending is done per row, in the lab's worker**: both voices' whole files are mixed for the row the line will use,
  so blends follow the length rows correctly. Modes: whole voice, delivery half only (128–255), sound half only (0–127).

## What changes delivery, what changes identity, what isn't supported

| Lever | What it really does | Changes delivery? | Changes identity? |
|---|---|---|---|
| **Style row** (lab: "Style row") | Rows for short lines and long lines differ a lot (Santa: row 5 vs 20 similarity 0.97, 20 vs 100: 0.84, 5 vs 300: 0.49). For Santa, **short rows are high and sing-song**: "Out!" on row 5 has a pitch peak of 374 Hz; row 60 peaks at 271 Hz, row 200 at 194 Hz (model's own pitch). | **Yes, strongly**, and it's free (no model change). | A little (it's still Santa's timbre half, but from another row). |
| **Pitch shift / range** (prosody model) | Moves or widens/flattens the model's own pitch curve before the decoder. Exact: the curve the decoder gets is the one drawn on the page. | **Yes.** Range is the clearest "flat ↔ animated" control. | Shifts over ±4 semitones start to change the perceived person. |
| **Duration per phoneme** (prosody model) | Multiplies each phoneme's predicted length. Held vowels ("ouuut"), clipped consonants, longer or shorter pauses (on punctuation). | **Yes.** | No. |
| **Pitch per phoneme** (prosody model) | Contours inside a word: rise-fall on the held vowel, a drop at the end. | **Yes.** | No. |
| **Energy** (prosody model) | Adds to the model's energy curve. **Weak**: +2 on every phoneme made Santa only 0.7 dB louder and a little brighter (spectral centroid 2115 → 2208 Hz). It is not a volume knob and doesn't create shouting. | Slightly (breath/brightness). | No. |
| **Delivery-half blend** (128–255 from another voice) | Gives the base voice another voice's timing and pitch habits. Because pitch level lives in this half, it **also moves the pitch level**: Michael's sound with Heart's delivery half went to 204 Hz. | Yes, but it's not "emotion": it's another speaker's habits. | Partly: pitch level is part of how a voice is recognised. |
| **Sound-half / whole-voice blend** | Mixes timbres. | Whole: yes; sound half: no. | **Yes**: this is the identity control. |
| **Speed** | One global time scale. | Yes, crudely. | No. |
| **Spelling / punctuation** | eSpeak turns "Stee-rike!", "Ouuut!", "Yer out!" into different phonemes; "." vs "!" changes the curve ("Out." is flatter than "Out!"). Capitals and "!!!" change nothing (same phonemes). | A little. | No. |
| **Phoneme editing** | The lab sends the phonemes you type: move the stress mark ˈ, add ː (long), change a vowel. | Yes (emphasis, pronunciation). | No. |
| Shouting, strain, rasp, real loudness | **Not supported.** Kokoro was trained on calm read speech; nothing in its inputs or its internal curves produces a raised, strained voice. Extreme pitch or energy values just sound synthetic. | | |
| Emotion labels | **Not supported.** There is no emotion input; "excited" can only be built from pitch, range, timing and pauses. | | |

**Direct pitch/energy/duration control needs a changed ONNX graph.** The stock export only exposes `speed`. The
predicted durations, pitch curve and energy curve exist inside the graph (`/encoder/predictor/ReduceSum`, the F0 and
energy `Squeeze` outputs), so `make-prosody-model.py` adds four inputs that scale/shift them (`dur_scale`,
`pitch_scale`, `energy_add` per phoneme, `f0_range`) plus three outputs for the page's plots. No retraining, same
weights; with neutral values the output equals the stock model's (largest sample difference 1.3e-6). It's a 326 MB
second copy of the model, so for production it would need a decision: ship a second model, or patch the graph in the
browser when the model loads.

## Umpire on Santa: candidates

`samples/voice-lab-candidates.zip` (with `takes.json`, which has every setting and measurement): "Strike three!",
"You're out!" and "Safe!" in six deliveries, plus three respellings. Median pitch from the model's curve:

| Delivery (built-in profile) | Strike three! | You're out! | Safe! | What it is |
|---|---|---|---|---|
| Santa, as is (what the kit would make) | 229 Hz, 1.35 s | 227 Hz, 0.97 s | 263 Hz, 0.82 s | short-line rows: high, sing-song |
| Santa, steady row (row 120) | 128 Hz, 1.32 s | 128 Hz, 0.97 s | 108 Hz, 0.78 s | same voice, lower and flatter |
| Projected call | 132 Hz, 1.45 s | 126 Hz, 1.10 s | 112 Hz, 0.90 s | clipped loud onsets; last stressed vowel held ×1.7, +3 → −1 st |
| Drawn-out OUT | 162 Hz, 1.75 s | 141 Hz, 1.30 s | 127 Hz, 1.13 s | held ×2.6, rising then falling (+4 → −3 st) |
| Bark | 141 Hz, 1.05 s | 132 Hz, 0.90 s | 107 Hz, 0.68 s | fast, hard attack, falling stressed vowels |
| Low and gruff | 96 Hz, 1.68 s | 99 Hz, 1.18 s | 92 Hz, 1.02 s | −3 st, Onyx's delivery half at 0.4 |

**The single biggest finding for the umpire: the stock Santa sounds the way it does on short calls because of the style
row, not the voice.** The kit picks the row from the phoneme count, so every umpire call lands on Santa's high,
sing-song short-line rows (median 227–263 Hz). A longer-line row (120) brings it down to ~110–130 Hz with no model change
at all. That alone may be most of the "too conversational / not an umpire" problem; it's worth listening to the
"steady row" takes first. If it is, the production change is tiny: use a fixed row for umpire calls.

## Radio: Mack (am_michael, speed 1.1) in four moods

Same timbre in all four; only speed, pitch, range, energy and pauses change. Two lines (home run call and a double):

| Profile | Home run call | Double | Settings |
|---|---|---|---|
| Calm | 107 Hz, range 8 st, 4.08 s | 106 Hz, 8.1 st, 5.0 s | speed 1.0, −1 st, range ×0.7, energy −0.3 |
| Normal (today's Mack) | 113 Hz, 11.3 st, 3.88 s | 111 Hz, 11.7 st, 4.72 s | |
| Excited | 126 Hz, 14.5 st, 3.67 s | 120 Hz, 15.6 st, 4.3 s | speed 1.18, +2 st, range ×1.4, stressed vowels +1 st, pauses ×0.7 |
| Dramatic | 115 Hz, 16 st, 4.5 s | 110 Hz, 17.5 st, 5.42 s | range ×1.5, held phrase ends, pauses ×1.6, falling last stress |

The measurements move the way the labels say. Whether they *sound* calm or excited and still like Mack is for you to
judge. My expectation from how the model works: Calm and Dramatic are the most believable (they're timing and range,
which read speech has plenty of); Excited is limited by the model never having heard excited speech, so it will sound
like an energetic reader, not a shouting announcer.

## What I'd try next by ear

1. Listen to "Santa, steady row" against "Santa, as is". If the row fixes most of it, try rows 60–250 to pick one.
2. Then add one thing at a time on the Delivery panel: hold the last stressed vowel (length ×1.5–2.5), then a falling
   contour on it, then clipped onsets. Save each step as a profile; the A/B ZIP keeps the WAVs with their settings.
3. Respellings ("Stee-rike!", "Yer out!") are worth a listen; they change the phonemes, which nothing else can.
