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
//  around.flash, around.throughRain(meters)       light lightning adds, a uniform; what gets through
//  around.behindSky(color, up)                    the same for the sky, up the y of the view direction
import * as THREE from 'three/webgpu';
import {Fn, luminance, mix, renderGroup, vec3, smoothstep, storage, texture, uniform, vec2, vec4} from 'three/tsl';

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
//C between all snow and all rain, sleet between
const FREEZES = [0.0, 1.8];
//As far as rain is taken to reach along a level view
const FURTHEST = 20000.0;
//Rain is lit by the sky above and by the darker land below
const LIT = 0.85;

const skies = new WeakMap();
export function rainAround(skyDirector){
  if(skies.has(skyDirector)) return skies.get(skyDirector);
  const buffer = new THREE.StorageBufferAttribute(new Float32Array(4), 4);
  const here = storage(buffer, 'vec4', 1).toReadOnly().element(0);
  //One lot for the whole frame: three does not refresh an object's own uniforms while it stands still,
  //and the land would keep yesterday's rain
  const shared = value => uniform(value).setGroup(renderGroup);
  const U = {rate: shared(0.0), ice: shared(0.0), base: shared(1000.0), haze: shared(1.0), flash: shared(new THREE.Vector3()), ease: uniform(1.0)};
  //Lightning lights all of it for a moment
  const sky = here.rgb.add(U.flash), cover = here.a, rain = U.rate.mul(cover);

  const stops = mix(rain.pow(RAIN_POWER).mul(RAIN_STOPS), rain.pow(SNOW_POWER).mul(SNOW_STOPS), U.ice).mul(U.haze);
  const behind = function(color, meters, mist = MISTIER){
    const through = stops.mul(mist).mul(meters).negate().exp().toVar();
    return color.mul(through).add(sky.mul(LIT).mul(through.oneMinus()));
  };
  const behindSky = (color, up) => behind(color, U.base.div(up.max(1e-3)).min(FURTHEST), MISTIER_SKY);

  const throughRain = meters => stops.mul(MISTIER_SKY).mul(meters).negate().exp();
  const throughSky = up => throughRain(U.base.div(up.max(1e-3)).min(FURTHEST));
  const around = {flash: U.flash, throughRain, throughSky, sky, cover, rain, ice: U.ice, behind, behindSky, falling: false, tick(){}};
  around.follow = function({map, uvAt, weather}, ambient){
    const out = storage(buffer, 'vec4', 1), light = storage(ambient, 'vec4', 3).toReadOnly();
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
