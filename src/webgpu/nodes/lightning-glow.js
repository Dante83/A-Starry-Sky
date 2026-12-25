//What lightning lends the rest of the sky: the light of a strike inside the clouds. See passes/lightning.js,
//which sets it. All 0 when nothing strikes, and then it costs nothing.
import * as THREE from 'three/webgpu';
import {If, Loop, float, renderGroup, smoothstep, uniform, vec3} from 'three/tsl';

const glows = new WeakMap();
//Meters over which it fades inside a cloud, how much of what hides sunlight hides this, for it finds its way
//round, and the source's own size
const REACH = 2600.0, HIDES = 0.012, SOURCE = 1250.0;
//Steps in front of the strike's neighbourhood, and in it, which is this many meters to each side
const BEFORE = 4, WITHIN = 20, NEIGHBOURHOOD = 3600.0;
const BRIGHTNESS = 0.06;

export function lightningGlow(skyDirector){
  if(glows.has(skyDirector)) return glows.get(skyDirector);
  const shared = value => uniform(value).setGroup(renderGroup);
  const glow = {at: shared(new THREE.Vector3(0.0, 2000.0, 1e6)), cloud: shared(new THREE.Vector3()), bolt: shared(0.0), boltScale: shared(1.0), leader: shared(0.0), grown: shared(0.0), boltFrom: shared(new THREE.Vector3())};
  //On the cloud seen this way: a short march through the cloud itself, so that its folds show from inside and
  //what is nearer than the strike stands dark in front of it. Premultiplied. jitter 0 .. 1.
  glow.on = function(cloud, direction, jitter){
    const D = skyDirector.renderers.cloudRenderer.cloudDensity, light = vec3(0.0).toVar();
    If(glow.cloud.x.greaterThan(1e-4).and(cloud.a.greaterThan(0.01)).and(direction.y.greaterThan(0.0)), function(){
      const along = glow.at.dot(direction).toVar(), near = along.sub(NEIGHBOURHOOD).max(0.0).toVar();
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
        const away = q.sub(glow.at).length().toVar();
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
