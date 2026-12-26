//What stands between the clouds and the ground near the camera: the scene seen from above, along the
//slant of the rain. An arch, a roof or a tree catches what falls on it, and the highest thing under the
//sky is where drops land and splash. The way the rain of Remember Me was done, among others.
//
//  const shelter = new Shelter(skyDirector);
//  shelter.tick(t, lean)        while anything falls. lean: meters downwind for each meter fallen, world x and z
//  shelter.open(q)              0 .. 1 node: does the sky's rain reach q, meters from the camera
//  shelter.landing(xz)          where rain that passes xz at the camera's height lands, from the camera: xyz, w 0 if nowhere
//
//Anything that writes depth stops the rain, and anything that does not lets it through. Where that guess is
//wrong, say so in userData.stopsRain of the object or its material: true for a glass roof, false for a net.
import * as THREE from 'three/webgpu';
import {float, positionWorld, smoothstep, texture, uniform, vec2, vec3, vec4} from 'three/tsl';

const SIZE = 1024;
export const SHELTER_EXTENT = 80.0;
//How far above and below the camera it looks
const ABOVE = 150.0, BELOW = 150.0;
//Things move, but not so fast that this shows, and the whole scene is drawn for it
const REFRESH_MS = 200.0, MOVED = 1.5;
const NOTHING = -1000.0;
const TEXEL = SHELTER_EXTENT / SIZE;

export class Shelter {
  constructor(skyDirector){
    const {renderer, scene} = skyDirector;
    const target = new THREE.RenderTarget(SIZE, SIZE, {type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
      depthBuffer: true, generateMipmaps: false});
    target.texture.colorSpace = THREE.NoColorSpace;
    //Where the camera was when it was drawn, less where it is now
    const U = {eye: uniform(new THREE.Vector3()), since: uniform(new THREE.Vector3()), lean: uniform(new THREE.Vector2())};
    const map = texture(target.texture);

    const height = new THREE.MeshBasicNodeMaterial({side: THREE.DoubleSide, fog: false, toneMapped: false});
    height.fragmentNode = vec4(positionWorld.y.sub(U.eye.y), 0.0, 0.0, 1.0);

    const camera = new THREE.OrthographicCamera(-SHELTER_EXTENT / 2, SHELTER_EXTENT / 2, SHELTER_EXTENT / 2, -SHELTER_EXTENT / 2, 0.0, ABOVE + BELOW);
    camera.up.set(0, 0, -1);
    const slant = new THREE.Matrix4(), clearColor = new THREE.Color(), hidden = [], black = new THREE.Color(0, 0, 0);

    const draw = function(eye, lean){
      const x = Math.round(eye.x / TEXEL) * TEXEL, z = Math.round(eye.z / TEXEL) * TEXEL;
      U.eye.value.set(x, eye.y, z);
      U.lean.value.copy(lean);
      camera.position.set(x, eye.y + ABOVE, z);
      camera.lookAt(x, eye.y - 1.0, z);
      camera.updateMatrixWorld();
      camera.coordinateSystem = renderer.coordinateSystem;
      camera.updateProjectionMatrix();
      //In view space x is east, y north and z up. Slide every height along the rain to the camera's.
      slant.set(1, 0, lean.x, lean.x * ABOVE, 0, 1, -lean.y, -lean.y * ABOVE, 0, 0, 1, 0, 0, 0, 0, 1);
      camera.projectionMatrix.multiply(slant);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

      scene.traverseVisible(function(o){
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        const stops = o.userData.stopsRain ?? (m && m.userData.stopsRain) ?? !(m && m.depthWrite === false);
        if(m && !stops) hidden.push(o);
      });
      hidden.forEach(o => { o.visible = false; });
      const was = {target: renderer.getRenderTarget(), override: scene.overrideMaterial, background: scene.background, node: scene.backgroundNode, alpha: renderer.getClearAlpha(), xr: renderer.xr.enabled};
      renderer.getClearColor(clearColor);
      scene.overrideMaterial = height;
      scene.background = null;
      scene.backgroundNode = null;
      renderer.xr.enabled = false;
      //Alpha 0 is nothing there
      renderer.setClearColor(black, 0.0);
      renderer.setRenderTarget(target);
      try{
        renderer.clear();
        renderer.render(scene, camera);
      }
      finally{
        renderer.setRenderTarget(was.target);
        renderer.setClearColor(clearColor, was.alpha);
        renderer.xr.enabled = was.xr;
        scene.overrideMaterial = was.override;
        scene.background = was.background;
        scene.backgroundNode = was.node;
        hidden.forEach(o => { o.visible = true; });
        hidden.length = 0;
      }
    };

    let last = -1e9;
    this.tick = function(t, lean){
      const eye = skyDirector.globalCameraPosition;
      if(t - last > REFRESH_MS || t < last || Math.hypot(eye.x - U.eye.value.x, eye.y - U.eye.value.y, eye.z - U.eye.value.z) > MOVED){
        last = t;
        draw(eye, lean);
      }
      U.since.value.copy(eye).sub(U.eye.value);
    };

    //For tests: the heights as numbers. at(x, z): meters above the camera, for rain that passes there at its height
    this.heights = async function(){
      const data = await renderer.readRenderTargetPixelsAsync(target, 0, 0, SIZE, SIZE), row = data.length / SIZE;
      const at = function(x, z){
        const i = Math.floor((z / SHELTER_EXTENT + 0.5) * SIZE) * row + Math.floor((x / SHELTER_EXTENT + 0.5) * SIZE) * 4;
        return data instanceof Uint16Array ? THREE.DataUtils.fromHalfFloat(data[i]) : data[i];
      };
      return {at, eye: U.eye.value, lean: U.lean.value};
    };

    const uvAt = across => across.div(SHELTER_EXTENT).add(0.5);
    const topAt = function(across){
      const there = map.sample(uvAt(across)).level(0).toVar();
      const inside = across.x.abs().max(across.y.abs()).lessThan(SHELTER_EXTENT * 0.49);
      return inside.select(there.a.greaterThan(0.5).select(there.r, float(NOTHING)), float(NOTHING));
    };
    this.open = function(q){
      const p = q.add(U.since).toVar();
      return smoothstep(-0.02, 0.06, p.y.sub(topAt(p.xz.add(U.lean.mul(p.y)))));
    };
    this.landing = function(xz){
      const across = vec2(xz).add(U.since.xz).add(U.lean.mul(U.since.y)).toVar(), top = topAt(across).toVar();
      const p = vec3(across.x.sub(U.lean.x.mul(top)), top, across.y.sub(U.lean.y.mul(top))).sub(U.since);
      return vec4(p, top.greaterThan(NOTHING + 1.0).select(1.0, 0.0));
    };
  }
}
