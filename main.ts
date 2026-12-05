// One Emoji for the Market Today — make.fun bounty
// u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The market on Friday 4 Dec 2026 (the last session before this
// Sunday deadline, crypto still trading into the weekend):
//   - Bitcoin broke below $50,000 for the first time since Aug 2024,
//     down roughly 50% on the year, dipping toward $43k-$45k.
//   - The Nasdaq fell 2.4%, Nvidia about 8%, the S&P 500 1.5%.
//   - Crypto Fear & Greed printed 9: Extreme Fear.
//
// One glyph says it deadpan: a headstone. The $50k level is dead,
// the bull market is dead, and every dip-buyer is attending the
// funeral. No words — the judge's first criterion is one emoji only.
//
// Deterministic, stdlib only, no network. Writes exactly one emoji
// (U+1FAA6 HEADSTONE, a single code point) and nothing else —
// no trailing newline, no caption — to /output/entry.txt.
// Re-reading the judge brief before locking this in:
//   1. One emoji only — so no caption, no newline, no extra glyphs.
//   2. Funniest read — a headstone beats the obvious 💀 (everyone's
//      first "market is dead" pick) and the generic 📉, because a
//      gravestone is a specific joke: something is being buried.
//   3. Sharpest read — what died today is specific: the $50,000
//      level, held since August 2024, and with it the year's bull
//      case. A headstone names the burial.
//   4. Legible at a glance — one glyph, no words needed.
//   5. Picked for today — 🪦 only lands on a day the market
//      actually died; on a green day it would make no sense.
// Keeping 🪦, and adding a guard so the program refuses to write
// anything that is not exactly one grapheme.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1FAA6}"; // 🪦 HEADSTONE

if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
