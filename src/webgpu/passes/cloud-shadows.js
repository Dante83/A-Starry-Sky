//How much sun and moon light gets through the clouds. Ported from cloud-shadow-map.glsl,
//cloud-ground-shadow-map.glsl and the parts of CloudRenderer.js that bake them, which carry
//the reasoning and the measurements behind every constant.
//
//  const shadows = new CloudShadows(skyDirector, U, D);    U, D from nodes/cloud-density.js
//  shadows.tick();       each frame, after U.cloudNoiseOffset is set and before the march
//  shadows.midMap        the mid deck's shadow on the clouds under it, observer centred
//  shadows.midMapExtent  uniform, meters it spans (cloudShadowMapExtent in the GLSL)
//  shadows.groundShadow  both decks' shadow on the world: CloudRenderer's contract
//
//Both hold transmittance: r sun direct, g sun diffuse, b and a the same for the moon.
//three rebuilds the mips when a map is next sampled, so once a frame at most.
import * as THREE from 'three/webgpu';
import {Fn, If, Loop, float, int, uint, vec2, vec3, vec4, uvec2, select, textureStore, storageTexture, uniform, instanceIndex} from 'three/tsl';
import {CLOUD_DIFFUSION_K, CLOUD_NOISE_WRAP, MID_CLOUD_DEPTHS, SPECIES_BASE_FRACTIONS, speciesValue} from '../nodes/cloud-density.js';

const MID_MAP_SIZE = 768;
const MID_MAP_SAMPLES = 8;
const MID_MAP_MIN_EXTENT = 64000.0;
const MID_MAP_MAX_EXTENT = 240000.0;

const GROUND_SAMPLES = 24;
const GROUND_MAX_PATH = 60000.0;
//Must match the floor on cosLight in starryCloudShadowAlong (world lighting).
const GROUND_MIN_COS_LIGHT = 0.02;
//Two cascades, one layer each. Both extents divide CLOUD_NOISE_WRAP.
const CASCADES = [{extent: 8000.0, strips: 8}, {extent: 90000.0, strips: 16}];
const FINE_EXTENT = CASCADES[0].extent, WIDE_EXTENT = CASCADES[1].extent;
const JUMP_FRACTION = 0.125;
const MAX_DRIFT_TEXELS = 0.05;
const MAX_CENTRE_SHIFT = 0.4 * WIDE_EXTENT;
//Below this height a light reaches no cloud.
const LIGHT_REACHES_CLOUDS_Y = -0.16;

const configure = function(t, wrapping){
  t.format = THREE.RGBAFormat;
  t.type = THREE.HalfFloatType;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = wrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = true;
  //r185 sets this on a StorageTexture only; without it an array's mips stay empty.
  t.mipmapsAutoUpdate = true;
  return t;
};

//Direct, and the forward scattered rest.
const throughSlab = function(opticalDepth){
  const direct = opticalDepth.negate().exp().toVar();
  return vec2(direct, float(1.0).div(opticalDepth.mul(CLOUD_DIFFUSION_K).add(1.0)).sub(direct).max(0.0));
};

export class CloudShadows {
  constructor(skyDirector, U, D){
    const {renderer, skyState} = skyDirector;
    const clouds = skyDirector.assetManager.data.skyCloud;
    const sunPosition = uniform(skyState.sun.position), moonPosition = uniform(skyState.moon.position);
    const R = U.cloudObserverRadius;
    //A point on a spherical shell, height meters over the observer, at xz.
    const onShell = (xz, height) => vec3(xz.x, float(height).sub(xz.dot(xz).div(R.mul(2.0))), xz.y);

    //The mid deck
    const midMap = this.midMap = configure(new THREE.StorageTexture(MID_MAP_SIZE, MID_MAP_SIZE), THREE.ClampToEdgeWrapping);
    const midMapExtent = this.midMapExtent = uniform(MID_MAP_MIN_EXTENT);
    const throughMidDeck = Fn(function([c, light]){
      const depth = D.midTop().sub(D.midBase()).toVar();
      const pathLength = depth.div(light.dot(D.localUp(c)).max(0.05)).min(depth.mul(8.0)).toVar();
      const stepLength = pathLength.div(MID_MAP_SAMPLES).toVar();
      const opticalDepth = float(0.0).toVar();
      Loop(MID_MAP_SAMPLES, function({i}){
        const q = c.add(light.mul(float(i).add(0.5).mul(stepLength).sub(pathLength.mul(0.5)))).toVar();
        opticalDepth.addAssign(stepLength.mul(D.midDensityCheap(q, q.length())));
      });
      return throughSlab(opticalDepth);
    });
    const midBake = Fn(function(){
      const texel = uvec2(instanceIndex.mod(MID_MAP_SIZE), instanceIndex.div(MID_MAP_SIZE)).toVar();
      const xz = vec2(texel).add(0.5).div(MID_MAP_SIZE).sub(0.5).mul(midMapExtent).toVar();
      const c = onShell(xz, D.midBase().add(D.midTop()).mul(0.5)).toVar();
      textureStore(midMap, texel, vec4(throughMidDeck(c, sunPosition), throughMidDeck(c, moonPosition)));
    })().compute(MID_MAP_SIZE * MID_MAP_SIZE);

    const tickMidMap = function(){
      const midDeckMiddle = clouds.midHeight + 0.5 * (MID_CLOUD_DEPTHS[0] + clouds.midType * (MID_CLOUD_DEPTHS[1] - MID_CLOUD_DEPTHS[0]));
      //The lower of the lights that are up; the map serves both.
      let lightY = 1.0;
      [skyState.sun, skyState.moon].forEach(function({position}){
        if(position.y > -0.1) lightY = Math.min(lightY, position.y);
      });
      const reach = 2.2 * midDeckMiddle / Math.max(lightY, 0.05);
      midMapExtent.value = Math.min(Math.max(reach, MID_MAP_MIN_EXTENT), MID_MAP_MAX_EXTENT);
      renderer.compute(midBake);
    };

    //The ground
    const SIZE = Math.max(64, Math.round(768 * (clouds.shadowResolution || 1.0)));
    const rowsPerStrip = CASCADES.map(cascade => Math.ceil(SIZE / cascade.strips));
    //Fixed at load, from the tags: clouds that come down below it later lose the part under it.
    const planeHeight = clouds.coverage > 0.0 ? clouds.startHeight * SPECIES_BASE_FRACTIONS[0] : clouds.midHeight;
    const groundMap = configure(new THREE.StorageArrayTexture(SIZE, SIZE, 2), THREE.RepeatWrapping);
    const G = {
      centre: uniform(new THREE.Vector2()), planeHeight: uniform(planeHeight),
      sunOn: uniform(1.0), moonOn: uniform(0.0),
      //First row and number of rows to bake this frame, for the fine cascade and the wide.
      fineFirst: uniform(0, 'uint'), fineRows: uniform(SIZE, 'uint'), wideFirst: uniform(0, 'uint'), wideRows: uniform(SIZE, 'uint')
    };
    const throughEverything = Fn(function([c, towards]){
      const result = vec2(1.0, 0.0).toVar();
      //Only the heights that hold any cloud at all.
      const lowOn = D.mostCoverage().greaterThan(0.0).toVar(), shell = D.shellOver(c.xz).toVar();
      const bottom = select(lowOn, shell.x, float(1e9)).toVar();
      const top = select(lowOn, shell.y, float(-1e9)).toVar();
      If(D.mostMidCoverage().greaterThan(0.0), function(){
        bottom.assign(bottom.min(D.midBase()));
        top.assign(top.max(D.midTop()));
      });
      const up = D.localUp(c).toVar();
      const light = towards.toVar(), cosLight = light.dot(up).toVar(), arrives = float(1.0).toVar();
      //A light lower than the floor is marched as if it stood at the floor, direction and all.
      If(cosLight.lessThan(GROUND_MIN_COS_LIGHT), function(){
        const level = light.sub(up.mul(cosLight)).toVar();
        const levelLength = level.length().toVar();
        If(levelLength.lessThan(1e-4), () => { arrives.assign(0.0); });
        cosLight.assign(GROUND_MIN_COS_LIGHT);
        light.assign(level.div(levelLength.max(1e-4)).mul(Math.sqrt(1.0 - GROUND_MIN_COS_LIGHT * GROUND_MIN_COS_LIGHT)).add(up.mul(GROUND_MIN_COS_LIGHT)));
      });
      const h = D.height(c).toVar();
      const start = bottom.sub(h).max(0.0).div(cosLight).toVar();
      const end = top.sub(h).max(0.0).div(cosLight).min(GROUND_MAX_PATH).toVar();
      If(arrives.greaterThan(0.5).and(top.greaterThan(bottom)).and(end.greaterThan(start)), function(){
        const stepLength = end.sub(start).div(GROUND_SAMPLES).toVar();
        const opticalDepth = float(0.0).toVar();
        Loop(GROUND_SAMPLES, function({i}){
          const q = c.add(light.mul(start.add(float(i).add(0.5).mul(stepLength)))).toVar();
          opticalDepth.addAssign(stepLength.mul(D.densityCheap(q, q.length())));
        });
        result.assign(throughSlab(opticalDepth));
      });
      return result;
    });
    //One dispatch for both cascades: the fine one's rows, then the wide one's.
    const groundBake = Fn(function(){
      const row = instanceIndex.div(SIZE).toVar();
      const wide = row.greaterThanEqual(G.fineRows).toVar();
      const pick = (a, b) => select(wide, b, a);
      const k = pick(row, row.sub(G.fineRows)).toVar();
      //Strips run on past the last row back to the first. With a size the strips do not
      //divide, the last strip hangs over the edge.
      const y = pick(G.fineFirst, G.wideFirst).add(k).mod(pick(uint(rowsPerStrip[0] * CASCADES[0].strips), uint(rowsPerStrip[1] * CASCADES[1].strips))).toVar();
      If(k.lessThan(pick(G.fineRows, G.wideRows)).and(y.lessThan(uint(SIZE))), function(){
        const texel = uvec2(instanceIndex.mod(SIZE), y).toVar();
        const extent = pick(float(FINE_EXTENT), float(WIDE_EXTENT)).toVar();
        //The place in the cloud field this texel is pinned to, nearest the window's centre.
        const xz = vec2(texel).add(0.5).div(SIZE).mul(extent).sub(U.cloudNoiseOffset).toVar();
        xz.subAssign(xz.sub(G.centre).div(extent).add(0.5).floor().mul(extent));
        const c = onShell(xz, G.planeHeight).toVar();
        const sun = vec2(1.0, 0.0).toVar(), moon = vec2(1.0, 0.0).toVar();
        If(G.sunOn.greaterThan(0.5), () => { sun.assign(throughEverything(c, sunPosition)); });
        If(G.moonOn.greaterThan(0.5), () => { moon.assign(throughEverything(c, moonPosition)); });
        storageTexture(groundMap).depth(int(pick(uint(0), uint(1)))).store(texel, vec4(sun, moon));
      });
    })().compute(SIZE * CASCADES.reduce((rows, cascade, i) => rows + cascade.strips * rowsPerStrip[i], 0));

    //From the real base of the low deck's species to the top of the highest deck.
    const fade = new THREE.Vector2(
      clouds.coverage > 0.0 ? clouds.startHeight * speciesValue(SPECIES_BASE_FRACTIONS, clouds.type) : clouds.midHeight,
      clouds.midCoverage > 0.0 ? clouds.midHeight + MID_CLOUD_DEPTHS[1] : clouds.endHeight);
    fade.y = Math.max(fade.y, fade.x + 1.0);
    const ground = this.groundShadow = {
      fade,
      enabled: clouds.coverage > 0.0 || clouds.midCoverage > 0.0,
      ready: false,
      texture: groundMap,
      planeHeight,
      observerRadius: U.cloudObserverRadius.value,
      //xy the observer in the cloud field, z extent, w meters a texel. Live.
      cascades: [new THREE.Vector4(), new THREE.Vector4()],
      centre: new THREE.Vector2(),
      stripsPerFrame: [1, 1],
      resolution: SIZE
    };

    const isOn = position => position.y > LIGHT_REACHES_CLOUDS_Y ? 1.0 : 0.0;
    const updateCentre = function(){
      const light = isOn(skyState.sun.position) ? skyState.sun.position : skyState.moon.position;
      const reach = planeHeight / Math.max(light.y, 0.05);
      ground.centre.set(light.x * reach, light.z * reach);
      const shift = ground.centre.length();
      if(shift > MAX_CENTRE_SHIFT) ground.centre.multiplyScalar(MAX_CENTRE_SHIFT / shift);
    };
    //How far a shadow slides per meter of cloud height, from the light moving.
    const lightDrift = function(current, previous){
      const cy = Math.max(current.y, 0.05), py = Math.max(previous.y, 0.05);
      return Math.hypot(current.x / cy - previous.x / py, current.z / cy - previous.z / py);
    };
    const lever = Math.max(fade.y - planeHeight, 1.0);
    let driftRate = 0.0;
    //Enough strips a frame that no texel goes stale by more than the allowance.
    const stripsNeeded = function(cascade){
      const perFrame = driftRate * lever;
      if(!(perFrame > 0.0)) return 1;
      return Math.min(cascade.strips, Math.max(1, Math.ceil(cascade.strips * perFrame / (MAX_DRIFT_TEXELS * cascade.extent / SIZE))));
    };
    const jumped = (now, before) => Math.abs(now - before - CLOUD_NOISE_WRAP * Math.round((now - before) / CLOUD_NOISE_WRAP)) > JUMP_FRACTION * FINE_EXTENT;
    const previous = {offset: new THREE.Vector2(), sun: new THREE.Vector3(), moon: new THREE.Vector3(), sunOn: -1.0, moonOn: -1.0, known: false};
    const cursor = [0, 0];

    const tickGround = function(){
      const offset = U.cloudNoiseOffset.value, sun = skyState.sun.position, moon = skyState.moon.position;
      const sunOn = isOn(sun), moonOn = isOn(moon);
      updateCentre();
      G.centre.value.copy(ground.centre);
      G.sunOn.value = sunOn;
      G.moonOn.value = moonOn;
      //A light coming up or going down changes every texel at once, and so does a jump.
      const whole = sunOn !== previous.sunOn || moonOn !== previous.moonOn ||
        jumped(offset.x, previous.offset.x) || jumped(offset.y, previous.offset.y);
      let drift = 0.0;
      if(previous.known){
        if(sunOn > 0.5) drift = Math.max(drift, lightDrift(sun, previous.sun));
        if(moonOn > 0.5) drift = Math.max(drift, lightDrift(moon, previous.moon));
      }
      driftRate = Math.max(drift, driftRate * 0.9);

      const rows = [0, 0];
      CASCADES.forEach(function(cascade, i){
        const count = whole ? cascade.strips : stripsNeeded(cascade);
        rows[i] = count * rowsPerStrip[i];
        G[i === 0 ? 'fineFirst' : 'wideFirst'].value = cursor[i] * rowsPerStrip[i];
        G[i === 0 ? 'fineRows' : 'wideRows'].value = rows[i];
        cursor[i] = (cursor[i] + count) % cascade.strips;
        ground.stripsPerFrame[i] = count;
        ground.cascades[i].set(offset.x, offset.y, cascade.extent, cascade.extent / SIZE);
      });
      renderer.compute(groundBake, SIZE * (rows[0] + rows[1]));

      previous.offset.copy(offset);
      previous.sun.copy(sun);
      previous.moon.copy(moon);
      previous.sunOn = sunOn;
      previous.moonOn = moonOn;
      previous.known = true;
      ground.ready = true;
    };

    this.tick = function(){
      if(clouds.midCoverage > 0.0 || (clouds.ahead && U.aheadMidCoverage.value > 0.0)) tickMidMap();
      if(ground.enabled) tickGround();
    };
  }
}
