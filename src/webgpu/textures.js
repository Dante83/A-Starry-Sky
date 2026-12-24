//Texture arrays and star data, built in compute. Stands in for TextureArrayBuilder.js and
//StellarLUTLibrary.js, with the same methods.
import * as THREE from 'three/webgpu';
import {Fn, float, vec2, vec4, uvec2, ivec2, int, texture, storageTexture, instanceIndex} from 'three/tsl';

//Runs write(texel, uv) for every texel of a width x height corner of one layer.
const fillLayer = function(renderer, target, layer, width, height, write){
  const pass = Fn(function(){
    const texel = uvec2(instanceIndex.mod(width), instanceIndex.div(width)).toVar();
    //The layer has to be set before the store: store() puts itself on the stack at once.
    storageTexture(target).depth(int(layer)).store(texel, write(texel, vec2(texel).add(0.5).div(vec2(width, height))));
  })().compute(width * height);
  renderer.compute(pass);
  pass.dispose();
};

export const TextureArrayBuilder = {
  build: function(options){
    const t = new THREE.StorageArrayTexture(options.width, options.height, options.layers);
    t.wrapS = options.wrapS ?? THREE.ClampToEdgeWrapping;
    t.wrapT = options.wrapT ?? THREE.ClampToEdgeWrapping;
    t.minFilter = options.minFilter ?? THREE.NearestFilter;
    t.magFilter = options.magFilter ?? THREE.NearestFilter;
    t.format = options.format ?? THREE.RGBAFormat;
    t.type = options.type ?? THREE.UnsignedByteType;
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = options.anisotropy ?? 1;
    t.generateMipmaps = options.generateMipmaps === true;
    return {texture: t, width: options.width, height: options.height};
  },
  copyTextureToLayer: function(renderer, target, layer, source){
    fillLayer(renderer, target.texture, layer, target.width, target.height, (texel, uv) => texture(source, uv).level(0));
  },
  blitAtlasToArray: function(renderer, target, atlas, columns, rows){
    for(let i = 0; i < target.texture.image.depth; ++i){
      fillLayer(renderer, target.texture, i, target.width, target.height, (texel, uv) => texture(atlas,
        vec2(uv.x.add(i % columns).div(columns), float(1.0).sub(uv.y.add(Math.floor(i / columns)).div(rows)))).level(0));
    }
  },
  //three only refreshes the mips of a stored texture as it binds it to be sampled, and
  //that left the moon maps' lower levels empty, so they are built here.
  finalize: function(renderer, target){
    const t = target.texture;
    if(t.generateMipmaps){
      t.mipmapsAutoUpdate = false;
      renderer.backend.generateMipmaps(t);
    }
    return t;
  }
};

//Each star value is a 32 bit integer spread over the four bytes of a texel.
const decode = (image, texel, low, high) => {
  const v = texture(image).load(ivec2(texel)).mul(255.0);
  return v.a.add(v.b.add(v.g.add(v.r.mul(256.0)).mul(256.0)).mul(256.0)).div(4294967295.0).mul(high - low).add(low);
};
export class StellarLUTLibrary {
  constructor(data, renderer){
    //Undefined until all three tiers are in, so half filled star data is never drawn.
    this.starDataArray = undefined;
    const target = TextureArrayBuilder.build({width: 128, height: 64, layers: 3, type: THREE.FloatType});
    let baked = 0;
    const tier = (layer, width, height) => (r, g, b, a) => {
      fillLayer(renderer, target.texture, layer, width, height, texel => vec4(
        decode(r, texel, -17000.0, 17000.0), decode(g, texel, -17000.0, 17000.0),
        decode(b, texel, -17000.0, 17000.0), decode(a, texel, -2.0, 7.0)));
      if(++baked === 3) this.starDataArray = target.texture;
      return this.starDataArray;
    };
    this.dimStarMapPass = tier(0, 128, 64);
    this.medStarMapPass = tier(1, 32, 32);
    this.brightStarMapPass = tier(2, 8, 8);
  }
}
