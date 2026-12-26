//What falling rain and snow look like along a ray: how much light they stop, and how much they
//send on. Sky frame throughout: x north, y up, z west, meters from the observer.
import {Fn, If, Loop, float, mix, select, smoothstep, storage, texture, texture3D, uniform, vec2, vec3, vec4} from 'three/tsl';
import {METERS_TO_KM} from './atmosphere-functions.js';

//Light stopped per km. Rain: 1.076 R^0.67 dB/km (Carbonneau, in ITU-R's tables for optical links).
//Snow is far more opaque for the same water, about ten times by these.
const RAIN_STOPS = 0.248, RAIN_POWER = 0.67, SNOW_STOPS = 1.6, SNOW_POWER = 0.85;
const LAPSE = 0.0065;
//Rain sends most light on, forward; the rest every way
const FORWARD_G = 0.75, FORWARD = 0.6;
const ONE_OVER_FOUR_PI = 0.25 / Math.PI;
//Sky light under a thick cloud, against open sky
const UNDER_CLOUD = 0.2, CLOUD_DIMS = 0.05;
//Rain falls in streaks, this wide in meters
const STREAK = 1400.0;
//Virga thins out between these shares of the way down
const VIRGA_GONE = [0.1, 0.75];
const LEVEL = 0.035;

export function createRainAir({A, U, T, C, D, precipitation, ambient, groundShadow}){
  const {map, uvAt, weather, W} = precipitation;
  const light = storage(ambient, 'vec4', 3).toReadOnly();
  const cascade = uniform(groundShadow.cascades[1]);
  const R = C.cloudObserverRadius;

  //x how much light a meter of it stops, y how thick the cloud above is
  const rainAt = Fn(function([q]){
    const h = D.height(q).toVar(), result = vec2(0.0).toVar();
    //It left the cloud upwind of here
    const base = texture(map, uvAt(q.xz)).level(1).b.toVar();
    const fallen = base.sub(h).toVar();
    const from = q.xz.sub(W.lean.mul(fallen.max(0.0))).toVar();
    const above = texture(map, uvAt(from)).level(0).toVar();
    fallen.assign(above.b.sub(h));
    If(above.r.greaterThan(0.01).and(fallen.greaterThan(-150.0)), function(){
      const isMid = select(above.b.greaterThan(W.lowBase.add(W.midBase).mul(0.5)), float(1.0), float(0.0));
      const left = weather.shareLeft(above.r, fallen.div(above.b.max(1.0)), isMid);
      const streak = texture3D(C.cloudBaseNoise, vec3(from.add(C.cloudNoiseOffset), fallen.mul(0.15)).div(STREAK)).level(0).r;
      const rate = above.r.mul(left).mul(smoothstep(0.25, 0.75, streak).mul(1.3).add(0.35)).mul(smoothstep(-150.0, 50.0, fallen))
        .mul(smoothstep(...VIRGA_GONE, fallen.div(above.b.max(1.0))).mul(weather.dryness(weather.wantedAt(C.ahead, from))).oneMinus()).toVar();
      const ice = smoothstep(1.8, 0.0, W.temperature.sub(h.mul(LAPSE)));
      const stops = mix(rate.pow(RAIN_POWER).mul(RAIN_STOPS), rate.pow(SNOW_POWER).mul(SNOW_STOPS), ice).mul(METERS_TO_KM);
      result.assign(vec2(stops, texture(map, uvAt(q.xz)).level(3).a));
    });
    return result;
  });

  //Of the light above the clouds, what gets to a place under them
  const shadowAt = (q, h, towards, pick) => {
    const along = float(groundShadow.planeHeight).sub(h).div(towards.y.max(0.02));
    const uv = q.xz.add(towards.xz.mul(along)).add(cascade.xy).div(cascade.z);
    return pick(texture(groundShadow.texture, uv).depth(1).level(1.0));
  };
  const sources = [
    {towards: U.sunPosition, color: vec3(U.sunIntensity), fade: U.sunHorizonFade, pick: t => t.r.add(t.g)},
    {towards: U.moonPosition, color: U.moonLightColor.mul(U.moonIntensity), fade: U.moonHorizonFade, pick: t => t.b.add(t.a)}
  ];

  //Light from the rain between two distances along a ray from the observer, premultiplied, and how
  //much it hides. jitter 0 .. 1.
  const alongRay = function(direction, start, end, steps, jitter){
    const seen = vec3(0.0).toVar(), through = float(1.0).toVar(), weights = float(0.0).toVar(), far = float(0.0).toVar();
    const step = end.sub(start).div(steps).toVar();
    const y0 = A.radiusToY(R.mul(METERS_TO_KM)).toVar();
    const beams = sources.map(function({towards, color, fade}){
      const cosTheta = direction.dot(towards).toVar(), g = FORWARD_G;
      const t = cosTheta.mul(-2.0 * g).add(1.0 + g * g).toVar();
      const phase = float(FORWARD * (1.0 - g * g)).div(t.mul(t.sqrt())).add(1.0 - FORWARD).mul(ONE_OVER_FOUR_PI);
      return color.mul(fade.mul(fade)).mul(texture(T.transmittance, vec2(A.viewZenithToX(towards.y.max(0.0)), y0)).level(0).rgb)
        .mul(smoothstep(-0.02, 0.02, towards.y)).mul(phase).toVar();
    });
    const sky = light.element(2).rgb.toVar();
    Loop({start: 0, end: steps, name: 'rainStep'}, function({rainStep}){
      const t = start.add(float(rainStep).add(jitter).mul(step)).toVar();
      const q = direction.mul(t).toVar();
      const rain = rainAt(q).toVar();
      If(rain.x.greaterThan(0.0), function(){
        const h = D.height(q).toVar();
        const lit = sky.mul(float(1.0 - UNDER_CLOUD).div(rain.y.mul(CLOUD_DIMS).add(1.0)).add(UNDER_CLOUD)).toVar();
        sources.forEach(({towards, pick}, i) => { lit.addAssign(beams[i].mul(shadowAt(q, h, towards, pick))); });
        const passes = rain.x.mul(step).negate().exp().toVar(), weight = through.mul(passes.oneMinus()).toVar();
        seen.addAssign(lit.mul(weight));
        weights.addAssign(weight);
        far.addAssign(weight.mul(t));
        through.mulAssign(passes);
      });
    });
    //The air in front of it, from the sky's own tables, as the cloud march does it for the clouds
    //The difference of two entries is all noise for a level ray, so it is taken a little above the horizon.
    const rising = vec3(direction.x, direction.y.max(LEVEL), direction.z).normalize().toVar();
    const point = rising.mul(far.div(weights.max(1e-5))).toVar(), up = D.localUp(point).toVar();
    const lookUp = (x, y) => texture(T.transmittance, vec2(x, y)).level(0).rgb;
    const here = vec2(A.viewZenithToX(rising.y), y0).toVar();
    const there = vec2(A.viewZenithToX(rising.dot(up).max(0.0)), A.radiusToY(R.add(D.height(point)).mul(METERS_TO_KM))).toVar();
    const path = lookUp(here.x, here.y).div(lookUp(there.x, there.y).max(0.001)).min(1.0).toVar();
    seen.mulAssign(path);
    sources.forEach(function({towards, color, fade}){
      const at = vec3(here, A.sourceZenithToZ(towards.y)).toVar(), beyond = vec3(there, A.sourceZenithToZ(towards.dot(up))).toVar();
      const between = table => texture3D(table, at, 0).rgb.sub(path.mul(texture3D(table, beyond, 0).rgb)).max(0.0);
      const cosView = direction.dot(towards).toVar(), mie = A.miePhase(cosView).toVar();
      const haze = between(T.mie).mul(mie.div(mie.mul(0.1).add(1.0))).add(between(T.rayleigh).mul(A.rayleighPhase(cosView)));
      seen.addAssign(color.mul(fade.mul(fade)).mul(smoothstep(-0.10, -0.02, towards.y)).mul(haze).mul(through.oneMinus()));
    });
    return vec4(seen, through.oneMinus());
  };
  return {rainAt, alongRay};
}
