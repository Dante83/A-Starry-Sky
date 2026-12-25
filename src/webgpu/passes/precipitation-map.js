//Where it rains: a map of the land around the observer, seen from above. The weather says how much
//falls on average over some tens of km. The clouds say where: only thick ones rain, and they share
//it out. Everything that rains, snows or flashes reads this one map.
//
//  const rain = new PrecipitationMap(skyDirector, C, D);    C, D from nodes/cloud-density.js
//  rain.tick();             each frame, after the clouds' uniforms and before the march
//  rain.map                 MAP_EXTENT meters across, x and z of the sky frame from the observer
//                             r mm/h leaving the cloud, straight up; g mm/h landing here, wind and all
//                             b meters up to the base of that cloud;  a how thick the cloud is
//  rain.uvAt(xz)            where in it a place is
//  await rain.survey()      {size, extent, data, here, mean, wanted}: a small copy for the CPU, four
//                             numbers a cell as above, rows along z. For radar, and for lightning
import * as THREE from 'three/webgpu';
import {Fn, If, Loop, float, instanceIndex, mix, select, smoothstep, storage, texture, textureStore, uint, uniform, uvec2, vec2, vec3, vec4} from 'three/tsl';
import {createWeather} from '../weather.js';

const SIZE = 256;
//Must divide CLOUD_NOISE_WRAP
export const MAP_EXTENT = 72000.0;
const STRIPS = 8, LOW_SAMPLES = 12, MID_SAMPLES = 4;
//Optical depth, straight up, that starts to rain and that rains freely; and what a heavy core has
const THIN = 5.0, THICK = 14.0, CORE = 300.0;
//Optical depth of the heaps that make virga, and how far off they are, in meters
const VIRGA_CORE = [120.0, 350.0], VIRGA_FROM = [4000.0, 10000.0];
//The rain is shared out over blocks of about this mip, 18 km
const SHARE_MIP = 6;
//No place gets more than this many times the mean: steady rain, showers
const MOST_STEADY = 3.0, MOST_SHOWER = 14.0;
//Low cover with none of the middle deck's shafts to be seen above it
const LOW_COVER = [0.1, 0.4];
//Rain gives out before the edge of the map
const EDGE = [0.86, 0.98];
export const SURVEY_SIZE = 64;

const createMap = function(size, wrapping){
  const t = new THREE.StorageTexture(size, size);
  t.format = THREE.RGBAFormat;
  t.type = THREE.HalfFloatType;
  t.colorSpace = THREE.NoColorSpace;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = wrapping;
  t.generateMipmaps = true;
  t.mipmapsAutoUpdate = true;
  return t;
};

export class PrecipitationMap {
  constructor(skyDirector, C, D){
    const {renderer, assetManager} = skyDirector;
    const weather = this.weather = createWeather(assetManager.data), W = this.W = weather.W;
    const R = C.cloudObserverRadius;

    //Pinned to the cloud field like the ground shadows, so a strip a frame is enough.
    //r how freely it rains, g the same for showers, b base in meters, a optical depth
    const columns = createMap(SIZE, THREE.RepeatWrapping);
    const first = uniform(0, 'uint');
    const survey = Fn(function(){
      const texel = uvec2(instanceIndex.mod(SIZE), first.add(instanceIndex.div(SIZE)).mod(uint(SIZE))).toVar();
      const xz = vec2(texel).add(0.5).div(SIZE).mul(MAP_EXTENT).sub(C.cloudNoiseOffset).toVar();
      xz.subAssign(xz.div(MAP_EXTENT).add(0.5).floor().mul(MAP_EXTENT));
      const drop = xz.dot(xz).div(R.mul(2.0)).toVar(), distance = xz.length().toVar();
      const shell = D.shellOver(xz).toVar();
      const lowDepth = float(0.0).toVar(), midDepth = float(0.0).toVar(), base = shell.x.toVar(), found = float(0.0).toVar();
      const column = function(samples, bottom, top, density, depth, atBase){
        const step = top.sub(bottom).div(samples).toVar();
        Loop(samples, function({i}){
          const h = bottom.add(float(i).add(0.5).mul(step)).toVar();
          const here = density(vec3(xz.x, h.sub(drop), xz.y), distance).toVar();
          depth.addAssign(here.mul(step));
          If(found.lessThan(0.5).and(here.greaterThan(1e-4)), function(){
            found.assign(1.0);
            base.assign(atBase(h.sub(step.mul(0.5))));
          });
        });
      };
      If(D.mostCoverage().greaterThan(0.0), () => { column(LOW_SAMPLES, shell.x, shell.y, D.lowDensityCheap, lowDepth, h => h); });
      //The middle deck's rain is seen from its own base only where there is little cloud under it. Told
      //by the cover and not by the column, or the shafts change height from one place to the next.
      const open = smoothstep(...LOW_COVER, D.lowCoverageHere(xz)).oneMinus();
      const midStart = mix(shell.x, D.midBase(), open).toVar();
      If(lowDepth.lessThan(THIN), () => { found.assign(0.0); });
      If(D.mostMidCoverage().greaterThan(0.0), () => { column(MID_SAMPLES, D.midBase(), D.midTop(), D.midDensityCheap, midDepth, () => midStart); });
      const depth = lowDepth.add(midDepth).toVar();
      const steady = depth.sub(THIN).div(THICK - THIN).clamp(0.0, 1.0);
      const core = depth.div(CORE).min(1.5);
      textureStore(columns, texel, vec4(steady, core.mul(core).mul(core).mul(steady), base, depth));
    })().compute(SIZE * SIZE);

    const map = this.map = createMap(SIZE, THREE.ClampToEdgeWrapping);
    this.uvAt = xz => xz.div(MAP_EXTENT).add(0.5);
    const inField = xz => xz.add(C.cloudNoiseOffset).div(MAP_EXTENT);
    //What leaves the cloud over a place. x rate, y base, z depth
    const leaving = function(xz){
      const uv = inField(xz).toVar();
      const here = texture(columns, uv).level(0).toVar(), around = texture(columns, uv).level(SHARE_MIP).toVar();
      const wanted = weather.wantedAt(C.ahead, xz);
      const steady = here.r.div(around.r.max(1e-3)).min(MOST_STEADY), shower = here.g.div(around.g.max(1e-5)).min(MOST_SHOWER);
      const rate = wanted.mul(steady.mul(W.convective.oneMinus()).add(shower.mul(W.convective))).toVar();
      //Dry says the record, but the core of a heap over dry air can still let something go. It is a thing
      //of the distance: from right under it there is only a smear.
      const isLow = select(here.b.lessThan(W.lowBase.add(W.midBase).mul(0.5)), float(1.0), float(0.0));
      rate.assign(rate.max(smoothstep(...VIRGA_CORE, here.a).mul(isLow).mul(smoothstep(...VIRGA_FROM, xz.length())).mul(weather.dryness(wanted)).mul(W.virga)));
      const edge = xz.abs().div(MAP_EXTENT * 0.5).toVar();
      rate.mulAssign(smoothstep(EDGE[0], EDGE[1], edge.x.max(edge.y)).oneMinus());
      return vec3(rate, here.b, here.a);
    };
    const share = Fn(function(){
      const texel = uvec2(instanceIndex.mod(SIZE), instanceIndex.div(SIZE)).toVar();
      const xz = vec2(texel).add(0.5).div(SIZE).sub(0.5).mul(MAP_EXTENT).toVar();
      const above = leaving(xz).toVar();
      //What lands here left a cloud upwind
      const from = leaving(xz.sub(W.lean.mul(above.y))).toVar();
      const isMid = select(from.y.greaterThan(W.lowBase.add(W.midBase).mul(0.5)), float(1.0), float(0.0));
      //Virga never lands
      const landing = from.x.mul(weather.shareLeft(from.x, float(1.0), isMid)).mul(weather.dryness(weather.wantedAt(C.ahead, xz)).oneMinus());
      textureStore(map, texel, vec4(above.x, landing, above.y, above.z));
    })().compute(SIZE * SIZE);

    //The copy for the CPU, made when asked for. The last cell holds what is right here.
    const surveyBuffer = new THREE.StorageBufferAttribute(new Float32Array(4 * (SURVEY_SIZE * SURVEY_SIZE + 1)), 4);
    const surveyOut = storage(surveyBuffer, 'vec4', SURVEY_SIZE * SURVEY_SIZE + 1);
    const copy = Fn(function(){
      const cell = vec2(float(instanceIndex.mod(SURVEY_SIZE)), float(instanceIndex.div(SURVEY_SIZE))).add(0.5).div(SURVEY_SIZE);
      surveyOut.element(instanceIndex).assign(texture(map, cell).level(Math.log2(SIZE / SURVEY_SIZE)));
      If(instanceIndex.equal(uint(SURVEY_SIZE * SURVEY_SIZE)), () => { surveyOut.element(instanceIndex).assign(texture(map, vec2(0.5)).level(0)); });
    })().compute(SURVEY_SIZE * SURVEY_SIZE + 1);
    let reading = null;
    this.survey = function(){
      reading = reading || (async function(){
        try{
          renderer.compute(copy);
          const data = new Float32Array(await renderer.getArrayBufferAsync(surveyBuffer)), cells = SURVEY_SIZE * SURVEY_SIZE;
          //Within the part that is not faded out
          let sum = 0.0, count = 0;
          for(let i = 0; i < cells; ++i){
            const x = Math.abs((i % SURVEY_SIZE + 0.5) / SURVEY_SIZE - 0.5), z = Math.abs((Math.floor(i / SURVEY_SIZE) + 0.5) / SURVEY_SIZE - 0.5);
            if(Math.max(x, z) < 0.5 * EDGE[0]){ sum += data[i * 4 + 1]; ++count; }
          }
          return {size: SURVEY_SIZE, extent: MAP_EXTENT, data, here: Array.from(data.subarray(cells * 4, cells * 4 + 4)), mean: sum / count, wanted: weather.settings.rain};
        }
        finally{ reading = null; }
      })();
      return reading;
    };

    const last = new THREE.Vector2(1e9, 1e9);
    let strip = 0, wasWet = false;
    this.wet = false;
    this.tick = function(){
      weather.update();
      this.wet = W.wet.value > 0.0;
      //One more go after the last of it, to leave the map dry
      if(!this.wet && !wasWet) return;
      const offset = C.cloudNoiseOffset.value;
      const whole = !wasWet || Math.hypot(offset.x - last.x, offset.y - last.y) > MAP_EXTENT / STRIPS;
      last.copy(offset);
      wasWet = this.wet;
      first.value = whole ? 0 : strip * SIZE / STRIPS;
      strip = (strip + 1) % STRIPS;
      renderer.compute(survey, SIZE * (whole ? SIZE : SIZE / STRIPS));
      renderer.compute(share);
    };
  }
}
