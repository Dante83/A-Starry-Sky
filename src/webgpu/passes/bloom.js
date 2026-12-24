//The bloom behind the sun and moon. Ported from UnrealBloom.js, and from the output stage
//of EffectComposer.js, which this replaces.
import * as THREE from 'three/webgpu';
import {Fn, vec3, vec4, float, mix, smoothstep, texture, uniform, uv} from 'three/tsl';

const LUMINANCE = vec3(0.2126, 0.7152, 0.0722);
const KERNELS = [3, 5, 7, 9, 11];

//Quads drawn off screen. uv() has its origin at the top left, as the texture does.
export const targetOf = function(size, mipmaps = false){
  const target = new THREE.RenderTarget(size, size, {type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: mipmaps,
    magFilter: THREE.LinearFilter, minFilter: mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter});
  //The body's quad is rolled against the screen, which is what anisotropy is for.
  if(mipmaps) target.texture.anisotropy = 4;
  return target;
};
export const quadOf = function(color){
  const material = new THREE.NodeMaterial();
  material.depthTest = material.depthWrite = false;
  material.blending = THREE.NoBlending;
  material.fragmentNode = Fn(color)();
  return new THREE.QuadMesh(material);
};
//Runs draw(into) with the renderer's state put back afterwards; into(target, quad) draws one.
export const offscreen = function(renderer, draw){
  const target = renderer.getRenderTarget(), face = renderer.getActiveCubeFace(), level = renderer.getActiveMipmapLevel();
  const xr = renderer.xr.enabled;
  renderer.xr.enabled = false;
  draw(function(into, quad){
    renderer.setRenderTarget(into);
    quad.render(renderer);
  });
  renderer.xr.enabled = xr;
  renderer.setRenderTarget(target, face, level);
};

//w[0] + 2 * sum(w[1..]) = 1
const kernelWeights = function(radius){
  const sigma = Math.max(1.0, radius / 2.0);
  const w = Array.from({length: radius}, (_, i) => Math.exp(-0.5 * i * i / (sigma * sigma)));
  const sum = w.reduce((a, b, i) => a + (i === 0 ? b : 2.0 * b), 0.0);
  return w.map(v => v / sum);
};

//Blooms base into output, which is the one with the mip chain. The alpha of base passes
//through untouched: the sun carries its corona there.
export class Bloom {
  constructor(base, output, options){
    const size = base.width;
    const threshold = uniform(options.threshold), strength = uniform(options.strength), radius = uniform(options.radius);
    this.threshold = threshold;
    this.strength = strength;
    this.radius = radius;
    this.tints = options.tints.map(t => new THREE.Vector3(...t));
    const tints = this.tints.map(t => uniform(t));

    //1. What is brighter than the threshold, with a knee that scales with it. The cap keeps
    //a sliver of eclipsed sun from drowning everything.
    const bright = targetOf(Math.round(size / 2));
    const steps = [[bright, quadOf(function(){
      const texel = texture(base.texture, uv()).toVar();
      const alpha = smoothstep(threshold, threshold.add(threshold.mul(0.5).max(0.02)), texel.rgb.dot(LUMINANCE));
      const peak = texel.r.max(texel.g).max(texel.b);
      return vec4(texel.rgb.mul(float(1.0e4).div(peak.max(1.0e-4)).min(1.0)).mul(alpha), 1.0);
    })]];

    //2. Blur down the mips, each from the one before
    const blur = (source, side, weights, x, y) => quadOf(function(){
      const at = uv();
      let sum = texture(source.texture, at).rgb.mul(weights[0]);
      for(let i = 1; i < weights.length; ++i){
        const offset = vec3(x * i / side, y * i / side, 0.0).xy;
        sum = sum.add(texture(source.texture, at.add(offset)).rgb.add(texture(source.texture, at.sub(offset)).rgb).mul(weights[i]));
      }
      return vec4(sum, 1.0);
    });
    let source = bright, side = Math.round(size / 2);
    const mips = KERNELS.map(function(kernel){
      const weights = kernelWeights(kernel);
      const across = targetOf(side), down = targetOf(side);
      steps.push([across, blur(source, side, weights, 1, 0)], [down, blur(across, side, weights, 0, 1)]);
      source = down;
      side = Math.round(side / 2);
      return down;
    });

    //3. Weigh them together. 3.0 is the weights' own sum at the default radius, so the
    //radius reshapes the bloom without changing its energy.
    const glow = targetOf(Math.round(size / 2));
    steps.push([glow, quadOf(function(){
      const factors = options.factors.map(f => mix(float(f), float(1.2 - f), radius));
      const total = factors.reduce((a, b) => a.add(b));
      const sum = mips.map((mip, i) => texture(mip.texture, uv()).rgb.mul(tints[i]).mul(factors[i])).reduce((a, b) => a.add(b));
      return vec4(sum.mul(strength).mul(3.0).div(total), 1.0);
    })]);

    //4. Add it on. The GLSL blends with source alpha, and that alpha is the weights and
    //strength again, 3 * strength in all, so it lands in the look twice.
    this.steps = steps;
    this.on = uniform(1.0);
    this.output = [output, quadOf(() => {
      const texel = texture(base.texture, uv());
      return vec4(texel.rgb.add(texture(glow.texture, uv()).rgb.mul(strength).mul(3.0).mul(this.on)), texel.a);
    })];
  }

  render(into, skip){
    this.on.value = skip ? 0.0 : 1.0;
    if(!skip) this.steps.forEach(step => into(step[0], step[1]));
    into(this.output[0], this.output[1]);
  }
}
