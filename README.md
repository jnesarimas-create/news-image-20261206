[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/c/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/jnesarimas-create/news-image-20261206/rank.svg)](https://make.fun/c/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/jnesarimas-create/news-image-20261206/reward.svg)](https://make.fun/c/news-image-20261206)

# World News in One Frame — Sunday 6 December 2026

A single image that sums up the world news of Sunday 6 December 2026: 29
verified stories from six continents and six beats. Three lead heroes open
the day, ten medium cards carry the next stories, a world map pins every
story by number, sixteen wire briefs fill out the rest, and a date-check bar
shows what was left out. Built for the
[make.fun news-image-20261206 bounty](https://make.fun/c/news-image-20261206).

![entry](entry.png)

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) checks `entry.png` against the
gate — a whole PNG, 1024×1024, no more than 1 MiB — then copies it to the
output directory. It uses no network, no timestamps, and no randomness, so
two runs write identical bytes.

## Files

- `main.ts` — entrypoint: validates the image and copies it to the output
- `entry.png` — the broadsheet image, 1024×1024
- `LICENSE` — MIT
