"""Bakes the colours of meteor light into src/cpp/state-engine/meteors/MeteorColors.h.

A meteor's light is mostly the lines of a few hot gases, so its colour is a mix of theirs. Each gas
is turned into linear sRGB on its own, for one unit of energy, and the engine mixes those. How
much of each gas there is comes from measured meteors, never from tables of laboratory line
intensities: those are not comparable between elements, and make every meteor iron cyan.

  data/table4.dat, table5.dat, table6.dat, SX*.dat   Vojacek et al. 2015, A&A 580, A67 (see data/ReadMe)
  data/nist_lines.csv   transition probabilities and energies, NIST Atomic Spectra Database

Usage: python3 bake.py [--sheet swatches.png]     needs numpy, and Pillow for the sheet
"""
import csv, os, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, 'data')
OUT = os.path.join(HERE, '..', '..', 'cpp', 'state-engine', 'meteors', 'MeteorColors.h')
WAVELENGTHS = np.arange(372.0, 879.0, 0.5)
BOLTZMANN = 8.617e-5
#The two temperatures of a meteor's light (Borovicka 1994), in kelvin.
WARM, HOT = 4500.0, 10000.0

def cie(w):
    #Wyman, Sloan & Shirley 2013: the CIE 1931 curves as sums of lopsided Gaussians
    g = lambda m, a, b: np.exp(-0.5 * ((w - m) * np.where(w < m, a, b)) ** 2)
    return np.array([
        0.362 * g(442.0, 0.0624, 0.0374) + 1.056 * g(599.8, 0.0264, 0.0323) - 0.065 * g(501.1, 0.0490, 0.0382),
        0.821 * g(568.8, 0.0213, 0.0247) + 0.286 * g(530.9, 0.0613, 0.0322),
        1.217 * g(437.0, 0.0845, 0.0278) + 0.681 * g(459.0, 0.0385, 0.0725)])
XYZ_TO_SRGB = np.array([[3.2406, -1.5372, -0.4986], [-0.9689, 1.8758, 0.0415], [0.0557, -0.2040, 1.0570]])
LUMINANCE = np.array([0.2126, 0.7152, 0.0722])

def to_rgb(spectrum):
    return XYZ_TO_SRGB @ (cie(WAVELENGTHS) @ spectrum)

def into_gamut(rgb):
    #Mixes in just enough grey of the same luminance to lose the negatives.
    y = LUMINANCE @ rgb
    low = rgb.min()
    return rgb if low >= 0.0 else y + (rgb - y) * (y / (y - low))

def bump(center, sigma):
    return np.exp(-0.5 * ((WAVELENGTHS - center) / sigma) ** 2) / (sigma * np.sqrt(2.0 * np.pi))

lines = {}
for row in csv.DictReader(open(os.path.join(DATA, 'nist_lines.csv'))):
    lines.setdefault(row['species'], []).append((float(row['wavelength_air_nm']), float(row['gA_per_s']), float(row['upper_energy_eV'])))

def gas(species, sigma, temperature, thickness=0.0):
    #A line's strength is gA exp(-E/kT). In a dense cloud the strongest cannot get out, and level
    #off: thickness is how opaque the cloud is to its strongest line.
    s = np.array([ga * np.exp(-e / (BOLTZMANN * temperature)) / w for w, ga, e in lines[species]])
    if thickness > 0.0:
        #Absorption goes with the population of the LOWER level, so the ultraviolet lines that end
        #on the ground state are swallowed first.
        depth = np.array([ga * w ** 3 * np.exp(-(e - 1239.84 / w) / (BOLTZMANN * temperature)) for w, ga, e in lines[species]])
        depth *= thickness / depth.max()
        s = s * (1.0 - np.exp(-depth)) / depth
    return sum(a * bump(l[0], sigma) for a, l in zip(s, lines[species]))

def planck(temperature):
    s = WAVELENGTHS ** -5.0 / (np.exp(1.4388e7 / (WAVELENGTHS * temperature)) - 1.0)
    return s

#Bands of the first positive system of N2 as low resolution meteor spectra show them: broad
#heads through the orange and red (Jenniskens 2007).
N2_HEADS = [(580, .35), (595, .5), (612, .55), (632, .6), (653, .75), (670, .85), (687, .8), (715, .5), (738, .8), (758, .9), (775, .7), (860, .8)]

#What one unit of each source is. Na, Mg and Fe are measured by one multiplet each in the
#catalogue, so those three are scaled until that multiplet holds one unit of energy.
MULTIPLETS = {'Mg': (516.0, 519.0), 'Na': (588.0, 590.5), 'Fe': (526.5, 546.5)}
def sources(sigma, thickness=0.0):
    unit = lambda s: s / (s.sum() * 0.5)
    def by_multiplet(name, species):
        lo, hi = MULTIPLETS[name]
        thick = thickness if name == 'Fe' else 0.0
        fine = gas(species, 0.5, WARM, thick)
        inside = np.sum(fine[(WAVELENGTHS >= lo - 1.5) & (WAVELENGTHS <= hi + 1.5)]) * 0.5
        return gas(species, sigma, WARM, thick) / inside
    n2 = sum(a * bump(c, max(9.0, sigma)) for c, a in N2_HEADS)
    return {
        'Mg': by_multiplet('Mg', 'Mg I'),
        'Na': by_multiplet('Na', 'Na I'),
        'Fe': by_multiplet('Fe', 'Fe I'),
        'HotMetal': unit(gas('Ca II', sigma, HOT)) * 0.6 + unit(gas('Mg II', sigma, HOT)) * 0.4,
        'Air': unit(n2),
        'Glow': unit(planck(WARM)),
        'GreenLine': bump(557.7, sigma)}
NAMES = ['Mg', 'Na', 'Fe', 'HotMetal', 'Air', 'Glow', 'GreenLine']

def nnls(a, b, steps):
    #Least squares with nothing below zero, by coordinate descent. Small and well scaled.
    ata, atb = a.T @ a, a.T @ b
    x = np.zeros(a.shape[1])
    for _ in range(steps):
        for i in range(len(x)):
            x[i] = max(0.0, x[i] + (atb[i] - ata[i] @ x) / ata[i, i])
    return x

def table(name):
    return [l.rstrip('\n') for l in open(os.path.join(DATA, name))]
shower = {l[:7].strip(): l[113:].split()[-1] for l in table('table5.dat')}
speed = {l[:7].strip(): float(l[84:90]) for l in table('table4.dat')}
kind = {l[:7].strip(): l[96:].strip() for l in table('table4.dat')}
strength = {l[:7].strip(): np.array([float(v) for v in l[7:].split()]) for l in table('table6.dat')}   #Mg, Na, Fe

def shares(ids):
    #The mean of the shares, so one bright meteor does not speak for its shower
    s = np.mean([strength[i] / strength[i].sum() for i in ids], axis=0)
    return s / s.sum()

FITTED = {'PER': 'SX1786', 'GEM': 'SX333', 'LEO': 'SX1133', 'LYR': 'SX1582', 'ORI': 'SX211'}
best = None
measured = {}
for code, sid in FITTED.items():
    d = np.loadtxt(os.path.join(DATA, sid + '.dat'))
    measured[code] = np.maximum(np.interp(WAVELENGTHS, d[:, 0] * 0.1, d[:, 2]), 0.0)
#Only light the eye sees is fitted: what the catalogue holds past 725 nm is mostly oxygen no one
#can see, and below 395 nm its calibration gives out.
VISIBLE = (WAVELENGTHS > 395.0) & (WAVELENGTHS < 725.0)
names = NAMES
WIDTHS = np.arange(2.0, 7.0, 0.5)
for thickness in [1.0, 3.0, 10.0, 30.0, 100.0, 300.0, 1000.0]:
    bases = {w: np.array([v for v in sources(w, thickness).values()]).T for w in WIDTHS}
    fits, error = {}, 0.0
    for code, spectrum in measured.items():
        b = (spectrum / spectrum[VISIBLE].max())
        tries = []
        for w, a in bases.items():
            seen, scale = a[VISIBLE], np.linalg.norm(a[VISIBLE], axis=0)
            x = nnls(seen / scale, b[VISIBLE], 400) / scale
            tries.append((np.sum((seen @ x - b[VISIBLE]) ** 2) / np.sum(b[VISIBLE] ** 2), w, x))
        least = min(tries, key=lambda t: t[0])
        fits[code] = least
        error += least[0]
    if best is None or error < best[0]: best = (error, thickness, fits, bases)
error, thickness, found, bases = best
fits = {c: f[2] for c, f in found.items()}
print('iron thickness %g, unexplained energy %.1f%%, line widths %s nm' % (thickness, 100.0 * error / len(fits), [float(f[1]) for f in found.values()]))

pure = sources(1.0, thickness)
rgb = {n: into_gamut(to_rgb(s)) for n, s in pure.items()}
white = LUMINANCE @ rgb['Mg']
rgb = {n: v / white for n, v in rgb.items()}

print('%-10s %s' % ('per unit', 'linear rgb, Mg luminance 1'))
for n in NAMES: print('%-10s %s' % (n, np.round(rgb[n], 3)))
print('\nfitted energy relative to Mg + Na + Fe')
print('     speed ' + ' '.join('%9s' % n for n in names))
for code, x in fits.items():
    print('%s  %5.1f ' % (code, speed[FITTED[code]]) + ' '.join('%9.3f' % v for v in x / x[:3].sum()))

#Showers without their own rows borrow: the Ursids are not in the catalogue, nor are more than
#one Draconid.
groups = {c: [i for i in shower if shower[i] == c and kind[i] != 'Iron'] for c in ['PER', 'GEM', 'LEO', 'LYR', 'ORI', 'TAU', 'QUA', 'AQR', 'CAP', 'DRA']}
normal = [i for i in kind if kind[i] == 'Normal']
groups['NORMAL'] = normal
groups['IRON'] = [i for i in kind if kind[i] == 'Iron']
mixes = {c: shares(v) for c, v in groups.items()}
print('\nshower   Mg    Na    Fe   (n)')
for c, m in mixes.items(): print('%-7s %.3f %.3f %.3f (%d)' % (c, *m, len(groups[c])))

def normalized(c): return c / (LUMINANCE @ c)
modelled = {}
for code, x in fits.items(): modelled[code] = normalized(into_gamut(to_rgb(bases[found[code][1]] @ x)))
truth = {c: normalized(into_gamut(to_rgb(s))) for c, s in measured.items()}
print('\nlinear rgb at luminance 1: measured, refitted')
for c in truth: print(c, np.round(truth[c], 2), np.round(modelled[c], 2))

def c_array(v): return '{' + ', '.join('%.4ff' % x for x in v) + '}'
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, 'w') as f:
    f.write('//Written by src/python/meteor-mapper/bake.py. Do not edit.\n#pragma once\n\n')
    f.write('//Linear sRGB of one unit of energy from each source of light, where Mg has a luminance of 1.\n')
    for n in NAMES: f.write('const float METEOR_RGB_%s[3] = %s;\n' % (n.upper(), c_array(rgb[n])))
    f.write('\n//Shares of the Mg, Na and Fe multiplets in measured meteors of each shower, from Vojacek et al. 2015.\n')
    f.write('//NORMAL is the mean of the catalogue\'s ordinary meteors, for showers it does not hold.\n')
    for c, m in mixes.items(): f.write('const float METEOR_MIX_%s[3] = %s;\n' % (c, c_array(m)))
    f.write('\n//The colours of whole meteors as measured, at a luminance of 1, for the tests.\n')
    for c, m in truth.items(): f.write('//MEASURED %s %s\n' % (c, ' '.join('%.3f' % v for v in m)))

if '--sheet' in sys.argv:
    from PIL import Image, ImageDraw
    encode = lambda c: tuple(int(255 * (12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055)) for v in np.clip(c / c.max(), 0, 1))
    img = Image.new('RGB', (760, 60 * (len(truth) + 1) + 20), (20, 20, 24)); d = ImageDraw.Draw(img)
    for i, n in enumerate(NAMES):
        d.rectangle([10 + i * 105, 10, 105 + i * 105, 50], fill=encode(rgb[n])); d.text((14 + i * 105, 14), n, fill=(0, 0, 0))
    for j, c in enumerate(truth):
        y = 70 + j * 60
        d.text((10, y + 15), c, fill=(255, 255, 255))
        d.rectangle([60, y, 260, y + 45], fill=encode(truth[c])); d.rectangle([260, y, 460, y + 45], fill=encode(modelled[c]))
        d.text((470, y + 15), 'measured | refitted', fill=(200, 200, 200))
    img.save(sys.argv[sys.argv.index('--sheet') + 1])
