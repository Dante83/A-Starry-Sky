//Bakes the three tileable noise textures the clouds are built from, in compute, straight
//into the textures the clouds sample. Ported from CloudLUTLibrary.js and cloud-noise.glsl,
//which lay out the channels and say where each recipe comes from:
//  baseNoise    128^3   the cloud mass        detailNoise   32^3   erodes the edges
//  weatherMap   512^2   where clouds are and what species
import * as THREE from 'three/webgpu';
import {Fn, Loop, float, uint, vec2, vec3, vec4, uvec2, uvec3, mix, textureStore, instanceIndex} from 'three/tsl';

const BASE_NOISE_SIZE = 128;
const DETAIL_NOISE_SIZE = 32;
const WEATHER_MAP_SIZE = 512;

const configure = function(t){
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = false;
  return t;
};

//PCG3D, all integers, so it is the same on every GPU. The cell must already be wrapped into
//[0, period), so it is never negative.
const hash33 = Fn(function([cell, seed]){
  const v = uvec3(cell).add(uvec3(seed.mul(uint(7919)))).mul(uint(1664525)).add(uint(1013904223)).toVar();
  const stir = function(){
    v.x.addAssign(v.y.mul(v.z));
    v.y.addAssign(v.z.mul(v.x));
    v.z.addAssign(v.x.mul(v.y));
  };
  stir();
  v.bitXorAssign(v.shiftRight(uvec3(16)));
  stir();
  return vec3(v).mul(1.0 / 4294967295.0);
}).setLayout({name: 'cloudHash33', type: 'vec3', inputs: [{name: 'cell', type: 'vec3'}, {name: 'seed', type: 'uint'}]});

const wrap = (cell, period) => cell.sub(period.mul(cell.div(period).floor()));

const noiseInputs = [{name: 'p', type: 'vec3'}, {name: 'period', type: 'vec3'}, {name: 'seed', type: 'uint'}];
//Tileable Worley noise, inverted: 1 at the feature points, 0 in the gaps.
const worleyNoise = Fn(function([p, period, seed]){
  const x = p.mul(period).toVar();
  const cell = x.floor().toVar();
  const f = x.sub(cell).toVar();
  const nearest = float(1e9).toVar();
  Loop(27, function({i}){
    const offset = vec3(float(i.mod(3)), float(i.div(3).mod(3)), float(i.div(9))).sub(1.0).toVar();
    const difference = offset.add(hash33(wrap(cell.add(offset), period), seed)).sub(f).toVar();
    nearest.assign(nearest.min(difference.dot(difference)));
  });
  return nearest.sqrt().clamp(0.0, 1.0).oneMinus();
}).setLayout({name: 'cloudWorley', type: 'float', inputs: noiseInputs});

//Tileable gradient noise with a quintic fade.
const perlinNoise = Fn(function([p, period, seed]){
  const x = p.mul(period).toVar();
  const i0 = x.floor().toVar();
  const f = x.sub(i0).toVar();
  const u = f.mul(f).mul(f).mul(f.mul(f.mul(6.0).sub(15.0)).add(10.0)).toVar();
  const corner = function(c){
    const offset = vec3(c & 1, (c >> 1) & 1, (c >> 2) & 1);
    const gradient = hash33(wrap(i0.add(offset), period), seed).mul(2.0).sub(1.0).add(1e-5).normalize();
    return gradient.dot(f.sub(offset)).toVar();
  };
  const k = [0, 1, 2, 3, 4, 5, 6, 7].map(corner);
  const edge = i => mix(k[i], k[i + 1], u.x);
  return mix(mix(edge(0), edge(2), u.y), mix(edge(4), edge(6), u.y), u.z).mul(1.5);
}).setLayout({name: 'cloudPerlin', type: 'float', inputs: noiseInputs});

const cells3 = cells => Array.isArray(cells) ? vec3(...cells) : vec3(cells);
const worley = (p, cells, seed) => worleyNoise(p, cells3(cells), uint(seed));
const worleySquared = function(p, cells, seed){
  const w = worley(p, cells, seed).oneMinus().toVar();
  return w.mul(w).oneMinus();
};
const weighted = (terms, weights) => terms.map((t, i) => t.mul(weights[i])).reduce((a, b) => a.add(b));
const FBM_WEIGHTS = [0.625, 0.25, 0.125];
const worleyFbm = (p, cells, seed) => weighted([0, 1, 2].map(o => worley(p, cells << o, seed + o)), FBM_WEIGHTS);
const worleySquaredFbm3 = (p, cells, seed) => weighted(cells.map((c, o) => worleySquared(p, c, seed + o)), FBM_WEIGHTS);
const worleyNestedFbm = function(p, cells, seed){
  const n = [0, 1, 2, 3].map(o => worleySquared(p, cells << o, seed + o).toVar());
  return weighted([weighted(n.slice(0, 3), FBM_WEIGHTS), weighted(n.slice(1), FBM_WEIGHTS), weighted(n.slice(2), [0.75, 0.25])], FBM_WEIGHTS);
};
const perlinFbm = function(p, period, octaves, seed){
  let sum = float(0.0), amplitude = 0.5, normalization = 0.0;
  for(let o = 0; o < octaves; ++o){
    sum = sum.add(perlinNoise(p, vec3(...period.map(x => x * 2 ** o)), uint(seed + o)).mul(amplitude));
    normalization += amplitude;
    amplitude *= 0.5;
  }
  return sum.div(normalization);
};

const baseNoise = function(p){
  const perlinWorley = mix(worleySquaredFbm3(p, [8, 32, 56], 15), float(1.0), perlinFbm(p, [8, 8, 8], 3, 10).clamp(0.0, 1.0));
  const floorValue = worleyNestedFbm(p, 8, 25).sub(1.0).toVar();
  const shape = perlinWorley.sub(floorValue).div(floorValue.oneMinus()).clamp(0.0, 1.0);
  return vec4(shape, worleyFbm(p, 8, 20), worleyFbm(p, 16, 30), worleyFbm(p, 32, 40));
};
const detailNoise = p => vec4(worleyNestedFbm(p, 2, 50), worleyFbm(p, 4, 60), worleyFbm(p, 8, 70), 1.0);
const weather = function(p){
  const footprint = weighted([0, 1, 2, 3].map(o => worleySquared(p, [16 << o, 16 << o, 1], 140 + o)), [1.0, 0.5, 0.25, 0.125]).div(1.875);
  return vec4(footprint, 0.0,
    perlinFbm(p, [4, 4, 1], 5, 80).mul(0.75).add(0.5).clamp(0.0, 1.0),
    perlinFbm(p, [2, 2, 1], 3, 90).mul(0.9).add(0.5).clamp(0.0, 1.0));
};

export class CloudLUTLibrary {
  constructor(data, renderer){
    const bake = function(pass){
      renderer.compute(pass);
      pass.dispose();
    };
    const bakeVolume = function(size, noise){
      const target = configure(new THREE.Storage3DTexture(size, size, size));
      bake(Fn(function(){
        const texel = uvec3(instanceIndex.mod(size), instanceIndex.div(size).mod(size), instanceIndex.div(size * size)).toVar();
        textureStore(target, texel, noise(vec3(texel).add(0.5).div(size).toVar()));
      })().compute(size * size * size));
      return target;
    };
    this.baseNoise = bakeVolume(BASE_NOISE_SIZE, baseNoise);
    this.detailNoise = bakeVolume(DETAIL_NOISE_SIZE, detailNoise);
    const map = this.weatherMap = configure(new THREE.StorageTexture(WEATHER_MAP_SIZE, WEATHER_MAP_SIZE));
    bake(Fn(function(){
      const texel = uvec2(instanceIndex.mod(WEATHER_MAP_SIZE), instanceIndex.div(WEATHER_MAP_SIZE)).toVar();
      //2D, so z is pinned at 0 and never wraps.
      textureStore(map, texel, weather(vec3(vec2(texel).add(0.5).div(WEATHER_MAP_SIZE), 0.0).toVar()));
    })().compute(WEATHER_MAP_SIZE * WEATHER_MAP_SIZE));
  }
}
