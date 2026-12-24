#!/usr/bin/env python3
"""One-shot Emscripten build for A-Starry-Sky's two WASM modules.

    python3 src/python/build-wasm.py state-engine --emsdk PATH
    python3 src/python/build-wasm.py state-engine --dry-run      # print the command only

Name the modules to build; each is copied into dist/wasm. emcc is looked for in --emsdk,
$A_STARRY_SKY_EMSDK, $EMSDK, <repo>/tools/emsdk (git-ignored) and PATH, in that order, and
needs no sourcing: it runs by absolute path with EM_CONFIG set.

_malloc, _free and HEAPF32 are named below because current emcc no longer exports them by
itself, and both the worker and SkyDirector use them. tests/meteors/engine-compare.mjs checks
a rebuilt state engine against another one.
"""

import argparse
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
DIST = REPO_ROOT / 'dist' / 'wasm'

#EXPORTED_FUNCTIONS is a contract with the JS, not a wish list. Every name here was checked
#against an actual call site; `_malloc` and `_free` are in both lists because emscripten stopped
#exporting them by default and both modules allocate from JS.
MODULES = {
    'state-engine': {
        'src_dir': REPO_ROOT / 'src' / 'cpp' / 'state-engine',
        'sources': [
            'SkyState.cpp',
            'autoexposure/LightingAnalyzer.cpp',
            'meteors/MeteorShowers.cpp',
            'world_state/AstroTime.cpp',
            'world_state/Location.cpp',
            'astro_bodies/SkyManager.cpp',
            'astro_bodies/AstronomicalBody.cpp',
            'astro_bodies/Sun.cpp',
            'astro_bodies/Moon.cpp',
            'astro_bodies/Planet.cpp',
            'astro_bodies/planets/Earth.cpp',
            'astro_bodies/OtherPlanet.cpp',
            'astro_bodies/planets/Mercury.cpp',
            'astro_bodies/planets/Venus.cpp',
            'astro_bodies/planets/Mars.cpp',
            'astro_bodies/planets/Jupiter.cpp',
            'astro_bodies/planets/Saturn.cpp',
        ],
        'output': 'state-engine.js',
        'exports': [
            '_main', '_setupSky', '_updateSky', '_updateMeteors',
            '_initializeMeteringAndLightingDependencies', '_updateMeteringData',
            '_updateDirectLighting', '_updateHemisphericalLightingData',
            '_malloc', '_free',
        ],
    },
    'interpolation-engine': {
        'src_dir': REPO_ROOT / 'src' / 'cpp' / 'interpolation-engine',
        'sources': ['SkyInterpolator.cpp', 'color/ColorInterpolator.cpp'],
        'output': 'interpolation-engine.js',
        'exports': [
            '_main', '_setupInterpolators', '_updateFinalAstronomicalValues',
            '_updateAstronomicalTimeData', '_tick_astronomicalInterpolations',
            '_setSunAndMoonTimeTo', '_denormalizeSkyIntensity0', '_updateLightingValues',
            '_tick_lightingInterpolations', '_bolometricMagnitudeToLuminosity',
            '_luminosityToAtmosphericIntensity', '_initializeLightingValues',
            '_malloc', '_free',
        ],
    },
}

RUNTIME_METHODS = ['HEAPF32']


NO_EMSDK_MESSAGE = """No Emscripten toolchain found.

Install one into this repo (it is git-ignored, and about 1.7 GB):

    git clone https://github.com/emscripten-core/emsdk.git {local}
    {local}/emsdk install latest
    {local}/emsdk activate latest

then re-run this script. No sourcing required - it finds tools/emsdk on its own.

If you already have an emsdk elsewhere, point at it once with --emsdk PATH, or export
A_STARRY_SKY_EMSDK=PATH. Do not rely on a checkout of another project being present."""


def find_toolchain(explicit=None):
    """Locate emcc and the environment it needs. Returns (emcc_path, env) or None.

    Setting EM_CONFIG is enough on its own: the emsdk's .emscripten reads
    os.getenv('EM_CONFIG') and derives NODE_JS, LLVM_ROOT and BINARYEN_ROOT from the directory
    it sits in, which is why this does not have to reproduce what emsdk_env.sh exports.
    """
    roots = []
    if explicit:
        roots.append(Path(explicit).expanduser().resolve())
    for name in ('A_STARRY_SKY_EMSDK', 'EMSDK'):
        value = os.environ.get(name)
        if value:
            roots.append(Path(value))
    roots.append(REPO_ROOT / 'tools' / 'emsdk')

    for root in roots:
        emcc = root / 'upstream' / 'emscripten' / 'emcc'
        config = root / '.emscripten'
        if emcc.exists() and config.exists():
            env = dict(os.environ)
            env['EMSDK'] = str(root)
            env['EM_CONFIG'] = str(config)
            return (str(emcc), env)

    on_path = shutil.which('emcc')
    if on_path:
        return (on_path, dict(os.environ))
    return None


def emcc_command(module):
    exports = ','.join('"{}"'.format(name) for name in module['exports'])
    runtime = ','.join('"{}"'.format(name) for name in RUNTIME_METHODS)
    return (
        ['emcc']
        + module['sources']
        + [
            '-O3',
            '-s', 'WASM=1',
            '-s', 'ALLOW_MEMORY_GROWTH=1',
            '-s', 'EXPORTED_FUNCTIONS=[{}]'.format(exports),
            '-s', 'EXPORTED_RUNTIME_METHODS=[{}]'.format(runtime),
            '-o', module['output'],
        ]
    )


def build(name, module, dry_run, toolchain=None):
    print('\n=== {} ==='.format(name))
    command = emcc_command(module)
    if toolchain is not None:
        command = [toolchain[0]] + command[1:]
    print('  cd {}'.format(module['src_dir']))
    print('  {}'.format(' '.join(command)))
    if dry_run:
        return True

    missing = [s for s in module['sources'] if not (module['src_dir'] / s).exists()]
    if missing:
        print('  MISSING SOURCES: {}'.format(', '.join(missing)))
        return False

    started = time.time()
    result = subprocess.run(command, cwd=str(module['src_dir']),
                            capture_output=True, text=True,
                            env=toolchain[1] if toolchain else None)
    if result.returncode != 0:
        print('  FAILED after {:.1f}s'.format(time.time() - started))
        print(result.stderr.rstrip())
        return False
    print('  built in {:.1f}s'.format(time.time() - started))
    if result.stderr.strip():
        print('  emcc said: {}'.format(result.stderr.strip()))

    DIST.mkdir(parents=True, exist_ok=True)
    for produced in (module['output'], module['output'].replace('.js', '.wasm')):
        source = module['src_dir'] / produced
        if not source.exists():
            print('  emcc reported success but did not write {}'.format(produced))
            return False
        shutil.copy2(source, DIST / produced)
        print('  copied {} -> {}'.format(produced, DIST))
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('modules', nargs='+', choices=list(MODULES),
                        help='modules to build')
    parser.add_argument('--dry-run', action='store_true',
                        help='print the emcc commands without running them')
    parser.add_argument('--emsdk', default=None,
                        help='path to an emsdk root, if it is not on PATH or in tools/emsdk')
    args = parser.parse_args()

    toolchain = None
    if not args.dry_run:
        toolchain = find_toolchain(args.emsdk)
        if toolchain is None:
            print(NO_EMSDK_MESSAGE.format(local=REPO_ROOT / 'tools' / 'emsdk'))
            return 1
        print('emcc: {}'.format(toolchain[0]))

    selected = args.modules
    ok = True
    for name in selected:
        ok = build(name, MODULES[name], args.dry_run, toolchain) and ok

    if args.dry_run:
        print('\nDry run only. Nothing was compiled.')
        return 0
    if not ok:
        print('\nAt least one module failed. dist/wasm is unchanged for those.')
        return 1

    print('\nDone.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
