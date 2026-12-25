//Marches the clouds into a map of the sky once a frame, as CloudRenderer.js does, which
//carries the reasoning behind each constant. In compute, in this order:
//  shadows   the mid deck's shadow on the clouds under it, and both decks' on the ground
//  ambient   the mean light of three skies, from last frame's maps
//  midSky    a 32 x 32 map of the mid deck alone, for the next frame's ambient
//  march     one texel of the march map in every side x side, packed together
//  merge     those, with the rest of the march map carried along by wind and camera
//  resolve   the full size map, blended into its reprojected history
//The dome, sun and moon all read the result from cloudMap.
//
//Cover, type, heights and wind are read from data.skyCloud every frame, so weather can change
//them. A deck that is only sometimes there needs some cover in its tag, or it is not built.
import * as THREE from 'three/webgpu';
import {Fn, If, float, int, ivec2, uvec2, vec2, vec3, vec4, globalId, storage, texture, textureStore, uniform} from 'three/tsl';
import {createCloudUniforms, updateCloudUniforms, createCloudDensity, speciesValue, wrapNoiseOffset, SPECIES_BASE_FRACTIONS, SPECIES_DEPTHS, MID_CLOUD_DEPTHS} from '../nodes/cloud-density.js';
import {createCloudMarch, mapDirection, mergeAt, resolveAt} from '../nodes/cloud-march.js';
import {CloudShadows} from './cloud-shadows.js';
import {PrecipitationMap} from './precipitation-map.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyContext} from '../context.js';

const TAA_BLEND = 0.30;
const HISTORY_MAX_GAP_MS = 1000.0;
const TIME_SMOOTHING = 0.05;
const HALTON_LENGTH = 16;
//Of a whole texel of the march. All of it smooths edges no better, and still clouds tremble more.
const JITTER = 0.5;
const LIGHT_REACHES_CLOUDS_Y = -0.16;
const SUN_OUTSHINES_MOON_Y = 0.0;
const MID_SKY_SIZE = 32;
const TINT_INTERVAL = 8, TINT_EASING = 0.12, TINT_RANGE = [0.02, 4.0], TINT_FLOOR = 1e-6;
const VARIANTS = {sun: ['sun'], moon: ['moon'], both: ['sun', 'moon']};

const halton = function(index, base){
  let result = 0.0, fraction = 1.0 / base;
  for(let i = index; i > 0; i = Math.floor(i / base)){
    result += (i % base) * fraction;
    fraction /= base;
  }
  return result;
};
const jitterSequence = Array.from({length: HALTON_LENGTH}, (_, i) => new THREE.Vector2(halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5));

//The texel marched in each block on frame rank: an ordered dither matrix, inverted.
const bayerOffset = function(rank, side, out){
  const bits = Math.round(Math.log2(side));
  let x = 0, y = 0;
  for(let i = 0; i < bits; ++i){
    const digit = (rank >> (2 * (bits - 1 - i))) & 3;
    const yb = digit & 1, xb = ((digit >> 1) ^ yb) & 1;
    x |= xb << i;
    y |= yb << i;
  }
  return out.set(x, y);
};

const createMap = function(size, filter = THREE.LinearFilter){
  const t = new THREE.StorageTexture(size, size);
  t.type = THREE.HalfFloatType;
  t.format = THREE.RGBAFormat;
  t.colorSpace = THREE.NoColorSpace;
  t.minFilter = t.magFilter = filter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.generateMipmaps = false;
  return t;
};
//8 x 8 tiles, so that the pixels of a workgroup look at the same cloud.
const groups = size => [Math.ceil(size / 8), Math.ceil(size / 8), 1];
const pass = (size, body) => Fn(function(){
  const texel = ivec2(globalId.xy).toVar();
  body(texel);
})().compute(groups(size), [8, 8]);

export class CloudRenderer {
  constructor(skyDirector){
    const {A, U, T, data} = skyContext(skyDirector);
    const {renderer, skyState, assetManager} = skyDirector;
    const clouds = data.skyCloud;
    const C = createCloudUniforms(skyDirector);
    const D = createCloudDensity(C);
    const shadows = new CloudShadows(skyDirector, C, D);
    this.groundShadow = shadows.groundShadow;
    //Where it rains under them, and the mean light of three skies: see precipitation-map.js and ambient above
    const precipitation = this.precipitation = new PrecipitationMap(skyDirector, C, D);

    const RESOLVE_SIZE = skyDirector.cloudMapSize, MARCH_SIZE = RESOLVE_SIZE / 2;
    //1 / side^2 of the texels on screen are marched each frame, 1 / offscreenSide^2 of the
    //rest. Live; side 1 marches everything, and 4 is cheaper but leaves specks on sunlit cloud. After changing what the clouds are, or jumping
    //the clock, call invalidateHistory.
    this.amortize = {side: 2, offscreenSide: 8, marginDegrees: 15.0};
    let reset = true;
    this.invalidateHistory = () => { reset = true; };

    const ground = data.skyLighting.groundColor;
    const ambientBuffer = new THREE.StorageBufferAttribute(new Float32Array(12), 4);
    Object.assign(this, {ambient: ambientBuffer, cloudUniforms: C, cloudDensity: D});
    const around = rainAround(skyDirector);
    around.follow(precipitation, ambientBuffer);
    const M = {
      steps: uniform(clouds.numberOfRayMarchSteps + 0.0),
      groundAlbedo: uniform(new THREE.Vector3(...[ground.red, ground.green, ground.blue].map(c => Math.pow(c / 255.0, 2.2)))),
      ambient: storage(ambientBuffer, 'vec4', 3).toReadOnly(),
      frame: uniform(0.0), jitter: uniform(new THREE.Vector2()),
      side: uniform(1, 'int'), offset: uniform(new THREE.Vector2(), 'ivec2'),
      //Off screen, one cycle in cycles marches a tile; cycle is this frame's.
      cycles: uniform(1, 'int'), cycle: uniform(0, 'int'),
      viewForward: uniform(new THREE.Vector3()), viewCosHalfAngle: uniform(-2.0),
      //Camera motion minus wind motion since last frame, sky frame, meters
      shift: uniform(new THREE.Vector3()),
      lowHeight: uniform(0.0), midHeight: uniform(0.0), midSplit: uniform(0.0),
      historyBlend: uniform(1.0)
    };
    //The height each deck moves at
    const setHeights = function(){
      const lowBase = clouds.startHeight * speciesValue(SPECIES_BASE_FRACTIONS, clouds.type);
      const lowTop = Math.min(lowBase + speciesValue(SPECIES_DEPTHS, clouds.type), clouds.endHeight);
      M.lowHeight.value = 0.5 * (lowBase + Math.max(lowTop, lowBase));
      M.midHeight.value = clouds.midHeight + 0.5 * (MID_CLOUD_DEPTHS[0] + clouds.midType * (MID_CLOUD_DEPTHS[1] - MID_CLOUD_DEPTHS[0]));
      M.midSplit.value = clouds.midCoverage > 0.0 || clouds.ahead ? clouds.midHeight : 1e9;
    };
    //One fixed tile of noise, which the march walks through time itself.
    const blueNoise = texture(assetManager.images.blueNoiseImages[0] || new THREE.DataTexture(new Uint8Array(4), 1, 1));
    const march = createCloudMarch(A, U, C, D, {mie: T.mie, rayleigh: T.rayleigh, transmittance: T.transmittance, blueNoise,
      shadowMap: shadows.midMap, shadowMapExtent: shadows.midMapExtent}, M);

    const nearest = THREE.NearestFilter;
    const packed = createMap(MARCH_SIZE), packedDepth = createMap(MARCH_SIZE, nearest);
    const marched = [createMap(MARCH_SIZE), createMap(MARCH_SIZE)];
    const marchedDepth = [createMap(MARCH_SIZE, nearest), createMap(MARCH_SIZE, nearest)];
    const resolved = [createMap(RESOLVE_SIZE), createMap(RESOLVE_SIZE)];
    const midSkyMap = createMap(MID_SKY_SIZE);
    this.cloudMap = resolved[1];

    const depthTexel = meters => vec4(meters.mul(0.001), 0.0, 1.0, 1.0);   //b = 1: a real sample
    //Each variant only holds the lights it needs: the moon's code cost a quarter of the
    //frame by day even while it was skipped.
    const forVariants = build => Object.fromEntries(Object.entries(VARIANTS).map(([name, lights]) => [name, build(lights)]));
    const marchPasses = forVariants(lights => pass(MARCH_SIZE, function(block){
      const cloud = vec4(0.0).toVar(), depth = vec4(0.0).toVar();
      const texel = block.mul(M.side).add(M.offset).toVar();
      const centre = mapDirection(vec2(texel).add(0.5).div(MARCH_SIZE));
      const tile = block.x.shiftRight(3).add(block.y.shiftRight(3).mul(3)).mod(M.cycles);
      If(centre.dot(M.viewForward).greaterThan(M.viewCosHalfAngle).or(tile.equal(M.cycle)), function(){
        const direction = mapDirection(vec2(texel).add(0.5).add(M.jitter).div(MARCH_SIZE)).toVar();
        If(direction.y.greaterThan(0.0), function(){
          const meters = float(0.0).toVar();
          cloud.assign(march.rayMarch(direction, texel, lights, false, meters));
          depth.assign(depthTexel(meters));
        });
      });
      textureStore(packed, uvec2(block), cloud);
      textureStore(packedDepth, uvec2(block), depth);
    }));
    const hasMidDeck = clouds.midCoverage > 0.0;
    const midSkyPasses = hasMidDeck ? forVariants(lights => pass(MID_SKY_SIZE, function(texel){
      const cloud = vec4(0.0).toVar();
      const direction = mapDirection(vec2(texel).add(0.5).div(MID_SKY_SIZE)).toVar();
      If(direction.y.greaterThan(0.0), () => { cloud.assign(march.rayMarch(direction, texel, lights, true, float(0.0).toVar())); });
      textureStore(midSkyMap, uvec2(texel), cloud);
    })) : null;

    //The rest ping-pong. i is the map being written.
    const ambientOut = storage(ambientBuffer, 'vec4', 3);
    const ambientPasses = [0, 1].map(i => Fn(function(){
      [null, texture(midSkyMap), texture(resolved[1 - i])].forEach(function(map, sky){
        ambientOut.element(sky).assign(vec4(march.meanSkyRadiance(map), 1.0));
      });
    })().compute(1, [1]));
    const mergePasses = [0, 1].map(i => pass(MARCH_SIZE, function(texel){
      const L = {packed: texture(packed), packedDepth: texture(packedDepth), history: texture(marched[1 - i]), historyDepth: texture(marchedDepth[1 - i])};
      const [cloud, depth] = mergeAt(texel, MARCH_SIZE, L, M, C);
      textureStore(marched[i], uvec2(texel), cloud);
      textureStore(marchedDepth[i], uvec2(texel), depth);
    }));
    const resolvePasses = [0, 1].map(i => pass(RESOLVE_SIZE, function(texel){
      const L = {march: texture(marched[i]), marchDepth: texture(marchedDepth[i]), history: texture(resolved[1 - i])};
      textureStore(resolved[i], uvec2(texel), resolveAt(texel, RESOLVE_SIZE, MARCH_SIZE, L, M, C));
    }));

    const selectVariant = function(){
      const sun = skyState.sun.position.y, moon = skyState.moon.position.y;
      if(moon <= LIGHT_REACHES_CLOUDS_Y || sun > SUN_OUTSHINES_MOON_Y) return 'sun';
      return sun > LIGHT_REACHES_CLOUDS_Y ? 'both' : 'moon';
    };

    //The colour the clouds give the sky light under them, for LightingManager.
    this.skyLightTint = new THREE.Vector3(1.0, 1.0, 1.0);
    this.skyLightTintLive = false;
    const tintTarget = new THREE.Vector3(1.0, 1.0, 1.0);
    let reading = false;
    const readTint = async () => {
      if(reading) return;
      reading = true;
      try{
        const mean = new Float32Array(await renderer.getArrayBufferAsync(ambientBuffer));
        const tint = [0, 1, 2].map(c => (Math.max(mean[8 + c], 0.0) + TINT_FLOOR) / (Math.max(mean[c], 0.0) + TINT_FLOOR));
        if(tint.every(Number.isFinite)){
          tintTarget.fromArray(tint.map(x => Math.min(Math.max(x, TINT_RANGE[0]), TINT_RANGE[1])));
          if(!this.skyLightTintLive) this.skyLightTint.copy(tintTarget);
          this.skyLightTintLive = true;
        }
      }
      finally{
        reading = false;
      }
    };

    const forward = new THREE.Vector3();
    const lookAt = function(camera, marginDegrees){
      M.viewCosHalfAngle.value = -2.0;   //no camera: everything is on screen
      if(!camera || !camera.isPerspectiveCamera) return;
      camera.getWorldDirection(forward);
      M.viewForward.value.set(-forward.z, forward.y, -forward.x);
      const tanHalfV = Math.tan(0.5 * camera.fov * Math.PI / 180.0);
      const halfAngle = Math.atan(tanHalfV * Math.hypot(1.0, camera.aspect)) + marginDegrees * Math.PI / 180.0;
      if(halfAngle < Math.PI) M.viewCosHalfAngle.value = Math.cos(halfAngle);
    };

    const previousCamera = new THREE.Vector2();
    //How far the wind has carried the clouds. Added up step by step, so a change of wind turns
    //the clouds and does not throw them across the sky.
    const drift = clouds.velocity.clone().multiplyScalar(clouds.startSeed / 500.0), blown = new THREE.Vector2();
    let previousTick = 0.0, smoothedStep = 1000.0 / 60.0;
    let frame = 0, index = 0;

    this.tick = this.firstTick = function(t){
      if(!assetManager.hasLoadedImages) return;
      U.update(t);
      if(frame === 0){
        blueNoise.value = assetManager.images.blueNoiseImages[0];
        //Build every variant now, so that dawn and dusk do not stall a frame.
        [marchPasses, midSkyPasses].forEach(list => list && Object.values(list).forEach(p => renderer.compute(p, [1, 1, 1])));
      }

      const step = t - previousTick;
      const historyUsable = frame > 0 && step > 0.0 && step < HISTORY_MAX_GAP_MS;
      if(historyUsable){
        smoothedStep += (step - smoothedStep) * TIME_SMOOTHING;
      }
      blown.copy(clouds.velocity).multiplyScalar(historyUsable ? smoothedStep / 500.0 : 0.0);
      drift.add(blown);
      updateCloudUniforms(C, clouds, historyUsable ? smoothedStep * 0.001 : 0.0);
      setHeights();
      const camera = skyDirector.globalCameraPosition, x = -camera.z, z = -camera.x;
      C.cloudNoiseOffset.value.set(wrapNoiseOffset(x - drift.x), wrapNoiseOffset(z - drift.y));
      M.shift.value.set((x - previousCamera.x) - blown.x, 0.0, (z - previousCamera.y) - blown.y);

      const settings = this.amortize;
      const wanted = settings ? settings.side : 1, cycleLength = wanted * wanted;
      const everything = reset || !historyUsable || wanted <= 1;
      const side = everything ? 1 : wanted;
      reset = false;
      const jitter = settings && settings.jitter === false ? 0.0 : JITTER;
      M.jitter.value.copy(jitterSequence[(frame + (wanted > 1 ? Math.floor(frame / cycleLength) : 0)) % HALTON_LENGTH]).multiplyScalar(jitter);
      M.frame.value = frame % 4096;
      M.side.value = side;
      M.offset.value.set(0, 0);
      M.viewCosHalfAngle.value = -2.0;
      if(!everything){
        bayerOffset(frame % cycleLength, side, M.offset.value);
        const k = Math.floor((settings.offscreenSide || side) / side);
        M.cycles.value = k * k;
        M.cycle.value = Math.floor(frame / cycleLength) % (k * k);
        if(k > 1) lookAt(skyDirector.camera, settings.marginDegrees || 0.0);
      }
      M.historyBlend.value = historyUsable ? TAA_BLEND : 1.0;

      shadows.tick();
      precipitation.tick();
      around.tick(t);
      const variant = selectVariant();
      renderer.compute(ambientPasses[index]);
      if(frame % TINT_INTERVAL === 0) readTint();
      if(this.skyLightTintLive) this.skyLightTint.lerp(tintTarget, TINT_EASING);
      if(midSkyPasses) renderer.compute(midSkyPasses[variant]);
      renderer.compute(marchPasses[variant], groups(MARCH_SIZE / side));
      renderer.compute(mergePasses[index]);
      renderer.compute(resolvePasses[index]);

      this.cloudMap = resolved[index];
      index = 1 - index;
      previousCamera.set(x, z);
      previousTick = t;
      ++frame;
    };
  }
}
