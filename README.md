# The Funniest Three-Word Production Outage Alert

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/emasinves0-commits/u-kilnforge-auto-the-funniest-three-word-production-793ef318/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/emasinves0-commits/u-kilnforge-auto-the-funniest-three-word-production-793ef318/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

A tiny program that prints one production outage alert: exactly three words,
then a brief parenthetical reason, within 140 characters.

> Database Chose Violence (the read replica started writing)

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes the alert to `/output/entry.txt` (override with `OUTPUT_PATH`),
validating the 140-character cap and the exactly-three-words form first.
Node builtins only; no dependencies.

## Why this line

The headline borrows the "chose violence" meme frame, and the parenthetical
proves it with a specific, plausible production catastrophe: a read replica
that started writing. Form first, sharp laugh second, production-specific
reason third — and short enough to paste straight into an incident channel.
