//Lightning. Strikes come from the heaviest cells of the rain map, in real seconds however fast the sky
//runs, as often as skyWeather.storm says. Each lights its cloud from inside, the rain and the air round
//it, and the land. Some come down as a bolt and some run from cloud to cloud, and both can be seen to grow
//before they flash. skyWeather.brewing, a storm on its way, brings far ones between clouds before any rain.
//skyWeather.flashes says how bright, and 0 turns it off.
//
//Safe by default: soft edged flashes, and never more than three in any second, which is the limit of the
//web's guidelines (WCAG 2.3.1). Whoever calls strike() by hand is held to it too.
//
//  lightning.strike({x, z, kind})    one now, at x north and z west in meters. All optional. kind is 'ground',
//                                    'cloud' or 'inside'; bolt: true or false still means the first or the last
//
//Every strike sends 'starry-sky-lightning' from the document, detail {position, distance, strength, bolt,
//kind, thunderAfter}: world frame, meters, 0 .. 1, seconds. For thunder.
import * as THREE from 'three/webgpu';
import {Fn, attribute, cameraProjectionMatrix, cameraViewMatrix, cross, mix, screenSize, smoothstep, step, varyingProperty, vec2, vec3, vec4, viewportSharedTexture} from 'three/tsl';
import {PATH, lightningGlow} from '../nodes/lightning-glow.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';

//Strikes a minute in a full storm and for one on its way, and the storm it takes to start
const MOST_A_MINUTE = 18.0, BREWING_A_MINUTE = 8.0, STORM_STARTS = 0.04;
//Shares that reach the ground and that run between clouds, near and far. The rest stay inside.
const NEAR_KINDS = [0.55, 0.2], FAR_KINDS = [0.2, 0.55], FAR = 13000.0;
//Seconds each takes to grow. Slower than nature's, or nobody would see it.
const GROWS = {ground: 0.2, cloud: 0.24, inside: 0.0}, LEADER = {ground: 0.3, cloud: 0.6}, BOLT_FALL = 0.2;
//Meters between clouds, and how much likelier one is where someone is looking
const CROSSES = [2500.0, 11000.0], SEEN = 4.0;
const FURTHEST = 30000.0, BREWS_FROM = 7000.0, NEAREST = 900.0, SOUND = 343.0;
//A second blink or a third follow the first, this many seconds on. With QUIET between strikes that is three
//flashes a second at the very most.
const AGAIN = [0.36, 0.5], QUIET = 1.1, RISE = 0.035, FALL = 0.13;
const SURVEY_SECONDS = 3.0, HEAVY = 0.5;
//How bright, in the sky's own units: inside the cloud, on the rain and air round us, and on the land
const IN_CLOUD = 5.0, ON_AIR = 0.3, IN_AIR = 2.5, ON_LAND = 0.9, IN_BOLT = 14.0;
const COLOR = new THREE.Color(0.72, 0.8, 1.0);
const SEGMENTS = 700, BOLT_WIDTH = 5.0, HALO = 30.0, THINNEST = 0.9;
//So bright that it carries through rain that would hide anything else
const CARRIES = 0.3;

export class LightningRenderer {
  constructor(skyDirector){
    const {precipitation} = skyDirector.renderers.cloudRenderer, settings = precipitation.weather.settings, W = precipitation.W;
    const data = skyDirector.assetManager.data, around = rainAround(skyDirector), glow = lightningGlow(skyDirector);

    //Two ends of each piece, world axes from the camera, w how thick
    const from = new THREE.InstancedBufferAttribute(new Float32Array(SEGMENTS * 4), 4), to = new THREE.InstancedBufferAttribute(new Float32Array(SEGMENTS * 4), 4);
    const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
    geometry.setAttribute('pieceStart', from);
    geometry.setAttribute('pieceEnd', to);
    const born = new THREE.InstancedBufferAttribute(new Float32Array(SEGMENTS), 1);
    geometry.setAttribute('pieceBorn', born);
    geometry.instanceCount = 0;
    const material = new THREE.MeshBasicNodeMaterial({transparent: true, premultipliedAlpha: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false});
    const vAcross = varyingProperty('vec3', 'boltAcross'), vAir = varyingProperty('float', 'boltAir'), vAlong = varyingProperty('vec2', 'boltAlong'), vLit = varyingProperty('float', 'boltLit');
    material.vertexNode = Fn(function(){
      const a = attribute('pieceStart', 'vec4'), b = attribute('pieceEnd', 'vec4');
      const end = mix(a, b, attribute('position', 'vec3').y.mul(0.5).add(0.5)).toVar();
      const q = end.xyz.toVar(), distance = q.length().toVar(), along = b.xyz.sub(a.xyz).normalize();
      const side = cross(along, q.div(distance)).normalize();
      const pixel = distance.mul(2.0).div(cameraProjectionMatrix.element(1).y.mul(screenSize.y));
      //Not there until it has grown this far; then dim but for its tip, until the whole of it flashes
      const age = glow.grown.sub(attribute('pieceBorn', 'float')).toVar(), there = step(0.0, age);
      vLit.assign(glow.bolt.add(glow.leader.mul(age.mul(-14.0).exp().mul(3.0).add(1.0))).mul(there));
      const core = end.w.mul(BOLT_WIDTH * 0.5).toVar(), shown = core.max(pixel.mul(THINNEST)).toVar(), wide = shown.mul(HALO).mul(there).toVar();
      const x = attribute('position', 'vec3').x, y = attribute('position', 'vec3').y, long = b.xyz.sub(a.xyz).length();
      //Round ended, and the brightest wins where pieces meet, so that joints do not show
      vAlong.assign(vec2(y.mul(0.5).add(0.5).mul(long).add(y.mul(wide)), long).div(shown));
      q.addAssign(along.mul(y.mul(wide)));
      vAcross.assign(vec3(x.mul(HALO), core.div(shown).sqrt(), end.w));
      vAir.assign(around.throughRain(distance.mul(glow.boltScale).mul(CARRIES)));
      return cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(q.add(side.mul(x.mul(wide))).add(glow.boltFrom), 1.0)));
    })();
    material.fragmentNode = Fn(function(){
      const past = vAlong.x.negate().max(vAlong.x.sub(vAlong.y)).max(0.0), x = vec2(vAcross.x, past).length().min(HALO).toVar(), core = smoothstep(0.5, 1.3, x).oneMinus(), halo = x.mul(x).mul(0.35).add(1.0).reciprocal().sub(1.0 / (1.0 + 0.35 * HALO * HALO)).mul(0.16);
      const light = vec3(COLOR.r, COLOR.g, COLOR.b).mul(core.mul(vAcross.y).add(halo)).mul(vAcross.z.min(1.0)).mul(vLit).mul(vAir).mul(IN_BOLT);
      //Added to what is behind it. Pieces overlap, so each adds to the picture before any of them, and the most wins.
      const behind = viewportSharedTexture().rgb;
      return vec4(behind.add(skyToneMap(light).mul(behind.oneMinus())), 1.0);
    })();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    mesh.visible = false;
    const lamp = this.lamp = new THREE.DirectionalLight(COLOR, 0.0);

    //A jagged way from one place to another, that branches as it goes: downwards to the ground, or all ways
    //between clouds. Positions are from the camera, and all of it is brought nearer, if need be, to stay
    //inside what the camera can see.
    const forge = function(from3, to3, down, scale){
      let n = 0;
      const later = [], whole = from3.distanceTo(to3), bottom = to3.y;
      const put = function(a, b, wa, wb, when){
        if(n >= SEGMENTS) return;
        born.setX(n, when);
        from.setXYZW(n, a.x * scale, a.y * scale, a.z * scale, wa);
        to.setXYZW(n++, b.x * scale, b.y * scale, b.z * scale, wb);
      };
      const run = function(start, end, thick, depth, since){
        const long = start.distanceTo(end), steps = Math.max(5, Math.min(110, Math.round(long / 22.0))), rough = Math.max(1.0, long / steps / 26.0), pace = long / whole * (depth ? 0.8 : 1.0);
        const wander = new THREE.Vector3(), swing = new THREE.Vector3(), here = start.clone(), next = new THREE.Vector3();
        for(let i = 1; i <= steps; ++i){
          const f = i / steps;
          //Slow bends with sharp kinks on them, both gone by the end
          swing.x += (Math.random() - 0.5) * 30.0 * rough; swing.z += (Math.random() - 0.5) * 30.0 * rough;
          if(!down) swing.y += (Math.random() - 0.5) * 24.0 * rough;
          swing.multiplyScalar(0.9);
          wander.add(swing);
          next.lerpVectors(start, end, f).addScaledVector(wander, (1.0 - f) * 0.7);
          next.x += (Math.random() - 0.5) * 16.0 * rough; next.y += (Math.random() - 0.5) * 12.0 * rough; next.z += (Math.random() - 0.5) * 16.0 * rough;
          const fade = depth ? 1.0 - f : 1.0;
          put(here, next, thick * (depth ? 1.0 - (i - 1) / steps : 1.0), thick * fade, since + pace * (i - 1) / steps);
          if(depth < 2 && i < steps * 0.85 && Math.random() < (depth ? 0.07 : 0.11)){
            const reach = long * (0.12 + 0.3 * Math.random()) * (1.0 - f * 0.5), turn = Math.random() * 6.283;
            const y = down ? Math.max(next.y - reach * (0.4 + 0.5 * Math.random()), bottom) : next.y + reach * (Math.random() - 0.6) * 0.6;
            later.push([next.clone(), new THREE.Vector3(next.x + Math.cos(turn) * reach * 0.7, y, next.z + Math.sin(turn) * reach * 0.7), thick * 0.35, depth + 1, since + pace * f]);
          }
          //The glow follows the bends of the main one. Sky frame.
          if(!depth) for(let k = Math.floor((i - 1) / steps * PATH) + 1; k <= i / steps * PATH; ++k) glow.path[k].set(-next.z, next.y, -next.x);
          here.copy(next);
        }
      };
      glow.path[0].set(-from3.z, from3.y, -from3.x);
      //The whole of it first, and then as many branches as there is room for
      run(from3, to3, 1.0, 0, 0.0);
      while(later.length && n < SEGMENTS) run(...later.shift());
      geometry.instanceCount = n;
      from.needsUpdate = to.needsUpdate = born.needsUpdate = true;
    };

    let cells = null, asking = false, asked = -1e9, seconds = 0.0, last = 0.0, next = 0.0, now = null, lastStrike = -1e9, wanted = null, inScene = false;
    const survey = async function(){
      if(asking) return;
      asking = true;
      try{ cells = await precipitation.survey(); }
      finally{ asking = false; asked = seconds; }
    };
    //One of the heavier cells within reach, the heaviest most often, and those in sight. brewing: only far
    //ones, on the side the weather comes from. near: only those within a leap of that place.
    const looking = new THREE.Vector3(), middle = new THREE.Vector3();
    const pickCell = function(brewing, near){
      if(!cells) return null;
      const {size, extent, data: rain} = cells, weights = [];
      let sum = 0.0;
      const ahead = data.skyCloud.ahead, towards = ahead && ahead.towards;
      if(skyDirector.camera) skyDirector.camera.getWorldDirection(looking);
      const flat = Math.max(Math.hypot(looking.x, looking.z), 1e-3);
      for(let i = 0; i < size * size; ++i){
        const x = ((i % size + 0.5) / size - 0.5) * extent, z = ((Math.floor(i / size) + 0.5) / size - 0.5) * extent, far = Math.hypot(x, z);
        //Near ones are what is seen
        let w = far > NEAREST && far < FURTHEST && rain[i * 4] > HEAVY ? Math.min(rain[i * 4], 12.0) ** 2 / (1.0 + (far / 9000.0) ** 2) : 0.0;
        //The sky's x is the world's -z, and its z the world's -x
        if(!near && (-looking.z * x - looking.x * z) / (flat * far) > 0.6) w *= SEEN;
        if(brewing && (far < BREWS_FROM || (towards && towards.x * x + towards.y * z < 0.0))) w = 0.0;
        if(near){ const leap = Math.hypot(x - near.x, z - near.z); if(leap < CROSSES[0] || leap > CROSSES[1]) w = 0.0;
          //Across the view rather than along it
          else w *= Math.max(0.8 - Math.abs((x - near.x) * near.x + (z - near.z) * near.z) / (leap * Math.max(Math.hypot(near.x, near.z), 1.0)), 0.0); }
        if(w > 0.0){ sum += w; weights.push([sum, x, z, rain[i * 4 + 2]]); }
      }
      const at = Math.random() * sum, cell = weights.find(c => c[0] >= at);
      const off = () => (Math.random() - 0.5) * extent / size;
      return cell ? {x: cell[1] + off(), z: cell[2] + off(), base: cell[3]} : null;
    };

    this.strike = function(how = {}){ wanted = how; };
    const start = function(how, brewing){
      const cell = how.x === undefined ? pickCell(brewing) : {x: how.x, z: how.z || 0.0, base: W.lowBase.value};
      if(!cell) return false;
      const eye = skyDirector.globalCameraPosition, far = Math.hypot(cell.x, cell.z), luck = Math.random();
      const shares = brewing ? [0.0, 0.7] : far > FAR ? FAR_KINDS : NEAR_KINDS;
      const kind = how.kind || (how.bolt === true ? 'ground' : how.bolt === false ? 'inside' : luck < shares[0] ? 'ground' : luck < shares[0] + shares[1] ? 'cloud' : 'inside');
      const bolt = kind === 'ground', grows = GROWS[kind];
      const strength = 0.55 + 0.45 * Math.random(), blinks = [[grows, 1.0]];
      let when = grows;
      for(let i = 0; i < 2 && Math.random() < 0.55; ++i){
        when += AGAIN[0] + (AGAIN[1] - AGAIN[0]) * Math.random();
        blinks.push([when, 0.35 + 0.5 * Math.random()]);
      }
      now = {began: seconds, blinks, ends: when + 1.2, strength, far, kind, grows, at: null};
      lastStrike = seconds + when;
      const inside = cell.base + 500.0 + 1500.0 * Math.random();
      glow.at.value.set(cell.x, inside, cell.z);
      glow.tip.value.copy(glow.at.value).y += 1.0;
      glow.grown.value = 0.0;
      //Sky frame to the world's
      const x = -cell.z, z = -cell.x;
      if(kind !== 'inside'){
        const camera = skyDirector.camera, reach = (camera && camera.far || 10000.0) * 0.6, scale = Math.min(1.0, reach / Math.hypot(far, cell.base));
        if(bolt){
          const foot = new THREE.Vector3(x + (Math.random() - 0.5) * 700.0, -eye.y - 5.0, z + (Math.random() - 0.5) * 700.0);
          forge(new THREE.Vector3(x, cell.base + 150.0, z), foot, true, scale);
          now.at = [glow.at.value.clone().setY(cell.base + 150.0), new THREE.Vector3(-foot.z, foot.y, -foot.x)];
        }
        else{
          //To another heavy cell, or just across the sky when there is none
          const turn = Math.atan2(cell.z, cell.x) + (Math.random() < 0.5 ? 1.57 : -1.57) + Math.random() - 0.5, long = CROSSES[0] + 3500.0 * Math.random();
          const other = pickCell(false, cell) || {x: cell.x + Math.cos(turn) * long, z: cell.z + Math.sin(turn) * long};
          const from3 = new THREE.Vector3(x, cell.base + 200.0 + 900.0 * Math.random(), z), to3 = new THREE.Vector3(-other.z, cell.base + 200.0 + 1600.0 * Math.random(), -other.x);
          forge(from3, to3, false, scale);
          //The clouds are lit by all of it, as far as it has grown
          now.at = [glow.at.value.setY(from3.y).clone(), new THREE.Vector3(other.x, to3.y, other.z)];
        }
        glow.boltScale.value = 1.0 / scale;
        glow.boltFrom.value.copy(eye);
      }
      lamp.target.position.copy(eye);
      lamp.position.set(x, inside, z).normalize().multiplyScalar(1000.0).add(eye);
      document.dispatchEvent(new CustomEvent('starry-sky-lightning', {detail: {position: new THREE.Vector3(x + eye.x, bolt ? 0.0 : inside, z + eye.z),
        distance: Math.hypot(far, bolt ? 0.0 : inside), strength, bolt, kind, thunderAfter: Math.hypot(far, bolt ? 0.0 : inside) / SOUND}}));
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
      const brewing = Math.min(Math.max(settings.brewing || 0.0, 0.0), 1.0);
      //Even a weak storm has some
      const here = MOST_A_MINUTE * Math.sqrt(storm), coming = BREWING_A_MINUTE * Math.sqrt(brewing), rate = Math.max(here + coming * (1.0 - storm), 0.5);
      const stormy = flashes > 0.0 && (storm > 0.0 || brewing > 0.03) && precipitation.wet;
      if((stormy || (wanted && !cells)) && seconds - asked > SURVEY_SECONDS) survey();
      if(!stormy) next = 0.0;
      else if(next === 0.0) next = seconds + 2.0 + 60.0 / rate * Math.random();
      if(flashes > 0.0 && seconds - lastStrike > QUIET && (wanted || (stormy && seconds > next))){
        //One asked for by hand waits until the map has been read
        if(start(wanted || {}, !wanted && Math.random() * rate > here) || cells) wanted = null;
        //Never evenly spaced
        next = seconds - Math.log(1.0 - 0.98 * Math.random()) * 60.0 / rate;
      }
      let light = 0.0, bolt = 0.0, leader = 0.0;
      if(now){
        const age = seconds - now.began;
        for(const [when, how] of now.blinks){
          const since = age - when;
          if(since <= 0.0) continue;
          light += how * Math.min(since / RISE, 1.0) * Math.exp(-Math.max(since - RISE, 0.0) / FALL);
          bolt += how * Math.min(since / RISE, 1.0) * Math.exp(-Math.max(since - RISE, 0.0) / BOLT_FALL);
        }
        if(now.grows > 0.0){
          //Growing it is faint, and it holds until the flash is at its height: a dip between would count as one more
          leader = LEADER[now.kind] * Math.min(age / 0.05, 1.0) * Math.exp(-Math.max(age - now.grows - RISE, 0.0) / 0.06);
          light = Math.max(light, leader);
          glow.grown.value = age < now.grows ? age / now.grows : 9.0;
          if(now.at) glow.tip.value.lerpVectors(now.at[0], now.at[1], Math.min(age / now.grows, 1.0));
          //From the middle of it, so that the land is lit from where it is
          middle.addVectors(glow.at.value, glow.tip.value);
          lamp.position.set(-middle.z, Math.max(middle.y, 0.05 * middle.length()), -middle.x).normalize().multiplyScalar(1000.0).add(lamp.target.position);
        }
        if(age > now.ends) now = null;
      }
      const bright = now ? light * now.strength * flashes * 2.0 : 0.0, near = now ? 1.0 / (1.0 + (now.far / 7000.0) ** 2) : 0.0;
      glow.cloud.value.setFromColor(COLOR).multiplyScalar(IN_CLOUD * bright);
      const drawn = now && now.kind !== 'inside' ? now.strength * flashes * 2.0 : 0.0;
      glow.bolt.value = bolt * drawn;
      glow.leader.value = leader * drawn;
      glow.air.value.setFromColor(COLOR).multiplyScalar(IN_AIR * Math.max(bolt, leader) * drawn);
      around.flash.value.setFromColor(COLOR).multiplyScalar(ON_AIR * bright * near);
      lamp.intensity = ON_LAND * bright * near;
      mesh.visible = glow.bolt.value + glow.leader.value > 0.002;
    };
  }
}
