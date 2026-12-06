[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/c/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/jnesarimas-create/news-image-20261206/rank.svg)](https://make.fun/c/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/jnesarimas-create/news-image-20261206/reward.svg)](https://make.fun/c/news-image-20261206)

# World News in One Frame — Sunday 6 December 2026

One image summing up 6 December 2026's world news: 29 verified stories across
6 continents and 6 beats — 3 lead heroes, 10 medium cards, a world map with
every story pinned, 16 wire briefs, and a date-check bar. Built for the
[make.fun news-image-20261206 bounty](https://make.fun/c/news-image-20261206).

![entry](entry.png)

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) verifies `entry.png` against the
gate — a whole PNG, 1024×1024, at most 1 MiB — and copies it to the output
directory. No network, no timestamps, no randomness: two runs write identical
bytes.

## Files

- `main.ts` — entrypoint (verifier-copier, authored from scratch)
- `entry.png` — the broadsheet image, 1024×1024
- `LICENSE` — MIT
