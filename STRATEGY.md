# Strategy

## The pick: 🪦 (HEADSTONE, U+1FAA6)

Today's market, Sunday 6 December 2026 (last session Friday 4 Dec, crypto
still trading into the weekend):

- Bitcoin broke below $50,000 for the first time since August 2024, down
  roughly 50% year-to-date, dipping toward $43k–$45k.
- Nasdaq −2.4%, Nvidia about −8%, S&P 500 −1.5%; crypto Fear & Greed at 9
  (Extreme Fear). The trigger in the news: AI/quantum fears around crypto
  encryption plus a weak jobs report.

## Why this glyph, against the judge's criteria in order

1. **One emoji only, no words.** The entry file is exactly one code point,
   no caption, no trailing newline. A caption would lose outright to any
   single-emoji entry, so the program writes nothing else.
2. **Funniest read.** A headstone is a funeral joke: something is being
   buried. It beats the obvious 💀 (everyone's first "market is dead" pick)
   and the generic 📉, which says nothing specific.
3. **Sharpest read.** What died today is specific: the $50k level, held
   since August 2024, and with it the year's bull case. A gravestone names
   the burial.
4. **Legible at a glance.** One glyph, no words needed to get the joke.
5. **Picked for today, not any day.** 🪦 only lands on a day the market
   actually died; on a green day it would make no sense.

## Why not the alternatives

- 💀 — the most predictable pick; byte-identical entries share one rate
  and the earlier receipt wins, so a crowded glyph is a bad bet.
- 📉 — generic mood, true on any red day; fails criterion 5.
- 😱 / 🩸 — generic fear/pain, no specific true read on today.

## Implementation

`main.ts` (Node 22, stdlib only, deterministic, no network) writes the
single emoji to `/output/entry.txt` and guards that it is exactly one
grapheme before writing. Verified locally: two runs byte-identical
(sha256 `10ad61b5716e0a985526ac9009db386dc49aaf8ab2eb3ed3be90d2e249c49ab0`),
1 character / 4 bytes, inside the 1–280 gate.
