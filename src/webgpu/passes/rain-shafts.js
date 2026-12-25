//Rain shafts, virga and falling snow as things in the scene, so that they stand in front of an
//island, behind it or around it. Boxes tile the land, from the ground up to the clouds' bases, and
//each pixel of one marches through the rain inside, as far as the first solid thing.
//
//That thing's distance comes from the depth of everything solid drawn so far, which three copies
//partway through the frame. So no pass of our own is needed, only that the boxes are drawn after
//what is solid. What is transparent is not in that copy: rain is marched through it.
import * as THREE from 'three/webgpu';
import {Fn, Discard, If, luminance, attribute, cameraFar, cameraNear, cameraPosition, cameraProjectionMatrix, cameraViewMatrix, float, max, perspectiveDepthToViewZ, positionGeometry, texture, uniform, varying, varyingProperty, vec2, vec3, vec4, viewportDepthTexture} from 'three/tsl';
import {MAP_EXTENT} from './precipitation-map.js';
import {createRainAir} from '../nodes/weather-air.js';
import {createSkyNodes} from '../nodes/sky.js';
import {skyToneMap} from '../nodes/tonemap.js';
import {blueNoiseAt} from './dome.js';
import {skyContext} from '../context.js';

//Odd, to stand in the middle of one: walls that run through the eye come out as stray lines
const TILES = 17, TILE = MAP_EXTENT / TILES, TILE_MIP = 4;
const STEPS = 8;
const WETTEST_DRY = 0.004;     //mm/h

export class PrecipitationRenderer {
  constructor(skyDirector){
    const {A, U, T} = skyContext(skyDirector), clouds = skyDirector.renderers.cloudRenderer;
    const {precipitation, cloudUniforms: C, cloudDensity: D} = clouds, {map, uvAt, W} = precipitation;
    const air = createRainAir({A, U, T, C, D, precipitation, ambient: clouds.ambient, groundShadow: clouds.groundShadow});
    const S = createSkyNodes(A, U, T);
    const depth = viewportDepthTexture();
    const underfoot = uniform(0.0), shown = uniform(0.0);

    //Furthest first: they are laid out round the observer, so the order never changes
    const centres = [];
    for(let i = 0; i < TILES; ++i) for(let j = 0; j < TILES; ++j) centres.push([(i + 0.5 - TILES / 2) * TILE, (j + 0.5 - TILES / 2) * TILE]);
    centres.sort((a, b) => Math.hypot(...b) - Math.hypot(...a));
    const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.BoxGeometry(1, 1, 1));
    geometry.setAttribute('tile', new THREE.InstancedBufferAttribute(new Float32Array(centres.flat()), 2));
    geometry.instanceCount = centres.length;

    const tile = attribute('tile', 'vec2');
    const vTile = varying(tile), vTop = varyingProperty('float', 'rainTop'), vRay = varyingProperty('vec3', 'rainRay');
    const bottomOf = tile => tile.length().add(TILE).pow2().div(C.cloudObserverRadius.mul(-2.0)).sub(underfoot);
    //The far faces, so that it still works from inside. The sky's frame is a mirror image of the
    //world's, which turns every box inside out: hence the front side.
    const material = new THREE.MeshBasicNodeMaterial({transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false,
      side: THREE.FrontSide, fog: false, toneMapped: false});
    material.vertexNode = Fn(function(){
      //Anything that can fall through this box: straight above it, and upwind
      const most = float(0.0).toVar(), top = float(0.0).toVar();
      const base = texture(map, uvAt(tile)).level(TILE_MIP).b.toVar();
      for(const share of [0.0, 0.5, 1.0]) for(const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]){
        const there = texture(map, uvAt(tile.add(vec2(x, z).mul(TILE / 4)).sub(W.lean.mul(base).mul(share)))).level(TILE_MIP - 1).toVar();
        most.assign(max(most, there.r));
        top.assign(max(top, there.b));
      }
      vTop.assign(top.mul(1.05).add(150.0));
      const wet = most.greaterThan(WETTEST_DRY).select(1.0, 0.0);
      const p = positionGeometry, y = p.y.greaterThan(0.0).select(vTop, bottomOf(tile));
      const q = vec3(tile.x.add(p.x.mul(TILE)), y, tile.y.add(p.z.mul(TILE))).mul(wet).toVar();
      const clip = cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(q.z.negate().add(cameraPosition.x), q.y.add(cameraPosition.y), q.x.negate().add(cameraPosition.z), 1.0))).toVar();
      vRay.assign(vec3(q.z.negate(), q.y, q.x.negate()));
      //Most boxes are past the far plane, and nothing tests their depth
      return vec4(clip.xy, clip.w.mul(0.5), clip.w);
    })();
    material.fragmentNode = Fn(function(){
      const view = vRay.normalize().toVar();
      const direction = vec3(view.z.negate(), view.y, view.x.negate()).toVar();
      const low = vec3(vTile.x.sub(TILE / 2), bottomOf(vTile), vTile.y.sub(TILE / 2)), high = vec3(vTile.x.add(TILE / 2), vTop, vTile.y.add(TILE / 2));
      const a = low.div(direction).toVar(), b = high.div(direction).toVar(), near = a.min(b).toVar(), far = a.max(b).toVar();
      const start = near.x.max(near.y).max(near.z).max(0.0).toVar(), end = far.x.min(far.y).min(far.z).toVar();
      const ahead = cameraViewMatrix.mul(vec4(view, 0.0)).z.negate();
      const solid = perspectiveDepthToViewZ(depth.r, cameraNear, cameraFar).negate().div(ahead).toVar();
      //The dome writes no depth, so where there is none there is only sky
      const somethingThere = skyDirector.renderer.reversedDepthBuffer ? depth.r.greaterThan(0.0) : depth.r.lessThan(1.0);
      If(somethingThere, () => { end.assign(end.min(solid)); });
      If(end.lessThanEqual(start), () => { Discard(); });
      const jitter = blueNoiseAt(T.blueNoise, U.blueNoiseOffset).r;
      const rain = air.alongRay(direction, start, end, STEPS, jitter).mul(shown).toVar();
      If(rain.a.lessThan(0.001), () => { Discard(); });
      const light = skyToneMap(rain.rgb.div(rain.a)).mul(rain.a).toVar(), hides = rain.a.toVar();
      //What is behind has been tonemapped by now, and there a little shade on a bright sky is far too dark.
      //The sky's own light is known, so mix it with the rain first, and hand over what turns the one
      //tonemapped sky into the other.
      If(somethingThere.not(), function(){
        const uv = S.tableUV(direction, direction.y.mul(-5.0)).toVar(), cloud = S.cloudMap(direction).toVar();
        const sky = S.sunlitAir(direction, uv).add(S.moonlitAir(direction, uv)).mul(cloud.a.oneMinus()).add(cloud.rgb).toVar();
        const before = skyToneMap(sky).toVar(), shaded = sky.mul(rain.a.oneMinus()).toVar();
        If(luminance(before).greaterThan(1e-4), function(){
          hides.assign(luminance(skyToneMap(shaded)).div(luminance(before)).oneMinus().clamp(0.0, 1.0));
          light.assign(skyToneMap(shaded.add(rain.rgb)).sub(before.mul(hides.oneMinus())).max(0.0));
        });
      });
      return vec4(light, hides);
    })();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 2;

    let inScene = false;
    this.tick = function(){
      if(!skyDirector.assetManager.hasLoadedImages) return;
      if(!inScene){
        inScene = true;
        skyDirector.scene.add(mesh);
      }
      underfoot.value = Math.max(skyDirector.globalCameraPosition.y, 0.0) + 60.0;
      shown.value = precipitation.weather.settings.shafts;
      mesh.visible = precipitation.wet && shown.value > 0.0;
    };
  }
}
