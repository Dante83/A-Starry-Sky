//The moon with the sky around it, on a square four discs wide that the dome fades in over
//the sky. Ported from MoonRenderer.js, base-moon-partial.glsl, base-moon-vertex.glsl and
//the moon branch of atmosphere-pass.glsl.
import * as THREE from 'three/webgpu';
import {Fn, If, vec2, vec3, vec4, float, mix, select, smoothstep, uniform, uv} from 'three/tsl';
import {METERS_TO_KM} from '../nodes/atmosphere-functions.js';
import {createSkyNodes} from '../nodes/sky.js';
import {skyContext} from '../context.js';
import {Bloom, targetOf, quadOf, offscreen} from './bloom.js';

const DEG_2_RAD = Math.PI / 180.0;
const RADIUS_OF_SKY = 5000.0;
//The layers of moonMaps, as AssetManager.buildMoonTextureArray stacks them
const DIFFUSE = 0, NORMAL = 1, ROUGHNESS = 2, APERTURE_SIZE = 3, APERTURE_ORIENTATION = 4;
//Where the moon sits in the eclipse shadow table, and the true sizes it was baked for
const U_SHADOW_LUNAR = 0.2193, ECLIPSE_SHADOW_RADIUS = 0.02123, PHYSICAL_MOON_RADIUS = 0.00452;

export class MoonRenderer {
  constructor(skyDirector){
    const context = skyContext(skyDirector);
    const {A, U, T, data, moonQuad} = context;
    const {skyState, renderer} = skyDirector;
    const parameters = data.skyAtmosphericParameters;
    const S = createSkyNodes(A, U, T);
    const sunRadius = parameters.sunAngularDiameter * DEG_2_RAD * 0.5;
    this.moonAngularRadiusInRadians = parameters.moonAngularDiameter * DEG_2_RAD * 0.5;
    this.moonMaterial = {uniforms: context.assetUniforms};

    StarrySky.Methods.getMoonRadius = () => this.moonAngularRadiusInRadians;
    StarrySky.Methods.getMoonPosition = () => skyState.moon.position;

    const earthsShadowPosition = uniform(skyState.moon.earthsShadowPosition);
    const oneOverLunarDiameter = uniform(0.0), earthshine = uniform(0.0);
    const sunInTangentSpace = uniform(new THREE.Vector3());

    //Our moon is drawn larger than life, so each pixel is mapped back to where it would be
    //on the real one before asking how deep in the Earth's shadow it is.
    const lunarEclipse = Fn(function([direction]){
      const scaled = U.moonPosition.add(direction.sub(U.moonPosition).mul(oneOverLunarDiameter.mul(2.0 * PHYSICAL_MOON_RADIUS))).normalize();
      const delta = scaled.dot(earthsShadowPosition).clamp(-1.0, 1.0).acos();
      return T.eclipseShadowLUT.sample(vec2(U_SHADOW_LUNAR, delta.div(ECLIPSE_SHADOW_RADIUS).clamp(0.0, 1.0))).level(0).rgb;
    });

    //Oren-Nayar with ambient aperture lighting for the shadows in the craters.
    //x is the light off the ground before its colour, y how squarely the sun hits it.
    const surface = Fn(function([normalTexel, roughnessTexel, sizeTexel, orientationTexel, view]){
      const normal = normalTexel.mul(2.0).sub(1.0).normalize().toVar();
      const roughness = float(0.5 * Math.PI).sub(roughnessTexel.oneMinus());
      const aperture = sizeTexel.oneMinus().acos().toVar();
      const orientation = orientationTexel.mul(2.0).sub(1.0).normalize().toVar();
      const sun = sunInTangentSpace;
      const apart = orientation.dot(sun).clamp(-1.0, 1.0).acos().max(1e-5).toVar();
      const difference = aperture.sub(sunRadius).abs().toVar();
      const partial = smoothstep(0.0, 1.0, float(1.0).sub(apart.sub(difference).div(aperture.add(sunRadius).sub(difference))));
      const seen = select(apart.greaterThanEqual(aperture.add(sunRadius)), float(0.0),
        select(apart.lessThanEqual(aperture.sub(sunRadius)), float(1.0), partial));
      const omega = float(sunRadius).sub(aperture).add(apart).div(apart.mul(2.0));
      const bent = mix(sun, orientation, omega).normalize().toVar();

      const nl = bent.dot(normal).max(0.0).toVar(), nv = view.dot(normal).max(0.0).toVar();
      const sinOf = c => c.mul(c).oneMinus().clamp(0.0, 1.0).sqrt();
      const gamma = view.sub(normal.mul(nv)).dot(bent.sub(normal.mul(nl))).div(sinOf(nv).mul(sinOf(nl)).max(1e-6));
      const r2 = roughness.mul(roughness).toVar();
      const a = float(1.0).sub(r2.div(r2.add(0.33)).mul(0.5));
      const b = r2.div(r2.add(0.09)).mul(0.45);
      const low = nv.min(nl), high = nv.max(nl);
      const c = sinOf(low).mul(sinOf(high)).div(high.add(1e-6));
      return vec2(seen.mul(nl).mul(2.0).mul(a.add(b.mul(gamma.max(0.0)).mul(c))), nl);
    });

    const base = quadOf(function(){
      const at = vec2(uv().x, uv().y.oneMinus()).toVar();
      const point = moonQuad.pointAt(at).toVar();
      const direction = point.normalize().toVar();
      const table = S.tableUV(direction, point.y.add(moonQuad.cameraPosition.y).mul(-METERS_TO_KM)).toVar();
      const through = S.transmittance(table).toVar();
      //Sampled out here, where the mip level can still be worked out.
      const disc = at.mul(4.0).sub(1.5).clamp(0.0, 1.0).toVar();
      const map = layer => T.moonMaps.sample(disc).depth(layer).toVar();
      const diffuse = map(DIFFUSE), normal = map(NORMAL), roughness = map(ROUGHNESS), size = map(APERTURE_SIZE), orientation = map(APERTURE_ORIENTATION);

      const air = S.sunlitAir(direction, table).add(S.moonlitAir(direction, table)).toVar();
      const sky = air.add(S.airglow(through)).toVar();
      if(data.skyHalos.halosEnabled) sky.addAssign(S.halos(direction, table, through));
      const stars = S.galacticLight(direction, S.starExposure(air)).mul(through).toVar();

      const moon = vec3(0.0).toVar();
      If(direction.y.greaterThanEqual(0.0), function(){
        const ground = diffuse.rgb.mul(through).mul(lunarEclipse(direction)).toVar();
        const lit = surface(normal.rgb, roughness.r, size.r, orientation.rgb, moonQuad.viewAt(at)).toVar();
        //Earthshine: blue light off the Earth, on what the sun leaves dark
        moon.assign(ground.mul(lit.x).add(ground.mul(vec3(0.18, 0.30, 0.55)).mul(earthshine).mul(smoothstep(0.0, 0.1, lit.y).oneMinus())));
      });
      sky.addAssign(mix(stars, moon, diffuse.a));
      if(data.skyAurora.auroraEnabled) sky.addAssign(S.aurora(direction).mul(through));
      const ice = S.cirrus(direction);
      if(ice) sky.assign(sky.mul(ice.a.oneMinus()).add(air.mul(ice.a.mul(0.7))).add(ice.rgb));
      if(data.skyCloud.cloudsEnabled){
        const cloud = S.cloudMap(direction).toVar();
        sky.assign(sky.mul(cloud.a.oneMinus()).add(cloud.rgb));
      }
      return vec4(sky, 1.0);
    });

    const textureSize = skyDirector.moonRendererSize;
    const settings = data.skyLighting.moonBloom;
    const output = targetOf(textureSize, true);
    const body = settings.bloomEnabled ? targetOf(textureSize) : output;
    if(settings.bloomEnabled){
      this.bloomPass = new Bloom(body, output, {threshold: settings.threshold, strength: settings.strength, radius: settings.radius,
        factors: [1.0, 0.8, 0.6, 0.4, 0.2], tints: [[1, 1, 1], [1.0, 0.98, 0.94], [1.0, 0.95, 0.88], [1.0, 0.92, 0.82], [1.0, 0.88, 0.75]]});
    }
    moonQuad.image.value = output.texture;

    //This close to the sun the moon's square would cover the sun's.
    const blinkOutDistance = Math.SQRT2 * moonQuad.side;
    let drawnOnce = false;
    this.tick = this.firstTick = function(){
      if(!skyDirector.assetManager.hasLoadedImages) return;
      const {sun, moon} = skyState;
      const shown = sun.position.distanceTo(moon.position) * RADIUS_OF_SKY >= blinkOutDistance;
      moonQuad.shown.value = shown ? 1.0 : 0.0;
      //Drawn once whatever it is, so that its shaders are ready when it comes back.
      if(!shown && drawnOnce) return;
      drawnOnce = true;
      moonQuad.place(moon.quadOffset, skyDirector.globalCameraPosition, -moon.parallacticAngle);
      sunInTangentSpace.value.copy(sun.quadOffset).applyMatrix3(moonQuad.toLocal.value).normalize();
      oneOverLunarDiameter.value = moon.oneOverNormalizedLunarDiameter;
      earthshine.value = moon.earthshineIntensity;
      if(data.skyCloud.cloudsEnabled) T.cloudMap.value = skyDirector.renderers.cloudRenderer.cloudMap || T.cloudMap.value;
      if(data.skyAurora.auroraEnabled) T.auroraMap.value = skyDirector.renderers.auroraRenderer.auroraMap || T.auroraMap.value;
      const bloom = this.bloomPass;
      //Kept off the moon by day
      if(bloom) bloom.threshold.value = 1.5 - 0.65 * Math.max(skyDirector.exposureVariables.starsExposure, 0.0) / 3.4;
      offscreen(renderer, function(into){
        into(body, base);
        if(bloom) bloom.render(into, moon.horizonFade <= 0.0);
      });
    };
  }
}
