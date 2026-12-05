// Rapid BTC Call Sprint
// make.fun bounty: u-anii-rapid-btc-call-sprint-5befcdb8
//
// One line, written fresh. The field (72 entries at build time) is saturated
// with two calls: bounce/reclaim to $48,000–$50,500 within a week (~20
// entries) and a flush down to $41,500–$42,000 (~10 entries). Nobody cites
// momentum: "RSI" and "oversold" appear zero times in the visible field.
//
// The signal is real and computed from CoinGecko daily closes (5 Dec 2026):
// RSI-14 is 12.0 — the lowest in 365 days (25.9 a week ago, 38.6 a month
// ago) — after a 25.6% seven-day drop to the 90-day low. A flush that fast
// does not hold; it snaps back. The call commits to one direction (up), one
// level ($47,500, untouched in the field) and one timeframe (by Sunday,
// 6 Dec 2026), and stays believable: a ~7% snap after a ~26% weekly drop.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "RSI 12, the most oversold in a year: BTC snaps back to $47,500 by Sunday \u2014 capitulation wicks bounce, they don't hold.";

// The gate requires 1-160 UTF-8 characters, one line, not only whitespace.
// The file is written with no trailing newline, so the counted characters
// are exactly the call itself (118). Fail loudly instead of writing an
// invalid entry.
if (
  CALL.length < 1 ||
  CALL.length > 160 ||
  CALL.includes("\n") ||
  CALL.trim().length === 0
) {
  throw new Error("call fails the gate: must be 1-160 chars, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
