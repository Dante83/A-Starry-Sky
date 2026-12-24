//The sky dome. Ported from the main branch of atmosphere-pass.glsl.
import * as THREE from 'three/webgpu';
import {Fn, float, vec3, vec4, ivec2, positionGeometry, positionWorld, screenCoordinate, screenSize, texture, uniform} from 'three/tsl';
import {METERS_TO_KM, sRGBToLinear, linearTosRGB} from '../nodes/atmosphere-functions.js';
import {createSkyNodes} from '../nodes/sky.js';
import {skyToneMap} from '../nodes/tonemap.js';
import {added, faded} from '../nodes/body-quad.js';
import {skyContext} from '../context.js';

//The GLSL reads its dither with the origin at the bottom left, WebGPU counts from the top.
export const blueNoiseAt = (map, offset) => map.load(ivec2(screenCoordinate.x, screenSize.y.sub(screenCoordinate.y)).add(ivec2(offset)).mod(ivec2(128)));

export class AtmosphereRenderer {
  constructor(skyDirector){
    const context = skyContext(skyDirector);
    const {A, U, T, data, sunQuad, moonQuad} = context;
    this.skyDirector = skyDirector;
    this.geometry = new THREE.IcosahedronGeometry(5000.0, 4);
    const S = createSkyNodes(A, U, T);

    const color = Fn(function(){
      //three's world frame is the sky's with x and z swapped and negated.
      const p = positionGeometry;
      const direction = vec3(p.z.negate(), p.y, p.x.negate()).normalize().toVar();
      const uv = S.tableUV(direction, positionWorld.y.mul(-METERS_TO_KM)).toVar();
      const through = S.transmittance(uv).toVar();
      const air = S.sunlitAir(direction, uv).add(S.moonlitAir(direction, uv)).toVar();
      const sky = air.add(S.airglow(through)).toVar();
      sky.addAssign(S.galacticLight(direction, S.starExposure(air)).mul(through).mul(S.starDaylightFade()));
      if(data.skyHalos.halosEnabled) sky.addAssign(S.halos(direction, uv, through));
      if(data.skyAurora.auroraEnabled) sky.addAssign(S.aurora(direction).mul(through));
      if(data.skyCloud.cloudsEnabled){
        const cloud = S.cloudMap(direction).toVar();
        sky.assign(sky.mul(cloud.a.oneMinus()).add(cloud.rgb));
      }
      const encoded = linearTosRGB(skyToneMap(sky)).add(blueNoiseAt(T.blueNoise, U.blueNoiseOffset).rgb.sub(0.5).div(128.0)).clamp(0.0, 1.0).toVar();
      sunQuad.composite(encoded, direction, true, added);
      moonQuad.composite(encoded, direction, false, faded);
      //The renderer encodes to sRGB at the very end, so hand it the light that encodes to this.
      return vec4(sRGBToLinear(encoded), 1.0);
    });

    const material = this.atmosphereMaterial = new THREE.MeshBasicNodeMaterial({side: THREE.BackSide, fog: false, toneMapped: false});
    material.fragmentNode = color();
    //AssetManager hands late textures over through these names.
    material.uniforms = context.assetUniforms;
    this.skyMesh = new THREE.Mesh(this.geometry, material);

    const haloData = data.skyHalos;
    let inScene = false;
    this.tick = function(t){
      U.update(t);
      this.skyMesh.position.copy(skyDirector.globalCameraPosition);
      T.blueNoise.value = skyDirector.assetManager.images.blueNoiseImages[skyDirector.randomBlueNoiseTexture] || T.blueNoise.value;
      if(haloData.halosEnabled){
        const scale = haloData.radianceScale * haloData.intensity * haloData.iceCloud;
        const crystals = StarrySky.HaloCrystals.resolve(haloData);
        T.sunHaloGains.value.fromArray(crystals.sun).multiplyScalar(scale * haloData.sunIntensity);
        T.moonHaloGains.value.fromArray(crystals.moon).multiplyScalar(scale * haloData.moonIntensity);
      }
      if(data.skyCloud.cloudsEnabled) T.cloudMap.value = skyDirector.renderers.cloudRenderer.cloudMap || T.cloudMap.value;
      if(data.skyAurora.auroraEnabled) T.auroraMap.value = skyDirector.renderers.auroraRenderer.auroraMap || T.auroraMap.value;
      if(!inScene && skyDirector.assetManager.hasLoadedImages){
        inScene = true;
        context.adoptImages();
        skyDirector.scene.add(this.skyMesh);
      }
    };
    this.firstTick = this.tick;
  }
}
