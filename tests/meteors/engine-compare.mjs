//Checks a rebuilt state engine against another build of it, number by number.
//  node tests/meteors/engine-compare.mjs <folder of the old build> [folder of the new one]
import {loadEngine} from './engine.mjs';

const [oldFolder, newFolder = 'dist/wasm'] = process.argv.slice(2);
const FLOATS = 27, SIZE = 32;
const NAMES = ['sun ra', 'sun dec', 'moon ra', 'moon dec', 'mercury ra', 'mercury dec', 'venus ra', 'venus dec', 'mars ra', 'mars dec',
  'jupiter ra', 'jupiter dec', 'saturn ra', 'saturn dec', 'sidereal time', 'sun light', 'sun scale', 'moon light', 'moon scale',
  'moon parallactic', 'earthshine', 'mercury light', 'venus light', 'mars light', 'jupiter light', 'saturn light', 'moon phase'];
const places = [[29.37, -100.9], [69.6, 18.9], [-33.9, 151.2], [0.0, 0.0], [51.5, -0.1]];
const dates = [];
for(let year = 1200; year <= 2400; year += 7) for(let k = 0; k < 6; ++k) dates.push([year, 1 + (year + 2 * k) % 12, 1 + (year * 3 + k * 5) % 28, (k * 7) % 24, (year + k * 11) % 60, 12.5]);

function run(M){
  const states = [], at = M._malloc(FLOATS * 4);
  for(const [lat, lon] of places){
    M._setupSky(lat, lon, 2020, 1, 1, 0, 0, 0, at);
    for(const d of dates){ M._updateSky(...d, 0); states.push(Array.from(M.HEAPF32.subarray(at / 4, at / 4 + FLOATS))); }
  }
  //The lighting half, on a made up sky and transmittance table
  const n = SIZE * SIZE, buffer = c => M._malloc(c * 4);
  const [xyz, weights, ground, table, fog, sky, hemi, direct, indirect] = [n * 3, n, 3, n * 3, 3, n * 4, 18, 3, 3].map(buffer);
  M.HEAPF32.set([0.5, 0.4, 0.3], ground / 4);
  for(let i = 0; i < n * 3; ++i) M.HEAPF32[table / 4 + i] = 0.5 + 0.5 * Math.sin(i * 0.013);
  for(let i = 0; i < n * 4; ++i) M.HEAPF32[sky / 4 + i] = 0.2 + 0.2 * Math.cos(i * 0.007);
  for(const p of [hemi, direct, indirect, fog]) M.HEAPF32.fill(0, p / 4, p / 4 + 3);
  M.HEAPF32.fill(0, hemi / 4, hemi / 4 + 18);
  M._initializeMeteringAndLightingDependencies(SIZE, SIZE, xyz, weights, ground, table, fog);
  const light = [M._updateMeteringData(sky)];
  for(const y of [-0.4, -0.01, 0.05, 0.6]){
    light.push(M._updateDirectLighting(0.0, y, 0.03, 0.03, 0.4, 10.0, 0.2, light[0], direct, indirect));
    M._updateHemisphericalLightingData(sky, hemi, 0.3, 0.9);
    for(const [p, c] of [[direct, 3], [indirect, 3], [hemi, 18], [fog, 3], [xyz, 60]]) light.push(...M.HEAPF32.subarray(p / 4, p / 4 + c));
  }
  let time = Infinity;
  for(let k = 0; k < 5; ++k){ const t = performance.now(); for(const d of dates) M._updateSky(...d, 0); time = Math.min(time, (performance.now() - t) / dates.length); }
  return {states, light, time};
}
const a = run(await loadEngine(oldFolder)), b = run(await loadEngine(newFolder));
const gap = (x, y) => Object.is(x, y) || (Number.isNaN(x) && Number.isNaN(y)) ? 0 : Math.abs(x - y) / Math.max(1e-6, Math.abs(x), Math.abs(y));
let failed = 0;
NAMES.forEach(function(name, i){
  let worst = 0, where = 0;
  a.states.forEach((s, k) => { const g = gap(s[i], b.states[k][i]); if(!(g <= worst)){ worst = g; where = k; } });
  if(!(worst < 1e-5)){ ++failed; console.log(`${name}: ${a.states[where][i]} against ${b.states[where][i]} on ${dates[where % dates.length]}`); }
});
a.light.forEach((v, i) => { if(!(gap(v, b.light[i]) < 1e-5)){ ++failed; console.log(`lighting value ${i}: ${v} against ${b.light[i]}`); } });
console.log(`${a.states.length} skies, ${a.light.length} lighting values, ${failed} differ. One update takes ${a.time.toFixed(4)} ms, was; ${b.time.toFixed(4)} ms, now.`);
process.exit(failed ? 1 : 0);
