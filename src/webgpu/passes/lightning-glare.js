//The glow round a bolt of lightning, over the whole picture. A bolt is as thin as a pencil and hotter than the
//sun's face: nearly all that is seen of it is light spread by the air, the rain and the eye.
//
//The bolt is one chain of straight pieces, and each pixel gets the sum of what every bit of it sends this way,
//falling with the square of the angle. For a straight piece that sum has an exact answer, so there are no
//steps to see and no texture to blur: close by it falls as one over the angle, further off as its square.
//
//  const glare = new LightningGlare(skyDirector);
//  glare.follow(ways, grown)      each frame of a strike: its channels, sky frame, and how far they have grown
//  glare.tick(brightness, stormy) each frame, 0 when nothing strikes; whether anything may
import * as THREE from 'three/webgpu';
import {Fn, If, Loop, cameraFar, cameraNear, cameraPosition, cameraProjectionMatrix, cameraProjectionMatrixInverse, cameraViewMatrix, cameraWorldMatrix, float, int, ivec2, mix, perspectiveDepthToViewZ, positionGeometry, renderGroup, screenSize, screenUV, smoothstep, storage, uniform, uniformArray, varyingProperty, vec2, vec3, vec4, viewportDepthTexture} from 'three/tsl';
import {lightningGlow} from '../nodes/lightning-glow.js';
import {rainAround} from '../nodes/rain-around.js';

const PIECES = 28;
//Radians within which the bolt itself takes over, and meters, for these pieces only follow it so closely; how bright, and what more the rain spreads at 10 mm/h
const SOFT = 0.007, SOFT_METERS = 32.0, BRIGHT = 0.0075, WETTER = 0.6;
//White close by, and bluer further out, where only what the air spreads is left
const COLOR = [0.62, 0.72, 1.0];
//Of the glow over land nearer than the bolt, the share that is spread in the eye and not in the air on the way
const IN_EYE = 0.45;
//Places along each piece where land may hide it
const LOOKS = 3;
//Meters at which it is as bright as that, and how much brighter near ones may be
const FROM = 2500.0, MOST = 2.5;

export class LightningGlare {
  constructor(skyDirector, hidden){
    const glow = lightningGlow(skyDirector), around = rainAround(skyDirector), {renderer} = skyDirector;
    const shared = value => uniform(value).setGroup(renderGroup);
    //World axes from where the camera was when it struck
    const path = uniformArray(Array.from({length: PIECES + 1}, () => new THREE.Vector3(0.0, 1.0, 0.0)), 'vec3').setGroup(renderGroup), points = path.array;
    const bright = shared(0.0), far = shared(1000.0);
    //How much of each bend shows through the cloud in front of it
    const buffer = new THREE.StorageBufferAttribute(new Float32Array(PIECES + 1), 1);
    const shows = storage(buffer, 'float', PIECES + 1), shown = storage(buffer, 'float', PIECES + 1).toReadOnly();
    const look = Fn(function(){
      Loop({start: 0, end: PIECES + 1, name: 'bend'}, ({bend}) => { shows.element(bend).assign(hidden(path.element(bend).toVar())); });
    })().compute(1, [1]);

    const depth = viewportDepthTexture(), reversed = renderer.reversedDepthBuffer;
    //Meters along the view axis to the solid thing there, 1e9 for sky
    const solidAt = function(uv){
      const d = depth.sample(uv).r.toVar();
      return (reversed ? d.greaterThan(0.0) : d.lessThan(1.0)).select(perspectiveDepthToViewZ(d, cameraNear, cameraFar).negate(), 1e9);
    };
    const material = new THREE.MeshBasicNodeMaterial({transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false,
      //As light adds on film: never past white
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor});
    //What of each piece no land hides, four to a varying. Looked up at the corners, where there are but four to do.
    const clear = Array.from({length: PIECES / 4}, (_, i) => varyingProperty('vec4', 'glareClear' + i));
    const inSight = function(place){
      const seen = cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(place.add(glow.boltFrom), 1.0))).toVar();
      //Past the edge of the picture, whatever stands at the edge
      const at = seen.xy.div(seen.w.max(1e-3)).mul(vec2(0.5, -0.5)).add(0.5).clamp(0.001, 0.999);
      const d = depth.load(ivec2(at.mul(screenSize))).r.toVar(), nothing = reversed ? d.lessThanEqual(0.0) : d.greaterThanEqual(1.0);
      const solid = perspectiveDepthToViewZ(d, cameraNear, cameraFar).negate();
      return nothing.or(seen.w.lessThan(1.0)).or(solid.greaterThan(seen.w.mul(0.98))).select(1.0, 0.0);
    };
    material.vertexNode = Fn(function(){
      for(let i = 0; i < PIECES; ++i){
        const a = path.element(i), b = path.element(i + 1), sum = float(0.0).toVar();
        for(let k = 0; k < LOOKS; ++k) sum.addAssign(inSight(mix(a, b, (k + 0.5) / LOOKS)));
        clear[i >> 2]['xyzw'[i & 3]].assign(sum.div(LOOKS));
      }
      return vec4(positionGeometry.xy, 0.5, 1.0);
    })();
    material.fragmentNode = Fn(function(){
      const ndc = vec2(screenUV.x, screenUV.y.oneMinus()).mul(2.0).sub(1.0);
      const seen = cameraProjectionMatrixInverse.mul(vec4(ndc, 0.5, 1.0)).toVar(), ahead = seen.xyz.div(seen.w).normalize().toVar();
      const direction = cameraWorldMatrix.mul(vec4(ahead, 0.0)).xyz.normalize().toVar();
      const moved = glow.boltFrom.sub(cameraPosition).toVar(), sum = float(0.0).toVar();
      //Over land, only the air this side of it has any to give, and what the eye spreads
      const solid = solidAt(screenUV).div(ahead.z.negate().max(1e-3)).toVar(), overLand = solid.div(far).min(1.0).mul(1.0 - IN_EYE).add(IN_EYE).toVar();
      const before = path.element(0).add(moved).toVar(), a = before.div(before.length()).sub(direction).toVar();
      const piece = int(0).toVar(), inView = float(0.0).toVar();
      const add = function(){
        const next = path.element(piece.add(1)).add(moved).toVar(), away = next.length().max(1.0).toVar(), b = next.div(away).sub(direction).toVar();
        const run = b.sub(a).toVar(), long = run.length().toVar();
        If(long.greaterThan(1e-6), function(){
          //Land that hides it is in its shadow, and so is the air this side. Past the land its light is on the air.
          const beyond = smoothstep(0.9, 1.1, solid.div(away)).mul(1.0 - IN_EYE), weight = mix(beyond, overLand, inView);
          const u = run.div(long).toVar(), s = a.dot(u).toVar(), e = b.dot(u), d = a.dot(a).sub(s.mul(s)).max(0.0).add(float(SOFT_METERS).div(away).max(SOFT).pow2()).sqrt().toVar();
          sum.addAssign(e.div(d).atan().sub(s.div(d).atan()).div(d).mul(shown.element(piece)).mul(weight).mul(float(FROM).div(away).min(MOST)));
        });
        a.assign(b);
        piece.addAssign(1);
      };
      for(let i = 0; i < PIECES; ++i){ inView.assign(clear[i >> 2]['xyzw'[i & 3]]); add(); }
      const light = vec3(...COLOR).mul(sum.mul(bright).mul(BRIGHT)).mul(around.rain.div(10.0).min(2.0).mul(WETTER).add(1.0));
      //Not the sky's own curve: its toe would take away the faint light far out, and that is most of a glow
      return vec4(light.negate().exp().oneMinus(), 1.0);
    })();
    const mesh = this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    mesh.frustumCulled = false;
    //After the rain, for it is on both sides of it
    mesh.renderOrder = 4;
    mesh.visible = false;

    const middle = new THREE.Vector3(), place = new THREE.Vector3();
    this.follow = function(ways, grown){
      middle.set(0.0, 0.0, 0.0);
      for(let k = 0; k <= PIECES; ++k){
        const u = ways.length > 1 ? k / PIECES * 2.0 - 1.0 : k / PIECES, way = ways[u < 0.0 ? 1 : 0];
        const at = Math.min(Math.abs(u), grown) * (way.length - 1), i = Math.min(Math.floor(at), way.length - 2);
        place.lerpVectors(way[i], way[i + 1], at - i);
        points[k].set(-place.z, place.y, -place.x);
        middle.add(points[k]);
      }
      far.value = Math.max(middle.length() / (PIECES + 1), 1.0);
    };
    //Drawn once with no light in it when a storm is about, so that the first strike does not wait for it to compile
    let ready = false;
    this.tick = function(brightness, stormy){
      bright.value = brightness;
      mesh.visible = brightness > 0.002 || (stormy && !ready && !!mesh.parent);
      ready = ready || mesh.visible;
      if(mesh.visible) renderer.compute(look);
    };
  }
}
