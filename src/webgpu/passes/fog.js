//Aerial perspective for the rest of the scene, as scene.fogNode. Ported from the four files in
//src/glsl/fog, which hold the reasoning behind each constant.
//
//The GLSL hides the sun and moon in THREE.Fog's colour and distances and unpacks them at every
//vertex. Everything it derives there is the same for the whole frame, so it is done here once.
import * as THREE from 'three/webgpu';
import {float, vec3, vec4, cameraPosition, mix, output, positionView, positionWorld, renderGroup, uniform as objectUniform} from 'three/tsl';
import {sRGBToLinear, linearTosRGB} from '../nodes/atmosphere-functions.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';

//One lot for the whole frame: three does not refresh an object's own uniforms while it stands still,
//and the haze on the land would stop following the sun.
const uniform = value => objectUniform(value).setGroup(renderGroup);
const FOG_EXPOSURE = 0.012;
const SUN_EE = 1300.0;
const CUTOFF_ANGLE = 1.6110731556870734, STEEPNESS = 1.5;
const MIE_PHASE_CAP = 5.0;

const clamp = (v, low, high) => Math.min(Math.max(v, low), high);

export class FogRenderer {
  constructor(skyDirector){
    const {skyAtmosphericParameters: p, skyLighting: lighting} = skyDirector.assetManager.data;
    const {sun, moon} = skyDirector.skyState;
    const scene = skyDirector.scene;
    this.tick = function(){};

    if(lighting.atmosphericPerspectiveType === 'normal'){
      //LightingManager owns the colour and density, and is built after this. Blended in sRGB, as
      //the WebGL2 fog chunk does it.
      const color = uniform(new THREE.Color()), density = uniform(0.0);
      const depth = positionView.z.mul(density);
      const fogged = mix(linearTosRGB(output.rgb), linearTosRGB(color), depth.mul(depth).negate().exp().oneMinus());
      this.tick = function(){
        const fog = skyDirector.lightingManager.fog;
        color.value.copy(fog.color);
        density.value = fog.density;
        scene.fogNode = scene.fogNode || vec4(sRGBToLinear(fogged), output.a);
      };
      return;
    }
    if(lighting.atmosphericPerspectiveType !== 'advanced') return;

    //Per metre, to match distances in the world
    const beta = c => [c.red, c.green, c.blue].map(v => v * 0.001);
    const rayleigh = beta(p.rayleighBeta), mie = beta(p.mieBeta);
    const extinction = rayleigh.map((v, i) => v + mie[i]);
    const verticalDepth = rayleigh.map((v, i) => 1000.0 * (v * p.rayleighScaleHeight + mie[i] * p.mieScaleHeight));
    const g = p.mieDirectionalG;

    const sunDirection = uniform(new THREE.Vector3()), moonDirection = uniform(new THREE.Vector3());
    const sunLight = uniform(new THREE.Vector3()), moonLight = uniform(new THREE.Vector3());

    const offset = positionWorld.sub(cameraPosition);
    const view = offset.normalize().toVar();
    const through = offset.length().mul(lighting.atmosphericPerspectiveDistanceMultiplier).mul(vec3(...extinction)).negate().exp().toVar();
    const scatteredFrom = function(direction, light){
      const cosTheta = view.dot(direction).toVar();
      const square = cosTheta.mul(cosTheta).add(1.0).toVar();
      const t = float(1.0 + g * g).sub(cosTheta.mul(2.0 * g)).toVar();
      const miePhase = square.div(t.mul(t.sqrt())).mul(1.5 * (1.0 - g * g) / (2.0 + g * g)).min(MIE_PHASE_CAP);
      return vec3(...rayleigh).mul(square.mul(0.05968310365946075)).add(vec3(...mie).mul(miePhase)).mul(light);
    };
    const air = scatteredFrom(sunDirection, sunLight).add(scatteredFrom(moonDirection, moonLight))
      .div(vec3(...extinction.map(v => Math.max(v, 1e-9)))).mul(through.oneMinus()).mul(FOG_EXPOSURE).max(0.0);
    const land = air.add(output.rgb.mul(through));
    const clouds = skyDirector.assetManager.data.skyCloud.cloudsEnabled;
    const around = clouds && rainAround(skyDirector);
    scene.fogNode = vec4(skyToneMap(clouds ? around.inMist(around.behind(land, offset.length()), offset.length(), view.y, positionWorld) : land), output.a);

    //What reaches us from a source, reddened by the air mass it crosses (Kasten and Young 1989)
    const arriving = function(cosZenith, EE){
      const zenith = Math.acos(clamp(cosZenith, -1.0, 1.0));
      const E = EE * Math.max(0.0, 1.0 - Math.exp(-(CUTOFF_ANGLE - zenith) / STEEPNESS));
      if(E <= 0.0) return [0.0, 0.0, 0.0];
      const airMass = 1.0 / (cosZenith + 0.15 * Math.pow(Math.max(0.001, 93.885 - zenith * 180.0 / Math.PI), -1.253));
      return verticalDepth.map(depth => E * Math.exp(-depth * airMass));
    };

    const radius = degrees => Math.sin(degrees * Math.PI / 360.0);
    const sunRadius = radius(p.sunAngularDiameter), moonRadius = radius(p.moonAngularDiameter);
    const eclipseReach = 2.0 * Math.SQRT2 * Math.max(sunRadius, moonRadius);
    const solarEclipse = function(d){
      if(d > eclipseReach) return 1.0;
      const s2 = sunRadius * sunRadius, m2 = moonRadius * moonRadius;
      let covered = Math.PI * Math.min(s2, m2);
      if(d >= Math.abs(moonRadius - sunRadius)){
        const x = (s2 - m2 + d * d) / (2.0 * d), y = Math.sqrt(s2 - x * x);
        covered = s2 * Math.asin(y / sunRadius) + m2 * Math.asin(y / moonRadius) - y * (x + Math.sqrt(x * x + m2 - s2));
      }
      //Past touching the lens formula has no real answer. WebGL2's clamp turns that NaN into 0
      //or 1 as the driver likes; no overlap means nothing is covered.
      return Number.isNaN(covered) ? 1.0 : clamp(1.0 - covered / (Math.PI * s2), 0.0, 1.0);
    };
    const lunarEclipse = function(d){
      const base = [1.0, 0.5, 0.1];
      if(d > eclipseReach) return base;
      const depth = d * d / (moonRadius * moonRadius);
      return base.map(v => clamp(v + (1.0 - v) * clamp(depth, 0.0, 1.0), 0.0, 1.0) * (clamp(depth, 0.0, 0.8) + 0.2));
    };

    const antiSun = new THREE.Vector3();
    this.tick = function(){
      //The world's frame is the sky's with x and z swapped and negated
      sunDirection.value.set(-sun.position.z, sun.position.y, -sun.position.x).normalize();
      moonDirection.value.set(-moon.position.z, moon.position.y, -moon.position.x).normalize();
      const eclipse = solarEclipse(sunDirection.value.distanceTo(moonDirection.value));
      sunLight.value.fromArray(arriving(sunDirection.value.y, SUN_EE)).multiplyScalar(eclipse);
      const moonEE = p.lunarMaxIntensity / 29.0 * SUN_EE * Math.pow(moon.horizonFade, 3.0) * moon.intensity / 20.0;
      const tint = lunarEclipse(antiSun.copy(sunDirection.value).negate().distanceTo(moonDirection.value));
      moonLight.value.fromArray(arriving(moonDirection.value.y, moonEE).map((v, i) => v * tint[i]));
    };
  }
}
