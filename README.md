# Wallet Yelp Review

[![make.fun](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/cholick0/wallet-yelp-review-dec13/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/cholick0/wallet-yelp-review-dec13/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A [make.fun](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd) entry for **"Your Wallet's One-Line Yelp Review of Your Spending"** — one Yelp-style line in the wallet's own voice, rating its owner's spending.

## The entry

> ★☆☆☆☆ He bought a $38 phone case at 2:14am for the phone already in his hand, then tipped the delivery rider more than the noodles cost. Fast service; the customer is the leak.

176 characters, one line.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, after a self-check gate enforces the competition gate: 1–199 characters, a single line, not only white space — plus a byte-for-byte read-back verification of what was written. It creates `/output` if missing and never deletes it.

```sh
node main.ts
cat /output/entry.txt
```
