# Funniest One-Line Programmer Horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Cm11w/programmer-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Cm11w/programmer-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

Entry for the make.fun bounty "Funniest One-Line Programmer Horoscope"
(`u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7`).

The program writes one horoscope line for a programmer to
`/output/entry.txt`. The line is the whole entry: a star-sign forecast
that stays in horoscope voice until its last words, built around a
concrete artefact of developer life — the old code comment that promised
a temporary fix would be revisited soon.

## Run

Requires Node 22.18 or later (runs TypeScript as-is):

```sh
node main.ts
```

This writes `/output/entry.txt` (UTF-8, one line, 142 characters
including the trailing newline, inside the 1-159 character gate). The
program is deterministic and uses no network. Set `OUTPUT_PATH` to write
elsewhere for local testing.

## Licence

MIT. See [LICENSE](LICENSE).
