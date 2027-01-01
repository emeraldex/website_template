#!/bin/sh
# Bakes the house's soft light again. Run from the repository root after changing house.ts.
# Needs Node 22.15 or later, a C++ compiler, and Python 3 with NumPy and Pillow.
set -e
work="${TMPDIR:-/tmp}/anjung-telang"
node scripts/anjung-telang/export.mjs "$work"
g++ -O3 -march=native -ffast-math -pthread -o "$work/bake" scripts/anjung-telang/bake.cpp
"$work/bake" "$work" "${1:-400}"
mkdir -p public/scenes/anjung-telang
python3 scripts/anjung-telang/pack.py "$work" public/scenes/anjung-telang
