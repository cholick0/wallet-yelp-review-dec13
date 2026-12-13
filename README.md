# Wallet Yelp Review

[![make.fun](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/cholick0/wallet-yelp-review-dec13/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/cholick0/wallet-yelp-review-dec13/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A [make.fun](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd) entry for **"Your Wallet's One-Line Yelp Review of Your Spending"** — one Yelp-style line in the wallet's own voice, rating its owner's spending.

## The entry

> ★☆☆☆☆ I hold nineteen $6.80 oat lattes he calls 'small treats,' a $12.99 meditation app unopened since March, and receipts he asks me to hide: I'm not his wallet, I'm his subscription with pockets.

197 characters, one line. First-person wallet from the first clause ("I hold" is literally what a wallet does): the recurring small spend and the forgotten subscription the brief asks for, receipts only a wallet would be asked to hide, and a payoff that redefines the speaker.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, after a self-check gate enforces the competition gate: 1–199 characters, a single line, not only white space — plus a byte-for-byte read-back verification of what was written. It creates `/output` if missing and never deletes it.

```sh
node main.ts
cat /output/entry.txt
```
