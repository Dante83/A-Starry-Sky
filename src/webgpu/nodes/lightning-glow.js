//What lightning lends the rest of the sky. The light runs from glow.at to glow.tip, the whole of the bolt as
//far as it has grown, sky frame from the camera. See passes/lightning.js, which sets it. All 0 when nothing
//strikes, and then it costs next to nothing.
//
//  glow.on(cloud, direction, jitter)    on the clouds seen this way
//  glow.bloom(direction)                in the air round the bolt, to add to what is seen this way
//  glow.onRain(direction)               on drops this way from the camera, which pass light on mostly forwards
import * as THREE from 'three/webgpu';
import {If, Loop, float, renderGroup, smoothstep, uniform, uniformArray, vec3} from 'three/tsl';

const glows = new WeakMap();
//Straight pieces that stand for the bend of the bolt, for the glow close round it
export const PATH = 12;
//Meters over which it fades inside a cloud, how much of what hides sunlight hides this, for it finds its way
//round, and the source's own size
const REACH = 2600.0, HIDES = 0.012, SOURCE = 1250.0;
//Steps in front of the strike's neighbourhood, and in it, which is this many meters to each side
const BEFORE = 4, WITHIN = 20, NEIGHBOURHOOD = 3600.0;
const BRIGHTNESS = 0.06;
//How wide the glow in the air is, in radians and meters, and how strong; and the same for the rain
const BLOOM = [0.011, 50.0, 0.4], WIDE_BLOOM = [0.09, 200.0, 0.09], RAIN = [0.3, 0.0, 0.6];

export function lightningGlow(skyDirector){
  if(glows.has(skyDirector)) return glows.get(skyDirector);
  const shared = value => uniform(value).setGroup(renderGroup);
  const glow = {at: shared(new THREE.Vector3(0.0, 2000.0, 1e6)), cloud: shared(new THREE.Vector3()), bolt: shared(0.0), boltScale: shared(1.0), leader: shared(0.0), grown: shared(0.0), boltFrom: shared(new THREE.Vector3()),
    tip: shared(new THREE.Vector3(0.0, 2000.0, 1e6)), air: shared(new THREE.Vector3())};
  //The place on the bolt that comes nearest to a line of sight, and to a point
  const run = () => glow.tip.sub(glow.at).toVar();
  const nearestTo = function(direction, u){
    const b = u.dot(direction), c = u.dot(u), d = glow.at.dot(direction), e = u.dot(glow.at);
    return glow.at.add(u.mul(b.mul(d).sub(e).div(c.sub(b.mul(b)).max(1.0)).clamp(0.0, 1.0)));
  };
  const awayFrom = (q, u) => q.sub(glow.at).sub(u.mul(q.sub(glow.at).dot(u).div(u.dot(u).max(1.0)).clamp(0.0, 1.0))).length();
  const halo = function(direction, ...sizes){
    const total = float(0.0).toVar();
    If(glow.air.x.greaterThan(1e-4), function(){
      const place = nearestTo(direction, run()).toVar(), far = place.length().toVar();
      const angle = direction.sub(place.div(far.max(1.0))).length().toVar();
      for(const [radians, meters, strength] of sizes) total.addAssign(angle.div(far.max(1.0).reciprocal().mul(meters).add(radians)).pow2().add(1.0).reciprocal().pow(1.5).mul(strength));
    });
    return glow.air.mul(total);
  };
  const path = uniformArray(Array.from({length: PATH + 1}, () => new THREE.Vector3(0.0, 0.0, 1e6)), 'vec3').setGroup(renderGroup);
  glow.path = path.array;
  glow.bloom = function(direction){
    const total = float(0.0).toVar();
    If(glow.air.x.greaterThan(1e-4), function(){
      const [radians, meters, strength] = BLOOM, most = float(0.0).toVar();
      Loop({start: 0, end: PATH, name: 'piece'}, function({piece}){
        const there = glow.grown.mul(PATH).sub(float(piece)).clamp(0.0, 1.0).toVar();
        If(there.greaterThan(0.0), function(){
          const a = path.element(piece).toVar(), u = path.element(piece.add(1)).sub(a).mul(there).toVar();
          const b = u.dot(direction), c = u.dot(u), s = b.mul(a.dot(direction)).sub(u.dot(a)).div(c.sub(b.mul(b)).max(1.0)).clamp(0.0, 1.0);
          const place = a.add(u.mul(s)).toVar(), far = place.length().max(1.0).toVar();
          most.assign(most.max(direction.sub(place.div(far)).length().div(far.reciprocal().mul(meters).add(radians)).pow2().add(1.0).reciprocal().pow(1.5).mul(strength)));
        });
      });
      total.assign(most);
    });
    return glow.air.mul(total).add(halo(direction, WIDE_BLOOM));
  };
  glow.onRain = direction => halo(direction, RAIN);
  //On the cloud seen this way: a short march through the cloud itself, so that its folds show from inside and
  //what is nearer than the strike stands dark in front of it. Premultiplied. jitter 0 .. 1.
  glow.on = function(cloud, direction, jitter){
    const D = skyDirector.renderers.cloudRenderer.cloudDensity, light = vec3(0.0).toVar();
    If(glow.cloud.x.greaterThan(1e-4).and(cloud.a.greaterThan(0.01)).and(direction.y.greaterThan(0.0)), function(){
      const u = run(), along = nearestTo(direction, u).dot(direction).toVar(), near = along.sub(NEIGHBOURHOOD).max(0.0).toVar();
      const through = float(1.0).toVar(), sum = float(0.0).toVar();
      const before = near.div(BEFORE).toVar();
      Loop({start: 0, end: BEFORE, name: 'before'}, function({before: i}){
        const t = float(i).add(jitter).mul(before);
        through.mulAssign(D.densityCheap(direction.mul(t), t).mul(before).mul(-HIDES).exp());
      });
      const step = along.add(NEIGHBOURHOOD).sub(near).max(0.0).div(WITHIN).toVar();
      Loop({start: 0, end: WITHIN, name: 'within'}, function({within: i}){
        const t = near.add(float(i).add(jitter).mul(step)).toVar(), q = direction.mul(t).toVar();
        const passes = D.densityCheap(q, t).mul(step).mul(-HIDES).exp().toVar();
        const away = awayFrom(q, u).toVar();
        const arrives = away.div(-REACH).exp().div(away.div(SOURCE).pow2().add(1.0));
        sum.addAssign(through.mul(passes.oneMinus()).mul(arrives.add(away.div(-REACH).exp().mul(BRIGHTNESS))));
        through.mulAssign(passes);
      });
      light.assign(glow.cloud.mul(sum).mul(cloud.a).mul(smoothstep(0.0, 0.04, direction.y)));
    });
    return light;
  };
  glows.set(skyDirector, glow);
  return glow;
}
