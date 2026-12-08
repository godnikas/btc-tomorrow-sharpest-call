// BTC Tomorrow: Sharpest Price Call Wins
// Entry: one program, one call. It writes a single sharp BTC call for
// tomorrow (9 Dec 2026) to /output/entry.txt.
//
// Market read, 8 Dec 2026 ~00:45 UTC (checked before writing):
//   BTC ~$47,500. Dec 5 low $40,833, Dec 6 close $46,429, Dec 7 close
//   $47,185, Dec 7 high $48,767, Dec 7 low $45,858. A 16% V-recovery off
//   the Dec 5 flush in two sessions, with momentum still pointing up and
//   the Dec 7 high the obvious next trigger.
//
// Candidate calls scored locally (plausibility / sharpness / originality /
// fit to prompt, each 1-5, max 20):
//   1. Break $48,767 -> $50,000, breakout buyers chase Dec 7 high,
//      V-recovery off $40,833; dead on daily close below $45,858.
//      4 / 5 / 4 / 5 = 18  <-- CHOSEN
//   2. Grind to $49,400, momentum funds buy the V-recovery; invalid
//      below $46,400. 4 / 4 / 3 / 5 = 16 ("grinds higher" is soft.)
//   3. Reclaim $50,000 on short squeeze off $40,833; dead below $46,000.
//      3 / 5 / 3 / 4 = 15 (squeeze narrative is generic, $46,000 arbitrary.)
//   4. Fade to $44,500 on profit-taking after the 16% bounce; invalid on
//      a close above $48,767. 3 / 5 / 4 / 5 = 17 (contrarian; fights the
//      tape, which is still ripping higher.)
//   5. Break $48,767, close near $49,800 on ETF inflows; fails below
//      $45,858. 4 / 4 / 3 / 4 = 15 (no evidence of timed ETF inflows.)
//   6. Hold $47,000, push to $49,250 on dip-buyers; invalid on a 4h close
//      below $46,400. 4 / 4 / 3 / 5 = 16 (two soft verbs, weaker trigger.)
//   7. Tag $50,200 as stops above $48,767 fuel a squeeze; dead below
//      $46,900. 3 / 5 / 4 / 5 = 17 (invalidation level is arbitrary.)
//
// Why #1 wins: one committed direction (up), one exact price path
// ($48,767 break -> $50,000), one catalyst tied to the next 24 hours (the
// Dec 7 high breakout extending a real, dated V-recovery), and one exact,
// checkable invalidation (a daily close below the Dec 7 low, $45,858).
// Every number is a real level from the last three sessions, so the call
// is falsifiable tomorrow and reads as one coherent thesis, not a recap.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "BTC breaks $48,767 tomorrow and runs to $50,000 as breakout buyers chase the Dec 7 high, extending the 16% V-recovery off the $40,833 low; the call is dead on a daily close below $45,858.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n", "utf8");
console.log(CALL);
