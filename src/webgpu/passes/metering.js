//The metering survey: a fisheye of the whole sky, stars left out, tonemapped colour in rgb
//and luminance in alpha. Ported from the metering branch of atmosphere-pass.glsl.
//
//It seeds the exposure, and LightingManager projects 64 of them, one per height of the sun
//and of the moon, onto the ambient lights. All 64 are one dispatch and one readback here,
//where the WebGL2 build draws and stalls for each in turn.
import * as THREE from 'three/webgpu';
import {Fn, float, vec2, vec3, vec4, mix, select, uniform, instanceIndex, storage, step, texture, texture3D} from 'three/tsl';
import {linearTosRGB} from '../nodes/atmosphere-functions.js';
import {createSkyNodes} from '../nodes/sky.js';
import {skyToneMap} from '../nodes/tonemap.js';
import {skyContext} from '../context.js';

const SIZE = 64, PIXELS = SIZE * SIZE;
//The ambient survey's steps, as LightingManager lays its tables out.
const STEPS = 32, COSZ_MIN = -0.21, COSZ_MAX = 1.0;

export class MeteringSurveyRenderer {
  constructor(skyDirector){
    const {A, T, data} = skyContext(skyDirector);
    const parameters = data.skyAtmosphericParameters;
    const renderer = skyDirector.renderer;
    this.meteringSurveyTextureSize = SIZE;

    //light: the sources this survey is lit by, as nodes with the names of the shared block
    const survey = function(pixel, light){
      const S = createSkyNodes(A, light, T);
      const uv = vec2(float(pixel.mod(SIZE)), float(pixel.div(SIZE))).add(0.5).div(SIZE).mul(2.0).sub(1.0).toVar();
      const rho = uv.length().toVar();
      const mask = step(1.0, rho).oneMinus();
      //The disc is the sky seen from below: rho is the sine of the angle from the zenith.
      const direction = vec3(uv.x, rho.mul(rho).oneMinus().max(0.0).sqrt(), uv.y).normalize().toVar();
      const at = S.tableUV(direction, float(0.0)).toVar();
      const sun = S.sunlitAir(direction, at).toVar(), moon = S.moonlitAir(direction, at).toVar();
      const sky = sun.add(moon).add(S.airglow(S.transmittance(at))).mul(mask);
      const luminance = moon.mul(light.moonLuminosity.div(light.moonIntensity)).add(sun.mul(light.sunLuminosity.div(light.sunIntensity)))
        .dot(vec3(0.3, 0.59, 0.11)).mul(mask);
      return vec4(linearTosRGB(skyToneMap(sky)), luminance);
    };

    //The live survey
    const live = {
      cameraHeight: uniform(parameters.cameraHeight),
      sunPosition: uniform(new THREE.Vector3(0, 1, 0)), moonPosition: uniform(new THREE.Vector3(0, -1, 0)),
      moonLightColor: uniform(skyDirector.skyState.moon.lightingModifier),
      sunHorizonFade: uniform(0.0), moonHorizonFade: uniform(0.0),
      sunIntensity: uniform(1.0), moonIntensity: uniform(1.0),
      sunLuminosity: uniform(0.0), moonLuminosity: uniform(0.0), starsExposure: uniform(0.0)
    };
    const liveBuffer = new THREE.StorageBufferAttribute(PIXELS, 4);
    const liveNode = storage(liveBuffer, 'vec4', PIXELS);
    const liveSurvey = Fn(function(){
      liveNode.element(instanceIndex).assign(survey(instanceIndex, live));
    })().compute(PIXELS);

    //The ambient surveys. The lamp that is off is parked under our feet at next to nothing,
    //rather than zero, because the luminance divides by it.
    const ambientBuffer = new THREE.StorageBufferAttribute(PIXELS * STEPS * 2, 4);
    const ambientNode = storage(ambientBuffer, 'vec4', PIXELS * STEPS * 2);
    const ambientSurvey = Fn(function(){
      const index = instanceIndex.div(PIXELS).toVar();
      const isSun = index.lessThan(STEPS).toVar();
      const y = float(index.mod(STEPS)).div(STEPS - 1).mul(COSZ_MAX - COSZ_MIN).add(COSZ_MIN).toVar();
      const lit = vec3(y.mul(y).oneMinus().max(0.0).sqrt(), y, 0.0).normalize().toVar();
      const below = vec3(0.0, -1.0, 0.0);
      const fade = y.mul(6.0).add(0.5).clamp(0.0, 1.0).toVar();
      const pick = (sun, moon) => select(isSun, sun, moon).toVar();
      ambientNode.element(instanceIndex).assign(survey(instanceIndex.mod(PIXELS), {
        cameraHeight: float(parameters.cameraHeight),
        sunPosition: pick(lit, below), moonPosition: pick(below, lit),
        moonLightColor: vec3(1.0),
        sunHorizonFade: pick(fade, float(0.0)), moonHorizonFade: pick(float(0.0), fade),
        sunIntensity: pick(float(10.0), float(1e-9)), moonIntensity: pick(float(1e-9), float(0.5)),
        sunLuminosity: pick(float(100000.0), float(0.0)), moonLuminosity: pick(float(0.0), float(100.0)),
        starsExposure: float(0.0)
      }));
    })().compute(PIXELS * STEPS * 2);
    renderer.compute(ambientSurvey);
    const ambientRead = renderer.getArrayBufferAsync(ambientBuffer).then((buffer) => {
      this.ambientSurveys = new Float32Array(buffer.slice(0));
      ambientSurvey.dispose();
    });

    this.render = function(sunPosition, moonPosition, sunFade, moonFade){
      const {sun, moon} = skyDirector.skyState;
      live.sunPosition.value.copy(sunPosition);
      live.moonPosition.value.copy(moonPosition);
      live.sunHorizonFade.value = sunFade;
      live.moonHorizonFade.value = Math.max(1.0 - sunFade, 0.0);
      //The first survey runs before the sky has ticked, so none of these are known yet.
      live.sunIntensity.value = (sun.intensity || 1e-9) * parameters.solarIntensity / 1367.0;
      live.moonIntensity.value = (moon.intensity || 1e-9) * parameters.lunarMaxIntensity / 29.0;
      live.sunLuminosity.value = sun.luminosity || 0.0;
      live.moonLuminosity.value = moon.luminosity || 0.0;
      renderer.compute(liveSurvey);
      return liveBuffer;
    };

    //Also waits for everything the lighting reads on the CPU, since it is built right after.
    this.readSurvey = async function(buffer, output){
      output.set(new Float32Array(await renderer.getArrayBufferAsync(buffer)));
      await Promise.all([ambientRead, skyDirector.atmosphereLUTLibrary.ready]);
    };
  }
}
