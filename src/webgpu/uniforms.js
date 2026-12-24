//One block of sky uniforms for every pass, updated once a frame. The WebGL2 renderers each
//rebuild these same values for themselves.
import * as THREE from 'three/webgpu';
import {uniform} from 'three/tsl';

//vertex.glsl turns a horizon direction into the (mirrored) galactic frame with a chain of
//trigonometry at every vertex. The whole chain is one rotation, so it is worked out here
//once a frame, in doubles, from three directions, and applied per pixel as a matrix.
const NGP_RA = 3.36601290657539744989, SIN_NGP = 0.456010959101623894601, COS_NGP = 0.8899741598379231031239;
export function horizonToGalactic(x, y, z, latitude, siderealTime){
  const altitude = 0.5 * Math.PI - Math.acos(y);
  const azimuth = Math.PI - Math.atan2(z, x);
  const declination = Math.asin(Math.sin(latitude) * Math.sin(altitude) - Math.cos(latitude) * Math.cos(altitude) * Math.cos(azimuth));
  const hourAngle = Math.atan2(Math.sin(azimuth), Math.cos(azimuth) * Math.sin(latitude) + Math.tan(altitude) * Math.cos(latitude));
  const ra = siderealTime - hourAngle - NGP_RA;
  const sinDec = Math.sin(declination), cosDec = Math.cos(declination);
  const b = 1.5 * Math.PI - Math.asin(SIN_NGP * sinDec + COS_NGP * cosDec * Math.cos(ra));
  const l = Math.atan2(cosDec * Math.sin(ra), COS_NGP * sinDec - SIN_NGP * cosDec * Math.cos(ra)) + Math.PI;
  return new THREE.Vector3(Math.sin(b) * Math.cos(l), Math.cos(b), Math.sin(b) * Math.sin(l));
}
//Generic directions: the formula is degenerate at the zenith and along the axes.
const PROBES = [[0.6, 0.48, 0.64], [-0.64, 0.6, 0.48], [0.48, 0.64, -0.6]];
const probeInverse = new THREE.Matrix3().set(
  PROBES[0][0], PROBES[1][0], PROBES[2][0],
  PROBES[0][1], PROBES[1][1], PROBES[2][1],
  PROBES[0][2], PROBES[1][2], PROBES[2][2]).invert();
export function galacticMatrix(out, latitude, siderealTime){
  const g = PROBES.map(p => horizonToGalactic(p[0], p[1], p[2], latitude, siderealTime));
  return out.set(g[0].x, g[1].x, g[2].x, g[0].y, g[1].y, g[2].y, g[0].z, g[1].z, g[2].z).multiply(probeInverse);
}

const PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];

export function createSkyUniforms(skyDirector){
  const sky = skyDirector.skyState;
  const parameters = skyDirector.assetManager.data.skyAtmosphericParameters;
  const latitude = skyDirector.assetManager.data.skyLocationData.latitude * Math.PI / 180.0;
  //The vectors are the sky state's own, so they are live.
  const U = {
    time: uniform(0.0),
    sunPosition: uniform(sky.sun.position),
    moonPosition: uniform(sky.moon.position),
    moonLightColor: uniform(sky.moon.lightingModifier),
    sunHorizonFade: uniform(0.0),
    moonHorizonFade: uniform(0.0),
    sunIntensity: uniform(0.0),
    moonIntensity: uniform(0.0),
    starsExposure: uniform(0.0),
    cameraHeight: uniform(parameters.cameraHeight),
    galactic: uniform(new THREE.Matrix3()),
    blueNoiseOffset: uniform(new THREE.Vector2()),
    planets: PLANETS.map(name => ({position: uniform(sky[name].position), magnitude: uniform(0.0)}))
  };
  const GOLDEN = 1.61803398875;
  let lastTime = null;
  U.update = function(t){
    if(t === lastTime) return;
    lastTime = t;
    U.time.value = t;
    U.sunHorizonFade.value = sky.sun.horizonFade;
    U.moonHorizonFade.value = sky.moon.horizonFade;
    U.sunIntensity.value = sky.sun.intensity * parameters.solarIntensity / 1367.0;
    U.moonIntensity.value = sky.moon.intensity * parameters.lunarMaxIntensity / 29.0;
    U.starsExposure.value = skyDirector.exposureVariables.starsExposure;
    galacticMatrix(U.galactic.value, latitude, sky.LSRT);
    const phase = (t * 0.001) % 1.0;
    U.blueNoiseOffset.value.set(Math.floor(128.0 * ((phase * GOLDEN) % 1.0)), Math.floor(128.0 * ((phase * GOLDEN * GOLDEN) % 1.0)));
    //Read every frame. The WebGL2 dome copies them once, on its first tick.
    PLANETS.forEach((name, i) => { U.planets[i].magnitude.value = sky[name].intensity; });
  };
  return U;
}
