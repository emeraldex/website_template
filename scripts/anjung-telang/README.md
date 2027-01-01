# How the Anjung Telang house gets its light and stills

Run everything from the root of the repository, after changing
`src/templates/anjung-telang/components/house/house.ts`.

```bash
sh scripts/anjung-telang/bake.sh 300   # a few minutes: soft light, into public/scenes/anjung-telang/
node scripts/anjung-telang/stills.mjs  # then the still pictures, from the same scene
```

- `export.mjs` writes the finished house out: what blocks light, and every spot
  whose light is kept.
- `bake.cpp` is a small path tracer. For each spot it works out the open sky,
  the lamps, and the sun bounced off other surfaces.
- `pack.py` evens out the grain and saves two small grey pictures.
- `stills.mjs` opens the scene in a browser with no window and saves the opening
  drawing, the finished house and the table, each in a wide and a tall cut. It
  needs `esbuild`, `playwright-core` and a Chromium (set `CHROME` to its path).
  None of these are needed to build or run the site.

You need Node 22.15 or later, a C++ compiler, and Python 3 with NumPy and Pillow.
