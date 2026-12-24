//The sky's tonemapper, from atmosphere-pass.glsl: Khronos PBR Neutral, handing back to the
//AES fit in the dark, where Neutral has no toe.
import {Fn, float, vec3, mix, select, smoothstep} from 'three/tsl';

export const aesFilmic = c => c.mul(c.mul(2.51).add(0.03)).div(c.mul(c.mul(2.43).add(0.59)).add(0.14)).clamp(0.0, 1.0);

const pbrNeutral = Fn(function([input]){
  const start = 0.76, desaturation = 0.15;
  const x = input.r.min(input.g).min(input.b).toVar();
  const c = input.sub(select(x.lessThan(0.08), x.sub(x.mul(x).mul(6.25)), float(0.04))).toVar();
  const peak = c.r.max(c.g).max(c.b).toVar();
  const d = 1.0 - start;
  const newPeak = float(1.0).sub(float(d * d).div(peak.add(d - start))).toVar();
  const g = float(1.0).sub(float(1.0).div(peak.sub(newPeak).mul(desaturation).add(1.0)));
  //max: select evaluates both sides, and a black pixel must not divide by zero.
  return select(peak.lessThan(start), c, mix(c.mul(newPeak.div(peak.max(1e-6))), vec3(newPeak), g));
});

export const skyToneMap = Fn(function([color]){
  const neutral = pbrNeutral(color).clamp(0.0, 1.0).toVar();
  const toe = smoothstep(0.05, 0.25, neutral.r.max(neutral.g).max(neutral.b));
  return mix(aesFilmic(color), neutral, toe);
});
