//Where the clouds are, for every pass that needs to know: the sky map march, the mid deck's
//shadow on the clouds under it, and both decks' shadow on the ground. Ported from
//cloud-density.glsl, which explains every constant and choice below; names match it.
//
//  const U = createCloudUniforms(skyDirector);    once; set U.cloudNoiseOffset each frame
//  updateCloudUniforms(U, clouds, seconds);       each frame: takes up changes to data.skyCloud
//  const D = createCloudDensity(U);
//
//Positions q are vec3 nodes, meters from the observer, y up, in the sky frame. distance is
//meters along the view ray, for the far fades. Each of these is one real WGSL function,
//however often it is called:
//  D.densityFull(q, distance), D.densityCheap(q, distance)    extinction per meter, both decks
//  D.mayHaveDensity(q, distance)                              bool, never false inside cloud
//  D.lowDensityFull/lowDensityCheap/lowMayHaveDensity         one deck alone
//  D.midDensityFull/midDensityCheap/midMayHaveDensity
//Inlined:
//  D.height(q), D.localUp(q), D.distanceToHeight(mu, H)       the curved layers
//  D.speciesBase(type), D.speciesTop(type)                    meters
//  D.shellBase(), D.shellTop(), D.shapeScale(), D.stepScale() the low deck
//  D.shellOver(xz)                                            its base and top near one place
//  D.clearAhead(xz, height, mu)                              meters free of low cloud, with C.ahead on
//  D.mostCoverage(), D.mostMidCoverage(), D.tallestType()     the most there is in sight
//  D.midBase(), D.midTop(), D.midExtinction()                 the mid deck
//Every texture read names its level, so all of them are safe inside branches and loops.
import * as THREE from 'three/webgpu';
import {Fn, If, float, int, vec2, vec3, vec4, mix, select, smoothstep, texture, texture3D, uniform, uniformArray} from 'three/tsl';

//Every cloud texture repeats over this many meters, whatever cloudShapeScale is.
export const CLOUD_NOISE_WRAP = 360000.0;
export const wrapNoiseOffset = x => x - CLOUD_NOISE_WRAP * Math.floor(x / CLOUD_NOISE_WRAP);

//Of the light that a slab of optical depth tau scatters forward: 1 / (1 + K tau).
export const CLOUD_DIFFUSION_K = 0.11;

//Stratus, stratocumulus, cumulus, congestus, cumulonimbus.
export const SPECIES_BASE_FRACTIONS = [0.4, 0.8, 1.0, 1.0, 1.0];
export const SPECIES_DEPTHS = [400.0, 700.0, 1500.0, 5000.0, 10000.0];
const SPECIES_SCALES = [1.0, 1.0, 1.0, 2.0, 3.0];
//Altocumulus, altostratus.
export const MID_CLOUD_DEPTHS = [250.0, 1500.0];
const MID_CLOUD_DENSITY_SCALES = [0.08, 0.008];
const MID_CLOUD_SHAPE_AMOUNTS = [0.7, 0.08];
const MID_CLOUD_DETAIL_AMOUNTS = [0.7, 0.1];

//One of the species tables above at a cloud type, on the CPU.
export const speciesValue = function(table, type){
  const s = Math.min(Math.max(type, 0.0), 1.0) * 4.0;
  const i = Math.min(Math.floor(s), 3);
  return table[i] + (s - i) * (table[i + 1] - table[i]);
};

const CLOUD_SHAPE_TILE = 5000.0;
const CLOUD_DETAIL_TILE = 200.0;
//The detail repeats dozens of times across a cloud, and showed as rows of dots. The large noise
//bends it by up to this many meters, so that no two repeats line up.
const CLOUD_DETAIL_BEND = 250.0;
const CLOUD_WEATHER_TILE = 60000.0;
const CLOUD_COVERAGE_VARIATION = 0.6;
const CLOUD_TYPE_VARIATION = 0.3;
const CLOUD_COVERAGE_FILTER_WIDTH = 0.6;
const CLOUD_SHAPE_ALTERING_BIAS = 0.5;
const CLOUD_EDGE_WIDTH = 0.6;
const CLOUD_TOWERING_COVERAGE_OFFSET = 0.006;
const CLOUD_DENSITY_SCALE = 0.2;
const CLOUD_DETAIL_FADE_START = 15000.0;
const CLOUD_DETAIL_FADE_END = 50000.0;
const CLOUD_DETAIL_MEAN_WISPY = 0.15;
const CLOUD_DETAIL_MEAN_BILLOWY = 0.3;
const CLOUD_FAR_FADE_START_FRACTION = 0.6;
const CLOUD_BASE_EROSION = 0.3;
const MID_CLOUD_FOOTPRINT_TILE = 6000.0;
const MID_CLOUD_CLUMP_TILE = 24000.0;
const MID_CLOUD_PATCH_TILE = 30000.0;
const MID_CLOUD_SHAPE_TILE = 300.0;
const MID_CLOUD_DETAIL_TILE = 100.0;
const MID_CLOUD_PATCH_OFFSET = [17000.0, 41000.0];
const MID_CLOUD_COVERAGE_VARIATION = 1.0;
const MID_CLOUD_CLUMP_WEIGHT = 0.5;
const MID_CLOUD_ROW_WAVELENGTH = 1000.0;
const MID_CLOUD_ROW_STRENGTH = 0.1;
const MID_CLOUD_ROW_BEND = 12.0;

//The recipe coverages that cover 0%, 10% ... 100% of the sky. The four tables of the GLSL,
//side by side so that one read fetches them all: heaps, sheets, altocumulus, altostratus.
const COVERAGE_TABLES = [
  [0.0, 0.0, 0.0, 0.0], [0.077, 0.036, 0.097, 0.073], [0.091, 0.066, 0.116, 0.094], [0.105, 0.090, 0.131, 0.109],
  [0.119, 0.111, 0.144, 0.123], [0.131, 0.131, 0.157, 0.136], [0.145, 0.151, 0.170, 0.149], [0.161, 0.172, 0.184, 0.162],
  [0.180, 0.194, 0.201, 0.177], [0.210, 0.221, 0.226, 0.196], [0.42, 0.35, 0.34, 0.246]
];

//Heaps come at 1, 1.2, 1.5, 2, 3 or 6 times the size, so that their noise still tiles.
const shapeScaleOf = type => 6.0 / Math.max(Math.round(6.0 / speciesValue(SPECIES_SCALES, type)), 1);
//Weather on its way. data.skyCloud.ahead, when set, lays the weather out along the wind, so that a
//front comes up over the horizon and crosses the sky:
//  {towards: Vector2, first, spacing, places: Float32Array}
//towards is the unit direction the weather comes from (sky frame, x north, y west); places holds
//AHEAD_PLACES rows, spacing meters apart along it, the first at first meters. The rows should
//ride along with the weather: move first, and give a row new values only when it is out of sight.
export const AHEAD_PLACES = 32;
//coverage, type, density, startHeight, midCoverage, highCoverage, highType, unused
export const AHEAD_STRIDE = 8;
export const createAheadUniforms = () => ({
  on: uniform(0.0),
  //xy towards, z where the first row is, w one over the spacing
  line: uniform(new THREE.Vector4(1.0, 0.0, 0.0, 0.0)),
  low: uniformArray(Array.from({length: AHEAD_PLACES}, () => new THREE.Vector4()), 'vec4'),
  //mid coverage, high coverage, high type, size of the heaps
  high: uniformArray(Array.from({length: AHEAD_PLACES}, () => new THREE.Vector4(0.0, 0.0, 0.0, 1.0)), 'vec4')
});
export function updateAheadUniforms(W, ahead){
  W.on.value = ahead ? 1.0 : 0.0;
  if(!ahead) return;
  W.line.value.set(ahead.towards.x, ahead.towards.y, ahead.first, 1.0 / ahead.spacing);
  const p = ahead.places;
  for(let i = 0, k = 0; i < AHEAD_PLACES; ++i, k += AHEAD_STRIDE){
    W.low.array[i].set(p[k], p[k + 1], p[k + 2], p[k + 3]);
    W.high.array[i].set(p[k + 4], p[k + 5], p[k + 6], shapeScaleOf(p[k + 1]));
  }
}
//The rows either side of a place, and how far it is from one to the other.
export const aheadAt = function(W, xz){
  const at = xz.dot(W.line.xy).sub(W.line.z).mul(W.line.w).clamp(0.0, AHEAD_PLACES - 1.001).toVar();
  const row = int(at).toVar();
  return {row, next: row.add(1), between: at.sub(float(row)).toVar()};
};

//Seconds for one size of heap to dissolve into the next.
const SHAPE_FADE_SECONDS = 15.0;

//The uniforms every cloud pass shares, so the shadows always belong to the clouds drawn.
export function createCloudUniforms(skyDirector){
  const data = skyDirector.assetManager.data, clouds = data.skyCloud, atmosphere = data.skyAtmosphericParameters;
  const library = skyDirector.cloudLUTLibrary;
  const wind = new THREE.Vector2(1.0, 0.0);
  if(clouds.velocity.lengthSq() > 0.0) wind.set(clouds.velocity.x, clouds.velocity.y).normalize();
  return {
    cloudBaseNoise: library.baseNoise,
    cloudDetailNoise: library.detailNoise,
    cloudWeatherMap: library.weatherMap,
    cloudCoverage: uniform(clouds.coverage),
    cloudType: uniform(clouds.type),
    cloudDensity: uniform(clouds.density),
    //x the size of the heaps, y the size they are turning into, z how far along that is
    cloudShapeScales: uniform(new THREE.Vector3(shapeScaleOf(clouds.type), shapeScaleOf(clouds.type), 0.0)),
    cloudStartHeight: uniform(clouds.startHeight),
    cloudEndHeight: uniform(clouds.endHeight),
    cloudFadeInEndPercent: uniform(clouds.fadeInEndPercent),
    cloudFadeOutStartPercent: uniform(clouds.fadeOutStartPercent),
    cloudCutoffDistance: uniform(clouds.cutoffDistance),
    cloudObserverRadius: uniform((atmosphere.radiusOfEarth + atmosphere.cameraHeight) * 1000.0),
    //Camera position minus wind drift, sky frame x/z, wrapped by wrapNoiseOffset.
    cloudNoiseOffset: uniform(new THREE.Vector2()),
    cloudWindDirection: uniform(wind),
    midCloudCoverage: uniform(clouds.midCoverage),
    midCloudType: uniform(clouds.midType),
    midCloudHeight: uniform(clouds.midHeight),
    ahead: createAheadUniforms(),
    //The low deck's lowest base and highest top anywhere in sight, its tallest type and most cover
    aheadLow: uniform(new THREE.Vector4()),
    aheadMidCoverage: uniform(0.0),
    //For each row, the heights that can hold low cloud, x to y, or an empty range
    aheadShells: uniformArray(Array.from({length: AHEAD_PLACES}, () => new THREE.Vector2()), 'vec2')
  };
}

//What the clouds are can change while they are drawn: weather writes to data.skyCloud. Not
//how fast: a change should take minutes of cloud, or the smoothing over time drags behind.
export function updateCloudUniforms(U, clouds, seconds){
  U.cloudCoverage.value = clouds.coverage;
  U.cloudType.value = clouds.type;
  U.cloudDensity.value = clouds.density;
  U.cloudStartHeight.value = clouds.startHeight;
  U.cloudEndHeight.value = clouds.endHeight;
  U.midCloudCoverage.value = clouds.midCoverage;
  U.midCloudType.value = clouds.midType;
  U.midCloudHeight.value = clouds.midHeight;
  const scales = U.cloudShapeScales.value;
  if(scales.z === 0.0) scales.y = shapeScaleOf(clouds.type);
  if(scales.y !== scales.x) scales.z += seconds / SHAPE_FADE_SECONDS;
  if(scales.z >= 1.0) scales.set(scales.y, scales.y, 0.0);

  const ahead = clouds.ahead, most = U.aheadLow.value;
  updateAheadUniforms(U.ahead, ahead);
  if(!ahead) return;
  most.set(1e9, 0.0, 0.0, 0.0);
  U.aheadMidCoverage.value = 0.0;
  for(let i = 0; i < AHEAD_PLACES; ++i){
    const [coverage, type, , start, mid] = ahead.places.subarray(i * AHEAD_STRIDE);
    const reach = 0.5 * CLOUD_TYPE_VARIATION;
    const base = t => start * speciesValue(SPECIES_BASE_FRACTIONS, t);
    //Depth and base both rise with type, so the ends of its range are the ends of the shell
    const bottom = base(type - reach), top = Math.min(base(type + reach) + speciesValue(SPECIES_DEPTHS, type + reach), clouds.endHeight);
    U.aheadShells.array[i].set(coverage > 0.0 ? bottom : 1e9, coverage > 0.0 ? top : -1e9);
    if(Math.abs(ahead.first + i * ahead.spacing) > clouds.cutoffDistance + ahead.spacing) continue;
    U.aheadMidCoverage.value = Math.max(U.aheadMidCoverage.value, mid);
    if(!(coverage > 0.0)) continue;
    most.x = Math.min(most.x, bottom);
    most.y = Math.max(most.y, top);
    most.z = Math.max(most.z, type);
    most.w = Math.max(most.w, coverage);
  }
}

export function createCloudDensity(U){
  const R = U.cloudObserverRadius;
  const coverageTables = uniformArray(COVERAGE_TABLES.map(row => new THREE.Vector4(...row)), 'vec4');

  const remap01 = (x, a, b) => x.sub(a).div(float(b).sub(a));
  const linearGradient = (zero, one, x) => x.sub(zero).div(float(one).sub(zero)).clamp(0.0, 1.0);
  const weatherMap = xz => texture(U.cloudWeatherMap, xz).level(0);

  //Written so the planet radius cancels exactly (see the GLSL).
  const height = function(q){
    const s = R.mul(2.0).mul(q.y).add(q.dot(q)).toVar();
    return s.div(R.mul(R).add(s).sqrt().add(R));
  };
  const localUp = q => vec3(q.x, q.y.add(R), q.z).normalize();
  const distanceToHeight = function(mu, H){
    const b = R.mul(mu).toVar(), c = H.mul(R.mul(2.0).add(H)).toVar();
    return c.div(b.add(b.mul(b).add(c).sqrt()));
  };

  const speciesKey = function(type, table){
    const s = type.clamp(0.0, 1.0).mul(4.0).toVar();
    const leg = i => mix(float(table[i]), float(table[i + 1]), s.sub(i));
    return select(s.lessThan(1.0), leg(0), select(s.lessThan(2.0), leg(1), select(s.lessThan(3.0), leg(2), leg(3))));
  };
  const travelling = U.ahead.on.greaterThan(0.5);
  const speciesBase = (type, start = U.cloudStartHeight) => start.mul(speciesKey(type, SPECIES_BASE_FRACTIONS));
  const speciesTop = (type, start) => speciesBase(type, start).add(speciesKey(type, SPECIES_DEPTHS)).min(U.cloudEndHeight);
  const lowestType = type => type.sub(0.5 * CLOUD_TYPE_VARIATION).clamp(0.0, 1.0), highestType = type => type.add(0.5 * CLOUD_TYPE_VARIATION).clamp(0.0, 1.0);
  const shellBase = () => select(travelling, U.aheadLow.x, speciesBase(lowestType(U.cloudType)));
  const shellTop = () => select(travelling, U.aheadLow.y, speciesTop(highestType(U.cloudType)));
  //What there is anywhere in sight
  const mostCoverage = () => select(travelling, U.aheadLow.w, U.cloudCoverage);
  const mostMidCoverage = () => select(travelling, U.aheadMidCoverage, U.midCloudCoverage);
  const tallestType = () => select(travelling, U.aheadLow.z, U.cloudType);
  //The low deck over one place: {coverage, type, density, start, scales}
  const lowHere = function(xz){
    const here = vec4(U.cloudCoverage, U.cloudType, U.cloudDensity, U.cloudStartHeight).toVar(), sizes = vec3(U.cloudShapeScales).toVar();
    If(travelling, function(){
      const {row, next, between} = aheadAt(U.ahead, xz);
      here.assign(mix(U.ahead.low.element(row), U.ahead.low.element(next), between));
      sizes.assign(vec3(U.ahead.high.element(row).w, U.ahead.high.element(next).w, between));
      If(sizes.x.equal(sizes.y), () => { sizes.z.assign(0.0); });
    });
    return {coverage: here.x, type: here.y, density: here.z, start: here.w, scales: sizes};
  };
  const midCoverageHere = function(xz){
    const coverage = float(U.midCloudCoverage).toVar();
    If(travelling, function(){
      const {row, next, between} = aheadAt(U.ahead, xz);
      coverage.assign(mix(U.ahead.high.element(row).x, U.ahead.high.element(next).x, between));
    });
    return coverage;
  };
  //How far a rising ray can safely jump from here without meeting low cloud, h being its height
  //and mu its sine. A tenth of a row: cover grows from nothing at the edge of one, so little is lost.
  const clearAhead = function(xz, h, mu){
    const {row, next} = aheadAt(U.ahead, xz);
    const a = U.aheadShells.element(row).toVar(), b = U.aheadShells.element(next).toVar();
    const under = a.x.min(b.x).sub(h).toVar(), over = h.sub(a.y.max(b.y));
    const jump = float(0.1).div(U.ahead.line.w).toVar();
    return select(over.greaterThan(0.0), jump, under.max(0.0).div(mu.max(0.02)).min(jump));
  };
  //The heights that can hold low cloud over one place, for rays that stay near it. x base, y top
  const shellOver = function(xz){
    const here = lowHere(xz);
    return vec2(speciesBase(lowestType(here.type), here.start), speciesTop(highestType(here.type), here.start));
  };
  const scales = U.cloudShapeScales;
  const shapeFade = () => smoothstep(0.0, 1.0, scales.z);
  const shapeScale = () => mix(scales.x, scales.y, shapeFade());
  const stepScale = () => shapeScale().sqrt();
  const stratiformWeight = type => smoothstep(0.1, 0.4, type).oneMinus();

  //The four recipe coverages at a tag coverage.
  const recipeCoverages = function(coverage){
    const x = coverage.clamp(0.0, 1.0).mul(10.0).toVar();
    const i = int(x).min(9).toVar();
    return mix(coverageTables.element(i), coverageTables.element(i.add(1)), x.sub(float(i))).toVar();
  };
  const recipeCoverage = function(coverage, type){
    const k = recipeCoverages(coverage);
    return mix(k.x, k.y, stratiformWeight(type)).sub(smoothstep(0.5, 1.0, type).mul(CLOUD_TOWERING_COVERAGE_OFFSET)).max(0.0);
  };

  const midKey = table => mix(float(table[0]), float(table[1]), U.midCloudType);
  const midBase = () => U.midCloudHeight;
  const midTop = () => U.midCloudHeight.add(midKey(MID_CLOUD_DEPTHS));
  const midExtinction = () => midKey(MID_CLOUD_DENSITY_SCALES);

  //The soft coverage threshold: how far a footprint stands into the cloud, over reach.
  const thresholded = function(footprint, reach){
    const threshold = reach.oneMinus().toVar();
    return remap01(mix(footprint, float(1.0), CLOUD_COVERAGE_FILTER_WIDTH), threshold, threshold.add(CLOUD_COVERAGE_FILTER_WIDTH));
  };
  const farFade = distance => smoothstep(U.cloudCutoffDistance.mul(CLOUD_FAR_FADE_START_FRACTION), U.cloudCutoffDistance, distance).oneMinus();

  //cloudSampleWeather and midCloudSampleWeather. The GLSL returns a struct, empty where there
  //is no cloud; here inCloud(weather) builds what happens where there is some.
  const lowWeather = function(q, distance, inCloud){
    const h = height(q).toVar();
    If(h.greaterThan(shellBase()).and(h.lessThan(shellTop())).and(distance.lessThan(U.cloudCutoffDistance)).and(mostCoverage().greaterThan(0.0)), function(){
      const here = lowHere(q.xz), scales = here.scales, shapeFade = smoothstep(0.0, 1.0, scales.z).toVar();
      const noisePosition = vec3(q.x.add(U.cloudNoiseOffset.x), h, q.z.add(U.cloudNoiseOffset.y)).toVar();
      const map = weatherMap(noisePosition.xz.div(CLOUD_WEATHER_TILE)).toVar();
      const c = here.coverage;
      const coverage = c.add(map.b.sub(0.5).mul(CLOUD_COVERAGE_VARIATION * 4.0).mul(c).mul(c.oneMinus())).clamp(0.0, 1.0).toVar();
      const type = here.type.add(map.a.sub(0.5).mul(CLOUD_TYPE_VARIATION)).clamp(0.0, 1.0).toVar();
      const base = speciesBase(type, here.start).toVar();
      const hf = h.sub(base).div(speciesTop(type, here.start).sub(base).max(1.0)).toVar();
      If(hf.greaterThan(0.0).and(hf.lessThan(1.0)).and(coverage.greaterThan(0.0)), function(){
        const stratiform = stratiformWeight(type).toVar();
        const heaps = map.r.toVar();
        If(scales.x.notEqual(1.0), function(){
          heaps.assign(weatherMap(noisePosition.xz.div(scales.x.mul(CLOUD_WEATHER_TILE))).r);
        });
        If(scales.z.greaterThan(0.0), function(){
          heaps.assign(mix(heaps, weatherMap(noisePosition.xz.div(scales.y.mul(CLOUD_WEATHER_TILE))).r, shapeFade));
        });
        const sheet = smoothstep(0.2, 0.8, map.b).mul(0.5).add(0.5);
        const footprint = mix(heaps, sheet, stratiform);
        const x = hf.pow(mix(float(CLOUD_SHAPE_ALTERING_BIAS), float(1.0), stratiform)).mul(2.0).sub(1.0).max(0.0).toVar();
        const reach = recipeCoverage(coverage, type).mul(x.mul(x).oneMinus()).max(1e-4).toVar();
        const density = thresholded(footprint, reach).mul(CLOUD_COVERAGE_FILTER_WIDTH)
          .div(reach.mul(mix(float(CLOUD_EDGE_WIDTH), float(1.0), stratiform))).clamp(0.0, 1.0).toVar();
        const layerFade = linearGradient(1.0, U.cloudFadeOutStartPercent, hf)
          .mul(linearGradient(0.0, U.cloudFadeInEndPercent.mul(0.25).max(1e-3), hf));
        const fade = farFade(distance).mul(layerFade).mul(hf.mul(0.75).add(0.25)).toVar();
        If(density.mul(fade).greaterThan(0.0), function(){
          inCloud({density, heightFraction: hf, fade, noisePosition, distance, shapeTile: scales.x.mul(CLOUD_SHAPE_TILE), nextShapeTile: scales.y.mul(CLOUD_SHAPE_TILE), shapeFade, thickness: here.density});
        });
      });
    });
  };

  const midWeather = function(q, distance, inCloud){
    const h = height(q).toVar();
    If(h.greaterThan(midBase()).and(h.lessThan(midTop())).and(distance.lessThan(U.cloudCutoffDistance)).and(mostMidCoverage().greaterThan(0.0)), function(){
      const noisePosition = vec3(q.x.add(U.cloudNoiseOffset.x), h, q.z.add(U.cloudNoiseOffset.y)).toVar();
      const hf = h.sub(midBase()).div(midKey(MID_CLOUD_DEPTHS)).toVar();
      const [ox, oy] = MID_CLOUD_PATCH_OFFSET;
      const patches = weatherMap(noisePosition.xz.add(vec2(ox, oy)).div(MID_CLOUD_PATCH_TILE)).toVar();
      const c = midCoverageHere(q.xz);
      const coverage = c.add(patches.b.sub(0.5).mul(MID_CLOUD_COVERAGE_VARIATION * 4.0).mul(c).mul(c.oneMinus())).clamp(0.0, 1.0).toVar();
      If(coverage.greaterThan(0.0), function(){
        const stratiform = U.midCloudType;
        const clumps = weatherMap(noisePosition.xz.add(vec2(oy, ox)).div(MID_CLOUD_CLUMP_TILE)).r.toVar();
        const cells = mix(weatherMap(noisePosition.xz.div(MID_CLOUD_FOOTPRINT_TILE)).r, clumps, MID_CLOUD_CLUMP_WEIGHT).toVar();
        const rows = noisePosition.xz.dot(U.cloudWindDirection).div(MID_CLOUD_ROW_WAVELENGTH).mul(6.28318530718)
          .add(clumps.sub(0.5).mul(MID_CLOUD_ROW_BEND)).cos();
        cells.addAssign(smoothstep(0.35, 0.65, patches.a).mul(rows).mul(MID_CLOUD_ROW_STRENGTH));
        const sheet = smoothstep(0.0, 1.0, patches.b).mul(0.5).add(0.5);
        const footprint = mix(cells, sheet, stratiform).toVar();

        const k = recipeCoverages(coverage);
        const recipe = mix(k.z, k.w, U.midCloudType).toVar();
        const x = hf.pow(CLOUD_SHAPE_ALTERING_BIAS).mul(2.0).sub(1.0).max(0.0).toVar();
        const standing = reach => thresholded(footprint, reach).mul(CLOUD_COVERAGE_FILTER_WIDTH).div(reach).clamp(0.0, 1.0);
        const cellDensity = standing(recipe.mul(x.mul(x).oneMinus()).max(1e-4).toVar());
        const sheetEdge = standing(recipe.max(1e-4).toVar()).toVar();
        const sheetVertical = smoothstep(0.0, 0.2, hf).mul(smoothstep(0.6, 1.0, hf).oneMinus());
        const density = mix(cellDensity, sheetEdge.mul(sheetEdge).mul(sheetVertical), stratiform).toVar();

        const layerFade = mix(linearGradient(1.0, 0.9, hf).mul(linearGradient(0.0, 0.025, hf)).mul(hf.mul(0.75).add(0.25)), float(1.0), stratiform);
        const fade = farFade(distance).mul(layerFade).toVar();
        If(density.mul(fade).greaterThan(0.0), function(){
          inCloud({density, heightFraction: hf, fade, noisePosition, distance, shapeTile: float(MID_CLOUD_SHAPE_TILE), thickness: float(1.0)});
        });
      });
    });
  };

  const erodeShape = function(w, strength){
    const shape = texture3D(U.cloudBaseNoise, w.noisePosition.div(w.shapeTile)).level(0).r.toVar();
    if(w.nextShapeTile) If(w.shapeFade.greaterThan(0.0), function(){
      shape.assign(mix(shape, texture3D(U.cloudBaseNoise, w.noisePosition.div(w.nextShapeTile)).level(0).r, w.shapeFade));
    });
    const amount = mix(float(CLOUD_BASE_EROSION), float(1.0), linearGradient(0.0, 0.2, w.heightFraction)).mul(strength);
    return remap01(w.density, shape.oneMinus().mul(amount), 1.0).clamp(0.0, 1.0).toVar();
  };
  const erodeDetail = (density, modifier) => remap01(density.mul(2.0), modifier.mul(0.5), 1.0).clamp(0.0, 1.0);
  const billowyShare = w => linearGradient(0.2, 0.4, w.heightFraction).toVar();
  const meanModifier = billowy => mix(float(CLOUD_DETAIL_MEAN_WISPY), float(CLOUD_DETAIL_MEAN_BILLOWY), billowy);

  const decks = {
    low: {weather: lowWeather, shape: () => float(1.0), detail: () => float(1.0), scale: () => float(CLOUD_DENSITY_SCALE), detailTile: CLOUD_DETAIL_TILE},
    mid: {weather: midWeather, shape: () => midKey(MID_CLOUD_SHAPE_AMOUNTS), detail: () => midKey(MID_CLOUD_DETAIL_AMOUNTS), scale: midExtinction, detailTile: MID_CLOUD_DETAIL_TILE}
  };
  //A Fn with a layout becomes a WGSL function, but three keeps its code for every later shader,
  //with the first one's names for the uniforms and textures in it. So each shader gets its own.
  const define = function(name, type, body){
    const perShader = new WeakMap();
    return Fn(function([q, distance], builder){
      //builder is a new proxy every call; its cache is the shader's own.
      let made = perShader.get(builder.globalCache);
      if(!made){
        made = Fn(([p, t]) => body(p, t)).setLayout({name, type, inputs: [{name: 'q', type: 'vec3'}, {name: 'distance', type: 'float'}]});
        perShader.set(builder.globalCache, made);
      }
      return made(q, distance);
    });
  };

  const functionsOf = function(name, deck){
    const mayHaveDensity = define(`${name}CloudMayHaveDensity`, 'bool', function(q, distance){
      const found = float(0.0).toVar();
      deck.weather(q, distance, () => { found.assign(1.0); });
      return found.greaterThan(0.5);
    });
    const densityCheap = define(`${name}CloudDensityCheap`, 'float', function(q, distance){
      const result = float(0.0).toVar();
      deck.weather(q, distance, function(w){
        const modifier = meanModifier(billowyShare(w)).mul(deck.detail());
        result.assign(erodeDetail(erodeShape(w, deck.shape()), modifier).mul(w.fade).mul(w.thickness.mul(deck.scale())));
      });
      return result;
    });
    const densityFull = define(`${name}CloudDensityFull`, 'float', function(q, distance){
      const result = float(0.0).toVar();
      deck.weather(q, distance, function(w){
        const density = erodeShape(w, deck.shape());
        If(density.greaterThan(0.0), function(){
          const billowy = billowyShare(w);
          const modifier = meanModifier(billowy).toVar();
          const detailWeight = smoothstep(CLOUD_DETAIL_FADE_START, CLOUD_DETAIL_FADE_END, distance).oneMinus().toVar();
          If(detailWeight.greaterThan(0.0), function(){
            const bend = texture3D(U.cloudBaseNoise, w.noisePosition.div(CLOUD_SHAPE_TILE)).level(0).gba.mul(CLOUD_DETAIL_BEND).toVar();
            const detail = texture3D(U.cloudDetailNoise, w.noisePosition.add(bend).div(deck.detailTile)).level(0).r.toVar();
            modifier.assign(mix(modifier, mix(detail.pow(6.0), detail.oneMinus(), billowy), detailWeight));
          });
          result.assign(erodeDetail(density, modifier.mul(deck.detail())).mul(w.fade).mul(w.thickness.mul(deck.scale())));
        });
      });
      return result;
    });
    return {mayHaveDensity, densityCheap, densityFull};
  };
  const low = functionsOf('low', decks.low), mid = functionsOf('mid', decks.mid);

  return {
    densityFull: define('cloudDensityFull', 'float', (q, distance) => low.densityFull(q, distance).add(mid.densityFull(q, distance))),
    densityCheap: define('cloudDensityCheap', 'float', (q, distance) => low.densityCheap(q, distance).add(mid.densityCheap(q, distance))),
    mayHaveDensity: define('cloudMayHaveDensity', 'bool', function(q, distance){
      const found = low.mayHaveDensity(q, distance).toVar();
      If(found.not(), () => { found.assign(mid.mayHaveDensity(q, distance)); });
      return found;
    }),
    lowDensityFull: low.densityFull, lowDensityCheap: low.densityCheap, lowMayHaveDensity: low.mayHaveDensity,
    midDensityFull: mid.densityFull, midDensityCheap: mid.densityCheap, midMayHaveDensity: mid.mayHaveDensity,
    height, localUp, distanceToHeight, speciesBase, speciesTop, shellBase, shellTop, shellOver, clearAhead, shapeScale, stepScale,
    mostCoverage, mostMidCoverage, tallestType, midCoverageHere, lowCoverageHere: xz => lowHere(xz).coverage,
    midBase, midTop, midExtinction
  };
}
