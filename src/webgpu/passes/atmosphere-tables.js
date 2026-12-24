//Bakes the transmittance, Mie and Rayleigh tables in compute, straight into the textures the
//sky samples. The WebGL2 build (AtmosphericLUTLibrary.js) packs each 3D table into a 2D
//target, reads it back and uploads it again, once per scattering order.
//
//Ported from transmittance.glsl, single-scattering.glsl, kth-inscattering.glsl and
//inscattering-sum.glsl.
import * as THREE from 'three/webgpu';
import {Fn, If, Loop, float, int, vec2, vec3, vec4, uvec2, uvec3, texture, texture3D, textureStore, instanceIndex, storage} from 'three/tsl';
import {createAtmosphereFunctions} from '../nodes/atmosphere-functions.js';

const TRANSMITTANCE_SIZE = 512;
const WIDTH = 256, HEIGHT = 32, DEPTH = 32;
const TAU = 2.0 * Math.PI;

const configure = function(t, type = THREE.FloatType){
  t.format = THREE.RGBAFormat;
  t.type = type;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = false;
  return t;
};
const table3D = type => configure(new THREE.Storage3DTexture(WIDTH, HEIGHT, DEPTH), type);

export class AtmosphericLUTLibrary {
  constructor(data, renderer){
    const parameters = data.skyAtmosphericParameters;
    const A = this.functions = createAtmosphereFunctions(parameters);
    const {C} = A;
    const chunks = parameters.numberOfRaySteps - 1;
    const gatheringChunks = parameters.numberOfGatheringSteps - 1;

    this.data = data;
    this.renderer = renderer;
    this.transmittanceTextureSize = TRANSMITTANCE_SIZE;
    this.scatteringTextureWidth = WIDTH;
    this.scatteringTextureHeight = HEIGHT;
    this.scatteringTexturePackingWidth = 1;
    this.scatteringTexturePackingHeight = DEPTH;

    //Transmittance. A storage buffer beside the texture, for the CPU's copy.
    const transmittance = configure(new THREE.StorageTexture(TRANSMITTANCE_SIZE, TRANSMITTANCE_SIZE));
    const transmittanceCopy = new THREE.StorageBufferAttribute(TRANSMITTANCE_SIZE * TRANSMITTANCE_SIZE, 4);
    const copyNode = storage(transmittanceCopy, 'vec4', TRANSMITTANCE_SIZE * TRANSMITTANCE_SIZE);
    const bakeTransmittance = Fn(function(){
      const texel = uvec2(instanceIndex.mod(TRANSMITTANCE_SIZE), instanceIndex.div(TRANSMITTANCE_SIZE)).toVar();
      const uv = vec2(texel).add(0.5).div(TRANSMITTANCE_SIZE).toVar();
      //Held a metre off the ground: any lower and every ray starts inside the Earth.
      const r = A.yToRadius(uv.y).max(C.radiusOfEarth + 0.001).toVar();
      const cosView = A.xToViewZenith(uv.x).toVar();
      const direction = vec2(cosView.mul(cosView).oneMinus().max(0.0).sqrt(), cosView).toVar();
      const start = vec2(0.0, r).toVar();
      const result = vec3(0.0).toVar();
      If(A.hitsSphere(start, direction, C.radiusOfEarth).not(), function(){
        const end = A.intersectAtmosphere2D(start, direction).toVar();
        const stepLength = start.distance(end).div(chunks).toVar();
        const deltaP = end.sub(start).div(chunks).toVar();
        const p = start.toVar();
        const previous = A.densities(r.sub(C.radiusOfEarth)).toVar();
        const depth = vec3(0.0).toVar();
        Loop({start: int(1), end: int(chunks), condition: '<'}, function(){
          p.addAssign(deltaP);
          const current = A.densities(p.length().sub(C.radiusOfEarth)).toVar();
          depth.addAssign(previous.add(current).mul(stepLength));
          previous.assign(current);
        });
        result.assign(A.transmittanceOf(depth.mul(0.5)));
      });
      textureStore(transmittance, texel, vec4(result, 1.0));
      copyNode.element(instanceIndex).assign(vec4(result, 1.0));
    })().compute(TRANSMITTANCE_SIZE * TRANSMITTANCE_SIZE);

    //One order of scattering for both particles at once: they share everything but the
    //density weight and the phase. source is null for the first order, straight from the sun.
    const transmittanceAt = uv => texture(transmittance, uv).level(0).rgb;
    const scatteringPass = function(source, target){
      return Fn(function(){
        const texel = uvec3(instanceIndex.mod(WIDTH), instanceIndex.div(WIDTH).mod(HEIGHT), instanceIndex.div(WIDTH * HEIGHT)).toVar();
        //z is the row number over the depth, with no half texel, as the 2D packing had it.
        const uvw = vec3(float(texel.x).add(0.5).div(WIDTH), float(texel.y).add(0.5).div(HEIGHT), float(texel.z).div(DEPTH)).toVar();
        const r = A.yToRadius(uvw.y).toVar();
        const cosView = A.xToViewZenith(uvw.x).toVar();
        const cosSun = A.zToSourceZenith(uvw.z).toVar();
        const direction = vec2(cosView.mul(cosView).oneMinus().max(0.0).sqrt(), cosView).toVar();
        const initialSunAngle = cosSun.mul(cosSun).oneMinus().max(0.0).sqrt().atan(cosSun).toVar();
        const start = vec2(0.0, r).toVar();
        const totalMie = vec3(0.0).toVar(), totalRayleigh = vec3(0.0).toVar();

        If(A.hitsSphere(start, direction, C.radiusOfEarth).not(), function(){
          const end = A.intersectAtmosphere2D(start, direction).toVar();
          const stepLength = start.distance(end).div(chunks).toVar();
          const deltaP = end.sub(start).div(chunks).toVar();
          const p = start.toVar();
          const previous = A.densities(r.sub(C.radiusOfEarth)).toVar();
          const depth = vec3(0.0).toVar();

          //The light arriving at a point, before the air between it and the start.
          const incoming = function(radius, sunAngle, cosSunAngle){
            if(source === null){
              const light = transmittanceAt(vec2(A.viewZenithToX(cosSunAngle), A.radiusToY(radius))).toVar();
              return [light, light];
            }
            //The GLSL hands the ANGLE to a function that takes a cosine; kept, since the look was tuned on it.
            return gatherPair(radius, sunAngle);
          };
          const gatherPair = function(radius, sunAngle){
            const y = A.radiusToY(radius).toVar();
            const z = A.sourceZenithToZ(sunAngle).toVar();
            const mie = vec3(0.0).toVar(), rayleigh = vec3(0.0).toVar(), theta = float(0.0).toVar();
            Loop({start: int(1), end: int(gatheringChunks), condition: '<', name: 'g'}, function(){
              theta.addAssign(TAU / chunks);
              const x = A.viewZenithToX(theta.cos()).toVar();
              const through = transmittanceAt(vec2(x, y)).toVar();
              const between = theta.sub(sunAngle).abs().toVar();
              const cosAngle = between.sub(between.div(TAU).floor().mul(TAU)).sub(Math.PI).cos().toVar();
              const at = vec3(x, y, z).toVar();
              mie.addAssign(texture3D(source.mie, at, 0).rgb.mul(through).mul(A.miePhase(cosAngle)));
              rayleigh.addAssign(texture3D(source.rayleigh, at, 0).rgb.mul(through).mul(A.rayleighPhase(cosAngle)));
            });
            const scale = 4.0 * Math.PI / chunks;
            return [mie.mul(scale), rayleigh.mul(scale)];
          };

          const [mie0, rayleigh0] = incoming(r, initialSunAngle, cosSun);
          const previousMie = mie0.mul(previous.x).toVar();
          const previousRayleigh = rayleigh0.mul(previous.y).toVar();
          Loop({start: int(1), end: int(chunks), condition: '<'}, function(){
            p.addAssign(deltaP);
            const radius = p.length().toVar();
            const h = radius.sub(C.radiusOfEarth).toVar();
            If(h.greaterThan(0.0), function(){
              const sunAngle = initialSunAngle.sub(p.x.atan(p.y.add(C.radiusOfEarth))).toVar();
              const current = A.densities(h).toVar();
              depth.addAssign(previous.add(current).mul(stepLength.mul(0.5)));
              const toStart = A.transmittanceOf(depth).toVar();
              const [mieIn, rayleighIn] = incoming(radius, sunAngle, sunAngle.cos());
              const mie = mieIn.mul(toStart).mul(current.x).toVar();
              const rayleigh = rayleighIn.mul(toStart).mul(current.y).toVar();
              totalMie.addAssign(previousMie.add(mie).mul(stepLength));
              totalRayleigh.addAssign(previousRayleigh.add(rayleigh).mul(stepLength));
              previousMie.assign(mie);
              previousRayleigh.assign(rayleigh);
              previous.assign(current);
            });
          });
          //0.9 is the single scattering albedo of atmospheric aerosol.
          totalMie.mulAssign(C.mieBeta.mul(0.9));
          totalRayleigh.mulAssign(C.rayleighBeta);
        });
        textureStore(target.mie, texel, vec4(totalMie, 1.0));
        textureStore(target.rayleigh, texel, vec4(totalRayleigh, 1.0));
      })().compute(WIDTH * HEIGHT * DEPTH);
    };

    const sumPass = (term, sumIn, sumOut) => Fn(function(){
      const texel = uvec3(instanceIndex.mod(WIDTH), instanceIndex.div(WIDTH).mod(HEIGHT), instanceIndex.div(WIDTH * HEIGHT)).toVar();
      ['mie', 'rayleigh'].forEach(function(k){
        const added = texture3D(term[k]).load(texel).rgb.max(0.0);
        textureStore(sumOut[k], texel, vec4(sumIn ? texture3D(sumIn[k]).load(texel).rgb.add(added) : added, 1.0));
      });
    })().compute(WIDTH * HEIGHT * DEPTH);

    const pair = type => ({mie: table3D(type), rayleigh: table3D(type)});
    const terms = [pair(), pair()], sums = [pair(), pair()];
    renderer.compute(bakeTransmittance);
    const passes = [scatteringPass(null, terms[0]), sumPass(terms[0], null, sums[0])];
    //The GLSL bake runs one gathering order before its loop of numberOfScatteringOrders.
    const orders = parameters.numberOfScatteringOrders + 1;
    //Baked in 32 bits, kept in 16: the sky looks these up for every pixel, and a GPU filters a
    //32 bit volume several times slower.
    const last = pair(THREE.HalfFloatType);
    for(let i = 0; i < orders; ++i){
      const from = i % 2, to = 1 - from;
      passes.push(scatteringPass(terms[from], terms[to]), sumPass(terms[to], sums[from], i === orders - 1 ? last : sums[to]));
    }
    passes.forEach(function(pass){
      renderer.compute(pass);
    });

    this.transmittance = transmittance;
    this.mieScatteringSum = last.mie;
    this.rayleighScatteringSum = last.rayleigh;

    //The worker and LightingManager read the transmittance on the CPU.
    this.ready = renderer.getArrayBufferAsync(transmittanceCopy).then((buffer) => {
      this.transferrableTransmittanceBuffer = buffer.slice(0);
      this.transferableTransmittanceFloat32Array = new Float32Array(this.transferrableTransmittanceBuffer);
      this.transmittanceFloat32ArrayCopy = this.transferableTransmittanceFloat32Array.slice();
      //Nothing else holds the intermediate tables once the GPU is done with them.
      [...terms, ...sums].forEach(t => { t.mie.dispose(); t.rayleigh.dispose(); });
      passes.concat(bakeTransmittance).forEach(pass => pass.dispose());
    });
  }
}
