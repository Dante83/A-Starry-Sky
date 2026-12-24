//Everything the sky itself is made of, as TSL: air, airglow, stars, planets, the Milky Way
//and halos. The dome, the moon's target and the metering survey all build from these.
//
//Ported from atmosphere-pass.glsl, milky-way.glsl and halo-functions.glsl, which hold the
//long explanations of every constant below. Options resolved with #if in the GLSL are plain
//JavaScript here, so each pass only ever contains what it uses.
//
//Any texture read inside a branch names its level: WGSL has no implicit derivatives there.
import {Fn, If, Loop, hash, float, int, ivec2, vec2, vec3, vec4, mix, select, smoothstep, cross, texture, texture3D, dFdx, dFdy} from 'three/tsl';
import {METERS_TO_KM, sRGBToLinear, linearTosRGB} from './atmosphere-functions.js';

const LUMINANCE = vec3(0.2126, 0.7152, 0.0722);
const SKY_BASELINE = vec3(2E-3, 3.5E-3, 9E-3);
const DARK_SKY_LUMINANCE = 0.25 * (2E-3 * 0.2126 + 3.5E-3 * 0.7152 + 9E-3 * 0.0722);
export const SKY_MAP_K = 1.0723687100246826;   //tan(47 degrees), shared by the cloud and aurora maps

const PLANET_COLORS = [vec3(1.0), vec3(0.913, 0.847, 0.772), vec3(0.894, 0.509, 0.317), vec3(0.901, 0.858, 0.780), vec3(0.905, 0.772, 0.494)];

//A: atmosphere functions, U: shared uniforms, T: texture nodes
export function createSkyNodes(A, U, T){
  const {C} = A;

  //Directions are in the sky frame (see horizonDirection in dome.js). heightKm lifts the
  //observer, and is how the GLSL dome darkens towards the nadir.
  const tableUV = (direction, heightKm) => vec2(A.viewZenithToX(direction.y.max(0.0)),
    A.radiusToY(U.cameraHeight.add(heightKm).clamp(0.0, C.atmosphereHeight).add(C.radiusOfEarth)));
  const transmittance = uv => texture(T.transmittance, uv).level(0).rgb;

  const inscattering = Fn(function([source, intensity, fade, direction, uv]){
    const cosTheta = source.dot(direction).toVar();
    const z = A.sourceZenithToZ(source.y).toVar();
    const at = vec3(uv, z).toVar(), horizon = vec3(0.5, uv.y, z).toVar();
    const lookup = (table, where) => texture3D(table, where, 0).rgb;
    const mie = lookup(T.mie, at).toVar(), rayleigh = lookup(T.rayleigh, at).toVar();
    //No air we can see from the ground is in the Earth's shadow while the light is up. Below
    //the horizon the dome looks through the Earth, so there it is still asked.
    If(source.y.lessThan(0.01).or(direction.y.lessThan(0.0)), function(){
      const shadow = A.earthsShadowGeometry(direction, source).toVar();
      //The shadow only ever darkens.
      mie.assign(mix(fade.mul(lookup(T.mie, horizon)), mie, A.earthsShadowRatio(shadow, C.oneOverMieScaleHeight)).min(mie));
      rayleigh.assign(mix(fade.mul(lookup(T.rayleigh, horizon)), rayleigh, A.earthsShadowRatio(shadow, C.oneOverRayleighScaleHeight)).min(rayleigh));
    });
    return mie.mul(A.miePhase(cosTheta)).add(rayleigh.mul(A.rayleighPhase(cosTheta))).mul(intensity).mul(fade.mul(fade));
  });
  //Only what can add to the sky is worked out. Each of these conditions is the same for the whole
  //frame, and where it fails the term is exactly zero.
  const when = function(condition, term){
    const result = vec3(0.0).toVar();
    If(condition, () => { result.assign(term()); });
    return result;
  };
  const sunlitAir = (direction, uv) => when(U.sunHorizonFade.greaterThan(0.0),
    () => inscattering(U.sunPosition, vec3(U.sunIntensity), U.sunHorizonFade, direction, uv));
  const moonlitAir = (direction, uv) => when(U.moonHorizonFade.greaterThan(0.0),
    () => inscattering(U.moonPosition, U.moonLightColor.mul(U.moonIntensity), U.moonHorizonFade, direction, uv));
  const airglow = through => SKY_BASELINE.mul(U.moonHorizonFade.mul(-0.5).add(1.0).mul(0.25)).mul(through);

  //How far a bright sky pushes the stars down, in magnitudes.
  const starExposure = Fn(function([air]){
    const magnitudes = air.dot(LUMINANCE).div(DARK_SKY_LUMINANCE).add(1.0).log2().mul(0.7525750);
    const legacy = linearTosRGB(air).dot(LUMINANCE).mul(10.0);
    return U.starsExposure.sub(legacy.max(magnitudes.mul(0.7)));
  });
  const starDaylightFade = () => smoothstep(0.8, 1.0, U.sunHorizonFade).oneMinus();

  //Stars
  //An integer hash, where the GLSL takes fract(sin(mod(x * 91.2, 3.14)) * 43758.5). The
  //arguments run to a million, so that one hangs on the last bit of x * 91.2, and noise()
  //needs rand(i + 1) here to equal rand(i) one step later. WebGPU rounded the two
  //differently, and stars popped at every step. The offset keeps x positive.
  const rand = x => hash(int(x).add(1 << 24));
  const noise = Fn(function([x]){
    const i = x.floor().toVar();
    return mix(rand(i), rand(i.add(1.0)), smoothstep(0.0, 1.0, x.fract()));
  });
  const twinkle = function(seed, airmass, magnitudeDepth){
    //Five octaves, each half the frequency and a fifth of the strength of the last.
    const t = U.time.mul(0.0010).add(seed).toVar();
    let sum = float(0.0), amplitude = 0.8002561, frequency = 6.0;
    for(let i = 0; i < 5; ++i){
      sum = sum.add(noise(t.mul(frequency)).mul(amplitude));
      frequency *= 0.5;
      amplitude *= 0.2;
    }
    const depth = airmass.sqrt().mul(0.25).mul(magnitudeDepth).clamp(0.0, 0.95);
    return depth.mul(sum.mul(2.0).sub(1.0)).add(1.0).max(0.0);
  };
  const airy = Fn(function([r]){
    const cube = float(1.0).div(r.mul(r).mul(r).abs().max(1e-6)).toVar();
    const gauss = r.mul(0.71428571428).pow2().mul(-0.5).exp().toVar();
    return select(r.lessThan(1.88), gauss, select(r.greaterThan(6.0), cube.mul(1.35), gauss.add(cube.mul(2.7)).mul(0.5)));
  });
  const starColor = Fn(function([temperature, y, colorNoise]){
    const z = temperature.sub(2000.0).max(0.0).div(15000.0).sqrt().mul(31.0).floor().toVar();
    const row = z.div(4.0).floor().clamp(0.0, 8.0).toVar();
    const column = z.sub(row.mul(4.0)).clamp(0.0, 3.0);
    const uv = vec2(column.mul(32.0).add(15.0).add(colorNoise.mul(13.0)), row.mul(16.0).add(1.0).add(y.mul(15.0))).div(128.0);
    return T.starColorMap.sample(uv).level(0).rgb;
  });

  const star = Fn(function([datum, galactic, slantPath, horizonShare, exposure]){
    const result = vec3(0.0).toVar();
    //The temperature rides as the length of the position.
    const temperature = datum.xyz.length().toVar();
    const position = datum.xyz.div(temperature).toVar();
    const r = galactic.distance(position).mul(1700.0).toVar();
    If(r.lessThanEqual(10.0), function(){
      const seed = position.x.add(position.y).add(position.z).mul(10000.0).toVar();
      const colorNoise = noise(U.time.mul(0.0007).add(seed)).mul(2.0).sub(1.0).mul(0.7);
      const color = starColor(temperature, horizonShare, colorNoise);
      const magnitudeDepth = mix(0.75, 1.0, smoothstep(-1.5, 6.0, datum.a).pow(1.5));
      const brightness = float(100.0).pow(exposure.min(2.7).sub(datum.a).mul(0.2))
        .mul(twinkle(seed, slantPath.div(C.atmosphereHeight), magnitudeDepth));
      result.assign(color.pow(vec3(1.2)).mul(brightness.sqrt().mul(airy(r).max(0.0).pow(0.7))));
    });
    return result;
  });
  const planet = Fn(function([color, magnitude, position, direction, exposure]){
    const result = vec3(0.0).toVar();
    const r = direction.distance(position).mul(1400.0).toVar();
    If(r.lessThanEqual(100.0), function(){
      const brightness = float(100.0).pow(exposure.sub(magnitude.max(-1.0)).mul(0.2)).mul(airy(r).max(0.0));
      result.assign(color.mul(brightness.sqrt()));
    });
    return result;
  });

  const horizonPath = Math.sqrt(C.atmosphereMinusEarthSquared);
  const starsAndPlanets = Fn(function([direction, galactic, exposure]){
    const light = vec3(0.0).toVar();
    //The slant path through the air depends only on where we look, so it is shared by the stars.
    const origin = vec2(0.0, C.radiusOfEarth);
    const slant = origin.distance(A.intersectAtmosphere2D(origin, vec2(direction.xz.length(), direction.y))).toVar();
    const horizonShare = slant.div(horizonPath).oneMinus().clamp(0.0, 1.0).toVar();

    //Four bytes name the star each tier has nearest here: 7+6, 5+5 and 3+3 bits.
    //x is negated because three flips it back for every cubemap it samples.
    const bits = T.starHashCubemap.sample(vec3(galactic.x.negate(), galactic.yz)).level(0).mul(255.0).round().toVar();
    const high = (v, d) => v.div(d).floor();
    const red = high(bits.r, 2.0).toVar(), green = high(bits.g, 8.0).toVar(), blue = high(bits.b, 64.0).toVar(), alpha = high(bits.a, 32.0).toVar();
    const tiers = [
      [red, bits.r.sub(red.mul(2.0)).add(green.mul(2.0))],
      [bits.g.sub(green.mul(8.0)).add(blue.mul(8.0)), high(bits.b.sub(blue.mul(64.0)), 2.0)],
      [alpha, high(bits.a.sub(alpha.mul(32.0)), 4.0)]
    ];
    tiers.forEach(function([x, y], layer){
      const datum = T.starData.load(ivec2(int(x), int(y))).depth(int(layer)).toVar();
      light.addAssign(star(datum, galactic, slant, horizonShare, exposure).max(0.0));
    });
    U.planets.forEach(function(p, i){
      light.addAssign(planet(PLANET_COLORS[i], p.magnitude, p.position, direction, exposure).max(0.0));
    });
    return sRGBToLinear(light);
  });

  //The Milky Way. Called outside any branch: it needs screen space derivatives.
  const milkyWay = Fn(function([galactic, exposure]){
    const latitude = galactic.y.negate().clamp(-1.0, 1.0).asin();
    const longitude = float(2.145566749).sub(galactic.z.atan(galactic.x));
    const uv = vec2(longitude.mul(-0.15915494309189535).add(0.5).fract(), latitude.mul(0.3183098861837907).add(0.5)).toVar();
    //Taking the wrap out of the gradient hides the seam at l = 180.
    const dx = dFdx(uv).toVar(), dy = dFdy(uv).toVar();
    dx.x.subAssign(dx.x.round());
    dy.x.subAssign(dy.x.round());
    const emission = T.milkyWayEmissionMap.sample(uv).grad(dx, dy).r;
    const absorption = T.milkyWayAbsorptionMap.sample(uv).grad(dx, dy).r;
    const brightness = float(100.0).pow(exposure.min(2.7).sub(5.0).mul(0.2));
    const dust = vec3(0.742, 1.0, 1.323).mul(absorption.mul(-0.75)).exp();
    return sRGBToLinear(brightness.mul(emission).sqrt().mul(T.milkyWayIntensity).mul(vec3(0.5555555, 0.7777778, 1.0)).mul(dust).max(0.0));
  });

  //All the light from beyond the air, before the air dims it. None by day.
  const galacticLight = (direction, exposure) => when(U.sunHorizonFade.lessThan(1.0), () => beyondTheAir(direction, exposure).mul(starDaylightFade()));
  const beyondTheAir = Fn(function([direction, exposure]){
    const galactic = U.galactic.mul(direction).normalize().toVar();
    const band = T.milkyWayEmissionMap ? milkyWay(galactic, exposure).toVar() : vec3(0.0);
    const light = vec3(0.0).toVar();
    If(direction.y.greaterThanEqual(0.0), function(){
      light.assign(starsAndPlanets(direction, galactic, exposure).add(band));
    });
    return light;
  });

  //Ice halos
  const haloLookup = Fn(function([direction, body, gains]){
    const {thetaMax, elevationStep, elevationLayers} = T.haloLayout;
    const result = vec3(0.0).toVar();
    const u = direction.dot(body).clamp(-1.0, 1.0).acos().div(thetaMax).toVar();
    If(u.lessThan(1.0), function(){
      const up = vec3(0.0, 1.0, 0.0).sub(body.mul(body.y)).toVar();
      up.divAssign(up.length().max(1e-4));
      const right = cross(up, body);
      const psi = direction.dot(right).abs().max(1e-7).atan(direction.dot(up));
      const uv = vec2(u, psi.div(Math.PI)).toVar();
      const ladder = body.y.clamp(-1.0, 1.0).asin().div(elevationStep).clamp(0.0, elevationLayers - 1).toVar();
      const lower = int(ladder.floor()).toVar();
      const upper = lower.add(1).min(elevationLayers - 1).toVar();
      const blend = ladder.sub(float(lower)).toVar();
      const layer = function(index){ const s = T.haloMaps.sample(uv).depth(index).level(0).rgb; return s.mul(s); };
      const crystals = first => mix(layer(lower.add(first)), layer(upper.add(first)), blend);
      result.assign(layer(int(0)).mul(gains.x).add(crystals(1).mul(gains.y)).add(crystals(1 + elevationLayers).mul(gains.z))
        .mul(smoothstep(0.75, 1.0, u).oneMinus()));
    });
    return result;
  });
  const halos = Fn(function([direction, uv, through]){
    const sunThrough = transmittance(vec2(A.viewZenithToX(U.sunPosition.y.max(0.0)), uv.y)).mul(smoothstep(-0.05, 0.02, U.sunPosition.y));
    const sun = haloLookup(direction, U.sunPosition, T.sunHaloGains).mul(sunThrough).mul(U.sunIntensity).mul(U.sunHorizonFade);
    const moon = haloLookup(direction, U.moonPosition, T.moonHaloGains).mul(smoothstep(-0.05, 0.02, U.moonPosition.y))
      .mul(U.moonIntensity).mul(U.moonLightColor).mul(U.moonHorizonFade).toVar();
    return sun.add(mix(vec3(moon.dot(LUMINANCE)), moon, 0.25)).mul(through).mul(smoothstep(-0.05, 0.05, direction.y));
  });

  //Direction indexed maps, marched once a frame by their own renderers.
  const mapUV = direction => direction.xz.div(direction.y.add(1.0).mul(SKY_MAP_K)).mul(0.5).add(0.5);
  const cloudMap = direction => select(direction.y.lessThan(-0.06), vec4(0.0), T.cloudMap.sample(mapUV(direction)).level(0));
  const aurora = direction => select(direction.y.lessThanEqual(0.0), vec3(0.0), T.auroraMap.sample(mapUV(direction)).level(0).rgb.mul(DARK_SKY_LUMINANCE));

  //The high clouds, behind the others. The light they scatter makes up for most of the sky they
  //cover, but nothing makes up for a star.
  const cirrus = direction => T.cirrus ? T.cirrus.at(A, U, T, direction).toVar() : null;
  const behindCirrus = (sky, ice) => sky.mul(ice.a.mul(-0.3).add(1.0)).add(ice.rgb);

  return {cirrus, behindCirrus, tableUV, transmittance, inscattering, sunlitAir, moonlitAir, airglow, starExposure, galacticLight, halos, cloudMap, aurora, mapUV};
}
