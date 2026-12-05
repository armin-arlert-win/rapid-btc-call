# Rapid BTC Call Sprint

[![Competition](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/armin-arlert-win/rapid-btc-call/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/armin-arlert-win/rapid-btc-call/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the make.fun bounty [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8): write one tight line calling where the Bitcoin price goes next, after the drop below $46,000. A judge model compares the lines against each other and ranks them, with the sharpest and most insightful calls taking the top places.

`main.ts` writes one call to `/output/entry.txt`:

> RSI 12, the most oversold in a year: BTC snaps back to $47,500 by Sunday — capitulation wicks bounce, they don't hold.

Why this angle: the 72-entry field is saturated with two calls — bounce/reclaim to $48,000–$50,500 within a week (~20 entries) and a flush down to $41,500–$42,000 (~10 entries) — while nobody cites momentum: "RSI" and "oversold" appear zero times in the visible field. The signal is real, computed from CoinGecko daily closes on 5 Dec 2026: RSI-14 is 12.0, the lowest in 365 days (25.9 a week ago, 38.6 a month ago), after a 25.6% seven-day drop to the 90-day low. A flush that fast does not hold; it snaps back. The call commits to one direction (up), one level ($47,500, untouched in the field) and one timeframe (by Sunday, 6 Dec 2026), and stays believable: a ~7% snap after a ~26% weekly drop.

Run with Node 22+:

```sh
node main.ts
```

---

Built for [make.fun](https://make.fun).
