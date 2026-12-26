//What lightning lends the rest of the sky. The light runs from glow.at to glow.tip, the whole of the bolt as
//far as it has grown, and glow.path is its bends on the way, sky frame from the camera. See passes/lightning.js, which sets it. All 0 when nothing
//strikes, and then it costs next to nothing.
//
//  glow.on(cloud, direction, jitter)    on the clouds seen this way
//  glow.haze(direction)                 in the air round it, to add to what is seen this way. All of the bolt
//                                       as one light: the glow that hugs each fork is drawn with the bolt
//  glow.onRain(direction)               on drops this way from the camera, which pass light on mostly forwards
import * as THREE from 'three/webgpu';
import {If, Loop, float, mix, renderGroup, smoothstep, uniform, uniformArray, vec3} from 'three/tsl';

const glows = new WeakMap();
//Straight pieces that stand for the bends of the bolt, as far as light goes
export const PATH = 8;
//Meters over which it fades inside a cloud, how much of what hides sunlight hides this, for it finds its way
//round, and the source's own size
const REACH = 2200.0, HIDES = 0.012, SOURCE = [450.0, 1100.0];
//Steps in front of the strike's neighbourhood, and in it, which is this many meters to each side
const BEFORE = 4, WITHIN = 24, NEIGHBOURHOOD = 3000.0;
const BRIGHTNESS = 0.03;
//How wide the light it leaves in the hazy air is, in radians and meters, and how strong; and the same for the rain
const HAZE = [0.03, 200.0, 0.03], RAIN = [0.3, 0.0, 0.6];

export function lightningGlow(skyDirector){
  if(glows.has(skyDirector)) return glows.get(skyDirector);
  const shared = value => uniform(value).setGroup(renderGroup);
  const glow = {at: shared(new THREE.Vector3(0.0, 2000.0, 1e6)), cloud: shared(new THREE.Vector3()), bolt: shared(0.0), leader: shared(0.0), forks: shared(0.0), sheet: shared(0.0), grown: shared(0.0), boltFrom: shared(new THREE.Vector3()),
    tip: shared(new THREE.Vector3(0.0, 2000.0, 1e6)), air: shared(new THREE.Vector3())};
  //The place on the bolt that comes nearest to a line of sight, and to a point
  const run = () => glow.tip.sub(glow.at).toVar();
  const nearestTo = function(direction, u){
    const b = u.dot(direction), c = u.dot(u), d = glow.at.dot(direction), e = u.dot(glow.at);
    return glow.at.add(u.mul(b.mul(d).sub(e).div(c.sub(b.mul(b)).max(1.0)).clamp(0.0, 1.0)));
  };
  const path = uniformArray(Array.from({length: PATH + 1}, () => new THREE.Vector3(0.0, 2000.0, 1e6)), 'vec3').setGroup(renderGroup);
  glow.path = path.array;
  const awayFrom = (q, a, u) => q.sub(a).sub(u.mul(q.sub(a).dot(u).div(u.dot(u).max(1.0)).clamp(0.0, 1.0))).length();
  const halo = function(direction, ...sizes){
    const total = float(0.0).toVar();
    If(glow.air.x.greaterThan(1e-4), function(){
      const place = nearestTo(direction, run()).toVar(), far = place.length().toVar();
      const angle = direction.sub(place.div(far.max(1.0))).length().toVar();
      for(const [radians, meters, strength] of sizes) total.addAssign(angle.div(far.max(1.0).reciprocal().mul(meters).add(radians)).pow2().add(1.0).reciprocal().pow(1.5).mul(strength));
    });
    return glow.air.mul(total);
  };
  glow.haze = direction => halo(direction, HAZE);
  glow.onRain = direction => halo(direction, RAIN);
  //On the cloud seen this way: a short march through the cloud itself, so that its folds show from inside and
  //what is nearer than the strike stands dark in front of it. Premultiplied. jitter 0 .. 1.
  glow.on = function(cloud, direction, jitter){
    const D = skyDirector.renderers.cloudRenderer.cloudDensity, light = vec3(0.0).toVar();
    If(glow.cloud.x.greaterThan(1e-4).and(cloud.a.greaterThan(0.01)).and(direction.y.greaterThan(0.0)), function(){
      //All of the bolt, and not the part nearest to this line of sight: that jumps from one end to the other
      const nearest = path.element(0).dot(direction).toVar(), furthest = nearest.toVar();
      for(let k = 1; k <= PATH; ++k){ const d = path.element(k).dot(direction).toVar(); nearest.assign(nearest.min(d)); furthest.assign(furthest.max(d)); }
      const near = nearest.sub(NEIGHBOURHOOD).max(0.0).toVar(), last = furthest.add(NEIGHBOURHOOD).toVar();
      const source = mix(float(SOURCE[0]), float(SOURCE[1]), glow.sheet).toVar();
      const through = float(1.0).toVar(), sum = float(0.0).toVar();
      const before = near.div(BEFORE).toVar();
      Loop({start: 0, end: BEFORE, name: 'before'}, function({before: i}){
        const t = float(i).add(jitter).mul(before);
        through.mulAssign(D.densityCheap(direction.mul(t), t).mul(before).mul(-HIDES).exp());
      });
      const step = last.sub(near).max(0.0).div(WITHIN).toVar();
      Loop({start: 0, end: WITHIN, name: 'within'}, function({within: i}){
        const t = near.add(float(i).add(jitter).mul(step)).toVar(), q = direction.mul(t).toVar();
        const passes = D.densityCheap(q, t).mul(step).mul(-HIDES).exp().toVar();
        //Each bend lights the cloud next to it
        If(passes.lessThan(0.9995), function(){
          const away = float(1e9).toVar();
          Loop({start: 0, end: PATH, name: 'piece'}, function({piece}){
            const a = path.element(piece).toVar();
            away.assign(away.min(awayFrom(q, a, path.element(piece.add(1)).sub(a).toVar())));
          });
          const fades = away.div(-REACH).exp(), arrives = fades.div(away.div(source).pow2().add(1.0));
          sum.addAssign(through.mul(passes.oneMinus()).mul(arrives.add(fades.mul(BRIGHTNESS))));
        });
        through.mulAssign(passes);
      });
      light.assign(glow.cloud.mul(sum).mul(cloud.a).mul(smoothstep(0.0, 0.04, direction.y)));
    });
    return light;
  };
  glows.set(skyDirector, glow);
  return glow;
}
