//Shooting stars. The state engine works out in batches where each will fall, how bright it
//gets and what colours it burns with (src/cpp/state-engine/meteors); this plays them back as
//glowing ribbons, all in one draw.
import * as THREE from 'three/webgpu';
import {Fn, float, int, vec3, vec4, attribute, cross, instanceIndex, max, mix, select, smoothstep, storage, uniform, varying} from 'three/tsl';
import {sRGBToLinear} from '../nodes/atmosphere-functions.js';
import {createSkyNodes} from '../nodes/sky.js';
import {skyToneMap} from '../nodes/tonemap.js';
import {skyContext} from '../context.js';

//As laid out in MeteorShowers.h
const HEADER = 16, POINTS = 32, TRACK = 5, STRIDE = HEADER + POINTS * TRACK;
const BATCH_SECONDS = 300.0, ASK_AHEAD = 60.0;
const MOST_IN_A_BATCH = 1024;       //MAXIMUM_METEORS in the worker

const MOST_AT_ONCE = 96;
const ROWS = 56;                    //steps along a ribbon
//The dome writes depth at 5000, and there the depth buffer cannot tell 4900 from it. Hills
//nearer than this hide meteors.
const RADIUS = 3500.0;
//How strong the colours are, from what the eye makes of a faint meteor to what it makes of a
//bright one. 1 is the measured colour; a photograph shows rather more than that.
const METEOR_COLOR_STRENGTH = {faint: 0.7, bright: 2.0};
//What counts as white, linear at luminance 1: 5000 K, about how a camera is set for the night
//sky. Against daylight's white every meteor is a shade of cream.
const METEOR_WHITE = vec3(1.23, 0.956, 0.76);
const WAKE_SECONDS = 0.07;          //for the light behind the head to fall to a third
const WAKE_LIFE = 0.75;             //when nothing of it is left to draw
const TRAIN_SECONDS = 1.3;          //the same for the green glow a fast, bright one leaves
const TRAIN_LIFE = 8.0;
const TRAIN_LIGHT = 0.035;          //against the light that left it
const FAINTEST_TRAIN = 0.06;        //too faint to be worth drawing
const TRAIN_COLOR = vec3(0.35, 1.3, 0.55);
const WHITENING = {dim: 0.15, bright: 0.85};   //how far a colour burns out to white, 0 to 1
const CORE_PIXELS = 0.85;
const HALO_PIXELS = 3.0;            //size of the glare around the head
const HALO_LIGHT = 0.13;

export class MeteorRenderer {
  constructor(skyDirector){
    const {A, U, T, data} = skyContext(skyDirector);
    const S = createSkyNodes(A, U, T);
    const settings = data.skyMeteors;
    const worker = skyDirector.webAssemblyWorker;

    //One vec4 for each meteor: when it started, how long it burns, and its train. Then two for
    //each point of its track: the place and its light, and the colour.
    const heads = new THREE.StorageBufferAttribute(new Float32Array(MOST_AT_ONCE * 4), 4);
    const tracks = new THREE.StorageBufferAttribute(new Float32Array(MOST_AT_ONCE * POINTS * 8), 4);
    //Something harmless to draw before there are any: somewhere on a path, and with no light
    heads.array.set([0.0, 1.0, 0.0, 0.0]);
    for(let i = 0; i < POINTS; ++i) tracks.array.set([100.0, 100.0, i, 0.0, 1.0, 1.0, 1.0, 0.0], i * 8);
    const headNode = storage(heads, 'vec4', MOST_AT_ONCE).toReadOnly();
    const trackNode = storage(tracks, 'vec4', MOST_AT_ONCE * POINTS * 2).toReadOnly();
    const clock = uniform(0.0), pixel = uniform(0.001);

    //row, and which side
    const corners = new Float32Array((ROWS + 1) * 2 * 3), index = [];
    for(let i = 0; i <= ROWS; ++i){
      corners.set([i, -1, 0, i, 1, 0], i * 6);
      if(i < ROWS) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
    }
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(corners, 3));
    geometry.setIndex(index);
    geometry.instanceCount = 1;

    //Across the ribbon and ahead of the head, in radians; how long ago the head was here; the train
    const vPlace = varying(vec4(0.0), 'vMeteorPlace');
    //What it burns with here, and how bright it is on the scale the stars are drawn on
    const vLight = varying(vec4(0.0), 'vMeteorLight');
    const vHead = varying(vec4(0.0), 'vMeteorHead');
    const vDirection = varying(vec3(0.0), 'vMeteorDirection');

    const positionNode = Fn(function(){
      const row = attribute('position', 'vec3').x.toVar(), side = attribute('position', 'vec3').y;
      const info = headNode.element(instanceIndex).toVar();
      const first = int(instanceIndex).mul(POINTS * 2).toVar();
      const duration = info.y.max(0.001).toVar(), train = info.z;
      const age = clock.sub(info.x).max(0.0).toVar();

      const sample = function(time, colour){
        const at = time.div(duration).clamp(0.0, 1.0).mul(POINTS - 1).toVar();
        const i = at.floor().min(POINTS - 2).toVar();
        const k = first.add(int(i).mul(2)).add(colour ? 1 : 0).toVar();
        return mix(trackNode.element(k), trackNode.element(k.add(2)), at.sub(i)).toVar();
      };
      const headTime = age.min(duration).toVar();
      const oldest = age.sub(select(train.greaterThan(FAINTEST_TRAIN), float(TRAIN_LIFE), float(WAKE_LIFE))).clamp(0.0, headTime).toVar();
      //Two rows round off the front, one the back, and the rest crowd towards the head
      const back = row.sub(1.0).div(ROWS - 2).clamp(0.0, 1.0).toVar();
      const time = mix(headTime, oldest, back.mul(back)).toVar();
      const here = sample(time, false), head = sample(headTime, false), colour = sample(time, true);

      const n = here.xyz.normalize().toVar(), nHead = head.xyz.normalize().toVar();
      const path = sample(duration, false).xyz.sub(sample(float(0.0), false).xyz).toVar();
      //Every place on a straight path is on one great circle, so one vector points across it all
      const across = cross(nHead, path).toVar();
      across.divAssign(across.length().max(1e-5));
      const ahead = cross(across, nHead).toVar();

      //The stars' own scale: a magnitude and the exposure make a brightness
      const exposure = S.starExposure(S.sunlitAir(n, S.tableUV(n, float(0.0))).add(S.moonlitAir(n, S.tableUV(n, float(0.0))))).toVar();
      const shown = point => exposure.min(2.7).mul(0.2).sub(point.xyz.length().mul(0.01).log2().mul(0.30103))
        .mul(3.321928).exp2().mul(point.w.max(0.0).sqrt());
      const e = shown(here).toVar(), eHead = shown(head).mul(age.sub(duration).max(0.0).div(-0.045).exp()).toVar();

      //Wide enough for the glare to fade out in
      const glare = eHead.max(0.0).sqrt().mul(HALO_PIXELS * 6.0).clamp(6.0, 110.0).mul(pixel).toVar();
      const narrow = pixel.mul(6.0).add(age.mul(train).mul(0.0009));
      const width = mix(glare, narrow, smoothstep(0.0, 1.0, n.distance(nHead).div(glare)).mul(select(row.greaterThan(1.5), 1.0, 0.0))).toVar();
      const beyond = select(row.lessThan(0.5), glare, float(0.0)).toVar();
      const direction = n.add(ahead.mul(beyond)).add(across.mul(side).mul(width)).normalize().toVar();

      vPlace.assign(vec4(side.mul(width), n.sub(nHead).dot(ahead).add(beyond), age.sub(time), train));
      vLight.assign(vec4(colour.xyz, e));
      vHead.assign(vec4(sample(headTime, true).xyz, eHead));
      vDirection.assign(direction);
      //The sky's frame to three's
      return vec3(direction.z.negate(), direction.y, direction.x.negate()).mul(RADIUS);
    });

    //Colours come at a luminance of 1. Pulls them towards grey, or past what was measured.
    const tint = (colour, e) => mix(vec3(1.0), colour.div(METEOR_WHITE), mix(METEOR_COLOR_STRENGTH.faint, METEOR_COLOR_STRENGTH.bright, smoothstep(0.8, 6.0, e))).max(0.0);
    const color = Fn(function(){
      const direction = vDirection.normalize().toVar();
      const x = vPlace.x.div(pixel).toVar(), y = vPlace.y.div(pixel).toVar();
      const since = vPlace.z.max(0.0).toVar(), train = vPlace.w;
      const e = vLight.w.max(0.0).toVar(), eHead = vHead.w.max(0.0).toVar();
      const r2 = x.mul(x).add(y.mul(y)).toVar();

      //Bright ones are a little wider, and the wake narrows as it dies
      const core = eHead.sqrt().mul(0.22).add(CORE_PIXELS).min(2.6).toVar();
      const thin = core.mul(mix(1.0, 0.6, smoothstep(0.0, WAKE_SECONDS * 3.0, since))).toVar();
      const behind = select(y.lessThan(0.0), x.mul(x), r2);
      const wake = e.mul(since.div(-2.0 * WAKE_SECONDS).exp()).mul(behind.div(thin.mul(thin).mul(-2.0)).exp()).mul(0.8);
      const point = eHead.mul(r2.div(core.mul(core).mul(-2.0)).exp());
      const halo = eHead.mul(HALO_LIGHT).mul(float(1.0).div(r2.div(HALO_PIXELS * HALO_PIXELS).add(1.0)))
        .mul(smoothstep(0.55, 1.0, r2.sqrt().div(eHead.sqrt().mul(HALO_PIXELS * 6.0).clamp(6.0, 110.0))).oneMinus());
      const spread = since.mul(0.0003).div(pixel).add(core).toVar();
      const glow = e.mul(train).mul(Math.sqrt(TRAIN_LIGHT)).mul(since.div(-2.0 * TRAIN_SECONDS).exp()).mul(x.mul(x).div(spread.mul(spread).mul(-2.0)).exp())
        .mul(core.div(spread).sqrt()).mul(select(y.lessThan(0.0), 1.0, 0.0)).mul(smoothstep(0.0, 0.3, since)).mul(smoothstep(TRAIN_LIFE * 0.6, TRAIN_LIFE, since).oneMinus());

      const light = tint(vLight.xyz, e).mul(sRGBToLinear(vec3(max(wake, 0.0))))
        .add(tint(vHead.xyz, eHead).mul(sRGBToLinear(vec3(point.add(halo)))))
        .add(TRAIN_COLOR.mul(sRGBToLinear(vec3(glow)))).toVar();
      light.mulAssign(S.transmittance(S.tableUV(direction, float(0.0))));
      light.mulAssign(smoothstep(0.8, 1.0, U.sunHorizonFade).oneMinus());
      light.mulAssign(smoothstep(0.0, 0.01, direction.y));
      if(data.skyCloud.cloudsEnabled) light.mulAssign(S.cloudMap(direction).a.oneMinus());
      //Each channel on its own would clip a bright one to white. Mostly keep its hue.
      const peak = max(light.x, max(light.y, light.z)).max(1e-6).toVar();
      return vec4(mix(light.div(peak).mul(skyToneMap(vec3(peak))), skyToneMap(light), mix(WHITENING.dim, WHITENING.bright, smoothstep(4.0, 150.0, peak))), 1.0);
    });

    const material = new THREE.MeshBasicNodeMaterial({transparent: true, depthWrite: false, fog: false, toneMapped: false,
      side: THREE.DoubleSide, blending: THREE.AdditiveBlending});
    material.positionNode = positionNode();
    material.fragmentNode = color();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;

    //Playback
    let batch = null, waiting = null, next = null, asked = 0, cursor = 0, askedRate = settings.rate;
    let falling = [], base = 0.0, warmUp = 3;
    const now = () => skyDirector.time;
    const ask = function(starts){
      askedRate = settings.rate;
      waiting = {id: ++asked, starts};
      worker.postMessage({
        eventType: skyDirector.EVENT_REQUEST_METEORS,
        id: asked,
        secondsIntoState: skyDirector.interpolationT - skyDirector.initialAstronomicalT + (starts - now()) * skyDirector.speed,
        duration: BATCH_SECONDS,
        speed: skyDirector.speed,
        rate: askedRate,
        seed: Math.floor(Math.random() * 4294967296)
      });
    };
    worker.addEventListener('message', function(e){
      if(e.data.eventType !== skyDirector.EVENT_RETURN_METEORS || !waiting || e.data.id !== waiting.id) return;
      const floats = e.data.meteors;
      let count = floats.length / STRIDE, lasts = BATCH_SECONDS;
      //A storm can fill the batch before its time is up. The engine fills it five seconds at a
      //time, so all but the last five are whole, and the next batch carries on from there.
      if(count >= MOST_IN_A_BATCH){
        lasts = Math.max(5.0, 5.0 * Math.floor(floats[(count - 1) * STRIDE] / 5.0));
        while(count > 0 && floats[(count - 1) * STRIDE] >= lasts) --count;
      }
      next = {starts: waiting.starts, ends: waiting.starts + lasts, floats, count};
      waiting = null;
    });

    const lifeOf = m => m.duration + (m.train > FAINTEST_TRAIN ? TRAIN_LIFE : WAKE_LIFE);
    //Only when one starts or is over: in between, the shader needs nothing but the time.
    const upload = function(){
      base = now();
      falling.forEach(function(m, slot){
        heads.array.set([m.starts - base, m.duration, m.train, 0.0], slot * 4);
        const f = m.floats, o = m.offset;
        for(let i = 0; i < POINTS; ++i){
          const from = o + HEADER + i * TRACK, to = (slot * POINTS + i) * 8, s = f[from];
          tracks.array[to] = f[o + 2] + f[o + 5] * s;
          tracks.array[to + 1] = f[o + 3] + f[o + 6] * s;
          tracks.array[to + 2] = f[o + 4] + f[o + 7] * s;
          tracks.array[to + 3] = f[from + 1];
          tracks.array.set([f[from + 2], f[from + 3], f[from + 4]], to + 4);
        }
      });
      heads.needsUpdate = tracks.needsUpdate = true;
    };
    //What is in the sky now, for anyone who asks
    this.falling = () => falling;

    let inScene = false;
    this.tick = function(){
      if(!skyDirector.assetManager.hasLoadedImages) return;
      if(!inScene){
        inScene = true;
        skyDirector.scene.add(mesh);
      }
      const t = now();
      //By day there is nothing to see, so nothing is asked for.
      if(settings.rate > 0.0 && skyDirector.skyState.sun.horizonFade < 1.0){
        if(settings.rate !== askedRate){
          //Those already falling finish; what was still to come is forgotten.
          batch = next = null;
          ask(t);
        }
        if(next && (!batch || t >= next.starts)){
          batch = next;
          next = null;
          cursor = 0;
        }
        if(batch && t >= batch.ends) batch = null;
        if(!waiting && !next){
          if(!batch) ask(t);
          else if(t >= batch.ends - ASK_AHEAD) ask(batch.ends);
        }
      }
      else{
        batch = null;
      }

      const before = falling.length;
      falling = falling.filter(m => t < m.starts + lifeOf(m));
      let changed = falling.length !== before;
      while(batch && cursor < batch.count){
        const offset = cursor * STRIDE, f = batch.floats, starts = batch.starts + f[offset];
        if(starts > t) break;
        ++cursor;
        const m = {starts, duration: f[offset + 1], train: f[offset + 13], shower: f[offset + 9], magnitude: f[offset + 8], floats: f, offset};
        //One that went by while the page was hidden is gone
        if(t < starts + lifeOf(m)){
          //With no room left, the oldest gives way: by then it is only a fading train
          if(falling.length >= MOST_AT_ONCE) falling.shift();
          falling.push(m);
          changed = true;
        }
      }
      if(changed) upload();

      clock.value = t - base;
      //Radians to a pixel, in the middle of the screen
      const camera = skyDirector.camera, size = skyDirector.renderer.getDrawingBufferSize(this.size);
      pixel.value = 2.0 * Math.tan(0.5 * camera.fov * Math.PI / 180.0) / Math.max(size.y, 1.0) / (camera.zoom || 1.0);
      mesh.position.copy(skyDirector.globalCameraPosition);
      geometry.instanceCount = Math.max(falling.length, 1);
      //Drawn empty for the first few frames, so that its shader is ready before the first meteor
      mesh.visible = falling.length > 0 || warmUp-- > 0;
    };
    this.size = new THREE.Vector2();
  }
}
