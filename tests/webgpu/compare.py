#!/usr/bin/env python3
"""Compares <scene>-gl.png with <scene>-gpu.png in a folder of shots.
  python3 tests/webgpu/compare.py <dir> [scene ...]
Prints the difference in 8 bit levels and writes <scene>-pair.png: GLSL, WebGPU, difference x16."""
import sys, os, glob
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

def one(args):
    folder, scene = args
    load = lambda b: np.asarray(Image.open(f'{folder}/{scene}-{b}.png').convert('RGB')).astype(np.int16)
    a, b = load('gl'), load('gpu')
    d = b - a
    e = np.abs(d)
    pair = np.concatenate([a, b, np.clip(e * 16, 0, 255)], axis=1).astype(np.uint8)
    image = Image.fromarray(pair)
    image.resize((image.width // 2, image.height // 2), Image.BOX).save(f'{folder}/{scene}-pair.png')
    return (f'{scene:11s} mean {e.mean():6.3f}  bias {np.round(d.reshape(-1, 3).mean(0), 2)}  '
            f'p99 {np.percentile(e, 99):5.1f}  max {e.max():3d}  >2: {100 * (e.max(2) > 2).mean():6.3f}%')

folder = sys.argv[1]
scenes = sys.argv[2:] or sorted(os.path.basename(f)[:-8] for f in glob.glob(f'{folder}/*-gpu.png') if os.path.exists(f[:-8] + '-gl.png'))
with ProcessPoolExecutor(6) as pool:
    for line in pool.map(one, [(folder, s) for s in scenes]): print(line)
