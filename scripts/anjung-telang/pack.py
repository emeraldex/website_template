"""Packs the baked light into two small grey pictures the page can load.

    python3 scripts/anjung-telang/pack.py /tmp/anjung-telang public/scenes/anjung-telang

Each holds three layers, one above the other: open sky, lamps, bounced sun.
Values are stored as square roots, so the dark end keeps its detail.
"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
SIZE = 1024
# What full white stands for in each layer. The shader reads plain 0 to 1, so the scene's light levels include these.
TOP = np.array([1.1, 2.6, 0.25])

counts = open(f'{src}/scene.txt').readline().split()
flat = int(counts[2])
light = np.fromfile(f'{src}/light.f32', np.float32).reshape(-1, 4)
sheet = np.zeros((3, SIZE, SIZE), np.float32)
filled = np.zeros((SIZE, SIZE), bool)


def spread(a, good, steps):
    """Fills spots that sat inside something from their good neighbours."""
    a, good = a.copy(), good.copy()
    for _ in range(steps):
        if good.all():
            break
        total = np.zeros_like(a)
        n = np.zeros(good.shape, np.float32)
        for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)):
            g = np.zeros_like(good)
            v = np.zeros_like(a)
            ys, yd = (slice(max(0, -dy), a.shape[1] - max(0, dy)), slice(max(0, dy), a.shape[1] - max(0, -dy)))
            xs, xd = (slice(max(0, -dx), a.shape[2] - max(0, dx)), slice(max(0, dx), a.shape[2] - max(0, -dx)))
            g[yd, xd] = good[ys, xs]
            v[:, yd, xd] = a[:, ys, xs]
            total += v * g
            n += g
        new = ~good & (n > 0)
        a[:, new] = total[:, new] / n[new]
        good |= new
    return a


def soften(a):
    """Evens out the grain left by the tracer but keeps real edges."""
    w_sum = np.zeros_like(a)
    v_sum = np.zeros_like(a)
    pad = np.pad(a, ((0, 0), (2, 2), (2, 2)), 'edge')
    for dy in range(-2, 3):
        for dx in range(-2, 3):
            b = pad[:, 2 + dy:2 + dy + a.shape[1], 2 + dx:2 + dx + a.shape[2]]
            w = np.exp(-(dx * dx + dy * dy) / 3.0) * np.exp(-((np.sqrt(b) - np.sqrt(a)) ** 2) / 0.006)
            w_sum += w
            v_sum += b * w
    return v_sum / w_sum


at = 0
for line in open(f'{src}/patches.txt'):
    x, y, w, h = map(int, line.split())
    part = light[at:at + w * h].reshape(h, w, 4)
    at += w * h
    a = spread(part[..., :3].transpose(2, 0, 1), part[..., 3] < 0.3, 40)
    a = soften(soften(np.maximum(a, 0)))
    sheet[:, y:y + h, x:x + w] = a
    filled[y:y + h, x:x + w] = True
sheet = spread(sheet, filled, 3)
enc = lambda v, top: np.clip(np.sqrt(np.clip(v / top, 0, 1)) * 255 + 0.5, 0, 255).astype(np.uint8)
Image.fromarray(np.concatenate([enc(sheet[i], TOP[i]) for i in range(3)])).save(f'{out}/light.webp', quality=82, method=6)
corners = light[flat:, :3]
rows = -(-len(corners) // 256)
grid = np.zeros((3, rows * 256), np.uint8)
for i in range(3):
    # Steps of 4 are invisible here and pack far smaller.
    grid[i, :len(corners)] = enc(corners[:, i], TOP[i]) // 4 * 4 + 2
Image.fromarray(grid.reshape(3 * rows, 256)).save(f'{out}/corners.webp', lossless=True, quality=100, method=6)
print('sky, lamps, bounce at the 99th percentile:', np.percentile(light[:, :3], 99, axis=0).round(2), '| corners', len(corners))
