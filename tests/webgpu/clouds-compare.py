#!/usr/bin/env python3
"""Compares what clouds-probe.js read back from the two builds.
  python3 tests/webgpu/clouds-compare.py <gl output> <gpu output>"""
import sys, json, base64
import numpy as np

def load(path):
    for line in open(path):
        if line.startswith('{"baseNoise'): return json.loads(line)
    sys.exit(path + ' has no answer:\n' + open(path).read()[:3000])
a, b = load(sys.argv[1]), load(sys.argv[2])
get = lambda s, t: np.frombuffer(base64.b64decode(s), t).reshape(-1, 4).astype(float)
for k in ['baseNoise', 'detailNoise', 'weatherMap']:
    x, y = get(a[k], np.uint8), get(b[k], np.uint8)
    e = np.abs(x - y)
    print(f'{k:12s} levels: max {e.max():.0f}  differing {100 * (e.max(1) > 0).mean():.4f}%  mean {x.mean(0).round(2)} {y.mean(0).round(2)}')
names = [['lowFull', 'lowCheap', 'midFull', 'midCheap'], ['full', 'mayHave', 'height', 'toShell']]
for i, (s, t) in enumerate(zip(a['density'], b['density'])):
    x, y = get(s, np.float32), get(t, np.float32)
    for c, n in enumerate(names[i % 2]):
        p, q = x[:, c], y[:, c]
        if p.max() == 0 and q.max() == 0: continue
        e = np.abs(p - q)
        print(f'config {i // 2} {n:8s} inside {(p > 0).sum():5d}/{(q > 0).sum():5d}  peak {p.max():.4g}  error/peak: mean {e.mean() / p.max():.1e} p99.9 {np.percentile(e, 99.9) / p.max():.1e} max {e.max() / p.max():.1e}  sum ratio {q.sum() / p.sum():.6f}')
for i, (s, t) in enumerate(zip(a['shadows'], b['shadows'])):
    c, d = np.array(s['contract']), np.array(t['contract'])
    print(f'run {i} strips same {s["strips"] == t["strips"]} (max {np.max(json.loads(s["strips"])[1:], axis=0)})  extent {s["extent"]} {t["extent"]}  contract max diff {np.abs(c - d).max():.2g}')
    for k in s['maps']:
        if k not in t['maps']: print('  missing', k); continue
        x, y = get(s['maps'][k], np.float32), get(t['maps'][k], np.float32)
        e = np.abs(x - y)
        print(f'  {k:6s} means {x.mean(0).round(4)} {y.mean(0).round(4)}  error mean {e.mean():.1e} p99.9 {np.percentile(e, 99.9):.1e} max {e.max():.1e}')
