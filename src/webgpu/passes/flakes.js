//Snowflakes as they fall: clumps of ice crystals caught in each other. Built in 3D and drawn once, into
//an atlas of TILES x TILES, so that each can be lit from whichever way it is turned.
//
//  const flakes = new Flakes(renderer);  flakes.bake();  flakes.texture
//    rg the way the ice faces, 0.5 for straight at us; b how near the front it is; a ice, or none
import * as THREE from 'three/webgpu';
import {Fn, If, Loop, float, hash, select, uv, vec2, vec3, vec4} from 'three/tsl';

export const TILES = 4;
const SIZE = 1024, CRYSTALS = 15;

//A six armed crystal in its own plane, arms one long. Positive inside.
const crystal = Fn(function([p, bushy]){
  const r = p.length().toVar(), third = Math.PI / 3.0;
  const a = p.y.atan(p.x).add(Math.PI + third / 2.0).mod(third).sub(third / 2.0).abs().toVar();
  const q = vec2(a.cos(), a.sin()).mul(r).toVar();
  const inside = float(0.055).sub(q.y).min(float(1.0).sub(q.x)).toVar();
  inside.assign(inside.max(float(0.2).sub(q.x)));
  for(const [at, long] of [[0.3, 0.34], [0.52, 0.3], [0.74, 0.18]]){
    const x = q.x.sub(at), along = x.mul(0.5).add(q.y.mul(0.866)), across = q.y.mul(0.5).sub(x.mul(0.866)).abs();
    inside.assign(inside.max(float(0.042).sub(across).min(along).min(bushy.mul(long).sub(along))));
  }
  return inside;
});

export class Flakes {
  constructor(renderer){
    const target = new THREE.RenderTarget(SIZE, SIZE, {type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter});
    target.texture.colorSpace = THREE.NoColorSpace;
    target.texture.anisotropy = 4;
    this.texture = target.texture;
    const material = new THREE.NodeMaterial();
    material.fragmentNode = Fn(function(){
      const at = uv().mul(TILES).toVar(), tile = at.floor().toVar(), p = at.fract().sub(0.5).mul(2.2).toVar();
      const seed = tile.x.add(tile.y.mul(TILES)).mul(977.0).add(13.0).toVar();
      const nearest = float(-10.0).toVar(), facing = vec3(0.0, 0.0, 1.0).toVar(), ice = float(0.0).toVar();
      //No two clumps are as wide as they are tall
      const wide = hash(seed).mul(0.35).add(0.5), tall = hash(seed.add(1.0)).mul(0.25).add(0.35);
      Loop({start: 0, end: CRYSTALS, name: 'crystal'}, function({crystal: i}){
        const luck = n => hash(seed.add(float(i).mul(31.0)).add(n));
        const way = luck(2).mul(6.283).toVar(), out = luck(3).sqrt().toVar();
        const centre = vec3(way.cos().mul(out).mul(wide), way.sin().mul(out).mul(tall), luck(4).sub(0.5).mul(0.8)).toVar();
        const z = luck(5).mul(0.7).add(0.3).toVar(), turn = luck(6).mul(6.283).toVar(), flat = z.mul(z).oneMinus().sqrt();
        const n = vec3(turn.cos().mul(flat), turn.sin().mul(flat), z).toVar();
        const t = vec3(n.z, 0.0, n.x.negate()).normalize().toVar(), b = n.cross(t).toVar();
        const d = p.sub(centre.xy).toVar();
        const deep = d.dot(n.xy).div(n.z).negate().toVar(), full = vec3(d, deep).toVar();
        const size = luck(7).mul(0.25).add(0.24);
        const inside = crystal(vec2(full.dot(t), full.dot(b)).div(size), luck(8).mul(0.6).add(0.6));
        const height = centre.z.add(deep).toVar();
        If(inside.greaterThan(0.0).and(height.greaterThan(nearest)), function(){
          nearest.assign(height);
          facing.assign(n);
          ice.assign(1.0);
        });
      });
      return vec4(facing.xy.mul(0.5).add(0.5), select(ice.greaterThan(0.5), nearest.add(0.6).div(1.2).clamp(0.0, 1.0), float(0.75)), ice);
    })();
    this.bake = function(){
      const was = renderer.getRenderTarget(), xr = renderer.xr.enabled, quad = new THREE.QuadMesh(material);
      renderer.xr.enabled = false;
      renderer.setRenderTarget(target);
      quad.render(renderer);
      renderer.setRenderTarget(was);
      renderer.xr.enabled = xr;
      material.dispose();
    };
  }
}
