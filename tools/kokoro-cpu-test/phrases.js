// Kokoro CPU test: the test vocabulary. Umpire calls, plus representative SmallBall Radio lines taken from
// club-kit/extension/radio.js (templates filled with made-up names), each with the shelf life (maxAge) the radio gives
// it. In the radio, a line that can't be made before its shelf life runs out is skipped. "made live" lines carry game
// details (names, numbers, scores), so the radio can't pre-record them; the others are pre-recorded during setup.

// The radio's Enhanced cast (radio.js KV / KSP)
export const CAST = {
  p: { name: "Mack Ramsey (play-by-play)", voice: "am_michael", speed: 1.1 },
  c: { name: "Dewey Seeds (color)", voice: "bm_george", speed: 0.95 },
  quiz: { name: "Chet Lambert (guest)", voice: "am_puck", speed: 1.05 },
  qb: { name: "Brock Callahan (guest)", voice: "am_fenrir", speed: 1.0 },
  obvious: { name: "Gary Plainfield (guest)", voice: "bm_fable", speed: 0.92 },
};

export const UMPIRE = ["Ball!", "Strike!", "Strike three!", "Out!", "You're out!", "Safe!", "Foul ball!"];

// Voices worth auditioning for an umpire: low/gruff US men first, then the rest of the English set.
export const UMPIRE_VOICES = ["am_fenrir", "am_michael", "am_onyx", "am_adam", "am_eric", "am_echo", "am_liam", "am_puck", "am_santa", "bm_george", "bm_lewis", "bm_daniel", "bm_fable"];

// Kokoro v1.0 English voices (same list and order as the radio)
export const VOICES = [["am_michael", "Michael (US man)"], ["am_fenrir", "Fenrir (US man)"], ["am_puck", "Puck (US man)"], ["am_echo", "Echo (US man)"], ["am_eric", "Eric (US man)"], ["am_liam", "Liam (US man)"], ["am_onyx", "Onyx (US man)"], ["am_adam", "Adam (US man)"], ["am_santa", "Santa (US man)"],
  ["bm_george", "George (UK man)"], ["bm_fable", "Fable (UK man)"], ["bm_lewis", "Lewis (UK man)"], ["bm_daniel", "Daniel (UK man)"],
  ["af_heart", "Heart (US woman)"], ["af_bella", "Bella (US woman)"], ["af_nicole", "Nicole (US woman)"], ["af_aoede", "Aoede (US woman)"], ["af_kore", "Kore (US woman)"], ["af_sarah", "Sarah (US woman)"], ["af_nova", "Nova (US woman)"], ["af_sky", "Sky (US woman)"], ["af_alloy", "Alloy (US woman)"], ["af_jessica", "Jessica (US woman)"], ["af_river", "River (US woman)"],
  ["bf_emma", "Emma (UK woman)"], ["bf_isabella", "Isabella (UK woman)"], ["bf_alice", "Alice (UK woman)"], ["bf_lily", "Lily (UK woman)"]];

// cat: category · who: cast member · maxAge: the radio's shelf life for it (ms) · live: has game details (can't be pre-recorded)
export const RADIO = [
  // short pitch calls: the stock call is pre-recorded; the radio splits off any extra ("92 on the gun.") and makes that live
  { cat: "Pitch call", who: "p", maxAge: 1800, live: false, text: "Ball one." },
  { cat: "Pitch call", who: "p", maxAge: 1800, live: false, text: "Strike two, on the corner." },
  { cat: "Pitch call", who: "p", maxAge: 1800, live: true, text: "Ninety-two on the gun." },
  { cat: "Pitch call", who: "p", maxAge: 1800, live: true, text: "97 on the gun. That's the fastest pitch of the day!" },
  // count announcements
  { cat: "Count", who: "p", maxAge: 1800, live: false, text: "Ball three. Full count!" },
  { cat: "Count", who: "p", maxAge: 1800, live: false, text: "Strike. One and two." },
  { cat: "Count", who: "p", maxAge: 1800, live: false, text: "Misses. Two and oh." },
  // player introductions (names → made live)
  { cat: "Player intro", who: "p", maxAge: 4000, live: true, text: "Now batting, Jake Morrison, in center." },
  { cat: "Player intro", who: "p", maxAge: 4000, live: true, text: "Now batting, Luis Ortega, a four and a half star hitter, playing third. He's already got two hits today." },
  { cat: "Player intro", who: "p", maxAge: 4000, live: true, text: "Here's Tommy Kowalski." },
  // routine play-by-play
  { cat: "Play-by-play", who: "p", maxAge: 9000, live: true, text: "Base hit, Ortega." },
  { cat: "Play-by-play", who: "p", maxAge: 9000, live: true, text: "Into the gap! Morrison into second with a double. A run scores." },
  { cat: "Play-by-play", who: "p", maxAge: 6000, live: false, text: "Grounder to the shortstop, throw on time. Out." },
  { cat: "Play-by-play", who: "p", maxAge: 12000, live: true, text: "Riverside Rockets four, Harbor City Gulls two." },
  // home run calls
  { cat: "Home run", who: "p", maxAge: 9000, live: true, text: "Way back... and outta here! Kowalski! That's three runs!" },
  { cat: "Home run", who: "p", maxAge: 9000, live: true, text: "Get up, baseball... it's gone! Home run, Morrison!" },
  { cat: "Home run", who: "c", maxAge: 5000, live: false, text: "He didn't just hit it. He evicted it." },
  // longer color commentary
  { cat: "Color", who: "c", maxAge: 5000, live: false, text: "Caught looking. That's the baseball version of watching the bus pull away." },
  { cat: "Color", who: "c", maxAge: 5000, live: true, text: "That's three hits for Ortega today. Somebody check that bat for a permit." },
  { cat: "Color", who: "c", maxAge: 25000, live: true, text: "We're coming to you from Lakeside Park. On the mound, Danny Reyes for the Rockets, and Sam Whitfield for the Gulls." },
  { cat: "Color", who: "c", maxAge: 90000, live: false, text: "Seventh League is a highway rest stop. You pull in to stretch, maybe nap, and three seasons later you're friends with the vending machine guy." },
];
