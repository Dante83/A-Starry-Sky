//Rain and snow as weather: it comes with the cloud overhead, greys out the land and the sky, and goes
//with it. Nothing to see coming. One value on the GPU says how much cloud is over the observer, eased
//over a few seconds, and all that falls reads it.
//
//  const around = rainAround(skyDirector);        shared by one sky
//  around.follow(precipitation, ambient, C)       once, where the clouds are made
//  around.tick(t)                                 each frame, after the rain map
//  around.sky, around.cover, around.rain          mean sky light; 0 .. 1; mm/h falling here
//  around.ice                                     0 rain .. 1 snow
//  around.behind(color, meters)                   that color through so much of the falling rain
//  around.inMist(color, meters, up, place) that color through the mist that heavy rain throws up off the ground,
//                                 up the y of the view direction, place in the world if it is land
//  around.standOn(landing)        once, given where rain lands round us, which is where the mist lies.
//                                 Returns what to call each frame it falls
//  around.flash, around.throughRain(meters)       light lightning adds, a uniform; what gets through
//  around.behindSky(color, up)                    the same for the sky, up the y of the view direction
import * as THREE from 'three/webgpu';
import {Fn, cameraPosition, float, luminance, mix, renderGroup, vec3, smoothstep, storage, texture, uniform, vec2, vec4} from 'three/tsl';

//Light stopped per meter at 1 mm/h, and the power of the rate. Rain: 1.076 R^0.67 dB/km (Carbonneau).
//Snow is my own estimate: some ten times as opaque for the same water.
export const RAIN_STOPS = 0.248e-3, RAIN_POWER = 0.67, SNOW_STOPS = 1.6e-3, SNOW_POWER = 0.85;
//Over the real thing, for the mist that hangs about in rain and that nobody has measured for us
const MISTIER = 1.6, MISTIER_SKY = 0.6;
//Cloud thick enough to rain passes on grey light, whatever blue there is past its edges
const GREYER = 0.65;
//Mean optical depth overhead, about 4 km around, that lets none through and all of it
const COVERED = [15.0, 60.0], COVER_MIP = 4;
const EASE_SECONDS = 4.0;
//Mist off the ground: mm/h where it starts and where there is most, snow counting for more, for the wind lifts it
//again; meters high; and the light it stops per meter at the ground
const MIST_FROM = [3.0, 22.0], SNOW_COUNTS = 7.0, MIST_HIGH = 5.0, MIST_STOPS = 1.0 / 170.0, LIFTS = 0.5;
//C between all snow and all rain, sleet between
const FREEZES = [0.0, 1.8];
//As far as rain is taken to reach along a level view
const FURTHEST = 20000.0;
//Rain is lit by the sky above and by the darker land below
const LIT = 0.85;

const skies = new WeakMap();
export function rainAround(skyDirector){
  if(skies.has(skyDirector)) return skies.get(skyDirector);
  const buffer = new THREE.StorageBufferAttribute(new Float32Array(8), 4);
  const here = storage(buffer, 'vec4', 2).toReadOnly().element(0), under = storage(buffer, 'vec4', 2).toReadOnly().element(1);
  //One lot for the whole frame: three does not refresh an object's own uniforms while it stands still,
  //and the land would keep yesterday's rain
  const shared = value => uniform(value).setGroup(renderGroup);
  const U = {rate: shared(0.0), ice: shared(0.0), base: shared(1000.0), haze: shared(1.0), flash: shared(new THREE.Vector3()), drift: shared(new THREE.Vector2()), ease: uniform(1.0)};
  //Lightning lights all of it for a moment
  const sky = here.rgb.add(U.flash), cover = here.a, rain = U.rate.mul(cover);

  const stops = mix(rain.pow(RAIN_POWER).mul(RAIN_STOPS), rain.pow(SNOW_POWER).mul(SNOW_STOPS), U.ice).mul(U.haze);
  const behind = function(color, meters, mist = MISTIER){
    const through = stops.mul(mist).mul(meters).negate().exp().toVar();
    return color.mul(through).add(sky.mul(LIT).mul(through.oneMinus()));
  };
  const misty = smoothstep(...MIST_FROM, rain.mul(mix(1.0, SNOW_COUNTS, U.ice)));
  //Thinner with height, summed exactly along the line of sight, so that hills stand out of it
  const throughMist = function(meters, up, place){
    const high = cameraPosition.y.sub(under.x).max(0.0), x = meters.mul(up).div(MIST_HIGH).clamp(-0.5, 60.0).toVar();
    const mean = x.abs().lessThan(1e-3).select(1.0, x.negate().exp().oneMinus().div(x.abs().lessThan(1e-3).select(1.0, x)));
    const depth = misty.mul(MIST_STOPS).mul(meters).mul(high.div(-MIST_HIGH).exp()).mul(mean);
    if(!place) return depth.negate().exp();
    //It drifts by in patches
    const p = place.xz.sub(U.drift).toVar();
    const patches = p.x.mul(0.13).add(p.y.mul(0.07).sin().mul(1.7)).sin().add(p.y.mul(0.17).sub(p.x.mul(0.05).sin().mul(2.1)).sin()).mul(0.3);
    return depth.mul(patches.mul(meters.div(-180.0).exp()).add(1.0)).negate().exp();
  };
  const inMist = function(color, meters, up, place){
    const through = throughMist(meters, up, place).toVar();
    return color.mul(through).add(sky.mul(through.oneMinus()));
  };
  const behindSky = (color, up) => inMist(behind(color, U.base.div(up.max(1e-3)).min(FURTHEST), MISTIER_SKY), float(FURTHEST), up.max(0.0));

  const throughRain = meters => stops.mul(MISTIER_SKY).mul(meters).negate().exp();
  const throughSky = up => throughRain(U.base.div(up.max(1e-3)).min(FURTHEST)).mul(throughMist(float(FURTHEST), up.max(0.0)));
  const around = {flash: U.flash, throughRain, throughSky, sky, cover, rain, ice: U.ice, inMist, behind, behindSky, falling: false, tick(){}};
  //The most that can be falling, mm/h, for whoever has to know before the GPU does
  Object.defineProperty(around, 'most', {get: () => U.rate.value});
  around.standOn = function(landing){
    const eye = uniform(new THREE.Vector3()), out = storage(buffer, 'vec4', 2), first = uniform(1.0);
    const pass = Fn(function(){
      //The lowest of a ring round us, for right here may be a roof
      const low = float(1e6).toVar();
      for(let i = 0; i < 8; ++i){
        const there = landing(vec2(Math.cos(i * 0.785), Math.sin(i * 0.785)).mul(i % 2 ? 6.0 : 14.0)).toVar();
        low.assign(there.w.greaterThan(0.5).select(low.min(there.y), low));
      }
      //No land, as over water: as if we stood on it
      const height = low.lessThan(1e5).select(low, -1.6).min(-0.5).add(eye.y);
      out.element(1).assign(vec4(mix(out.element(1).x, height, first), 0.0, 0.0, 0.0));
    })().compute(1, [1]);
    let begun = false;
    //wind: meters it has moved this frame, world x and z
    return function(where, wind){
      eye.value.copy(where);
      first.value = begun ? 0.05 : 1.0;
      begun = true;
      U.drift.value.addScaledVector(wind, LIFTS);
      skyDirector.renderer.compute(pass);
    };
  };
  around.follow = function({map, uvAt, weather}, ambient){
    const out = storage(buffer, 'vec4', 2), light = storage(ambient, 'vec4', 3).toReadOnly();
    const pass = Fn(function(){
      const sky = light.element(2).rgb.max(0.0).toVar(), grey = vec3(luminance(sky)).mul(vec3(0.98, 1.0, 1.04));
      const now = vec4(mix(sky, grey, GREYER), smoothstep(...COVERED, texture(map, uvAt(vec2(0.0))).level(COVER_MIP).a));
      out.element(0).assign(mix(out.element(0), now, U.ease));
    })().compute(1, [1]);
    const {settings, W} = weather;
    let last = 0.0;
    around.tick = function(t){
      const was = around.falling, seconds = Math.min(Math.max(t - last, 0.0) * 0.001, 1.0);
      last = t;
      around.falling = settings.rain > 0.005;
      if(!around.falling && !was) return;
      //Showers leave gaps, and make up for them
      U.rate.value = around.falling ? settings.rain * (1.0 + settings.convective) : 0.0;
      U.ice.value = 1.0 - THREE.MathUtils.smoothstep(settings.temperature, ...FREEZES);
      U.base.value = W.lowBase.value;
      //Shafts in the scene bring haze of their own
      U.haze.value = 1.0 - settings.shafts;
      U.ease.value = was ? 1.0 - Math.exp(-seconds / EASE_SECONDS) : 1.0;
      skyDirector.renderer.compute(pass);
    };
  };
  skies.set(skyDirector, around);
  return around;
}
