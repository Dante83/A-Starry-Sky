//The sun's own light, disc, corona and bloom, on a square four discs wide that the dome
//adds to the sky. Ported from SunRenderer.js, base-sun-partial.glsl and the sun branch of
//atmosphere-pass.glsl.
import * as THREE from 'three/webgpu';
import {Fn, If, vec2, vec3, vec4, float, mix, smoothstep, uniform, uv} from 'three/tsl';
import {METERS_TO_KM} from '../nodes/atmosphere-functions.js';
import {createSkyNodes} from '../nodes/sky.js';
import {skyContext} from '../context.js';
import {Bloom, targetOf, quadOf, offscreen} from './bloom.js';

const DEG_2_RAD = Math.PI / 180.0;
//Limb darkening in R, G and B, after Hestroffer & Magnan 1998
const LIMB_1 = vec3(0.590, 0.468, 0.300), LIMB_2 = vec3(0.450, 0.671, 0.930), LIMB_3 = vec3(-0.020, -0.069, -0.115);
const DISK_INTENSITY = 30.0;
//The bloom goes from white hot to deep orange, mip by mip, as the sun nears the horizon
//How far the sun or moon moves before the square is drawn again, in radians: a sixth of a texel.
const REDRAW_AFTER = 3.5e-5;
const FACTORS = [1.0, 0.55, 0.3, 0.16, 0.08];
const WARM = [[1.0, 1.0, 1.0], [1.0, 0.92, 0.75], [1.0, 0.76, 0.48], [1.0, 0.58, 0.28], [1.0, 0.45, 0.15]].map(t => new THREE.Vector3(...t));

export class SunRenderer {
  constructor(skyDirector){
    const context = skyContext(skyDirector);
    const {A, U, T, data, sunQuad} = context;
    const {skyState, renderer} = skyDirector;
    const parameters = data.skyAtmosphericParameters;
    const S = createSkyNodes(A, U, T);
    const baseRadiusOfTheMoon = Math.sin(parameters.moonAngularDiameter * DEG_2_RAD * 0.5);
    this.sunAngularRadiusInRadians = parameters.sunAngularDiameter * DEG_2_RAD * 0.5;
    //AssetManager looks its textures up here
    this.baseSunMaterial = {uniforms: context.assetUniforms};

    StarrySky.Methods.getSunRadius = () => this.sunAngularRadiusInRadians;
    StarrySky.Methods.getSunPosition = () => skyState.sun.position;
    StarrySky.Methods.getIsDominantLightSun = () => skyState.sun.position.y >= -Math.sin(this.sunAngularRadiusInRadians * skyState.sun.scale);

    const moonRadius = uniform(0.0);
    const base = quadOf(function(){
      const at = vec2(uv().x, uv().y.oneMinus()).toVar();
      const point = sunQuad.pointAt(at).toVar();
      const direction = point.normalize().toVar();
      const through = S.transmittance(S.tableUV(direction, point.y.add(sunQuad.cameraPosition.y).mul(-METERS_TO_KM))).toVar();
      const corona = T.solarEclipseMap.sample(at.mul(1.9).sub(0.45)).r.toVar();
      const ice = S.cirrus(direction);
      const result = vec4(0.0).toVar();
      If(direction.y.greaterThanEqual(0.0), function(){
        const r = at.mul(4.0).sub(1.5).clamp(0.0, 1.0).distance(vec2(0.5)).toVar();
        const disk = smoothstep(0.0, 0.1, float(0.5).sub(r));
        const mu = r.mul(2.0).pow2().oneMinus().clamp(0.0, 1.0).sqrt().toVar();
        const limb = LIMB_1.add(LIMB_2.mul(mu)).add(LIMB_3.mul(mu).mul(mu).mul(2.0)).toVar();
        //At midday the disc clips to white and a coloured limb reads as a ring, so its
        //colour only comes in as the air reddens the sun.
        const sunset = smoothstep(0.35, 0.85, through.b.div(through.r.max(0.0001))).oneMinus().toVar();
        const darkening = mix(vec3(limb.g), limb, sunset.mul(sunset));
        //The corona only shows while the moon all but covers the sun
        const visibility = smoothstep(moonRadius.mul(0.1), moonRadius.mul(0.8), U.sunPosition.distance(U.moonPosition)).oneMinus().toVar();
        const uncovered = smoothstep(moonRadius.mul(0.97), moonRadius, direction.distance(U.moonPosition));
        result.assign(vec4(darkening.mul(through).mul(disk).mul(3.0 * DISK_INTENSITY),
          corona.mul(visibility.mul(visibility)).mul(0.2).mul(through.dot(vec3(0.2126, 0.7152, 0.0722)))).mul(uncovered));
        //Clouds hide the sun here; their own light is the dome's to draw
        if(data.skyCloud.cloudsEnabled) result.mulAssign(S.cloudMap(direction).a.oneMinus());
        if(ice) result.mulAssign(ice.a.oneMinus());
      });
      return result;
    });

    //Everything stays in linear light: the dome tonemaps it, corona and all.
    const size = skyDirector.sunRendererSize;
    const settings = data.skyLighting.sunBloom;
    const output = targetOf(size, true);
    const disc = settings.bloomEnabled ? targetOf(size) : output;
    if(settings.bloomEnabled){
      this.bloomPass = new Bloom(disc, output, {threshold: settings.threshold, strength: settings.strength, radius: settings.radius,
        factors: FACTORS, tints: WARM.map(t => t.toArray())});
    }
    sunQuad.image.value = output.texture;

    const drawn = {sun: new THREE.Vector3(), moon: new THREE.Vector3(), height: 0.0, once: false};
    this.tick = this.firstTick = function(){
      if(!skyDirector.assetManager.hasLoadedImages) return;
      sunQuad.place(skyState.sun.quadOffset, skyDirector.globalCameraPosition, 0.0);
      const fade = skyState.sun.horizonFade;
      //A sun this far down has no part of its square above the horizon, so nothing to draw.
      sunQuad.shown.value = fade > 0.0 ? 1.0 : 0.0;
      //Drawn once whatever it is, so that sunrise does not have to wait for its shaders.
      if(fade <= 0.0 && drawn.once) return;
      //Under clouds it changes all the time. In a clear sky only as things move.
      const {sun, moon} = skyState, height = skyDirector.globalCameraPosition.y;
      if(drawn.once && !data.skyCloud.cloudsEnabled && drawn.sun.distanceTo(sun.position) < REDRAW_AFTER &&
        drawn.moon.distanceTo(moon.position) < REDRAW_AFTER && Math.abs(drawn.height - height) < 1.0) return;
      drawn.sun.copy(sun.position);
      drawn.moon.copy(moon.position);
      drawn.height = height;
      drawn.once = true;
      moonRadius.value = skyState.moon.scale * baseRadiusOfTheMoon;
      if(data.skyCloud.cloudsEnabled) T.cloudMap.value = skyDirector.renderers.cloudRenderer.cloudMap || T.cloudMap.value;
      const bloom = this.bloomPass;
      if(bloom){
        const warmth = 1.0 - THREE.MathUtils.smoothstep(skyState.sun.position.y, 0.05, 1.25);
        bloom.tints.forEach((tint, i) => tint.set(1.0, 1.0, 1.0).lerp(WARM[i], warmth));
        bloom.threshold.value = settings.threshold * (0.5 + 0.5 * fade);
      }
      offscreen(renderer, function(into){
        into(disc, base);
        if(bloom) bloom.render(into, false);
      });
    };
  }
}
