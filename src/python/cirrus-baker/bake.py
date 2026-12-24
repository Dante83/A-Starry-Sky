#!/usr/bin/env python3
"""Bakes the high clouds: python3 src/python/cirrus-baker/bake.py [size]   (needs numpy and Pillow)

Cirrus is ice falling out of small heads. Each head sheds crystals for a while, the wind lower
down is slower, and so every crystal is left behind along a curve: a hook, then a long hair.
This follows some hundred thousand of them through a shear and a field of eddies and counts
where they are, seen from below. The tile repeats, and is TILE_KM across.

  r  tufts: heads and their hair     g  a combed veil, no heads
  b  where cloud gathers, 0 to 1, evenly spread so that a threshold is a cover
r and g hold the square root of the optical depth, 1 being the 99.9th percentile.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

N = int(sys.argv[1]) if len(sys.argv) > 1 else 2048
TILE_KM = 50.0
OUT = Path(__file__).resolve().parents[3] / 'assets' / 'cirrus' / 'cirrus-map.webp'
rng = np.random.default_rng(11)

freq = np.fft.fftfreq(N, 1.0 / N)
KX, KY = np.meshgrid(freq, freq)
K = np.hypot(KX, KY)

def field(low, high, slope, stretch=1.0):
    """A smooth random field that repeats, with waves of low to high to the tile. Unit deviation."""
    k = np.hypot(KX * stretch, KY)
    amplitude = np.where((k >= low) & (k <= high), np.maximum(k, 1e-9) ** -slope, 0.0)
    f = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N))) * amplitude).real
    return (f / f.std()).astype(np.float32)

def eddy(low, high, slope):
    """A swirl that repeats: air turns without piling up, which would draw bright creases."""
    wave = np.fft.fft2(field(low, high, slope + 1.0))
    x, y = np.fft.ifft2(wave * 1j * KY).real, np.fft.ifft2(wave * -1j * KX).real
    return (x / x.std()).astype(np.float32), (y / y.std()).astype(np.float32)

def blur(image, km):
    sigma = km / TILE_KM
    return np.fft.ifft2(np.fft.fft2(image) * np.exp(-2.0 * (np.pi * K * sigma) ** 2)).real

def read(f, x, y):
    return f[(y / TILE_KM * N).astype(np.int64) % N, (x / TILE_KM * N).astype(np.int64) % N]

def splat(image, x, y, w):
    px, py = x / TILE_KM * N - 0.5, y / TILE_KM * N - 0.5
    ix, iy = np.floor(px).astype(np.int64), np.floor(py).astype(np.int64)
    fx, fy = px - ix, py - iy
    for dx, dy, share in ((0, 0, (1 - fx) * (1 - fy)), (1, 0, fx * (1 - fy)), (0, 1, (1 - fx) * fy), (1, 1, fx * fy)):
        index = ((iy + dy) % N) * N + (ix + dx) % N
        image += np.bincount(index.ravel(), (w * share).ravel(), N * N).reshape(N, N)

#Eddies, as two displacements that a crystal feels more of the longer it falls: great swirls that
#turn whole tufts, and small ones that part one hair from the next.
eddies = [(*eddy(2, 6, 1.5), 1.2), (*eddy(8, 40, 1.4), 0.22), (*eddy(50, 260, 1.2), 0.03)]
gather = field(1, 9, 1.6)

def trace(image, x, y, length, bend, weight, steps, hook):
    """Crystals that left (x, y): x is downwind. One row each."""
    s = ((np.arange(steps) + rng.random((len(x), steps))) / steps).astype(np.float32)
    along = length[:, None] * s ** hook
    px = x[:, None] - along
    py = y[:, None] + bend[:, None] * along * s
    for fx, fy, strength in eddies:
        grown = strength * s ** 0.9 * np.minimum(length[:, None] / 5.0, 1.3)
        #In small steps, so that crystals go round an eddy and not across it
        for _ in range(3):
            px, py = px + read(fx, px, py) * grown / 3.0, py + read(fy, px, py) * grown / 3.0
    #Ice dries out on the way down
    splat(image, px, py, weight[:, None] * (1.0 - s) ** 1.3 * np.minimum(s * 25.0, 1.0))

def tufts():
    image = np.zeros((N, N))
    #Heads keep to loose groups and rows
    want = 1300
    at = rng.random((want * 12, 2)) * TILE_KM
    keep = np.argsort(-(read(gather, at[:, 0], at[:, 1]) + rng.standard_normal(len(at)) * 0.7))[:want]
    for hx, hy in at[keep]:
        size = 0.10 + 0.45 * rng.random() ** 2.5
        reach = (2.0 + 13.0 * rng.random() ** 2.0) * (0.6 + size)
        strength = rng.lognormal(0.0, 0.7)
        bend = rng.normal(0.0, 0.22)
        #A head is a few knots, each dropping its own sheaf of hair
        for _ in range(rng.integers(3, 9)):
            kx, ky = hx + rng.normal(0, size * 1.3), hy + rng.normal(0, size)
            n = rng.integers(10, 46)
            spread = size * rng.uniform(0.08, 0.35)
            trace(image, kx + rng.normal(0, spread * 1.6, n), ky + rng.normal(0, spread, n),
                  reach * rng.lognormal(0.0, 0.4, n), bend + rng.normal(0, 0.07, n),
                  strength * rng.lognormal(0.0, 0.8, n) / 40.0, 260, 1.7)
    return image

def veil():
    image = np.zeros((N, N))
    for _ in range(26):
        n = 2500
        x, y = rng.random(n) * TILE_KM, rng.random(n) * TILE_KM
        body = np.exp(0.7 * read(gather, x, y) + 0.5 * read(eddies[1][0], x, y))
        trace(image, x, y, rng.uniform(5.0, 16.0, n), np.full(n, 0.05), body * rng.lognormal(0.0, 0.6, n), 260, 1.15)
    return image

def finish(image, widths):
    #Each hair is soft at the edge, and hangs in a haze of its own finer ice
    soft = sum(share * blur(image, km) for km, share in widths)
    soft = np.maximum(soft, 0.0)
    return np.sqrt(np.clip(soft / np.percentile(soft, 99.9), 0.0, 1.0))

r = finish(tufts(), ((0.018, 0.55), (0.07, 0.25), (0.35, 0.2)))
g = finish(veil(), ((0.025, 0.22), (0.15, 0.28), (0.9, 0.5)))
order = np.empty(N * N); order[np.argsort((gather + 0.25 * eddies[1][1]).ravel())] = np.linspace(0.0, 1.0, N * N)
b = blur(order.reshape(N, N), 0.2)
OUT.parent.mkdir(parents=True, exist_ok=True)
picture = Image.fromarray((np.clip(np.dstack([r, g, b]), 0, 1) * 255 + 0.5).astype(np.uint8))
picture.save(OUT, quality=92, method=6)
print(OUT, OUT.stat().st_size // 1024, 'kB', [round(float(c.mean()), 3) for c in (r, g, b)])
