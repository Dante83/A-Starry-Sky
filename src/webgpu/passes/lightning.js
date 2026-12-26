//Lightning. Strikes come from the heaviest cells of the rain map, in real seconds however fast the sky
//runs, as often as skyWeather.storm says. Each lights its cloud from inside, the rain and the air round
//it, and the land. Some come down as a bolt and some run from cloud to cloud, and both can be seen to grow
//before they flash. skyWeather.brewing, a storm on its way, brings far ones between clouds before any rain.
//skyWeather.sheet is how much of it keeps inside the clouds. skyWeather.flashes says how bright, and 0 turns
//it off.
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
import {Fn, If, Loop, attribute, cameraProjectionMatrix, cameraViewMatrix, cross, float, mix, screenSize, select, smoothstep, step, texture, varyingProperty, vec2, vec3, vec4, viewportSharedTexture} from 'three/tsl';
import {growInCloud, growToGround} from '../lightning-growth.js';
import {LightningGlare} from './lightning-glare.js';
import {PATH, lightningGlow} from '../nodes/lightning-glow.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';

//Strikes a minute in a full storm and for one on its way, and the storm it takes to start
const MOST_A_MINUTE = 18.0, BREWING_A_MINUTE = 8.0, STORM_STARTS = 0.04;
//Share of the bolts to be seen that reach the ground, near and far. The rest run between clouds.
const GROUND_NEAR = 0.7, GROUND_FAR = 0.27, FAR = 13000.0;
//Seconds each takes to grow. Slower than nature's, or nobody would see it.
const GROWS = {ground: 0.2, cloud: 0.24, inside: 0.18}, LEADER = {ground: 0.3, cloud: 0.6, inside: 0.4}, BOLT_FALL = 0.2, FORKS_FALL = 0.09;
//Meters each side of one between clouds reaches
const ARM = [2200.0, 5200.0];
//How much likelier a strike is where someone is looking
const SEEN = 4.0;
//How much of their height those between clouds keep, above where they start and below it: they climb into the
//cloud, and only dip out of it. Meters up they start, at sheet 0 and more at sheet 1.
const CLIMBS = 0.85, DIPS = 0.35, STARTS = [90.0, 900.0];
//Shapes of each kind kept ready, and milliseconds a frame to grow them in
const READY = 4, GROW_FOR = 0.5;
//How much of what hides sunlight hides the bolt itself, at sheet 1. Nature's shows none of it from inside.
const HIDES = 0.2, HIDES_OVER = 2500.0;
const FURTHEST = 30000.0, BREWS_FROM = 7000.0, NEAREST = 900.0, SOUND = 343.0;
//A second blink or a third follow the first, this many seconds on. With QUIET between strikes that is three
//flashes a second at the very most.
const AGAIN = [0.36, 0.5], QUIET = 1.1, RISE = 0.035, FALL = 0.13;
const SURVEY_SECONDS = 3.0, HEAVY = 0.5;
//How bright, in the sky's own units: inside the cloud, on the rain and air round us, and on the land
const IN_CLOUD = 5.0, ON_AIR = 0.3, IN_AIR = 2.5, ON_LAND = 0.9, IN_BOLT = 9.0;
//A bolt in plain sight lights the land this much more than one inside its cloud
const CLEAR = 2.0;
//Close by it is brighter than day: so much more, at so many meters half of it, on the land, on the rain and air
//round us and on the clouds; and the light that comes back from all of that into the shadows
const CLOSE = {meters: 420.0, land: 16.0, air: 0.9, cloud: 1.0}, FILL = 0.1;
//The share of strikes that come down right here, when it pours here, and how many meters off. Few, or nobody jumps.
const RIGHT_HERE = 0.08, HERE = [150.0, 1400.0];
//Its shadows: meters to each side of us, and texels across. Drawn once for each strike.
const SHADOW_REACH = 110.0, SHADOW_SIZE = 2048;
const COLOR = new THREE.Color(0.72, 0.8, 1.0);
const SEGMENTS = 2000, BOLT_WIDTH = 5.0, HALO = 14.0, HALO_PIXELS = 16.0, THINNEST = 0.8, THICKEST = 2.6, GLARE = [1.6, 0.05];
//So bright that it carries through rain that would hide anything else
const CARRIES = 0.3;

export class LightningRenderer {
  constructor(skyDirector){
    const {precipitation} = skyDirector.renderers.cloudRenderer, settings = precipitation.weather.settings, W = precipitation.W;
    const data = skyDirector.assetManager.data, D = skyDirector.renderers.cloudRenderer.cloudDensity, around = rainAround(skyDirector), glow = lightningGlow(skyDirector);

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
    const vAcross = varyingProperty('vec3', 'boltAcross'), vAir = varyingProperty('float', 'boltAir'), vAlong = varyingProperty('vec3', 'boltAlong'), vLit = varyingProperty('float', 'boltLit');
    //How much gets through the cloud in front of a place on it, world axes from the camera
    const throughCloud = function(place){
      const far = place.length().max(1.0).toVar(), way = vec3(place.z.negate(), place.y, place.x.negate()).div(far).toVar(), hidden = float(0.0).toVar();
      If(way.y.greaterThan(0.0), function(){
        const over = far.min(HIDES_OVER).toVar(), before = far.sub(over).toVar();
        Loop({start: 0, end: 3, name: 'before'}, ({before: i}) => { const t = before.mul(float(i).add(0.5).div(3.0)).toVar(); hidden.addAssign(D.densityCheap(way.mul(t), t).mul(before.div(3.0))); });
        //Closer together towards the bolt
        Loop({start: 0, end: 7, name: 'close'}, function({close: i}){
          const a = float(i).div(7.0), b = float(i).add(1.0).div(7.0), t = far.sub(over.mul(a.add(b).mul(0.5).pow2())).toVar();
          hidden.addAssign(D.densityCheap(way.mul(t), t).mul(over.mul(b.mul(b).sub(a.mul(a)))));
        });
      });
      return hidden.mul(-HIDES).mul(glow.sheet).exp();
    };
    const glare = this.glare = new LightningGlare(skyDirector, throughCloud);
    material.vertexNode = Fn(function(){
      const a = attribute('pieceStart', 'vec4'), b = attribute('pieceEnd', 'vec4');
      const end = mix(a, b, attribute('position', 'vec3').y.mul(0.5).add(0.5)).toVar();
      const q = end.xyz.toVar(), distance = q.length().toVar(), along = b.xyz.sub(a.xyz).normalize();
      const side = cross(along, q.div(distance)).normalize();
      const pixel = distance.mul(2.0).div(cameraProjectionMatrix.element(1).y.mul(screenSize.y));
      //Not there until it has grown this far; then dim but for its tip, until the whole of it flashes
      const age = glow.grown.sub(attribute('pieceBorn', 'float')).toVar(), there = step(0.0, age);
      //Forks flash with the first stroke only, and go out before the channel does
      vLit.assign(select(end.w.greaterThan(0.99), glow.bolt, glow.forks).add(glow.leader.mul(age.mul(-14.0).exp().mul(3.0).add(1.0))).mul(there));
      const core = end.w.mul(pixel.mul(THICKEST).min(BOLT_WIDTH * 0.5)).toVar(), shown = core.max(pixel.mul(THINNEST)).toVar(), wide = shown.mul(HALO).min(shown.mul(1.5).add(pixel.mul(HALO_PIXELS))).mul(there).toVar(), across = wide.div(shown);
      const x = attribute('position', 'vec3').x, y = attribute('position', 'vec3').y, long = b.xyz.sub(a.xyz).length();
      //Round ended, and the brightest wins where pieces meet, so that joints do not show
      vAlong.assign(vec3(y.mul(0.5).add(0.5).mul(long).add(y.mul(wide)), long, wide).div(shown));
      q.addAssign(along.mul(y.mul(wide)));
      vAcross.assign(vec3(x.mul(across), core.div(shown), end.w));
      //What cloud stands in front of this end of it, so that it dips in and out
      const passes = float(1.0).toVar();
      If(vLit.greaterThan(0.0), function(){ passes.assign(throughCloud(end.xyz)); });
      vAir.assign(around.throughRain(distance.mul(CARRIES)).mul(passes));
      //Where it really is, however far. What is past the end of what the camera can see is drawn at the end of
      //it, whichever way depth runs, so that all land stands in front.
      const seen = cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(q.add(side.mul(x.mul(wide))).add(glow.boltFrom), 1.0))).toVar();
      seen.z.assign(select(seen.w.greaterThan(0.0), seen.z.clamp(0.0, seen.w.mul(0.9999999)), seen.z));
      return seen;
    })();
    material.fragmentNode = Fn(function(){
      const past = vAlong.x.negate().max(vAlong.x.sub(vAlong.y)).max(0.0), x = vec2(vAcross.x, past).length().min(vAlong.z).toVar(), core = x.mul(x).mul(-1.6).exp(), glare = x.div(GLARE[0]).pow2().add(1.0).reciprocal().mul(GLARE[1]).mul(smoothstep(vAlong.z.mul(0.4), vAlong.z, x).oneMinus());
      //White hot in a thin line, and what hugs it. The wide glow is lightning-glare.js's.
      const light = vec3(0.92, 0.95, 1.0).mul(core).add(vec3(0.5, 0.56, 1.0).mul(glare)).mul(vAcross.y).mul(vAcross.z).mul(vLit).mul(vAir).mul(IN_BOLT);
      //Added to what is behind it. Pieces overlap, so each adds to the picture before any of them, and the most wins.
      const behind = viewportSharedTexture().rgb;
      return vec4(behind.add(skyToneMap(light).mul(behind.oneMinus())), 1.0);
    })();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    mesh.visible = false;
    const lamp = this.lamp = new THREE.DirectionalLight(COLOR, 0.0), fill = new THREE.HemisphereLight(COLOR, new THREE.Color(0.35, 0.34, 0.36), 0.0);
    lamp.castShadow = true;
    lamp.shadow.autoUpdate = false;
    //Once to begin with, or three swaps the texture for another in the middle of the first strike
    lamp.shadow.needsUpdate = true;
    //One look, hard edged, as a spark's shadows are
    lamp.shadow.filterNode = Fn(({depthTexture, shadowCoord}) => texture(depthTexture, shadowCoord.xy).compare(shadowCoord.z));
    lamp.shadow.mapSize.set(SHADOW_SIZE, SHADOW_SIZE);
    lamp.shadow.bias = -0.0008;
    lamp.shadow.normalBias = 0.08;
    Object.assign(lamp.shadow.camera, {left: -SHADOW_REACH, right: SHADOW_REACH, top: SHADOW_REACH, bottom: -SHADOW_REACH, near: 1.0, far: 2000.0});

    //Shapes, grown ahead of time and a little each frame: see lightning-growth.js
    const makers = {ground: growToGround, cloud: growInCloud}, ready = {ground: [], cloud: []}, latest = {};
    let growing = null;
    const growSome = function(milliseconds){
      const kind = ready.ground.length <= ready.cloud.length ? 'ground' : 'cloud';
      if(!growing && ready[kind].length >= READY) return;
      growing = growing || {kind, steps: makers[kind]()};
      const until = performance.now() + milliseconds;
      let step;
      do step = growing.steps.next(); while(!step.done && performance.now() < until);
      if(step.done){ ready[growing.kind].push(latest[growing.kind] = step.value); growing = null; }
    };
    const shapeOf = function(kind){
      if(ready[kind].length) return ready[kind].shift();
      if(latest[kind]) return latest[kind];         //turned another way, it will not be known again
      const steps = makers[kind]();
      let step;
      do step = steps.next(); while(!step.done);
      return latest[kind] = step.value;
    };
    //Puts one in the sky: where it starts, as meters from the camera in the world's axes, how long the shape's
    //unit is, and which way its x points. Returns its brightest channels, sky frame, for the light.
    const forge = function(kind, start, long, turn){
      const {pieces, main} = shapeOf(kind), c = Math.cos(turn) * long, d = Math.sin(turn) * long, side = Math.random() < 0.5 ? -1.0 : 1.0;
      //One that comes down is where it lands, whichever way it wandered on the way
      if(kind === 'ground'){
        const foot = main[0][main[0].length - 1];
        start = {x: start.x - (foot[0] * c - foot[2] * side * d), y: start.y, z: start.z - (foot[0] * d + foot[2] * side * c)};
      }
      const at = p => [start.x + p[0] * c - p[2] * side * d, start.y + p[1] * long * (kind === 'ground' ? 1.0 : p[1] > 0.0 ? CLIMBS : DIPS), start.z + p[0] * d + p[2] * side * c];
      const n = Math.min(pieces.length, SEGMENTS);
      for(let i = 0; i < n; ++i){
        const [a, b, current, when] = pieces[i], p = at(a), q = at(b);
        from.setXYZW(i, p[0], p[1], p[2], current);
        to.setXYZW(i, q[0], q[1], q[2], current);
        born.setX(i, when);
      }
      geometry.instanceCount = n;
      from.needsUpdate = to.needsUpdate = born.needsUpdate = true;
      return main.map(way => way.map(function(p){ const q = at(p); return new THREE.Vector3(-q[2], q[1], -q[0]); }));
    };

    let cells = null, asking = false, asked = -1e9, seconds = 0.0, last = 0.0, next = 0.0, now = null, lastStrike = -1e9, wanted = null, inScene = false;
    const survey = async function(){
      if(asking) return;
      asking = true;
      try{ cells = await precipitation.survey(); }
      finally{ asking = false; asked = seconds; }
    };
    //One of the heavier cells within reach, the heaviest most often, and those in sight. brewing: only far
    //ones, on the side the weather comes from.
    const looking = new THREE.Vector3(), middle = new THREE.Vector3();
    const pickCell = function(brewing){
      if(!cells) return null;
      const {size, extent, data: rain} = cells, weights = [];
      let sum = 0.0;
      const ahead = data.skyCloud.ahead, towards = ahead && ahead.towards;
      if(skyDirector.camera) skyDirector.camera.getWorldDirection(looking);
      const flat = Math.max(Math.hypot(looking.x, looking.z), 1e-3);
      for(let i = 0; i < size * size; ++i){
        const x = ((i % size + 0.5) / size - 0.5) * extent, z = ((Math.floor(i / size) + 0.5) / size - 0.5) * extent, far = Math.hypot(x, z);
        //Near ones are what is seen
        let w = far > NEAREST && far < FURTHEST && rain[i * 4] > HEAVY ? Math.min(rain[i * 4], 12.0) ** 2 / (1.0 + (far / 4500.0) ** 2) : 0.0;
        //The sky's x is the world's -z, and its z the world's -x
        if((-looking.z * x - looking.x * z) / (flat * far) > 0.6) w *= SEEN;
        if(brewing && (far < BREWS_FROM || (towards && towards.x * x + towards.y * z < 0.0))) w = 0.0;
        if(w > 0.0){ sum += w; weights.push([sum, x, z, rain[i * 4 + 2]]); }
      }
      const at = Math.random() * sum, cell = weights.find(c => c[0] >= at);
      const off = () => (Math.random() - 0.5) * extent / size;
      return cell ? {x: cell[1] + off(), z: cell[2] + off(), base: cell[3]} : null;
    };

    //Right by us, in front more often than not, if it pours here
    const pickHere = function(){
      const {size, data: rain} = cells, i = (size >> 1) * (size + 1);
      if(!(rain[i * 4] > HEAVY)) return null;
      const far = HERE[0] + (HERE[1] - HERE[0]) * Math.random() ** 1.6, turn = Math.random() < 0.75 ? (Math.random() - 0.5) * 1.4 : Math.random() * 6.283;
      if(skyDirector.camera) skyDirector.camera.getWorldDirection(looking);
      const way = Math.atan2(-looking.x, -looking.z) + turn;
      return {x: Math.cos(way) * far, z: Math.sin(way) * far, base: rain[i * 4 + 2], here: true};
    };

    this.strike = function(how = {}){ wanted = how; };
    const start = function(how, brewing){
      const cell = how.x === undefined ? (!brewing && cells && Math.random() < RIGHT_HERE && pickHere()) || pickCell(brewing) : {x: how.x, z: how.z || 0.0, base: W.lowBase.value};
      if(!cell) return false;
      const eye = skyDirector.globalCameraPosition, far = Math.hypot(cell.x, cell.z), luck = Math.random();
      const sheet = Math.min(Math.max(settings.sheet, 0.0), 1.0), ground = brewing ? 0.0 : far > FAR ? GROUND_FAR : GROUND_NEAR;
      const kind = how.kind || (cell.here && how.bolt === undefined && 'ground') || (how.bolt === true ? 'ground' : how.bolt === false ? 'inside' : luck < sheet ? 'inside' : Math.random() < ground ? 'ground' : 'cloud');
      const bolt = kind === 'ground', grows = GROWS[kind];
      const strength = 0.55 + 0.45 * Math.random(), blinks = [[grows, 1.0]];
      let when = grows;
      for(let i = 0; i < 2 && Math.random() < 0.55; ++i){
        when += AGAIN[0] + (AGAIN[1] - AGAIN[0]) * Math.random();
        blinks.push([when, 0.35 + 0.5 * Math.random()]);
      }
      now = {began: seconds, blinks, ends: when + 1.2, strength, far, kind, grows, ways: null};
      lastStrike = seconds + when;
      const inside = cell.base + 500.0 + 1500.0 * Math.random();
      glow.at.value.set(cell.x, inside, cell.z);
      glow.grown.value = 0.0;
      glow.sheet.value = sheet;
      //Sky frame to the world's
      const x = -cell.z, z = -cell.x, top = kind === 'inside' ? inside : cell.base + (bolt ? 800.0 : STARTS[0] + STARTS[1] * sheet * sheet);
      //Any way round: some come at us, and pass overhead. One inside has a shape too, that only its light shows.
      now.ways = bolt ? forge('ground', new THREE.Vector3(x, top, z), top + eye.y + 5.0, Math.random() * 6.283)
        : forge('cloud', new THREE.Vector3(x, top, z), ARM[0] + (ARM[1] - ARM[0]) * Math.random(), Math.random() * 6.283);
      glow.boltFrom.value.copy(eye);
      //The land is lit from the part of it nearest to us, or low on one that comes down, which makes long shadows
      let nearest = Infinity;
      now.ways.forEach(function(way){ way.forEach(function(p){ if(p.length() < nearest){ nearest = p.length(); middle.copy(p); } }); });
      if(bolt) middle.copy(now.ways[0][Math.floor((now.ways[0].length - 1) * 0.89)]);
      now.close = 1.0 / (1.0 + (nearest / CLOSE.meters) ** 2) * (kind === 'inside' ? 0.3 : 1.0);
      lamp.target.position.copy(eye);
      lamp.position.set(-middle.z, Math.max(middle.y, 0.2 * middle.length()), -middle.x).normalize().multiplyScalar(1000.0).add(eye);
      lamp.shadow.needsUpdate = true;
      document.dispatchEvent(new CustomEvent('starry-sky-lightning', {detail: {position: new THREE.Vector3(x + eye.x, bolt ? 0.0 : inside, z + eye.z),
        distance: Math.hypot(far, bolt ? 0.0 : inside), strength, bolt, kind, thunderAfter: Math.hypot(far, bolt ? 0.0 : inside) / SOUND}}));
      return true;
    };

    this.tick = function(t){
      seconds += Math.min(Math.max(t - last, 0.0) * 0.001, 0.25);
      last = t;
      if(!inScene && skyDirector.assetManager.hasLoadedImages){
        inScene = true;
        skyDirector.scene.add(mesh, glare.mesh, lamp, lamp.target, fill);
      }
      if((settings.storm > 0.0 || settings.brewing > 0.0) && settings.flashes > 0.0) growSome(GROW_FOR);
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
      let light = 0.0, bolt = 0.0, forks = 0.0, leader = 0.0;
      if(now){
        const age = seconds - now.began;
        now.blinks.forEach(function([when, how], i){
          const since = age - when;
          if(since <= 0.0) return;
          light += how * Math.min(since / RISE, 1.0) * Math.exp(-Math.max(since - RISE, 0.0) / FALL);
          bolt += how * Math.min(since / RISE, 1.0) * Math.exp(-Math.max(since - RISE, 0.0) / BOLT_FALL);
          if(!i) forks = Math.min(since / RISE, 1.0) * Math.exp(-Math.max(since - RISE, 0.0) / FORKS_FALL);
        });
        if(now.grows > 0.0){
          //Growing it is faint, and it holds until the flash is at its height: a dip between would count as one more
          leader = LEADER[now.kind] * Math.min(age / 0.05, 1.0) * Math.exp(-Math.max(age - now.grows - RISE, 0.0) / 0.06);
          light = Math.max(light, leader);
          glow.grown.value = age < now.grows ? age / now.grows : 9.0;
          //The clouds are lit by it from one end to the other, as far as it has grown
          const grown = Math.min(age / now.grows, 1.0), {ways} = now;
          for(let k = 0; k <= PATH; ++k){
            //From the end of one side to the end of the other, or all the way down
            const u = ways.length > 1 ? k / PATH * 2.0 - 1.0 : k / PATH, way = ways[u < 0.0 ? 1 : 0];
            const at = Math.min(Math.abs(u), grown) * (way.length - 1), i = Math.min(Math.floor(at), way.length - 2);
            glow.path[k].lerpVectors(way[i], way[i + 1], at - i);
          }
          if(now.kind !== 'inside') glare.follow(ways, grown);
          glow.at.value.copy(glow.path[0]);
          glow.tip.value.copy(glow.path[PATH]);
        }
        if(age > now.ends) now = null;
      }
      const bright = now ? light * now.strength * flashes * 2.0 : 0.0, near = now ? 1.0 / (1.0 + (now.far / 7000.0) ** 2) : 0.0, close = now ? now.close : 0.0;
      glow.cloud.value.setFromColor(COLOR).multiplyScalar(IN_CLOUD * bright * (1.0 + CLOSE.cloud * close));
      const drawn = now && now.kind !== 'inside' ? now.strength * flashes * 2.0 : 0.0;
      glow.bolt.value = bolt * drawn;
      glow.leader.value = leader * drawn;
      glow.forks.value = forks * drawn;
      glow.air.value.setFromColor(COLOR).multiplyScalar(IN_AIR * Math.max(bolt, leader) * drawn);
      around.flash.value.setFromColor(COLOR).multiplyScalar(bright * (ON_AIR * near + CLOSE.air * close));
      lamp.intensity = bright * (ON_LAND * near * (now && now.kind !== 'inside' ? CLEAR : 1.0) + CLOSE.land * close);
      fill.intensity = FILL * lamp.intensity;
      mesh.visible = glow.bolt.value + glow.leader.value > 0.002;
      glare.tick(glow.bolt.value + 0.5 * glow.leader.value, stormy);
    };
  }
}
