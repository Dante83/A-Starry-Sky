//Checks the meteors against the radiants, the rates and the real meteors they stand for.
//  node tests/meteors/meteors.mjs [folder of the build]
import fs from 'node:fs';
import os from 'node:os';
import {Worker, isMainThread, parentPort, workerData} from 'node:worker_threads';
import {loadEngine} from './engine.mjs';

const M = await loadEngine(process.argv[2] || 'dist/wasm');
const HEADER = 16, POINTS = 32, STRIDE = HEADER + POINTS * 5, MAXIMUM = 4096;
const DEG = Math.PI / 180;
const NAMES = ['Quadrantids', 'Lyrids', 'Eta Aquariids', 'Alpha Capricornids', 'S. delta Aquariids', 'Perseids', 'Draconids', 'Orionids', 'S. Taurids',
  'N. Taurids', 'Leonids', 'Geminids', 'Ursids', 'helion', 'antihelion', 'north apex', 'south apex', 'north toroidal', 'south toroidal', 'anywhere'];
const state = M._malloc(27 * 4), out = M._malloc(MAXIMUM * STRIDE * 4);
function batch(place, date, {seconds = 300, speed = 1, rate = 1, faintest = 99, seed = 1} = {}){
  M._setupSky(...place, ...date, state);
  const lst = M.HEAPF32[state / 4 + 14];
  const count = M._updateMeteors(...date, seconds, speed, rate, faintest, seed, out, MAXIMUM);
  const list = [];
  for(let i = 0; i < count; ++i){
    const f = M.HEAPF32.slice(out / 4 + i * STRIDE, out / 4 + (i + 1) * STRIDE);
    const track = [];
    for(let k = 0; k < POINTS; ++k){ const at = HEADER + k * 5; track.push({s: f[at], light: f[at + 1], rgb: [...f.slice(at + 2, at + 5)]}); }
    list.push({start: f[0], duration: f[1], p: [...f.slice(2, 5)], d: [...f.slice(5, 8)], apparent: f[8], shower: f[9], speed: f[10], magnitude: f[11], peakHeight: f[12], train: f[13], track, raw: f});
  }
  return {list, lst};
}
let failed = 0;
const check = function(ok, text){ if(!ok) ++failed; console.log((ok ? 'ok    ' : 'FAIL  ') + text); };
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const median = a => [...a].sort((x, y) => x - y)[a.length >> 1];
//A place on the star map as a direction: x north, y up, z west
function toSky(ra, dec, lat, lst){
  const h = lst - ra * DEG, d = dec * DEG, f = lat * DEG;
  return [Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(h), Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(h), Math.cos(d) * Math.sin(h)];
}
//Table 5 of the IMO's 2027 calendar: J2000 solar longitude of the peak, radiant, ZHR, and a latitude to watch from
const PEAKS = {0: [283.15, 230, 49, 80, 45], 1: [32.32, 271, 34, 18, 35], 2: [45.5, 338, -1, 50, -10], 3: [128, 307, -10, 5, 0], 4: [128, 340, -16, 25, -20],
  5: [140, 48, 58, 110, 45], 6: [195.4, 263, 56, 5, 55], 7: [208, 95, 16, 20, 20], 8: [223, 52, 15, 7, 20], 9: [230, 58, 22, 5, 25], 10: [235.27, 152, 22, 15, 25],
  11: [262.2, 112, 33, 150, 33], 12: [270.7, 217, 76, 10, 60]};
//The sun's J2000 longitude from the short series in the Astronomical Almanac, good to 0.01 degree,
//so the engine is not checked against itself
function sunLongitude(ms){
  const n = ms / 86400000 + 2440587.5 - 2451545.0;
  const g = (357.528 + 0.9856003 * n) * DEG;
  return (((280.460 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g) - 1.39697 * n / 36525) % 360) + 360) % 360;
}
for(const id in PEAKS){
  const [longitude, ra, dec, zhr, lat] = PEAKS[id];
  let ms = Date.UTC(2027, 0, 1);
  for(let k = 0; k < 20; ++k) ms += ((longitude - sunLongitude(ms) + 540 + (k ? 0 : 180)) % 360 - (k ? 180 : 0)) / 0.98565 * 86400000;
  const t = new Date(ms), n = ms / 86400000 + 2440587.5 - 2451545.0;
  //Stand where the radiant is an hour short of its highest
  const lon = ((ra - 15 - (280.46062 + 360.98564737 * n)) % 360 + 540) % 360 - 180;
  PEAKS[id] = {date: [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes(), t.getUTCSeconds()], place: [lat, lon], ra, dec, zhr};
}

//Each shower is counted over enough hours for 2000 of its meteors, every one on its own thread
function pool(id){
  const peak = PEAKS[id], hours = 40, rate = 2000 / (peak.zhr * hours), list = [];
  for(let k = 0; k < hours * 2; ++k) list.push(...batch(peak.place, peak.date, {seconds: 1800, speed: 0, rate, seed: 100 + k}).list.filter(m => m.shower === id));
  return {id, hours, rate, list};
}
if(!isMainThread){
  parentPort.on('message', id => parentPort.postMessage(pool(id)));
}
else{
const pools = {}, counts = {};
await new Promise(function(resolve, reject){
  const waiting = Object.keys(PEAKS).map(Number), total = waiting.length;
  for(let i = 0; i < Math.min(total, Math.max(1, os.availableParallelism() >> 1)); ++i){
    const worker = new Worker(new URL(import.meta.url), {argv: process.argv.slice(2)});
    const next = () => { if(waiting.length) worker.postMessage(waiting.shift()); else worker.terminate(); };
    worker.on('error', reject);
    worker.on('message', function(p){ pools[p.id] = p.list; counts[p.id] = p; if(Object.keys(pools).length === total) resolve(); next(); });
    next();
  }
});
console.log('\nRadiants and rates at each peak');
for(const [id, peak] of Object.entries(PEAKS)){
  const mine = pools[id], {hours, rate} = counts[id];
  const {lst} = batch(peak.place, peak.date);
  const radiant = toSky(peak.ra, peak.dec, peak.place[0], lst);
  const sum = [0, 1, 2].map(i => -mean(mine.map(m => m.d[i])));
  const off = Math.acos(Math.min(1, (sum[0] * radiant[0] + sum[1] * radiant[1] + sum[2] * radiant[2]) / Math.hypot(...sum))) / DEG;
  //One observer's field, 52.5 degrees round a point 50 degrees up, all round the compass
  const inField = [];
  for(let a = 0; a < 360; a += 15){
    const g = [Math.cos(50 * DEG) * Math.cos(a * DEG), Math.sin(50 * DEG), Math.cos(50 * DEG) * Math.sin(a * DEG)];
    inField.push(mine.filter(function(m){
      const peakPoint = m.track.reduce((x, y) => y.light > x.light ? y : x);
      const q = m.p.map((v, i) => v + m.d[i] * peakPoint.s);
      return (q[0] * g[0] + q[1] * g[1] + q[2] * g[2]) / Math.hypot(...q) > Math.cos(52.5 * DEG);
    }).length);
  }
  const seen = mean(inField) / hours / rate, due = peak.zhr * radiant[1];
  check(off < 1.0 && Math.abs(seen / due - 1) < 0.12, `${NAMES[id].padEnd(20)} radiant off ${off.toFixed(2)} deg, ${seen.toFixed(1)} an hour in view for ${due.toFixed(1)} due, share in view ${(mean(inField) / mine.length).toFixed(3)}, mean magnitude ${mean(mine.map(m => m.apparent)).toFixed(1)}`);
}

//The renderer's own code for where a direction falls among the stars, against the usual way from a
//right ascension and declination to galactic coordinates. Its frame is (cos b cos A, -sin b, cos b sin A), A = 122.932 - l.
const uniforms = fs.readFileSync(new URL('../../src/webgpu/uniforms.js', import.meta.url), 'utf8');
const horizonToGalactic = new Function('THREE', uniforms.slice(uniforms.indexOf('const NGP_RA'), uniforms.indexOf('//Generic directions')).replace('export ', '') + 'return horizonToGalactic;')
  ({Vector3: function(x, y, z){ return [x, y, z]; }});
let worst = 0;
for(const [id, peak] of Object.entries(PEAKS)){
  const {lst} = batch(peak.place, peak.date);
  const from = [0, 1, 2].map(i => -mean(pools[id].map(m => m.d[i]))), length = Math.hypot(...from);
  const star = horizonToGalactic(...from.map(v => v / length), peak.place[0] * DEG, lst);
  const ra = (peak.ra - 192.85948) * DEG, dec = peak.dec * DEG, ngp = 27.12825 * DEG;
  const b = Math.asin(Math.sin(ngp) * Math.sin(dec) + Math.cos(ngp) * Math.cos(dec) * Math.cos(ra));
  const A = Math.atan2(Math.cos(dec) * Math.sin(ra), Math.cos(ngp) * Math.sin(dec) - Math.sin(ngp) * Math.cos(dec) * Math.cos(ra));
  const due = [Math.cos(b) * Math.cos(A), -Math.sin(b), Math.cos(b) * Math.sin(A)];
  worst = Math.max(worst, Math.acos(Math.min(1, star[0] * due[0] + star[1] * due[1] + star[2] * due[2])) / DEG);
}
check(worst < 0.5, `every radiant sits on its own stars, as the renderer draws them, to ${worst.toFixed(2)} deg`);

console.log('\nAgainst the meteors of Vojacek et al. 2015');
const folder = new URL('../../src/python/meteor-mapper/data/', import.meta.url);
const read = name => fs.readFileSync(new URL(name, folder), 'latin1').split('\n').filter(l => l.startsWith('SX'));
const real = read('table4.dat').map(l => ({zenith: +l.slice(50, 55), begin: +l.slice(61, 66), end: +l.slice(67, 71), magnitude: +l.slice(72, 76), speed: +l.slice(84, 90), kind: l.slice(96).trim()})).filter(m => m.kind !== 'Iron');
//How high theirs start and end by speed, over the whole catalogue: a shower has only two to four of them, and
//those differ by 10 km and more
function trend(key){
  const x = mean(real.map(m => m.speed)), y = mean(real.map(m => m[key]));
  const slope = real.reduce((a, m) => a + (m.speed - x) * (m[key] - y), 0) / real.reduce((a, m) => a + (m.speed - x) ** 2, 0);
  const at = v => y + slope * (v - x);
  return {at, scatter: Math.sqrt(mean(real.map(m => (m[key] - at(m.speed)) ** 2)))};
}
const begins = trend('begin'), ends = trend('end');
const codes = {PER: 5, GEM: 11, LEO: 10, LYR: 1, ORI: 7, QUA: 0};
for(const id of Object.values(codes)){
  const close = pools[id].filter(m => m.magnitude < 1.5 && m.magnitude > -3 && -m.d[1] > 0.6);
  const heightAt = (m, k) => { const q = m.p.map((v, i) => v + m.d[i] * m.track[k].s); return Math.hypot(q[0], q[1] + 6371, q[2]) - 6371; };
  const begin = median(close.map(m => heightAt(m, 0))), end = median(close.map(m => heightAt(m, 31)));
  const speed = close[0].speed, b = begins.at(speed), e = ends.at(speed);
  check(Math.abs(begin - b) < begins.scatter && Math.abs(end - e) < ends.scatter, `${NAMES[id].padEnd(20)} ${begin.toFixed(0)} to ${end.toFixed(0)} km, theirs ${b.toFixed(0)} +- ${begins.scatter.toFixed(0)} to ${e.toFixed(0)} +- ${ends.scatter.toFixed(0)}, lasting ${median(close.map(m => m.duration)).toFixed(2)} s`);
}

console.log('\nColours: whole meteor, linear rgb at luminance 1');
const header = fs.readFileSync(new URL('../../src/cpp/state-engine/meteors/MeteorColors.h', import.meta.url), 'latin1');
const whole = {};
for(const [, code, values] of header.matchAll(/MEASURED (\w+) (.*)/g)){
  const theirs = values.split(' ').map(Number), sum = [0, 0, 0];
  for(const m of pools[codes[code]].filter(m => m.magnitude < 1.5)) for(let c = 0; c < 3; ++c){
    const total = m.track.reduce((x, k) => x + k.light, 0);
    sum[c] += m.track.reduce((x, k) => x + k.light * k.rgb[c], 0) / total;
  }
  const y = 0.2126 * sum[0] + 0.7152 * sum[1] + 0.0722 * sum[2];
  const ours = whole[code] = sum.map(v => v / y);
  const gap = Math.hypot(...ours.map((v, i) => v - theirs[i]));
  check(gap < 0.4, `${code} ${ours.map(v => v.toFixed(2)).join(' ')}, measured ${theirs.map(v => v.toFixed(2)).join(' ')}`);
}
check(Math.hypot(...whole.GEM.map((v, i) => v - whole.LEO[i])) > 0.5, 'Geminids and Leonids are not the same colour');

console.log('\nAn ordinary night, 10 March 2027 at 35 N');
const strays = [];
for(const [label, hour] of [['evening', 3], ['before dawn', 11]]){
  const list = [];
  for(let k = 0; k < 60; ++k) list.push(...batch([35, -105], [2027, 3, 10, hour, 0, 0], {seconds: 1800, speed: 0, rate: 10, seed: 900 + k}).list);
  strays.push(...list);
  console.log(`      ${label}: ${(list.length / 300).toFixed(1)} an hour over the whole sky`);
}
//Durations run from 0.1 to 1.2 s, and about 8% of sporadics last over 0.8 s: Betzler & de Sousa 2022, as quoted in arXiv 2602.11600
const durations = strays.map(m => m.duration), long = durations.filter(d => d > 0.8).length / durations.length;
check(long > 0.03 && long < 0.14, `${(100 * long).toFixed(0)}% of strays last over 0.8 s, for about 8% due; half last under ${median(durations).toFixed(2)} s`);
const speeds = strays.map(m => m.speed).sort((a, b) => a - b);
check(speeds[speeds.length * 0.05 | 0] < 25 && speeds[speeds.length * 0.95 | 0] > 62, `strays fly at ${speeds[speeds.length * 0.05 | 0].toFixed(0)} to ${speeds[speeds.length * 0.95 | 0].toFixed(0)} km/s`);

console.log('\nThe rest');
const g = PEAKS[11], one = batch(g.place, g.date, {rate: 5}), two = batch(g.place, g.date, {rate: 5}), three = batch(g.place, g.date, {rate: 5, seed: 2});
check(one.list.length > 5 && JSON.stringify(one.list) === JSON.stringify(two.list), 'the same seed gives the same meteors');
check(JSON.stringify(one.list) !== JSON.stringify(three.list), 'another seed gives others');
check(batch(g.place, g.date, {rate: 0}).list.length === 0, 'a rate of 0 gives none');
const fireballs = batch(g.place, g.date, {rate: 20, faintest: -8}).list;
check(fireballs.length > 20 && fireballs.every(m => m.magnitude <= -8), `asked for fireballs, it gives fireballs: ${fireballs.length}, lasting ${median(fireballs.map(m => m.duration)).toFixed(1)} s, brightest at ${median(fireballs.map(m => m.peakHeight)).toFixed(0)} km`);
const all = [...fireballs, ...Object.values(pools).flat(), ...batch(g.place, g.date, {rate: 100, seconds: 300}).list];
check(all.every(m => m.raw.every(Number.isFinite)), 'no NaN');
check(all.every(m => m.track.every((k, i) => k.light >= 0 && k.rgb.every(v => v >= 0) && (i === 0 || k.s >= m.track[i - 1].s))), 'tracks run forwards, and nothing is negative');
check(one.list.every((m, i) => i === 0 || m.start >= one.list[i - 1].start), 'meteors come in the order they start');
const t = performance.now(), storm = batch(PEAKS[10].place, PEAKS[10].date, {rate: 3000}).list.length;
console.log(`      a storm of ${storm} in five minutes takes ${(performance.now() - t).toFixed(1)} ms`);
console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
}
