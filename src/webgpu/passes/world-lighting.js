//The sky's lighting of the world beneath it: the clouds' shadow on the ground, and the clouds
//themselves for anything that reflects the sky. Ported from starry-world-lighting-pars.glsl and
//WorldLightingRenderer.js, which hold the reasoning behind every constant.
//
//Every material lit by the scene's lights takes the shadows with no help. A material opts out
//with material.userData.starryWorldLighting = false, set before it is first drawn.
//
//For a material that does its own lighting:
//  StarrySky.worldLighting = {version, features, cloudSkyTint, nodes}
//    nodes   TSL functions of world space nodes, in meters:
//      cloudShadow(position)          vec4: sun beam, moon beam, sun sky light, moon sky light
//      cloudDominantShadow(position)  vec3 for the sky's one directional light: beam, sky light,
//                                     the deck's mean sky light
//      cloudSkyVisibilityFrom(shadow), cloudSkyContrastFrom(shadow)
//                                     for the hemisphere lights, and for a captured sky
//      cloudSkyAt(direction), cloudSkyAtBlurred(direction, angularRadius)
//                                     the clouds, premultiplied, in the atmosphere tables' units
//      cloudySkyRadiance(direction, clearSky), cloudySkyRadianceBlurred(..., angularRadius)
//There from the event 'starry-sky-world-lighting-ready' on. The GLSL build's uniforms and
//patchMaterial have no counterpart here.
import * as THREE from 'three/webgpu';
import {Fn, If, Loop, cameraPosition, float, instanceIndex, int, mix, positionWorld, select, smoothstep, storage, texture, uniform, vec2, vec3, vec4} from 'three/tsl';
import {skyContext} from '../context.js';
import {SKY_MAP_K} from '../nodes/sky.js';

const WORLD_LIGHTING_VERSION = 1;
const LIGHT_ANGULAR_RADIUS = 0.00465;
const SKY_OCCLUSION = 0.5;
const SKY_CONTRAST_RANGE = [0.5, 1.5];
const SKY_LIGHT_HEIGHTS = [0.15, 0.45];
const MOON_SKY_LIGHT_SUN_HEIGHTS = [-0.17, -0.05];
//Must match GROUND_MIN_COS_LIGHT in cloud-shadows.js.
const MIN_COS_LIGHT = 0.02;
const CASCADE_BLEND_START = 0.8;
const BLUR_TAPS = 8;

export class WorldLightingRenderer {
  constructor(skyDirector){
    const {renderer, scene, skyState} = skyDirector;
    const cloudRenderer = skyDirector.renderers.cloudRenderer;
    const ground = cloudRenderer && cloudRenderer.groundShadow.enabled ? cloudRenderer.groundShadow : null;
    const cloudMap = cloudRenderer ? skyContext(skyDirector).T.cloudMap : null;

    const observer = uniform(new THREE.Vector3());
    const sunDirection = uniform(skyState.sun.position), moonDirection = uniform(skyState.moon.position);
    const lightIsMoon = uniform(0.0), skyLightTinted = uniform(0.0);

    const contrastFrom = shadow => mix(1.0, shadow.y.div(shadow.z.max(0.02)), SKY_OCCLUSION).clamp(...SKY_CONTRAST_RANGE);
    const visibilityFrom = shadow => select(skyLightTinted.greaterThan(0.5), contrastFrom(shadow), mix(1.0, shadow.y, SKY_OCCLUSION));

    let shadowAlong = () => vec3(1.0), takeMean = null;
    if(ground){
      //Each cascade's mean, in place of its smallest mip: three makes a mip with one bilinear tap a
      //texel, so the step from 3x3 to 1x1 keeps only the middle. Nine taps of the 6x6 level are exact.
      const meanBuffer = new THREE.StorageBufferAttribute(new Float32Array(8).fill(1.0), 4);
      const meanOut = storage(meanBuffer, 'vec4', 2), means = storage(meanBuffer, 'vec4', 2).toReadOnly();
      const lastMip = Math.floor(Math.log2(ground.resolution)) - 1;
      const meanLevel = Math.max(Math.round(Math.log2(ground.resolution / 6)), 0);
      takeMean = Fn(function(){
        const sum = vec4(0.0).toVar();
        Loop(9, function({i}){
          const tap = vec2(float(i.mod(3)), float(i.div(3))).add(0.5).div(3.0);
          sum.addAssign(texture(ground.texture, tap).depth(int(instanceIndex)).level(meanLevel));
        });
        meanOut.element(instanceIndex).assign(sum.div(9.0));
      })().compute(2, [1]);
      const cascades = ground.cascades.map(v => uniform(v)), centre = uniform(ground.centre);
      const R = float(ground.observerRadius);
      //x the beam, y the sky light
      const cascadeAt = function(index, xz, reach, drop, isMoon){
        const c = cascades[index];
        const uv = xz.add(c.xy).div(c.z).fract().toVar();
        const at = lod => texture(ground.texture, uv).depth(int(index)).level(lod);
        const blurred = lod => mix(at(lod.min(lastMip)), means.element(index), lod.sub(lastMip).clamp(0.0, 1.0)).toVar();
        const lodDirect = reach.mul(2.0 * LIGHT_ANGULAR_RADIUS).div(c.w).max(1.0).log2();
        const lodDiffuse = drop.mul(2.0).div(c.w).max(1.0).log2().toVar();
        const sharp = at(lodDirect).toVar(), diffuse = blurred(lodDiffuse), wide = blurred(lodDiffuse.add(3.0));
        return select(isMoon, vec2(sharp.b.add(diffuse.a), wide.b.add(wide.a)), vec2(sharp.r.add(diffuse.g), wide.r.add(wide.g)));
      };
      shadowAlong = Fn(function([position, light, isMoon]){
        //Into the sky's frame, x south, y up, z west
        const d = position.sub(observer).toVar();
        const q = vec3(d.z.negate(), d.y, d.x.negate()).toVar();
        const s = R.mul(2.0).mul(q.y).add(q.dot(q)).toVar();
        const h = s.div(R.mul(R).add(s).sqrt().add(R)).toVar();
        const drop = float(ground.planeHeight).sub(h).max(0.0).toVar();
        const lightHeight = light.dot(vec3(q.x, q.y.add(R), q.z).normalize()).toVar();
        const along = float(ground.planeHeight).sub(h).div(lightHeight.max(MIN_COS_LIGHT)).toVar();
        const xz = q.xz.add(light.xz.mul(along)).toVar();
        const reach = along.abs().toVar();
        const fromCentre = xz.sub(centre).abs().toVar();
        const edgeOf = index => fromCentre.x.max(fromCentre.y).div(cascades[index].z.mul(0.5));

        //The wide cascade, faded to its own mean past its edge, and the fine one where it reaches
        const farMean = means.element(1).toVar();
        const meanLight = select(isMoon, farMean.b.add(farMean.a), farMean.r.add(farMean.g)).toVar();
        const result = mix(cascadeAt(1, xz, reach, drop, isMoon), vec2(meanLight), smoothstep(0.6, 1.0, edgeOf(1))).toVar();
        const fine = smoothstep(CASCADE_BLEND_START, 1.0, edgeOf(0)).oneMinus().toVar();
        If(fine.greaterThan(0.0), function(){
          result.assign(mix(result, cascadeAt(0, xz, reach, drop, isMoon), fine));
        });

        const twilight = smoothstep(...MOON_SKY_LIGHT_SUN_HEIGHTS, sunDirection.y).oneMinus();
        const weight = smoothstep(...SKY_LIGHT_HEIGHTS, lightHeight).mul(select(isMoon, twilight, float(1.0)));
        const shadow = vec3(result.x, mix(meanLight, result.y, weight), meanLight).clamp(0.0, 1.0);
        return mix(shadow, vec3(1.0), smoothstep(ground.fade.x, ground.fade.y, h));
      });
    }
    const dominantShadow = Fn(function([position]){
      const isMoon = lightIsMoon.greaterThan(0.5).toVar();
      return shadowAlong(position, select(isMoon, moonDirection, sunDirection).toVar(), isMoon);
    });

    //The clouds from the observer. Below the horizon reads the horizon.
    const intoSky = function(direction){
      const d = vec3(direction.z.negate(), direction.y.max(0.0), direction.x.negate()).toVar();
      return d.div(d.length().max(1e-6)).toVar();
    };
    const skyAt = Fn(function([direction]){
      if(!cloudMap) return vec4(0.0);
      const d = intoSky(direction);
      return cloudMap.sample(d.xz.div(d.y.add(1.0).mul(SKY_MAP_K)).mul(0.5).add(0.5)).level(0);
    });
    const skyAtBlurred = Fn(function([direction, angularRadius]){
      if(!cloudMap) return vec4(0.0);
      const d = intoSky(direction);
      const p = d.xz.div(d.y.add(1.0)).toVar();
      const uv = p.div(SKY_MAP_K).mul(0.5).add(0.5).toVar();
      const radius = angularRadius.mul(0.25 / SKY_MAP_K).mul(p.dot(p).add(1.0)).toVar();
      const sum = vec4(0.0).toVar();
      If(radius.lessThan(1.0 / skyDirector.cloudMapSize), function(){
        sum.assign(cloudMap.sample(uv).level(0));
      }).Else(function(){
        //A Vogel disk
        Loop(BLUR_TAPS, function({i}){
          const r = float(i).add(0.5).div(BLUR_TAPS).sqrt(), phi = float(i).mul(2.39996323).toVar();
          sum.addAssign(cloudMap.sample(uv.add(vec2(phi.cos(), phi.sin()).mul(r.mul(radius)))).level(0).div(BLUR_TAPS));
        });
      });
      return sum;
    });
    const over = (clouds, clearSky) => clearSky.mul(clouds.a.oneMinus()).add(clouds.rgb);

    const worldLighting = this.worldLighting = StarrySky.worldLighting = {
      version: WORLD_LIGHTING_VERSION,
      features: {cloudShadows: false, cloudSky: false, aerialPerspective: false},
      cloudSkyTint: [1.0, 1.0, 1.0],
      nodes: {
        cloudShadow: Fn(function([position]){
          const sun = shadowAlong(position, sunDirection, sunDirection.y.greaterThan(9.0)).toVar();
          const moon = shadowAlong(position, moonDirection, sunDirection.y.lessThan(9.0)).toVar();
          return vec4(sun.x, moon.x, sun.y, moon.y);
        }),
        cloudDominantShadow: dominantShadow,
        cloudSkyVisibilityFrom: visibilityFrom,
        cloudSkyContrastFrom: contrastFrom,
        cloudSkyAt: skyAt,
        cloudSkyAtBlurred: skyAtBlurred,
        cloudySkyRadiance: (direction, clearSky) => over(skyAt(direction).toVar(), clearSky),
        cloudySkyRadianceBlurred: (direction, clearSky, angularRadius) => over(skyAtBlurred(direction, angularRadius).toVar(), clearSky)
      }
    };

    //Three's own lights. The beam goes through the directional light's colour. The rest is dimmed
    //once every light has been added up, whatever order three put them in.
    const beam = uniform(new THREE.Color());
    if(ground){
      const here = dominantShadow(positionWorld).toVar();
      const takesShadows = builder => builder.material.userData.starryWorldLighting !== false;
      const lightsNode = renderer.lighting.getNode(scene);
      const setupLights = lightsNode.setupLights;
      lightsNode.setupLights = function(builder, lightNodes){
        setupLights.call(this, builder, lightNodes);
        if(!takesShadows(builder)) return;
        const {irradiance, iblIrradiance, radiance} = builder.context;
        irradiance.mulAssign(visibilityFrom(here));
        iblIrradiance.mulAssign(contrastFrom(here));
        radiance.mulAssign(contrastFrom(here));
      };
      this.lightThrough = Fn(builder => takesShadows(builder) ? beam.mul(here.x) : beam)();
    }

    let announced = false;
    this.tick = function(){
      if(takeMean && ground.ready) renderer.compute(takeMean);
      observer.value.copy(skyDirector.globalCameraPosition);
      const manager = skyDirector.lightingManager;
      if(manager){
        const light = manager.sourceLight;
        if(this.lightThrough) light.colorNode = this.lightThrough;
        beam.value.copy(light.color).multiplyScalar(light.intensity);
        lightIsMoon.value = manager.dominantLightIsSun ? 0.0 : 1.0;
        skyLightTinted.value = manager.cloudSkyLightTinted ? 1.0 : 0.0;
      }

      worldLighting.features.cloudShadows = !!(ground && ground.ready);
      worldLighting.features.cloudSky = !!cloudRenderer;
      const tint = cloudRenderer && cloudRenderer.skyLightTintLive ? cloudRenderer.skyLightTint : null;
      worldLighting.cloudSkyTint.forEach((v, i, all) => { all[i] = tint ? tint.getComponent(i) : 1.0; });

      if(!announced && (!ground || ground.ready)){
        announced = true;
        document.dispatchEvent(new CustomEvent('starry-sky-world-lighting-ready', {detail: {worldLighting, skyDirector}}));
      }
    };
  }
}
