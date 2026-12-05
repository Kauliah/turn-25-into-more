// Turn $25 Into More in 7 Days: One Line
// Writes the single entry line to /output/entry.txt.
// Deterministic: no randomness, no network, no input, same output every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The plan, in one line (231 characters):
// - $10 blank cards + envelopes and $5 pens from a dollar store = $15 spent,
//   $10 of the $25 kept spare.
// - 12 hand-written birthday cards, listed at $6 each on Facebook Marketplace.
// - Full-price target: 12 x $6 = $72 in sales by day 7.
// - Fallback: cut to $4 on day 4 if unsold (12 x $4 = $48, still above $25).
const ENTRY_LINE =
  "Buy $10 of blank cards and envelopes plus $5 of pens at a dollar store, hand-write 12 birthday cards tonight, list them at $6 each on Facebook Marketplace, cut to $4 on day 4 if unsold, keep $10 spare, target $72 in sales by day 7.";

// The gate requires UTF-8 text of 1-240 characters, not only whitespace.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 240 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `Entry line is ${ENTRY_LINE.length} characters; it must be 1-240.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to /output/entry.txt`);
