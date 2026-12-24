//The cloud march and the light on the clouds, ported from cloud-march.glsl, which explains
//every constant and choice below. Runs in compute; each function returns the value of one
//texel. What the clouds are lives in cloud-density.js.
import {Fn, If, Loop, Break, Continue, float, int, ivec2, vec2, vec3, vec4, mix, select, smoothstep, texture, texture3D} from 'three/tsl';
import {METERS_TO_KM} from './atmosphere-functions.js';
import {SKY_MAP_K} from './sky.js';
import {CLOUD_DIFFUSION_K} from './cloud-density.js';

const STEP_GROWTH = 0.004;
const STEP_REFERENCE_DEPTH = 1500.0;
const EMPTY_STRIDE = 3.0, EMPTY_RUN_BEFORE_STRIDE = 2;
//The second when a front may stand far off behind open sky, which takes many (cheap) steps to cross
const MAX_STEPS = 192, MAX_STEPS_AHEAD = 512;
const SKIN_STEP_FRACTION = 0.5, SKIN_TRANSMITTANCE = 0.2, SKIN_BISECTIONS = 4;
const PHASE_FORWARD_G = 0.7, PHASE_BACKWARD_G = -0.2, PHASE_MIX = 0.5;
const OCTAVES = 8;
const DIFFUSION_WEIGHT = 0.5;
const LIGHT_ANGULAR_RADIUS = 0.00465, INTERIOR_SHADOW_BLUR = 1000.0, DIRECT_SHADOW_MIN_BLUR = 150.0;
const SKY_OCCLUSION_SOFTNESS = 0.25;
const NO_INTERVAL = 1e30;
const ONE_OVER_FOUR_PI = 0.25 / Math.PI;
const GOLDEN_RATIO_CONJUGATE = 0.61803398875;

//The stereographic map of the sky. uv has its origin in the first texel, as in the GLSL.
export const mapDirection = function(uv){
  const p = uv.mul(2.0).sub(1.0).mul(SKY_MAP_K).toVar();
  const pSquared = p.dot(p).toVar();
  return vec3(p.x.mul(2.0), pSquared.oneMinus(), p.y.mul(2.0)).div(pSquared.add(1.0));
};
export const directionToMap = direction => direction.xz.div(direction.y.add(1.0).mul(SKY_MAP_K)).mul(0.5).add(0.5);

//Meters along a ray to a shell h above the observer.
export const shellDistance = (r, mu, h) => r.mul(mu).negate().add(r.mul(r).mul(mu).mul(mu).add(r.mul(h).mul(2.0)).add(h.mul(h)).sqrt());

//Catmull-Rom in nine bilinear taps (Jimenez, Filmic SMAA). Never below zero.
export const catmullRom = Fn(function([map, uv, size]){
  const at = uv.mul(size).toVar();
  const texPos1 = at.sub(0.5).floor().add(0.5).toVar();
  const f = at.sub(texPos1).toVar();
  const w0 = f.mul(f.mul(f.mul(-0.5).add(1.0)).sub(0.5)).toVar();
  const w1 = f.mul(f).mul(f.mul(1.5).sub(2.5)).add(1.0).toVar();
  const w2 = f.mul(f.mul(f.mul(-1.5).add(2.0)).add(0.5)).toVar();
  const w3 = f.mul(f).mul(f.mul(0.5).sub(0.5)).toVar();
  const w12 = w1.add(w2).toVar();
  const places = [texPos1.sub(1.0).div(size).toVar(), texPos1.add(w2.div(w12)).div(size).toVar(), texPos1.add(2.0).div(size).toVar()];
  const weights = [w0, w12, w3];
  const result = vec4(0.0).toVar();
  for(let j = 0; j < 3; ++j) for(let i = 0; i < 3; ++i){
    result.addAssign(map.sample(vec2(places[i].x, places[j].y)).level(0).mul(weights[i].x.mul(weights[j].y)));
  }
  return result.max(0.0);
});

//A: atmosphere functions, U: shared sky uniforms, C and D: cloud uniforms and density,
//T: {mie, rayleigh, transmittance, blueNoise, shadowMap}, M: the march's own uniforms
export function createCloudMarch(A, U, C, D, T, M){
  const R = C.cloudObserverRadius;
  const observerY = () => A.radiusToY(R.mul(METERS_TO_KM));
  const through = (x, y) => texture(T.transmittance, vec2(x, y)).level(0).rgb;
  const gate = light => smoothstep(-0.10, -0.02, light.y);
  //Soft cap on the Mie peak: it reaches 50 looking at the sun, and drowned everything.
  const cappedMie = function(cosTheta){
    const phase = A.miePhase(cosTheta).toVar();
    return phase.div(phase.mul(0.1).add(1.0));
  };
  const lights = {
    sun: {position: U.sunPosition, color: vec3(U.sunIntensity), fade: U.sunHorizonFade, channels: v => [v.r, v.g]},
    moon: {position: U.moonPosition, color: U.moonLightColor.mul(U.moonIntensity), fade: U.moonHorizonFade, channels: v => [v.b, v.a]}
  };
  //With the sky's own fades
  const skyLight = light => light.color.mul(light.fade.mul(light.fade).mul(gate(light.position)));

  //Mean radiance of the upper hemisphere over 144 directions, behind whatever map says
  //covers it (null for the clear sky).
  const meanSkyRadiance = map => Fn(function(){
    const y0 = observerY().toVar();
    const sum = vec3(0.0).toVar();
    const colors = [lights.sun, lights.moon].map(light => skyLight(light).toVar());
    Loop({start: int(0), end: int(12), name: 'ring'}, {start: int(0), end: int(12), name: 'k'}, function({ring, k}){
      const y = float(ring).add(0.5).div(12.0).toVar();
      const r = y.mul(y).oneMinus().sqrt().toVar();
      const phi = float(k).add(float(ring.mod(2)).mul(0.5)).mul(2.0 * Math.PI / 12.0).toVar();
      const direction = vec3(r.mul(phi.cos()), y, r.mul(phi.sin())).toVar();
      const sky = vec3(0.0).toVar();
      [lights.sun, lights.moon].forEach(function(light, i){
        const at = vec3(A.viewZenithToX(y), y0, A.sourceZenithToZ(light.position.y)).toVar();
        const cosTheta = direction.dot(light.position).toVar();
        sky.addAssign(colors[i].mul(texture3D(T.mie, at, 0).rgb.mul(cappedMie(cosTheta)).add(texture3D(T.rayleigh, at, 0).rgb.mul(A.rayleighPhase(cosTheta)))));
      });
      if(map){
        const cloud = map.sample(directionToMap(direction)).level(0).toVar();
        sky.assign(sky.mul(cloud.a.oneMinus()).add(cloud.rgb));
      }
      sum.addAssign(sky);
    });
    return sum.div(144.0);
  })();

  const henyeyGreenstein = function(g, cosTheta){
    const t = cosTheta.mul(-2.0 * g).add(1.0 + g * g).toVar();
    return float(ONE_OVER_FOUR_PI * (1.0 - g * g)).div(t.mul(t.sqrt()));
  };
  //One phase for each octave of multiple scattering, each half as sharp as the last.
  const phaseOctaves = cosTheta => Array.from({length: OCTAVES}, (_, i) =>
    mix(henyeyGreenstein(PHASE_FORWARD_G * 0.5 ** i, cosTheta), henyeyGreenstein(PHASE_BACKWARD_G * 0.5 ** i, cosTheta), PHASE_MIX).toVar());
  //x scattered once, y the rest
  const multipleScattering = function(opticalDepth, phases){
    const single = opticalDepth.negate().exp().mul(phases[0]).toVar();
    let sum = single;
    for(let i = 1; i < OCTAVES; ++i) sum = sum.add(opticalDepth.mul(-(0.5 ** i)).exp().mul(phases[i]).mul(0.5 ** i));
    const floor = float(DIFFUSION_WEIGHT * ONE_OVER_FOUR_PI).div(opticalDepth.mul(CLOUD_DIFFUSION_K).add(1.0));
    return vec2(single, sum.max(floor).sub(single));
  };

  const lightOpticalDepth = function(p, light, t, longReach){
    const at = d => p.add(light.mul(d));
    const depth = D.densityFull(at(20.0), t).mul(40.0).add(D.densityFull(at(80.0), t).mul(80.0)).add(D.densityCheap(at(200.0), t).mul(160.0))
      .add(D.densityCheap(at(440.0), t).mul(320.0)).add(D.densityCheap(at(920.0), t).mul(640.0)).toVar();
    If(longReach.greaterThan(1.0), function(){
      const length = longReach.sub(1.0).mul(1800.0).toVar();
      depth.addAssign(length.mul(D.densityCheap(at(length.mul(0.5).add(1240.0)), t)));
    });
    return depth;
  };

  //The mid deck's shadow on a point below it: x for light scattered once, y for the rest.
  const midShadow = function(p, light){
    const result = vec2(1.0).toVar();
    const h = D.height(p).toVar();
    If(D.mostMidCoverage().greaterThan(0.0).and(h.lessThan(D.midBase())), function(){
      const drop = D.midBase().add(D.midTop()).mul(0.5).sub(h).toVar();
      const reach = drop.div(light.position.dot(D.localUp(p)).max(0.05)).toVar();
      const uv = p.xz.add(light.position.xz.mul(reach)).div(T.shadowMapExtent).add(0.5).toVar();
      const texel = T.shadowMapExtent.div(T.shadowMap.image.width).toVar();
      const read = (at, level) => texture(T.shadowMap, at).level(level);
      const blurred = radius => read(uv, radius.mul(2.0).div(texel).max(1.0).log2()).toVar();
      const directRadius = reach.mul(LIGHT_ANGULAR_RADIUS).max(DIRECT_SHADOW_MIN_BLUR).toVar();
      const sharp = blurred(directRadius), interior = blurred(directRadius.max(INTERIOR_SHADOW_BLUR)), diffuse = blurred(drop);
      const mean = read(vec2(0.5), 16.0).toVar();
      const fromCentre = uv.sub(0.5).abs().toVar();
      const outside = smoothstep(0.3, 0.5, fromCentre.x.max(fromCentre.y)).toVar();
      const [direct, ] = light.channels(mix(sharp, mean, outside).toVar());
      const [soft, ] = light.channels(mix(interior, mean, outside).toVar());
      const [, scattered] = light.channels(mix(diffuse, mean, outside).toVar());
      result.assign(vec2(direct, soft).add(scattered));
    });
    return result;
  };

  //Where along the ray clouds can be. x start, y end.
  const interval = (on, mu, base, top) => select(on, vec2(D.distanceToHeight(mu, base), D.distanceToHeight(mu, top)), vec2(NO_INTERVAL, -NO_INTERVAL));

  //Marches one ray. variant is the lights that can reach a cloud right now, by name.
  //Returns the premultiplied cloud and writes its distance, in meters, to meanDepth.
  const rayMarch = function(direction, texel, variant, midOnly, meanDepth){
    const cloud = vec4(0.0).toVar();
    const mu = direction.y;
    const low = midOnly ? vec2(NO_INTERVAL, -NO_INTERVAL) : interval(D.mostCoverage().greaterThan(0.0), mu, D.shellBase(), D.shellTop()).toVar();
    const mid = interval(D.mostMidCoverage().greaterThan(0.0), mu, D.midBase(), D.midTop()).toVar();
    const tStart = low.x.min(mid.x).toVar();
    const tEnd = low.y.max(mid.y).min(C.cloudCutoffDistance).toVar();
    If(tStart.lessThan(tEnd), function(){
      const baseStep = D.stepScale().mul(STEP_REFERENCE_DEPTH).div(M.steps).toVar();
      const longReach = D.speciesTop(D.tallestType()).sub(D.speciesBase(D.tallestType())).div(1800.0).max(1.0).toVar();
      const transmittance = float(1.0).toVar();
      const luminance = vec3(0.0).toVar();
      const depthWeight = float(0.0).toVar(), weightedDepth = float(0.0).toVar();
      const y0 = observerY().toVar();

      //What each light is worth at a cloud, by the horizon the cloud itself sees. Kept narrow, about
      //what refraction and the width of the sun allow: any wider and low clouds outlast the cirrus.
      const horizonFade = (light, heights) => smoothstep(-0.02, 0.02, light.position.y.add(heights.mul(0.0005 * 2.0 / A.C.radiusOfEarth).sqrt()));
      const active = variant.map(function(name){
        const light = lights[name];
        const source = light.color.mul(horizonFade(light, D.speciesBase(C.cloudType).add(D.speciesTop(C.cloudType)))).toVar();
        const midSource = light.color.mul(horizonFade(light, D.midBase().add(D.midTop()))).toVar();
        return {light, source, midSource, on: source.add(midSource).dot(vec3(1.0)).greaterThan(0.0).toVar(),
          phases: phaseOctaves(direction.dot(light.position).toVar())};
      });

      const blueNoise = T.blueNoise.load(texel.mod(128)).r.add(M.frame.mul(GOLDEN_RATIO_CONJUGATE)).fract().toVar();
      const t = tStart.add(blueNoise.mul(baseStep.max(tStart.mul(STEP_GROWTH)))).toVar();

      const clearSky = M.ambient.element(0).rgb.toVar(), midSky = M.ambient.element(1).rgb.toVar();
      const groundIrradiance = vec3(0.0).toVar();
      //Both lights, whichever variant this is, as in the GLSL.
      [lights.sun, lights.moon].forEach(function(light){
        const fade = horizonFade(light, D.speciesBase(C.cloudType).add(D.speciesTop(C.cloudType)));
        const up = light.position.y.max(0.0).toVar();
        groundIrradiance.addAssign(light.color.mul(fade).mul(up).mul(through(A.viewZenithToX(up), y0)));
      });
      const groundRadiance = M.groundAlbedo.mul(M.ambient.element(2).rgb
        .add(groundIrradiance.mul(C.cloudCoverage.oneMinus().mul(C.midCloudCoverage.oneMinus()).div(Math.PI)))).toVar();

      const emptyRun = int(0).toVar();
      const lastStep = float(0.0).toVar(), wasEmpty = float(1.0).toVar(), approachEnd = float(-1.0).toVar();
      const skinStep = baseStep.mul(SKIN_STEP_FRACTION).toVar();
      const midSheetStep = C.midCloudType.mul(0.5).div(D.midExtinction()).toVar();

      Loop({start: int(0), end: select(C.ahead.on.greaterThan(0.5), int(MAX_STEPS_AHEAD), int(MAX_STEPS)), name: 'marchStep'}, function(){
        If(t.greaterThanEqual(tEnd), () => { Break(); });
        //Clear air between the decks
        If(t.greaterThan(low.y).and(t.lessThan(mid.x)), function(){
          lastStep.assign(blueNoise.mul(baseStep.max(mid.x.mul(STEP_GROWTH))));
          t.assign(mid.x.add(lastStep));
          wasEmpty.assign(1.0);
          emptyRun.assign(0);
          Continue();
        });
        //The skin of a front far off needs no finer steps than the map can show
        const skinHere = select(C.ahead.on.greaterThan(0.5), skinStep.max(t.mul(STEP_GROWTH * SKIN_STEP_FRACTION)), skinStep).toVar();
        const position = direction.mul(t).toVar();
        const height = D.height(position).toVar();
        //Air known to be empty from the weather laid out ahead
        If(C.ahead.on.greaterThan(0.5).and(t.lessThan(mid.x).or(t.greaterThan(mid.y))), function(){
          const jump = D.clearAhead(position.xz, height, mu).toVar();
          const usual = baseStep.max(t.mul(STEP_GROWTH)).mul(EMPTY_STRIDE).toVar();
          If(t.lessThan(mid.x), () => { jump.assign(jump.min(mid.x.sub(t).add(1.0))); });
          If(jump.greaterThan(usual), function(){
            //As if by strides, so that what comes next is approached with the same care
            lastStep.assign(usual);
            wasEmpty.assign(1.0);
            emptyRun.assign(EMPTY_RUN_BEFORE_STRIDE + 1);
            t.addAssign(jump);
            Continue();
          });
        });
        const inMidDeck = t.greaterThanEqual(mid.x).and(height.greaterThanEqual(D.midBase())).toVar();
        const dt = baseStep.max(t.mul(STEP_GROWTH)).mul(transmittance.mul(-2.0).add(3.0)).toVar();
        const inSkin = t.lessThan(approachEnd.add(skinHere)).or(wasEmpty.lessThan(0.5).and(transmittance.greaterThan(SKIN_TRANSMITTANCE))).toVar();
        If(inSkin, () => { dt.assign(dt.min(skinHere)); });
        If(midSheetStep.greaterThan(0.0).and(inMidDeck), () => { dt.assign(dt.max(midSheetStep)); });
        const striding = emptyRun.greaterThan(EMPTY_RUN_BEFORE_STRIDE).and(inSkin.not()).toVar();

        If(D.mayHaveDensity(position, t).not(), function(){
          emptyRun.addAssign(1);
          wasEmpty.assign(1.0);
          lastStep.assign(select(emptyRun.greaterThan(EMPTY_RUN_BEFORE_STRIDE).and(inSkin.not()), dt.mul(EMPTY_STRIDE), dt));
          t.addAssign(lastStep);
          Continue();
        });
        If(striding, function(){
          //The stride may have jumped the cloud's leading edge: back up.
          emptyRun.assign(0);
          t.subAssign(dt.mul(EMPTY_STRIDE - 1.0));
          lastStep.assign(dt);
          Continue();
        });
        emptyRun.assign(0);

        const extinction = D.densityFull(position, t).toVar();
        //Not in a sheet whose own steps are longer than the skin: it would step over the edge just
        //found, find it again, and so on until the steps ran out and left a pinhole.
        const seeksEdge = inMidDeck.and(midSheetStep.greaterThan(skinHere)).not();
        If(extinction.greaterThan(0.0).and(seeksEdge).and(wasEmpty.greaterThan(0.5)).and(lastStep.greaterThan(skinHere.mul(1.01))), function(){
          const outside = t.sub(lastStep).toVar(), inside = t.toVar();
          Loop({start: int(0), end: int(SKIN_BISECTIONS), name: 'bisection'}, function(){
            const middle = outside.add(inside).mul(0.5).toVar();
            If(D.densityCheap(direction.mul(middle), middle).greaterThan(0.0), () => { inside.assign(middle); }).Else(() => { outside.assign(middle); });
          });
          approachEnd.assign(inside);
          t.assign(outside.add(blueNoise.mul(skinHere)));
          lastStep.assign(0.0);
          Continue();
        });
        wasEmpty.assign(select(extinction.lessThanEqual(0.0), float(1.0), float(0.0)));
        lastStep.assign(dt);
        If(extinction.greaterThan(0.0), function(){
          const up = D.localUp(position).toVar();
          const y = A.radiusToY(R.add(height).mul(METERS_TO_KM)).toVar();
          const radiance = vec3(0.0).toVar();
          active.forEach(function({light, source, midSource, on, phases}){
            If(on, function(){
              const arriving = select(inMidDeck, midSource, source).mul(through(A.viewZenithToX(light.position.dot(up).max(0.0)), y)).toVar();
              const opticalDepth = lightOpticalDepth(position, light.position, t, longReach);
              radiance.addAssign(arriving.mul(multipleScattering(opticalDepth, phases).dot(midShadow(position, light))));
            });
          });
          //Sky light from above and ground bounce from below, each through the cloud between
          const column = parts => parts.map(([length, offset]) => D.densityCheap(position.add(up.mul(offset)), t).mul(length)).reduce((a, b) => a.add(b));
          const above = column([[100.0, 50.0], [150.0, 175.0], [350.0, 425.0]]);
          const below = column([[80.0, -40.0], [100.0, -130.0], [120.0, -240.0]]);
          radiance.addAssign(select(inMidDeck, clearSky, midSky).mul(0.5).mul(above.mul(-SKY_OCCLUSION_SOFTNESS).exp()));
          radiance.addAssign(groundRadiance.mul(0.5).mul(below.negate().exp()));
          //Powder
          radiance.mulAssign(extinction.mul(-150.0).exp().mul(-0.8).add(1.0));

          //The exact integral of a constant source over the step (Hillaire 2016)
          const stepTransmittance = extinction.mul(dt).negate().exp().toVar();
          const weight = transmittance.mul(stepTransmittance.oneMinus()).toVar();
          luminance.addAssign(radiance.mul(weight));
          weightedDepth.addAssign(t.mul(weight));
          depthWeight.addAssign(weight);
          transmittance.mulAssign(stepTransmittance);
          If(transmittance.lessThan(0.01), function(){
            transmittance.assign(0.0);
            Break();
          });
        });
        t.addAssign(dt);
      });

      If(depthWeight.greaterThan(0.0), function(){
        //The air in front of the cloud: what the tables hold from here to infinity, less
        //what they hold beyond the cloud, each end with its own vertical.
        meanDepth.assign(weightedDepth.div(depthWeight));
        const point = direction.mul(meanDepth).toVar();
        const up = D.localUp(point).toVar();
        const here = vec2(A.viewZenithToX(mu.max(0.0)), y0).toVar();
        const there = vec2(A.viewZenithToX(direction.dot(up).max(0.0)), A.radiusToY(R.add(D.height(point)).mul(METERS_TO_KM))).toVar();
        const path = through(here.x, here.y).div(through(there.x, there.y).max(0.001)).toVar();
        luminance.mulAssign(path);
        [lights.sun, lights.moon].forEach(function(light){
          const at = vec3(here, A.sourceZenithToZ(light.position.y)).toVar();
          const beyond = vec3(there, A.sourceZenithToZ(light.position.dot(up))).toVar();
          const between = table => texture3D(table, at, 0).rgb.sub(path.mul(texture3D(table, beyond, 0).rgb)).max(0.0);
          const cosView = direction.dot(light.position).toVar();
          const fog = between(T.mie).mul(cappedMie(cosView)).add(between(T.rayleigh).mul(A.rayleighPhase(cosView)));
          luminance.addAssign(skyLight(light).mul(fog).mul(transmittance.oneMinus()));
        });
      });
      cloud.assign(vec4(luminance, transmittance.oneMinus()));
    });
    return cloud;
  };

  return {meanSkyRadiance, rayMarch};
}

//How much of a new sample goes in. Taken whole, the thin bright rims of clouds near the sun
//flickered: each frame's noise stood until its texel's next turn. Less is calmer, but lags.
const SAMPLE_SHARE = 0.2;

//Carries last frame's march along with the wind and the camera, and puts in the texels
//marched this frame. L: {packed, packedDepth, history, historyDepth} texture nodes.
//Returns [cloud, depth texel].
export function mergeAt(texel, size, L, M, C){
  const cloud = vec4(0.0).toVar(), depthTexel = vec4(0.0).toVar();
  const block = texel.div(M.side).toVar();
  const packedDepth = L.packedDepth.load(block).toVar();
  If(texel.sub(block.mul(M.side)).equal(M.offset).all().and(packedDepth.b.greaterThan(0.5)), function(){
    cloud.assign(L.packed.load(block));
    depthTexel.assign(packedDepth);
    const direction = mapDirection(vec2(texel).add(0.5).div(size)).toVar();
    const previousUV = reproject(direction, packedDepth.r.mul(1000.0), M, C).toVar();
    const p = previousUV.xy.mul(2.0).sub(1.0).toVar();
    //side 1 is a fresh start, or everything marched every frame: nothing to add to
    If(M.side.greaterThan(1).and(direction.y.greaterThan(0.0)).and(previousUV.z.greaterThan(0.0)).and(p.dot(p).lessThanEqual(1.0)), function(){
      const before = catmullRom(L.history, previousUV.xy, float(size)).toVar();
      cloud.assign(mix(vec4(before.rgb, before.a.min(1.0)), cloud, SAMPLE_SHARE));
    });
  }).Else(function(){
    const direction = mapDirection(vec2(texel).add(0.5).div(size)).toVar();
    If(direction.y.greaterThan(0.0), function(){
      const previousUV = reproject(direction, L.historyDepth.load(texel).r.mul(1000.0), M, C).toVar();
      const p = previousUV.xy.mul(2.0).sub(1.0).toVar();
      If(previousUV.z.greaterThan(0.0).and(p.dot(p).lessThanEqual(1.0)), function(){
        const history = catmullRom(L.history, previousUV.xy, float(size)).toVar();
        cloud.assign(vec4(history.rgb, history.a.min(1.0)));
        depthTexel.assign(L.historyDepth.load(ivec2(previousUV.xy.mul(size))));
      }).Else(function(){
        //Came in over the edge of the map
        cloud.assign(L.packed.load(block));
        depthTexel.assign(packedDepth);
      });
    });
  });
  return [cloud, depthTexel];
}

//Where the cloud now in this direction was last frame: map uv, and the height of that
//direction in z. The depth only says which deck it is; each deck moves as one.
export const reproject = function(direction, depth, M, C){
  const r = C.cloudObserverRadius, mu = direction.y.max(0.0).toVar();
  const hitHeight = r.mul(r).add(depth.mul(depth)).add(r.mul(depth).mul(mu).mul(2.0)).sqrt().sub(r);
  const h = select(depth.greaterThan(0.0).and(hitHeight.greaterThan(M.midSplit)), M.midHeight, M.lowHeight).toVar();
  const previous = direction.mul(shellDistance(r, mu, h).min(C.cloudCutoffDistance)).add(M.shift).normalize().toVar();
  return vec3(directionToMap(previous), previous.y);
};

const VARIANCE_GAMMA = 1.25;
const SAMPLE_SHARPNESS = 3.0;
const OPAQUE = 1.0 - 1.0 / 512.0;
const toYCoCg = c => vec3(c.dot(vec3(0.25, 0.5, 0.25)), c.dot(vec3(0.5, 0.0, -0.5)), c.dot(vec3(-0.25, 0.5, -0.25)));
const fromYCoCg = c => vec3(c.x.add(c.y).sub(c.z), c.x.add(c.z), c.x.sub(c.y).sub(c.z));

//The temporal resolve, ported from cloud-resolve.glsl. L: {march, marchDepth, history}.
export const resolveAt = (texel, size, marchSize, L, M, C) => Fn(function(){
  const result = vec4(0.0).toVar();
  const uv = vec2(texel).add(0.5).div(size).toVar();
  const p = uv.mul(2.0).sub(1.0).toVar();
  If(p.dot(p).lessThanEqual(1.0), function(){
    //Only a march made whole this frame is off by this frame's jitter. One merged from many frames has
    //averaged theirs away, and taking it off again shook every edge in the sky.
    const marchPosition = uv.mul(marchSize).sub(0.5).sub(select(M.side.greaterThan(1), vec2(0.0), M.jitter)).toVar();
    const centre = ivec2(marchPosition.add(0.5).floor()).clamp(ivec2(0), ivec2(marchSize - 1)).toVar();
    const current = vec4(0.0).toVar(), soft = vec4(0.0).toVar(), moment1 = vec4(0.0).toVar(), moment2 = vec4(0.0).toVar();
    const weight = float(0.0).toVar(), softWeight = float(0.0).toVar(), nearestWeight = float(-1.0).toVar();
    const nearest = ivec2(0).toVar();
    for(let y = -1; y <= 1; ++y) for(let x = -1; x <= 1; ++x){
      const at = centre.add(ivec2(x, y)).clamp(ivec2(0), ivec2(marchSize - 1)).toVar();
      const s = L.march.load(at).toVar();
      const offset = marchPosition.sub(vec2(at)).mul(size / marchSize).toVar();
      const distanceSquared = offset.dot(offset).toVar();
      const w = distanceSquared.mul(-SAMPLE_SHARPNESS).exp().toVar(), wSoft = distanceSquared.mul(-0.5).exp().toVar();
      current.addAssign(s.mul(w));
      weight.addAssign(w);
      soft.addAssign(s.mul(wSoft));
      softWeight.addAssign(wSoft);
      If(w.greaterThan(nearestWeight), function(){
        nearestWeight.assign(w);
        nearest.assign(at);
      });
      const encoded = vec4(toYCoCg(s.rgb), s.a).toVar();
      moment1.addAssign(encoded);
      moment2.addAssign(encoded.mul(encoded));
    }
    current.divAssign(weight.max(1e-4));
    //Merged texels sit still, so the sharp weights above would show them as squares.
    If(M.side.greaterThan(1), function(){
      current.assign(catmullRom(L.march, uv, float(marchSize)));
      weight.assign(0.5);
    });
    result.assign(soft.div(softWeight.max(1e-4)));

    const direction = mapDirection(uv).toVar();
    const previousUV = reproject(direction, L.marchDepth.load(nearest).r.mul(1000.0), M, C).toVar();
    const previousP = previousUV.xy.mul(2.0).sub(1.0).toVar();
    If(M.historyBlend.lessThan(1.0).and(previousUV.z.greaterThan(-0.07)).and(previousP.dot(previousP).lessThanEqual(1.0)), function(){
      const mean = moment1.div(9.0).toVar();
      const extents = moment2.div(9.0).sub(mean.mul(mean)).max(0.0).sqrt().mul(VARIANCE_GAMMA).add(1e-5).toVar();
      const blend = M.historyBlend.mul(weight.clamp(0.0, 1.0)).mul(mix(0.33, 1.0, smoothstep(0.0, 0.2, direction.y)));
      const history = catmullRom(L.history, previousUV.xy, float(size)).toVar();
      history.assign(vec4(toYCoCg(history.rgb), history.a));
      const offset = history.sub(mean).toVar();
      const units = offset.div(extents).abs().toVar();
      const furthest = units.x.max(units.y).max(units.z).max(units.w);
      history.assign(mean.add(offset.div(furthest.max(1.0))));
      result.assign(mix(vec4(fromYCoCg(history.xyz), history.a), current, blend));
    });
  });
  //A half float has only steps of 0.0005 just below one, and the blend sticks a step or two
  //short of it. That is enough for a grid of sun to shine through solid overcast.
  result.a.assign(select(result.a.greaterThan(OPAQUE), float(1.0), result.a));
  return result.max(0.0);
})();
