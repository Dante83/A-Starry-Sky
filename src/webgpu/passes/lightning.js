//Lightning. Strikes come from the heaviest cells of the rain map, in real seconds however fast the sky
//runs, as often as skyWeather.storm says. Each lights its cloud from inside, the rain and the air round
//it, and the land; some come down as a bolt. skyWeather.flashes says how bright, and 0 turns it off.
//
//Safe by default: soft edged flashes, and never more than three in any second, which is the limit of the
//web's guidelines (WCAG 2.3.1). Whoever calls strike() by hand is held to it too.
//
//  lightning.strike({x, z, bolt})    one now, at x north and z west in meters. All optional
//
//Every strike sends 'starry-sky-lightning' from the document, detail {position, distance, strength, bolt,
//thunderAfter}: world frame, meters, 0 .. 1, seconds. For thunder.
import * as THREE from 'three/webgpu';
import {Fn, attribute, cameraProjectionMatrix, cameraViewMatrix, cross, mix, screenSize, smoothstep, varyingProperty, vec2, vec3, vec4} from 'three/tsl';
import {lightningGlow} from '../nodes/lightning-glow.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';

//Strikes a minute in a full storm, and the storm it takes to start
const MOST_A_MINUTE = 11.0, STORM_STARTS = 0.25;
const BOLTS = 0.4;
const FURTHEST = 18000.0, NEAREST = 900.0, SOUND = 343.0;
//A second blink or a third follow the first, this many seconds on. With QUIET between strikes that is three
//flashes a second at the very most.
const AGAIN = [0.36, 0.5], QUIET = 1.1, RISE = 0.035, FALL = 0.13;
const SURVEY_SECONDS = 3.0, HEAVY = 0.5;
//How bright, in the sky's own units: inside the cloud, on the rain and air round us, and on the land
const IN_CLOUD = 5.0, ON_AIR = 0.22, ON_LAND = 0.9, IN_BOLT = 14.0;
const COLOR = new THREE.Color(0.72, 0.8, 1.0);
const SEGMENTS = 700, BOLT_WIDTH = 5.0, HALO = 18.0, THINNEST = 0.9;
//So bright that it carries through rain that would hide anything else
const CARRIES = 0.3;

export class LightningRenderer {
  constructor(skyDirector){
    const {precipitation} = skyDirector.renderers.cloudRenderer, settings = precipitation.weather.settings, W = precipitation.W;
    const around = rainAround(skyDirector), glow = lightningGlow(skyDirector);

    //Two ends of each piece, world axes from the camera, w how thick
    const from = new THREE.InstancedBufferAttribute(new Float32Array(SEGMENTS * 4), 4), to = new THREE.InstancedBufferAttribute(new Float32Array(SEGMENTS * 4), 4);
    const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
    geometry.setAttribute('pieceStart', from);
    geometry.setAttribute('pieceEnd', to);
    geometry.instanceCount = 0;
    const material = new THREE.MeshBasicNodeMaterial({transparent: true, premultipliedAlpha: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false});
    const vAcross = varyingProperty('vec3', 'boltAcross'), vAir = varyingProperty('float', 'boltAir'), vAlong = varyingProperty('vec2', 'boltAlong');
    material.vertexNode = Fn(function(){
      const a = attribute('pieceStart', 'vec4'), b = attribute('pieceEnd', 'vec4');
      const end = mix(a, b, attribute('position', 'vec3').y.mul(0.5).add(0.5)).toVar();
      const q = end.xyz.toVar(), distance = q.length().toVar(), along = b.xyz.sub(a.xyz).normalize();
      const side = cross(along, q.div(distance)).normalize();
      const pixel = distance.mul(2.0).div(cameraProjectionMatrix.element(1).y.mul(screenSize.y));
      const core = end.w.mul(BOLT_WIDTH * 0.5).toVar(), shown = core.max(pixel.mul(THINNEST)).toVar(), wide = shown.mul(HALO).toVar();
      const x = attribute('position', 'vec3').x, y = attribute('position', 'vec3').y, long = b.xyz.sub(a.xyz).length();
      //Round ended, and the brightest wins where pieces meet, so that joints do not show
      vAlong.assign(vec2(y.mul(0.5).add(0.5).mul(long).add(y.mul(wide)), long).div(shown));
      q.addAssign(along.mul(y.mul(wide)));
      vAcross.assign(vec3(x.mul(HALO), core.div(shown).sqrt(), end.w));
      vAir.assign(around.throughRain(distance.mul(glow.boltScale).mul(CARRIES)));
      return cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(q.add(side.mul(x.mul(wide))).add(glow.boltFrom), 1.0)));
    })();
    material.fragmentNode = Fn(function(){
      const past = vAlong.x.negate().max(vAlong.x.sub(vAlong.y)).max(0.0), x = vec2(vAcross.x, past).length().min(HALO).toVar(), core = smoothstep(0.5, 1.3, x).oneMinus(), halo = x.mul(x).mul(0.35).add(1.0).reciprocal().sub(1.0 / (1.0 + 0.35 * HALO * HALO)).mul(0.06);
      const light = vec3(COLOR.r, COLOR.g, COLOR.b).mul(core.mul(vAcross.y).add(halo)).mul(vAcross.z.min(1.0)).mul(glow.bolt).mul(vAir).mul(IN_BOLT);
      return vec4(skyToneMap(light), 1.0);
    })();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    mesh.visible = false;
    const lamp = this.lamp = new THREE.DirectionalLight(COLOR, 0.0);

    //A jagged way down from the cloud, that branches as it goes. Positions are from the camera, and all of
    //it is brought nearer, if need be, to stay inside what the camera can see.
    const forge = function(x, top, z, bottom, scale){
      let n = 0;
      const put = function(a, b, wa, wb){
        if(n >= SEGMENTS) return;
        from.setXYZW(n, a.x * scale, a.y * scale, a.z * scale, wa);
        to.setXYZW(n++, b.x * scale, b.y * scale, b.z * scale, wb);
      };
      const run = function(start, end, thick, depth){
        const long = start.distanceTo(end), steps = Math.max(5, Math.min(110, Math.round(long / 22.0)));
        const wander = new THREE.Vector3(), swing = new THREE.Vector3(), here = start.clone(), next = new THREE.Vector3();
        for(let i = 1; i <= steps; ++i){
          const f = i / steps;
          //Slow bends with sharp kinks on them, both gone by the end
          swing.x += (Math.random() - 0.5) * 30.0; swing.z += (Math.random() - 0.5) * 30.0;
          swing.multiplyScalar(0.9);
          wander.add(swing);
          next.lerpVectors(start, end, f).addScaledVector(wander, (1.0 - f) * 0.7);
          next.x += (Math.random() - 0.5) * 16.0; next.y += (Math.random() - 0.5) * 12.0; next.z += (Math.random() - 0.5) * 16.0;
          const fade = depth ? 1.0 - f : 1.0;
          put(here, next, thick * (depth ? 1.0 - (i - 1) / steps : 1.0), thick * fade);
          if(depth < 2 && i < steps * 0.85 && Math.random() < (depth ? 0.07 : 0.11)){
            const reach = long * (0.12 + 0.3 * Math.random()) * (1.0 - f * 0.5), turn = Math.random() * 6.283;
            run(next.clone(), new THREE.Vector3(next.x + Math.cos(turn) * reach * 0.7, Math.max(next.y - reach * (0.4 + 0.5 * Math.random()), bottom), next.z + Math.sin(turn) * reach * 0.7), thick * 0.35, depth + 1);
          }
          here.copy(next);
        }
      };
      run(new THREE.Vector3(x, top, z), new THREE.Vector3(x + (Math.random() - 0.5) * 700.0, bottom, z + (Math.random() - 0.5) * 700.0), 1.0, 0);
      geometry.instanceCount = n;
      from.needsUpdate = to.needsUpdate = true;
    };

    let cells = null, asking = false, asked = -1e9, seconds = 0.0, last = 0.0, next = 0.0, now = null, lastStrike = -1e9, wanted = null, inScene = false;
    const survey = async function(){
      if(asking) return;
      asking = true;
      try{ cells = await precipitation.survey(); }
      finally{ asking = false; asked = seconds; }
    };
    //One of the heavier cells within reach, the heaviest most often
    const pickCell = function(){
      if(!cells) return null;
      const {size, extent, data} = cells, weights = [];
      let sum = 0.0;
      for(let i = 0; i < size * size; ++i){
        const x = ((i % size + 0.5) / size - 0.5) * extent, z = ((Math.floor(i / size) + 0.5) / size - 0.5) * extent, far = Math.hypot(x, z);
        //Near ones are what is seen
        const w = far > NEAREST && far < FURTHEST && data[i * 4] > HEAVY ? data[i * 4] ** 2 / (1.0 + (far / 6000.0) ** 2) : 0.0;
        if(w > 0.0){ sum += w; weights.push([sum, x, z, data[i * 4 + 2]]); }
      }
      const at = Math.random() * sum, cell = weights.find(c => c[0] >= at);
      const off = () => (Math.random() - 0.5) * extent / size;
      return cell ? {x: cell[1] + off(), z: cell[2] + off(), base: cell[3]} : null;
    };

    this.strike = function(how = {}){ wanted = how; };
    const start = function(how){
      const cell = how.x === undefined ? pickCell() : {x: how.x, z: how.z || 0.0, base: W.lowBase.value};
      if(!cell) return false;
      const eye = skyDirector.globalCameraPosition, bolt = how.bolt ?? Math.random() < BOLTS, far = Math.hypot(cell.x, cell.z);
      const strength = 0.55 + 0.45 * Math.random(), blinks = [[0.0, 1.0]];
      let when = 0.0;
      for(let i = 0; i < 2 && Math.random() < 0.55; ++i){
        when += AGAIN[0] + (AGAIN[1] - AGAIN[0]) * Math.random();
        blinks.push([when, 0.35 + 0.5 * Math.random()]);
      }
      now = {began: seconds, blinks, ends: when + 0.9, strength, far, bolt};
      lastStrike = seconds + when;
      const inside = cell.base + 500.0 + 1500.0 * Math.random();
      glow.at.value.set(cell.x, inside, cell.z);
      //Sky frame to the world's
      const x = -cell.z, z = -cell.x;
      if(bolt){
        const camera = skyDirector.camera, reach = (camera && camera.far || 10000.0) * 0.6, scale = Math.min(1.0, reach / Math.hypot(far, cell.base));
        forge(x, cell.base + 150.0, z, -eye.y - 5.0, scale);
        glow.boltScale.value = 1.0 / scale;
        glow.boltFrom.value.copy(eye);
      }
      lamp.target.position.copy(eye);
      lamp.position.set(x, inside, z).normalize().multiplyScalar(1000.0).add(eye);
      document.dispatchEvent(new CustomEvent('starry-sky-lightning', {detail: {position: new THREE.Vector3(x + eye.x, bolt ? 0.0 : inside, z + eye.z),
        distance: Math.hypot(far, bolt ? 0.0 : inside), strength, bolt, thunderAfter: Math.hypot(far, bolt ? 0.0 : inside) / SOUND}}));
      return true;
    };

    this.tick = function(t){
      seconds += Math.min(Math.max(t - last, 0.0) * 0.001, 0.25);
      last = t;
      if(!inScene && skyDirector.assetManager.hasLoadedImages){
        inScene = true;
        skyDirector.scene.add(mesh, lamp, lamp.target);
      }
      const flashes = Math.min(Math.max(settings.flashes, 0.0), 1.0), storm = Math.min(Math.max((settings.storm - STORM_STARTS) / (1.0 - STORM_STARTS), 0.0), 1.0);
      const stormy = flashes > 0.0 && storm > 0.0 && precipitation.wet;
      if((stormy || (wanted && !cells)) && seconds - asked > SURVEY_SECONDS) survey();
      if(!stormy) next = 0.0;
      else if(next === 0.0) next = seconds + 2.0 + 60.0 / (MOST_A_MINUTE * storm) * Math.random();
      if(flashes > 0.0 && seconds - lastStrike > QUIET && (wanted || (stormy && seconds > next))){
        //One asked for by hand waits until the map has been read
        if(start(wanted || {}) || cells) wanted = null;
        //Never evenly spaced
        next = seconds - Math.log(1.0 - 0.98 * Math.random()) * 60.0 / (MOST_A_MINUTE * Math.max(storm, 0.05));
      }
      let light = 0.0;
      if(now){
        const age = seconds - now.began;
        for(const [when, how] of now.blinks){
          const since = age - when;
          if(since > 0.0) light += how * Math.min(since / RISE, 1.0) * Math.exp(-Math.max(since - RISE, 0.0) / FALL);
        }
        if(age > now.ends) now = null;
      }
      const bright = now ? light * now.strength * flashes * 2.0 : 0.0, near = now ? 1.0 / (1.0 + (now.far / 4500.0) ** 2) : 0.0;
      glow.cloud.value.setFromColor(COLOR).multiplyScalar(IN_CLOUD * bright);
      glow.bolt.value = now && now.bolt ? bright : 0.0;
      around.flash.value.setFromColor(COLOR).multiplyScalar(ON_AIR * bright * near);
      lamp.intensity = ON_LAND * bright * near;
      mesh.visible = glow.bolt.value > 0.002;
    };
  }
}
