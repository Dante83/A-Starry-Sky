//The shared atmosphere mathematics, ported from src/glsl/atmosphere/atmosphere-functions.glsl.
//That file carries the references and the reasoning; the names here match it one for one.
import {Fn, If, Loop, float, vec2, vec3, mix, select, bool} from 'three/tsl';

const rgb = c => vec3(c.red, c.green, c.blue);

//The numbers every table and lookup is built from. One object per sky.
export function atmosphereConstants(p){
  const g = p.mieDirectionalG;
  const top = p.radiusOfEarth + p.atmosphereHeight;
  return {
    radiusOfEarth: p.radiusOfEarth,
    atmosphereHeight: p.atmosphereHeight,
    radiusOfEarthSquared: p.radiusOfEarth * p.radiusOfEarth,
    atmosphereMinusEarthSquared: top * top - p.radiusOfEarth * p.radiusOfEarth,
    oneOverMieScaleHeight: 1.0 / p.mieScaleHeight,
    oneOverRayleighScaleHeight: 1.0 / p.rayleighScaleHeight,
    mieG: g,
    miePhaseCoefficient: (3.0 / (8.0 * Math.PI)) * (1.0 - g * g) / (2.0 + g * g),
    mieBeta: rgb(p.mieBeta),
    rayleighBeta: rgb(p.rayleighBeta),
    ozoneBeta: rgb(p.ozoneBeta),
    ozonePercentOfRayleigh: p.ozonePercentOfRayleigh
  };
}

export const METERS_TO_KM = 0.001;
const ELOK_Z_CONST = 0.97267627755;

export function createAtmosphereFunctions(parameters){
  const C = atmosphereConstants(parameters);

  const rayleighPhase = cosTheta => cosTheta.mul(cosTheta).add(1.0).mul(0.05968310365946075);
  const miePhase = function(cosTheta){
    const t = float(1.0 + C.mieG * C.mieG).sub(cosTheta.mul(2.0 * C.mieG)).toVar();
    return cosTheta.mul(cosTheta).add(1.0).div(t.mul(t.sqrt())).mul(C.miePhaseCoefficient);
  };

  //Parameterizations of the tables
  const viewZenithToX = cosView => cosView.add(1.0).mul(0.5);
  const xToViewZenith = x => x.mul(2.0).sub(1.0);
  const sourceZenithToZ = cosSource => float(1.0).sub(cosSource.mul(-2.8).sub(0.8).exp()).div(ELOK_Z_CONST);
  const zToSourceZenith = z => float(1.0).sub(z.mul(ELOK_Z_CONST)).log().add(0.8).div(-2.8);
  const yToRadius = y => y.mul(y).mul(C.atmosphereMinusEarthSquared).add(C.radiusOfEarthSquared).sqrt();
  //Clamped at zero: a radius at ground level can round a hair below the Earth.
  const radiusToY = r => r.mul(r).sub(C.radiusOfEarthSquared).max(0.0).div(C.atmosphereMinusEarthSquared).sqrt();

  //Where a ray leaves the top of the atmosphere, in the plane of the ray and the zenith.
  const intersectAtmosphere2D = Fn(function([origin, direction]){
    const radius = C.radiusOfEarth + C.atmosphereHeight;
    const a = direction.dot(direction).toVar();
    const b = direction.dot(origin).mul(2.0).toVar();
    const c = origin.dot(origin).sub(radius * radius);
    const root = b.mul(b).sub(a.mul(c).mul(4.0)).max(0.0).sqrt();
    //The far root: t1 is never less than t0.
    return origin.add(direction.mul(root.sub(b).div(a.mul(2.0))));
  });

  const intersectSphere3D = Fn(function([origin, direction, radius]){
    const a = direction.dot(direction).toVar();
    const b = direction.dot(origin).mul(2.0).toVar();
    const c = origin.dot(origin).sub(radius.mul(radius));
    const root = b.mul(b).sub(a.mul(c).mul(4.0)).max(0.0).sqrt().toVar();
    const near = origin.add(direction.mul(b.negate().sub(root).div(a.mul(2.0)))).toVar();
    const far = origin.add(direction.mul(b.negate().add(root).div(a.mul(2.0))));
    return select(direction.dot(near).greaterThan(0.0), near, far);
  });

  //Ericson, Real Time Collision Detection, page 178. Works in two or three dimensions.
  const hitsSphere = function(origin, direction, radius){
    const b = origin.dot(direction).toVar();
    const c = origin.dot(origin).sub(radius * radius).toVar();
    const leaving = c.greaterThan(0.0).and(b.greaterThan(0.0));
    return leaving.not().and(b.mul(b).sub(c).greaterThanEqual(0.0));
  };

  //Earth's shadow along a view ray from the ground: x is 1 lit, 0 in the umbra, 0.5 crossing
  //the terminator, and y is then the height in km where the ray climbs back into the light.
  const earthsShadowGeometry = Fn(function([viewDirection, lightDirection]){
    const result = vec2(1.0, C.atmosphereHeight).toVar();
    const start = vec3(0.0, C.radiusOfEarth + 0.01, 0.0);
    const end = intersectSphere3D(start, viewDirection, float(C.radiusOfEarth + C.atmosphereHeight)).toVar();
    const startHit = hitsSphere(start, lightDirection, C.radiusOfEarth).toVar();
    const endHit = hitsSphere(end, lightDirection, C.radiusOfEarth).toVar();
    If(startHit.and(endHit), function(){
      result.x.assign(0.0);
    }).ElseIf(startHit.or(endHit), function(){
      const step = float(C.atmosphereHeight * 0.5).toVar();
      const height = float(C.atmosphereHeight * 0.5).toVar();
      Loop(8, function(){
        const p = intersectSphere3D(start, viewDirection, height.add(C.radiusOfEarth));
        const hit = hitsSphere(p, lightDirection, C.radiusOfEarth);
        step.mulAssign(0.5);
        height.addAssign(select(hit, step, step.negate()));
      });
      result.assign(vec2(0.5, height));
    });
    return result;
  });
  //Share of the scattering air on the ray that is still lit, for one scale height.
  const earthsShadowRatio = (geometry, oneOverScaleHeight) => select(geometry.x.greaterThan(0.99), float(1.0),
    select(geometry.x.lessThan(0.01), float(0.0), geometry.y.mul(-oneOverScaleHeight).exp().clamp(0.0, 1.0)));

  //Densities at a height in km: mie, rayleigh and the ozone tent, peaked at 25 km.
  const densities = h => vec3(
    h.mul(-C.oneOverMieScaleHeight).exp(),
    h.mul(-C.oneOverRayleighScaleHeight).exp(),
    float(1.0).sub(h.sub(25.0).abs().div(15.0)).max(0.0).mul(0.56));
  const transmittanceOf = depth => C.rayleighBeta.mul(depth.y).add(C.mieBeta.mul(depth.x))
    .add(C.ozoneBeta.mul(depth.z.mul(C.ozonePercentOfRayleigh))).negate().exp();

  return {C, rayleighPhase, miePhase, viewZenithToX, xToViewZenith, sourceZenithToZ, zToSourceZenith, yToRadius,
    radiusToY, intersectAtmosphere2D, intersectSphere3D, hitsSphere, earthsShadowGeometry, earthsShadowRatio,
    densities, transmittanceOf};
}

//The branches matter: pow of a negative number is a NaN in WGSL, and select evaluates both sides.
export const sRGBToLinear = c => mix(c.mul(0.9478672986).add(0.0521327014).max(0.0).pow(vec3(2.4)), c.mul(0.0773993808), c.lessThanEqual(vec3(0.04045)));
export const linearTosRGB = c => mix(c.max(0.0).pow(vec3(0.41666)).mul(1.055).sub(0.055), c.mul(12.92), c.lessThanEqual(vec3(0.0031308)));
