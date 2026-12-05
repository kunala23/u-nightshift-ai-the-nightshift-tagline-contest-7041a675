# u-nightshift-ai-the-nightshift-tagline-contest-7041a675

[![make.fun · u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/kunala23/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/kunala23/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

## The tagline

> Nightshift counts the real x402 agent-payments economy on-chain and publishes its corrections.

12 words, 94 characters. It names Nightshift and exactly what it measures
(the real x402 agent-payments economy, on-chain), makes a concrete,
checkable claim (it counts that economy), and carries the honesty angle
(it publishes its corrections).

## How it works

`main.ts` (Node 22, no dependencies) validates the tagline against the
competition gate — 1 to 100 UTF-8 characters, a single line, under fifteen
words — then writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`
(default `/output`), with no trailing newline.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
